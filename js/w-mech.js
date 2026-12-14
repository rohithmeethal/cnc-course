/* Widgets for the foundations and mechanics lessons. */

W('flow', function (host) {
  var st = [
    ['Idea', 'You decide what to make', 'A sign, a cabinet side, a guitar body. Everything starts as a shape in your head with sizes in millimetres.'],
    ['CAD', 'Draw it', 'Computer-aided design. You draw the part on a computer as exact geometry: lines, circles, depths. The output is a drawing (DXF, SVG) or a 3D model (STEP, STL).'],
    ['CAM', 'Plan the cuts', 'Computer-aided manufacturing. You tell the software which bit you have, how deep and how fast to cut, and it works out the path the bit must follow. This path is called a toolpath.'],
    ['G-code', 'The instruction list', 'CAM saves the toolpath as a plain text file. Each line is one small instruction such as "move in a straight line to X100 Y50 at 1500 mm per minute".'],
    ['Controller', 'Reads and times', 'A small computer on the machine reads the G-code line by line and turns each move into thousands of precisely timed electrical pulses, one stream per motor.'],
    ['Drivers', 'Add the muscle', 'The controller\'s pulses are tiny 5 V signals. Each stepper driver takes those pulses and switches the heavy current (up to 3 A at 36 V) through its motor\'s coils.'],
    ['Motors', 'Turn in steps', 'Each pulse makes a stepper motor turn by one exact small step. On your machine 200 full steps make one turn.'],
    ['Ball screws', 'Rotation becomes travel', 'Each motor turns a ball screw. One turn pushes the axis exactly 5 mm along its linear rails.'],
    ['Cutter', 'Removes material', 'The spinning bit follows the path through the wood and cuts away everything that is not your part. What remains on the table is the thing you drew.']
  ];
  var body = frame(host, 'From idea to chips', 'Follow the arrows. Click a stage to read what happens there');
  var fl = el('<div class="flow"></div>'), info = el('<div class="read" aria-live="polite"></div>'); body.appendChild(fl); body.appendChild(info);
  function pick(i) { $$('button', fl).forEach(function (b, j) { b.setAttribute('aria-pressed', j === i); }); info.innerHTML = '<span class="big">' + (i + 1) + '. ' + st[i][0] + '</span>' + st[i][2]; }
  /* One faint line icon per stage: bulb, pencil, toolpath, file, chip, bolt, motor, screw and nut, end mill. */
  var ICON = [
    'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z',
    'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3M4 4h5M4 4v5',
    'M5 8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM9 10.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zM3.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
    'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 15h5M10 18h3',
    'M8 8h8v8H8zM10 4v4M14 4v4M10 16v4M14 16v4M4 10h4M4 14h4M16 10h4M16 14h4',
    'M13 3L5 14h6l-1 7 8-11h-6z',
    'M4 7h11v10H4zM15 12h6M7 7v10M12 7v10M18 10v4',
    'M2 10h9M2 14h9M16 10h6M16 14h6M4 10l2 4M7 10l2 4M18 10l2 4M11 7h5v10h-5z',
    'M9 3h6v7H9zM9 10v7l3 3 3-3v-7M9 13l6-2M9 16l6-2M4 19l2 1M18 20l2-1'
  ];
  st.forEach(function (s, i) {
    var b = el('<button type="button"><svg class="bgi" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[i] + '"/></svg><span><b>' + (i + 1) + '. ' + s[0] + '</b>' + s[1] + '</span></button>');
    b.addEventListener('click', function () { pick(i); }); fl.appendChild(b);
  });
  var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'wires'); svg.setAttribute('aria-hidden', 'true'); fl.appendChild(svg);
  /* Connectors are measured from the real box positions, so they stay true however the rows wrap:
     a straight arrow between neighbours, and at a row end a line that leaves the bottom of the box,
     runs back along the gap between the rows and drops into the top of the next box. */
  function wires() {
    var bs = $$('button', fl), W = fl.clientWidth, H = fl.clientHeight, d = '', heads = '', r = 8;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
    function box(b) { return { l: b.offsetLeft, t: b.offsetTop, r: b.offsetLeft + b.offsetWidth, b: b.offsetTop + b.offsetHeight }; }
    for (var i = 0; i < bs.length - 1; i++) {
      var a = box(bs[i]), n = box(bs[i + 1]);
      if (Math.abs(a.t - n.t) < 4) {
        var y = (a.t + a.b) / 2, x1 = a.r + 4, x2 = n.l - 4;
        d += 'M' + x1 + ' ' + y + 'H' + x2; heads += 'M' + (x2 - 6) + ' ' + (y - 5) + 'L' + x2 + ' ' + y + 'L' + (x2 - 6) + ' ' + (y + 5);
      } else {
        var sx = (a.l + a.r) / 2, ex = (n.l + n.r) / 2, my = Math.round((a.b + n.t) / 2), ey = n.t - 4, dir = ex < sx ? -1 : 1;
        if (Math.abs(ex - sx) < 2 * r) { d += 'M' + sx + ' ' + (a.b + 4) + 'V' + ey; ex = sx; }
        else d += 'M' + sx + ' ' + (a.b + 4) + 'V' + (my - r) + 'Q' + sx + ' ' + my + ' ' + (sx + dir * r) + ' ' + my + 'H' + (ex - dir * r) + 'Q' + ex + ' ' + my + ' ' + ex + ' ' + (my + r) + 'V' + ey;
        heads += 'M' + (ex - 5) + ' ' + (ey - 6) + 'L' + ex + ' ' + ey + 'L' + (ex + 5) + ' ' + (ey - 6);
      }
    }
    svg.innerHTML = '<path d="' + d + heads + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  wires();
  if (window.ResizeObserver) { var ro = new ResizeObserver(wires); ro.observe(fl); onClean(function () { ro.disconnect(); }); }
  else { window.addEventListener('resize', wires); onClean(function () { window.removeEventListener('resize', wires); }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (fl.isConnected) wires(); });
  pick(0);
});

/* Cross-sections of the real frame, drawn to scale (k px per mm). */
W('xsec', function (host, d) {
  var k = 2.6, out = '';
  function prof(x, y, w, h) { // extrusion with slot marks every 20 mm on each face
    var s = '<rect x="' + x * k + '" y="' + y * k + '" width="' + w * k + '" height="' + h * k + '" rx="3" fill="var(--metal)" stroke="var(--ink)" stroke-width="1.2"/>';
    for (var i = 10; i < w; i += 20) { s += sl(x + i - 3, y, 6, 5) + sl(x + i - 3, y + h - 5, 6, 5); }
    for (var j = 10; j < h; j += 20) { s += sl(x, y + j - 3, 5, 6) + sl(x + w - 5, y + j - 3, 5, 6); }
    return s;
  }
  function sl(x, y, w, h) { return '<rect x="' + x * k + '" y="' + y * k + '" width="' + w * k + '" height="' + h * k + '" fill="var(--panel)" stroke="var(--ink)" stroke-width=".6"/>'; }
  function r(x, y, w, h, f, extra) { return '<rect x="' + x * k + '" y="' + y * k + '" width="' + w * k + '" height="' + h * k + '" fill="' + f + '" stroke="var(--ink)" stroke-width="1" ' + (extra || '') + '/>'; }
  function circ(x, y, rad, f) { return '<circle cx="' + x * k + '" cy="' + y * k + '" r="' + rad * k + '" fill="' + f + '" stroke="var(--ink)" stroke-width="1"/>'; }
  function lab(t, x, y, tx, ty, anchor) { return '<line x1="' + x * k + '" y1="' + y * k + '" x2="' + tx * k + '" y2="' + ty * k + '" stroke="var(--ink2)" stroke-width="1"/><circle cx="' + x * k + '" cy="' + y * k + '" r="2.5" fill="var(--ink)"/><text x="' + (tx * k + (anchor === 'end' ? -5 : 5)) + '" y="' + (ty * k + 4) + '" font-size="13" text-anchor="' + (anchor || 'start') + '">' + t + '</text>'; }
  var cap, W_, H_, aria;
  if (d.mode === 'gantry') {
    W_ = 330; H_ = 215; aria = 'Side view of the gantry I-beam with rails on the front edges and the ball screw between them';
    var ox = 150, oy = 50; // origin: top-left of the beam envelope. Front of machine is to the left.
    out += prof(ox, oy, 60, 20) + prof(ox + 30, oy + 20, 20, 80) + prof(ox, oy + 100, 60, 20);
    out += r(ox - 15, oy + 2.5, 15, 15, 'var(--steel)') + r(ox - 15, oy + 102.5, 15, 15, 'var(--steel)');
    out += r(ox - 28, oy - 6, 20, 32, 'var(--good)', 'opacity=".75"') + r(ox - 28, oy + 94, 20, 32, 'var(--good)', 'opacity=".75"');
    out += circ(ox + 12, oy + 60, 8, 'var(--steel)') + r(ox - 28, oy + 44, 30, 32, 'var(--part)', 'opacity=".55"') + circ(ox + 12, oy + 60, 8, 'var(--steel)');
    out += r(ox - 40, oy - 40, 12, 190, 'var(--part)');
    out += r(ox - 55, oy - 35, 15, 180, 'var(--steel)') + r(ox - 80, oy + 10, 25, 120, 'var(--part)', 'opacity=".5"');
    out += lab('2060 laid flat (top flange)', ox + 50, oy + 10, ox + 75, oy - 12);
    out += lab('2080 upright (web)', ox + 45, oy + 60, ox + 75, oy + 50);
    out += lab('2060 laid flat (bottom flange)', ox + 50, oy + 110, ox + 75, oy + 135);
    out += lab('X rails on the front edges', ox - 8, oy + 110, ox + 75, oy + 155);
    out += lab('X ball screw', ox + 12, oy + 60, ox + 75, oy + 78);
    out += lab('X carriage plate', ox - 34, oy - 30, ox - 60, oy - 22, 'end');
    out += lab('Z rail and slide', ox - 68, oy + 70, ox - 90, oy + 70, 'end');
    out += lab('Rail blocks', ox - 22, oy + 100, ox - 60, oy + 150, 'end');
    cap = 'Gantry seen from the side, to scale. Front of the machine is on the left. The three extrusions bolt together into an I-beam: the upright 2080 resists sagging, the two flat 2060s resist front-to-back bending and give the two X rails a wide stance.';
  } else {
    W_ = 260; H_ = 165; aria = 'Front view of one Y base beam with rail on top, ball screw on the outer face and cross member on the inner face';
    var bx = 115, by = 52;
    out += r(bx + 20, by + 22, 110, 18, 'var(--mdf)') + prof(bx + 20, by + 40, 110, 40);
    out += prof(bx, by, 20, 80);
    out += r(bx + 2.5, by - 15, 15, 15, 'var(--steel)') + r(bx - 13.5, by - 30, 47, 22, 'var(--good)', 'opacity=".75"');
    out += r(bx - 42, by - 44, 14, 122, 'var(--part)') + r(bx - 42, by - 44, 80, 14, 'var(--part)');
    out += r(bx - 30, by + 12, 30, 36, 'var(--part)', 'opacity=".55"') + circ(bx - 16, by + 30, 8, 'var(--steel)');
    out += lab('HGR15 rail on the top slot', bx + 10, by - 8, bx + 48, by - 8);
    out += lab('Rail block', bx + 28, by - 22, bx + 48, by - 26);
    out += lab('MDF spoilboard', bx + 100, by + 31, bx + 100, by + 8);
    out += lab('2040 cross member', bx + 90, by + 60, bx + 70, by + 98);
    out += lab('2080 on edge', bx + 10, by + 70, bx + 30, by + 98, 'end');
    out += lab('Ball screw and nut', bx - 16, by + 30, bx - 50, by + 98, 'end');
    out += lab('Gantry side plate', bx - 35, by - 20, bx - 50, by - 20, 'end');
    cap = 'One Y base beam seen from the front, to scale. The 2080 stands on edge. The rail sits on its narrow top face, the ball screw runs along its outer face, and the 2040 cross members bolt to the lower half of its inner face with the spoilboard on top.';
  }
  host.outerHTML = '<figure style="max-width:700px"><svg viewBox="0 0 ' + W_ * k + ' ' + H_ * k + '" role="img" aria-label="' + aria + '" style="color:var(--ink)">' + out + '</svg><figcaption>' + cap + '</figcaption></figure>';
});

W('beam', function (host) {
  var body = frame(host, 'Beam stiffness bench', 'Same aluminium, different shape. Load the middle of a 1500 mm span');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 620, 300), ctx = c.ctx, pan = row.lastChild;
  var I = { flat: [53333, 853333], edge: [853333, 53333], ibeam: [6933333, 773333] }, st = { p: 'flat', d: 0, f: 100 };
  seg(pan, [['flat', '2080 flat'], ['edge', '2080 on edge'], ['ibeam', 'I-beam (yours)']], 'flat', function (v) { st.p = v; draw(); }, 'Profile');
  seg(pan, [[0, 'Push down'], [1, 'Push front to back']], 0, function (v) { st.d = v; draw(); }, 'Load direction');
  var sl = sliders(pan, [{ k: 'f', label: 'Force at the middle', min: 0, max: 300, step: 10, val: 100, unit: 'N' }], function (s) { st.f = s.f; draw(); });
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  function defl(p) { return st.f * Math.pow(1500, 3) / (48 * 69000 * I[p][st.d] * 0.3); }
  // depth of the profile in the direction of the push, in mm: this is the thickness you see in the drawing
  var H = { flat: [20, 80], edge: [80, 20], ibeam: [120, 60] }, cur = { h: 10, px: 0 }, raf = 0;
  function draw() { cancelAnimationFrame(raf); step(); }
  function step() {
    var tp = Math.min(120, defl(st.p) * 14), th = H[st.p][st.d] * 0.5;
    if (RM) { cur.h = th; cur.px = tp; } else { cur.h = lerp(cur.h, th, 0.2); cur.px = lerp(cur.px, tp, 0.2); }
    var more = Math.abs(cur.h - th) > 0.15 || Math.abs(cur.px - tp) > 0.15;
    if (!more) { cur.h = th; cur.px = tp; }
    paint(); if (more) raf = requestAnimationFrame(step);
  }
  onClean(function () { cancelAnimationFrame(raf); });
  function paint() {
    var C = cols(), dm = defl(st.p), px = cur.px, h = cur.h;
    ctx.clearRect(0, 0, c.w, c.h);
    var y0 = 118, xa = 60, xb = 440;
    function yAt(t) { var u = t < 0.5 ? t : 1 - t; return y0 + px * (3 * (2 * u) - Math.pow(2 * u, 3)) / 2; }
    function band(o1, o2, fill, stroke) {
      var i; ctx.beginPath();
      for (i = 0; i <= 40; i++) { var x = lerp(xa - 12, xb + 12, i / 40), y = yAt(i / 40) + o1; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      for (i = 40; i >= 0; i--) ctx.lineTo(lerp(xa - 12, xb + 12, i / 40), yAt(i / 40) + o2);
      ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; ctx.stroke(); }
    }
    // supports sit under the beam
    ctx.fillStyle = C.ink2; [xa, xb].forEach(function (x) { ctx.beginPath(); ctx.moveTo(x, y0 + h / 2 + 2); ctx.lineTo(x - 14, y0 + h / 2 + 26); ctx.lineTo(x + 14, y0 + h / 2 + 26); ctx.closePath(); ctx.fill(); });
    // the straight, unloaded position
    ctx.strokeStyle = C.line; ctx.setLineDash([5, 5]); ctx.lineWidth = 1; ctx.strokeRect(xa - 12, y0 - h / 2, xb - xa + 24, h); ctx.setLineDash([]);
    // the beam, as thick as the chosen profile is in the direction of the push
    band(-h / 2, h / 2, C.metal2, true);
    if (st.p === 'ibeam' && st.d === 0) { band(-h / 2 + 10, h / 2 - 10, C.metal, false); band(-h / 2 + 9.5, -h / 2 + 10.5, C.ink, false); band(h / 2 - 10.5, h / 2 - 9.5, C.ink, false); }
    if (st.p === 'ibeam' && st.d === 1) { band(-5.5, -4.5, C.ink2, false); band(4.5, 5.5, C.ink2, false); }
    var ty = y0 - h / 2 + px;
    if (st.f > 0) arrow(ctx, 250, ty - 52, 250, ty - 4, C.x, 3);
    label(ctx, st.f + ' N (about ' + fx(st.f / 9.81, 0) + ' kg)', 262, ty - 34, C.ink);
    label(ctx, (st.d ? 'Seen from above' : 'Seen from the side') + ': the beam is ' + H[st.p][st.d] + ' mm deep in the direction of the push', xa - 12, 20, C.ink, 'left', 13);
    label(ctx, 'Bend is drawn about 5 times larger than life', xa - 12, 290, C.ink2);
    // cross-section icon
    var cx = 545, cy = 122, k = 0.9; ctx.fillStyle = C.metal; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2;
    function rc(x, y, w, hh) { ctx.fillRect(cx + x * k, cy + y * k, w * k, hh * k); ctx.strokeRect(cx + x * k, cy + y * k, w * k, hh * k); }
    if (st.p === 'flat') rc(-40, -10, 80, 20); else if (st.p === 'edge') rc(-10, -40, 20, 80); else { rc(-30, -60, 60, 20); rc(-10, -40, 20, 80); rc(-30, 40, 60, 20); }
    if (st.d === 0) arrow(ctx, cx, cy - 92, cx, cy - 64, C.x, 3); else arrow(ctx, cx - 74, cy, cx - 46, cy, C.x, 3);
    label(ctx, 'Cross-section', cx, 215, C.ink2, 'center'); label(ctx, 'and load direction', cx, 231, C.ink2, 'center');
    var rel = I[st.p][st.d] / 53333;
    read.innerHTML = 'Bend at the middle<span class="big">' + (dm < 0.1 ? fx(dm, 3) : fx(dm, 2)) + ' mm</span>Stiffness compared with the weakest case: <b>' + fx(rel, 0) + '×</b><p class="cap">Estimates for hollow T-slot profile, simply supported. The ratios are what matter.</p>';
  }
  draw(); onTheme(draw);
});

/* Redraw static canvases when the theme flips. */
function onTheme(fn) {
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null, mo = new MutationObserver(fn);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (mq && mq.addEventListener) mq.addEventListener('change', fn);
  onClean(function () { mo.disconnect(); if (mq && mq.removeEventListener) mq.removeEventListener('change', fn); });
}

W('rail', function (host) {
  var body = frame(host, 'Inside a rail block', 'Steel balls roll between block and rail, then loop back through a return channel');
  var c = canvas(body, 720, 284), ctx = c.ctx;
  var run = true; var bs = el('<div class="btns"></div>'); body.appendChild(bs);
  var bt = button(bs, 'Pause', function () { run = !run; bt.textContent = run ? 'Pause' : 'Play'; }, true);
  var tt = 0;
  var lp = loop(function (t, dt) {
    if (run) tt += dt; var C = cols(); ctx.clearRect(0, 0, c.w, c.h);
    // side view
    var x = 180 + 90 * Math.sin(tt * 1.1), ry = 170;
    ctx.fillStyle = C.steel; ctx.fillRect(20, ry, 420, 26); ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.strokeRect(20, ry, 420, 26);
    for (var hx = 50; hx < 440; hx += 60) { ctx.beginPath(); ctx.arc(hx, ry + 13, 5, 0, 7); ctx.stroke(); }
    ctx.fillStyle = C.good; ctx.globalAlpha = 0.28; rrect(ctx, x - 80, ry - 78, 160, 78, 8); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = C.good; ctx.lineWidth = 2; rrect(ctx, x - 80, ry - 78, 160, 78, 8); ctx.stroke();
    // racetrack: loaded straight at bottom (y = ry-7), return straight at y = ry-45
    var Lh = 110, R = 19, per = 2 * Lh + 2 * Math.PI * R, n = 22, ph = (-(x) / 2) % per;
    ctx.strokeStyle = C.line; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x - Lh / 2, ry - 7); ctx.lineTo(x + Lh / 2, ry - 7); ctx.arc(x + Lh / 2, ry - 26, R, Math.PI / 2, -Math.PI / 2, true); ctx.lineTo(x - Lh / 2, ry - 45); ctx.arc(x - Lh / 2, ry - 26, R, -Math.PI / 2, Math.PI / 2, true); ctx.stroke();
    for (var i = 0; i < n; i++) {
      var s = (((i / n) * per + ph) % per + per) % per, bx, by;
      if (s < Lh) { bx = x - Lh / 2 + s; by = ry - 7; }
      else if (s < Lh + Math.PI * R) { var a = (s - Lh) / R; bx = x + Lh / 2 + R * Math.sin(a); by = ry - 26 + R * Math.cos(a); }
      else if (s < 2 * Lh + Math.PI * R) { bx = x + Lh / 2 - (s - Lh - Math.PI * R); by = ry - 45; }
      else { var a2 = (s - 2 * Lh - Math.PI * R) / R; bx = x - Lh / 2 - R * Math.sin(a2); by = ry - 26 - R * Math.cos(a2); }
      ctx.fillStyle = by > ry - 10 ? C.warn : C.metal; ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, 7); ctx.fill(); ctx.stroke();
    }
    label(ctx, 'Side view (cut open)', 20, 22, C.ink, 'left', 14);
    label(ctx, 'Orange balls are carrying the load', 20, 222, C.ink2); label(ctx, 'Grey balls are travelling back to the start', 20, 240, C.ink2);
    label(ctx, 'return channel', x, ry - 56, C.ink2, 'center', 12);
    // end view
    var ex = 590, ey = 150;
    label(ctx, 'End view', 480, 22, C.ink, 'left', 14);
    ctx.fillStyle = C.steel; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; ctx.beginPath();
    ctx.moveTo(ex - 28, ey + 50); ctx.lineTo(ex - 28, ey + 8); ctx.lineTo(ex - 18, ey - 4); ctx.lineTo(ex - 28, ey - 16); ctx.lineTo(ex - 28, ey - 28); ctx.lineTo(ex + 28, ey - 28); ctx.lineTo(ex + 28, ey - 16); ctx.lineTo(ex + 18, ey - 4); ctx.lineTo(ex + 28, ey + 8); ctx.lineTo(ex + 28, ey + 50); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.good; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(ex - 78, ey - 52); ctx.lineTo(ex + 78, ey - 52); ctx.lineTo(ex + 78, ey + 26); ctx.lineTo(ex + 40, ey + 26); ctx.lineTo(ex + 40, ey - 34); ctx.lineTo(ex - 40, ey - 34); ctx.lineTo(ex - 40, ey + 26); ctx.lineTo(ex - 78, ey + 26); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = C.good; ctx.lineWidth = 2; ctx.stroke();
    [[-31, -19], [31, -19], [-31, 11], [31, 11]].forEach(function (p) { ctx.fillStyle = C.warn; ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ex + p[0], ey + p[1], 6.5, 0, 7); ctx.fill(); ctx.stroke(); });
    arrow(ctx, ex, ey - 96, ex, ey - 58, C.x, 3); arrow(ctx, ex, ey + 88, ex, ey + 58, C.x, 3); arrow(ctx, ex - 122, ey - 12, ex - 84, ey - 12, C.x, 3); arrow(ctx, ex + 122, ey - 12, ex + 84, ey - 12, C.x, 3);
    label(ctx, 'Four rows of balls at 45°:', 480, 258, C.ink2); label(ctx, 'held against load from every side', 480, 275, C.ink2);
  });
});

W('screw', function (host) {
  var body = frame(host, 'Ball screw bench', 'Turn the motor and watch the nut travel. SFU1605: 16 mm diameter, 5 mm per turn');
  var c = canvas(body, 720, 230), ctx = c.ctx, auto = !RM, turns = 0, dir = 1;
  var row = el('<div class="w-row"></div>'); body.appendChild(row);
  var p1 = el('<div class="w-panel"></div>'), read = el('<div class="read w-panel"></div>'); row.appendChild(p1); row.appendChild(read);
  var s = sliders(p1, [{ k: 't', label: 'Motor turns', min: 0, max: 40, step: 0.05, val: 0, unit: 'turns', dp: 2 }], function (v) { turns = v.t; auto = false; bt.textContent = 'Run'; lp.kick(); });
  var bt = button(p1, auto ? 'Pause' : 'Run', function () { auto = !auto; bt.textContent = auto ? 'Pause' : 'Run'; }, true);
  var lp = loop(function (t, dt) {
    if (auto) { turns += dir * dt * 4; if (turns > 40) { turns = 40; dir = -1; } if (turns < 0) { turns = 0; dir = 1; } s._set('t', turns); }
    var C = cols(); ctx.clearRect(0, 0, c.w, c.h);
    var y = 110, x0 = 150, x1 = 660, travelPx = (x1 - x0 - 150) / 200, nx = x0 + 60 + turns * 5 * travelPx;
    // motor, coupler, bearings
    ctx.fillStyle = C.ink; rrect(ctx, 18, y - 34, 70, 68, 5); ctx.fill(); label(ctx, 'Motor', 53, y + 54, C.ink2, 'center', 12);
    ctx.fillStyle = C.warn; ctx.fillRect(92, y - 13, 26, 26); label(ctx, 'Coupler', 100, y - 42, C.ink2, 'center', 12);
    ctx.fillStyle = C.part; ctx.fillRect(122, y - 28, 26, 56); ctx.fillRect(x1 + 4, y - 24, 20, 48);
    label(ctx, 'Fixed bearing', 135, y + 54, C.ink2, 'center', 12); label(ctx, 'Floating bearing', x1 + 14, y + 54, C.ink2, 'center', 12);
    // screw with moving thread lines
    ctx.fillStyle = C.steel; ctx.fillRect(88, y - 9, x1 - 70, 18); ctx.save(); ctx.beginPath(); ctx.rect(148, y - 9, x1 - 144, 18); ctx.clip();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; var pitch = 5 * travelPx * 2.5, off = ((turns % 1) * pitch);
    for (var x = 140 - pitch; x < x1 + pitch; x += pitch / 1) { ctx.beginPath(); ctx.moveTo(x + off, y - 9); ctx.lineTo(x + off + 7, y + 9); ctx.stroke(); }
    ctx.restore();
    // shaft mark on the motor end shows rotation
    var a = turns * 2 * Math.PI; ctx.strokeStyle = C.panel; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(53, y); ctx.lineTo(53 + 22 * Math.cos(a), y + 22 * Math.sin(a)); ctx.stroke();
    // nut and carriage
    ctx.fillStyle = C.accent; rrect(ctx, nx - 30, y - 22, 60, 44, 4); ctx.fill(); ctx.fillStyle = C.part; ctx.fillRect(nx - 44, y - 58, 88, 36);
    label(ctx, 'Ball nut', nx, y + 4, C.panel, 'center', 12); label(ctx, 'Axis carriage', nx, y - 36, C.panel, 'center', 12);
    // scale
    ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0 + 60, 195); ctx.lineTo(x0 + 60 + 200 * travelPx, 195); ctx.stroke();
    for (var m = 0; m <= 200; m += 25) { var sx = x0 + 60 + m * travelPx; ctx.beginPath(); ctx.moveTo(sx, 190); ctx.lineTo(sx, 200); ctx.stroke(); label(ctx, m + '', sx, 216, C.ink2, 'center', 12); }
    label(ctx, 'mm', x0 + 60 + 200 * travelPx + 18, 216, C.ink2, 'left', 12);
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(nx, y + 22); ctx.lineTo(nx, 195); ctx.stroke();
    read.innerHTML = '<dl class="kv"><dt>Motor turns</dt><dd>' + fx(turns, 2) + '</dd><dt>Nut travel</dt><dd>' + fx(turns * 5, 2) + ' mm</dd><dt>Full steps sent</dt><dd>' + Math.round(turns * 200) + '</dd><dt>Travel per step</dt><dd>5 ÷ 200 = 0.025 mm</dd></dl>';
  });
});

W('stepper', function (host) {
  var body = frame(host, 'How a stepper steps', 'Two coils, switched in sequence, drag the rotor round one step at a time');
  var row = el('<div class="w-row"><div class="w-stage" style="flex-basis:300px"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 420, 390), ctx = c.ctx, pan = row.lastChild;
  var div = 1, n = 0, ang = 0, run = false, acc = 0, st = { sp: 4 };
  seg(pan, [[1, 'Full step'], [2, 'Half step'], [8, '1/8 microstep']], 1, function (v) { n = Math.round(n * v / div); div = v; }, 'Step mode');
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  button(bs, 'Step back', function () { n--; lp.kick(); }, true); button(bs, 'Step forward', function () { n++; lp.kick(); });
  var rb = button(bs, 'Run', function () { run = !run; rb.textContent = run ? 'Stop' : 'Run'; }, true);
  sliders(pan, [{ k: 'sp', label: 'Run speed', min: 1, max: 40, val: 4, unit: 'pulses per second' }], function (s) { st.sp = s.sp; });
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  var lp = loop(function (t, dt) {
    if (run) { acc += dt * st.sp; while (acc >= 1) { n++; acc--; } }
    var te = n * (Math.PI / 2) / div, C = cols(); ang += (te - ang) * Math.min(1, dt * 14); if (RM) ang = te;
    var ia = Math.cos(te), ib = Math.sin(te), cx = 210, cy = 180, R = 118;
    ctx.clearRect(0, 0, c.w, c.h);
    ctx.strokeStyle = C.metal2; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(cx, cy, R + 18, 0, 7); ctx.stroke();
    // coils: A on the horizontal axis, B on the vertical axis
    function coil(a, cur, name) {
      var x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), on = Math.abs(cur) > 0.05;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.fillStyle = on ? (cur > 0 ? C.x : C.z) : C.line; ctx.globalAlpha = on ? 0.35 + 0.65 * Math.abs(cur) : 1; ctx.fillRect(-26, -26, 44, 52); ctx.globalAlpha = 1;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.strokeRect(-26, -26, 44, 52);
      for (var i = -20; i <= 20; i += 8) { ctx.beginPath(); ctx.moveTo(-26, i); ctx.lineTo(18, i); ctx.stroke(); }
      ctx.restore();
      label(ctx, name + (on ? (cur > 0 ? ' N' : ' S') : ' off'), cx + (R + 62) * Math.cos(a) * 0.98, cy + (R + 42) * Math.sin(a) + 4, C.ink, 'center', 12);
    }
    coil(0, ia, 'A'); coil(Math.PI, -ia, 'A′'); coil(Math.PI / 2, ib, 'B'); coil(-Math.PI / 2, -ib, 'B′');
    // rotor: S end is attracted to the N pole
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    ctx.fillStyle = C.z; rrect(ctx, 0, -20, 78, 40, 8); ctx.fill(); ctx.fillStyle = C.x; rrect(ctx, -78, -20, 78, 40, 8); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 16px Arial'; ctx.textAlign = 'center'; ctx.fillText('S', 52, 6); ctx.fillText('N', -52, 6); ctx.restore();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(cx, cy, 9, 0, 7); ctx.fill();
    // current bars
    function bar(y, v, name) { label(ctx, name, 20, y + 4, C.ink2, 'left', 12); ctx.fillStyle = C.line; ctx.fillRect(110, y - 5, 200, 10); ctx.fillStyle = v > 0 ? C.x : C.z; ctx.fillRect(210, y - 5, v * 100, 10); ctx.fillStyle = C.ink; ctx.fillRect(209, y - 8, 2, 16); label(ctx, fx(v * 3, 1) + ' A', 320, y + 4, C.ink, 'left', 12); }
    bar(358, ia, 'Coil A current'); bar(376, ib, 'Coil B current');
    var real = n * 1.8 / div;
    read.innerHTML = '<dl class="kv"><dt>Pulses sent</dt><dd>' + n + '</dd><dt>Pulses per turn</dt><dd>' + 200 * div + '</dd><dt>Real shaft angle</dt><dd>' + fx(real, 3) + '°</dd><dt>Axis travel</dt><dd>' + fx(n * 5 / (200 * div), 4) + ' mm</dd><dt>Travel per pulse</dt><dd>' + fx(5 / (200 * div), 5) + ' mm</dd></dl><p class="cap">The drawing shows one magnet pair so you can see it move. A real NEMA 23 rotor has 50 teeth, so each full step is 1.8° instead of 90°.</p>';
  });
});

W('torque', function (host) {
  var body = frame(host, 'Torque falls with speed', 'Why supply voltage sets your top speed');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 600, 310), ctx = c.ctx, pan = row.lastChild, read = el('<div class="read"></div>');
  var s = sliders(pan, [{ k: 'v', label: 'Power supply voltage', min: 24, max: 48, step: 12, val: 36, unit: 'V' }, { k: 'need', label: 'Torque the cut needs', min: 0.3, max: 1.6, step: 0.1, val: 0.8, unit: 'N·m', dp: 1 }], draw);
  pan.appendChild(read);
  function corner(v) { return v / (2 * Math.PI * 0.0035 * 3) * 60 / 50; }
  function tq(r, v) { var rc = corner(v); return r <= rc ? 1.9 : 1.9 * Math.pow(rc / r, 1.6); }
  function draw() {
    var C = cols(), X = function (r) { return 60 + r / 2000 * 510; }, Y = function (t) { return 250 - t / 2 * 220; };
    ctx.clearRect(0, 0, c.w, c.h); ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    for (var r = 0; r <= 2000; r += 500) { ctx.beginPath(); ctx.moveTo(X(r), Y(0)); ctx.lineTo(X(r), Y(2)); ctx.stroke(); label(ctx, r + '', X(r), 268, C.ink2, 'center', 12); label(ctx, (r * 5 / 1000) + ' m/min', X(r), 284, C.ink2, 'center', 12); }
    for (var t = 0; t <= 2; t += 0.5) { ctx.beginPath(); ctx.moveTo(X(0), Y(t)); ctx.lineTo(X(2000), Y(t)); ctx.stroke(); label(ctx, fx(t, 1), 52, Y(t) + 4, C.ink2, 'right', 12); }
    label(ctx, 'Torque, N·m', 14, 20, C.ink2, 'left', 12); label(ctx, 'Motor speed, rpm, and the feed rate it gives with a 5 mm screw', 60, 304, C.ink2, 'left', 12);
    [24, 36, 48].forEach(function (v) { ctx.strokeStyle = v === s.v ? C.accent : C.metal; ctx.lineWidth = v === s.v ? 3 : 1.5; ctx.beginPath(); for (var r = 0; r <= 2000; r += 20) { r ? ctx.lineTo(X(r), Y(tq(r, v))) : ctx.moveTo(X(r), Y(tq(r, v))); } ctx.stroke(); label(ctx, v + ' V', X(2000) - 4, Y(tq(2000, v)) - 6, v === s.v ? C.accent : C.ink2, 'right', 12); });
    ctx.strokeStyle = C.x; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), Y(s.need)); ctx.lineTo(X(2000), Y(s.need)); ctx.stroke(); ctx.setLineDash([]);
    var rmax = Math.min(2000, corner(s.v) * Math.pow(1.9 / s.need, 1 / 1.6)); ctx.strokeStyle = C.warn; ctx.lineWidth = 1.5; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(X(1100), Y(0)); ctx.lineTo(X(1100), Y(2)); ctx.stroke(); ctx.setLineDash([]); label(ctx, 'a 1400 mm screw starts to whip near here', X(1100) + 6, Y(1.9), C.warn, 'left', 12); ctx.fillStyle = C.x; ctx.beginPath(); ctx.arc(X(rmax), Y(s.need), 5, 0, 7); ctx.fill();
    read.innerHTML = 'Fastest speed before the motor stalls<span class="big">' + fx(rmax, 0) + ' rpm = ' + fx(rmax * 5, 0) + ' mm/min</span><p class="cap">An illustrative model of a 3 A NEMA 23, to show the shape of the curve. Above the red point the motor cannot supply the torque and loses steps.</p>';
  }
  draw(); onTheme(draw);
});

W('drives', function (host) {
  var D = {
    ball: { n: 'Ball screw', r: [5, 2, 5, 2, 4], t: 'A nut full of recirculating balls rides a precision screw. Very accurate and almost free of backlash. Long screws are expensive and whip if spun too fast, which caps the speed on big machines. <b style="font-family:inherit">This is what your machine uses on all three axes.</b>' },
    rack: { n: 'Rack and pinion', r: [3, 5, 3, 4, 3], t: 'A small gear on the motor rolls along a toothed bar. The rack can be any length and speed does not drop with length, so nearly every ready-made 4×8 ft router uses it on X and Y. There is some tooth clearance, usually hidden by spring-loading the pinion into the rack.' },
    belt: { n: 'Timing belt', r: [2, 5, 3, 5, 3], t: 'A toothed rubber belt pulls the carriage. Cheap, fast and quiet, but the belt stretches under cutting load. Fine for lasers, 3D printers and light hobby routers.' },
    lead: { n: 'Lead screw', r: [3, 2, 2, 5, 2], t: 'A plain trapezoidal thread with a sliding bronze or plastic nut. Cheap, but sliding friction wastes motor torque and the nut wears, so backlash grows over time.' }
  }, names = ['Precision', 'Speed on long axes', 'Freedom from backlash', 'Low cost', 'Low maintenance'];
  var body = frame(host, 'Four ways to move an axis', 'Pick a drive and compare');
  var cur = 'ball'; seg(body, [['ball', 'Ball screw'], ['rack', 'Rack and pinion'], ['belt', 'Belt'], ['lead', 'Lead screw']], 'ball', function (v) { cur = v; info(); lp.kick(); }, 'Drive type');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 560, 220), ctx = c.ctx, pan = row.lastChild;
  function info() { var d = D[cur], h = '<p style="margin:0">' + d.t + '</p><dl class="kv" style="grid-template-columns:auto 1fr;align-items:center;margin-top:8px">'; names.forEach(function (nm, i) { h += '<dt>' + nm + '</dt><dd><div class="bar"><i style="width:' + d.r[i] * 20 + '%"></i></div></dd>'; }); pan.innerHTML = h + '</dl>'; }
  info();
  var lp = loop(function (t) {
    var C = cols(), x = 280 + 150 * Math.sin(t * 0.9), y = 120; ctx.clearRect(0, 0, c.w, c.h);
    ctx.fillStyle = C.steel; ctx.strokeStyle = C.ink; ctx.lineWidth = 1;
    if (cur === 'ball' || cur === 'lead') {
      ctx.fillRect(30, y - 8, 500, 16); ctx.save(); ctx.beginPath(); ctx.rect(30, y - 8, 500, 16); ctx.clip();
      var p = cur === 'ball' ? 14 : 20, off = (x * 0.5) % p; for (var i = 20; i < 550; i += p) { ctx.beginPath(); ctx.moveTo(i + off, y - 8); ctx.lineTo(i + off + 6, y + 8); ctx.stroke(); } ctx.restore();
      ctx.fillStyle = cur === 'ball' ? C.accent : C.warn; rrect(ctx, x - 30, y - 22, 60, 44, 4); ctx.fill();
      if (cur === 'ball') { ctx.fillStyle = C.metal; for (var b = -20; b <= 20; b += 10) { ctx.beginPath(); ctx.arc(x + b, y - 13, 4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + b, y + 13, 4, 0, 7); ctx.fill(); } label(ctx, 'balls roll', x, y + 42, C.ink2, 'center', 12); }
      else label(ctx, 'nut slides (friction)', x, y + 42, C.ink2, 'center', 12);
    } else if (cur === 'rack') {
      ctx.fillRect(30, y + 20, 500, 14); for (var tx = 30; tx < 530; tx += 12) { ctx.fillRect(tx + 2, y + 12, 7, 9); }
      var a = x / 28; ctx.save(); ctx.translate(x, y - 12); ctx.rotate(a); ctx.fillStyle = C.accent; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill();
      for (var g = 0; g < 14; g++) { ctx.rotate(Math.PI * 2 / 14); ctx.fillRect(-3.5, 20, 7, 9); } ctx.fillStyle = C.panel; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); ctx.fillRect(-1.5, -18, 3, 14); ctx.restore();
      label(ctx, 'pinion on the motor rolls along the rack', 280, y + 62, C.ink2, 'center', 12);
    } else {
      ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.setLineDash([7, 4]); ctx.lineDashOffset = -x; rrect(ctx, 40, y - 14, 480, 28, 14); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
      [54, 506].forEach(function (px, i) { ctx.save(); ctx.translate(px, y); ctx.rotate(x / 14); ctx.fillStyle = i ? C.metal : C.accent; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.fillStyle = C.panel; ctx.fillRect(-1.5, -12, 3, 10); ctx.restore(); });
      label(ctx, 'belt clamped to the carriage', x, y + 50, C.ink2, 'center', 12);
    }
    ctx.fillStyle = C.part; ctx.fillRect(x - 46, y - 62, 92, 26); label(ctx, 'carriage', x, y - 44, C.panel, 'center', 12);
    if (cur !== 'rack') { ctx.fillStyle = C.part; ctx.fillRect(x - 4, y - 36, 8, cur === 'belt' ? 22 : 14); }
  });
});

W('backlash', function (host) {
  var body = frame(host, 'Backlash bench', 'Move the motor back and forth. The axis lags every time you reverse');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 620, 338), ctx = c.ctx, pan = row.lastChild, act = 1, hist = [], auto = !RM;
  var s = sliders(pan, [{ k: 'c', label: 'Commanded position', min: 0, max: 2, step: 0.005, val: 1, unit: 'mm', dp: 2 }, { k: 'g', label: 'Backlash (gap in the nut)', min: 0, max: 0.4, step: 0.01, val: 0.15, unit: 'mm', dp: 2 }], function (st, k) { if (k === 'c') { auto = false; ab.textContent = 'Sweep back and forth'; } lp.kick(); });
  var ab = button(pan, auto ? 'Stop sweep' : 'Sweep back and forth', function () { auto = !auto; ab.textContent = auto ? 'Stop sweep' : 'Sweep back and forth'; }, true);
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  var lp = loop(function (t) {
    if (auto) s._set('c', 1 + 0.9 * Math.sin(t * 1.3));
    var g = s.g; if (s.c - act > g / 2) act = s.c - g / 2; if (s.c - act < -g / 2) act = s.c + g / 2;
    hist.push([s.c, act]); if (hist.length > 300) hist.shift();
    var C = cols(), k = 180, ox = 130; ctx.clearRect(0, 0, c.w, c.h);
    // screw thread tooth (driver) and nut slot
    var sx = ox + s.c * k, nx = ox + act * k, tw = 34, gap = g * k;
    label(ctx, 'Nut (bolted to the axis)', nx, 28, C.accent, 'center', 12);
    ctx.fillStyle = C.accent; ctx.fillRect(nx - 90, 36, 180, 26); ctx.fillRect(nx - 90, 62, 90 - tw / 2 - gap / 2, 44); ctx.fillRect(nx + tw / 2 + gap / 2, 62, 90 - tw / 2 - gap / 2, 44);
    ctx.fillStyle = C.steel; ctx.fillRect(sx - tw / 2, 68, tw, 60); ctx.fillRect(sx - 120, 112, 240, 26);
    label(ctx, 'Screw thread (turned by the motor)', sx, 156, C.ink2, 'center', 12);
    var err = act - s.c; label(ctx, 'The empty space beside the thread is the gap (backlash).', 40, 172, C.ink2, 'left', 12);
    // history plot
    var py = 180, ph = 130; ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(40, py, 560, ph);
    function plot(i, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); hist.forEach(function (h, j) { var x = 40 + j * 560 / 300, y = py + ph - 8 - h[i] / 2 * (ph - 16); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); }
    plot(0, C.ink2, 1.5); plot(1, C.x, 2.5);
    label(ctx, 'grey: where the controller thinks the axis is', 40, py + ph + 18, C.ink2, 'left', 12); label(ctx, 'red: where it really is', 330, py + ph + 18, C.x, 'left', 12);
    read.innerHTML = '<dl class="kv"><dt>Commanded</dt><dd>' + fx(s.c, 3) + ' mm</dd><dt>Actual</dt><dd>' + fx(act, 3) + ' mm</dd><dt>Error</dt><dd class="' + (Math.abs(err) > 0.02 ? 'no' : 'ok') + '">' + fx(err, 3) + ' mm</dd></dl><p class="cap">The error only changes when the direction reverses: the thread has to cross the gap before it pushes the nut the other way.</p>';
  });
});

W('target', function (host) {
  var body = frame(host, 'Accuracy and repeatability are different things', 'Each dot is one attempt to cut at the centre');
  var row = el('<div class="w-row"><div class="w-stage" style="flex-basis:260px;max-width:340px"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 320, 320), ctx = c.ctx, pan = row.lastChild, read = el('<div class="read"></div>');
  var rnd = []; for (var i = 0; i < 40; i++) { var a = (i * 2.399), r = Math.sqrt((i + 0.5) / 40); rnd.push([r * Math.cos(a), r * Math.sin(a)]); }
  var s = sliders(pan, [{ k: 'b', label: 'Offset from the true position', min: 0, max: 100, val: 60, unit: '%' }, { k: 'sc', label: 'Scatter between attempts', min: 2, max: 100, val: 15, unit: '%' }], draw);
  pan.appendChild(read);
  function draw() {
    var C = cols(); ctx.clearRect(0, 0, 320, 320);
    [140, 105, 70, 35].forEach(function (r, i) { ctx.fillStyle = i % 2 ? C.panel2 : C.panel; ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(160, 160, r, 0, 7); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(160, 160, 4, 0, 7); ctx.fill();
    var bx = s.b * 0.9, by = -s.b * 0.55; rnd.forEach(function (p) { ctx.fillStyle = C.x; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(160 + bx + p[0] * s.sc * 0.9, 160 + by + p[1] * s.sc * 0.9, 4, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1;
    var acc = s.b < 25, rep = s.sc < 30;
    read.innerHTML = '<span class="big">' + (acc ? 'Accurate' : 'Not accurate') + ', ' + (rep ? 'repeatable' : 'not repeatable') + '</span>' +
      (acc && rep ? 'What you want: every cut lands in the same place, and it is the right place.' : !acc && rep ? 'Typical of a machine that is mechanically sound but not yet calibrated. Good news: a constant error can be measured once and corrected in the settings.' : acc && !rep ? 'Right on average, but each part comes out different. Something is loose or flexing. No setting can fix this.' : 'Loose and uncalibrated. Fix the looseness first, then calibrate.');
  }
  draw(); onTheme(draw);
});

W('racking', function (host) {
  var body = frame(host, 'Gantry racking, seen from above', 'The two Y screws are only linked by electronics. Put one side ahead of the other');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 560, 420), ctx = c.ctx, pan = row.lastChild, read = el('<div class="read"></div>'), homing = 0;
  var s = sliders(pan, [{ k: 'd', label: 'Right side ahead of left side by', min: -8, max: 8, step: 0.1, val: 4, unit: 'mm', dp: 1 }], function () { homing = 0; lp.kick(); });
  button(pan, 'Home with a switch on each side', function () { homing = 1; }, false); pan.appendChild(read);
  var lp = loop(function (t, dt) {
    if (homing) { var d = s.d; d -= Math.sign(d) * dt * 3; if (Math.abs(d) < 0.06) { d = 0; homing = 0; } s._set('d', d); }
    var C = cols(), ex = 9, L = 90, R = 470, yg = 150, sk = s.d * ex / 2;
    ctx.clearRect(0, 0, c.w, c.h);
    ctx.fillStyle = C.mdf; ctx.globalAlpha = 0.45; ctx.fillRect(L + 12, 40, R - L - 24, 350); ctx.globalAlpha = 1;
    ctx.fillStyle = C.metal; ctx.fillRect(L - 10, 30, 20, 370); ctx.fillRect(R - 10, 30, 20, 370);
    label(ctx, 'Y1 screw', L, 20, C.ink2, 'center', 12); label(ctx, 'Y2 screw', R, 20, C.ink2, 'center', 12);
    // ideal square and what gets cut: Y moves follow the screws (straight), X moves follow the skewed gantry
    var sq = 180, x0 = 190, y0 = 180; ctx.setLineDash([5, 4]); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y0, sq, sq); ctx.setLineDash([]);
    var slope = (s.d * ex) / (R - L); ctx.strokeStyle = C.x; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(x0, y0 + sq); ctx.lineTo(x0 + sq, y0 + sq - slope * sq); ctx.lineTo(x0 + sq, y0 - slope * sq); ctx.lineTo(x0, y0); ctx.closePath(); ctx.stroke();
    label(ctx, 'dashed: the square you asked for', x0, y0 + sq + 22, C.ink2, 'left', 12); label(ctx, 'red: the shape you get', x0, y0 + sq + 38, C.x, 'left', 12);
    // gantry
    ctx.strokeStyle = C.part; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(L, yg + sk); ctx.lineTo(R, yg - sk); ctx.stroke();
    ctx.fillStyle = C.good; ctx.fillRect(L - 18, yg + sk - 16, 36, 32); ctx.fillRect(R - 18, yg - sk - 16, 36, 32);
    label(ctx, 'gantry', 280, yg + 4, C.panel, 'center', 12);
    ctx.fillStyle = C.warn; ctx.fillRect(L - 28, 32, 16, 10); ctx.fillRect(R + 12, 32, 16, 10);
    var ang = Math.atan(s.d / 1420), e1 = s.d * 1220 / 1420, dd = Math.SQRT2 * 1000 * s.d / 1420;
    read.innerHTML = '<dl class="kv"><dt>Gantry skew</dt><dd style="white-space:nowrap">' + fx(ang * 180 / Math.PI, 3) + '°</dd><dt>Error across a 1220 mm cut</dt><dd style="white-space:nowrap" class="' + (Math.abs(e1) > 0.3 ? 'no' : 'ok') + '">' + fx(Math.abs(e1), 2) + ' mm</dd><dt>Diagonals of a 1 m square differ by</dt><dd style="white-space:nowrap">' + fx(Math.abs(dd), 2) + ' mm</dd></dl><p class="cap">Skew is drawn 9 times larger than life. Every rectangle you cut becomes a parallelogram.</p>';
  });
});

/* Force loop: front view of the machine with the cutting forces and the path they take through the frame. */
W('forceloop', function (host) {
  var body = frame(host, 'The force loop', 'Front view. The bit pushes the wood, the wood pushes the bit, and the frame has to carry that push all the way round');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 560, 384), ctx = c.ctx, pan = row.lastChild, st = { f: 40, flex: 1 };
  sliders(pan, [{ k: 'f', label: 'Cutting force', min: 10, max: 120, step: 5, val: 40, unit: 'N' }], function (s) { st.f = s.f; show(); lp.kick(); });
  seg(pan, [[1, 'Show the bend'], [0, 'Perfectly stiff']], 1, function (v) { st.flex = v; show(); lp.kick(); }, 'Frame');
  c.cv.style.minWidth = '400px';
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  function show() {
    var mm = st.f / 500;
    read.innerHTML = 'Push on the bit<span class="big">' + st.f + ' N</span>About ' + fx(st.f / 9.81, 1) + ' kg, pushing sideways on the tip of the bit.' +
      (st.flex ? '<br>Bit pushed off its path by roughly <b>' + fx(mm, 2) + ' mm</b>' : '<br>An ideal frame would not move at all. No real frame is like this.') +
      '<p class="cap">The bend figure assumes a frame stiffness of 500 N per mm at the bit. That is a fair guess for a machine of this type, not a measurement of yours. The lean in the drawing is exaggerated many times so you can see it.</p>';
  }
  var WOOD = '#e8cf9c';
  function box(x, y, w, h, fill, C, r) { ctx.fillStyle = fill; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; rrect(ctx, x, y, w, h, r == null ? 3 : r); ctx.fill(); ctx.stroke(); }
  function tag(n, t, x, y, C, al) { label(ctx, n + ' ' + t, x, y, C.ink, al || 'left', 14); }
  function ss(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
  var X0 = 225, X1 = 335, TC = 10, TR = 2.4, TOP = 286, FLOOR = 298, TBL = 306, PIV = 130;
  var lp = loop(function (t) {
    var C = cols(), k = st.f / 120, tt = RM ? TC * 0.45 : t % (TC + TR), cut = tt < TC, e, cx, lift = 0, heal = 0;
    if (cut) { cx = lerp(X0, X1, tt / TC); e = Math.min(1, tt / 0.35, (TC - tt) / 0.2); }
    else { // lift the bit, run back to the start with no load, plunge again
      var u = (tt - TC) / TR; e = 0;
      lift = 30 * (ss(u / 0.22) - ss((u - 0.8) / 0.2)); heal = ss((u - 0.22) / 0.58); cx = lerp(X1, X0, heal);
    }
    var ang = st.flex ? e * (k * 0.075 + (RM ? 0 : k * 0.011 * Math.sin(t * 42))) : 0;
    var tipx = cx - Math.sin(ang) * (FLOOR - PIV);
    ctx.clearRect(0, 0, c.w, c.h);
    // floor line, Y beams seen end-on with their rails and bearing blocks
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, 353); ctx.lineTo(540, 353); ctx.stroke();
    [50, 486].forEach(function (x) { box(x, 292, 24, 60, C.metal, C, 2); box(x + 6, 285, 12, 7, C.ink2, C, 1); box(x - 2, 274, 28, 13, C.steel, C, 2); });
    // table, then the workpiece with the slot cut so far
    box(74, TBL, 412, 18, C.mdf, C, 2);
    box(170, TOP, 280, TBL - TOP, WOOD, C, 1);
    var slotEnd = cut ? tipx + 4 : X1 + 4;
    ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 1 - heal; ctx.fillRect(169, TOP - 1, slotEnd - 169, FLOOR - TOP + 1); ctx.restore();
    if (heal < 1) { ctx.globalAlpha = 1 - heal; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(170, TBL); ctx.lineTo(170, FLOOR); ctx.lineTo(slotEnd, FLOOR); ctx.lineTo(slotEnd, TOP); ctx.stroke(); ctx.globalAlpha = 1; }
    // side plates stand on the bearing blocks, gantry beam spans between them
    box(42, 96, 40, 180, C.steel, C); box(478, 96, 40, 180, C.steel, C);
    box(64, 104, 432, 52, C.metal2, C);
    // Z axis, spindle and bit: they lean back under load when "show the bend" is on
    ctx.save(); ctx.translate(cx, PIV); ctx.rotate(ang); ctx.translate(-cx, -PIV);
    box(cx - 36, 90, 72, 128, C.steel, C);
    box(cx - 20, 150 - lift, 40, 112, C.metal, C);
    ctx.fillStyle = C.ink; ctx.fillRect(cx - 3.5, 262 - lift, 7, FLOOR - 262);
    ctx.restore();
    if (st.flex && cut) { ctx.strokeStyle = C.ink2; ctx.setLineDash([2, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, 262); ctx.lineTo(cx, FLOOR); ctx.stroke(); ctx.setLineDash([]); }
    // chips thrown out behind the cut
    if (cut && !RM) for (var i = 0; i < 7; i++) { var p = ((t * 1.5 + i / 7) % 1); ctx.fillStyle = C.mdf; ctx.globalAlpha = (1 - p) * e; ctx.fillRect(tipx - 8 - p * 44 - (i % 3) * 5, TOP - 5 - Math.sin(p * 3.1) * (14 + i * 3), 3.5, 3.5); }
    ctx.globalAlpha = 1;
    // the loop: dashes run from the bit up through the machine, down both sides and back through the table into the wood
    ctx.globalAlpha = 0.18 + 0.72 * e;
    [62, 498].forEach(function (sx, n) {
      var bx = cx + (n ? 18 : -18), P = [[cx, 292 - lift], [cx, PIV], [sx, PIV], [sx, 315], [bx, 315], [bx, 301]], i;
      ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.beginPath(); for (i = 0; i < P.length; i++) i ? ctx.lineTo(P[i][0], P[i][1]) : ctx.moveTo(P[i][0], P[i][1]); ctx.stroke();
      // arrowheads travel along the path, from the bit round to the wood
      var gap = 44, off = (RM || !cut) ? gap / 2 : (t * 46) % gap, run = 0; ctx.fillStyle = C.accent;
      for (i = 1; i < P.length; i++) {
        var dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], L = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
        for (var s = (off - run % gap + gap) % gap; s < L; s += gap) {
          if (s < 7 || L - s < 3) continue;
          var px = P[i - 1][0] + dx * s / L, py = P[i - 1][1] + dy * s / L;
          ctx.beginPath(); ctx.moveTo(px + 7 * Math.cos(a), py + 7 * Math.sin(a)); ctx.lineTo(px - 6 * Math.cos(a) + 6.5 * Math.sin(a), py - 6 * Math.sin(a) - 6.5 * Math.cos(a)); ctx.lineTo(px - 6 * Math.cos(a) - 6.5 * Math.sin(a), py - 6 * Math.sin(a) + 6.5 * Math.cos(a)); ctx.closePath(); ctx.fill();
        }
        run += L;
      }
    });
    ctx.globalAlpha = 1;
    // the two equal and opposite forces at the cut
    if (e > 0.02) {
      var len = (22 + k * 40) * e * (RM ? 1 : 0.88 + 0.12 * Math.abs(Math.sin(t * 9)));
      ctx.globalAlpha = e; arrow(ctx, tipx + 7 + len, 279, tipx + 7, 279, C.x, 4); arrow(ctx, tipx + 7, 293, tipx + 7 + len, 293, C.z, 4); ctx.globalAlpha = 1;
    }
    if (cut) { arrow(ctx, cx - 30, 74, cx + 30, 74, C.ink2, 2); label(ctx, 'feed', cx, 66, C.ink2, 'center', 14); }
    else { arrow(ctx, cx + 30, 74, cx - 30, 74, C.ink2, 2); label(ctx, 'bit lifted: no cut, no force', cx, 66, C.ink2, 'center', 14); }
    // names of the links in the loop
    tag(1, 'Bit', cx + 27, 268, C); tag(2, 'Spindle', cx - 44, 205, C, 'right'); tag(3, 'Z axis', cx + 46, 100, C);
    tag(4, 'Gantry beam', cx < 275 ? 430 : 130, 123, C, 'center'); tag(5, 'Side plate', 90, 184, C); tag(5, 'Side plate', 470, 184, C, 'right');
    tag(6, 'Y beam', 82, 346, C); tag(6, 'Y beam', 478, 346, C, 'right'); tag(7, 'Table', 280, 346, C, 'center');
    tag(8, 'Workpiece', 164, 301, C, 'right');
    label(ctx, 'Moving arrows: the path the force takes. Every part on it bends a little.', 14, 20, C.ink2, 'left', 14);
    label(ctx, 'Red: wood pushes the bit', 14, 40, C.x, 'left', 14); label(ctx, 'Blue: bit pushes the wood', 180, 40, C.z, 'left', 14);
    if (st.flex) label(ctx, 'Dotted: where the bit should be', 350, 40, C.ink2, 'left', 14);
  });
  show(); onTheme(function () { lp.kick(); });
});
