/* Widgets for the software and cutting lessons. */

W('offset', function (host) {
  var body = frame(host, 'Which side of the line?', 'You drew a 100 × 60 mm rectangle and want to cut it out as a part');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 560, 350), ctx = c.ctx, pan = row.lastChild, side = 'out', read = el('<div class="read"></div>');
  seg(pan, [['out', 'Outside'], ['on', 'On the line'], ['in', 'Inside']], 'out', function (v) { side = v; lp.kick(); }, 'Toolpath side');
  var s = sliders(pan, [{ k: 'd', label: 'Bit diameter', min: 2, max: 12, step: 0.5, val: 6, unit: 'mm', dp: 1 }], function () { lp.kick(); }); pan.appendChild(read);
  var lp = loop(function (t) {
    var C = cols(), k = 3.6, x0 = 100, y0 = 70, w = 100 * k, h = 60 * k, o = (side === 'out' ? 1 : side === 'in' ? -1 : 0) * s.d / 2 * k, r = Math.max(0, o);
    ctx.clearRect(0, 0, c.w, c.h); ctx.fillStyle = C.mdf; ctx.globalAlpha = 0.45; ctx.fillRect(20, 20, 520, 310); ctx.globalAlpha = 1;
    // kerf
    ctx.strokeStyle = C.panel2; ctx.lineWidth = s.d * k; ctx.lineJoin = side === 'out' ? 'round' : 'miter'; rrect(ctx, x0 - o, y0 - o, w + 2 * o, h + 2 * o, r); ctx.stroke(); ctx.lineJoin = 'round';
    ctx.strokeStyle = C.accent; ctx.lineWidth = 1.5; rrect(ctx, x0 - o, y0 - o, w + 2 * o, h + 2 * o, r); ctx.stroke();
    ctx.setLineDash([6, 4]); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y0, w, h); ctx.setLineDash([]);
    // moving bit along path (approximate along rectangle perimeter)
    var W2 = w + 2 * o, H2 = h + 2 * o, per = 2 * (W2 + H2), d = (t * 90) % per, bx, by;
    if (d < W2) { bx = x0 - o + d; by = y0 - o; } else if (d < W2 + H2) { bx = x0 - o + W2; by = y0 - o + d - W2; } else if (d < 2 * W2 + H2) { bx = x0 - o + W2 - (d - W2 - H2); by = y0 - o + H2; } else { bx = x0 - o; by = y0 - o + H2 - (d - 2 * W2 - H2); }
    ctx.fillStyle = C.x; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(bx, by, s.d * k / 2, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = C.panel; ctx.beginPath(); ctx.arc(bx, by, 2, 0, 7); ctx.fill();
    label(ctx, 'dashed: your drawing', 30, 318, C.ink, 'left', 12); label(ctx, 'teal: path of the bit centre', 190, 318, C.accent, 'left', 12); label(ctx, 'pale band: material removed', 380, 318, C.ink2, 'left', 12);
    var pw = side === 'out' ? 100 : side === 'on' ? 100 - s.d : 100 - 2 * s.d, phh = pw - 40, ok = side === 'out';
    read.innerHTML = 'Part you get<span class="big ' + (ok ? 'ok' : 'no') + '">' + fx(pw, 1) + ' × ' + fx(phh, 1) + ' mm</span>' + (ok ? 'Correct. The bit runs half its diameter outside the line, so its edge just touches the line.' : 'Too small by ' + fx(100 - pw, 1) + ' mm. The bit has width, and here it eats into the part.') + '<p class="cap">For a hole or pocket it is the reverse: cut inside the line. Note the inside corners of any pocket come out rounded, with a radius of half the bit.</p>';
  });
});

/* ---------- G-code simulator ---------- */
W('gcode', function (host) {
  var SAMPLES = {
    'Square, two passes': 'G21 ; millimetres\nG90 ; absolute positions\nG54 ; use work zero 1\nM3 S12000 ; spindle on\nG0 Z5 ; lift to safe height\nG0 X40 Y30 ; rapid to start\nG1 Z-3 F300 ; plunge 3 mm\nG1 X160 F2000 ; cut right\nG1 Y120 ; cut back\nG1 X40 ; cut left\nG1 Y30 ; cut forward\nG1 Z-6 F300 ; second pass, deeper\nG1 X160 F2000\nG1 Y120\nG1 X40\nG1 Y30\nG0 Z5 ; retract\nM5 ; spindle off\nG0 X0 Y0 ; go home\nM30 ; end',
    'Circle with arcs': 'G21 G90 G54\nM3 S12000\nG0 Z5\nG0 X60 Y75 ; left side of the circle\nG1 Z-4 F250\nG2 X140 Y75 I40 J0 F1800 ; clockwise half circle, centre 40 mm to the right\nG2 X60 Y75 I-40 J0 ; other half\nG0 Z5\nG0 X100 Y75 ; centre\nG1 Z-4 F250 ; drill a centre hole\nG0 Z5\nM5\nM30',
    'Rounded slot and holes': 'G21 G90 G54\nM3 S12000\nG0 Z5\nG0 X50 Y50\nG1 Z-5 F300\nG1 X150 F2000\nG3 X150 Y100 I0 J25 ; counter-clockwise end\nG1 X50\nG3 X50 Y50 I0 J-25\nG0 Z5\nG0 X25 Y25\nG1 Z-8 F200\nG0 Z5\nG0 X175 Y25\nG1 Z-8 F200\nG0 Z5\nG0 X175 Y125\nG1 Z-8 F200\nG0 Z5\nG0 X25 Y125\nG1 Z-8 F200\nG0 Z5\nM5\nM30'
  };
  var body = frame(host, 'G-code simulator', 'Run a real program line by line on a 200 × 150 mm board with a 6 mm bit');
  var top = el('<div class="btns"></div>'); body.appendChild(top);
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel" style="flex-basis:280px"></div></div>'); body.appendChild(row);
  // two views of the same run: a carved 3D board, and the flat drawing seen from above
  var stg = row.firstChild, st3 = el('<div></div>'), st2 = el('<div hidden></div>'), view = '3d', pan = row.lastChild;
  seg(stg, [['3d', '3D board'], ['2d', 'Seen from above']], '3d', function (v) { view = v; st3.hidden = v !== '3d'; st2.hidden = v !== '2d'; lp.kick(); }, 'View').style.marginBottom = '8px';
  stg.appendChild(st3); stg.appendChild(st2);
  var c = canvas(st2, 600, 440), ctx = c.ctx;
  var list = el('<div class="gcode-lines" tabindex="0" aria-label="Program listing"></div>'), exp = el('<div class="read" aria-live="polite"></div>'), bs = el('<div class="btns"></div>');
  pan.appendChild(list); pan.appendChild(exp); pan.appendChild(bs);
  var det = el('<details><summary style="cursor:pointer;font-weight:600">Edit the program</summary><textarea id="gc-edit" rows="9" spellcheck="false" aria-label="G-code program"></textarea><div class="btns" style="margin-top:6px"></div></details>'); body.appendChild(det);
  var ta = det.querySelector('textarea'), segs = [], total = 0, pos = 0, playing = false, speed = { v: 3 }, lines = [], err = '';

  function parse(text) {
    lines = text.split('\n'); segs = []; err = '';
    var p = [0, 0, 5], mode = 0, abs = true, feed = 0, sp = 0, on = false;
    lines.forEach(function (raw, li) {
      var ln = raw.replace(/\(.*?\)/g, '').split(';')[0].toUpperCase(), w = {}, m, re = /([A-Z])\s*(-?\d*\.?\d+)/g, said = [], had = false, gs = [];
      while ((m = re.exec(ln))) { var L_ = m[1], v = parseFloat(m[2]); if (L_ === 'G' || L_ === 'M') gs.push(L_ + v); else w[L_] = v; }
      gs.forEach(function (g) {
        if (g === 'G0') { mode = 0; } else if (g === 'G1') { mode = 1; } else if (g === 'G2') { mode = 2; } else if (g === 'G3') { mode = 3; }
        else if (g === 'G90') { abs = true; said.push('Coordinates are absolute: measured from work zero.'); } else if (g === 'G91') { abs = false; said.push('Coordinates are relative: measured from where the tool is now.'); }
        else if (g === 'G21') said.push('Units are millimetres.'); else if (g === 'G20') said.push('Units are inches (this simulator still treats numbers as mm).');
        else if (g === 'G54') said.push('Use work zero number 1 (G54).'); else if (g === 'G17') said.push('Arcs are in the XY plane.');
        else if (g === 'M3') { on = true; said.push('Spindle on, clockwise' + (w.S ? ', at ' + w.S + ' rpm.' : '.')); } else if (g === 'M5') { on = false; said.push('Spindle off.'); }
        else if (g === 'M30' || g === 'M2') said.push('End of program.'); else if (g === 'M6') said.push('Tool change: the machine pauses for you to swap the bit.');
        else if (g === 'G4') said.push('Dwell: wait ' + (w.P || 0) + ' seconds.'); else if (g === 'M8' || g === 'M9') said.push('Coolant or dust extraction ' + (g === 'M8' ? 'on.' : 'off.'));
        else said.push(g + ' is not simulated here.');
      });
      if (w.F != null) feed = w.F; if (w.S != null) sp = w.S;
      if (w.X != null || w.Y != null || w.Z != null) {
        var q = [w.X != null ? (abs ? w.X : p[0] + w.X) : p[0], w.Y != null ? (abs ? w.Y : p[1] + w.Y) : p[1], w.Z != null ? (abs ? w.Z : p[2] + w.Z) : p[2]], pts = [p.slice()], txt;
        var to = (w.X != null ? ' X' + q[0] : '') + (w.Y != null ? ' Y' + q[1] : '') + (w.Z != null ? ' Z' + q[2] : '');
        if (mode >= 2) {
          var cx = p[0] + (w.I || 0), cy = p[1] + (w.J || 0), r = Math.hypot(p[0] - cx, p[1] - cy), a0 = Math.atan2(p[1] - cy, p[0] - cx), a1 = Math.atan2(q[1] - cy, q[0] - cx);
          if (mode === 2) { while (a1 >= a0 - 1e-9) a1 -= 2 * Math.PI; } else { while (a1 <= a0 + 1e-9) a1 += 2 * Math.PI; }
          if (Math.abs(Math.hypot(q[0] - cx, q[1] - cy) - r) > 0.5) err = 'Line ' + (li + 1) + ': the arc end point is not on the circle around its centre (check I and J).';
          var n = Math.max(8, Math.ceil(Math.abs(a1 - a0) * r / 3));
          for (var i = 1; i <= n; i++) { var a = lerp(a0, a1, i / n); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), lerp(p[2], q[2], i / n)]); }
          txt = (mode === 2 ? 'Clockwise' : 'Counter-clockwise') + ' arc to' + to + ', around a centre ' + (w.I || 0) + ' mm in X and ' + (w.J || 0) + ' mm in Y from the start point, at ' + feed + ' mm/min.';
        } else { pts.push(q); txt = mode === 0 ? 'Rapid move to' + to + ': as fast as the machine allows, not cutting.' : (w.Z != null && w.X == null && w.Y == null ? (q[2] < p[2] ? 'Plunge straight down to' : 'Lift straight up to') : 'Cut in a straight line to') + to + ' at ' + feed + ' mm/min.'; }
        if (mode && !feed) err = 'Line ' + (li + 1) + ': a cutting move needs a feed rate (F) set first.';
        if (mode && !on && Math.min(q[2], p[2]) < 0) err = err || 'Line ' + (li + 1) + ': cutting below the surface with the spindle off. Add M3 first.';
        if (mode === 0 && q[2] < 0 && p[2] < 0 && (q[0] !== p[0] || q[1] !== p[1])) err = err || 'Line ' + (li + 1) + ': rapid move sideways while the bit is in the material. That breaks bits.';
        var len = 0; for (var j = 1; j < pts.length; j++) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1], pts[j][2] - pts[j - 1][2]);
        if (len > 0) segs.push({ li: li, pts: pts, len: len, rapid: mode === 0, txt: said.concat(txt).join(' '), a: 0, on: on }); else segs.push({ li: li, pts: pts, len: 0.001, rapid: true, txt: said.join(' ') || 'No movement.', a: 0 });
        p = q; had = true;
      }
      if (!had) segs.push({ li: li, pts: [p.slice(), p.slice()], len: 0.001, rapid: true, txt: said.join(' ') || (ln.trim() ? 'Nothing to do on this line.' : 'Blank line or comment.'), a: 0 });
    });
    total = 0; segs.forEach(function (s) { s.a = total; total += s.len; }); pos = 0;
    list.innerHTML = lines.map(function (l, i) { return '<div data-i="' + i + '">' + String(i + 1).padStart(2, ' ') + '  ' + l.replace(/</g, '&lt;') + '</div>'; }).join('');
  }
  function cur() { for (var i = 0; i < segs.length; i++) if (pos <= segs[i].a + segs[i].len + 1e-9) return i; return Math.max(0, segs.length - 1); }
  function at(sg, d) { var pts = sg.pts, acc = 0; for (var j = 1; j < pts.length; j++) { var l = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1], pts[j][2] - pts[j - 1][2]); if (acc + l >= d || j === pts.length - 1) { var f = l ? clamp((d - acc) / l, 0, 1) : 1; return [lerp(pts[j - 1][0], pts[j][0], f), lerp(pts[j - 1][1], pts[j][1], f), lerp(pts[j - 1][2], pts[j][2], f), j]; } acc += l; } return pts[0].concat(1); }

  Object.keys(SAMPLES).forEach(function (k, i) { button(top, k, function () { ta.value = SAMPLES[k]; parse(ta.value); playing = false; pb.textContent = 'Play'; lp.kick(); }, true); });
  var pb = button(bs, 'Play', function () { if (pos >= total) pos = 0; playing = !playing; pb.textContent = playing ? 'Pause' : 'Play'; });
  button(bs, 'Step one line', function () { playing = false; pb.textContent = 'Play'; var i = cur(), e = segs[i].a + segs[i].len; if (pos < e - 1e-6) pos = e; else if (i + 1 < segs.length) pos = segs[i + 1].a + segs[i + 1].len; lp.kick(); }, true);
  button(bs, 'Reset', function () { pos = 0; playing = false; pb.textContent = 'Play'; lp.kick(); }, true);
  sliders(pan, [{ k: 'v', label: 'Playback speed', min: 1, max: 10, val: 3, unit: '×' }], function (s) { speed.v = s.v; });
  button(det.querySelector('.btns'), 'Run my edits', function () { parse(ta.value); playing = false; pb.textContent = 'Play'; lp.kick(); });
  ta.value = SAMPLES['Square, two passes']; parse(ta.value);

  var k = 2.5, ox = 50, oy = 410; function X(x) { return ox + x * k; } function Y(y) { return oy - y * k; }
  function draw2d(ci, tp) {
    var C = cols();
    ctx.clearRect(0, 0, c.w, c.h);
    ctx.fillStyle = C.mdf; ctx.fillRect(X(0), Y(150), 200 * k, 150 * k); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; ctx.strokeRect(X(0), Y(150), 200 * k, 150 * k);
    ctx.strokeStyle = C.line; for (var gx = 50; gx < 200; gx += 50) { ctx.beginPath(); ctx.moveTo(X(gx), Y(0)); ctx.lineTo(X(gx), Y(150)); ctx.stroke(); } for (var gy = 50; gy < 150; gy += 50) { ctx.beginPath(); ctx.moveTo(X(0), Y(gy)); ctx.lineTo(X(200), Y(gy)); ctx.stroke(); }
    arrow(ctx, X(0), Y(0), X(0) + 46, Y(0), C.x, 2.5); arrow(ctx, X(0), Y(0), X(0), Y(0) - 46, C.y, 2.5); label(ctx, 'X', X(0) + 52, Y(0) + 4, C.x, 'left', 13); label(ctx, 'Y', X(0) - 4, Y(0) - 52, C.y, 'center', 13);
    // draw executed path
    for (var i = 0; i <= ci && i < segs.length; i++) {
      var s = segs[i], pts = s.pts, lim = i < ci ? pts.length - 1 : tp[3];
      for (var j = 1; j <= lim; j++) {
        var a = pts[j - 1], b = (i === ci && j === lim) ? tp : pts[j], zmin = Math.min(a[2], b[2]);
        if (zmin < 0) { ctx.strokeStyle = 'rgba(40,24,8,' + clamp(0.25 + (-zmin) / 12, 0.25, 0.85) + ')'; ctx.lineWidth = 6 * k; ctx.setLineDash([]); }
        else { ctx.strokeStyle = s.rapid ? C.ink2 : C.accent; ctx.lineWidth = 1.2; ctx.setLineDash(s.rapid ? [5, 4] : []); }
        ctx.beginPath(); ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(b[0]), Y(b[1])); ctx.stroke();
        if (a[0] === b[0] && a[1] === b[1] && zmin < 0) { ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(X(a[0]), Y(a[1]), 3 * k, 0, 7); ctx.fill(); }
      }
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = C.x; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(tp[0]), Y(tp[1]), 3 * k, 0, 7); ctx.stroke(); ctx.fillStyle = C.x; ctx.beginPath(); ctx.arc(X(tp[0]), Y(tp[1]), 2.5, 0, 7); ctx.fill();
    // Z gauge
    var zx = 572, zt = 60, zb = 330, Zy = function (z) { return lerp(zt, zb, (8 - z) / 20); };
    ctx.fillStyle = C.mdf; ctx.fillRect(zx - 16, Zy(0), 32, Zy(-12) - Zy(0)); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; ctx.strokeRect(zx - 16, zt, 32, zb - zt);
    label(ctx, 'Z', zx, zt - 12, C.z, 'center', 13); label(ctx, '0', zx - 20, Zy(0) + 4, C.ink2, 'right', 11); label(ctx, '+5', zx - 20, Zy(5) + 4, C.ink2, 'right', 11); label(ctx, '−8', zx - 20, Zy(-8) + 4, C.ink2, 'right', 11);
    ctx.fillStyle = C.z; ctx.fillRect(zx - 4, Zy(tp[2]) - 40, 8, 40); ctx.beginPath(); ctx.moveTo(zx - 4, Zy(tp[2])); ctx.lineTo(zx + 4, Zy(tp[2])); ctx.lineTo(zx, Zy(tp[2]) + 5); ctx.fill();
    label(ctx, 'X' + fx(tp[0], 1) + '  Y' + fx(tp[1], 1) + '  Z' + fx(tp[2], 1), X(0), 22, C.ink, 'left', 14);
    label(ctx, 'arrows start at work zero   dashed: rapid moves in the air   dark band: material removed', X(0) - 20, 434, C.ink2, 'left', 12);
  }
  var lastLi = -1, live = null;
  var lp = loop(function (t, dt) {
    if (playing) { pos += dt * 60 * speed.v; if (pos >= total) { pos = total; playing = false; pb.textContent = 'Play'; } }
    var ci = cur(), sg = segs[ci], tp = sg ? at(sg, pos - sg.a) : [0, 0, 5, 1];
    if (view === '2d') draw2d(ci, tp);
    live = { segs: segs, pos: pos, at: tp, on: playing && sg && sg.on };
    if (sg && sg.li !== lastLi) { lastLi = sg.li; $$('div', list).forEach(function (d, i) { d.classList.toggle('cur', i === sg.li); if (i === sg.li) list.scrollTop = Math.max(0, d.offsetTop - list.offsetTop - 80); }); }
    exp.innerHTML = (err ? '<p class="no" style="margin:0 0 6px">' + err + '</p>' : '') + '<span class="cap">Line ' + (sg ? sg.li + 1 : 1) + ' in plain words</span><p style="margin:2px 0 0">' + (sg ? sg.txt : '') + '</p>';
  });
  if (!carve3d(st3, function () { return live; })) { view = '2d'; st2.hidden = false; }
});

/* ---------- feeds and speeds ---------- */
W('feeds', function (host) {
  var M = { mdf: ['MDF', 0.10, 0.20, 1], ply: ['Plywood', 0.08, 0.16, 1], soft: ['Softwood (pine, rubberwood)', 0.10, 0.18, 1], hard: ['Hardwood (teak, mahogany)', 0.06, 0.12, 0.5], acr: ['Acrylic', 0.06, 0.12, 0.5], acp: ['ACP sheet', 0.05, 0.10, 0.5], pvc: ['PVC foam board', 0.13, 0.20, 0.8], hdpe: ['HDPE', 0.10, 0.20, 1], alu: ['Aluminium', 0.02, 0.05, 0.12] };
  var body = frame(host, 'Feeds and speeds calculator', 'Chip load = feed ÷ (rpm × flutes). Keep it in the green band');
  var row = el('<div class="w-row"><div class="w-panel"></div><div class="w-stage"></div></div>'); body.appendChild(row);
  var pan = row.firstChild, st = row.lastChild, mat = 'ply', fl = 2;
  var sel = el('<select id="fs-mat" aria-label="Material"></select>'); Object.keys(M).forEach(function (k) { sel.appendChild(el('<option value="' + k + '"' + (k === 'ply' ? ' selected' : '') + '>' + M[k][0] + '</option>')); });
  var l1 = el('<div class="ctl"><label for="fs-mat">Material</label><span></span></div>'); l1.appendChild(sel); sel.style.gridColumn = '1 / -1'; pan.appendChild(l1); sel.addEventListener('change', function () { mat = sel.value; calc(); });
  var fd = el('<div><span class="cap">Flutes (cutting edges)</span><br></div>'); seg(fd, [[1, '1'], [2, '2'], [3, '3']], 2, function (v) { fl = v; calc(); }, 'Flutes'); pan.appendChild(fd);
  var s = sliders(pan, [{ k: 'd', label: 'Bit diameter', min: 2, max: 12, step: 0.5, val: 6, unit: 'mm', dp: 1 }, { k: 'rpm', label: 'Spindle speed', min: 8000, max: 24000, step: 500, val: 14000, unit: 'rpm' }, { k: 'f', label: 'Feed rate', min: 200, max: 6000, step: 50, val: 2800, unit: 'mm/min' }], function () { calc(); });
  button(pan, 'Set a good feed for me', function () { var r = range(); s._set('f', clamp(Math.round((r[0] + r[1]) / 2 * s.rpm * fl / 50) * 50, 200, 6000)); calc(); }, true);
  var c = canvas(st, 560, 160), ctx = c.ctx, read = el('<div class="read" style="margin-top:10px" aria-live="polite"></div>'); st.appendChild(read);
  function range() { var m = M[mat], kk = s.d / 6; return [m[1] * kk, m[2] * kk]; }
  function calc() {
    var r = range(), cl = s.f / (s.rpm * fl), C = cols(), lo = r[0], hi = r[1], max = hi * 2.2, X = function (v) { return 30 + clamp(v / max, 0, 1) * 500; };
    ctx.clearRect(0, 0, c.w, c.h);
    ctx.fillStyle = C.warn; ctx.fillRect(X(0), 50, X(lo) - X(0), 26); ctx.fillStyle = C.good; ctx.fillRect(X(lo), 50, X(hi) - X(lo), 26); ctx.fillStyle = C.bad; ctx.fillRect(X(hi), 50, X(max) - X(hi), 26);
    label(ctx, 'too thin: rubbing, heat, burning', X(0), 110, C.ink2, 'left', 12); label(ctx, 'good', (X(lo) + X(hi)) / 2, 68, '#fff', 'center', 12); label(ctx, 'too thick: rough, bit bends or snaps', X(max), 110, C.ink2, 'right', 12);
    label(ctx, fx(lo, 3), X(lo), 91, C.ink2, 'center', 11); label(ctx, fx(hi, 3) + ' mm', X(hi), 91, C.ink2, 'center', 11);
    ctx.fillStyle = C.ink; ctx.beginPath(); var mx = X(cl); ctx.moveTo(mx, 48); ctx.lineTo(mx - 8, 30); ctx.lineTo(mx + 8, 30); ctx.closePath(); ctx.fill(); ctx.fillRect(mx - 1.5, 48, 3, 30);
    label(ctx, 'your chip load ' + fx(cl, 3) + ' mm', clamp(mx, 90, 470), 22, C.ink, 'center', 13);
    // tooth marks
    var sp = clamp(cl * 400, 3, 60); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; for (var x = 30; x < 530; x += sp) { ctx.beginPath(); ctx.arc(x, 204, 60, -1.95, -1.2); ctx.stroke(); } label(ctx, 'bite taken by each cutting edge (enlarged)', 30, 134, C.ink2, 'left', 12);
    var v = cl < lo ? ['mid', 'Chips are too thin. The edge rubs instead of cutting, which makes heat and burn marks. Feed faster or lower the rpm.'] : cl > hi ? ['no', 'Chips are too thick for this bit and machine. Feed slower or raise the rpm.'] : ['ok', 'In the band. Listen to the cut and look at the chips: you want small flakes, not dust.'];
    var doc = M[mat][3] * s.d, sfm = Math.PI * s.d * s.rpm / 1000;
    read.innerHTML = '<p class="' + v[0] + '" style="margin:0 0 6px">' + v[1] + '</p><dl class="kv"><dt>Chip load</dt><dd>' + s.f + ' ÷ (' + s.rpm + ' × ' + fl + ') = ' + fx(cl, 3) + ' mm</dd><dt>Depth per pass</dt><dd>start at ' + fx(doc / 2, 1) + ' mm, up to ' + fx(doc, 1) + ' mm</dd><dt>Plunge rate</dt><dd>about ' + Math.round(s.f * (mat === 'alu' ? 0.2 : 0.35) / 10) * 10 + ' mm/min</dd><dt>Cutting edge speed</dt><dd>' + fx(sfm, 0) + ' m/min</dd></dl><p class="cap">Conservative starting ranges for a light DIY machine. A bit maker\'s chart for your exact bit overrides these.</p>';
  }
  calc(); onTheme(calc);
});

