import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { db, syncCurriculum } from './src/db.js';
import { query } from './src/pg.js';
import { ensureOrdersSchema } from './src/schema.js';
import { BOARDS, studyPage } from './src/seed.js';
import { buildBookPdf } from './src/pdf.js';
import { notesPayload, studyPlan } from './src/notes.js';

// Load .env when it exists. Host secrets are already in process.env and win.
try {
  process.loadEnvFile();
} catch (error) {
  // No .env file in this environment.
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
// The Admin PIN comes from the ADMIN_PIN secret. Use 1234 only when it is missing.
const ADMIN_PIN = String(process.env.ADMIN_PIN || '').trim() || '1234';
const UPI_ID = '7980026070@fam';
const PRICE = 10;
const PREMIUM_PRICE = 49;
const STREAMS = ['Science', 'Commerce', 'Arts'];
const SESSION_DAYS = 30;
const ADMIN_HOURS = 8;
// A real UTR unlocks the PDF at once. The admin checks the payment after that.
const UNLOCKED_STATUSES = ['approved', 'auto_approved'];

await syncCurriculum();

// Make the orders table ready as soon as DATABASE_URL is set.
if (process.env.DATABASE_URL) {
  try {
    await ensureOrdersSchema();
    console.log('Orders database is ready.');
  } catch (error) {
    console.error('Could not prepare the orders database:', error.message);
  }
}

// A chapter shows a page count in the list. The PDF gives each chapter a
// short set of pages, so keep the number steady for the same chapter.
const chapterPages = (position) => 8 + (position % 5) * 2;

// One proxy (the preview/deploy host) sits in front of the app.
app.set('trust proxy', 1);
app.use(express.json({ limit: '2mb' }));
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders(res, filePath) {
    if (filePath.endsWith('manifest.webmanifest')) {
      res.setHeader('Content-Type', 'application/manifest+json');
      res.setHeader('Cache-Control', 'no-cache');
    }
    if (filePath.endsWith('sw.js')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

const now = () => new Date().toISOString();

// Express 4 does not forward a rejected promise: hand async route errors to the error handler.
const wrap = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i <= 0) continue;
    try {
      out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
    } catch (error) {
      // Ignore a malformed cookie instead of failing the request.
    }
  }
  return out;
}

function setCookie(req, res, name, value, maxAge) {
  const secure = req.secure ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`
  );
}

function clearCookie(req, res, name) {
  const secure = req.secure ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${name}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
}

function olderThan(isoNow, hours) {
  return new Date(new Date(isoNow).getTime() - hours * 60 * 60 * 1000).toISOString();
}

function currentStudent(req) {
  const token = parseCookies(req).sid;
  if (!token) return null;
  return db.prepare(`
    SELECT st.id, st.name, st.phone
    FROM sessions s JOIN students st ON st.id = s.student_id
    WHERE s.token = ? AND s.created_at >= ? AND st.blocked = 0
  `).get(token, olderThan(now(), SESSION_DAYS * 24)) || null;
}

function isAdmin(req) {
  const token = parseCookies(req).admin;
  if (!token) return false;
  return !!db
    .prepare('SELECT token FROM admin_sessions WHERE token = ? AND created_at >= ?')
    .get(token, olderThan(now(), ADMIN_HOURS));
}

function requireStudent(req, res, next) {
  const student = currentStudent(req);
  if (!student) return res.status(401).json({ error: 'Please log in with your name and phone number.' });
  req.student = student;
  next();
}

function requireAdmin(req, res, next) {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Admin login required.' });
  next();
}

async function orderNo() {
  const d = new Date();
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  for (let attempt = 0; attempt < 20; attempt++) {
    const candidate = `EN${stamp}-${crypto.randomInt(10000, 99999)}`;
    const seen = await query('SELECT 1 FROM orders WHERE order_no = $1', [candidate]);
    if (seen.rowCount === 0) return candidate;
  }
  return `EN${stamp}-${Date.now().toString().slice(-6)}`;
}

const ORDER_COLUMNS = `id, order_no, student_id, subject_id, price, utr, status, reject_reason,
  board, subject_class, subject_name, subject_slug, screenshot, plan, stream, created_at, utr_at, reviewed_at`;

// Orders live in Postgres. Subjects, chapters and students stay in SQLite, so
// add their details here instead of a cross-database join.
function enrichOrders(rows) {
  const subjectStmt = db.prepare('SELECT id, name, class, board, slug FROM subjects WHERE id = ?');
  const studentStmt = db.prepare('SELECT name, phone, blocked FROM students WHERE id = ?');
  const chapterStmt = db.prepare('SELECT COUNT(*) AS n FROM chapters WHERE subject_id = ?');

  return rows.map((order) => {
    const subject = subjectStmt.get(order.subject_id) || null;
    const student = studentStmt.get(order.student_id) || null;
    // The subject table can change with a syllabus update. Fall back to the
    // copy saved on the order, so an old order never goes blank.
    return {
      ...order,
      subject_name: subject ? subject.name : (order.subject_name || 'Book no longer listed'),
      class: subject ? subject.class : (order.subject_class || null),
      board: subject ? subject.board : (order.board || null),
      slug: subject ? subject.slug : (order.subject_slug || null),
      student_name: student ? student.name : null,
      student_phone: student ? student.phone : null,
      student_blocked: student ? Boolean(student.blocked) : false,
      chapter_count: subject ? chapterStmt.get(subject.id).n : 0
    };
  });
}

async function orderWithSubject(id) {
  const { rows } = await query(`SELECT ${ORDER_COLUMNS} FROM orders WHERE id = $1`, [id]);
  return rows.length === 0 ? null : enrichOrders(rows)[0];
}

// ---------- Public data ----------

app.get('/api/bootstrap', (req, res) => {
  res.json({
    boards: BOARDS,
    price: PRICE,
    premiumPrice: PREMIUM_PRICE,
    upiId: UPI_ID
  });
});

app.get('/api/subjects', (req, res) => {
  const board = String(req.query.board || '').toUpperCase();
  const cls = Number(req.query.class);
  const boardInfo = BOARDS.find((b) => b.code === board);
  if (!boardInfo) return res.status(400).json({ error: 'Unknown board.' });
  if (!boardInfo.classes.includes(cls)) return res.status(400).json({ error: `Class ${cls} is not available for ${board}.` });

  const subjects = db.prepare(`
    SELECT s.id, s.name, s.slug, s.description, s.price, s.stream,
           (SELECT COUNT(*) FROM chapters c WHERE c.subject_id = s.id) AS chapter_count
    FROM subjects s
    WHERE s.board = ? AND s.class = ?
    ORDER BY s.stream, s.position, s.id
  `).all(board, cls);

  res.json({ board: boardInfo, class: cls, subjects });
});

app.get('/api/search', (req, res) => {
  const raw = String(req.query.q || '').trim();
  const q = raw.toLowerCase();
  if (q.length < 2) return res.json({ results: [] });
  const classMatch = raw.match(/\d+/);
  const classNum = classMatch ? Number(classMatch[0]) : null;
  const subjects = db.prepare(`
    SELECT s.id, s.name, s.slug, s.board, s.class, s.stream,
           (SELECT COUNT(*) FROM chapters c WHERE c.subject_id = s.id) AS chapter_count
    FROM subjects s
    WHERE LOWER(s.name) LIKE ? OR LOWER(s.description) LIKE ?
       OR LOWER(s.board) LIKE ? OR (? IS NOT NULL AND s.class = ?)
    ORDER BY s.board, s.class, s.name
    LIMIT 50
  `).all('%' + q + '%', '%' + q + '%', '%' + q + '%', classNum, classNum);
  const chapterHits = db.prepare(`
    SELECT c.subject_id, c.title, s.name AS subject_name, s.board, s.class
    FROM chapters c JOIN subjects s ON s.id = c.subject_id
    WHERE LOWER(c.title) LIKE ?
       OR LOWER(s.board) LIKE ? OR (? IS NOT NULL AND s.class = ?)
    LIMIT 50
  `).all('%' + q + '%', '%' + q + '%', classNum, classNum);
  const bySubject = new Map();
  for (const s of subjects) bySubject.set(s.id, { type: 'subject', id: s.id, name: s.name, board: s.board, class: s.class, stream: s.stream, chapterCount: s.chapter_count });
  const results = [...bySubject.values()];
  const seenSubjects = new Set(results.map((r) => r.id));
  for (const ch of chapterHits) {
    if (!seenSubjects.has(ch.subject_id)) {
      seenSubjects.add(ch.subject_id);
      results.push({ type: 'chapter', id: ch.subject_id, name: ch.subject_name, board: ch.board, class: ch.class, chapter: ch.title });
    }
  }
  res.json({ results: results.slice(0, 50) });
});

app.get('/api/subjects/:id', (req, res) => {
  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(Number(req.params.id));
  if (!subject) return res.status(404).json({ error: 'Subject not found.' });
  const chapters = db.prepare(
    'SELECT id, position, title, summary FROM chapters WHERE subject_id = ? ORDER BY position'
  ).all(subject.id).map((chapter) => ({ ...chapter, pages: chapterPages(chapter.position) }));
  res.json({ subject, chapters, price: subject.price, upiId: UPI_ID });
});

app.get('/api/chapters/:id/preview', (req, res) => {
  const chapter = db.prepare('SELECT * FROM chapters WHERE id = ?').get(Number(req.params.id));
  if (!chapter) return res.status(404).json({ error: 'Chapter not found.' });
  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(chapter.subject_id);
  let firstPage = 8;
  const contents = db.prepare(
    'SELECT position, title FROM chapters WHERE subject_id = ? ORDER BY position'
  ).all(subject.id).map((row) => {
    const entry = { ...row, page: firstPage };
    firstPage += chapterPages(row.position);
    return entry;
  });

  // The free preview shows exactly the first two pages of the chapter.
  const page = studyPage(subject.name, chapter.title, subject.class, subject.board);
  const freePages = [
    { label: 'Page 1', heading: page.heading, intro: page.intro, sections: [page.sections[0]] },
    { label: 'Page 2', heading: page.sections[1].heading, intro: page.sections[1].body, sections: [], keyPoints: page.keyPoints }
  ];
  res.json({ chapter: { ...chapter, pages: chapterPages(chapter.position) }, subject, contents, freePages });
});

// A student can read the paid part of a chapter only after an approved order.
// An admin session can read it too, to check the content.
async function chapterAccess(req, subject) {
  if (isAdmin(req)) return 'admin';
  const student = currentStudent(req);
  if (!student) return null;
  try {
    const { rows } = await query(
      "SELECT 1 FROM orders WHERE student_id = $1 AND subject_id = $2 AND status IN ('approved', 'auto_approved') LIMIT 1",
      [student.id, subject.id]
    );
    if (rows.length > 0) return 'paid';
    // A premium pass unlocks every subject in its exact board + class + stream.
    const pass = await query(
      `SELECT 1 FROM orders WHERE student_id = $1 AND plan = 'premium' AND status IN ('approved', 'auto_approved')
         AND board = $2 AND subject_class = $3 AND COALESCE(stream, '') = $4 LIMIT 1`,
      [student.id, subject.board, subject.class, subject.stream || '']
    );
    return pass.rows.length > 0 ? 'premium' : null;
  } catch (error) {
    console.error('Could not check the order for chapter access:', error.message);
    return null;
  }
}

app.get('/api/chapters/:id/notes', wrap(async (req, res) => {
  const chapter = db.prepare('SELECT * FROM chapters WHERE id = ?').get(Number(req.params.id));
  if (!chapter) return res.status(404).json({ error: 'Chapter not found.' });
  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(chapter.subject_id);
  const access = await chapterAccess(req, subject);
  res.json({
    chapter: { ...chapter, pages: chapterPages(chapter.position) },
    subject: {
      id: subject.id, name: subject.name, slug: subject.slug, class: subject.class,
      board: subject.board, description: subject.description
    },
    price: subject.price,
    totalPages: chapterPages(chapter.position),
    unlocked: Boolean(access),
    access: access || 'none',
    notes: notesPayload(subject, chapter, Boolean(access))
  });
}));

app.post('/api/chapters/:id/ai-notes', wrap(async (req, res) => {
  const chapter = db.prepare('SELECT * FROM chapters WHERE id = ?').get(Number(req.params.id));
  if (!chapter) return res.status(404).json({ error: 'Chapter not found.' });
  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(chapter.subject_id);
  res.json({ plan: studyPlan(subject, chapter), chapter: chapter.title, subject: subject.name });
}));

// ---------- Student login ----------

app.post('/api/login', (req, res) => {
  const name = String(req.body?.name || '').trim().replace(/\s+/g, ' ');
  const phone = String(req.body?.phone || '').replace(/\D/g, '');
  if (name.length < 2 || name.length > 60) return res.status(400).json({ error: 'Enter your name (2 to 60 letters).' });
  if (!/^[6-9]\d{9}$/.test(phone)) return res.status(400).json({ error: 'Enter a valid 10 digit Indian mobile number.' });

  let student = db.prepare('SELECT id, name, phone, blocked FROM students WHERE phone = ?').get(phone);
  // A number that the admin blocked cannot log in again.
  if (student && student.blocked) {
    return res.status(403).json({ error: 'This mobile number is blocked. Please contact support on WhatsApp.' });
  }
  if (!student) {
    const info = db.prepare('INSERT INTO students (name, phone, created_at) VALUES (?, ?, ?)').run(name, phone, now());
    student = { id: Number(info.lastInsertRowid), name, phone };
  }

  const token = crypto.randomBytes(24).toString('hex');
  const createdAt = now();
  db.prepare('INSERT INTO sessions (token, student_id, created_at) VALUES (?, ?, ?)').run(token, student.id, createdAt);
  db.prepare('DELETE FROM sessions WHERE created_at < ?').run(olderThan(createdAt, SESSION_DAYS * 24));
  setCookie(req, res, 'sid', token, SESSION_DAYS * 24 * 60 * 60);
  res.json({ student });
});

app.post('/api/logout', (req, res) => {
  const token = parseCookies(req).sid;
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  clearCookie(req, res, 'sid');
  res.json({ ok: true });
});

app.get('/api/me', (req, res) => {
  const student = currentStudent(req);
  res.json({ student, admin: isAdmin(req) });
});

// ---------- Orders ----------

app.post('/api/orders', requireStudent, wrap(async (req, res) => {
  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(Number(req.body?.subjectId));
  if (!subject) return res.status(404).json({ error: 'Subject not found.' });

  const { rows } = await query(
    'SELECT id, status FROM orders WHERE student_id = $1 AND subject_id = $2 ORDER BY id DESC LIMIT 1',
    [req.student.id, subject.id]
  );
  const existing = rows[0];

  if (existing && UNLOCKED_STATUSES.includes(existing.status)) {
    return res.status(409).json({ error: 'You already own this book. Open My Orders to download it.', orderId: existing.id });
  }
  if (existing && existing.status === 'unpaid') {
    return res.json({ order: await orderWithSubject(existing.id) });
  }

  const inserted = await query(
    `INSERT INTO orders (order_no, student_id, subject_id, price, status, created_at,
       board, subject_class, subject_name, subject_slug)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id`,
    [
      await orderNo(), req.student.id, subject.id, PRICE, 'unpaid', now(),
      subject.board, subject.class, subject.name, subject.slug
    ]
  );

  res.status(201).json({ order: await orderWithSubject(inserted.rows[0].id) });
}));

// Premium pass: pay once for every subject of one exact board + class + stream.
app.post('/api/orders/premium', requireStudent, wrap(async (req, res) => {
  const boardCode = String(req.body?.board || '').toUpperCase();
  const cls = Number(req.body?.class);
  const board = BOARDS.find((item) => item.code === boardCode);
  if (!board) return res.status(400).json({ error: 'Unknown board.' });
  if (!board.classes.includes(cls)) return res.status(400).json({ error: `Class ${cls} is not available for ${board.code}.` });

  // Only classes 11 and 12 have streams. Other classes use an empty stream.
  const hasStreams = cls >= 11;
  const stream = hasStreams ? String(req.body?.stream || '').trim() : '';
  if (hasStreams && !STREAMS.includes(stream)) {
    return res.status(400).json({ error: 'Choose a stream: Science, Commerce or Arts.' });
  }
  if (hasStreams) {
    const count = db.prepare('SELECT COUNT(*) AS n FROM subjects WHERE board = ? AND class = ? AND stream = ?')
      .get(board.code, cls, stream).n;
    if (count === 0) return res.status(400).json({ error: `No subjects found for ${board.code} Class ${cls} ${stream}.` });
  }

  const label = `Premium: all ${board.code} Class ${cls}${stream ? ' ' + stream : ''} subjects`;
  const { rows } = await query(
    `SELECT id, status FROM orders WHERE student_id = $1 AND plan = 'premium'
       AND board = $2 AND subject_class = $3 AND COALESCE(stream, '') = $4
     ORDER BY id DESC LIMIT 1`,
    [req.student.id, board.code, cls, stream]
  );
  const existing = rows[0];
  if (existing && UNLOCKED_STATUSES.includes(existing.status)) {
    return res.status(409).json({ error: 'This premium pass is already unlocked. Open My Notes to download.', orderId: existing.id });
  }
  if (existing && existing.status === 'unpaid') {
    return res.json({ order: await orderWithSubject(existing.id) });
  }

  const inserted = await query(
    `INSERT INTO orders (order_no, student_id, subject_id, price, status, created_at,
       board, subject_class, subject_name, subject_slug, plan, stream)
     VALUES ($1, $2, 0, $3, $4, $5, $6, $7, $8, $9, 'premium', $10) RETURNING id`,
    [await orderNo(), req.student.id, PREMIUM_PRICE, 'unpaid', now(), board.code, cls, label, '', stream]
  );

  res.status(201).json({ order: await orderWithSubject(inserted.rows[0].id) });
}));

app.get('/api/orders', requireStudent, wrap(async (req, res) => {
  const { rows } = await query(
    `SELECT ${ORDER_COLUMNS} FROM orders WHERE student_id = $1 ORDER BY id DESC`,
    [req.student.id]
  );
  res.json({ orders: enrichOrders(rows), upiId: UPI_ID });
}));

app.get('/api/orders/:id', requireStudent, wrap(async (req, res) => {
  const order = await orderWithSubject(Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.student_id !== req.student.id) return res.status(403).json({ error: 'This order belongs to another student.' });
  res.json({ order, upiId: UPI_ID });
}));

function isRealUtr(utr) {
  if (!/^[0-9]{12}$/.test(utr)) return false;
  if (/^(\d)\1{11}$/.test(utr)) return false;
  if (utr === '123456789012' || utr === '012345678901') return false;
  return true;
}

app.post('/api/orders/:id/utr', requireStudent, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const order = await orderWithSubject(id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.student_id !== req.student.id) return res.status(403).json({ error: 'This order belongs to another student.' });
  if (UNLOCKED_STATUSES.includes(order.status)) {
    return res.status(409).json({ error: 'This order is already unlocked.' });
  }
  if (order.status === 'revoked') {
    return res.status(409).json({ error: 'Access for this order was revoked and this number is blocked.' });
  }

  const utr = String(req.body?.utr || '').trim();
  // A real UTR is exactly 12 digits. Reject test values and repeated digits.
  if (!isRealUtr(utr)) {
    return res.status(400).json({ error: 'Enter the 12-digit UTR from your UPI app after payment' });
  }

  let screenshot = null;
  if (req.body?.screenshot) {
    const raw = String(req.body.screenshot);
    if (!/^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/.test(raw)) {
      return res.status(400).json({ error: 'Screenshot must be a PNG, JPG or WebP image.' });
    }
    if (raw.length > 1_500_000) {
      return res.status(400).json({ error: 'Screenshot is too large. Please use an image under 1 MB.' });
    }
    screenshot = raw;
  }

  // A rejected order does not hold its UTR: the student may pay and send the same UTR again.
  const duplicate = await query(
    "SELECT order_no FROM orders WHERE utr = $1 AND id <> $2 AND status <> 'unpaid'",
    [utr, id]
  );
  if (duplicate.rowCount > 0) {
    return res.status(409).json({ error: 'This UTR is already used for another order. Use the UTR of this payment only once.' });
  }

  try {
    // Unlock at once. The admin checks the UTR after this.
    await query("UPDATE orders SET utr = $1, status = 'auto_approved', utr_at = $2, screenshot = $3 WHERE id = $4", [utr, now(), screenshot, id]);
  } catch (error) {
    // Unique index idx_orders_utr holds the same rule for two requests at once.
    if (error.code === '23505' || String(error.message).includes('idx_orders_utr')) {
      return res.status(409).json({ error: 'This UTR is already used for another order.' });
    }
    throw error;
  }

  res.json({ order: await orderWithSubject(id) });
}));

// A UPI QR for this order. The student scans it in any UPI app.
app.get('/api/orders/:id/qr', requireStudent, wrap(async (req, res) => {
  const order = await orderWithSubject(Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.student_id !== req.student.id) return res.status(403).json({ error: 'This order belongs to another student.' });

  const note = encodeURIComponent(`EduNotes ${order.order_no}`);
  const upi = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=EduNotes%20AI&am=${order.price}&cu=INR&tn=${note}`;
  try {
    const png = await QRCode.toBuffer(upi, { width: 320, margin: 1, errorCorrectionLevel: 'M' });
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'private, max-age=300');
    res.send(png);
  } catch (error) {
    console.error('Could not make the UPI QR:', error);
    if (!res.headersSent) res.status(500).json({ error: 'The QR code could not be made.' });
  }
}));

async function sendBookPdf(res, order, subject) {
  const chapters = db.prepare(
    'SELECT position, title FROM chapters WHERE subject_id = ? ORDER BY position'
  ).all(subject.id);

  try {
    const pdf = await buildBookPdf({
      order,
      student: { name: order.student_name, phone: order.student_phone },
      subject,
      chapters
    });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="EduNotes-${subject.slug}-class${subject.class}.pdf"`);
    res.send(pdf);
  } catch (error) {
    console.error('Could not build the PDF:', error);
    if (!res.headersSent) res.status(500).json({ error: 'The PDF could not be made. Please try again.' });
  }
}

// Free first-page preview. The full book is only sent after payment approval.
app.get('/api/subjects/:id/preview.pdf', wrap(async (req, res) => {
  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(Number(req.params.id));
  if (!subject) return res.status(404).json({ error: 'Subject not found.' });
  const chapters = db.prepare(
    'SELECT position, title FROM chapters WHERE subject_id = ? ORDER BY position'
  ).all(subject.id);

  try {
    const pdf = await buildBookPdf({ subject, chapters, preview: true });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="EduNotes-${subject.slug}-preview.pdf"`);
    res.setHeader('Cache-Control', 'public, max-age=600');
    res.send(pdf);
  } catch (error) {
    console.error('Could not build the preview PDF:', error);
    if (!res.headersSent) res.status(500).json({ error: 'The preview could not be made. Please try again.' });
  }
}));

app.get('/api/orders/:id/pdf', requireStudent, wrap(async (req, res) => {
  const order = await orderWithSubject(Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.student_id !== req.student.id) return res.status(403).json({ error: 'This order belongs to another student.' });
  if (!UNLOCKED_STATUSES.includes(order.status)) return res.status(403).json({ error: 'This order is not unlocked. Submit the UTR first.' });
  if (order.plan === 'premium') return res.status(400).json({ error: 'This premium pass has one PDF per subject. Open My Notes to download them.' });

  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(order.subject_id);
  if (!subject) return res.status(410).json({ error: 'This book is no longer listed. Ask the admin for a refund.' });
  await sendBookPdf(res, order, subject);
}));

// Subjects inside an approved premium pass, and the PDF of one of them.
app.get('/api/premium/:id/subjects', requireStudent, wrap(async (req, res) => {
  const order = await orderWithSubject(Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.student_id !== req.student.id) return res.status(403).json({ error: 'This order belongs to another student.' });
  if (order.plan !== 'premium') return res.status(400).json({ error: 'This is not a premium pass.' });
  if (!UNLOCKED_STATUSES.includes(order.status)) return res.status(403).json({ error: 'This order is not unlocked. Submit the UTR first.' });

  const subjects = db.prepare(`
    SELECT s.id, s.name, s.slug, s.description, s.stream,
           (SELECT COUNT(*) FROM chapters c WHERE c.subject_id = s.id) AS chapter_count
    FROM subjects s
    WHERE s.board = ? AND s.class = ? AND s.stream = ?
    ORDER BY s.position, s.id
  `).all(order.board, order.subject_class, order.stream || '');
  res.json({ order, subjects });
}));

app.get('/api/premium/:id/pdf/:subjectId', requireStudent, wrap(async (req, res) => {
  const order = await orderWithSubject(Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.student_id !== req.student.id) return res.status(403).json({ error: 'This order belongs to another student.' });
  if (order.plan !== 'premium') return res.status(400).json({ error: 'This is not a premium pass.' });
  if (!UNLOCKED_STATUSES.includes(order.status)) return res.status(403).json({ error: 'This order is not unlocked. Submit the UTR first.' });

  const subject = db.prepare('SELECT * FROM subjects WHERE id = ?').get(Number(req.params.subjectId));
  if (!subject) return res.status(404).json({ error: 'Subject not found.' });
  if (subject.board !== order.board || subject.class !== order.subject_class || (subject.stream || '') !== (order.stream || '')) {
    return res.status(403).json({ error: 'This subject is not in your premium pass.' });
  }
  await sendBookPdf(res, order, subject);
}));

// ---------- Admin ----------

const adminAttempts = new Map();

app.post('/api/admin/login', (req, res) => {
  if (adminAttempts.size > 500) {
    const cutoff = Date.now() - 10 * 60 * 1000;
    for (const [key, record] of adminAttempts) {
      if (record.first < cutoff) adminAttempts.delete(key);
    }
  }
  const ip = req.ip || 'unknown';
  const record = adminAttempts.get(ip) || { count: 0, first: Date.now() };
  if (Date.now() - record.first > 10 * 60 * 1000) {
    record.count = 0;
    record.first = Date.now();
  }
  if (record.count >= 8) {
    return res.status(429).json({ error: 'Too many wrong PIN attempts. Try again after 10 minutes.' });
  }

  const pin = String(req.body?.pin || '').trim();
  if (pin !== ADMIN_PIN) {
    record.count += 1;
    adminAttempts.set(ip, record);
    return res.status(401).json({ error: 'Wrong PIN.' });
  }

  adminAttempts.delete(ip);
  const token = crypto.randomBytes(24).toString('hex');
  const createdAt = now();
  db.prepare('INSERT INTO admin_sessions (token, created_at) VALUES (?, ?)').run(token, createdAt);
  db.prepare('DELETE FROM admin_sessions WHERE created_at < ?').run(olderThan(createdAt, ADMIN_HOURS));
  setCookie(req, res, 'admin', token, ADMIN_HOURS * 60 * 60);
  res.json({ ok: true });
});

app.post('/api/admin/logout', (req, res) => {
  const token = parseCookies(req).admin;
  if (token) db.prepare('DELETE FROM admin_sessions WHERE token = ?').run(token);
  clearCookie(req, res, 'admin');
  res.json({ ok: true });
});

app.get('/api/admin/me', (req, res) => {
  res.json({ admin: isAdmin(req) });
});

app.get('/api/admin/orders', requireAdmin, wrap(async (req, res) => {
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: 'Orders need a database. Set DATABASE_URL and restart the server.' });
  }
  const phoneSearch = String(req.query.phone || '').trim();
  const digits = phoneSearch.replace(/\D/g, '');
  // A search with no digits cannot match any phone number.
  if (phoneSearch && !digits) return res.json({ orders: [], upiId: UPI_ID });

  if (digits) {
    const ids = db.prepare('SELECT id FROM students WHERE phone LIKE ?').all('%' + digits + '%').map((row) => row.id);
    if (ids.length === 0) return res.json({ orders: [], upiId: UPI_ID });
    const { rows } = await query(`
      SELECT ${ORDER_COLUMNS} FROM orders
      WHERE status <> 'unpaid' AND student_id = ANY($1::int[])
      ORDER BY COALESCE(utr_at, created_at) DESC
      LIMIT 200
    `, [ids]);
    return res.json({ orders: enrichOrders(rows), upiId: UPI_ID });
  }

  const { rows } = await query(`
    SELECT ${ORDER_COLUMNS} FROM orders
    WHERE status <> 'unpaid'
    ORDER BY COALESCE(utr_at, created_at) DESC
    LIMIT 200
  `);
  // Every order with a UTR. The admin checks each one after the PDF unlocked.
  res.json({ orders: enrichOrders(rows), upiId: UPI_ID });
}));

// A fake UTR: remove access and block the student's phone number.
app.post('/api/admin/orders/:id/revoke', requireAdmin, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const { rows } = await query('SELECT id, student_id, status FROM orders WHERE id = $1', [id]);
  const order = rows[0];
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.status === 'unpaid') return res.status(409).json({ error: 'This order has no UTR yet.' });
  if (order.status === 'revoked') return res.status(409).json({ error: 'This order is already revoked.' });

  const reason = String(req.body?.reason || '').trim().replace(/\s+/g, ' ').slice(0, 300)
    || 'Payment not found in the UPI account. Access revoked and number blocked.';
  const updated = await query(
    "UPDATE orders SET status = 'revoked', reviewed_at = $1, reject_reason = $2 WHERE id = $3 AND status <> 'revoked'",
    [now(), reason, id]
  );
  if (updated.rowCount === 0) return res.status(409).json({ error: 'This order is already revoked.' });

  // Block the phone in the student table and end every open session.
  db.prepare('UPDATE students SET blocked = 1 WHERE id = ?').run(order.student_id);
  db.prepare('DELETE FROM sessions WHERE student_id = ?').run(order.student_id);

  res.json({ ok: true, status: 'revoked' });
}));

// The admin checked the payment again: unblock the phone and give access back.
app.post('/api/admin/orders/:id/unblock', requireAdmin, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const { rows } = await query('SELECT id, student_id, status FROM orders WHERE id = $1', [id]);
  const order = rows[0];
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.status === 'unpaid') return res.status(409).json({ error: 'This order has no UTR yet.' });

  db.prepare('UPDATE students SET blocked = 0 WHERE id = ?').run(order.student_id);
  if (order.status === 'revoked') {
    await query("UPDATE orders SET status = 'auto_approved', reject_reason = NULL, reviewed_at = NULL WHERE id = $1 AND status = 'revoked'", [id]);
  }

  res.json({ ok: true, status: order.status === 'revoked' ? 'auto_approved' : order.status });
}));

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

app.get('/sw.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'public', 'sw.js'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === 'entity.parse.failed' || error.type === 'entity.too.large') {
    return res.status(error.type === 'entity.too.large' ? 413 : 400).json({ error: 'Invalid request.' });
  }
  console.error(error);
  res.status(500).json({ error: 'Server error. Please try again.' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`EduNotes AI running on http://localhost:${PORT}`);
});
