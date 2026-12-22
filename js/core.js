/* Core: lesson registry, router, progress, quiz, and small helpers shared by every widget. */
var CNC = { lessons: [], parts: [], widgets: {}, _clean: [], _uid: 0 };
var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

function L(o) { CNC.lessons.push(o); }
function PART(name) { CNC.parts.push({ name: name, from: CNC.lessons.length }); }
function W(name, fn) { CNC.widgets[name] = fn; }
function onClean(fn) { CNC._clean.push(fn); }
function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function fx(n, d) { return Number(n).toFixed(d == null ? 2 : d); }

/* Theme colours for canvas drawing, read from the CSS tokens each frame so both themes work. */
function cols() {
  var s = getComputedStyle(document.documentElement), o = {};
  ['bg', 'panel', 'panel2', 'ink', 'ink2', 'line', 'accent', 'accent-soft', 'x', 'y', 'z', 'warn', 'bad', 'good', 'metal', 'metal2', 'steel', 'mdf', 'part', 'hl']
    .forEach(function (k) { o[k.replace('-', '_')] = s.getPropertyValue('--' + k).trim(); });
  return o;
}

/* Widget frame: titled panel. Returns the body element. */
function frame(host, title, sub) {
  host.classList.add('widget');
  host.innerHTML = '<header><b>' + title + '</b><span>' + (sub || '') + '</span></header><div class="w-body"></div>';
  return host.lastElementChild;
}
/* Canvas with logical size w×h, scaled for the device pixel ratio. */
function canvas(parent, w, h) {
  var cv = document.createElement('canvas'); cv.className = 'cv';
  var d = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = w * d; cv.height = h * d; cv.style.aspectRatio = w + ' / ' + h;
  var wrap = document.createElement('div'); wrap.className = 'cvwrap'; cv.style.minWidth = Math.min(w, 500) + 'px'; cv.style.maxWidth = Math.round(w * 1.3) + 'px'; wrap.appendChild(cv); parent.appendChild(wrap);
  /* on a narrow screen the drawing keeps a readable size and scrolls sideways, so say so */
  var tip = document.createElement('p'); tip.className = 'cap swipe'; tip.textContent = 'Swipe sideways to see the rest of the drawing.'; tip.hidden = true; parent.appendChild(tip);
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { tip.hidden = wrap.scrollWidth <= wrap.clientWidth + 4; }); ro.observe(wrap); onClean(function () { ro.disconnect(); }); }
  var ctx = cv.getContext('2d'); ctx.scale(d, d); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.font = '13px "IBM Plex Sans", sans-serif';
  return { cv: cv, ctx: ctx, w: w, h: h };
}
/* Animation loop. draw(t seconds, dt seconds). With reduced motion it draws one frame; call .kick() to redraw. */
function loop(draw) {
  var id = 0, t0 = performance.now(), last = t0, dead = false;
  function tick(now) {
    if (dead) return;
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    draw((now - t0) / 1000, dt);
    if (!RM) id = requestAnimationFrame(tick);
  }
  id = requestAnimationFrame(tick);
  onClean(function () { dead = true; cancelAnimationFrame(id); });
  return { kick: function () { if (RM) requestAnimationFrame(function (n) { last = n - 16; tick(n); }); } };
}
/* Sliders. defs: [{k,label,min,max,step,val,unit,dp}] → state object; calls cb on change. */
function sliders(parent, defs, cb) {
  var st = {}, box = el('<div class="w-ctls" style="display:flex;flex-direction:column;gap:6px"></div>'), outs = {};
  defs.forEach(function (d) {
    var id = 'c' + (++CNC._uid) + '-' + d.k; st[d.k] = d.val;
    var row = el('<div class="ctl"><label for="' + id + '">' + d.label + '</label><output></output><input type="range" id="' + id + '" min="' + d.min + '" max="' + d.max + '" step="' + (d.step || 1) + '" value="' + d.val + '"></div>');
    var out = row.querySelector('output'), inp = row.querySelector('input');
    function show() { out.textContent = (d.fmt ? d.fmt(st[d.k]) : fx(st[d.k], d.dp || 0)) + (d.unit ? ' ' + d.unit : ''); }
    inp.addEventListener('input', function () { st[d.k] = +inp.value; show(); cb && cb(st, d.k); });
    outs[d.k] = { set: function (v) { st[d.k] = v; inp.value = v; show(); } };
    show(); box.appendChild(row);
  });
  parent.appendChild(box); st._set = function (k, v) { outs[k].set(v); };
  return st;
}
/* Segmented control. opts: [[value,label],...] */
function seg(parent, opts, val, cb, label) {
  var box = el('<div class="seg" role="group"' + (label ? ' aria-label="' + label + '"' : '') + '></div>');
  opts.forEach(function (o) {
    var b = el('<button type="button" aria-pressed="' + (o[0] === val) + '">' + o[1] + '</button>');
    b.addEventListener('click', function () { $$('button', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); cb(o[0]); });
    box.appendChild(b);
  });
  parent.appendChild(box); return box;
}
function button(parent, text, cb, ghost) {
  var b = el('<button type="button" class="btn' + (ghost ? ' ghost' : '') + '">' + text + '</button>');
  b.addEventListener('click', cb); parent.appendChild(b); return b;
}
/* Canvas drawing helpers */
function arrow(ctx, x1, y1, x2, y2, col, w) {
  var a = Math.atan2(y2 - y1, x2 - x1), s = 7 + (w || 2);
  ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w || 2;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)); ctx.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
}
function label(ctx, t, x, y, col, align, size) {
  ctx.fillStyle = col; ctx.textAlign = align || 'left';
  ctx.font = (size || 13) + 'px "IBM Plex Sans", sans-serif'; ctx.fillText(t, x, y);
}
function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

/* ---------- progress ---------- */
var KEY = 'htmcnc-course-v1';
CNC.state = { done: {} };
try { var sv = JSON.parse(localStorage.getItem(KEY)); if (sv && sv.done) CNC.state = sv; } catch (e) {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(CNC.state)); } catch (e) {} }
function markDone(id, v) { if (v === false) delete CNC.state.done[id]; else CNC.state.done[id] = 1; save(); paintSide(); }

/* ---------- lesson addresses ----------
   Every lesson has its own page: the first lesson is the site root, the rest are lessons/<id>/.
   Those pages are written by tools/build-pages.js so that search engines and AI agents can read them
   without running JavaScript. In the browser the course still switches lessons without a reload.
   Old links of the form #<id> keep working.
   A host that cannot serve those paths (a single embedded page, say) sets window.CNC_HASH_ROUTES = true
   before this file loads, and the course then keeps every lesson at #<id> instead. */
CNC.site = { name: 'CNC router course for the HTMCNC MK2', tag: 'Free and interactive', short: 'CNC router course (HTMCNC MK2)' };
(function () {
  var m = location.pathname.match(/^(.*\/)lessons\/([a-z0-9-]+)\/(?:index\.html)?$/);
  CNC.root = m ? m[1] : location.pathname.replace(/[^\/]*$/, '');
})();
function hasLesson(id) { return CNC.lessons.some(function (l) { return l.id === id; }); }
var HASH = !!window.CNC_HASH_ROUTES;
function url(id) { return HASH ? '#' + id : id === CNC.lessons[0].id ? CNC.root : CNC.root + 'lessons/' + id + '/'; }
function pageTitle(i) { return i === 0 ? CNC.site.name + ' | ' + CNC.site.tag : CNC.lessons[i].title + ' | ' + CNC.site.short; }
/* Which lesson a link points at, or '' when it is not a lesson link. */
function linkId(a) {
  var h = a.getAttribute('href') || '';
  if (h.charAt(0) === '#') return hasLesson(h.slice(1)) ? h.slice(1) : '';
  if (a.origin !== location.origin || a.hash) return '';
  if (a.pathname === CNC.root || a.pathname === CNC.root + 'index.html') return CNC.lessons[0].id;
  var m = a.pathname.match(/\/lessons\/([a-z0-9-]+)\/(?:index\.html)?$/);
  return m && a.pathname.indexOf(CNC.root + 'lessons/') === 0 && hasLesson(m[1]) ? m[1] : '';
}
function setMeta(i) {
  var l = CNC.lessons[i], t = document.createElement('div'); t.innerHTML = l.lede;
  document.title = pageTitle(i);
  var c = $('link[rel="canonical"]'), d = $('meta[name="description"]');
  if (c) c.href = location.origin + url(l.id);
  if (d && i > 0) d.content = t.textContent;
}

/* ---------- sidebar ---------- */
function paintSide() {
  var side = $('#side'), cur = CNC.cur, html = '', n = 0;
  CNC.lessons.forEach(function (l, i) {
    CNC.parts.forEach(function (p) { if (p.from === i) html += '<h2>' + p.name + '</h2>'; });
    html += '<a href="' + url(l.id) + '" class="' + (l.id === cur ? 'on ' : '') + (CNC.state.done[l.id] ? 'done' : '') + '"' + (l.id === cur ? ' aria-current="page"' : '') + '><span class="n">' + (i + 1) + '</span><span>' + l.title + '</span><span class="ck"></span></a>';
    if (CNC.state.done[l.id]) n++;
  });
  var top = side.scrollTop; side.innerHTML = html; side.scrollTop = top;
  $('#progFill').style.width = (100 * n / CNC.lessons.length) + '%';
  $('#progTxt').textContent = n + ' of ' + CNC.lessons.length + ' done';
}

/* ---------- quiz ---------- */
function quiz(lesson) {
  if (!lesson.quiz) return null;
  var box = el('<section class="quiz"><h2>Check yourself</h2><p class="cap">Pick an answer. You get the reason either way.</p></section>'), got = 0;
  lesson.quiz.forEach(function (q, qi) {
    var d = el('<div class="q"><p>' + (qi + 1) + '. ' + q.q + '</p><div class="opts"></div><p class="why" aria-live="polite"></p></div>'), answered = false;
    q.a.forEach(function (a, ai) {
      var b = el('<button type="button">' + a + '</button>');
      b.addEventListener('click', function () {
        $$('button', d).forEach(function (x, xi) { x.classList.toggle('right', xi === q.c); x.classList.toggle('wrong', x === b && ai !== q.c); });
        d.querySelector('.why').innerHTML = (ai === q.c ? '<span class="ok">Correct.</span> ' : '<span class="no">Not quite.</span> ') + q.why;
        if (!answered) { answered = true; got++; if (got === lesson.quiz.length) markDone(lesson.id); }
      });
      d.querySelector('.opts').appendChild(b);
    });
    box.appendChild(d);
  });
  return box;
}

/* ---------- render a lesson ---------- */
function show(id, byUser) {
  var i = CNC.lessons.findIndex(function (l) { return l.id === id; });
  if (i < 0) i = 0;
  var l = CNC.lessons[i], main = $('#main');
  CNC._clean.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
  CNC.cur = l.id;
  var part = ''; CNC.parts.forEach(function (p) { if (p.from <= i) part = p.name; });
  var lv = { basic: 'Basics', core: 'Core', adv: 'Advanced' }[l.level];
  var art = el('<article class="lesson"><div class="eyebrow"><span>' + part + ' · Lesson ' + (i + 1) + ' of ' + CNC.lessons.length + '</span><span class="chip ' + l.level + '">' + lv + '</span><span>' + l.mins + ' min</span></div><h1>' + l.title + '</h1><p class="lede">' + l.lede + '</p>' + l.html + '</article>');
  main.innerHTML = ''; main.appendChild(art);
  $$('a[href^="#"]', art).forEach(function (a) { var to = linkId(a); if (to) a.setAttribute('href', url(to)); });
  setMeta(i);
  if (CNC.glossify && l.id !== 'glossary') { try { CNC.glossify(art); } catch (e) { console.error('glossary', e); } }
  $$('[data-w]', art).forEach(function (h) {
    var fn = CNC.widgets[h.dataset.w];
    if (!fn) { h.textContent = 'Missing widget: ' + h.dataset.w; return; }
    try { fn(h, h.dataset); } catch (e) { console.error('widget ' + h.dataset.w, e); h.innerHTML = '<p class="note warn">This interactive part could not start on your device (' + e.message + '). The lesson text still covers it.</p>'; }
  });
  var qz = quiz(l); if (qz) art.appendChild(qz);
  var nav = el('<div class="lnav"></div>'), prev = CNC.lessons[i - 1], next = CNC.lessons[i + 1];
  nav.appendChild(prev ? el('<a href="' + url(prev.id) + '">Back: ' + prev.title + '</a>') : el('<span></span>'));
  if (!l.quiz) {
    var mb = el('<button type="button" class="btn ghost"></button>');
    var setTxt = function () { mb.textContent = CNC.state.done[l.id] ? 'Completed. Undo' : 'Mark as read'; };
    mb.addEventListener('click', function () { markDone(l.id, !CNC.state.done[l.id]); setTxt(); }); setTxt(); nav.appendChild(mb);
  }
  if (next) nav.appendChild(el('<a class="next" href="' + url(next.id) + '">Next: ' + next.title + '</a>'));
  art.appendChild(nav);
  main.scrollTop = 0; paintSide();
  if (byUser) { try { main.focus({ preventScroll: true }); } catch (e) {} } /* keyboard and screen-reader users land on the new lesson */
  $('#side').classList.remove('open'); navAria();
  var on = $('#side a.on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
}

function narrow() { return window.matchMedia && matchMedia('(max-width: 860px)').matches; }
function navAria() { $('#menuBtn').setAttribute('aria-expanded', narrow() ? $('#side').classList.contains('open') : !document.body.classList.contains('nav-hidden')); }
CNC.start = function () {
  var first = CNC.lessons[0].id;
  function setUrl(id, replace) { try { history[replace ? 'replaceState' : 'pushState'](null, '', url(id)); } catch (e) {} }
  function route() {
    var h = (location.hash || '').replace('#', '');
    if (HASH) { show(hasLesson(h) ? h : first); return; }
    if (h && hasLesson(h)) { setUrl(h, true); show(h); return; }   /* old #lesson links */
    show(pathNow());
  }
  function pathNow() { var m = location.pathname.match(/\/lessons\/([a-z0-9-]+)\/(?:index\.html)?$/); return m && hasLesson(m[1]) ? m[1] : first; }
  /* Relative links in the page shell would go stale once the address changes, so pin them to the site root. */
  var brand = $('.brand'), icon = $('link[rel="icon"]');
  if (brand) brand.setAttribute('href', url(first));
  if (icon) icon.setAttribute('href', CNC.root + 'favicon.svg');
  window.addEventListener('hashchange', route);
  window.addEventListener('popstate', function () { if (!HASH && !location.hash) show(pathNow()); });
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank') return;
    var id = linkId(a); if (!id) return;
    if (HASH) { if (id === CNC.cur) { e.preventDefault(); show(id, true); } return; }   /* the browser follows #id and hashchange shows it */
    e.preventDefault();
    if (id !== CNC.cur || location.hash) setUrl(id);
    show(id, true);
  });
  if (CNC.state.navHidden) document.body.classList.add('nav-hidden');
  $('#menuBtn').addEventListener('click', function (e) {
    e.stopPropagation();
    if (narrow()) $('#side').classList.toggle('open');
    else { CNC.state.navHidden = document.body.classList.toggle('nav-hidden'); save(); }
    navAria();
  });
  window.addEventListener('resize', navAria);
  $('#main').addEventListener('click', function () { $('#side').classList.remove('open'); });
  route();
};
