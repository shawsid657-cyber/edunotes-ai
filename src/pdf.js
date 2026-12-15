import PDFDocument from 'pdfkit';
import { existsSync } from 'node:fs';
import { notesFor, studyPlan } from './notes.js';

// Indian scripts need a shaped font: the letters join and the vowel marks move.
// These Noto fonts hold only their own script, so a mixed line is drawn as runs:
// Indian text uses the script font, Latin text and digits use Helvetica.
const SCRIPT_FONTS = [
  { name: 'deva', file: 'assets/NotoSansDevanagari-Regular.ttf', test: /[\u0900-\u097F]/ },
  { name: 'beng', file: 'assets/NotoSansBengali-Regular.ttf', test: /[\u0980-\u09FF]/ }
].filter((font) => existsSync(font.file));

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const LEFT = 56;
const CONTENT_W = 483;
const TOP = 56;
const LIMIT = 756; // content must stop here so the footer stays clear

function fontNameFor(char) {
  const scriptFont = SCRIPT_FONTS.find((font) => font.test.test(char));
  return scriptFont ? scriptFont.name : null;
}

function textRuns(text) {
  const runs = [];
  let lastFont;
  for (const char of String(text)) {
    const font = fontNameFor(char);
    if (runs.length === 0 || font !== lastFont) {
      runs.push({ font, text: char });
      lastFont = font;
    } else {
      runs[runs.length - 1].text += char;
    }
  }
  return runs;
}

function writeText(doc, text, x, y, options = {}) {
  const { size = 11, bold = false, color = '#334155', width, align, lineGap } = options;
  const runs = textRuns(text);
  if (runs.length === 0) return;

  runs.forEach((run, index) => {
    doc.font(run.font || (bold ? 'Helvetica-Bold' : 'Helvetica')).fontSize(size);
    if (color) doc.fillColor(color);

    const runOptions = { continued: index < runs.length - 1 };
    if (width) runOptions.width = width;
    if (align) runOptions.align = align;
    if (lineGap) runOptions.lineGap = lineGap;

    if (index === 0 && x !== null) doc.text(run.text, x, y, runOptions);
    else doc.text(run.text, runOptions);
  });
}

function newDocument(subject) {
  const doc = new PDFDocument({
    size: 'A4',
    // No bottom margin: the footer is placed by hand. A normal bottom margin
    // makes PDFKit add a page when the footer is drawn.
    margins: { top: 56, bottom: 0, left: 56, right: 56 },
    info: {
      Title: `${subject.name} - Class ${subject.class} ${subject.board}`,
      Author: 'EduNotes AI',
      Subject: 'Complete chapter notes'
    }
  });
  for (const font of SCRIPT_FONTS) doc.registerFont(font.name, font.file);
  return doc;
}

function drawFooter(ctx) {
  const { doc, subject } = ctx;
  doc.save();
  doc.font('Helvetica').fontSize(8).fillColor('#94a3b8');
  doc.text(`EduNotes AI  -  ${subject.name}  -  Class ${subject.class} (${subject.board})`, LEFT, PAGE_H - 42, { width: 360 });
  doc.text(`Page ${ctx.page}`, LEFT, PAGE_H - 42, { width: CONTENT_W, align: 'right' });
  doc.restore();
}

function newPage(ctx) {
  ctx.doc.addPage();
  ctx.page += 1;
  ctx.y = TOP;
  drawFooter(ctx);
}

function ensure(ctx, height) {
  if (ctx.y + height > LIMIT) newPage(ctx);
}

function block(ctx, text, options = {}) {
  const doc = ctx.doc;
  const size = options.size ?? 10.5;
  const width = options.width ?? CONTENT_W;
  const lineGap = options.lineGap ?? 2;
  doc.font(options.bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(size);
  const height = doc.heightOfString(String(text), { width, lineGap });
  ensure(ctx, height + 2);
  writeText(doc, text, options.x ?? LEFT, ctx.y, {
    size,
    bold: options.bold,
    color: options.color ?? '#334155',
    width,
    lineGap,
    align: options.align
  });
  ctx.y = doc.y + (options.after ?? 6);
}

function heading(ctx, text, options = {}) {
  block(ctx, text, {
    size: options.size ?? 12.5,
    bold: true,
    color: options.color ?? '#0f172a',
    after: options.after ?? 6
  });
}

function drawTitlePage(ctx, data) {
  const { doc, subject } = ctx;
  doc.rect(0, 0, PAGE_W, 214).fill('#1d4ed8');
  doc.rect(0, 214, PAGE_W, 6).fill('#f59e0b');

  doc.font('Helvetica-Bold').fontSize(14).fillColor('#bfdbfe').text('EduNotes AI', LEFT, 48);
  writeText(doc, subject.name, LEFT, 82, { size: 30, bold: true, color: '#ffffff', width: CONTENT_W });
  doc.font('Helvetica').fontSize(13).fillColor('#ffffff').text(`Class ${subject.class}  |  ${subject.board}`, LEFT, 168);

  if (data.preview) {
    doc.roundedRect(PAGE_W - 196, 42, 140, 26, 13).fill('#f59e0b');
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#1f2937')
      .text('FREE PREVIEW - PAGE 1', PAGE_W - 196, 50, { width: 140, align: 'center' });
  }

  let y = 262;
  writeText(doc, 'Complete Chapter Notes', LEFT, y, { size: 24, bold: true, color: '#0f172a', width: CONTENT_W });
  y += 42;
  writeText(
    doc,
    `This book has the full notes for all ${data.chapters.length} ${data.chapters.length === 1 ? 'chapter' : 'chapters'} of ${subject.name} in the ${subject.board} Class ${subject.class} syllabus.`,
    LEFT, y, { size: 11.5, color: '#334155', width: CONTENT_W, lineGap: 3 }
  );
  y += 64;

  doc.roundedRect(LEFT, y, CONTENT_W, 150, 8).fill('#eff6ff');
  writeText(doc, 'What is inside', LEFT + 18, y + 16, { size: 12, bold: true, color: '#1d4ed8' });
  const inside = [
    'Title page and a full contents list with page numbers',
    'Every chapter of the syllabus, in order',
    '2 to 3 pages of notes for each chapter',
    'Summary, key concepts, formulas or definitions',
    'Worked examples and practice questions with answers'
  ];
  inside.forEach((line, index) => {
    writeText(doc, `-  ${line}`, LEFT + 20, y + 40 + index * 20, { size: 10.5, color: '#334155', width: CONTENT_W - 40 });
  });

  y += 186;
  const prepared = data.preview
    ? [
        ['Preview', 'Title page only. The full PDF has all chapters.'],
        ['Price', 'Rs. 10 for one subject, or Rs. 49 for all subjects of a class.']
      ]
    : [
        ['Student', data.student.name],
        ['Phone', data.student.phone],
        ['Order', data.order.order_no],
        ['Paid', `Rs. ${data.order.price}${data.order.plan === 'premium' ? ' (premium pass)' : ''}`],
        ['Chapters', `${data.chapters.length} ${data.chapters.length === 1 ? 'chapter' : 'chapters'}`]
      ];

  doc.roundedRect(LEFT, y, CONTENT_W, 26 + prepared.length * 20, 8).stroke('#cbd5e1');
  prepared.forEach(([key, value], index) => {
    writeText(doc, key, LEFT + 18, y + 14 + index * 20, { size: 10.5, bold: true, color: '#0f172a', width: 80 });
    writeText(doc, String(value), LEFT + 104, y + 14 + index * 20, { size: 10.5, color: '#334155', width: CONTENT_W - 124 });
  });

  writeText(
    doc,
    data.preview
      ? 'This is page 1 of the book. Pay and send the UTR. After the admin approves your payment, open My Orders to download the full PDF.'
      : 'Made for you by EduNotes AI. Keep this PDF on your phone for revision.',
    LEFT, PAGE_H - 116, { size: 9.5, color: '#64748b', width: CONTENT_W, lineGap: 2 }
  );

  drawFooter(ctx);
}

function drawContents(ctx, data, pageMap) {
  newPage(ctx);
  heading(ctx, 'Contents', { size: 22, after: 4 });
  writeText(ctx.doc, `${data.subject.name}  -  Class ${data.subject.class}  -  ${data.subject.board}`, LEFT, ctx.y, {
    size: 10, color: '#64748b', width: CONTENT_W
  });
  ctx.y += 26;

  data.chapters.forEach((chapter) => {
    ensure(ctx, 22);
    const pageLabel = pageMap ? String(pageMap.get(chapter.position) ?? '') : '-';
    const doc = ctx.doc;
    doc.font('Helvetica').fontSize(11).fillColor('#334155');
    const height = doc.heightOfString(chapter.title, { width: 390 });
    writeText(doc, `${chapter.position}.  ${chapter.title}`, LEFT, ctx.y, { size: 11, color: '#334155', width: 390 });
    doc.font('Helvetica').fontSize(11).fillColor('#334155')
      .text(pageLabel, LEFT + 400, ctx.y, { width: CONTENT_W - 400, align: 'right' });
    ctx.y += Math.max(height, 14) + 7;
  });

  ctx.y += 14;
  ensure(ctx, 40);
  writeText(ctx.doc, 'Each chapter has a summary, key concepts, formulas or definitions, examples, and 10 questions with answers.', LEFT, ctx.y, {
    size: 9.5, color: '#64748b', width: CONTENT_W, lineGap: 2
  });
}

function drawTable(ctx, table) {
  if (!table || !table.rows || table.rows.length === 0) return;
  const colW = 235;
  const tableDoc = ctx.doc;

  tableDoc.font('Helvetica-Bold').fontSize(9.5);
  const headH = Math.max(
    tableDoc.heightOfString(String(table.head[0] || ''), { width: colW }),
    tableDoc.heightOfString(String(table.head[1] || ''), { width: colW })
  );
  ensure(ctx, headH + 8);
  table.head.forEach((cell, index) => {
    writeText(tableDoc, cell, LEFT + index * (colW + 13), ctx.y, { size: 9.5, bold: true, color: '#0f172a', width: colW });
  });
  ctx.y += headH + 6;
  ctx.doc.moveTo(LEFT, ctx.y).lineTo(LEFT + CONTENT_W, ctx.y).strokeColor('#cbd5e1').lineWidth(0.6).stroke();
  ctx.y += 6;

  for (const row of table.rows) {
    const heights = row.map((cell) => {
      tableDoc.font('Helvetica').fontSize(9.5);
      return tableDoc.heightOfString(String(cell), { width: colW });
    });
    const rowH = Math.max(...heights);
    ensure(ctx, rowH + 10);
    row.forEach((cell, index) => {
      writeText(tableDoc, String(cell), LEFT + index * (colW + 13), ctx.y, { size: 9.5, color: '#334155', width: colW, lineGap: 1 });
    });
    ctx.y += rowH + 8;
  }
}

function drawChapter(ctx, data, chapter) {
  const { doc, subject } = ctx;
  newPage(ctx);
  const startPage = ctx.page;
  ctx.chapterPages.set(chapter.position, startPage);

  doc.rect(0, 0, PAGE_W, 102).fill('#1d4ed8');
  writeText(doc, `CHAPTER ${chapter.position}`, LEFT, 34, { size: 10, bold: true, color: '#bfdbfe' });
  writeText(doc, chapter.title, LEFT, 52, { size: 20, bold: true, color: '#ffffff', width: CONTENT_W });
  ctx.y = 126;

  const notes = notesFor(subject, chapter);

  heading(ctx, '1. Quick Summary');
  block(ctx, notes.summary, { size: 10.5, lineGap: 2.5, after: 10 });

  heading(ctx, '2. Key Concepts');
  (notes.concepts || []).forEach((point, index) => {
    block(ctx, `${index + 1}. ${point}`, { size: 10.5, lineGap: 2, after: 4, x: 62, width: CONTENT_W - 8 });
  });
  ctx.y += 8;

  heading(ctx, '3. Important Formulas / Definitions');
  drawTable(ctx, notes.table);
  ctx.y += 6;

  heading(ctx, '4. Examples');
  (notes.examples || []).forEach((example, index) => {
    ensure(ctx, 46);
    block(ctx, `Example ${index + 1}: ${example.title}`, { size: 10.5, bold: true, color: '#1d4ed8', after: 3 });
    (example.steps || []).forEach((step, stepIndex) => {
      block(ctx, `${stepIndex + 1}. ${step}`, { size: 10, lineGap: 2, after: 3, x: 62, width: CONTENT_W - 8 });
    });
    ctx.y += 6;
  });
  ctx.y += 4;

  heading(ctx, '5. Questions and Answers');
  const letter = (index) => String.fromCharCode(65 + index);
  (notes.mcq || []).forEach((item, index) => {
    ensure(ctx, 48);
    block(ctx, `Q${index + 1}. ${item.q}`, { size: 10, bold: true, color: '#334155', after: 2 });
    const opts = (item.options || []).map((opt, i) => `${letter(i)}. ${opt}`).join('    ');
    if (opts) block(ctx, opts, { size: 9.5, color: '#475569', lineGap: 1.5, after: 2, x: 62, width: CONTENT_W - 8 });
    block(ctx, `Answer: ${letter(item.answer)}. ${item.why}`, { size: 9.5, bold: true, color: '#166534', lineGap: 1.5, after: 8, x: 62, width: CONTENT_W - 8 });
  });
  (notes.short || []).forEach((item, index) => {
    ensure(ctx, 46);
    const number = (notes.mcq || []).length + index + 1;
    block(ctx, `Q${number}. ${item.q}`, { size: 10, bold: true, color: '#334155', after: 2 });
    block(ctx, `Answer: ${item.answer}`, { size: 9.5, color: '#166534', lineGap: 1.5, after: 8, x: 62, width: CONTENT_W - 8 });
  });

  // Every chapter must have at least 2 pages. If the notes fit on one page,
  // add a real revision page with a plan and self-check questions.
  if (ctx.page - startPage + 1 < 2) {
    newPage(ctx);
    drawRevisionPage(ctx, data, chapter, notes);
  }
}

function drawRevisionPage(ctx, data, chapter, notes) {
  const plan = studyPlan(data.subject, chapter);
  heading(ctx, '6. Revision Plan', { size: 15, after: 8 });
  writeText(ctx.doc, `Use this plan for "${chapter.title}". It takes about ${plan.minutes} minutes.`, LEFT, ctx.y, {
    size: 10, color: '#64748b', width: CONTENT_W
  });
  ctx.y += 22;
  plan.plan.forEach((step, index) => {
    block(ctx, `${index + 1}. ${step}`, { size: 10.5, lineGap: 2.5, after: 6 });
  });
  ctx.y += 8;

  heading(ctx, 'Self-check', { size: 13, after: 6 });
  (plan.flashcards || []).forEach((card, index) => {
    block(ctx, `${index + 1}. ${card.q}`, { size: 10, bold: true, color: '#334155', after: 2 });
    block(ctx, `Answer: ${card.a}`, { size: 9.5, color: '#166534', lineGap: 1.5, after: 6, x: 62, width: CONTENT_W - 8 });
  });

  if (notes.table && notes.table.rows && notes.table.rows.length) {
    ctx.y += 6;
    heading(ctx, 'Remember these points', { size: 12, after: 6 });
    notes.table.rows.forEach((row) => {
      block(ctx, `${row[0]}: ${row[1]}`, { size: 9.5, lineGap: 1.5, after: 4, x: 62, width: CONTENT_W - 8 });
    });
  }
}

function drawBook(ctx, data, pageMap) {
  drawTitlePage(ctx, data);
  if (data.preview) return;
  drawContents(ctx, data, pageMap);
  data.chapters.forEach((chapter) => drawChapter(ctx, data, chapter));
}

function buildOnce(data, pageMap) {
  return new Promise((resolve, reject) => {
    const doc = newDocument(data.subject);
    const ctx = { doc, subject: data.subject, page: 1, y: TOP, chapterPages: new Map() };
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve({ buffer: Buffer.concat(chunks), chapterPages: ctx.chapterPages, totalPages: ctx.page }));
    doc.on('error', reject);

    try {
      drawBook(ctx, data, pageMap);
      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

// Build the whole book in memory first. If a font fails, the route can send a
// clean error instead of a broken download or a crash in the middle of a stream.
// The contents page needs real page numbers, so the book is laid out once with
// placeholders and once with the numbers. Both passes use the same layout.
// Layout check helper: the page each chapter starts on, and the total pages.
export function buildBookLayout({ subject, chapters }) {
  const data = { subject, chapters, preview: false, order: { order_no: 'CHECK', price: 10 }, student: { name: 'Check', phone: '0000000000' } };
  return buildOnce(data, null).then((first) => buildOnce(data, first.chapterPages))
    .then((second) => ({ totalPages: second.totalPages, chapterPages: second.chapterPages }));
}

export function buildBookPdf({ order, student, subject, chapters, preview = false }) {
  const data = { order, student, subject, chapters, preview };
  if (preview) {
    return buildOnce({ ...data, preview: true }, null).then((result) => result.buffer);
  }
  return buildOnce(data, null).then((first) =>
    buildOnce(data, first.chapterPages).then((second) => second.buffer)
  );
}
