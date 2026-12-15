import { DatabaseSync } from 'node:sqlite';
import { buildBookLayout } from '../src/pdf.js';

const db = new DatabaseSync('data/edunotes.db');
const subjects = db.prepare('SELECT * FROM subjects ORDER BY id').all();
const chaptersOf = (id) => db.prepare('SELECT position, title FROM chapters WHERE subject_id = ? ORDER BY position').all(id);

let worst = [];
let bad = 0;
for (const subject of subjects) {
  const chapters = chaptersOf(subject.id);
  if (chapters.length === 0) continue;
  const layout = await buildBookLayout({ subject, chapters });
  const starts = chapters.map((c) => layout.chapterPages.get(c.position));
  const ends = [...starts.slice(1), layout.totalPages + 1];
  const counts = starts.map((start, i) => ends[i] - start);
  const min = Math.min(...counts);
  const max = Math.max(...counts);
  if (min < 2 || max > 3) {
    bad += 1;
    console.log('BAD', subject.board, subject.class, subject.name, 'min', min, 'max', max, 'counts', counts.join(','));
  }
  worst.push({ name: `${subject.board} ${subject.class} ${subject.name}`, min, max, total: layout.totalPages });
}
console.log('subjects checked:', worst.length, 'bad:', bad);
console.log('highest pages:', worst.sort((a, b) => b.total - a.total).slice(0, 5));
