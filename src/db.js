import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { buildCurriculum, CURRICULUM_VERSION } from './subjects.js';
import { query } from './pg.js';

mkdirSync('data', { recursive: true });

export const db = new DatabaseSync('data/edunotes.db');

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    blocked INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token TEXT PRIMARY KEY,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS subjects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    board TEXT NOT NULL,
    class INTEGER NOT NULL,
    stream TEXT NOT NULL DEFAULT '',
    position INTEGER NOT NULL DEFAULT 0,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT NOT NULL,
    price INTEGER NOT NULL DEFAULT 10,
    UNIQUE (board, class, slug)
  );

  CREATE TABLE IF NOT EXISTS chapters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_chapters_subject ON chapters(subject_id);
`);

// Older databases were made before streams existed. Add the column once.
const subjectColumns = db.prepare('PRAGMA table_info(subjects)').all().map((row) => row.name);
if (!subjectColumns.includes('stream')) {
  db.exec("ALTER TABLE subjects ADD COLUMN stream TEXT NOT NULL DEFAULT ''");
}
if (!subjectColumns.includes('position')) {
  db.exec('ALTER TABLE subjects ADD COLUMN position INTEGER NOT NULL DEFAULT 0');
}

// The admin can block a phone number after a fake UTR.
const studentColumns = db.prepare('PRAGMA table_info(students)').all().map((row) => row.name);
if (!studentColumns.includes('blocked')) {
  db.exec('ALTER TABLE students ADD COLUMN blocked INTEGER NOT NULL DEFAULT 0');
}

// Load the full syllabus once per version. Subjects are matched on
// board + class + slug, so an existing subject keeps its id (and its orders).
export async function syncCurriculum() {
  const current = db.prepare("SELECT value FROM meta WHERE key = 'curriculum_version'").get();
  if (current && current.value === CURRICULUM_VERSION) return;

  const rows = buildCurriculum();
  const findSubject = db.prepare('SELECT id FROM subjects WHERE board = ? AND class = ? AND slug = ?');
  const insertSubject = db.prepare(
    'INSERT INTO subjects (board, class, stream, position, name, slug, description, price) VALUES (?, ?, ?, ?, ?, ?, ?, 10)'
  );
  const updateSubject = db.prepare(
    'UPDATE subjects SET stream = ?, position = ?, name = ?, description = ?, price = 10 WHERE id = ?'
  );
  const dropChapters = db.prepare('DELETE FROM chapters WHERE subject_id = ?');
  const insertChapter = db.prepare(
    'INSERT INTO chapters (subject_id, position, title, summary) VALUES (?, ?, ?, ?)'
  );

  const keep = new Set();
  db.exec('BEGIN');
  try {
    for (const subject of rows) {
      const existing = findSubject.get(subject.board, subject.cls, subject.slug);
      let id;
      if (existing) {
        id = existing.id;
        updateSubject.run(subject.stream, subject.position, subject.name, subject.description, id);
      } else {
        id = Number(insertSubject.run(subject.board, subject.cls, subject.stream, subject.position, subject.name, subject.slug, subject.description).lastInsertRowid);
      }
      keep.add(id);
      dropChapters.run(id);
      subject.chapters.forEach((chapter, index) => {
        insertChapter.run(id, index + 1, chapter.title, chapter.summary);
      });
    }
    db.prepare("INSERT INTO meta (key, value) VALUES ('curriculum_version', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .run(CURRICULUM_VERSION);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }

  // Remove old subjects that the new syllabus replaced, but never delete a
  // subject that a real order points to.
  const stale = db.prepare('SELECT id, board, class, name FROM subjects').all().filter((row) => !keep.has(row.id));
  // Without Postgres there can be no orders, so every stale subject is safe to
  // delete. With Postgres, keep a subject that a real order points to.
  const canCheckOrders = Boolean(process.env.DATABASE_URL);
  for (const subject of stale) {
    let used = false;
    if (canCheckOrders) {
      try {
        const { rowCount } = await query('SELECT 1 FROM orders WHERE subject_id = $1 LIMIT 1', [subject.id]);
        used = rowCount > 0;
      } catch (error) {
        console.error('Could not check orders for subject', subject.id, error.message);
        continue;
      }
    }
    if (used) continue;
    db.prepare('DELETE FROM chapters WHERE subject_id = ?').run(subject.id);
    db.prepare('DELETE FROM subjects WHERE id = ?').run(subject.id);
  }
}
