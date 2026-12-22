/* 3D versions of the simulations that show a physical mechanism. Built on CNC.Mini (model3d.js). */
/* ---------- ball screw ---------- */
W('screw3d', function (host) {
  var U = stage3d(host, 'Ball screw bench', 'Turn the motor and watch the nut travel. SFU1605: 16 mm diameter, 5 mm per turn');
  var auto = !RM, turns = 0, dir = 1, screwG, coupG, nutG, carG, link, nutMats = [], balls = [], open = false, held = true, X0 = -70, spinA = 0, travel = 0, last = '';
  var s = sliders(U.pan, [{ k: 't', label: 'Motor turns', min: 0, max: 40, step: 0.05, val: 0, unit: 'turns', dp: 2 }], function (v) { turns = v.t; auto = false; bt.textContent = 'Run'; });
  seg(U.pan, [[1, 'Nut bolted to the carriage'], [0, 'Nut left free']], 1, function (v) { held = !!+v; }, 'Nut');
  var bs = el('<div class="btns"></div>'); U.pan.appendChild(bs);
  var bt = button(bs, auto ? 'Pause' : 'Run', function () { auto = !auto; bt.textContent = auto ? 'Pause' : 'Run'; }, true);
  var ob = button(bs, 'See inside the nut', function () { open = !open; ob.textContent = open ? 'Solid nut' : 'See inside the nut'; glass(); }, true);
  var read = el('<div class="read"></div>'); U.pan.appendChild(read);
  function show() {
    var h = '<dl class="kv"><dt>Motor turns</dt><dd>' + fx(turns, 2) + '</dd><dt>Carriage travel</dt><dd class="' + (held ? '' : 'no') + '">' + fx(travel, 2) + ' mm</dd><dt>Full steps sent</dt><dd>' + Math.round(turns * 200) + '</dd><dt>Travel per step</dt><dd>5 ÷ 200 = 0.025 mm</dd></dl>' +
      (held ? '<p style="margin:6px 0 0"><b style="font-family:inherit">Why the nut cannot spin.</b> The nut is bolted to the carriage through a dark printed housing, and the carriage sits on four blocks on two rails. Rails only allow sliding, never turning. So when the screw turns inside the nut, the only thing the nut can do is move along the thread.</p>' :
        '<p style="margin:6px 0 0"><b style="font-family:inherit">Free nut.</b> With the housing taken away, friction makes the nut turn together with the screw. Nothing pushes it along, so the carriage stays where it is. This is exactly why the nut must be held.</p>') +
      '<p class="cap">The carriage plate is drawn like glass so you can see the nut and its housing under it. The white mark on the nut shows whether it is turning. Ball size is exaggerated in the see-through view.</p>';
    if (h !== last) { read.innerHTML = h; last = h; }
  }
  function glass() { nutMats.forEach(function (m) { m.transparent = open; m.opacity = open ? 0.22 : 1; m.depthWrite = !open; m.needsUpdate = true; }); balls.forEach(function (b) { b.visible = open; }); }
  mini3d(U.st, function (A) {
    var C = A.COL, K = A.K, i;
    A.box(0, 0, -46, 520, 170, 8, C.part);
    // two rails on 2040 extrusions carry the carriage
    [-60, 60].forEach(function (y) { A.put(K.ext(20, 40, 400), [30, y, -22]); A.put(K.rail(400), [30, y, -2]); });
    A.put(K.bk(), [-122, 0, 0], '+x', '+z'); A.put(K.bf(), [182, 0, 0], '+x', '+z'); A.box(-122, 0, -34, 30, 60, 17, C.support); A.box(182, 0, -34, 30, 60, 17, C.support);
    A.box(-169, 0, -6, 8, 62, 72, C.part); A.put(K.motor(), [-173, 0, 0], '+x', '+z');
    coupG = A.put(K.coupler(), [-150, 0, 0]); screwG = A.put(K.screw(330), [30, 0, 0]);
    carG = A.group(); A.into(carG);
    [[-34, -60], [34, -60], [-34, 60], [34, 60]].forEach(function (p) { A.put(K.block(), [p[0], p[1], -2]); });
    var pl = A.box(0, 0, 31, 130, 160, 10, C.alu); pl.material.transparent = true; pl.material.opacity = 0.3; pl.material.depthWrite = false;
    link = A.group(carG); A.into(link); A.put(K.nutHouse(26), [0, 0, 0]); A.into(null);
    nutG = A.group(carG); A.into(nutG); var nut = A.put(K.nut(), [0, 0, 0]); nut.traverse(function (m) { if (m.isMesh) nutMats.push(m.material); });
    A.box(-21, 0, 24.4, 6, 4, 1.4, 0xffffff); A.box(4, 0, 13.6, 20, 4, 1.2, 0xffffff);
    for (i = 0; i < 40; i++) balls.push(A.sphere(0, 0, 0, 1.7, C.ball));
    A.into(null);
    for (i = 0; i <= 200; i += 25) A.box(X0 + i, -82, -41.4, 1.4, i % 100 ? 5 : 9, 1.2, 0xffffff);
    A.tag('Motor', [-210, 0, 28], [-230, 0, 80]); A.tag('Coupler', [-150, 0, 10], [-160, 40, 70]); A.tag('Fixed bearing', [-122, 0, 20], [-100, 70, 80]); A.tag('Floating bearing', [182, 0, 20], [200, 40, 70]);
    A.tag('Ball nut', [8, -10, 10], [70, -130, 80], carG); A.tag('Nut housing', [-5, -26, 18], [-60, -150, 130], carG);
    A.tag('Rail', [200, -60, 13], [230, -90, 40]); A.tag('0', [X0, -82, -41], [X0, -104, -46]); A.tag('100', [X0 + 100, -82, -41], [X0 + 100, -104, -46]); A.tag('200 mm', [X0 + 200, -82, -41], [X0 + 200, -104, -46]);
  }, { yaw: -0.42, pitch: 0.4, spin: false, pad: 0.72, aspect: '16 / 11', tick: function (dt) {
    var prev = turns; if (auto) { turns += dir * dt * 3; if (turns > 40) { turns = 40; dir = -1; } if (turns < 0) { turns = 0; dir = 1; } s._set('t', turns); }
    var d = turns - prev, th = turns * 2 * Math.PI, N = balls.length, W = 14, r = 7.6 * 0.001, i;
    if (held) { travel = clamp(travel + d * 5, 0, 200); spinA += (0 - spinA) * Math.min(1, dt * 8); } else spinA -= d * 2 * Math.PI;
    if (held && Math.abs(spinA) < 0.01) travel = lerp(travel, turns * 5, Math.min(1, dt * 6));
    var nx = X0 + travel; screwG.rotation.x = -th; coupG.rotation.x = -th; carG.position.x = nx * 0.001; nutG.rotation.x = spinA; link.visible = held;
    for (i = 0; i < N; i++) { var xi = ((((i / N) * W - turns * 2.5) % W) + W) % W - W / 2, a = 2 * Math.PI * (nx + xi + 100) / 5 - th + Math.PI - spinA; balls[i].position.set(xi * 0.001, r * Math.cos(a), r * Math.sin(a)); }
    show();
  } });
  glass(); show();
});

/* ---------- four drives ---------- */
W('drives3d', function (host) {
  var D = {
    ball: { n: 'Ball screw', r: [5, 2, 5, 2, 4], t: 'A nut full of recirculating balls rides a precision screw. Very accurate and almost free of backlash. Long screws are expensive and whip if spun too fast, which caps the speed on big machines. <b style="font-family:inherit">This is what your machine uses on all three axes.</b>' },
    rack: { n: 'Rack and pinion', r: [3, 5, 3, 4, 3], t: 'A small gear on the motor rolls along a toothed bar. The motor rides on the carriage. The rack can be any length and speed does not drop with length, so nearly every ready-made 4×8 ft router uses it on X and Y. There is some tooth clearance, usually hidden by spring-loading the pinion into the rack.' },
    belt: { n: 'Timing belt', r: [2, 5, 3, 5, 3], t: 'A toothed rubber belt runs round two pulleys and is clamped to the carriage. Cheap, fast and quiet, but the belt stretches under cutting load. Fine for lasers, 3D printers and light hobby routers.' },
    lead: { n: 'Lead screw', r: [3, 2, 2, 5, 2], t: 'A plain trapezoidal thread with a sliding bronze or plastic nut. Cheap, but sliding friction wastes motor torque and the nut wears, so backlash grows over time.' }
  }, names = ['Precision', 'Speed on long axes', 'Freedom from backlash', 'Low cost', 'Low maintenance'];
  var body = frame(host, 'Four ways to move an axis', 'Pick a drive and compare'), cur = 'ball', mini = null, tt = 0;
  seg(body, [['ball', 'Ball screw'], ['rack', 'Rack and pinion'], ['belt', 'Belt'], ['lead', 'Lead screw']], 'ball', function (v) { cur = v; info(); make(); }, 'Drive type');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var st = row.firstChild, pan = row.lastChild;
  function info() { var d = D[cur], h = '<p style="margin:0">' + d.t + '</p><dl class="kv" style="grid-template-columns:auto 1fr;align-items:center;margin-top:8px">'; names.forEach(function (nm, i) { h += '<dt>' + nm + '</dt><dd><div class="bar"><i style="width:' + d.r[i] * 20 + '%"></i></div></dd>'; }); pan.innerHTML = h + '</dl>'; }
  function make() {
    if (mini) mini.destroy();
    var car, spinA = [], teeth = [], k = cur;
    mini = mini3d(st, function (A) {
      var C = A.COL, K = A.K, S = A.S, i;
      A.box(0, 0, -46, 560, 170, 8, C.part);
      // the same two rails and four blocks under every drive, so only the drive itself changes
      [-60, 60].forEach(function (y) { A.put(K.ext(20, 40, 420), [0, y, -22]); A.put(K.rail(420), [0, y, -2]); });
      car = A.group(); A.into(car); [[-34, -60], [34, -60], [-34, 60], [34, 60]].forEach(function (p) { A.put(K.block(), [p[0], p[1], -2]); }); var pl = A.box(0, 0, 31, 130, 160, 10, C.alu); pl.material.transparent = true; pl.material.opacity = 0.3; pl.material.depthWrite = false; A.into(null);
      if (k === 'ball' || k === 'lead') {
        var lead = k === 'lead', pitch = lead ? 8 : 5, g = A.put(K.screw(400, { lead: lead, pitch: pitch }), [0, 0, 0]); spinA.push({ g: g, pitch: pitch });
        A.put(K.bk(), [-190, 0, 0], '+x', '+z'); A.put(K.bf(), [190, 0, 0], '+x', '+z'); A.box(-190, 0, -34, 30, 60, 17, C.support); A.box(190, 0, -34, 30, 60, 17, C.support);
        var cp = A.put(K.coupler(), [-217, 0, 0]); spinA.push({ g: cp, pitch: pitch }); A.box(-236, 0, -6, 8, 62, 72, C.part); A.put(K.motor(), [-240, 0, 0], '+x', '+z');
        A.into(car); A.put(K.nut({ lead: lead }), [0, 0, 0]); A.put(K.nutHouse(26), [0, 0, 0]); A.into(null);
        A.tag(lead ? 'Bronze nut: slides, with friction' : 'Ball nut: balls roll inside', [10, -14, 0], [20, -110, 60], car); A.tag('Motor turns the screw', [-270, 0, 28], [-250, 0, 90]);
      } else if (k === 'rack') {
        var P = [[-210, -114], [-210, -104]], tp = 6.2832, x; for (x = -210; x < 208; x += tp) P.push([x + 1.1, -104], [x + 2.2, -99.6], [x + 4.0, -99.6], [x + 5.1, -104]); P.push([210, -104], [210, -114]);
        A.plateXY(P, 2, 12, C.steel); A.box(0, -107, -20, 420, 34, 44, C.support);
        var gg = A.group(car); A.into(gg); var G = [], n = 14, R = 14, a; for (i = 0; i < n; i++) { a = i / n * 6.2832; [[-0.14, R - 2.2], [-0.07, R + 2.2], [0.07, R + 2.2], [0.14, R - 2.2]].forEach(function (q) { G.push([q[1] * Math.sin(a + q[0]), q[1] * Math.cos(a + q[0])]); }); }
        A.plateXY(G, 2, 12, C.bracket); A.box(9, 0, 14.6, 5, 2.5, 1.2, C.bolt); A.into(null); gg.position.z = 83.4 * S; spinA.push({ gear: gg, R: R });
        A.into(car); A.box(0, -91, 31, 70, 44, 10, C.alu); A.put(K.motor(), [0, -83.4, 36], '-z', '-y'); A.into(null);
        A.tag('Rack: fixed to the frame', [150, -106, 12], [190, -140, 60]); A.tag('Pinion on the motor shaft', [-12, -92, 8], [-110, -140, 50], car); A.tag('Motor rides on the carriage', [0, -83, 112], [-60, -40, 150], car);
      } else {
        [-246, 246].forEach(function (px, n2) { var pg = A.group(); A.into(pg); A.cyl('y', 0, 0, 0, 13, 16, n2 ? C.steel : C.bracket); A.box(0, -8.5, 7, 3, 2, 10, C.bolt); A.into(null); pg.position.set(px * S, 4 * S, 0); spinA.push({ pul: pg }); });
        A.box(0, 0, 17.6, 492, 12, 1.6, C.bolt); A.box(0, 0, -9.6, 492, 12, 1.6, C.bolt);
        A.box(-246, 14, -8, 70, 8, 76, C.part); A.put(K.motor(), [-246, 18, 4], '-y', '+z'); A.box(246, 0, -22, 30, 40, 40, C.support);
        for (i = 0; i < 40; i++) teeth.push(A.box(0, 0, 0, 2, 12, 1.4, 0x596270));
        A.into(car); A.box(0, 0, 22, 34, 24, 8, C.part); A.into(null);
        A.tag('Belt clamped to the carriage', [0, -12, 22], [0, -110, 70], car); A.tag('Motor pulley', [-246, -8, 14], [-200, -110, 50]); A.tag('Idler pulley', [246, -8, 14], [210, -110, 50]);
      }
      A.tag('Carriage on rail blocks', [50, 40, 36], [110, 60, 90], car);
    }, { yaw: -0.36, pitch: 0.42, spin: false, pad: 0.7, aspect: '16 / 11', tick: function (dt) {
      tt += RM ? 0 : dt; var x = 110 * Math.sin(tt * 0.9), mm = 0.001; car.position.x = x * mm;
      spinA.forEach(function (o) { if (o.g) o.g.rotation.x = -x / o.pitch * 6.2832; if (o.gear) o.gear.rotation.y = -x / o.R; if (o.pul) o.pul.rotation.z = -x / 13; });
      teeth.forEach(function (t, i) { // marks on the belt: top run moves with the carriage, bottom run the other way
        var top = i < 20, u = ((((i % 20) * 24.6 + (top ? x : -x)) % 492) + 492) % 492 - 246; t.position.set(u * mm, (top ? 16.2 : -8.2) * mm, 0);
      });
    } });
  }
  info(); make();
});

/* ---------- bit library ---------- */
W('bits3d', function (host) {
  var B = [
    { k: 'up', n: 'Upcut spiral', use: 'General cutting, pockets, slots, aluminium and plastics.', why: 'The spiral lifts chips up and out of the cut, like a drill. The cut stays clear and cool. The price: it also pulls the top fibres upward, so the top edge of plywood or laminate can fray, and it tries to lift thin sheets off the table.' },
    { k: 'down', n: 'Downcut spiral', use: 'Clean top edges in plywood, veneer and laminate. Shallow pockets and engraving.', why: 'The spiral pushes chips down. The top surface is pressed flat while it is cut, so the top edge is clean, and the sheet is pressed onto the table. The price: chips get packed into the slot, so cut shallower and slower.' },
    { k: 'comp', n: 'Compression', use: 'Cutting plywood and laminated board to shape in one full-depth pass.', why: 'Upcut at the tip, downcut above it. Both faces are pushed toward the middle of the sheet, so both the top and the bottom edge are clean. It only works when the cut is deep enough for the downcut part to reach the top surface.' },
    { k: 'o', n: 'Single O-flute', use: 'Acrylic, PVC foam board, ACP sheet, aluminium.', why: 'One large, polished flute makes one big chip per turn. Big chips carry heat away, which is what stops plastic from melting back onto the bit.' },
    { k: 'ball', n: 'Ball nose', use: '3D carving, reliefs, rounded grooves.', why: 'The round tip can follow a curved surface in any direction and leaves soft ripples instead of steps. Closer passes mean smaller ripples and a longer job.' },
    { k: 'v', n: 'V-bit (60° or 90°)', use: 'Lettering, signs, chamfers, V-carving, fold lines in ACP.', why: 'The deeper it goes, the wider it cuts. CAM uses that to carve letters with sharp inside corners by changing depth as the line gets narrower.' },
    { k: 'surf', n: 'Surfacing bit', use: 'Flattening the spoilboard and slabs.', why: 'A wide, flat cutter that takes a very shallow cut over a large area. It makes the table surface exactly parallel to the way the machine moves.' },
    { k: 'drill', n: 'Drill bit', use: 'Straight holes only.', why: 'A drill cuts at its tip only. It must never be moved sideways in a router. For holes larger than the bit, use an end mill and let CAM spiral it down.' }
  ];
  var body = frame(host, 'Bit library', 'Pick a bit to see its shape, which way the chips go and the cut it leaves');
  var bar = el('<div class="partlist"></div>'); body.appendChild(bar);
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var st = row.firstChild, info = row.lastChild, cur = B[0], mini = null;
  B.forEach(function (b, i) { var bt = el('<button type="button" aria-pressed="' + (i === 0) + '">' + b.n + '</button>'); bt.addEventListener('click', function () { cur = b; $$('button', bar).forEach(function (x) { x.setAttribute('aria-pressed', x === bt); }); show(); }); bar.appendChild(bt); });
  function show() {
    info.innerHTML = '<div class="read"><span class="big">' + cur.n + '</span><p style="margin:4px 0"><b style="font-family:inherit;font-weight:600">Use it for.</b> ' + cur.use + '</p><p style="margin:4px 0"><b style="font-family:inherit;font-weight:600">How it works.</b> ' + cur.why + '</p><p class="cap">The bit is drawn about 6 mm across, standing in the cut it makes. The wood is sliced through the middle of the bit so you can see the flutes and the shape of the cut.</p></div>';
    if (mini) mini.destroy();
    var spinG, k = cur.k;
    mini = mini3d(st, function (A) {
      var C = A.COL, T = A.T, S = A.S, WOOD = 0xd9b98a, r = 3, top = 0, depth = (k === 'down' || k === 'comp') ? 18 : k === 'surf' ? 2 : k === 'v' ? 6 : 12, th = 18;
      // wood block, cut through at the front so the slot shape is visible: outline [y, z], pushed along x
      var half = k === 'surf' ? 14 : k === 'v' ? 6 : r, P = [[-24, -th], [24, -th], [24, 0]], X = -20;
      if (k === 'v') P.push([half, 0], [0, -depth], [-half, 0]);
      else if (k === 'ball') { P.push([half, 0], [half, -depth + r]); for (var a = 0; a <= 8; a++) P.push([r * Math.cos(a / 8 * Math.PI), -depth + r - r * Math.sin(a / 8 * Math.PI)]); P.push([-half, 0]); }
      else if (k === 'drill') P.push([half, 0], [half, -depth + 2], [0, -depth], [-half, -depth + 2], [-half, 0]);
      else if (depth >= th) { P = [[-24, -th], [-half, -th], [-half, 0], [-24, 0]]; A.sect([[half, -th], [24, -th], [24, 0], [half, 0]], 0, 40, WOOD); }
      else P.push([half, 0], [half, -depth], [-half, -depth], [-half, 0]);
      P.push([-24, 0]);
      if (k === 'drill') { A.sect(P, X + r / 2, r, WOOD); A.box(r / 2, 0, -th / 2, 40 - r, 48, th, WOOD); } else A.sect(P, 0, 40, WOOD);
      A.box(0, 0, -th - 3, 52, 60, 6, 0xb08d57);
      // the bit stands in the slot; it is built along x and then turned upright
      var up = A.group(); up.rotation.z = Math.PI / 2; up.position.x = X * S; spinG = A.group(up); A.into(spinG);
      var fl = k === 'surf' ? 6 : k === 'v' ? 6 : 26, z0 = -depth; // tip at z0, x in this group = height above the tip
      function hx(from, to, pitch, n, tube) { for (var j = 0; j < n; j++) { var h = A.helix(r - 0.5, to - from, pitch, tube || 0.9, 0x39424d, j * 6.2832 / n); h.position.x = (z0 + (from + to) / 2) * S; } }
      if (k === 'v') { var cone = A.plain(new T.CylinderGeometry(6 * S, 0.01 * S, 6 * S, 4), C.steel); cone.rotation.z = -Math.PI / 2; cone.position.x = (z0 + 3) * S; A.cyl('x', z0 + 22, 0, 0, 3, 32, C.alu); }
      else if (k === 'surf') { A.cyl('x', z0 + 4, 0, 0, 14, 8, C.steel); [0, 2.094, 4.189].forEach(function (a) { A.box(z0 + 1.5, 11 * Math.cos(a), 11 * Math.sin(a), 3, 5, 5, C.bracket); }); A.cyl('x', z0 + 24, 0, 0, 4, 32, C.alu); }
      else {
        A.cyl('x', z0 + fl / 2 + (k === 'ball' ? r / 2 : k === 'drill' ? 1 : 0), 0, 0, r - 0.9, fl - (k === 'ball' ? r : k === 'drill' ? 2 : 0), C.steel);
        if (k === 'ball') A.sphere(z0 + r, 0, 0, r - 0.4, C.steel);
        if (k === 'drill') { var tip = A.plain(new T.CylinderGeometry((r - 0.9) * S, 0.01 * S, 2 * S, 16), C.steel); tip.rotation.z = -Math.PI / 2; tip.position.x = (z0 + 1) * S; }
        if (k === 'up' || k === 'ball' || k === 'drill') hx(k === 'ball' ? r : 1, fl, 14, 2); else if (k === 'down') hx(1, fl, -14, 2); else if (k === 'o') hx(1, fl, 22, 1, 1.3);
        else { hx(1, 9, 14, 2); hx(9, fl, -14, 2); }
        A.cyl('x', z0 + fl + 14, 0, 0, r, 28, C.alu);
      }
      A.into(null);
      var upCol = 0xe8590c, ay = -(half + 7), ax = X - 1;
      if (k === 'up' || k === 'o' || k === 'ball' || k === 'drill') { A.arrow([ax, ay, -depth + 1], [ax, ay, 12], upCol); A.tag('Chips go up', [ax, ay, 6], [ax, -40, 16]); }
      if (k === 'down') { A.arrow([ax, ay, 12], [ax, ay, -th + 1], upCol); A.tag('Chips go down', [ax, ay, 6], [ax, -40, 16]); }
      if (k === 'comp') { A.arrow([ax, ay, -th + 1], [ax, ay, -10], upCol); A.arrow([ax, ay, 10], [ax, ay, -8], upCol); A.tag('Chips meet in the middle', [ax, ay, -9], [ax, -44, 12]); }
      if (k === 'up') { A.tag('Top edge can fray', [X, half, 0], [X, 30, 16]); A.tag('Clean slot bottom', [X, 0, -depth], [X, -30, -14]); }
      if (k === 'down') { A.tag('Clean top edge', [X, half, 0], [X, 30, 16]); A.tag('Bottom edge can fray', [X, half, -th], [X, 32, -14]); }
      if (k === 'comp') { A.tag('Clean top edge', [X, half, 0], [X, 30, 16]); A.tag('Clean bottom edge', [X, half, -th], [X, 32, -14]); }
      if (k === 'v') A.tag('Deeper = wider', [X, 3, -3], [X, 30, 14]);
      if (k === 'ball') A.tag('Round-bottomed groove', [X, 0, -depth], [X, -30, -14]);
      if (k === 'surf') A.tag('Wide, very shallow cut', [X, 13, -2], [X, 34, 14]);
      if (k === 'drill') A.tag('Pointed hole, straight down only', [X, 0, -depth], [X, -30, -14]);
      if (k === 'o') A.tag('One big flute', [X - 3, 0, 4], [X, 28, 22]);
      A.tag('Shank (held in the collet)', [X, 0, z0 + fl + 22], [X, 16, z0 + fl + 32]);
    }, { yaw: -1.2, pitch: 0.2, spin: false, pad: 1.02, aspect: '16 / 13', tick: function (dt) { if (!RM) spinG.rotation.x -= dt * 2.4; } });
  }
  show();
});

/* ---------- beam stiffness ---------- */
W('beam3d', function (host) {
  var U = stage3d(host, 'Beam stiffness bench', 'Same aluminium, different shape. Load the middle of a 1500 mm span'), pan = U.pan;
  var I = { flat: [53333, 853333], edge: [853333, 53333], ibeam: [6933333, 773333] }, H = { flat: [20, 80], edge: [80, 20], ibeam: [120, 60] }, st = { p: 'flat', d: 0, f: 100 };
  seg(pan, [['flat', '2080 flat'], ['edge', '2080 on edge'], ['ibeam', 'I-beam (yours)']], 'flat', function (v) { st.p = v; make(); show(); }, 'Profile');
  seg(pan, [[0, 'Push down'], [1, 'Push front to back']], 0, function (v) { st.d = +v; show(); }, 'Load direction');
  sliders(pan, [{ k: 'f', label: 'Force at the middle', min: 0, max: 300, step: 10, val: 100, unit: 'N' }], function (s) { st.f = s.f; show(); });
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  function defl(d) { return st.f * Math.pow(1500, 3) / (48 * 69000 * I[st.p][d] * 0.3); }
  function show() {
    var dm = defl(st.d), rel = I[st.p][st.d] / 53333;
    read.innerHTML = 'Bend at the middle<span class="big">' + (dm < 0.1 ? fx(dm, 3) : fx(dm, 2)) + ' mm</span>' + st.f + ' N is about ' + fx(st.f / 9.81, 0) + ' kg. The beam is <b>' + H[st.p][st.d] + ' mm deep</b> in the direction of the push.<br>Stiffness compared with the weakest case: <b>' + fx(rel, 0) + '×</b><p class="cap">Estimates for hollow T-slot profile resting on two supports. The ratios are what matter. The bend is drawn about 3 times larger than life and the beam is drawn shorter than 1500 mm, so the shape stays easy to see. The thin dark line shows where the straight beam was.</p>';
  }
  var mini = null, cz = 0, cy = 0;
  function make() {
    if (mini) mini.destroy();
    var segs = [], gD, gL, L = 760, N = 18, hz = H[st.p][0], hy = H[st.p][1], p = st.p;
    mini = mini3d(U.st, function (A) {
      var C = A.COL, i, l = L / N + 0.4;
      A.box(0, 0, -hz / 2 - 46, L + 60, 150, 8, C.part);
      [-1, 1].forEach(function (s) { A.box(s * (L / 2 - 16), 0, -hz / 2 - 21, 32, 130, 42, C.steel); });
      for (i = 0; i < N; i++) {
        var g = A.group(); A.into(g);
        if (p === 'flat') A.prof('x', 0, 0, 0, 80, 20, l); else if (p === 'edge') A.prof('x', 0, 0, 0, 20, 80, l);
        else { A.prof('x', 0, 0, 50, 60, 20, l, 0xaab4c0); A.prof('x', 0, 0, 0, 20, 80, l); A.prof('x', 0, 0, -50, 60, 20, l, 0xaab4c0); }
        A.into(null); g.userData.t = (i + 0.5) / N; segs.push(g);
      }
      A.box(0, -hy / 2 - 0.8, hz / 2, L, 1.2, 1.2, 0x1b232c);
      gD = A.group(); A.into(gD); A.arrow([0, 0, hz / 2 + 110], [0, 0, hz / 2 + 4], 0xd9363e); A.into(null);
      gL = A.group(); A.into(gL); A.arrow([0, -hy / 2 - 110, 0], [0, -hy / 2 - 4, 0], 0xd9363e); A.into(null);
      A.tag('Support', [-L / 2 + 16, -60, -hz / 2 - 20], [-L / 2 - 10, -110, -hz / 2 + 30]); A.tag('Support', [L / 2 - 16, -60, -hz / 2 - 20], [L / 2 + 10, -110, -hz / 2 + 30]);
      if (p === 'ibeam') { A.tag('2060 flange', [-200, -30, 60], [-240, -60, 130]); A.tag('2080 web on edge', [-120, -10, 0], [-90, -130, 60]); }
    }, { yaw: -0.5, pitch: 0.34, spin: false, pad: 0.6, aspect: '16 / 10', tick: function (dt) {
      var k = RM ? 1 : Math.min(1, dt * 7), tz = st.d ? 0 : Math.min(72, defl(0) * 3.4), ty = st.d ? Math.min(72, defl(1) * 3.4) : 0, mm = 0.001;
      cz = lerp(cz, tz, k); cy = lerp(cy, ty, k);
      segs.forEach(function (g) {
        var t = g.userData.t, u = Math.min(t, 1 - t), s = 2 * u, w = (3 * s - s * s * s) / 2, sl = 3 * (1 - s * s) * (t < 0.5 ? 1 : -1) / L;
        g.position.set((t - 0.5) * L * mm, -cz * w * mm, -cy * w * mm); g.rotation.z = -Math.atan(cz * sl); g.rotation.y = Math.atan(cy * sl);
      });
      gD.visible = !st.d && st.f > 0; gL.visible = !!st.d && st.f > 0; gD.position.y = -cz * mm; gL.position.z = -cy * mm;
    } });
  }
  make(); show();
});

/* ---------- stepper ---------- */
W('stepper3d', function (host) {
  var U = stage3d(host, 'How a stepper steps', 'Two coils, switched in sequence, drag the rotor round one step at a time'), pan = U.pan;
  var div = 1, n = 0, ang = 0, run = false, acc = 0, st = { sp: 4 }, rot, mats = {};
  seg(pan, [[1, 'Full step'], [2, 'Half step'], [8, '1/8 microstep']], 1, function (v) { n = Math.round(n * v / div); div = +v; show(); }, 'Step mode');
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  button(bs, 'Step back', function () { n--; show(); }, true); button(bs, 'Step forward', function () { n++; show(); });
  var rb = button(bs, 'Run', function () { run = !run; rb.textContent = run ? 'Stop' : 'Run'; }, true);
  sliders(pan, [{ k: 'sp', label: 'Run speed', min: 1, max: 40, val: 4, unit: 'pulses per second' }], function (s) { st.sp = s.sp; });
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  function pole(v) { return Math.abs(v) < 0.05 ? 'off' : (v > 0 ? 'north' : 'south') + ', ' + fx(Math.abs(v) * 3, 1) + ' A'; }
  function show() {
    var te = n * (Math.PI / 2) / div, ia = Math.cos(te), ib = Math.sin(te);
    read.innerHTML = '<dl class="kv"><dt>Coil A (right)</dt><dd>' + pole(ia) + '</dd><dt>Coil B (top)</dt><dd>' + pole(ib) + '</dd><dt>Pulses sent</dt><dd>' + n + '</dd><dt>Pulses per turn</dt><dd>' + 200 * div + '</dd><dt>Real shaft angle</dt><dd>' + fx(n * 1.8 / div, 3) + '°</dd><dt>Axis travel</dt><dd>' + fx(n * 5 / (200 * div), 4) + ' mm</dd><dt>Travel per pulse</dt><dd>' + fx(5 / (200 * div), 5) + ' mm</dd></dl><p class="cap"><span style="color:#d9363e;font-weight:600">Red</span> is a north pole, <span style="color:#2f6fde;font-weight:600">blue</span> is a south pole, grey is switched off. The blue end of the rotor is pulled to whichever coil is red. Coils A′ and B′ are wired to their partners and always show the opposite pole. The model has one magnet pair so you can see it move. A real NEMA 23 rotor has 50 teeth, so each full step is 1.8° instead of 90°.</p>';
  }
  function tint(m, v) { var a = Math.min(1, Math.abs(v)), c = v > 0 ? [0.85, 0.21, 0.24] : [0.18, 0.44, 0.87], g = [0.72, 0.75, 0.78]; m.color.setRGB(lerp(g[0], c[0], a), lerp(g[1], c[1], a), lerp(g[2], c[2], a)); }
  mini3d(U.st, function (A) {
    var C = A.COL, T = A.T, S = A.S;
    A.box(0, 34, 0, 156, 8, 156, C.bolt);
    var ring = A.plain(new T.TorusGeometry(66 * S, 8 * S, 12, 48), C.part); ring.position.z = 0;
    [['a', 'x', 1], ['a2', 'x', -1], ['b', 'z', 1], ['b2', 'z', -1]].forEach(function (q) {
      var x = q[1] === 'x' ? q[2] : 0, z = q[1] === 'z' ? q[2] : 0;
      A.cyl(q[1], x * 44, 0, z * 44, 9, 34, C.steel);
      mats[q[0]] = A.cyl(q[1], x * 47, 0, z * 47, 17, 20, 0xb8bfc7).material;
      for (var i = -1; i <= 1; i++) A.cyl(q[1], x * (47 + i * 6), 0, z * (47 + i * 6), 17.4, 0.8, 0x8a5a1c);
    });
    rot = A.group(); A.into(rot);
    A.box(12.5, 0, 0, 25, 20, 20, 0x2f6fde); A.box(-12.5, 0, 0, 25, 20, 20, 0xd9363e);
    A.cyl('y', 0, -16, 0, 5, 44, C.alu);
    A.into(null);
    A.tag('Coil A', [50, -10, 12], [96, -30, 40]); A.tag('Coil A′', [-50, -10, 12], [-96, -30, 40]); A.tag('Coil B', [0, -10, 62], [52, -30, 84]); A.tag('Coil B′', [0, -10, -62], [44, -30, -92]);
    A.tag('Rotor magnet', [0, -11, 0], [-84, -40, -60]);
  }, { yaw: -0.38, pitch: 0.22, spin: false, pad: 0.8, aspect: '16 / 13', tick: function (dt) {
    if (run) { acc += dt * st.sp; var ch = false; while (acc >= 1) { n++; acc--; ch = true; } if (ch) show(); }
    var te = n * (Math.PI / 2) / div, ia = Math.cos(te), ib = Math.sin(te); ang = RM ? te : ang + (te - ang) * Math.min(1, dt * 14);
    rot.rotation.z = ang; tint(mats.a, ia); tint(mats.a2, -ia); tint(mats.b, ib); tint(mats.b2, -ib);
  } });
  show();
});

/* ---------- backlash ---------- */
W('backlash3d', function (host) {
  var U = stage3d(host, 'Backlash bench', 'Move the motor back and forth. The axis lags every time you reverse'), pan = U.pan;
  var act = 1, hist = [], auto = !RM, K = 30, P = 24, tt = 0, screwG, nutG, cmd, nh = [];
  var s = sliders(pan, [{ k: 'c', label: 'Commanded position', min: 0, max: 2, step: 0.005, val: 1, unit: 'mm', dp: 2 }, { k: 'g', label: 'Backlash (gap in the nut)', min: 0, max: 0.4, step: 0.02, val: 0.16, unit: 'mm', dp: 2 }], function (v, k) { if (k === 'c') { auto = false; ab.textContent = 'Sweep back and forth'; } });
  var ab = button(pan, auto ? 'Stop sweep' : 'Sweep back and forth', function () { auto = !auto; ab.textContent = auto ? 'Stop sweep' : 'Sweep back and forth'; }, true);
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  var c = canvas(U.st, 620, 150), ctx = c.ctx;
  var first = U.st.firstChild, box3 = el('<div></div>'); U.st.insertBefore(box3, first);
  mini3d(box3, function (A) {
    var C = A.COL, i, m;
    A.box(-10, 0, -50, 330, 100, 6, C.part); A.box(-128, 0, -16, 10, 50, 62, C.part); A.box(128, 0, -16, 10, 50, 62, C.part); A.box(-164, 0, 0, 56, 56, 56, 0x5a6573);
    screwG = A.group(); A.into(screwG); A.cyl('x', 0, 0, 0, 6.5, 250, C.steel); A.helix(12, 240, P, 4, 0x6b7785); A.into(null);
    nutG = A.group(); A.into(nutG);
    A.box(0, 26, 0, 76, 10, 58, 0x0f8a7e); A.box(0, 6, 25, 76, 50, 8, 0x0f8a7e); A.box(0, 6, -25, 76, 50, 8, 0x0f8a7e);
    for (i = 0; i <= 20; i++) { m = A.helix(12, 72, P, Math.max(0.6, (P - 8 - i * 0.02 * K) / 2), 0x35d0bf, Math.PI); m.position.x = P / 2 * A.S; m.visible = false; nh.push(m); }
    A.box(0, -22, -38, 3, 3, 18, 0xd9363e);
    A.into(null);
    cmd = A.box(0, -34, -44, 3, 3, 8, 0x8b97a4);
    for (i = 0; i <= 4; i++) A.box(i * 0.5 * K - 30, -44, -46.4, 1.2, i % 2 ? 6 : 10, 1, 0xffffff);
    A.tag('0', [-30, -46, -46], [-30, -70, -52]); A.tag('1', [0, -46, -46], [0, -70, -52]); A.tag('2 mm', [30, -46, -46], [30, -70, -52]);
    A.tag('Motor turns the screw', [-164, 0, 28], [-130, 0, 70]); A.tag('Nut, cut open (bolted to the axis)', [20, 20, 29], [70, 30, 74], nutG);
  }, { yaw: -0.2, pitch: 0.24, spin: false, pad: 0.6, aspect: '16 / 9', tick: function (dt) {
    tt += dt; if (auto) s._set('c', 1 + 0.9 * Math.sin(tt * 1.3));
    var g = s.g; if (s.c - act > g / 2) act = s.c - g / 2; if (s.c - act < -g / 2) act = s.c + g / 2;
    var gi = Math.round(g / 0.02); nh.forEach(function (m, i) { m.visible = i === gi; });
    screwG.rotation.x = -2 * Math.PI * (s.c * K - 30) / P; nutG.position.x = (act * K - 30) * 0.001; cmd.position.x = (s.c * K - 30) * 0.001;
    hist.push([s.c, act]); if (hist.length > 300) hist.shift();
    var C = cols(), py = 8, ph = 108, err = act - s.c; ctx.clearRect(0, 0, c.w, c.h); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(40, py, 560, ph);
    function plot(i, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); hist.forEach(function (h, j) { var x = 40 + j * 560 / 300, y = py + ph - 8 - h[i] / 2 * (ph - 16); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); }
    plot(0, C.ink2, 1.5); plot(1, C.x, 2.5);
    label(ctx, 'grey: where the controller thinks the axis is', 40, py + ph + 18, C.ink2, 'left', 12); label(ctx, 'red: where it really is', 330, py + ph + 18, C.x, 'left', 12);
    read.innerHTML = '<dl class="kv"><dt>Commanded</dt><dd>' + fx(s.c, 3) + ' mm</dd><dt>Actual</dt><dd>' + fx(act, 3) + ' mm</dd><dt>Error</dt><dd class="' + (Math.abs(err) > 0.02 ? 'no' : 'ok') + '">' + fx(err, 3) + ' mm</dd></dl><p class="cap">The dark thread belongs to the screw and the light green thread belongs to the nut. The space between them is the gap. When the motor reverses, the screw thread has to cross that gap before it touches the nut thread on the other side and pushes it back. Until then the nut, and the axis, stand still. The grey marker is where the controller thinks the axis is and the red pointer is where it really is. Movement and gap are drawn 30 times larger than life.</p>';
  } });
});

/* ---------- the whole machine, assembled from the same kit as the main model. Real millimetres.
   Work coordinates used by the benches: X and Y run 0 to 1220 from the front-left corner of the cutting area, tip = height of the bit tip above the spoilboard.
   o.skip = { part: 1 } leaves parts out ---------- */
function mach3d(A, o) {
  var S = A.S, Q = CNC.GEO, G = {}, sets = {}; o = o || {};
  G.base = A.group(); G.gantry = A.group(); G.car = A.group(G.gantry); G.zs = A.group(G.car);
  var info = CNC.assemble(A.K, function (part, gk, obj) {
    if (o.skip && o.skip[part]) return;
    if (obj.userData.live) { A.adopt(obj, G[gk]); return; }
    (sets[gk] = sets[gk] || new A.T.Group()).add(obj);
  });
  Object.keys(sets).forEach(function (gk) { A.adopt(CNC.fuse(A.T, sets[gk]), G[gk]); });
  var M = { G: G, gan: G.gantry, car: G.car, zg: G.zs, top: Q.tableZ, ty: Q.toolY, wx: Q.wx, wy: Q.wy,
    sync: function () { info.sync(-G.gantry.position.z / S, G.car.position.x / S); },
    set: function (X, Y, tipH) { G.car.position.x = Q.wx(X) * S; G.gantry.position.x = 0; G.gantry.rotation.y = 0; G.gantry.position.z = -(Q.wy(Y) - Q.toolY) * S; G.zs.position.y = (tipH - Q.lift) * S; M.sync(); } };
  return M;
}
function bar3d(m, p, q, S, z) { var dx = q[0] - p[0], dy = q[1] - p[1]; m.scale.x = Math.max(0.001, Math.sqrt(dx * dx + dy * dy)); m.position.set((p[0] + q[0]) / 2 * S, z * S, -(p[1] + q[1]) / 2 * S); m.rotation.y = Math.atan2(dy, dx); }

/* ---------- gantry racking ---------- */
W('racking3d', function (host) {
  var U = stage3d(host, 'Gantry racking', 'The two Y screws are only linked by electronics. Put one side ahead of the other'), pan = U.pan, read = el('<div class="read"></div>'), homing = 0, EX = 12, SPAN = 2 * CNC.GEO.yScrew, YC = -90, M, red = [], tt = 0; // SPAN: distance between the two Y screws. YC: middle of the cutting area
  var s = sliders(pan, [{ k: 'd', label: 'Right side ahead of left side by', min: -8, max: 8, step: 0.1, val: 4, unit: 'mm', dp: 1 }], function () { homing = 0; show(); });
  button(pan, 'Home with a switch on each side', function () { homing = 1; }, false); pan.appendChild(read);
  function show() {
    var ang = Math.atan(s.d / SPAN), e1 = s.d * 1220 / SPAN, dd = Math.SQRT2 * 1000 * s.d / SPAN;
    read.innerHTML = '<dl class="kv"><dt>Gantry skew</dt><dd style="white-space:nowrap">' + fx(ang * 180 / Math.PI, 3) + '°</dd><dt>Error across a 1220 mm cut</dt><dd style="white-space:nowrap" class="' + (Math.abs(e1) > 0.3 ? 'no' : 'ok') + '">' + fx(Math.abs(e1), 2) + ' mm</dd><dt>Diagonals of a 1 m square differ by</dt><dd style="white-space:nowrap">' + fx(Math.abs(dd), 2) + ' mm</dd></dl><p class="cap">The grey outline on the table is the square you asked for. The red outline is the shape the bit really traces: moves along Y follow the straight screws, but moves along X follow the crooked gantry. Every rectangle you cut becomes a parallelogram. Skew is drawn ' + EX + ' times larger than life.</p>';
  }
  mini3d(U.st, function (A) {
    var C = A.COL, K = A.K, i; M = mach3d(A);
    A.put(K.limit(), [775, 654.5, 48], '+z', '-y'); A.box(774.5, 665.5, 48, 15, 7, 36, C.part); // the added switch on the right side
    var Q = [[-290, YC - 290], [290, YC - 290], [290, YC + 290], [-290, YC + 290]];
    for (i = 0; i < 4; i++) { var g = A.box(0, 0, 0, 1, 6, 2, 0x3a424c); bar3d(g, Q[i], Q[(i + 1) % 4], A.S, M.top + 1); red.push(A.box(0, 0, 0, 1, 10, 3, 0xd9363e)); }
    A.tag('Y1 screw and motor', [-741, 780, 80], [-800, 800, 330]); A.tag('Y2 screw and motor', [741, 780, 80], [860, 800, 330]); A.tag('Gantry', [-300, 60, 290], [-420, 60, 560], M.gan); A.tag('Bit', [0, -100, 195], [200, -300, 420], M.car); A.tag('Switch on each side', [775, 654, 60], [980, 420, 300]);
  }, { yaw: -0.3, pitch: 0.82, spin: false, pad: 0.88, aspect: '16 / 12', tick: function (dt) {
    if (homing) { var d = s.d; d -= Math.sign(d) * dt * 3; if (Math.abs(d) < 0.06) { d = 0; homing = 0; } s._set('d', d); show(); }
    var th = Math.atan(s.d * EX / SPAN), S = 0.001, c = Math.cos(th), sn = Math.sin(th);
    function P(u, g) { return [u * c, YC + g + u * sn]; } // where the bit is for carriage position u and gantry position g
    var Q = [P(-290, -290), P(290, -290), P(290, 290), P(-290, 290)], i; for (i = 0; i < 4; i++) bar3d(red[i], Q[i], Q[(i + 1) % 4], S, M.top + 2);
    tt += RM ? 0 : dt * 0.35; var k = tt % 4, f = k % 1, u, g; if (k < 1) { u = -290 + 580 * f; g = -290; } else if (k < 2) { u = 290; g = -290 + 580 * f; } else if (k < 3) { u = 290 - 580 * f; g = 290; } else { u = -290; g = 290 - 580 * f; }
    M.gan.rotation.y = th; M.gan.position.z = -(YC + g - M.ty * c) * S; M.gan.position.x = M.ty * sn * S; M.car.position.x = u * S; M.zg.position.y = (4 - CNC.GEO.lift) * S; M.sync(); // keeps the bit exactly on the red line
  } });
  show();
});

/* ---------- homing ---------- */
W('homing3d', function (host) {
  var U = stage3d(host, 'Homing and work zero', 'Run a homing cycle, then jog and set a work zero'), pan = U.pan, M, wzG, D = CNC.GEO.work;
  var p = { x: 700, y: -760, z: -50 }, tgt = null, ph = 0, homed = false, wz = { x: 0, y: -1220, z: 0 }, msg = 'The machine has just been switched on. It has no idea where its axes are.';
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  button(bs, 'Run homing cycle', function () { ph = 1; tgt = null; });
  button(bs, 'Set work zero here', function () { wz = { x: p.x, y: p.y, z: p.z }; msg = 'Work zero stored. The offset from machine zero is saved as G54, so it survives a power cut as long as you home again.'; show(); }, true);
  var js = sliders(pan, [{ k: 'x', label: 'Jog X to', min: 0, max: 1220, step: 10, val: 700, unit: 'mm' }, { k: 'y', label: 'Jog Y to', min: -D, max: 0, step: 10, val: -760, unit: 'mm' }], function (v) { if (ph) return; tgt = { x: v.x, y: v.y }; if (!homed) msg = 'You can jog before homing, but the numbers mean nothing yet and soft limits cannot protect you.'; });
  var read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  function mv(a, to, sp, dt) { var d = to - p[a]; if (Math.abs(d) <= sp * dt) { p[a] = to; return true; } p[a] += Math.sign(d) * sp * dt; return false; }
  var last = '';
  function show() {
    var dash = homed ? function (v) { return fx(v, 1).replace('-', '−') + '</span>'; } : function () { return '?</span>'; }, nb = '<span style="white-space:nowrap">';
    var h = '<p style="margin:0 0 6px">' + msg + '</p><dl class="kv"><dt>Machine position</dt><dd>' + nb + 'X' + dash(p.x) + ' ' + nb + 'Y' + dash(p.y) + ' ' + nb + 'Z' + dash(p.z) + '</dd><dt>Work position (G54)</dt><dd>' + nb + 'X' + dash(p.x - wz.x) + ' ' + nb + 'Y' + dash(p.y - wz.y) + ' ' + nb + 'Z' + dash(p.z - wz.z) + '</dd><dt>State</dt><dd class="' + (homed ? 'ok' : 'mid') + '" style="font-family:inherit">' + (ph ? 'homing' : homed ? 'homed' : 'not homed') + '</dd></dl><p class="cap">The orange blocks are the three switches: one at the back of the left Y beam, one at the left end of the gantry and one beside the top of the Z slide. So machine zero is at the back left with the bit raised, and Y counts down as the gantry comes toward the front. The teal cross on the table is the work zero.</p>';
    if (h !== last) { read.innerHTML = h; last = h; }
  }
  mini3d(U.st, function (A) {
    var C = A.COL; M = mach3d(A);
    wzG = A.group(); A.into(wzG); A.cyl('z', 0, 0, M.top + 1, 36, 2, 0x0f8a7e); A.box(0, 0, M.top + 2.5, 120, 8, 2, 0x0f8a7e); A.box(0, 0, M.top + 2.5, 8, 120, 2, 0x0f8a7e); A.into(null);
    A.tag('Y switch', [-776, 654, 60], [-1000, 640, 330]); A.tag('X switch', [-700, -2, 312], [-820, -60, 560], M.gan); A.tag('Z switch', [-80, -40, 398], [-220, -60, 640], M.car); A.tag('Front of the machine', [250, -700, 30], [420, -860, 170]); A.tag('Machine zero corner', [-610, 520, 76], [-380, 900, 330]);
  }, { yaw: -0.55, pitch: 0.6, spin: false, pad: 0.84, aspect: '16 / 12', tick: function (dt) {
    if (ph === 1) { msg = '1. Z goes up first, so the bit is clear of clamps and work, until it touches the Z switch.'; if (mv('z', 0, 90, dt)) ph = 2; }
    else if (ph === 2) { msg = '2. X and Y travel quickly toward their switches (the seek pass).'; var a = mv('x', 0, 520, dt), b = mv('y', 0, 520, dt); if (a && b) ph = 3; }
    else if (ph === 3) { msg = '3. Each axis backs off a few millimetres.'; var a3 = mv('x', 40, 120, dt), b3 = mv('y', -40, 120, dt), c3 = mv('z', -12, 60, dt); if (a3 && b3 && c3) ph = 4; }
    else if (ph === 4) { msg = '4. It creeps back slowly and stops the instant the switch clicks. Slow means repeatable: within a few hundredths of a millimetre every time.'; var a4 = mv('x', 0, 22, dt), b4 = mv('y', 0, 22, dt), c4 = mv('z', 0, 8, dt); if (a4 && b4 && c4) ph = 5; }
    else if (ph === 5) { msg = '5. It pulls off 3 mm so the switches are not left pressed. The point where the switches clicked is machine zero, so from now on every position is known.'; var a5 = mv('x', 3, 20, dt), b5 = mv('y', -3, 20, dt), c5 = mv('z', -3, 10, dt); if (a5 && b5 && c5) { ph = 0; homed = true; js._set('x', 0); js._set('y', 0); } }
    else if (tgt) { var a6 = mv('x', tgt.x, 700, dt), b6 = mv('y', tgt.y, 700, dt); if (a6 && b6) tgt = null; }
    M.set(p.x, D + p.y, CNC.GEO.lift + p.z);
    wzG.position.set(M.wx(wz.x) * 0.001, 0, -M.wy(D + wz.y) * 0.001); show();
  } });
  show();
});

/* ---------- spoilboard surfacing ---------- */
W('surface3d', function (host) {
  var U = stage3d(host, 'Why you surface the spoilboard', 'The bit always travels in a straight line set by the rails, whatever the table does'), pan = U.pan, prog = 0, run = false, EX = 20, M, top, face, bars = [], US = [0.08, 0.3, 0.52, 0.74, 0.94], NX = 60, X0 = -625, WD = 1250, YF = -700, YK = 520;
  var s = sliders(pan, [{ k: 't', label: 'Table out of level by', min: 0, max: 3, step: 0.1, val: 1.6, unit: 'mm', dp: 1 }], function () { prog = 0; run = false; });
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  button(bs, 'Surface the spoilboard', function () { prog = 0; run = true; }); button(bs, 'Start again', function () { prog = 0; run = false; }, true);
  var read = el('<div class="read"></div>'), last = ''; pan.appendChild(read);
  function h(u) { return s.t * (u - 0.5) + 0.35 * s.t * Math.sin(u * 9) * 0.5; }
  mini3d(U.st, function (A) {
    var T = A.T, C = A.COL; M = mach3d(A, { skip: { spoil: 1 } });
    top = A.plain(new T.PlaneGeometry(0.01, 0.01, NX, 1), C.mdf, { side: T.DoubleSide }); face = A.plain(new T.PlaneGeometry(0.01, 0.01, NX, 1), 0xb79763, { side: T.DoubleSide });
    A.box(0, 0, 49, 1398, 1400, 18, C.mdf2);
    A.into(M.zg); A.cyl('z', 0, M.ty, CNC.GEO.tipZ + 5, 16, 10, C.steel); A.into(null);
    US.forEach(function (u) { bars.push(A.box(X0 + WD * u, YF - 4, 0, 30, 6, 1, 0xd9363e)); });
    A.tag('Spoilboard', [520, -700, 80], [600, -860, 10]); A.tag('The gantry beam is straight', [-500, 60, 289], [-620, 60, 560], M.gan); A.tag('Red bars: depth of a "3 mm" groove', [X0 + WD * 0.52, YF - 6, 90], [0, -960, 220]);
  }, { yaw: -0.22, pitch: 0.34, spin: false, pad: 0.72, aspect: '16 / 11', tick: function (dt) {
    if (run) { prog += dt * 0.3; if (prog >= 1) { prog = 1; run = false; } }
    var S = 0.001, low = Math.min(h(0), h(1), h(0.2), h(0.5), h(0.85)) - 0.15, Z0 = 104, i, u, x, z, a = top.geometry.attributes.position, b = face.geometry.attributes.position;
    for (i = 0; i <= NX; i++) { u = i / NX; x = (X0 + WD * u) * S; z = (Z0 + (u <= prog ? low : h(u)) * EX) * S; a.setXYZ(i, x, z, -YK * S); a.setXYZ(i + NX + 1, x, z, -YF * S); b.setXYZ(i, x, z, -YF * S); b.setXYZ(i + NX + 1, x, 58 * S, -YF * S); }
    a.needsUpdate = true; b.needsUpdate = true; top.geometry.computeVertexNormals(); top.geometry.computeBoundingSphere(); face.geometry.computeBoundingSphere();
    var ds = US.map(function (u) { return u <= prog ? 3 : 3 + (h(u) - h(0.52)); });
    bars.forEach(function (m, j) { var tp = Z0 + (US[j] <= prog ? low : h(US[j])) * EX, d = Math.max(0.05, ds[j]) * EX; m.scale.y = d; m.position.y = (tp - d / 2) * S; });
    var cutting = run || (prog > 0 && prog < 1); M.set(610, 560, 0); M.car.position.x = (cutting ? X0 + WD * prog : -610) * S; M.zg.position.y = ((cutting ? Z0 + low * EX : Z0 + 60) - CNC.GEO.tipZ) * S;
    var mx = Math.max.apply(0, ds), mn = Math.min.apply(0, ds), list = ds.map(function (d) { return fx(Math.max(0, d), 1); }).join(', ');
    var htm = (prog >= 1 ? '<span class="big ok">Every cut is 3.0 mm deep</span>The table is now parallel to the machine\'s own motion. It does not matter that it is not level with the floor.' : '<span class="big ' + (mx - mn > 0.3 ? 'no' : 'ok') + '">Depth varies by ' + fx(mx - mn, 1) + ' mm</span>The same program cuts deeper on the high side and shallower on the low side. V-carved letters change width and through-cuts miss in places.') + '<dl class="kv"><dt>Groove depth, left to right</dt><dd>' + list + ' mm</dd></dl><p class="cap">Height differences are drawn 20 times larger than life.</p>';
    if (htm !== last) { read.innerHTML = htm; last = htm; }
  } });
});

/* ---------- a spindle hanging from an overhead rail, for the tool benches ---------- */
function rig3d(A, w, zr) {
  var C = A.COL, K = A.K; A.box(0, 40, -5, w, 220, 10, C.mdf);
  A.put(K.ext(20, 80, w), [0, 88, zr]); A.put(K.rail(w - 40), [0, 78, zr + 25], '+x', '-y'); A.put(K.rail(w - 40), [0, 78, zr - 25], '+x', '-y');
  [-w / 2 + 20, w / 2 - 20].forEach(function (x) { A.put(K.ext(40, 40, zr - 40), [x, 98, zr / 2 - 20], '+z', '-y'); });
  var car = A.group(); A.into(car); [-25, 25].forEach(function (dz) { A.put(K.block(), [0, 78, zr + dz], '+x', '-y'); }); A.box(0, 44, zr, 90, 12, 110, C.part); A.into(null);
  var sp = A.group(car); return { car: car, sp: sp };
}

/* ---------- tool length offset ---------- */
W('tlo3d', function (host) {
  var U = stage3d(host, 'Tool length offset', 'Every bit sticks out a different amount. Measure it, or the machine cuts at the wrong depth'), pan = U.pan;
  var LEN = [44, 62, 30], tool = 0, known = 44, measure = true, seq = null, x = 430, z = 60, msg = 'Tool 1 is loaded and Z zero was set with it on top of the work.', R, bits = [], last = '', BC = [0xd4a017, 0x4b8bd4, 0x3f9a63];
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  [0, 1, 2].forEach(function (i) { button(bs, 'Change to tool ' + (i + 1), function () { start(i); }, i !== 1); });
  var lab = el('<label style="display:flex;gap:8px;align-items:center;font-size:14.5px"><input type="checkbox" checked> Measure on the tool setter after each change</label>'); pan.appendChild(lab); lab.firstChild.addEventListener('change', function (e) { measure = e.target.checked; });
  var read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  var surf = 230, sens = 250, sx = 110;
  function start(i) { tool = i; seq = { step: 0 }; msg = 'Spindle lifts. You swap in tool ' + (i + 1) + ' by hand.'; z = 60; }
  function mv(cur, to, sp, dt) { var d = to - cur; return Math.abs(d) <= sp * dt ? to : cur + Math.sign(d) * sp * dt; }
  mini3d(U.st, function (A) {
    var C = A.COL, i; R = rig3d(A, 520, 400);
    A.box(160, -6, 20, 260, 130, 40, 0xd9b98a); A.box(160, -71.6, 39.4, 260, 1.2, 1.2, 0x0f8a7e);
    A.box(-160, -6, 7, 52, 52, 14, C.part); A.cyl('z', -160, -6, 17, 14, 6, C.bracket);
    A.into(R.sp); A.box(0, 32, 110, 110, 12, 200, C.alu); A.box(0, 12, 70, 96, 30, 40, C.part); A.box(0, 12, 170, 96, 30, 30, C.part); A.put(A.K.spindle({ bit: false }), [0, -6, -44], '+x', '+z');
    for (i = 0; i < 3; i++) bits.push(A.put(A.K.bit(LEN[i] + 6, 3 + i * 0.6, BC[i]), [0, -6, -LEN[i]], '+x', '+z'));
    A.into(null);
    A.tag('Tool setter', [-160, -32, 14], [-200, -110, 50]); A.tag('Work', [250, -71, 20], [290, -120, 10]); A.tag('Z0: top of the work', [60, -71, 40], [20, -130, 90]);
  }, { yaw: -0.3, pitch: 0.2, spin: false, pad: 0.8, aspect: '16 / 12', tick: function (dt) {
    if (seq) {
      if (seq.step === 0) { z = mv(z, 40, 120, dt); if (z === 40) seq.step = measure ? 1 : 4; }
      else if (seq.step === 1) { msg = 'It moves over the tool setter, a switch at a fixed, known spot.'; x = mv(x, sx, 260, dt); if (x === sx) seq.step = 2; }
      else if (seq.step === 2) { msg = 'It comes down slowly until the tip presses the switch.'; var tz = sens - LEN[tool]; z = mv(z, tz, 95, dt); if (z === tz) { known = LEN[tool]; seq.step = 3; seq.w = 0; } }
      else if (seq.step === 3) { msg = 'Touch. This tool is ' + (LEN[tool] - LEN[0] >= 0 ? (LEN[tool] - LEN[0]) + ' mm longer' : (LEN[0] - LEN[tool]) + ' mm shorter') + ' than tool 1. The controller stores that as the tool length offset.'; seq.w += dt; if (seq.w > 1.4) { seq.step = 4; } }
      else if (seq.step === 4) { z = mv(z, 40, 120, dt); if (z === 40) seq.step = 5; }
      else if (seq.step === 5) { x = mv(x, 430, 260, dt); if (x === 430) seq.step = 6; }
      else if (seq.step === 6) { var tz2 = surf - known; msg = 'The program says: go to Z0, the top of the work.'; z = mv(z, tz2, 90, dt); if (z === tz2) { var e = LEN[tool] - known; msg = e === 0 ? 'The tip stops exactly on the surface. The offset made the new bit behave like the old one.' : e > 0 ? 'Crash. The controller still thinks the old bit is loaded, so this longer bit is driven ' + e + ' mm into the work.' : 'Cutting air. The controller still thinks the old bit is loaded, so this shorter bit stops ' + (-e) + ' mm above the work.'; seq = null; } }
    }
    var S = 0.001, bad = z + LEN[tool] > surf + 0.5 && x > 290;
    R.car.position.x = (x - 270) * S; R.sp.position.y = (270 - z) * S;
    bits.forEach(function (b, i) { b.visible = i === tool; b.children[0].material.color.setHex(bad ? 0xd9363e : BC[i]); b.children[1].material.color.setHex(bad ? 0xd9363e : BC[i]); });
    var h = '<p style="margin:0 0 6px">' + msg + '</p><dl class="kv"><dt>Tool in the spindle</dt><dd style="white-space:nowrap">Tool ' + (tool + 1) + '</dd><dt>Real length of this bit</dt><dd>' + LEN[tool] + ' mm</dd><dt>Length the controller believes</dt><dd class="' + (known === LEN[tool] ? 'ok' : 'no') + '">' + known + ' mm</dd></dl>';
    if (h !== last) { read.innerHTML = h; last = h; }
  } });
});

/* ---------- automatic tool change ---------- */
W('atc3d', function (host) {
  var U = stage3d(host, 'Automatic tool change, step by step', 'An ATC spindle swaps its own tool holder at a rack on the edge of the table'), pan = U.pan;
  var slot = [520, 580, 640], K = [
    [250, 30, 0, 'The program reaches a tool-change line (T2 M6). The spindle stops and lifts.'],
    [slot[0], 30, 0, 'It travels to the empty pocket for the tool it is holding.'],
    [slot[0], 120, 0, 'It lowers the holder into the fork of the rack.'],
    [slot[0], 120, -1, 'Compressed air pushes the drawbar down and the gripper lets go of the holder.'],
    [slot[0], 30, -1, 'It lifts away empty. An air blast keeps dust out of the taper.'],
    [slot[1], 30, -1, 'It moves over the next tool.'],
    [slot[1], 120, -1, 'It lowers onto the holder.'],
    [slot[1], 120, 1, 'The air is released. Strong springs pull the holder up tight into the taper.'],
    [slot[1], 30, 1, 'It lifts the new tool out of the rack.'],
    [90, 30, 1, 'It visits the tool setter to measure the new tool\'s length.'],
    [90, 98, 1, 'Touch. The length offset is stored.'],
    [250, 30, 1, 'The spindle restarts and the job carries on. Total time: about 20 seconds, with nobody at the machine.']
  ], i = 0, f = 0, playing = !RM, R, H = [], cap, last = '';
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  var pb = button(bs, playing ? 'Pause' : 'Play', function () { playing = !playing; pb.textContent = playing ? 'Pause' : 'Play'; }, true);
  button(bs, 'Next step', function () { playing = false; pb.textContent = 'Play'; i = (i + 1) % K.length; f = 1; });
  button(bs, 'Restart', function () { i = 0; f = 0; }, true);
  var read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  mini3d(U.st, function (A) {
    var C = A.COL, T = A.T, S = A.S, n; R = rig3d(A, 660, 400);
    A.box(-120, -6, 10, 150, 110, 20, 0xd9b98a);
    A.box(-280, -6, 7, 52, 52, 14, C.part); A.cyl('z', -280, -6, 18, 14, 8, C.bracket);
    [-24, 12].forEach(function (y) { A.box(210, y, 44, 190, 6, 4, C.part); }); [[120, -24], [300, -24], [120, 12], [300, 12]].forEach(function (p) { A.box(p[0], p[1], 21, 6, 6, 42, C.part); });
    A.into(R.sp); A.box(0, 32, 90, 110, 12, 190, C.alu); A.box(0, 12, 30, 96, 30, 34, C.part); A.box(0, 12, 90, 96, 30, 30, C.part); A.cyl('z', 0, -6, 53, 32.5, 106, C.spin); [30, 38, 46].forEach(function (zz) { A.cyl('z', 0, -6, zz, 32.8, 1.2, 0x7d8894); }); cap = A.cyl('z', 0, -6, 112, 12, 12, 0x8b97a4); A.into(null);
    for (n = 0; n < 3; n++) { // tool holder: taper on top, flange, collet nut, bit. Its origin is the top of the flange
      var g = A.group(); A.into(g);
      var tp = A.plain(new T.CylinderGeometry(9 * S, 14 * S, 22 * S, 24), C.steel); tp.position.set(0, 11 * S, 6 * S);
      A.cyl('z', 0, -6, -4, 20, 8, C.steel); A.cyl('z', 0, -6, -15, 10, 14, C.bolt);
      var bl = n === 1 ? 32 : 22 + n * 4; A.put(A.K.bit(bl + 6, 3 + n * 0.6, [0xd4a017, 0x4b8bd4, 0x3f9a63][n]), [0, -6, -22 - bl], '+x', '+z');
      A.into(null); H.push(g);
    }
    A.tag('Tool rack', [300, -24, 44], [330, -100, 90]); A.tag('Tool setter', [-280, -32, 14], [-300, -110, 50]); A.tag('Work', [-120, -61, 10], [-150, -120, 30]);
  }, { yaw: -0.28, pitch: 0.22, spin: false, pad: 0.7, aspect: '16 / 11', tick: function (dt) {
    if (playing) { f += dt * 0.75; if (f >= 1.6) { f = 0; i = (i + 1) % K.length; } }
    var a = K[(i + K.length - 1) % K.length], b = K[i], u = clamp(f, 0, 1); if (i === 0) a = b;
    var x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u), hold = u < 1 ? a[2] : b[2], S = 0.001; if (u >= 0.5 && a[0] === b[0] && a[1] === b[1]) hold = b[2];
    var inSp = hold === 0 ? 0 : hold === 1 ? 1 : -1, nose = 270 - (z + 96);
    R.car.position.x = (x - 370) * S; R.sp.position.y = nose * S;
    cap.position.y = (112 - (hold === -1 ? 9 : 0)) * S; cap.material.color.setHex(hold === -1 ? 0x1c7ed6 : 0x8b97a4);
    H.forEach(function (g, n) { if (n === inSp) g.position.set((x - 370) * S, nose * S, 0); else g.position.set((slot[n] - 370) * S, 54 * S, 0); });
    var h = '<span class="cap">Step ' + (i + 1) + ' of ' + K.length + '</span><p style="margin:2px 0 0">' + b[3] + '</p><p class="cap">The small cap on top of the spindle is the air cylinder for the drawbar. It turns blue and drops while the air is on and the gripper is open.</p>';
    if (h !== last) { read.innerHTML = h; last = h; }
  } });
});

/* ---------- the force loop ---------- */
W('forceloop3d', function (host) {
  var U = stage3d(host, 'The force loop', 'The bit pushes the wood, the wood pushes the bit, and the frame has to carry that push all the way round'), pan = U.pan;
  var M3 = window.THREE, st = { f: 40, flex: 1 }, M, beads = [], curves = [], tt = 0, spin, aR, aB, lean = 0;
  sliders(pan, [{ k: 'f', label: 'Cutting force', min: 10, max: 120, step: 5, val: 40, unit: 'N' }], function (s) { st.f = s.f; show(); });
  seg(pan, [[1, 'Show the bend'], [0, 'Perfectly stiff']], 1, function (v) { st.flex = +v; show(); }, 'Frame');
  var read = el('<div class="read"></div>'); pan.appendChild(read);
  function show() {
    read.innerHTML = 'Push on the bit<span class="big">' + st.f + ' N</span>About ' + fx(st.f / 9.81, 1) + ' kg, pushing sideways on the tip of the bit.' + (st.flex ? '<br>Bit pushed off its path by roughly <b>' + fx(st.f / 250, 2) + ' mm</b>.' : '<br>An ideal frame would not move at all. No real frame is like this.') +
      '<p style="margin:8px 0 0;font-size:14px">The numbers on the model:</p><ol style="margin:2px 0 0;padding-left:20px;font-size:14px;line-height:1.45"><li>Bit</li><li>Spindle and Z carriage</li><li>X rails and gantry beam</li><li>Gantry brackets and Y blocks</li><li>Y rails and Y beams</li><li>Cross members</li><li>Spoilboard</li><li>Workpiece, and back to the bit</li></ol><p class="cap">The gold beads show the path the force takes. It splits to both sides of the gantry and comes back through the table, so it is a closed loop. Every part on it bends a little, and the bends add up at the bit. <span style="color:#d9363e;font-weight:600">Red arrow</span>: the wood pushing back on the bit. <span style="color:#1c7ed6;font-weight:600">Blue arrow</span>: the bit pushing on the wood. They are equal and opposite. The bend figure assumes 250 N of push per mm of bend. That comes from the designer\'s own test of the smaller first version of this machine, which moved 0.16 to 0.22 mm under 50 N. Yours has not been measured. The lean in the model is exaggerated many times.</p>';
  }
  mini3d(U.st, function (A) {
    var C = A.COL, T = A.T, S = A.S, i; M = mach3d(A);
    A.box(0, 0, 94, 460, 300, 36, 0xd9b98a); A.box(-110, 0, 112.4, 240, 8, 1.6, 0x8a6a3a);
    function V(p) { return new T.Vector3(p[0] * S, p[2] * S, -p[1] * S); }
    [1, -1].forEach(function (sd) {
      var pts = [[0, 0, 108], [0, 0, 240], [0, 50, 330], [sd * 150, 150, 229], [sd * 690, 163, 229], [sd * 722, 130, 150], [sd * 710, 100, 95], [sd * 710, 40, 50], [sd * 710, -420, 44], [sd * 706, -672, 34], [sd * 610, -680, 22], [sd * 360, -664, 30], [sd * 160, -420, 62], [sd * 50, -120, 70], [0, 0, 108]].map(V); // up the bit, along the gantry, down to the rails, forward along the beams and back through the table
      var cv = new T.CatmullRomCurve3(pts, false, 'centripetal'); curves.push(cv);
      var tube = A.plain(new T.TubeGeometry(cv, 160, 5 * S, 6, false), 0xf2b400, { depthTest: false, transparent: true, opacity: 0.55 }); tube.renderOrder = 8;
      for (i = 0; i < 14; i++) { var b = A.plain(new T.ConeGeometry(13 * S, 38 * S, 10), 0xf2b400, { depthTest: false, transparent: true }); b.renderOrder = 9; b.userData = { c: cv, o: i / 14 }; beads.push(b); }
    });
    function fat(col, dir) { // a thick arrow pointing along x that shows through other parts
      var g = A.group(); A.into(g); var sh = A.cyl('x', dir * 60, 0, 0, 8, 120, col), cn = A.plain(new T.ConeGeometry(22 * S, 52 * S, 14), col, { depthTest: false, transparent: true });
      sh.material.depthTest = false; sh.material.transparent = true; sh.renderOrder = 10; cn.renderOrder = 10; cn.rotation.z = -dir * Math.PI / 2; cn.position.x = dir * 146 * S; A.into(null); return g;
    }
    aR = fat(0xd9363e, -1); aB = fat(0x1c7ed6, 1);
    aR.position.set(190 * S, 134 * S, 0); aB.position.set(-190 * S, 134 * S, 0);
    A.tag('1', [0, -40, 100], [-120, -220, 300]); A.tag('2', [0, -190, 330], [-300, -260, 520]); A.tag('3', [380, -30, 320], [420, 0, 560]); A.tag('4', [762, -60, 200], [980, -160, 400]);
    A.tag('5', [710, -350, 60], [990, -420, 120]); A.tag('6', [380, -690, 20], [460, -900, 40]); A.tag('7', [-400, -400, 58], [-600, -700, 200]); A.tag('8', [-200, -150, 98], [-460, -260, 330]);
  }, { yaw: -0.24, pitch: 0.42, spin: false, pad: 0.72, aspect: '16 / 12', tick: function (dt) {
    tt += RM ? 0 : Math.max(0, dt); var S = 0.001, k = st.f / 120, up = new M3.Vector3(0, 1, 0);
    beads.forEach(function (b) { var u = (((b.userData.o + tt * 0.07 * (0.5 + k)) % 1) + 1) % 1, p = b.userData.c.getPointAt(u), tg = b.userData.c.getTangentAt(u); b.position.copy(p); b.quaternion.setFromUnitVectors(up, tg); });
    lean = lerp(lean, st.flex ? -0.13 * k : 0, RM ? 1 : Math.min(1, dt * 6));
    M.set(610, 700, 26); M.car.rotation.z = lean; M.car.position.x = 260 * S * Math.sin(lean); M.car.position.y = 260 * S * (1 - Math.cos(lean));
    var sc = 0.55 + 0.6 * k; aR.scale.set(sc, sc, sc); aB.scale.set(sc, sc, sc);
  } });
  show();
});
