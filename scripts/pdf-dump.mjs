import { writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { buildBookPdf } from '../src/pdf.js';

const db = new DatabaseSync('data/edunotes.db');
const subject = db.prepare("SELECT * FROM subjects WHERE board = 'CBSE' AND class = 10 AND name LIKE 'Science%'").get()
  || db.prepare('SELECT * FROM subjects ORDER BY id LIMIT 1').get();
const chapters = db.prepare('SELECT position, title FROM chapters WHERE subject_id = ? ORDER BY position').all(subject.id);
console.log('subject', subject.id, subject.name, subject.board, subject.class, 'chapters', chapters.length);

const preview = await buildBookPdf({ subject, chapters, preview: true });
writeFileSync('/tmp/preview.pdf', preview);

const one = await buildBookPdf({
  subject,
  chapters: chapters.slice(0, 1),
  order: { order_no: 'EN-TEST-01', price: 10, plan: 'single' },
  student: { name: 'Test Student', phone: '9000000000' }
});
writeFileSync('/tmp/one-chapter.pdf', one);
console.log('written /tmp/preview.pdf and /tmp/one-chapter.pdf');
