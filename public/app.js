'use strict';

const app = document.getElementById('app');
const topnav = document.getElementById('topnav');
const state = { boards: [], upiId: '7980026070@fam', student: null, admin: false };
// Support number for WhatsApp. This is the phone of the UPI account above.
const WHATSAPP_NUMBER = '917980026070';
const previewCache = new Map();

/* ---------- helpers ---------- */

function esc(value) {
  return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function fmtDate(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

let toastTimer = null;
function toast(message, isError) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.className = 'toast show' + (isError ? ' error' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = 'toast'; }, 3200);
}

async function api(pathname, options = {}) {
  const res = await fetch('/api' + pathname, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  let data = {};
  try { data = await res.json(); } catch (e) { data = {}; }
  if (!res.ok) {
    const error = new Error(data.error || 'Something went wrong. Please try again.');
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}

function navigate(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

function goLogin(next) {
  sessionStorage.setItem('edunotes:next', next || '#/orders');
  navigate('#/login');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('Copied: ' + text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast('Copied: ' + text);
  }
}

function spinner(text) {
  return '<div class="loading">' + esc(text || 'Loading...') + '</div>';
}

const UNLOCKED_STATUSES = ['approved', 'auto_approved'];

function hasAccess(order) {
  return UNLOCKED_STATUSES.includes(order.status);
}

function statusPill(status) {
  const label = {
    unpaid: 'Unpaid', pending: 'Pending', auto_approved: 'Auto-approved',
    approved: 'Unlocked', revoked: 'Revoked', rejected: 'Rejected'
  }[status] || status;
  return '<span class="pill ' + esc(status) + '">' + esc(label) + '</span>';
}

function boardClassesLabel(board) {
  const first = board.classes[0];
  const last = board.classes[board.classes.length - 1];
  return first === last ? 'Class ' + first : 'Classes ' + first + ' to ' + last;
}

function money(amount) {
  return '₹' + amount;
}

/* ---------- top navigation ---------- */

function renderTopnav() {
  const cart = readCart().length;
  const items = [
    '<a href="#/">Boards</a>',
    '<a href="#/orders">My Orders</a>',
    '<a href="#/cart">Cart' + (cart ? ' (' + cart + ')' : '') + '</a>',
    '<a href="#/admin">Admin</a>'
  ];
  if (installPrompt && !isStandalone()) {
    items.unshift('<button class="btn install-btn" type="button" id="installAppBtn">Install App</button>');
  }
  if (state.student) {
    items.push('<a href="#/mynotes">My Notes</a>');
    items.push('<span class="who">Hi, ' + esc(state.student.name.split(' ')[0]) + '</span>');
    items.push('<button class="linkbtn" type="button" id="logoutBtn">Logout</button>');
  } else {
    items.push('<a class="btn small" href="#/login">Login</a>');
  }
  topnav.innerHTML = items.join('');
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);
  const installBtn = document.getElementById('installAppBtn');
  if (installBtn) installBtn.addEventListener('click', installApp);
}

async function logout() {
  try { await api('/logout', { method: 'POST' }); } catch (e) { /* ignore */ }
  state.student = null;
  renderTopnav();
  toast('You are logged out.');
  navigate('#/');
}

/* ---------- router ---------- */

async function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  window.scrollTo({ top: 0 });
  try {
    if (parts.length === 0) return viewHome();
    if (parts[0] === 'board' && parts[1]) {
      if (parts[2] === 'class' && parts[3]) return await viewSubjects(parts[1].toUpperCase(), Number(parts[3]));
      return await viewClasses(parts[1].toUpperCase());
    }
    if (parts[0] === 'subject' && parts[1]) return await viewSubject(Number(parts[1]));
    if (parts[0] === 'chapter' && parts[1]) return await viewChapter(Number(parts[1]));
    if (parts[0] === 'print' && parts[1] === 'chapter' && parts[2]) return await viewPrintChapter(Number(parts[2]));
    if (parts[0] === 'cart') return await viewCart();
    if (parts[0] === 'pay' && parts[1]) return await viewPayment(Number(parts[1]));
    if (parts[0] === 'orders') return await viewOrders();
    if (parts[0] === 'mynotes') return await viewMyNotes();
    if (parts[0] === 'login') return viewLogin();
    if (parts[0] === 'privacy') return viewPrivacy();
    if (parts[0] === 'contact') return viewContact();
    if (parts[0] === 'admin') return await viewAdmin();
    viewNotFound();
  } catch (error) {
    app.innerHTML = '<section class="card center"><h2>Something went wrong</h2><p class="muted">' +
      esc(error.message) + '</p><a class="btn" href="#/">Go to homepage</a></section>';
  }
}

/* ---------- home ---------- */

function viewHome() {
  const cards = state.boards.map((board) => (
    '<a class="board-card" href="#/board/' + encodeURIComponent(board.code) + '">' +
      '<span class="code">' + esc(board.name) + '</span>' +
      '<span class="name">' + esc(board.description) + '</span>' +
      '<span class="range">' + esc(boardClassesLabel(board)) + '</span>' +
    '</a>'
  )).join('');

  app.innerHTML =
    '<section class="hero">' +
      '<span class="eyebrow">6 boards · Class 6 to 12</span>' +
      '<h1>Clear chapter notes.<br>₹10 per subject · ₹49 all subjects.</h1>' +
      '<p class="lead">Pick your board and class. Read the chapter list and one free sample page. Pay ₹10 for one subject, or ₹49 for a premium pass to every subject. Download the PDFs at once after you send the UTR.</p>' +
      '<div class="hero-actions">' +
        '<button class="btn" type="button" id="browseBtn">Choose your board</button>' +
        '<a class="btn ghost" href="#/orders">My Orders</a>' +
      '</div>' +
      '<ul class="hero-points"><li>Free preview</li><li>₹10 per subject</li><li>₹49 premium pass</li></ul>' +
    '</section>' +
    '<section class="section" id="searchSection">' +
      '<div class="section-head"><h2>Search notes</h2><p>Search by board, class, subject or chapter name.</p></div>' +
      '<div class="chapter-search">' +
        '<input class="input" id="homeSearch" type="search" placeholder="e.g. Commercial Studies, Class 10, Trigonometry" autocomplete="off">' +
      '</div>' +
      '<div id="searchResults" class="search-results"></div>' +
    '</section>' +
    '<section class="section" id="boards">' +
      '<div class="section-head"><h2>Select your board</h2><p>' + state.boards.length + ' board' + (state.boards.length === 1 ? '' : 's') + ' supported</p></div>' +
      '<div class="board-grid">' + cards + '</div>' +
    '</section>' +
    '<section class="section">' +
      '<div class="section-head"><h2>How it works</h2></div>' +
      '<div class="steps">' +
        '<div class="step"><span class="n">1</span><div><strong>Pick board and class</strong><p>CBSE, ICSE / ISC or your state board. Classes 11 and 12 have Science, Commerce and Arts.</p></div></div>' +
        '<div class="step"><span class="n">2</span><div><strong>Read a free preview</strong><p>See the contents and one sample page of any subject.</p></div></div>' +
        '<div class="step"><span class="n">3</span><div><strong>Pay and get the PDFs</strong><p>Pay ₹10 for one subject, or ₹49 for all subjects in your class. Send the UTR and the PDF unlocks at once.</p></div></div>' +
      '</div>' +
    '</section>';

  document.getElementById('browseBtn').addEventListener('click', () => {
    document.getElementById('boards').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  const homeSearch = document.getElementById('homeSearch');
  const searchResults = document.getElementById('searchResults');
  let searchTimer = null;
  if (homeSearch) {
    homeSearch.addEventListener('input', () => {
      clearTimeout(searchTimer);
      const term = homeSearch.value.trim();
      if (term.length < 2) { searchResults.innerHTML = ''; return; }
      searchTimer = setTimeout(async () => {
        try {
          const data = await api('/search?q=' + encodeURIComponent(term));
          if (!data.results.length) {
            searchResults.innerHTML = '<p class="muted small">No matches found.</p>';
            return;
          }
          searchResults.innerHTML = '<div class="subject-grid">' + data.results.map((r) => (
            '<a class="subject-card" href="#/subject/' + r.id + '">' +
              '<div><div class="s-name">' + esc(r.name) + '</div>' +
              '<div class="s-desc">' + esc(r.board) + ' · Class ' + r.class + (r.chapter ? ' · ' + esc(r.chapter) : '') + '</div></div>' +
              '<div class="s-meta"><span class="chapter-count">' + (r.chapterCount || '') + (r.chapterCount ? ' chapters' : '') + '</span><span class="chev">›</span></div>' +
            '</a>'
          )).join('') + '</div>';
        } catch (e) {
          searchResults.innerHTML = '<p class="error-box">' + esc(e.message) + '</p>';
        }
      }, 250);
    });
  }
}

/* ---------- board -> class ---------- */

function findBoard(code) {
  return state.boards.find((b) => b.code === code);
}

async function viewClasses(code) {
  const board = findBoard(code);
  if (!board) return viewNotFound('Board not found.');

  const chips = board.classes.map((cls) => (
    '<a class="class-chip" href="#/board/' + encodeURIComponent(board.code) + '/class/' + cls + '">' +
      '<span class="num">' + cls + '</span><span class="label">Class ' + cls + '</span>' +
    '</a>'
  )).join('');

  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>' + esc(board.code) + '</span></div>' +
    '<section class="section">' +
      '<h1>' + esc(board.name) + '</h1>' +
      '<p class="muted">' + esc(board.description) + '</p>' +
      '<h2 class="mt">Select your class</h2>' +
      '<div class="class-grid">' + chips + '</div>' +
    '</section>';
}

/* ---------- subjects ---------- */

async function viewSubjects(code, cls) {
  const board = findBoard(code);
  if (!board) return viewNotFound('Board not found.');
  app.innerHTML = spinner('Loading subjects...');
  const data = await api('/subjects?board=' + encodeURIComponent(code) + '&class=' + cls);

  const card = (subject) => (
    '<a class="subject-card" href="#/subject/' + subject.id + '">' +
      '<div><div class="s-name">' + esc(subject.name) + '</div>' +
      '<div class="s-desc">' + esc(subject.description) + '</div></div>' +
      '<div class="s-meta"><span class="chapter-count">' + subject.chapter_count + ' chapters</span><span class="chev">›</span></div>' +
    '</a>'
  );

  // Classes 11 and 12 have streams, so list the subjects under each stream.
  const streams = [...new Set(data.subjects.map((subject) => subject.stream).filter(Boolean))];
  const streamOrder = ['Science', 'Commerce', 'Arts'];
  streams.sort((a, b) => streamOrder.indexOf(a) - streamOrder.indexOf(b));
  const grid = streams.length === 0
    ? '<div class="subject-grid">' + data.subjects.map(card).join('') + '</div>'
    : streams.map((stream) => (
        '<h3 class="stream-head">Class ' + cls + ' ' + esc(stream) + '</h3>' +
        '<div class="subject-grid">' +
          data.subjects.filter((subject) => subject.stream === stream).map(card).join('') +
        '</div>'
      )).join('');

  const premiumButtons = streams.length
    ? streams.map((stream) => '<button class="btn small" type="button" data-premium-stream="' + esc(stream) + '">All ' + esc(stream) + ' subjects · ₹49</button>').join('')
    : '<button class="btn small" type="button" data-premium-stream="">All subjects · ₹49</button>';

  const premiumBlock =
    '<div class="card" style="display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid #f59e0b;background:#fffbeb">' +
      '<div><div class="s-name">Premium pass · ₹49</div>' +
        '<p class="s-desc">Pay once and unlock every ' + (streams.length ? 'subject in one stream' : 'subject') + ' of ' + esc(board.code) + ' Class ' + cls + '. ' +
        (streams.length ? 'Pick your stream. Only that stream is unlocked.' : 'All subjects in this class are included.') + '</p></div>' +
      '<div class="row-actions">' + premiumButtons + '</div>' +
    '</div>';

  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <a href="#/board/' + encodeURIComponent(board.code) + '">' + esc(board.code) + '</a> / <span>Class ' + cls + '</span></div>' +
    '<section class="section">' +
      '<div class="section-head"><h2>' + esc(board.code) + ' · Class ' + cls + '</h2><p>' + data.subjects.length + ' subjects · ₹10 each</p></div>' +
      '<p class="muted small">Choose a subject to see its full chapter list and a free preview of the first 2 pages of every chapter. Or take the premium pass and unlock all subjects.</p>' +
      premiumBlock +
      grid +
    '</section>';

  app.querySelectorAll('[data-premium-stream]').forEach((button) => {
    button.addEventListener('click', () => startPremium(board.code, Number(cls), button.dataset.premiumStream, button));
  });
}

/* ---------- subject detail + free preview ---------- */

async function viewSubject(id) {
  app.innerHTML = spinner('Loading subject...');
  const data = await api('/subjects/' + id);
  const subject = data.subject;

  const rows = data.chapters.map((chapter) => (
    '<li class="chapter-item" data-chapter="' + chapter.id + '" data-title="' + esc(chapter.title.toLowerCase()) + '">' +
      '<div class="chapter-row">' +
        '<span class="chapter-num">' + chapter.position + '</span>' +
        '<span class="chapter-title"><a href="#/chapter/' + chapter.id + '">' + esc(chapter.title) + '</a></span>' +
        '<span class="chapter-pages">~' + chapter.pages + ' pages</span>' +
        '<button class="preview-btn" type="button" data-preview="' + chapter.id + '" aria-expanded="false">Free preview · 2 pages</button>' +
      '</div>' +
      '<div class="preview-panel" id="preview-' + chapter.id + '" hidden></div>' +
    '</li>'
  )).join('');

  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <a href="#/board/' + encodeURIComponent(subject.board) + '">' + esc(subject.board) + '</a> / ' +
      '<a href="#/board/' + encodeURIComponent(subject.board) + '/class/' + subject.class + '">Class ' + subject.class + '</a> / <span>' + esc(subject.name) + '</span></div>' +
    '<section class="section subject-head">' +
      '<h1>' + esc(subject.name) + '</h1>' +
      '<div class="meta"><span class="pill blue">' + esc(subject.board) + '</span><span class="pill blue">Class ' + subject.class + '</span><span class="pill">' + data.chapters.length + ' chapters</span></div>' +
      '<p class="muted">' + esc(subject.description) + '</p>' +
      '<div class="buy-bar">' +
        '<div><div class="price">' + money(subject.price) + '<small>Full notes · all ' + data.chapters.length + ' chapters · PDF</small></div></div>' +
        '<div class="row-actions">' +
          '<a class="btn ghost" href="/api/subjects/' + subject.id + '/preview.pdf" target="_blank" rel="noopener">Preview first page (free)</a>' +
          '<button class="btn" type="button" id="buyBtn">Buy notes</button>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<section class="section">' +
      '<div class="section-head"><h2>Chapters</h2><p>' + data.chapters.length + ' chapters · free preview of 2 pages each</p></div>' +
      '<div class="chapter-search">' +
        '<input class="input" id="chapterSearch" type="search" placeholder="Search chapter name..." autocomplete="off">' +
        '<p class="hint" id="searchCount">' + data.chapters.length + ' chapters</p>' +
      '</div>' +
      '<ul class="chapter-list" id="chapterList">' + rows + '</ul>' +
      '<p class="sample-note" id="noChapters" hidden>No chapter matches your search.</p>' +
      '<p class="sample-note">Each preview shows the contents and the first 2 pages. The full PDF has a title page, contents, and 2-3 pages of notes for every chapter. It opens as soon as you send a real UTR.</p>' +
    '</section>';

  document.getElementById('buyBtn').addEventListener('click', async (event) => {
    if (!state.student) return goLogin('#/subject/' + subject.id);
    const btn = event.currentTarget;
    btn.disabled = true;
    btn.textContent = 'Creating order...';
    try {
      const result = await api('/orders', { method: 'POST', body: JSON.stringify({ subjectId: subject.id }) });
      navigate('#/pay/' + result.order.id);
    } catch (error) {
      if (error.status === 409 && error.data && error.data.orderId) {
        toast(error.message);
        return navigate('#/orders');
      }
      toast(error.message, true);
      btn.disabled = false;
      btn.textContent = 'Buy notes';
    }
  });

  app.querySelectorAll('[data-preview]').forEach((button) => {
    button.addEventListener('click', () => togglePreview(button, subject));
  });

  const search = document.getElementById('chapterSearch');
  const list = document.getElementById('chapterList');
  const counts = document.getElementById('searchCount');
  const empty = document.getElementById('noChapters');
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    let shown = 0;
    list.querySelectorAll('.chapter-item').forEach((item) => {
      const match = !term || item.dataset.title.includes(term);
      item.hidden = !match;
      if (match) shown += 1;
    });
    counts.textContent = term ? shown + ' of ' + data.chapters.length + ' chapters match "' + term + '"' : data.chapters.length + ' chapters';
    empty.hidden = shown !== 0;
  });
}

async function togglePreview(button, subject) {
  const chapterId = Number(button.dataset.preview);
  const panel = document.getElementById('preview-' + chapterId);
  const open = button.getAttribute('aria-expanded') === 'true';

  if (open) {
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.textContent = 'Free preview';
    return;
  }

  button.textContent = 'Hide preview';
  button.setAttribute('aria-expanded', 'true');
  panel.hidden = false;

  if (previewCache.has(chapterId)) {
    panel.innerHTML = previewCache.get(chapterId);
    return;
  }

  panel.innerHTML = '<p class="muted small">Loading preview...</p>';
  try {
    const data = await api('/chapters/' + chapterId + '/preview');
    const contents = data.contents.map((row) => (
      '<li><span>' + esc(row.position) + '. ' + esc(row.title) + '</span><span>' + row.page + '</span></li>'
    )).join('');
    const html =
      '<h4>Contents</h4>' +
      '<ul class="contents-list">' + contents + '</ul>' +
      '<h4>Free sample · first 2 pages of this chapter</h4>' +
      data.freePages.map((page, index) =>
        '<div class="sample-page">' +
          '<span class="sample-tag">FREE · Page ' + (index + 1) + ' of 2</span>' +
          '<h5>' + esc(page.heading) + '</h5>' +
          '<p>' + esc(page.intro) + '</p>' +
          (page.sections || []).map((section) =>
            '<h6>' + esc(section.heading) + '</h6><p>' + esc(section.body) + '</p>'
          ).join('') +
          (page.keyPoints ? '<h6>Key points</h6><ul>' + page.keyPoints.map((point) => '<li>' + esc(point) + '</li>').join('') + '</ul>' : '') +
        '</div>'
      ).join('') +
      '<p class="sample-note">The full notes for "' + esc(data.chapter.title) + '" (' + data.chapter.pages + ' pages) and all other chapters come in the PDF for ' + money(subject.price) + '.</p>' +
      '<a class="btn small" href="#/subject/' + subject.id + '">Get full notes</a>';

    previewCache.set(chapterId, html);
    panel.innerHTML = html;
  } catch (error) {
    panel.innerHTML = '<p class="error-box">' + esc(error.message) + '</p>';
  }
}

/* ---------- cart (kept in this browser) ---------- */

const CART_KEY = 'edunotes:cart';

function readCart() {
  try {
    const list = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(list) ? list.filter((id) => Number.isInteger(id)) : [];
  } catch (error) {
    return [];
  }
}

function writeCart(ids) {
  localStorage.setItem(CART_KEY, JSON.stringify([...new Set(ids)]));
  renderTopnav();
}

function addToCart(subjectId) {
  const ids = readCart();
  if (ids.includes(subjectId)) {
    toast('This subject is already in your cart.');
    return;
  }
  ids.push(subjectId);
  writeCart(ids);
  toast('Added to cart. Open Cart in the top bar.');
}

async function viewCart() {
  const ids = readCart();
  if (ids.length === 0) {
    return (app.innerHTML =
      '<section class="card center empty"><div class="big">🛒</div><h2>Your cart is empty</h2>' +
      '<p class="muted">Open a subject and tap Add to Cart.</p><a class="btn" href="#/">Browse notes</a></section>');
  }

  app.innerHTML = spinner('Loading cart...');
  const results = await Promise.all(ids.map(async (subjectId) => {
    try {
      const data = await api('/subjects/' + subjectId);
      return data.subject;
    } catch (error) {
      return null;
    }
  }));
  const items = results.filter(Boolean);
  if (items.length !== ids.length) writeCart(items.map((item) => item.id));

  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>Cart</span></div>' +
    '<section class="section">' +
      '<div class="section-head"><h2>Your cart</h2><p>' + items.length + ' subject' + (items.length === 1 ? '' : 's') + ' · ' + money(items.length * 10) + ' total</p></div>' +
      '<div class="cart-list">' + items.map((subject) => (
        '<article class="card cart-item">' +
          '<div><div class="s-name">' + esc(subject.name) + '</div>' +
            '<div class="s-desc">' + esc(subject.board) + ' · Class ' + subject.class + ' · ' + money(subject.price) + '</div></div>' +
          '<div class="row-actions">' +
            '<button class="btn small" type="button" data-cart-buy="' + subject.id + '">Buy ₹10</button>' +
            '<button class="btn ghost small" type="button" data-cart-remove="' + subject.id + '">Remove</button>' +
          '</div>' +
        '</article>'
      )).join('') + '</div>' +
      '<p class="sample-note">Each subject costs ₹10. Pay with UPI and send the UTR. The PDF unlocks at once.</p>' +
    '</section>';

  app.querySelectorAll('[data-cart-remove]').forEach((button) => {
    button.addEventListener('click', () => {
      writeCart(readCart().filter((id) => id !== Number(button.dataset.cartRemove)));
      viewCart();
    });
  });
  app.querySelectorAll('[data-cart-buy]').forEach((button) => {
    button.addEventListener('click', () => startOrder(Number(button.dataset.cartBuy), button));
  });
}

// Create a premium pass order for one board + class + stream.
async function startPremium(boardCode, cls, stream, button) {
  if (!state.student) return goLogin('#/board/' + encodeURIComponent(boardCode) + '/class/' + cls);
  if (button) {
    button.disabled = true;
    button.textContent = 'Creating order...';
  }
  try {
    const result = await api('/orders/premium', { method: 'POST', body: JSON.stringify({ board: boardCode, class: cls, stream }) });
    navigate('#/pay/' + result.order.id);
  } catch (error) {
    if (error.status === 409 && error.data && error.data.orderId) {
      toast(error.message);
      return navigate('#/orders');
    }
    toast(error.message, true);
    if (button) {
      button.disabled = false;
      button.textContent = 'All subjects · ₹49';
    }
  }
}

// Create an order for one subject, then open the payment page.
async function startOrder(subjectId, button) {
  if (!state.student) return goLogin('#/subject/' + subjectId);
  if (button) {
    button.disabled = true;
    button.textContent = 'Creating order...';
  }
  try {
    const result = await api('/orders', { method: 'POST', body: JSON.stringify({ subjectId }) });
    navigate('#/pay/' + result.order.id);
  } catch (error) {
    if (error.status === 409 && error.data && error.data.orderId) {
      toast(error.message);
      return navigate('#/orders');
    }
    toast(error.message, true);
    if (button) {
      button.disabled = false;
      button.textContent = 'Buy ₹10';
    }
  }
}

/* ---------- chapter detail + notes ---------- */

function notesTable(table) {
  return '<div class="notes-table-wrap"><table class="notes-table"><thead><tr>' +
    table.head.map((cell) => '<th>' + esc(cell) + '</th>').join('') +
    '</tr></thead><tbody>' +
    table.rows.map((row) => '<tr>' + row.map((cell) => '<td>' + esc(cell) + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div>';
}

function notesExamples(list) {
  return list.map((example, index) => (
    '<div class="example">' +
      '<h4>Example ' + (index + 1) + ': ' + esc(example.title) + '</h4>' +
      '<ol class="steps">' + example.steps.map((step) => '<li>' + esc(step) + '</li>').join('') + '</ol>' +
    '</div>'
  )).join('');
}

function notesQuestions(mcq, short) {
  const letter = (index) => String.fromCharCode(65 + index);
  return (
    '<h4 class="q-group">A. Five multiple choice questions</h4>' +
    '<ol class="q-list">' + mcq.map((item, index) => (
      '<li class="q-item"><p class="q">' + esc(item.q) + '</p>' +
        '<ol class="options" type="A">' + item.options.map((option) => '<li>' + esc(option) + '</li>').join('') + '</ol>' +
        '<p class="answer"><b>Answer: ' + letter(item.answer) + '.</b> ' + esc(item.why) + '</p></li>'
    )).join('') + '</ol>' +
    '<h4 class="q-group">B. Five short answer questions</h4>' +
    '<ol class="q-list" start="6">' + short.map((item) => (
      '<li class="q-item"><p class="q">' + esc(item.q) + '</p>' +
        '<p class="answer"><b>Answer:</b> ' + esc(item.answer) + '</p></li>'
    )).join('') + '</ol>'
  );
}

function lockOverlay(subjectId, noteText) {
  return '<div class="lock-overlay" role="note">' +
    '<span class="lock-icon" aria-hidden="true">🔒</span>' +
    '<strong>Buy to Unlock Full Notes - Rs 10</strong>' +
    '<p>' + esc(noteText) + '</p>' +
    '<button class="btn small" type="button" data-buy-subject="' + subjectId + '">Buy full notes</button>' +
  '</div>';
}

function sectionCard(number, title, body, free) {
  return '<section class="card notes-section' + (free ? '' : ' paid') + '">' +
    '<div class="notes-head"><h2><span class="sec-no">' + number + '.</span> ' + esc(title) + '</h2>' +
      '<span class="pill ' + (free ? 'approved' : 'pending') + '">' + (free ? 'Free' : 'Locked') + '</span></div>' +
    body + '</section>';
}

async function viewChapter(chapterId) {
  app.innerHTML = spinner('Loading notes...');
  const data = await api('/chapters/' + chapterId + '/notes');
  const subject = data.subject;
  const chapter = data.chapter;
  const notes = data.notes;
  const locked = !data.unlocked;

  const crumbs = '<div class="crumbs"><a href="#/">Home</a> / ' +
    '<a href="#/board/' + encodeURIComponent(subject.board) + '">' + esc(subject.board) + '</a> / ' +
    '<a href="#/board/' + encodeURIComponent(subject.board) + '/class/' + subject.class + '">Class ' + subject.class + '</a> / ' +
    '<a href="#/subject/' + subject.id + '">' + esc(subject.name) + '</a> / <span>' + esc(chapter.title) + '</span></div>';

  const summaryBody = '<p class="notes-text">' + esc(notes.summary) + '</p>' +
    '<p class="source-line">Source: ' + esc(notes.source) + (notes.kind === 'study-guide' ? ' · auto study sheet' : '') + '</p>';

  const conceptsBody = '<ul class="key-list">' + notes.concepts.map((point) => '<li>' + esc(point) + '</li>').join('') + '</ul>';

  let tableBody;
  if (locked) {
    tableBody = '<div class="blur-wrap"><div class="blur-body">' +
      '<table class="notes-table"><thead><tr><th>Term</th><th>Definition / equation</th></tr></thead><tbody><tr>' +
      notes.table.sample.map((cell) => '<td>' + esc(cell) + '</td>').join('') + '</tr></tbody></table></div>' +
      lockOverlay(subject.id, 'The full formula and definition table opens after payment.') + '</div>';
  } else {
    tableBody = notesTable(notes.table);
  }

  let examplesBody;
  if (locked) {
    examplesBody = '<div class="blur-wrap"><div class="blur-body">' +
      '<div class="example"><h4>Example 1: ' + esc(notes.examples.sampleTitle) + '</h4><ol class="steps"><li>First step of the worked example.</li><li>Next step with the formula or rule.</li></ol></div></div>' +
      lockOverlay(subject.id, 'Two worked examples with full steps open after payment.') + '</div>';
  } else {
    examplesBody = notesExamples(notes.examples);
  }

  let questionsBody;
  if (locked) {
    questionsBody = '<div class="blur-wrap"><div class="blur-body">' +
      '<ol class="q-list"><li class="q-item"><p class="q">' + esc(notes.questions.sample) + '</p>' +
      '<ol class="options" type="A"><li>Option one</li><li>Option two</li><li>Option three</li><li>Option four</li></ol></li></ol></div>' +
      lockOverlay(subject.id, notes.questions.counts.mcq + ' MCQs and ' + notes.questions.counts.short + ' short questions with answers open after payment.') + '</div>';
  } else {
    questionsBody = notesQuestions(notes.questions.mcq, notes.questions.short);
  }

  app.innerHTML = crumbs +
    '<section class="section chapter-head">' +
      '<h1>' + esc(chapter.title) + '</h1>' +
      '<div class="meta"><span class="pill blue">' + esc(subject.board) + '</span>' +
        '<span class="pill blue">Class ' + subject.class + '</span>' +
        '<span class="pill blue">' + esc(subject.name) + '</span>' +
        '<span class="pill">Chapter ' + chapter.position + '</span></div>' +
      '<div class="chapter-facts">' +
        '<div><span class="k">Total pages</span><span class="v">' + data.totalPages + '</span></div>' +
        '<div><span class="k">Price</span><span class="v">' + money(data.price) + '</span></div>' +
        '<div><span class="k">Status</span><span class="v">' + (locked ? 'Locked' : 'Unlocked') + '</span></div>' +
      '</div>' +
      '<div class="chapter-actions">' +
        '<button class="btn" type="button" id="downloadPdfBtn">Download PDF' + (locked ? ' 🔒' : '') + '</button>' +
        '<button class="btn ghost" type="button" id="generateBtn">Generate AI Notes</button>' +
        '<button class="btn ghost" type="button" id="addCartBtn">Add to Cart</button>' +
      '</div>' +
      (locked ? '<p class="small muted">Sections 1 and 2 are free. Sections 3, 4 and 5 open after you pay ₹10 and send the UTR.</p>' : '<p class="small muted">Full notes unlocked. Use Download PDF to print or save all 5 sections.</p>') +
    '</section>' +
    '<div class="notes-wrap">' +
      sectionCard(1, 'Quick Summary', summaryBody, true) +
      sectionCard(2, 'Key Concepts', conceptsBody, true) +
      sectionCard(3, 'Important Formulas / Definitions', tableBody, !locked) +
      sectionCard(4, 'Diagrams / Examples', examplesBody, !locked) +
      sectionCard(5, '10 Important Questions + Answers', questionsBody, !locked) +
    '</div>' +
    '<div class="ai-panel" id="aiPanel" hidden></div>';

  document.getElementById('downloadPdfBtn').addEventListener('click', () => {
    if (locked) {
      toast('Buy the notes first. The PDF opens after payment.', true);
      const lock = app.querySelector('.lock-overlay');
      if (lock) lock.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    navigate('#/print/chapter/' + chapter.id);
  });

  document.getElementById('addCartBtn').addEventListener('click', () => addToCart(subject.id));

  document.getElementById('generateBtn').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    button.textContent = 'Generating...';
    try {
      const result = await api('/chapters/' + chapter.id + '/ai-notes', { method: 'POST' });
      const plan = result.plan;
      const panel = document.getElementById('aiPanel');
      panel.hidden = false;
      panel.innerHTML = '<div class="section-head"><h2>AI study plan</h2><p>' + plan.minutes + ' minutes · ' + esc(result.subject) + '</p></div>' +
        '<ol class="plan-list">' + plan.plan.map((step) => '<li>' + esc(step) + '</li>').join('') + '</ol>' +
        '<h3>Quick check</h3>' +
        '<ul class="key-list">' + plan.flashcards.map((card) => '<li><b>' + esc(card.q) + '</b> ' + esc(card.a) + '</li>').join('') + '</ul>';
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast('Study plan generated.');
    } catch (error) {
      toast(error.message, true);
    }
    button.disabled = false;
    button.textContent = 'Generate AI Notes';
  });

  app.querySelectorAll('[data-buy-subject]').forEach((button) => {
    button.addEventListener('click', () => startOrder(Number(button.dataset.buySubject), button));
  });
}

/* ---------- printable chapter PDF (browser print) ---------- */

async function viewPrintChapter(chapterId) {
  app.innerHTML = spinner('Preparing the PDF...');
  const data = await api('/chapters/' + chapterId + '/notes');
  if (!data.unlocked) {
    toast('Buy the notes first. The PDF opens after payment.', true);
    return navigate('#/chapter/' + chapterId);
  }
  const subject = data.subject;
  const chapter = data.chapter;
  const notes = data.notes;

  app.innerHTML =
    '<article class="print-sheet">' +
      '<header class="print-head"><h1>' + esc(chapter.title) + '</h1>' +
        '<p>' + esc(subject.board) + ' · Class ' + subject.class + ' · ' + esc(subject.name) + ' · Chapter ' + chapter.position + ' · ' + money(data.price) + '</p>' +
        '<p class="source-line">' + esc(notes.source) + ' · EduNotes AI</p></header>' +
      '<h2>1. Quick Summary</h2><p>' + esc(notes.summary) + '</p>' +
      '<h2>2. Key Concepts</h2><ul class="key-list">' + notes.concepts.map((point) => '<li>' + esc(point) + '</li>').join('') + '</ul>' +
      '<h2>3. Important Formulas / Definitions</h2>' + notesTable(notes.table) +
      '<h2>4. Diagrams / Examples</h2>' + notesExamples(notes.examples) +
      '<h2>5. 10 Important Questions + Answers</h2>' + notesQuestions(notes.questions.mcq, notes.questions.short) +
      '<p class="print-foot">EduNotes AI · ' + esc(subject.name) + ' Class ' + subject.class + ' · ' + esc(subject.board) + '</p>' +
    '</article>' +
    '<div class="print-actions no-print">' +
      '<button class="btn" type="button" id="printBtn">Print / Save as PDF</button>' +
      '<a class="btn ghost" href="#/chapter/' + chapter.id + '">Back to chapter</a>' +
    '</div>';

  document.getElementById('printBtn').addEventListener('click', () => window.print());
  setTimeout(() => window.print(), 500);
}

/* ---------- payment ---------- */

async function viewPayment(orderId) {
  if (!state.student) return goLogin('#/pay/' + orderId);
  app.innerHTML = spinner('Loading order...');
  const { order } = await api('/orders/' + orderId);

  const crumbs = '<div class="crumbs"><a href="#/">Home</a> / <a href="#/orders">My Orders</a> / <span>' + esc(order.order_no) + '</span></div>';
  const details =
    '<div class="upi-box">' +
      '<div class="kv"><span class="k">UPI ID</span><span class="v">' + esc(state.upiId) + '<button class="copy-btn" type="button" data-copy="' + esc(state.upiId) + '">Copy</button></span></div>' +
      '<div class="kv"><span class="k">Amount</span><span class="v">' + money(order.price) + '</span></div>' +
      '<div class="kv"><span class="k">Order ID</span><span class="v">' + esc(order.order_no) + '<button class="copy-btn" type="button" data-copy="' + esc(order.order_no) + '">Copy</button></span></div>' +
      '<div class="kv"><span class="k">Plan</span><span class="v">' + (order.plan === 'premium' ? 'Premium · all subjects' : 'Single subject') + '</span></div>' +
      '<div class="kv"><span class="k">' + (order.plan === 'premium' ? 'Covers' : 'Subject') + '</span><span class="v">' +
        (order.plan === 'premium'
          ? 'All subjects · Class ' + order.class + ' ' + esc(order.board) + (order.stream ? ' ' + esc(order.stream) : '')
          : esc(order.subject_name) + ' · Class ' + order.class + ' ' + esc(order.board)) +
        '</span></div>' +
    '</div>';

  let body = '';

  if (order.status === 'unpaid') {
    body =
      '<h1>Pay ' + money(order.price) + '</h1>' +
      '<p class="muted small">' + esc(order.subject_name) + ' · Class ' + order.class + ' · ' + esc(order.board) + '</p>' +
      details +
      '<div class="pay-qr">' +
        '<img src="/api/orders/' + order.id + '/qr" alt="UPI QR code for order ' + esc(order.order_no) + '" width="220" height="220">' +
        '<p class="small muted">Scan this QR in any UPI app, or pay to the UPI ID above.</p>' +
      '</div>' +
      '<div class="notice">Enter only real UTR after payment. Fake UTR will be checked and access will be revoked and number blocked.</div>' +
      '<p class="small muted">Pay ' + money(order.price) + ' to the UPI ID above. Then type the 12-digit UTR below. Your PDF unlocks at once.</p>' +
      '<form id="utrForm" novalidate>' +
        '<div class="field"><label for="utr">UTR / Reference number</label>' +
          '<input class="input" id="utr" name="utr" type="text" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="e.g. 432187650912" required>' +
          '<p class="hint">Find it in GPay/PhonePe/FamPay &gt; Transaction &gt; UTR / UPI Ref No. - 12 digits</p></div>' +
        '<div class="field"><label for="screenshot">Payment screenshot (optional)</label>' +
          '<input class="input" id="screenshot" type="file" accept="image/png,image/jpeg,image/webp">' +
          '<p class="hint">Optional. A screenshot of the UPI payment helps the admin check faster.</p></div>' +
        '<div class="error-box" id="utrError" hidden></div>' +
        '<button class="btn block" type="submit" id="utrBtn">Submit UTR and unlock PDF</button>' +
      '</form>';
  } else if (order.status === 'auto_approved') {
    body =
      '<div class="status-big"><h1 style="margin:0">PDF unlocked</h1><span class="pill auto_approved">Auto-approved</span></div>' +
      details +
      '<div class="kv"><span class="k">UTR</span><span class="v">' + esc(order.utr) + '</span></div>' +
      '<div class="kv"><span class="k">Submitted</span><span class="v">' + fmtDate(order.utr_at) + '</span></div>' +
      '<div class="notice blue">Your PDF is unlocked. The Admin checks this UTR later. If the payment is fake, access is revoked and the number is blocked.</div>' +
      (order.plan === 'premium'
        ? '<a class="btn block" href="#/mynotes">Open My Notes</a>' +
          '<p class="small muted center mt">All subjects of ' + esc(order.board) + ' Class ' + order.class + (order.stream ? ' ' + esc(order.stream) : '') + ' are unlocked. Download each PDF in My Notes.</p>'
        : '<a class="btn block" href="/api/orders/' + order.id + '/pdf">Download PDF</a>' +
          '<p class="small muted center mt">' + esc(order.subject_name) + ' · all chapters</p>');
  } else if (order.status === 'approved') {
    body =
      '<div class="status-big"><h1 style="margin:0">Payment approved</h1><span class="pill approved">Approved</span></div>' +
      details +
      '<div class="kv"><span class="k">UTR</span><span class="v">' + esc(order.utr) + '</span></div>' +
      '<div class="notice blue">Your full notes are ready. Download the PDF and keep it on your phone.</div>' +
      (order.plan === 'premium'
        ? '<a class="btn block" href="#/mynotes">Open My Notes</a>' +
          '<p class="small muted center mt">All subjects of ' + esc(order.board) + ' Class ' + order.class + (order.stream ? ' ' + esc(order.stream) : '') + ' are unlocked. Download each PDF in My Notes.</p>'
        : '<a class="btn block" href="/api/orders/' + order.id + '/pdf">Download PDF</a>' +
          '<p class="small muted center mt">' + esc(order.subject_name) + ' · all chapters</p>');
  } else if (order.status === 'revoked') {
    body =
      '<div class="status-big"><h1 style="margin:0">Access revoked</h1><span class="pill revoked">Revoked</span></div>' +
      details +
      '<div class="kv"><span class="k">UTR</span><span class="v">' + esc(order.utr) + '</span></div>' +
      '<div class="notice">The Admin did not find a real payment for this UTR. Access is removed and this phone number is blocked. Contact support on WhatsApp.</div>' +
      '<a class="btn ghost block" href="#/contact">Contact support</a>';
  } else {
    body =
      '<div class="status-big"><h1 style="margin:0">Payment rejected</h1><span class="pill rejected">Rejected</span></div>' +
      details +
      '<div class="kv"><span class="k">UTR sent</span><span class="v">' + esc(order.utr) + '</span></div>' +
      '<div class="kv"><span class="k">Reason</span><span class="v">' + esc(order.reject_reason || 'Payment not found in the UPI account.') + '</span></div>' +
      '<div class="notice">The admin could not match this UTR with a payment. Check your UPI app, then make a new order with the correct UTR.</div>' +
      (order.plan === 'premium'
        ? '<a class="btn block" href="#/board/' + encodeURIComponent(order.board) + '/class/' + order.class + '">Order again</a>'
        : '<a class="btn block" href="#/subject/' + order.subject_id + '">Order again</a>');
  }

  app.innerHTML = crumbs + '<section class="card pay-card">' + body + '</section>';

  app.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => copyText(button.dataset.copy));
  });

  const form = document.getElementById('utrForm');
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const input = document.getElementById('utr');
      const errorBox = document.getElementById('utrError');
      const btn = document.getElementById('utrBtn');
      const utr = input.value.trim();
      errorBox.hidden = true;

      if (!/^[0-9]{12}$/.test(utr) || /^(\d)\1{11}$/.test(utr) || utr === '123456789012' || utr === '012345678901') {
        errorBox.textContent = 'Enter the 12-digit UTR from your UPI app after payment';
        errorBox.hidden = false;
        input.focus();
        return;
      }

      let screenshot = null;
      const fileInput = document.getElementById('screenshot');
      const file = fileInput && fileInput.files && fileInput.files[0];
      if (file) {
        screenshot = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Could not read the screenshot.'));
          reader.readAsDataURL(file);
        });
      }

      btn.disabled = true;
      btn.textContent = 'Saving UTR...';
      try {
        await api('/orders/' + order.id + '/utr', { method: 'POST', body: JSON.stringify({ utr, screenshot }) });
        toast('PDF unlocked. Download it now.');
        await viewPayment(order.id);
      } catch (error) {
        errorBox.textContent = error.message;
        errorBox.hidden = false;
        btn.disabled = false;
        btn.textContent = 'Submit UTR and unlock PDF';
      }
    });
  }
}

/* ---------- my orders ---------- */

async function viewOrders() {
  if (!state.student) return goLogin('#/orders');
  app.innerHTML = spinner('Loading your orders...');
  const { orders } = await api('/orders');

  if (orders.length === 0) {
    app.innerHTML =
      '<div class="crumbs"><a href="#/">Home</a> / <span>My Orders</span></div>' +
      '<section class="card empty"><div class="big">📘</div><h2>No orders yet</h2>' +
      '<p class="muted">Pick your board and class to start.</p><a class="btn" href="#/">Browse notes</a></section>';
    return;
  }

  const cards = orders.map((order) => {
    let action = '';
    if (order.status === 'unpaid') {
      action = '<a class="btn small" href="#/pay/' + order.id + '">Complete payment</a>';
    } else if (hasAccess(order) && order.plan === 'premium') {
      action = '<a class="btn small" href="#/mynotes">Open My Notes</a>' +
        '<a class="btn ghost small" href="#/pay/' + order.id + '">Receipt</a>';
    } else if (hasAccess(order)) {
      action = '<a class="btn small" href="/api/orders/' + order.id + '/pdf">Download PDF</a>' +
        '<a class="btn ghost small" href="#/pay/' + order.id + '">Receipt</a>';
    } else if (order.status === 'revoked') {
      action = '<a class="btn ghost small" href="#/contact">Why is my access revoked?</a>';
    } else if (order.plan === 'premium') {
      action = '<a class="btn ghost small" href="#/board/' + encodeURIComponent(order.board) + '/class/' + order.class + '">Order again</a>';
    } else {
      action = '<a class="btn ghost small" href="#/subject/' + order.subject_id + '">Order again</a>';
    }

    return (
      '<article class="card order-card">' +
        '<div class="order-top"><div>' +
          '<div class="s-name">' + esc(order.subject_name) + '</div>' +
          '<div class="order-sub">Class ' + order.class + ' · ' + esc(order.board) + '</div>' +
        '</div>' + statusPill(order.status) + '</div>' +
        '<div class="order-meta">' +
          '<span>Order <b>' + esc(order.order_no) + '</b></span>' +
          '<span>Amount <b>' + money(order.price) + '</b></span>' +
          '<span>Date <b>' + fmtDate(order.created_at) + '</b></span>' +
          (order.utr ? '<span>UTR <b>' + esc(order.utr) + '</b></span>' : '') +
          (order.status === 'rejected' && order.reject_reason ? '<span>Reason <b>' + esc(order.reject_reason) + '</b></span>' : '') +
        '</div>' +
        '<div class="order-actions">' + action + '</div>' +
      '</article>'
    );
  }).join('');

  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>My Orders</span></div>' +
    '<section class="section"><div class="section-head"><h2>My Orders</h2><p>' + esc(state.student.name) + ' · ' + esc(state.student.phone) + '</p></div>' +
    cards + '</section>';
}

/* ---------- my notes ---------- */

async function viewMyNotes() {
  if (!state.student) return goLogin('#/mynotes');
  app.innerHTML = spinner('Loading your notes...');
  const { orders } = await api('/orders');
  const singles = orders.filter((o) => hasAccess(o) && o.plan !== 'premium');
  const passes = orders.filter((o) => hasAccess(o) && o.plan === 'premium');

  if (singles.length === 0 && passes.length === 0) {
    app.innerHTML =
      '<div class="crumbs"><a href="#/">Home</a> / <span>My Notes</span></div>' +
      '<section class="card empty"><div class="big">📘</div><h2>No unlocked notes yet</h2>' +
      '<p class="muted">Buy a subject, or a ₹49 premium pass. Send the UTR and download your PDF at once.</p><a class="btn" href="#/">Browse notes</a></section>';
    return;
  }

  const passBlocks = await Promise.all(passes.map(async (order) => {
    let subjects = [];
    try {
      subjects = (await api('/premium/' + order.id + '/subjects')).subjects;
    } catch (error) {
      subjects = [];
    }
    const list = subjects.length === 0
      ? '<p class="muted small">No subjects are listed for this pass right now. Ask the admin for help.</p>'
      : subjects.map((subject) => (
          '<article class="card order-card">' +
            '<div class="order-top"><div>' +
              '<div class="s-name">' + esc(subject.name) + '</div>' +
              '<div class="order-sub">' + subject.chapter_count + ' chapters · ' + esc(order.board) + ' Class ' + order.class + '</div>' +
            '</div><span class="pill approved">Unlocked</span></div>' +
            '<div class="order-actions">' +
              '<a class="btn small" href="/api/premium/' + order.id + '/pdf/' + subject.id + '">Download PDF</a>' +
              '<a class="btn ghost small" href="#/subject/' + subject.id + '">Open chapters</a>' +
            '</div>' +
          '</article>'
        )).join('');
    return '<section class="section">' +
      '<div class="section-head"><h2>Premium pass · ' + esc(order.board) + ' Class ' + order.class + (order.stream ? ' ' + esc(order.stream) : '') + '</h2>' +
        '<p>' + subjects.length + ' subjects unlocked · paid ' + money(order.price) + '</p></div>' +
      list +
    '</section>';
  }));

  const cards = singles.map((order) => (
    '<article class="card order-card">' +
      '<div class="order-top"><div>' +
        '<div class="s-name">' + esc(order.subject_name) + '</div>' +
        '<div class="order-sub">Class ' + order.class + ' · ' + esc(order.board) + ' · ' + order.chapter_count + ' chapters</div>' +
      '</div><span class="pill approved">Unlocked</span></div>' +
      '<div class="order-actions">' +
        '<a class="btn small" href="/api/orders/' + order.id + '/pdf">Download PDF</a>' +
        '<a class="btn ghost small" href="#/subject/' + order.subject_id + '">Open chapters</a>' +
      '</div>' +
    '</article>'
  )).join('');

  const total = singles.length + passes.length;
  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>My Notes</span></div>' +
    '<section class="section"><div class="section-head"><h2>My Notes</h2><p>' + esc(state.student.name) + ' · ' + total + ' unlock' + (total === 1 ? '' : 's') + '</p></div></section>' +
    passBlocks.join('') +
    (singles.length
      ? '<section class="section"><div class="section-head"><h2>Single subjects</h2><p>' + singles.length + ' approved</p></div>' + cards + '</section>'
      : '');
}

/* ---------- student login ---------- */

function viewLogin() {
  if (state.student) {
    app.innerHTML =
      '<div class="crumbs"><a href="#/">Home</a> / <span>My account</span></div>' +
      '<section class="card" style="max-width:440px;margin:0 auto">' +
        '<h1>My account</h1>' +
        '<div class="kv"><span class="k">Name</span><span class="v">' + esc(state.student.name) + '</span></div>' +
        '<div class="kv"><span class="k">Phone</span><span class="v">' + esc(state.student.phone) + '</span></div>' +
        '<a class="btn block mt" href="#/orders">My Orders</a>' +
        '<button class="btn ghost block mt" type="button" id="accountLogout">Logout</button>' +
      '</section>';
    document.getElementById('accountLogout').addEventListener('click', logout);
    return;
  }

  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>Login</span></div>' +
    '<section class="card" style="max-width:440px;margin:0 auto">' +
      '<h1>Login</h1>' +
      '<p class="muted small">Enter your name and mobile number. No password needed.</p>' +
      '<form id="loginForm" novalidate>' +
        '<div class="field"><label for="name">Name</label><input class="input" id="name" type="text" autocomplete="name" maxlength="60" placeholder="Your full name" required></div>' +
        '<div class="field"><label for="phone">Mobile number</label><input class="input" id="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="10" placeholder="10 digit mobile number" required></div>' +
        '<div class="error-box" id="loginError" hidden></div>' +
        '<button class="btn block" type="submit" id="loginBtn">Continue</button>' +
      '</form>' +
      '<p class="hint center mt">Your orders are saved with your phone number.</p>' +
    '</section>';

  const form = document.getElementById('loginForm');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const errorBox = document.getElementById('loginError');
    const btn = document.getElementById('loginBtn');
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.replace(/\D/g, '');
    errorBox.hidden = true;

    if (name.length < 2) {
      errorBox.textContent = 'Enter your name.';
      errorBox.hidden = false;
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      errorBox.textContent = 'Enter a valid 10 digit Indian mobile number.';
      errorBox.hidden = false;
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Logging in...';
    try {
      const result = await api('/login', { method: 'POST', body: JSON.stringify({ name, phone }) });
      state.student = result.student;
      renderTopnav();
      toast('Welcome, ' + result.student.name.split(' ')[0] + '!');
      const next = sessionStorage.getItem('edunotes:next') || '#/orders';
      sessionStorage.removeItem('edunotes:next');
      navigate(next);
    } catch (error) {
      errorBox.textContent = error.message;
      errorBox.hidden = false;
      btn.disabled = false;
      btn.textContent = 'Continue';
    }
  });
}

/* ---------- privacy policy ---------- */

function viewPrivacy() {
  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>Privacy Policy</span></div>' +
    '<section class="card legal-card">' +
      '<h1>Privacy Policy</h1>' +
      '<p class="muted small">Last updated: December 2026</p>' +
      '<h2>What we collect</h2>' +
      '<p>We collect only these details:</p>' +
      '<ul>' +
        '<li><b>Name</b> - to write your name on the order and the PDF.</li>' +
        '<li><b>Phone</b> - to identify your orders and your unlocked notes.</li>' +
        '<li><b>UTR</b> - to check your UPI payment.</li>' +
      '</ul>' +
      '<h2>How we use your details</h2>' +
      '<p>We collect Name, Phone and UTR for payment verification. Payments are verified manually by the Admin. The PDF unlocks at once and the Admin checks the UTR after that.</p>' +
      '<p>You can also send a payment screenshot. It is optional. It helps the Admin check your UTR faster.</p>' +
      '<h2>Refunds</h2>' +
      '<p>No refunds after PDF download. Check the free preview before you pay.</p>' +
      '<h2>Your data</h2>' +
      '<p>Your orders are saved with your phone number. We do not sell your details. We do not share them with other students.</p>' +
      '<h2>Contact</h2>' +
      '<p>For any question about your data, go to the <a href="#/contact">Contact page</a>.</p>' +
      '<a class="btn ghost" href="#/">Back to home</a>' +
    '</section>';
}

/* ---------- contact ---------- */

function viewContact() {
  const waMessage = encodeURIComponent('Hello EduNotes AI, I need help with my order.');
  const waLink = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waMessage;
  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>Contact</span></div>' +
    '<section class="card contact-card">' +
      '<div class="big" aria-hidden="true">💬</div>' +
      '<h1>Contact us</h1>' +
      '<p class="muted">Need help with a payment, an order or a PDF? Send a message on WhatsApp. Write your order number if you have one.</p>' +
      '<a class="wa-btn" href="' + waLink + '" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">' +
          '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.5-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.7c-.1-.2 0-.3.1-.4l.4-.5.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1.1 2.7 11 11 0 0 0 4.2 3.7c.6.2 1 .4 1.4.5a3.4 3.4 0 0 0 1.6.1 2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/>' +
        '</svg>' +
        'Chat on WhatsApp' +
      '</a>' +
      '<p class="small muted mt">WhatsApp: +91 ' + esc(WHATSAPP_NUMBER.slice(2)) + '</p>' +
      '<div class="upi-box mt" style="text-align:left">' +
        '<div class="kv"><span class="k">UPI ID</span><span class="v">' + esc(state.upiId) + '<button class="copy-btn" type="button" data-copy="' + esc(state.upiId) + '">Copy</button></span></div>' +
        '<div class="kv"><span class="k">Payment check</span><span class="v">Manual, by the Admin</span></div>' +
      '</div>' +
      '<p class="sample-note">Your PDF unlocks as soon as you send a real UTR. The Admin checks each UTR after that. Read the <a href="#/privacy">Privacy Policy</a> for details.</p>' +
    '</section>';

  app.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => copyText(button.dataset.copy));
  });
}

/* ---------- admin ---------- */

let adminOrdersTimer = null;
let adminOrdersRequest = 0;

async function viewAdmin() {
  app.innerHTML = spinner('Checking admin login...');
  const me = await api('/admin/me');
  state.admin = me.admin;
  if (!me.admin) return renderAdminLogin();

  app.innerHTML =
    '<div class="section-head"><div><h1>Admin panel</h1><p class="muted small">Every order unlocked at once. Check each UTR now.</p></div>' +
      '<button class="btn ghost small" type="button" id="adminLogout">Logout</button></div>' +
    '<div class="stat-row" id="adminStats"></div>' +
    '<section class="section">' +
      '<div class="section-head"><h2>All orders</h2><p>UPI ID: ' + esc(state.upiId) + '</p></div>' +
      '<div class="chapter-search">' +
        '<input class="input" id="adminPhoneSearch" type="search" inputmode="numeric" placeholder="Search by phone number" autocomplete="off">' +
      '</div>' +
      '<p class="small muted">Every order here is <b>auto-approved - pending verification</b>. Match the UTR in your UPI app. If the payment is fake, press Revoke. This removes the access and blocks the phone number. Press Unblock to give the access back.</p>' +
      '<div id="adminOrders"></div>' +
    '</section>';

  document.getElementById('adminLogout').addEventListener('click', adminLogout);
  const search = document.getElementById('adminPhoneSearch');
  search.addEventListener('input', () => {
    clearTimeout(adminOrdersTimer);
    adminOrdersTimer = setTimeout(() => loadAdminOrders(search.value.trim()), 250);
  });

  await loadAdminOrders('');
}

async function loadAdminOrders(phone) {
  const request = ++adminOrdersRequest;
  const list = document.getElementById('adminOrders');
  if (!list) return;
  list.innerHTML = spinner('Loading orders...');
  try {
    const data = await api('/admin/orders' + (phone ? '?phone=' + encodeURIComponent(phone) : ''));
    if (request !== adminOrdersRequest) return;
    renderAdminOrders(data, phone);
  } catch (error) {
    if (request !== adminOrdersRequest) return;
    list.innerHTML = '<p class="error-box">' + esc(error.message) + '</p>';
  }
}

function currentAdminSearch() {
  const input = document.getElementById('adminPhoneSearch');
  return input ? input.value.trim() : '';
}

function renderAdminOrders(data, phone) {
  const orders = data.orders;
  const unlocked = orders.filter(hasAccess);
  const revoked = orders.filter((order) => order.status === 'revoked');
  const revenue = unlocked.reduce((sum, order) => sum + (order.price || 0), 0);

  const stats = document.getElementById('adminStats');
  if (stats) {
    stats.innerHTML =
      '<div class="stat"><div class="n">' + orders.length + '</div><div class="l">Total Orders</div></div>' +
      '<div class="stat"><div class="n">' + unlocked.length + '</div><div class="l">Auto-approved</div></div>' +
      '<div class="stat"><div class="n">' + revoked.length + '</div><div class="l">Revoked</div></div>' +
      '<div class="stat"><div class="n">₹' + revenue + '</div><div class="l">Revenue</div></div>';
  }

  const ordersHtml = orders.length === 0
    ? '<div class="card empty"><div class="big">✅</div><p>' + (phone ? 'No orders found for this phone number.' : 'No paid orders yet.') + '</p></div>'
    : orders.map((order) => {
        const phonePill = order.student_blocked
          ? '<span class="pill blocked">Phone Blocked</span>'
          : '<span class="pill active">Phone Active</span>';
        const actions =
          '<div class="row-actions">' +
            '<button class="btn ghost small" type="button" data-copy="' + esc(order.utr) + '">Copy UTR</button>' +
            (order.status === 'revoked'
              ? ''
              : '<button class="btn danger small" type="button" data-revoke="' + order.id + '">Revoke</button>') +
            (order.status === 'revoked' || order.student_blocked
              ? '<button class="btn small" type="button" data-unblock="' + order.id + '">Unblock</button>'
              : '') +
          '</div>';
        const note = order.status === 'revoked'
          ? '<p class="small muted">Access revoked. ' + (order.student_blocked ? 'Number blocked.' : 'Number is active. Press Unblock to give the access back.') + '</p>'
          : '';
        return (
          '<article class="card admin-order">' +
            '<div class="order-top"><div>' +
              '<div class="s-name">' + (order.plan === 'premium' ? '⭐ Premium · ' : '') + esc(order.subject_name) + ' · Class ' + order.class + ' ' + esc(order.board) + (order.stream ? ' ' + esc(order.stream) : '') + '</div>' +
              '<div class="order-sub">' + esc(order.student_name) + ' · <a href="tel:+91' + esc(order.student_phone) + '">' + esc(order.student_phone) + '</a></div>' +
            '</div><div class="order-pills">' + statusPill(order.status) + phonePill + '</div></div>' +
            '<div class="order-meta">' +
              '<span>UTR <b class="utr">' + esc(order.utr) + '</b></span>' +
              '<span>Phone <b>' + esc(order.student_phone) + '</b></span>' +
              '<span>Status <b>' + (order.student_blocked ? 'Blocked' : 'Active') + '</b></span>' +
              '<span>Amount <b>' + money(order.price) + '</b></span>' +
              '<span>Time <b>' + fmtDate(order.utr_at || order.created_at) + '</b></span>' +
              '<span>Order <b>' + esc(order.order_no) + '</b></span>' +
              (order.screenshot ? '<span>Screenshot <a href="' + esc(order.screenshot) + '" target="_blank" rel="noopener">View</a></span>' : '') +
            '</div>' +
            note + actions +
          '</article>'
        );
      }).join('');

  const list = document.getElementById('adminOrders');
  if (!list) return;
  list.innerHTML = ordersHtml;
  list.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => copyText(button.dataset.copy));
  });
  list.querySelectorAll('[data-revoke]').forEach((button) => {
    button.addEventListener('click', () => revokeOrder(button));
  });
  list.querySelectorAll('[data-unblock]').forEach((button) => {
    button.addEventListener('click', () => unblockOrder(button));
  });
}

function resetRevokeButton(button) {
  button.dataset.armed = '0';
  button.textContent = 'Revoke';
}

// Revoke removes the student's access and blocks the phone number.
async function revokeOrder(button) {
  if (button.dataset.armed !== '1') {
    app.querySelectorAll('[data-revoke]').forEach((other) => {
      if (other !== button && other.dataset.armed === '1') resetRevokeButton(other);
    });
    button.dataset.armed = '1';
    button.textContent = 'Confirm revoke + block number';
    setTimeout(() => {
      if (button.isConnected && button.dataset.armed === '1') resetRevokeButton(button);
    }, 8000);
    return;
  }

  button.disabled = true;
  button.textContent = 'Revoking...';
  try {
    await api('/admin/orders/' + button.dataset.revoke + '/revoke', { method: 'POST', body: JSON.stringify({}) });
    toast('Access revoked. Number blocked.');
    await loadAdminOrders(currentAdminSearch());
  } catch (error) {
    toast(error.message, true);
    button.disabled = false;
    resetRevokeButton(button);
  }
}

// Unblock frees the phone number and gives the access back.
async function unblockOrder(button) {
  button.disabled = true;
  button.textContent = 'Unblocking...';
  try {
    const data = await api('/admin/orders/' + button.dataset.unblock + '/unblock', { method: 'POST', body: JSON.stringify({}) });
    toast(data.status === 'auto_approved' ? 'Number unblocked. Access restored.' : 'Number unblocked.');
    await loadAdminOrders(currentAdminSearch());
  } catch (error) {
    toast(error.message, true);
    button.disabled = false;
    button.textContent = 'Unblock';
  }
}

function renderAdminLogin() {
  app.innerHTML =
    '<div class="crumbs"><a href="#/">Home</a> / <span>Admin</span></div>' +
    '<section class="card" style="max-width:420px;margin:0 auto">' +
      '<h1>Admin login</h1>' +
      '<p class="muted small">Enter the admin PIN to see all orders, revoke a fake UTR or unblock a number.</p>' +
      '<form id="adminForm" novalidate>' +
        '<div class="field"><label for="pin">PIN</label>' +
          '<input class="input" id="pin" type="password" inputmode="numeric" autocomplete="current-password" maxlength="12" placeholder="Enter PIN" required></div>' +
        '<div class="error-box" id="pinError" hidden></div>' +
        '<button class="btn block" type="submit" id="pinBtn">Log in</button>' +
      '</form>' +
    '</section>';

  const form = document.getElementById('adminForm');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const errorBox = document.getElementById('pinError');
    const btn = document.getElementById('pinBtn');
    const pin = document.getElementById('pin').value.trim();
    errorBox.hidden = true;

    btn.disabled = true;
    btn.textContent = 'Checking...';
    try {
      await api('/admin/login', { method: 'POST', body: JSON.stringify({ pin }) });
      state.admin = true;
      toast('Admin logged in.');
      await viewAdmin();
    } catch (error) {
      errorBox.textContent = error.message;
      errorBox.hidden = false;
      btn.disabled = false;
      btn.textContent = 'Log in';
    }
  });
}

async function adminLogout() {
  try { await api('/admin/logout', { method: 'POST' }); } catch (e) { /* ignore */ }
  state.admin = false;
  toast('Admin logged out.');
  navigate('#/');
}

/* ---------- 404 ---------- */

function viewNotFound(message) {
  app.innerHTML =
    '<section class="card center empty">' +
      '<div class="big">🔎</div><h2>Page not found</h2>' +
      '<p class="muted">' + esc(message || 'This page does not exist.') + '</p>' +
      '<a class="btn" href="#/">Go to homepage</a>' +
    '</section>';
}

/* ---------- install (PWA) ---------- */

let installPrompt = null;

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  renderTopnav();
});

window.addEventListener('appinstalled', () => {
  installPrompt = null;
  toast('EduNotes AI is installed. Open it from your home screen.');
  renderTopnav();
});

async function installApp() {
  if (!installPrompt) return;
  const promptEvent = installPrompt;
  promptEvent.prompt();
  try {
    const choice = await promptEvent.userChoice;
    installPrompt = null;
    if (choice && choice.outcome === 'accepted') toast('EduNotes AI is installing...');
    else toast('Install cancelled. Tap Install App any time.');
  } catch (error) {
    installPrompt = null;
  }
  renderTopnav();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

/* ---------- start ---------- */

async function init() {
  try {
    const results = await Promise.all([api('/bootstrap'), api('/me')]);
    state.boards = results[0].boards;
    state.upiId = results[0].upiId;
    state.student = results[1].student;
    state.admin = results[1].admin;
    const footerUpi = document.getElementById('footerUpi');
    if (footerUpi) footerUpi.textContent = state.upiId;
  } catch (error) {
    app.innerHTML = '<section class="card center"><h2>Cannot load the site</h2><p class="muted">' +
      esc(error.message) + '</p><button class="btn" type="button" id="retryBtn">Try again</button></section>';
    const retry = document.getElementById('retryBtn');
    if (retry) retry.addEventListener('click', init);
    return;
  }
  renderTopnav();
  await route();
}

window.addEventListener('hashchange', route);
init();
