import { DatabaseSync } from 'node:sqlite';
import { buildBookPdf } from '../src/pdf.js';

const db = new DatabaseSync('data/edunotes.db');
const pages = (buf) => (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;

const subjects = db.prepare('SELECT * FROM subjects ORDER BY id').all();
const chapterRows = (id) => db.prepare('SELECT position, title FROM chapters WHERE subject_id = ? ORDER BY position').all(id);

// A few subjects: first, a science 10, and a language subject.
const picks = [subjects[0], subjects.find((s) => s.slug?.includes('science')) || subjects[1], subjects[Math.floor(subjects.length / 2)]];
for (const subject of picks) {
  const chapters = chapterRows(subject.id);
  const full = await buildBookPdf({ subject, chapters, preview: false,
    order: { order_no: 'TEST-1', price: 10 }, student: { name: 'Test', phone: '9000000000' } });
  const total = pages(full);
  const one = await buildBookPdf({ subject, chapters: chapters.slice(0, 1), preview: false,
    order: { order_no: 'TEST-1', price: 10 }, student: { name: 'Test', phone: '9000000000' } });
  const oneChapterPages = pages(one) - 2;
  const preview = await buildBookPdf({ subject, chapters, preview: true });
  console.log(JSON.stringify({
    subject: subject.name, board: subject.board, cls: subject.class, chapters: chapters.length,
    totalPages: total, perChapter: oneChapterPages, previewPages: pages(preview),
    fullKB: Math.round(full.length / 1024), previewKB: Math.round(preview.length / 1024)
  }));
}

const widest = subjects
  .map((s) => ({ s, n: db.prepare('SELECT COUNT(*) AS n FROM chapters WHERE subject_id = ?').get(s.id).n }))
  .sort((a, b) => b.n - a.n)[0];
const big = await buildBookPdf({ subject: widest.s, chapters: chapterRows(widest.s.id), preview: false,
  order: { order_no: 'TEST-2', price: 49, plan: 'premium' }, student: { name: 'Test', phone: '9000000001' } });
console.log('largest book:', widest.s.name, 'chapters', widest.n, 'pages', pages(big), 'KB', Math.round(big.length / 1024));
