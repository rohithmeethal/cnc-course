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
  var cap, W_, H_, aria, H0, V1;
  // machine millimetres to drawing: h to the right from H0, v up from the bottom of the view
  function R(h0, h1, v0, v1, f, extra) { return r(h0 - H0, V1 - v1, h1 - h0, v1 - v0, f, extra); }
  function X(h0, v0, w, h) { return prof(h0 - H0, V1 - v0 - h, w, h); }
  function O(h, v, rad, f) { return circ(h - H0, V1 - v, rad, f); }
  function poly(pts, f, extra) { return '<polygon points="' + pts.map(function (p) { return (p[0] - H0) * k + ',' + (V1 - p[1]) * k; }).join(' ') + '" fill="' + f + '" stroke="var(--ink)" stroke-width="1" ' + (extra || '') + '/>'; }
  function T(t, h, v, th, tv, anchor) { return lab(t, h - H0, V1 - v, th - H0, V1 - tv, anchor); }
  if (d.mode === 'gantry') {
    H0 = -215; V1 = 345; W_ = 400; H_ = 215; aria = 'Side view of the gantry I-beam with rails on the front edges and the ball screw between them';
    out += X(33, 269, 60, 20) + X(53, 189, 20, 80) + X(33, 169, 60, 20);
    [[73, 1], [53, -1]].forEach(function (f) { out += poly([[f[0], 189], [f[0] + f[1] * 28, 189], [f[0], 217]], 'var(--warn)', 'opacity=".55"') + poly([[f[0], 269], [f[0] + f[1] * 28, 269], [f[0], 241]], 'var(--warn)', 'opacity=".55"'); });
    [179, 279].forEach(function (z) { out += R(18, 33, z - 7.5, z + 7.5, 'var(--steel)') + R(5, 28.7, z - 17, z + 17, 'var(--good)', 'opacity=".75"'); });
    out += R(5, 46, 204, 254, 'var(--part)', 'opacity=".55"') + O(19.5, 229, 8, 'var(--steel)');
    out += R(-12, 5, 159, 335, 'var(--part)') + R(-27, -12, 159, 335, 'var(--steel)') + R(-40, -16.3, 296, 335, 'var(--good)', 'opacity=".75"') + R(-60, -40, 288, 335, 'var(--part)', 'opacity=".55"');
    out += T('2060 laid flat (top flange)', 82, 279, 105, 312) + T('2080 upright (web)', 66, 236, 105, 246) + T('Corner brackets', 82, 197, 105, 214) + T('2060 laid flat (bottom flange)', 82, 179, 105, 182);
    out += T('X ball screw and nut housing', 19.5, 229, -75, 240, 'end') + T('X rail and block', 14, 279, -75, 262, 'end') + T('X carriage plate', -4, 215, -75, 215, 'end') + T('Z rail', -20, 180, -75, 180, 'end') + T('Z slide', -52, 312, -75, 312, 'end');
    cap = 'Gantry seen from the side, to scale. Front of the machine is on the left. The three extrusions bolt together into an I-beam: the upright 2080 resists sagging, the two flat 2060s resist front-to-back bending and give the two X rails a wide stance. The top of the Z axis is cut off here.';
  } else {
    H0 = -905; V1 = 200; W_ = 400; H_ = 245; aria = 'Front view of the left Y base beam with the rail on top, the ball screw on the outer face and a cross member on the inner face';
    out += X(-700, 0, 150, 40) + R(-700, -550, 40, 58, 'var(--mdf)', 'opacity=".75"') + R(-625, -550, 58, 76, 'var(--mdf)') + X(-720, 0, 20, 80);
    out += R(-717.5, -702.5, 80, 95, 'var(--steel)') + R(-727, -693, 84.3, 108, 'var(--good)', 'opacity=".75"');
    out += R(-750, -692, 108, 169, 'var(--part)') + X(-770, 88, 20, 40) + X(-770, 128, 20, 60) + R(-780, -770, 12, 128, 'var(--part)') + R(-770, -723, 26, 74, 'var(--part)', 'opacity=".55"') + O(-741, 50, 14, 'var(--steel)') + O(-741, 50, 8, 'var(--metal)');
    out += T('Gantry bracket, printed', -715, 145, -675, 160) + T('Rail block', -696, 98, -675, 128) + T('HGR15 rail', -707, 84, -675, 104);
    out += T('Spoilboard', -580, 67, -580, 92) + T('Base board', -660, 49, -660, 78) + T('2040 cross member', -640, 20, -625, -25) + T('2080 on edge', -710, 10, -700, -32, 'end');
    out += T('Upright', -760, 160, -800, 170, 'end') + T('Nut plate, printed', -775, 104, -800, 118, 'end') + T('Ball screw and nut', -741, 50, -800, 50, 'end');
    cap = 'The left Y base beam seen from the front, to scale. The 2080 stands on edge. The rail sits on its narrow top face and carries the gantry bracket. The ball screw runs along its outer face, and its nut bolts to the plate that hangs down from the gantry. The 2040 cross members bolt to the lower half of the inner face with the table on top.';
  }
  host.outerHTML = '<figure style="max-width:700px"><svg viewBox="0 0 ' + W_ * k + ' ' + H_ * k + '" role="img" aria-label="' + aria + '" style="color:var(--ink)">' + out + '</svg><figcaption>' + cap + '</figcaption></figure>';
});

/* Redraw static canvases when the theme flips. */
function onTheme(fn) {
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null, mo = new MutationObserver(fn);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (mq && mq.addEventListener) mq.addEventListener('change', fn);
  onClean(function () { mo.disconnect(); if (mq && mq.removeEventListener) mq.removeEventListener('change', fn); });
}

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

