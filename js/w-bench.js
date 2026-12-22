/* Cut-away benches: the two ends of a ball screw, a collet, a trim router beside a spindle, and the 3D view of the G-code simulator.
   Built on CNC.Mini (model3d.js) and the shared kit (kit3d.js). */

/* A turned part, drawn from its half cross-section [[along, radius], ...] and swept round an axis ('x' or 'z').
   from and to are degrees; anything less than a full turn is closed with cut faces, so the part looks sliced open. */
function turned(A, axis, prof, col, from, to, edgeCol) {
  var T = A.T, S = A.S, a0 = (from || 0) * Math.PI / 180, a1 = (to == null ? 360 : to) * Math.PI / 180, n = Math.max(4, Math.round((a1 - a0) / 0.13)), P = [], i, j;
  function pt(p, a) { var c = p[1] * Math.cos(a), s = p[1] * Math.sin(a); return axis === 'x' ? [p[0] * S, s * S, -c * S] : [c * S, p[0] * S, -s * S]; }
  function tri(a, b, c) { P.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); }
  for (i = 0; i < n; i++) for (j = 0; j < prof.length; j++) {
    var p = prof[j], q = prof[(j + 1) % prof.length], u = lerp(a0, a1, i / n), v = lerp(a0, a1, (i + 1) / n); tri(pt(p, u), pt(q, u), pt(q, v)); tri(pt(p, u), pt(q, v), pt(p, v));
  }
  if (a1 - a0 < 6.28) {
    var f = T.ShapeUtils.triangulateShape(prof.map(function (p) { return new T.Vector2(p[0], p[1]); }), []);
    [a0, a1].forEach(function (a) { f.forEach(function (t) { tri(pt(prof[t[0]], a), pt(prof[t[1]], a), pt(prof[t[2]], a)); }); });
  }
  var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
  var m = A.plain(g, col, { side: T.DoubleSide });
  var e = new T.EdgesGeometry(g, 32), em = new T.LineBasicMaterial({ color: edgeCol || 0x1b2530, transparent: true, opacity: 0.45 }); A.keep(e); A.keep(em); m.add(new T.LineSegments(e, em));
  return m;
}

/* ---------- the two ends of a ball screw, taken apart ---------- */
W('ends3d', function (host) {
  var U = stage3d(host, 'How the screw ends are held', 'A shortened Y ball screw. Pull it apart, cut it open, warm it up'), pan = U.pan, S = 0.001;
  var s = sliders(pan, [{ k: 'e', label: 'Take it apart', min: 0, max: 100, val: 0, unit: '%' }, { k: 'dt', label: 'Machine warms up by', min: 0, max: 30, val: 0, unit: '°C' }], function () { show(); }), open = true, now = 0, parts = [], solid = [], cut = [], fl, scr, bar, tt = 0, LB = 330, XB = -40; // LB, XB: length and middle of the frame bar
  seg(pan, [[1, 'Cut open'], [0, 'Whole']], 1, function (v) { open = !!+v; vis(); }, 'Blocks and bearings');
  var read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  function show() {
    var g = 1.4 * s.dt * 11.5e-3;
    read.innerHTML = '<dl class="kv"><dt>Frame grows more than the screw by</dt><dd style="white-space:nowrap">' + fx(g, 2) + ' mm</dd></dl><p style="margin:8px 0 0">' + (s.dt < 1 ? '<b style="font-family:inherit;font-weight:600">Fixed end, on the left.</b> The screw has a step. A 5 mm collar sits against it, then the two bearings, then the lock nut. Tightening the nut squeezes collar, bearings and step into one solid stack. The printed lid holds the outer rings in the block. Now the screw can spin but cannot move lengthwise at all.' : '<b style="font-family:inherit;font-weight:600">Floating end, on the right.</b> The aluminium frame grows more than the steel screw. The screw end just slides a little inside its bearing. If this end were clamped too, that growth would pull on the screw and overload the bearings.') +
      '</p><p class="cap">Red lines: the way the balls carry the load. In a back-to-back pair one bearing takes the push and the other takes the pull. The growth is worked out for a 1400 mm screw and drawn 20 times larger than life. The inside of the printed block is simplified.</p>';
  }
  function vis() { solid.forEach(function (m) { m.visible = !open; }); cut.forEach(function (m) { m.visible = open; }); }
  mini3d(U.st, function (A) {
    var C = A.COL, K = A.K, T = A.T;
    // both versions of a turned part: whole, and with the front-top quarter removed (y in front, z up)
    function both(prof, col) { solid.push(turned(A, 'x', prof, col, 0, 360)); cut.push(turned(A, 'x', prof, col, 180, 450)); }
    function block(x0, x1, r, col) { // printed block, 60 wide and 47 tall, bored to radius r
      var o = [[-30, -21], [30, -21], [30, 17], [21, 26], [-21, 26], [-30, 17]], h = K.group(), L = [[0, 26], [21, 26], [30, 17], [30, -21], [-30, -21], [-30, 0]], a, i;
      K.prism(h, 'x', o, x0, x1, col, [[0, 0, r]]); solid.push(A.adopt(K.done(h)));
      for (i = 0; i <= 30; i++) { a = Math.PI + i / 30 * Math.PI * 1.5; L.push([r * Math.cos(a), r * Math.sin(a)]); }
      h = K.group(); K.prism(h, 'x', L, x0, x1, col); cut.push(A.adopt(K.done(h)));
    }
    function part(off, fn) { var g = A.group(); A.into(g); fn(g); A.into(null); parts.push({ g: g, off: off }); return g; }
    function race(g, x, rr, br, n) { for (var i = 0; i < n; i++) { var a = i / n * 6.2832, b = A.sphere(x, rr * Math.cos(a), rr * Math.sin(a), br, C.ball); (a > 1.6 && a < 3.1 ? solid : []).push(b); } }
    bar = A.put(K.ext(60, 20, LB), [XB, 0, -31]);
    // screw: thread from -78 to 42, 12 mm journal to the left, 10 mm journal to the right
    scr = part([34, 0], function () {
      A.put(K.screw(120, { ends: [0.01, 0.01] }), [-18, 0, 0]); turned(A, 'x', [[-140, 0], [-140, 5], [-118, 5], [-118, 6], [-78, 6], [-78, 0]], C.steel); turned(A, 'x', [[42, 0], [42, 5], [70, 5], [70, 0]], C.steel);
      
    });
    // fixed end, from the thread outward: collar, block, bearing, bearing, lid, lock nut, coupler
    part([22, 0], function () { both([[-83, 6.1], [-78, 6.1], [-78, 9], [-83, 9]], C.brass); });
    part([0, 0], function () { block(-83, -74, 10.5, C.part); block(-99, -83, 14.1, C.part); });
    [[-91, 1, -26], [-99, -1, -42]].forEach(function (q) { // 7001 bearing: 12 x 28 x 8, shoulders on opposite sides so the pair is back to back
      part([q[2], 0], function (g) {
        var x = q[0], d = q[1], X = function (v) { return d > 0 ? x + v : x + 8 - v; };
        both([[X(0.2), 14], [X(7.8), 14], [X(7.8), 12.4], [X(5.6), 12], [X(4), 12.3], [X(2.4), 11.8], [X(1.6), 11], [X(0.2), 11]], C.steel);
        both([[X(0.2), 6.1], [X(7.8), 6.1], [X(7.8), 9], [X(6.4), 9], [X(5.6), 8.2], [X(4), 7.7], [X(2.4), 8], [X(0.2), 7.6]], C.alu);
        race(g, x + 4, 10, 2.3, 11);
        [[Math.cos(2.36), Math.sin(2.36)]].forEach(function (u) { var l = new T.BufferGeometry().setFromPoints([new T.Vector3(X(-0.6) * S, 15.5 * S * u[1], -15.5 * S * u[0]), new T.Vector3(X(8.6) * S, 5 * S * u[1], -5 * S * u[0])]), m = new T.LineBasicMaterial({ color: 0xd9363e, depthTest: false, transparent: true }), ln = new T.Line(l, m); ln.renderOrder = 9; g.add(ln); A.keep(l); A.keep(m); cut.push(ln); });
      });
    });
    part([-58, 0], function () { both([[-104, 12.6], [-99.2, 12.6], [-99.2, 22], [-104, 22]], C.part2); [[45, 1], [225, 1], [315, 1]].forEach(function (a) { A.cyl('x', -105, 18.4 * Math.cos(a[0] * Math.PI / 180), 18.4 * Math.sin(a[0] * Math.PI / 180), 2.7, 2, C.bolt); }); });
    part([-72, 0], function () { both([[-109, 6.1], [-99.4, 6.1], [-99.4, 9], [-101, 12], [-109, 12]], C.steel); A.box(-105, 0, -12.2, 5, 4, 1.4, C.bolt); });
    part([-86, 0], function () { A.put(K.coupler(), [-131, 0, 0]); });
    // floating end: a single 6000 bearing, 10 x 26 x 8
    fl = part([64, 0], function (g) { block(46, 66, 13.1, C.part); both([[52, 11.4], [60, 11.4], [60, 13], [52, 13]], C.steel); both([[52, 5.1], [60, 5.1], [60, 6.8], [52, 6.8]], C.alu); race(g, 56, 9.1, 2.2, 8); });
    A.tag('To the motor', [-140, 0, 10], [-172, 0, 52], parts[7].g); A.tag('FM12 lock nut', [-106, -9, -6], [-120, -70, -46], parts[6].g); A.tag('Lid', [-102, 14, 15], [-118, 30, 70], parts[5].g);
    A.tag('7001 bearing pair', [-91, -8, 8], [-70, -60, 74], parts[3].g); A.tag('5 mm collar', [-80, -6, 5], [-30, -70, 40], parts[1].g); A.tag('Bearing block', [-80, -30, -10], [-60, -70, -44], parts[2].g);
    A.tag('6000 bearing', [56, -8, 8], [50, -50, 62], fl); A.tag('Slides here', [70, 0, 0], [92, -40, 34], scr); A.tag('Ball screw', [-10, 0, 8], [0, -30, 44], scr); A.tag('Frame', [40, -30, -31], [70, -60, -58]);
    parts.forEach(function (p) { p.g.position.x = p.off[0] * 0.55 * S; }); // the camera frames the parts half pulled apart, so both ends of the slider fit
  }, { yaw: -0.4, pitch: 0.34, spin: false, pad: 0.76, aspect: '16 / 11', tick: function (dt) {
    now = lerp(now, s.e / 100, RM ? 1 : Math.min(1, dt * 7)); tt += RM ? 0 : dt;
    parts.forEach(function (p) { p.g.position.x = p.off[0] * now * S; });
    var gr = 1.4 * s.dt * 11.5e-3 * 20; fl.position.x += gr * S; bar.scale.x = 1 + gr / LB; bar.position.x = (XB + gr / 2) * S;
    var a = now < 0.02 ? tt * 1.4 : 0; [0, 1, 7].forEach(function (i) { parts[i].g.rotation.x = -a; }); // only what turns with the screw
  } });
  vis(); show();
});

/* ---------- how a collet grips ---------- */
W('collet3d', function (host) {
  var U = stage3d(host, 'How a collet grips the bit', 'The nose of a spindle, cut open. Tighten the nut and watch the collet close'), pan = U.pan, S = 0.001, mode = 'ok', now = 0, last = '', nutG, colG, bitG, dust, jaws = [], turn = 0;
  var s = sliders(pan, [{ k: 't', label: 'Tighten the nut', min: 0, max: 100, val: 0, unit: '%' }], function () { show(); });
  seg(pan, [['ok', 'Right shank'], ['thin', 'Too thin'], ['dust', 'Dust inside']], 'ok', function (v) { mode = v; show(); }, 'What is in the collet');
  button(pan, 'Tighten and loosen', function () { s._set('t', s.t > 50 ? 0 : 100); show(); }, true);
  var read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  function show() {
    var t = s.t / 100, h;
    if (t < 0.5) h = '<span class="big">Loose</span><p style="margin:6px 0 0">The slots stand open, so the collet is a little wider than the shank and the bit slides in freely. Always snap the collet into the nut first. The groove round the collet clicks over the lip inside the nut, and that lip is what pulls the collet out again later.</p>';
    else if (mode === 'ok') h = t < 0.95 ? '<span class="big">Closing</span><p style="margin:6px 0 0">The nut pushes the collet up into the tapered hole. The taper squeezes it from all sides and the slots close.</p>' : '<span class="big ok">Gripped</span><p style="margin:6px 0 0">The collet touches the shank along its whole length, so the bit is held firmly and exactly on centre.</p>';
    else if (mode === 'thin') h = t < 0.95 ? '<span class="big">Closing</span><p style="margin:6px 0 0">The nut feels normal.</p>' : '<span class="big no">Held by the tip only</span><p style="margin:6px 0 0">This is what happens with a 6 mm shank in a 6.35 mm (1/4 inch) collet. It is a third of a millimetre too thin. The collet has closed as far as it can, and touches the shank only near one end. The bit leans, wobbles as it spins, and can creep down in the middle of a cut. The nut still feels tight.</p>';
    else h = t < 0.95 ? '<span class="big">Closing</span><p style="margin:6px 0 0">One chip is trapped between collet and taper.</p>' : '<span class="big no">Off centre</span><p style="margin:6px 0 0">The chip props one side of the collet away from the taper. The bit now spins off centre, cuts a slot wider than itself and wears on one side. Blow out the taper, the collet and the nut at every bit change.</p>';
    h += '<p class="cap">Drawn like an ER16 collet. The gaps and the lean are drawn many times larger than life so that you can see them.</p>'; if (h !== last) { read.innerHTML = h; last = h; }
  }
  mini3d(U.st, function (A) {
    var C = A.COL, i, F = -90, E = 180; // the quarter facing the camera is cut away
    // spindle nose with its 8 degree taper; z = 0 is the bottom of a fully seated collet
    turned(A, 'z', [[6, 13.5], [20, 13.5], [20, 16], [46, 16], [46, 4.4], [31, 4.4], [31, 5.75], [28, 5.75], [7, 8.75], [6, 8.75]], C.spin, F, E);
    for (i = 0; i < 6; i++) turned(A, 'z', [[7.4 + i * 2, 13.4], [8.4 + i * 2, 14.3], [9.4 + i * 2, 13.4]], C.thread, F, E);
    nutG = A.group(); A.into(nutG); turned(A, 'z', [[-4, 9], [-4, 15], [-2, 17.5], [15, 17.5], [15, 14.4], [3, 14.4], [3, 9.6], [2, 7.8], [-0.5, 7]], C.steel, F, E);
    for (i = 0; i < 9; i++) { var a = (-80 + i * 30) * Math.PI / 180; if (a > Math.PI) continue; A.cyl('z', 17.6 * Math.cos(a), 17.6 * Math.sin(a), 7, 1.7, 12, C.bolt); } A.into(null);
    colG = A.group();
    for (i = 0; i < 8; i++) { // eight jaws with a slot between each
      var w = 45, f = i * w + 3 - 90, m; if (f > 180) continue; var j = A.group(colG); A.into(j);
      m = turned(A, 'z', [[0, 3.05], [0, 6.4], [2.2, 7.9], [3.6, 8.3], [3.6, 7.2], [6, 7.2], [6, 8.6], [7, 8.6], [27.5, 5.72], [27.5, 3.05]], C.brass, f, Math.min(f + w - 6, 180));
      A.into(null); jaws.push({ g: j, a: (f + w / 2 - 3) * Math.PI / 180 });
    }
    bitG = A.group(); A.into(bitG); var b = A.put(A.K.bit(62, 3, C.steel), [0, 0, -36], '+x', '+z'); A.into(null);
    dust = A.box(6.4, 5.4, 16, 2.6, 1.4, 2.2, 0x7a4a1a); 
    A.tag('Spindle nose', [14, 6, 38], [34, 0, 44]); A.tag('Tapered hole', [-7.4, 0, 20], [-34, -8, 34]); A.tag('Collet', [-6, -1, 10], [-36, -10, 12], colG); A.tag('Collet nut', [17, 0, 8], [38, 0, 4], nutG); A.tag('Shank of the bit', [0, -3, -10], [-30, -10, -14], bitG);
  }, { yaw: -0.72, pitch: 0.2, spin: false, pad: 0.86, aspect: '16 / 13', tick: function (dt) {
    now = lerp(now, s.t / 100, RM ? 1 : Math.min(1, dt * 5)); var up = clamp(now / 0.9, 0, 1), sq = clamp((now - 0.45) / 0.5, 0, 1), bad = mode !== 'ok' && sq > 0.7 ? (sq - 0.7) / 0.3 : 0;
    nutG.position.y = -5 * (1 - up) * S; nutG.rotation.y = -now * 2 * Math.PI; colG.position.y = -5 * (1 - up) * S;
    jaws.forEach(function (j) { var r = 0.75 * (1 - sq) - (mode === 'thin' ? 0.25 * sq : 0); j.g.position.set(r * Math.cos(j.a) * S, 0, -r * Math.sin(j.a) * S); });
    colG.rotation.z = mode === 'dust' ? 0.05 * bad : 0; colG.position.x = mode === 'dust' ? -0.5 * bad * S : 0;
    var sc = mode === 'thin' ? 0.8 : 1; bitG.scale.set(sc, 1, sc); bitG.rotation.z = (mode === 'thin' ? 0.075 : mode === 'dust' ? 0.05 : 0) * bad; bitG.position.y = 0;
    dust.visible = mode === 'dust';
  } });
  show();
});

/* ---------- trim router beside a spindle ---------- */
W('motor65', function (host) {
  var U = stage3d(host, 'Two motors, one 65 mm clamp', 'A trim router and a 1.5 kW spindle, to the same scale, in the clamp of your Z axis'), pan = U.pan, S = 0.001, k = 'router', G = {}, bits = {}, on = !RM, last = '';
  var D = { router: { n: 'Trim router', lo: 10000, hi: 30000, bars: [2, 2, 2, 5], t: 'Two carbon brushes rub on the spinning part to feed it current. That makes it light and cheap, and also loud and short-lived. You set the speed with the dial on its body, and the controller cannot change it.' },
    spin: { n: 'VFD spindle', lo: 6000, hi: 24000, bars: [5, 4, 5, 2], t: 'It has no brushes. The speed follows the frequency that the VFD box feeds it, so the controller can set it from G-code. The fan sits on the shaft, so an air-cooled one cools itself less when it turns slowly.' } }, names = ['Quietness', 'Usable power', 'Hours it can run', 'Low cost'];
  seg(pan, [['router', 'Trim router'], ['spin', 'VFD spindle']], 'router', function (v) { k = v; s._set('r', clamp(s.r, D[k].lo, D[k].hi)); show(); }, 'Motor');
  var s = sliders(pan, [{ k: 'r', label: 'Speed', min: 6000, max: 30000, step: 500, val: 12000, unit: 'rpm' }], function (v) { if (v.r !== clamp(v.r, D[k].lo, D[k].hi)) s._set('r', clamp(v.r, D[k].lo, D[k].hi)); show(); }), read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  function show() {
    var d = D[k], h = '<p style="margin:0">' + d.t + '</p><dl class="kv" style="margin-top:8px"><dt>Range</dt><dd>' + d.lo + ' to ' + d.hi + ' rpm</dd><dt>' + (k === 'spin' ? 'VFD output' : 'Dial setting') + '</dt><dd>' + (k === 'spin' ? fx(s.r / 60, 0) + ' Hz' : 'about ' + fx(1 + (s.r - 10000) / 4000, 1) + ' of 6') + '</dd><dt>Time for one turn</dt><dd>' + fx(60000 / s.r, 1) + ' ms</dd></dl><dl class="kv" style="grid-template-columns:auto 1fr;align-items:center;margin-top:8px">';
    names.forEach(function (n, i) { h += '<dt>' + n + '</dt><dd><div class="bar"><i style="width:' + d.bars[i] * 20 + '%"></i></div></dd>'; });
    h += '</dl><p class="cap">' + (k === 'spin' && s.r < 8000 ? '<span class="mid">Too slow for long runs with an air-cooled spindle: its fan barely turns.</span> ' : '') + 'The bars are a rough comparison, not test results. The bits turn far slower here than in life.</p>'; if (h !== last) { read.innerHTML = h; last = h; }
  }
  mini3d(U.st, function (A) {
    var C = A.COL, K = A.K;
    [['router', -85], ['spin', 85]].forEach(function (q) {
      var g = G[q[0]] = A.group(); g.position.x = q[1] * S; A.into(g);
      A.box(0, 50, 118, 127, 20, 156, C.part); A.put(K.clamp(60), [0, 0, 138]); A.put(q[0] === 'router' ? K.router({ bit: false }) : K.spindle({ bit: false }), [0, 0, 0]);
      bits[q[0]] = A.put(K.bit(48, 3), [0, 0, 0]); A.into(null);
    });
    A.tag('Speed dial', [16, -34, 206], [70, -70, 250], G.router); A.tag('Power cord', [0, 16, 236], [-50, 10, 285], G.router); A.tag('Air holes', [-20, -14, 62], [-84, -40, 40], G.router); A.tag('Collet nut', [-7, -6, 46], [-60, -60, -4], G.router);
    A.tag('Fan at the top', [-14, -20, 296], [-60, -20, 336], G.spin); A.tag('Plug from the VFD', [10, 0, 316], [70, 0, 345], G.spin); A.tag('ER11 collet nut', [8, -6, 53], [74, -40, 20], G.spin); A.tag('65 mm clamp', [50, -40, 140], [100, -70, 120], G.spin);
  }, { yaw: -0.3, pitch: 0.2, spin: false, pad: 0.84, aspect: '16 / 13', tick: function (dt) {
    if (on) bits[k].rotation.y -= dt * s.r / 1500;
    ['router', 'spin'].forEach(function (n) { G[n].position.z = lerp(G[n].position.z, (n === k ? 40 : -40) * S, RM ? 1 : Math.min(1, dt * 6)); });
  } });
  show();
});

/* ---------- 3D view for the G-code simulator: a board that is really carved by the bit ----------
   get() returns { segs, pos, at, i, on }: the parsed moves, the distance played so far, the bit position, the current move and whether the spindle runs */
function carve3d(host, get) {
  var NX = 200, NY = 150, TH = 12, R = 3, S = 0.001, H = new Float32Array((NX + 1) * (NY + 1)), geo, side, sideIdx = [], bitG, path, seen = null, done = 0, T = window.THREE, dirty = true, spin = 0;
  function idx(x, y) { return y * (NX + 1) + x; }
  function dig(x, y, z) {
    if (z >= 0) return; var d = Math.max(z, -TH - 1), i, j, x0 = Math.max(0, Math.ceil(x - R)), x1 = Math.min(NX, Math.floor(x + R)), y0 = Math.max(0, Math.ceil(y - R)), y1 = Math.min(NY, Math.floor(y + R));
    for (j = y0; j <= y1; j++) for (i = x0; i <= x1; i++) if ((i - x) * (i - x) + (j - y) * (j - y) <= R * R + 0.3 && H[idx(i, j)] > d) { H[idx(i, j)] = d; dirty = true; }
  }
  // cut everything between two distances along the program
  function run(segs, a, b) {
    segs.forEach(function (s) {
      if (s.a + s.len < a || s.a > b) return; var acc = s.a, j, p, q, l, n, k, d;
      for (j = 1; j < s.pts.length; j++) { p = s.pts[j - 1]; q = s.pts[j]; l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); n = Math.max(1, Math.ceil(l)); for (k = 0; k <= n; k++) { d = acc + l * k / n; if (d >= a - 1 && d <= b) dig(lerp(p[0], q[0], k / n), lerp(p[1], q[1], k / n), lerp(p[2], q[2], k / n)); } acc += l; }
    });
  }
  function paint() {
    var p = geo.attributes.position, c = geo.attributes.color, i, d; for (i = 0; i < H.length; i++) { d = H[i]; p.array[i * 3 + 1] = d * S; var k = d < 0 ? 0.8 - 0.25 * Math.min(1, -d / TH) : 1; c.array[i * 3] = 0.79 * k; c.array[i * 3 + 1] = 0.66 * k; c.array[i * 3 + 2] = 0.47 * k; }
    p.needsUpdate = c.needsUpdate = true; geo.computeBoundingSphere();
    var q = side.attributes.position; sideIdx.forEach(function (v, n) { q.array[n * 6 + 1] = H[v] * S; }); q.needsUpdate = true; dirty = false;
  }
  function route(A, segs) { // the whole programmed path: cutting moves teal, rapids grey
    if (path) { path.parent.remove(path); path.geometry.dispose(); }
    var P = [], C = [], a = new T.Color(0x0f8a7e), b = new T.Color(0x7d8894); segs.forEach(function (s) { for (var j = 1; j < s.pts.length; j++) { var p = s.pts[j - 1], q = s.pts[j], c = s.rapid ? b : a; P.push(p[0] * S, p[2] * S, -p[1] * S, q[0] * S, q[2] * S, -q[1] * S); C.push(c.r, c.g, c.b, c.r, c.g, c.b); } });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
    path = new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8, depthTest: false })); path.renderOrder = 5; A.root.add(path); A.keep(g); A.keep(path.material);
  }
  var AA; return mini3d(host, function (A) {
    AA = A; var C = A.COL, i, j, I = [], P = new Float32Array(H.length * 3), SP = [], SI = [];
    A.box(NX / 2, NY / 2, -TH - 9.6, NX + 50, NY + 50, 18, C.mdf2);
    for (j = 0; j <= NY; j++) for (i = 0; i <= NX; i++) { P[idx(i, j) * 3] = i * S; P[idx(i, j) * 3 + 2] = -j * S; if (i < NX && j < NY) { var a = idx(i, j), b = idx(i + 1, j), c = idx(i, j + 1), d = idx(i + 1, j + 1); I.push(a, b, d, a, d, c); } }
    geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(P, 3)); geo.setAttribute('color', new T.BufferAttribute(new Float32Array(H.length * 3), 3)); geo.setIndex(I);
    var mt = new T.MeshPhongMaterial({ vertexColors: true, flatShading: true, shininess: 4 }); A.root.add(new T.Mesh(geo, mt)); A.keep(geo); A.keep(mt);
    // the four side faces follow the edge of the carved surface
    for (i = 0; i <= NX; i++) sideIdx.push(idx(i, 0)); for (j = 0; j <= NY; j++) sideIdx.push(idx(NX, j)); for (i = NX; i >= 0; i--) sideIdx.push(idx(i, NY)); for (j = NY; j >= 0; j--) sideIdx.push(idx(0, j));
    sideIdx.forEach(function (v, n) { SP.push(P[v * 3], 0, P[v * 3 + 2], P[v * 3], -TH * S, P[v * 3 + 2]); if (n) SI.push(n * 2 - 2, n * 2 - 1, n * 2 + 1, n * 2 - 2, n * 2 + 1, n * 2); });
    side = new T.BufferGeometry(); side.setAttribute('position', new T.Float32BufferAttribute(SP, 3)); side.setIndex(SI); var sm = new T.MeshPhongMaterial({ color: 0xb08d57, flatShading: true, side: T.DoubleSide, shininess: 4 }); A.root.add(new T.Mesh(side, sm)); A.keep(side); A.keep(sm);
    bitG = A.group(); A.into(bitG); A.put(A.K.bit(48, R), [0, 0, 0]); A.cyl('z', 0, 0, 40, 8, 5, C.steel); A.cyl('z', 0, 0, 50, 12, 16, C.bolt); A.cyl('z', 0, 0, 62, 15, 8, C.alu2); A.into(null);
    A.arrow([0, 0, 0.6], [48, 0, 0.6], 0xd43a3a); A.arrow([0, 0, 0.6], [0, 48, 0.6], 0x23a047); A.arrow([0, 0, 0.6], [0, 0, 42], 0x2a6fdb);
    A.tag('X', [48, 0, 0.6], [58, -8, 2]); A.tag('Y', [0, 48, 0.6], [-10, 56, 2]); A.tag('Z', [0, 0, 42], [-8, 0, 50]); A.tag('Work zero', [0, 0, 0], [-34, -20, -4]);
  }, { yaw: -0.36, pitch: 0.72, spin: false, pad: 0.88, aspect: '15 / 11', tick: function (dt) {
    var g = get(); if (!g) return;
    if (g.segs !== seen || g.pos < done - 1e-6) { H.fill(0); dirty = true; done = 0; if (g.segs !== seen) { seen = g.segs; route(AA, seen); } }
    if (g.pos > done) { run(g.segs, done, g.pos); done = g.pos; }
    if (dirty) paint();
    bitG.position.set(g.at[0] * S, g.at[2] * S, -g.at[1] * S); if (g.on) spin -= dt * 14; bitG.rotation.y = spin;
  } });
}
