/* One shared parts kit. Every 3D model in the course builds its machine parts from here, so a rail, a motor
   or a ball screw looks the same wherever it appears. Sizes are real millimetres. The machine itself follows the
   maker's published CAD model of the HTMCNC 3DP MK2 (1220 x 1220 version).
   Each part is a THREE.Group in its own local frame: length along local X, "up" along local Y, width along local Z. */

/* Join all meshes inside a part that share a colour into one mesh. The picture stays the same, but the graphics chip
   gets a handful of objects to draw instead of hundreds. Meshes keep their colour, outline flag and part name. */
CNC.fuse = function (T, root) {
  var bins = {}, order = [], keep = [];
  function walk(o, m) {
    o.children.slice().forEach(function (c) {
      if (c.userData.live) { if (o === root) keep.push(c); return; }
      c.updateMatrix(); var w = new T.Matrix4().multiplyMatrices(m, c.matrix);
      if (c.isMesh) {
        var u = c.userData, k = c.material.color.getHex() + '|' + (u.edge !== false) + '|' + (u.sub || '');
        if (!bins[k]) { bins[k] = { mat: c.material, u: { edge: u.edge !== false }, g: [], n: 0 }; if (u.sub) bins[k].u.sub = u.sub; order.push(k); } else c.material.dispose();
        var geo = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry; if (geo !== c.geometry) c.geometry.dispose();
        geo.applyMatrix4(w); bins[k].g.push(geo); bins[k].n += geo.attributes.position.count;
      }
      walk(c, w);
    });
  }
  walk(root, new T.Matrix4());
  while (root.children.length) root.remove(root.children[0]);
  order.forEach(function (k) {
    var b = bins[k], p = new Float32Array(b.n * 3), n = new Float32Array(b.n * 3), at = 0, geo = new T.BufferGeometry();
    b.g.forEach(function (g) { p.set(g.attributes.position.array, at); n.set(g.attributes.normal.array, at); at += g.attributes.position.array.length; g.dispose(); });
    geo.setAttribute('position', new T.BufferAttribute(p, 3)); geo.setAttribute('normal', new T.BufferAttribute(n, 3));
    var m = new T.Mesh(geo, b.mat); Object.assign(m.userData, b.u); root.add(m);
  });
  keep.forEach(function (c) { root.add(c); });
  return root;
};

CNC.kit = function (T, S) {
  var COL = { alu: 0xc3ccd6, alu2: 0xaab4c0, steel: 0x8b97a4, thread: 0x5d6975, block: 0x3f9a63, block2: 0x2d7a4b, seal: 0xc0392b, part: 0x3a424c, part2: 0x4b5662, mdf: 0xc9a877, mdf2: 0xb08d57, motor: 0x2b3138, brass: 0xd9a441,
    sw: 0xe8590c, spin: 0x9aa5b1, router: 0x1f8a91, bit: 0xd4a017, bolt: 0x23282e, bracket: 0xe0a82e, ball: 0xf2b400, support: 0x4a5563, cable: 0x15191d, hole: 0x7d6440 };
  // bare metal gets a soft highlight, printed plastic and wood stay matt
  var SHINY = {}; ['alu', 'alu2', 'steel', 'thread', 'brass', 'spin', 'bit', 'bolt'].forEach(function (k) { SHINY[COL[k]] = 1; });
  function mat(col) { return SHINY[col] ? new T.MeshPhongMaterial({ color: col, specular: 0x4a5158, shininess: 45 }) : new T.MeshLambertMaterial({ color: col }); }
  function mesh(g, geo, col, edge) { var m = new T.Mesh(geo, mat(col)); m.userData.edge = edge !== false; g.add(m); return m; }
  function box(g, cx, cy, cz, sx, sy, sz, col, edge) { var m = mesh(g, new T.BoxGeometry(sx * S, sy * S, sz * S), col, edge); m.position.set(cx * S, cy * S, cz * S); return m; }
  function cyl(g, ax, cx, cy, cz, r, len, col, edge, seg) {
    var m = mesh(g, new T.CylinderGeometry(r * S, r * S, len * S, seg || 24), col, edge); if (ax === 'x') m.rotation.z = Math.PI / 2; if (ax === 'z') m.rotation.x = Math.PI / 2; m.position.set(cx * S, cy * S, cz * S); return m;
  }
  function shape(pts, holes) {
    var sh = new T.Shape(); pts.forEach(function (p, i) { i ? sh.lineTo(p[0] * S, p[1] * S) : sh.moveTo(p[0] * S, p[1] * S); });
    (holes || []).forEach(function (h) { var p = new T.Path(); p.absarc(h[0] * S, h[1] * S, h[2] * S, 0, Math.PI * 2, true); sh.holes.push(p); }); return sh;
  }
  // a cross-section [[z, y], ...] pushed out along local X, centred on x = cx. holes: [[z, y, radius], ...]
  function sect(g, pts, cx, len, col, edge, holes) {
    var geo = new T.ExtrudeGeometry(shape(pts, holes), { depth: len * S, bevelEnabled: false, curveSegments: 14 }); geo.translate(0, 0, -len * S / 2); geo.rotateY(Math.PI / 2);
    var m = mesh(g, geo, col, edge); m.position.x = cx * S; return m;
  }
  function helix(g, r, len, pitch, tube, col, phase) {
    var pts = [], n = Math.max(12, Math.ceil(Math.abs(len / pitch) * 10)), i, a;
    for (i = 0; i <= n; i++) { a = 2 * Math.PI * (i / n) * len / pitch + (phase || 0); pts.push(new T.Vector3((-len / 2 + (i / n) * len) * S, r * S * Math.cos(a), r * S * Math.sin(a))); }
    return mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, tube * S, 5, false), col, false);
  }
  // a square with cut-off corners, for motor bodies
  function chamfer(h, c) { return [[-h + c, -h], [h - c, -h], [h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c]]; }
  // a circle of radius r with two flats at z = +-f, for ball nut flanges
  function flatted(r, f) { var o = [], a0 = Math.acos(f / r), i, n = 14, a; [0, Math.PI].forEach(function (b) { for (i = 0; i <= n; i++) { a = b + a0 + (Math.PI - 2 * a0) * i / n; o.push([r * Math.cos(a), r * Math.sin(a)]); } }); return o; }
  function done(g) { return CNC.fuse(T, g); }

  /* Helpers that work directly in machine millimetres: X to the right, Y to the back, Z up. */
  // a block given by its limits
  function slab(g, x0, x1, y0, y1, z0, z1, col, edge) { return box(g, (x0 + x1) / 2, (z0 + z1) / 2, -(y0 + y1) / 2, Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0), col, edge); }
  function rod(g, ax, x, y, z, r, len, col, edge, seg) { return cyl(g, ax === 'y' ? 'z' : ax === 'z' ? 'y' : 'x', x, z, -y, r, len, col, edge, seg); }
  // an outline pushed from a to b along one machine axis. Outline points are [y, z] for 'x', [x, z] for 'y' and [x, y] for 'z'
  function prism(g, ax, pts, a, b, col, holes, edge) {
    var geo = new T.ExtrudeGeometry(shape(pts, holes), { depth: Math.abs(b - a) * S, bevelEnabled: false, curveSegments: 14 }), lo = Math.min(a, b), hi = Math.max(a, b);
    if (ax === 'x') { geo.translate(0, 0, lo * S); geo.rotateY(Math.PI / 2); } else if (ax === 'y') geo.translate(0, 0, -hi * S); else { geo.translate(0, 0, lo * S); geo.rotateX(-Math.PI / 2); }
    return mesh(g, geo, col, edge);
  }
  // a cable through a list of machine points
  function cable(g, pts, r, col) {
    var cv = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0] * S, p[2] * S, -p[1] * S); }), false, 'centripetal');
    return mesh(g, new T.TubeGeometry(cv, pts.length * 10, r * S, 8, false), col == null ? COL.cable : col, false);
  }

  function mir(s, pts) { return pts.map(function (p) { return [s * p[0], p[1]]; }); }
  var RAIL = [[-7.5, 0], [7.5, 0], [7.5, 6.5], [4.2, 9], [7.5, 11.5], [7.5, 14], [6.5, 15], [-6.5, 15], [-7.5, 14], [-7.5, 11.5], [-4.2, 9], [-7.5, 6.5]],
    BLOCK = [[-17, 4.3], [-8.3, 4.3], [-8.3, 6.6], [-5.2, 9], [-8.3, 11.4], [-8.3, 15.8], [8.3, 15.8], [8.3, 11.4], [5.2, 9], [8.3, 6.6], [8.3, 4.3], [17, 4.3], [17, 27], [16, 28], [-16, 28], [-17, 27]];
  var K = {
    COL: COL, RAIL: RAIL, BLOCK: BLOCK, box0: box, cyl0: cyl, sect0: sect, helix0: helix, slab: slab, rod: rod, prism: prism, cable: cable, done: done,
    group: function () { return new T.Group(); },
    // plain block in machine axes: sx along X, sy along Y (front to back), sz up
    box: function (sx, sy, sz, col) { var g = new T.Group(); box(g, 0, 0, 0, sx, sz, sy, col); return g; },
    // T-slot extrusion: w wide, h tall, len long, with a 6 mm slot every 20 mm on each face
    ext: function (w, h, len, col) {
      var g = new T.Group(), sh = new T.Shape(), hu = w / 2, hv = h / 2, n = 3.1, d = 5, lip = 1.8, c = 4.8, i;
      // each slot is a true T: a 6.2 mm opening, 1.8 mm lips, and a 9.6 mm wide cavity behind them for the T-nut
      function L(x, y) { sh.lineTo(x * S, y * S); }
      sh.moveTo(-hu * S, -hv * S);
      for (i = -hu + 10; i < hu; i += 20) { L(i - n, -hv); L(i - n, -hv + lip); L(i - c, -hv + lip); L(i - c, -hv + d); L(i + c, -hv + d); L(i + c, -hv + lip); L(i + n, -hv + lip); L(i + n, -hv); }
      L(hu, -hv);
      for (i = -hv + 10; i < hv; i += 20) { L(hu, i - n); L(hu - lip, i - n); L(hu - lip, i - c); L(hu - d, i - c); L(hu - d, i + c); L(hu - lip, i + c); L(hu - lip, i + n); L(hu, i + n); }
      L(hu, hv);
      for (i = hu - 10; i > -hu; i -= 20) { L(i + n, hv); L(i + n, hv - lip); L(i + c, hv - lip); L(i + c, hv - d); L(i - c, hv - d); L(i - c, hv - lip); L(i - n, hv - lip); L(i - n, hv); }
      L(-hu, hv);
      for (i = hv - 10; i > -hv; i -= 20) { L(-hu, i + n); L(-hu + lip, i + n); L(-hu + lip, i + c); L(-hu + d, i + c); L(-hu + d, i - c); L(-hu + lip, i - c); L(-hu + lip, i - n); L(-hu, i - n); }
      L(-hu, -hv);
      // the round bore down the middle of every 20 mm cell
      for (i = -hu + 10; i < hu; i += 20) for (var jv = -hv + 10; jv < hv; jv += 20) { var ho = new T.Path(); ho.absarc(i * S, jv * S, 2.1 * S, 0, Math.PI * 2, true); sh.holes.push(ho); }
      var geo = new T.ExtrudeGeometry(sh, { depth: len * S, bevelEnabled: false }); geo.translate(0, 0, -len * S / 2); geo.rotateY(Math.PI / 2);
      mesh(g, geo, col == null ? COL.alu : col); return g;
    },
    // HGR15 rail: 15 wide, 15 tall, ball grooves down both sides, a countersunk bolt every 60 mm. Origin: middle of the underside
    rail: function (len) {
      var g = new T.Group(), x; sect(g, RAIL, 0, len, COL.steel);
      for (x = -len / 2 + 20; x <= len / 2 - 10; x += 60) { cyl(g, 'y', x, 15.02, 0, 3.8, 0.3, COL.thread, false, 14); cyl(g, 'y', x, 15.12, 0, 2.7, 0.3, COL.bolt, false, 6); }
      return done(g);
    },
    // HGH15 block: wraps the rail, green end caps, red wiper seals, four bolt holes. Origin: on the underside of its rail
    block: function (o) {
      var g = new T.Group(); o = o || {};
      sect(g, BLOCK, 0, 40, COL.block);
      [-1, 1].forEach(function (s) { sect(g, BLOCK, s * 24, 8, COL.block2); sect(g, BLOCK, s * 28.8, 1.6, COL.seal, false); [-11.5, 11.5].forEach(function (z) { cyl(g, 'x', s * 29.8, 21, z, 1.7, 0.5, COL.bolt, false, 8); }); });
      [[-13, -13], [13, -13], [-13, 13], [13, 13]].forEach(function (p) { cyl(g, 'y', p[0], 28.05, p[1], 2.4, 0.3, COL.bolt, false, 10); });
      cyl(g, 'x', 31.5, 21, 0, 2.2, 4, COL.brass, false, 6); cyl(g, 'x', 34.3, 21, 0, 1.5, 2.4, COL.brass, false, 8);
      if (o.balls) [[-6.3, 7.4], [6.3, 7.4], [-6.3, 10.6], [6.3, 10.6]].forEach(function (b) { cyl(g, 'x', 0, b[1], b[0], 1.25, 59.6, COL.ball, false, 8); });
      return done(g);
    },
    // SFU1605 ball screw: 16 mm across, one thread turn every 5 mm. Origin: its middle.
    // o.ends = [a, b]: plain machined lengths left at the -X (floating) end and the +X (motor) end, 12 mm across where the bearings sit and 10 mm for the coupler
    screw: function (len, o) {
      var g = new T.Group(); o = o || {}; var e = o.ends || [0, 0], x0 = -len / 2 + e[0], x1 = len / 2 - e[1], L = x1 - x0, m = (x0 + x1) / 2, r = o.lead ? 5.4 : 6.4, jr = o.lead ? 5 : 6;
      cyl(g, 'x', m, 0, 0, r, L, COL.steel, false);
      helix(g, o.lead ? 6.6 : 7.6, L - (o.ends ? 4 : 24), o.pitch || 5, o.lead ? 1.5 : 1.0, COL.thread).position.x = m * S;
      if (e[0]) cyl(g, 'x', x0 - e[0] / 2, 0, 0, jr - 1, e[0], COL.steel, false);
      if (e[1]) { var t = Math.min(22, e[1] / 2); cyl(g, 'x', x1 + (e[1] - t) / 2, 0, 0, jr, e[1] - t, COL.steel, false); cyl(g, 'x', len / 2 - t / 2, 0, 0, 5, t, COL.steel, false); }
      return done(g);
    },
    // SFU1605 ball nut: 28 mm body, 48 mm flange with two flats 40 mm apart so it can sit close to a beam. The flats face local Z.
    // Origin: 16 mm behind the flange, on the axis; the flange is at the -X end
    nut: function (o) {
      var g = new T.Group(), i, a; o = o || {};
      if (o.lead) { cyl(g, 'x', 0, 0, 0, 12, 26, 0xb8792e); cyl(g, 'x', -16, 0, 0, 20, 6, 0xb8792e); return done(g); }
      cyl(g, 'x', 4, 0, 0, 14, 40, COL.steel); sect(g, flatted(24, 20), -21, 10, COL.steel); cyl(g, 'x', 24.1, 0, 0, 11, 0.6, COL.bolt, false); cyl(g, 'x', -26.1, 0, 0, 10, 0.4, COL.bolt, false);
      for (i = 0; i < 6; i++) { a = i * Math.PI / 3 + Math.PI / 6; cyl(g, 'x', -27, 19 * Math.sin(a), 19 * Math.cos(a) * 0.87, 3.6, 2.4, COL.bolt, false, 12); }
      cyl(g, 'y', -21, 24.5, 0, 2, 3, COL.brass, false, 8);
      return done(g);
    },
    // NEMA 23 stepper (57 mm square, 76 mm long). Origin: the middle of its mounting face; the shaft points along +X
    motor: function (len) {
      var g = new T.Group(), sq = chamfer(28.2, 5), i; len = len || 76;
      sect(g, sq, -4, 8, COL.alu2); sect(g, chamfer(28.2, 7), -len / 2, len - 20, COL.motor); sect(g, sq, -len + 6, 12, COL.alu2);
      for (i = -len + 18; i < -12; i += 9) sect(g, chamfer(28.35, 7), i, 0.8, 0x3d444c, false);
      cyl(g, 'x', 0.8, 0, 0, 19, 1.6, COL.alu2, false); cyl(g, 'x', 11, 0, 0, 4, 21, COL.steel, false, 14);
      [[-23.5, -23.5], [23.5, -23.5], [-23.5, 23.5], [23.5, 23.5]].forEach(function (p) { cyl(g, 'x', 0.4, p[0], p[1], 2.6, 1, COL.bolt, false, 10); cyl(g, 'x', -len - 0.2, p[0], p[1], 3, 1, COL.bolt, false, 10); });
      box(g, -len + 10, 30.5, 0, 14, 6, 18, COL.bolt, false);
      return done(g);
    },
    // flexible shaft coupler, 20 mm across and 30 mm long: two clamp hubs with a red spider between. Origin: its middle
    coupler: function () {
      var g = new T.Group(); [-1, 1].forEach(function (s) {
        cyl(g, 'x', s * 9.5, 0, 0, 10, 11, COL.alu); box(g, s * 9.5, 7.6, 0, 11.2, 5.2, 0.9, COL.bolt, false); cyl(g, 'z', s * 10, 5.6, 7.6, 2, 3.4, COL.bolt, false, 10);
        [0.6, 2.7, 4.8].forEach(function (a) { var m = box(g, s * 2.6, 7.4 * Math.cos(a), 7.4 * Math.sin(a), 4.4, 4.6, 6, COL.alu2, false); m.rotation.x = a; });
      });
      cyl(g, 'x', 0, 0, 0, 9.3, 7.6, COL.seal, false); return done(g);
    },
    // Fixed-end screw support: a printed block with an angular contact bearing pair inside, a lid that clamps the pair, and the lock nut on the screw.
    // The motor end is +X. Origin: on the screw axis. o.off: axis height above the mounting face, o.over: height beyond the axis, o.w: width, o.t: thickness
    bk: function (o) {
      o = o || {}; var g = new T.Group(), off = o.off || 25, ov = o.over || 26, w = (o.w || 60) / 2, t = o.t || 38, i, pts = [[-w, -off], [w, -off], [w, ov - 9], [w - 9, ov], [-w + 9, ov], [-w, ov - 9]];
      sect(g, pts, -2.5, t - 5, COL.part, true, [[0, 0, 10]]); cyl(g, 'x', t / 2 - 5.2, 0, 0, 14, 0.8, COL.steel, false); cyl(g, 'x', t / 2 - 5.3, 0, 0, 10.4, 1.2, COL.alu, false);
      var lr = Math.min(ov, w, 22), lid = []; for (i = 0; i < 8; i++) lid.push([lr * Math.cos(i * Math.PI / 4 + Math.PI / 8) / Math.cos(Math.PI / 8), lr * Math.sin(i * Math.PI / 4 + Math.PI / 8) / Math.cos(Math.PI / 8)]);
      sect(g, lid, t / 2 - 2.5, 5, COL.part2, true, [[0, 0, 11]]);
      for (i = 0; i < 4; i++) cyl(g, 'x', t / 2 + 0.7, (lr - 4.6) * Math.sin(i * Math.PI / 2 + 0.785) * 1.12, (lr - 4.6) * Math.cos(i * Math.PI / 2 + 0.785) * 1.12, 2.7, 1.8, COL.bolt, false, 10);
      cyl(g, 'x', t / 2 + 2, 0, 0, 9.6, 8, COL.steel, true, 6); // the FM12 lock nut
      var bz = Math.min(w - 7, 22); if (ov > 14) [-bz, bz].forEach(function (z) { [-t / 4 - 1, t / 4 - 3].forEach(function (x) { cyl(g, 'y', x, ov - (Math.abs(z) > w - 9 ? 3 : 0), z, 3.4, 1.4, COL.bolt, false, 12); }); });
      return done(g);
    },
    // Floating-end support: a thinner printed block with one plain ball bearing the screw can slide in
    bf: function (o) {
      o = o || {}; var g = new T.Group(), off = o.off || 25, ov = o.over || 26, w = (o.w || 60) / 2, t = o.t || 20;
      sect(g, [[-w, -off], [w, -off], [w, ov - 9], [w - 9, ov], [-w + 9, ov], [-w, ov - 9]], 0, t, COL.part, true, [[0, 0, 13]]);
      [-1, 1].forEach(function (s) { cyl(g, 'x', s * (t / 2 - 5), 0, 0, 13, 8.6, COL.steel, false); cyl(g, 'x', s * (t / 2 - 0.9), 0, 0, 10.6, 0.8, COL.bolt, false); cyl(g, 'x', s * (t / 2 - 0.8), 0, 0, 7.4, 1, COL.alu, false); });
      var bz = Math.min(w - 7, 22); [-bz, bz].forEach(function (z) { cyl(g, 'y', 0, ov, z, 3.4, 1.4, COL.bolt, false, 12); });
      return done(g);
    },
    // a cutting bit standing upright with its tip at the origin
    bit: function (len, r, col) {
      var g = new T.Group(), fl = Math.min(len - 6, 26), h; len = len || 48; r = r || 3;
      cyl(g, 'y', 0, len - (len - fl) / 2, 0, r, len - fl, col || COL.bit, false, 14); cyl(g, 'y', 0, fl / 2, 0, r * 0.62, fl, col || COL.bit, false, 12);
      [0, Math.PI].forEach(function (ph) { h = helix(g, r * 0.8, fl - 1, 14, r * 0.3, COL.bolt, ph); h.rotation.z = Math.PI / 2; h.position.y = fl / 2 * S; });
      g.children.forEach(function (m) { m.userData.sub = 'bit'; }); return done(g);
    },
    // 65 mm VFD spindle standing upright. Origin: the tip of a 48 mm bit (or where that tip would be)
    spindle: function (o) {
      var g = new T.Group(), r = 32.5, i, a; o = o || {};
      cyl(g, 'y', 0, 180, 0, r, 210, COL.spin, true, 40); cyl(g, 'y', 0, 290, 0, r - 2, 10, COL.bolt, false, 40); cyl(g, 'y', 0, 296, 0, 20, 3, COL.alu2, false);
      for (i = 0; i < 10; i++) { a = i * Math.PI / 5; box(g, 25 * Math.cos(a), 295.2, 25 * Math.sin(a), 6, 0.8, 6, 0x59636e, false); }
      cyl(g, 'y', 10, 304, 0, 8, 14, COL.alu2, false, 18); cyl(g, 'y', 10, 314, 0, 6, 8, COL.bolt, false, 14); // screw-on power plug
      cyl(g, 'y', 0, 69, 0, 24, 12, COL.alu2, false); cyl(g, 'y', 0, 53, 0, 10.5, 18, COL.bolt, true, 6); cyl(g, 'y', 0, 45, 0, 8, 4, COL.steel, false, 16);
      [100, 108, 116, 244, 252, 260].forEach(function (y) { cyl(g, 'y', 0, y, 0, r + 0.3, 1.2, 0x7d8894, false, 40); });
      done(g); if (o.bit !== false) g.add.apply(g, K.bit(48, 3).children.slice());
      g.userData.tip = true; return g;
    },
    // trim router with a 65 mm aluminium motor housing, the size the maker's Z axis is drawn for. Origin: the tip of a 48 mm bit
    router: function (o) {
      var g = new T.Group(), r = 32.5, i, a; o = o || {};
      cyl(g, 'y', 0, 116, 0, r, 112, COL.alu, true, 40); // plain cylinder held by the clamp
      cyl(g, 'y', 0, 57, 0, 15, 8, COL.steel, false); cyl(g, 'y', 0, 46, 0, 9.5, 16, COL.steel, true, 6); cyl(g, 'y', 0, 37, 0, 7, 4, COL.steel, false, 16);
      for (i = 0; i < 12; i++) { a = i * Math.PI / 6; cyl(g, 'y', 24 * Math.cos(a), 59.8, 24 * Math.sin(a), 2.6, 0.8, COL.bolt, false, 8); } // cooling air holes
      box(g, r - 0.4, 116, 0, 1.6, 100, 7, COL.steel, false); // the rack that a hand-held base would grip
      cyl(g, 'y', 0, 179, 0, 35, 14, COL.router, true, 40); cyl(g, 'y', 0, 204, 0, 33.5, 36, COL.router, true, 40); cyl(g, 'y', 0, 226, 0, 30, 8, COL.bolt, true, 40);
      cyl(g, 'z', 16, 206, 32, 8, 5, COL.bolt, false, 18); box(g, -14, 206, 33, 12, 18, 3, COL.bolt, false); // speed dial and switch
      for (i = -2; i <= 2; i++) box(g, 33.4, 204 + i * 6, 0, 1.4, 2.4, 22, COL.bolt, false);
      cyl(g, 'y', 0, 234, -16, 5, 14, COL.bolt, false, 14);
      done(g); if (o.bit !== false) g.add.apply(g, K.bit(48, 3).children.slice());
      g.userData.tip = true; return g;
    },
    // clamp that holds a 65 mm router or spindle: two printed halves pulled together by three bolts a side.
    // Machine axes. Origin: on the tool axis, halfway up. h = height, back = distance from the axis to the flat back face
    clamp: function (h, back) {
      var g = new T.Group(), r = 32.7, i, a, bk = [[-59, back || 40], [59, back || 40], [59, 1]], fr = [[59, -1], [59, -16], [38, -46], [-38, -46], [-59, -16], [-59, -1]];
      for (i = 0; i <= 18; i++) { a = i * Math.PI / 18; bk.push([r * Math.cos(a), Math.max(1, r * Math.sin(a))]); } bk.push([-59, 1]);
      for (i = 0; i <= 18; i++) { a = Math.PI + i * Math.PI / 18; fr.push([r * Math.cos(a), Math.min(-1, r * Math.sin(a))]); }
      prism(g, 'z', bk, -h / 2, h / 2, COL.part); prism(g, 'z', fr, -h / 2, h / 2, COL.part2);
      [-1, 1].forEach(function (s) { [-h / 2 + 10, 0, h / 2 - 10].forEach(function (z) { rod(g, 'y', s * 48, -25, z, 4.4, 14, COL.bolt, false, 12); }); });
      return done(g);
    },
    // cast corner bracket for 20-series bar (28 x 28 x 20): two legs, two side walls, one M5 bolt per leg. Origin: the inside corner, legs along local X and Y
    bracket: function () {
      var g = new T.Group();
      box(g, 14, 1.6, 0, 28, 3.2, 18, COL.bracket); box(g, 1.6, 14, 0, 3.2, 28, 18, COL.bracket);
      [-8, 8].forEach(function (z) { var m = mesh(g, new T.ExtrudeGeometry(shape([[3, 3], [26, 3], [26, 5.5], [5.5, 26], [3, 26]]), { depth: 2 * S, bevelEnabled: false }), COL.bracket); m.position.z = (z - 1) * S; });
      cyl(g, 'y', 15, 4.6, 0, 4.7, 2.8, COL.bolt, false, 14); cyl(g, 'x', 4.6, 15, 0, 4.7, 2.8, COL.bolt, false, 14);
      return done(g);
    },
    // flat triangular connector for the end of a joint, 3 mm steel. Origin: the outside corner, legs along local X and Y, outer face +Z
    tri: function () {
      var g = new T.Group(), m = mesh(g, new T.ExtrudeGeometry(shape([[1, 1], [58, 1], [58, 19], [19, 58], [1, 58]]), { depth: 3 * S, bevelEnabled: false }), COL.bracket);
      m.position.z = 0; [[10, 10], [30, 10], [50, 10], [10, 30], [10, 50]].forEach(function (p) { cyl(g, 'z', p[0], p[1], 4.2, 4.6, 2.6, COL.bolt, false, 12); }); return done(g);
    },
    // lever switch with a roller (the kit's V-156-1C25 type). The lever is on the +Y side
    limit: function () {
      var g = new T.Group(); box(g, 0, 0, 0, 28, 16, 10, COL.sw); [-11, 11].forEach(function (x) { cyl(g, 'z', x, -4.5, 0, 2, 10.6, COL.bolt, false, 10); });
      box(g, -3, 8.8, 0, 3, 1.8, 4, COL.seal, false); var l = box(g, 1, 10.6, 0, 25, 0.8, 4.4, COL.alu2, false); l.rotation.z = 0.06; cyl(g, 'z', 12, 13.2, 0, 3, 4.4, COL.bolt, false, 14); box(g, -12.4, 9.4, 0, 1.2, 3, 4.4, COL.alu2, false);
      [-9, 0, 9].forEach(function (x) { box(g, x, -10, 0, 1, 5, 5, COL.brass, false); }); return done(g);
    },
    // cable chain (drag chain): hinged plastic links that carry the cables. One end is fixed, the other follows the moving part,
    // and the spare length rolls over in a U-shaped loop. Local frame: X along the travel, Y from the fixed run up to the moving run.
    // o.len = chain length, o.R = loop radius, o.w = width, o.F = where the fixed end is. Call obj.userData.setEnd(m) with the moving end's position.
    chain: function (o) {
      var g = new T.Group(), pitch = o.pitch || 24, n = Math.round(o.len / pitch), R = o.R, hw = o.w / 2, sets = [], M4 = new T.Matrix4(), Q = new T.Quaternion(), Zv = new T.Vector3(0, 0, 1), P = new T.Vector3(), ONE = new T.Vector3(1, 1, 1);
      // one link: two side cheeks, a cover on each face, a round hinge boss. All links share it as one instanced mesh
      var l = new T.Group();
      [-1, 1].forEach(function (s) { box(l, 0, 0, s * (hw - 1.5), pitch * 0.94, 19, 3, COL.cable); cyl(l, 'z', pitch / 2, 0, s * (hw - 0.6), 8, 2.4, 0x3d444c, false, 14); });
      box(l, 0, 9.6, 0, pitch * 0.66, 2.6, o.w - 1, 0x3d444c); box(l, 0, -9.6, 0, pitch * 0.66, 2.6, o.w - 1, 0x3d444c);
      done(l); l.children.slice().forEach(function (m) { var q = new T.InstancedMesh(m.geometry, m.material, n); q.frustumCulled = false; q.userData.edge = false; g.add(q); sets.push(q); });
      g.userData.live = true;
      g.userData.setEnd = function (m) {
        var b = (n * pitch - Math.PI * R + o.F + m) / 2, L1 = b - o.F, arc = Math.PI * R, j, d, x, y, a;
        for (j = 0; j < n; j++) {
          d = (j + 0.5) * pitch;
          if (d < L1) { x = o.F + d; y = 0; a = 0; } else if (d < L1 + arc) { a = (d - L1) / R; x = b + R * Math.sin(a); y = R - R * Math.cos(a); } else { x = b - (d - L1 - arc); y = 2 * R; a = Math.PI; }
          M4.compose(P.set(x * S, y * S, 0), Q.setFromAxisAngle(Zv, a), ONE); sets.forEach(function (q) { q.setMatrixAt(j, M4); });
        }
        sets.forEach(function (q) { q.instanceMatrix.needsUpdate = true; });
      };
      g.userData.setEnd(o.F); return g;
    },
    /* The printed parts at the ends of the gantry, drawn where they sit on the machine (see CNC.GEO). s = -1 for the left side, 1 for the right. */
    // wedge-shaped bracket: bolts down onto two rail blocks and carries the end of the gantry beam
    foot: function (s) {
      var g = new T.Group(); prism(g, 'x', [[-67, 108], [73, 108], [73, 169], [33, 169], [-67, 134]], s * 692, s * 750, COL.part);
      [-32, -58].forEach(function (y) { [702, 718].forEach(function (x) { rod(g, 'z', s * x, y, 147 + (y + 32) * 0.35, 4.6, 6, COL.bolt, false, 12); }); });
      return done(g);
    },
    // plate on the outside of the upright, reaching down past the beam to a housing that the Y ball nut bolts to
    nutPlate: function (s) {
      var g = new T.Group(); prism(g, 'x', [[-22, 12], [19, 12], [19, 50], [73, 91], [73, 128], [-22, 128]], s * 770, s * 780, COL.part);
      prism(g, 'y', mir(s, [[723, 26], [770, 26], [770, 74], [723, 74]]), -22, 19, COL.part, [[s * 741, 50, 14.2]]);
      [-10, 14, 38, 62].forEach(function (y) { [98, 118].forEach(function (z) { rod(g, 'x', s * 781.4, y, z, 4.6, 2.8, COL.bolt, false, 12); }); });
      return done(g);
    },
    // housing a ball nut bolts to: the nut body passes through it and the flange sits against its face. Origin: the nut's. top = height above the axis
    nutHouse: function (top) {
      var g = new T.Group(); prism(g, 'x', [[-26, -24], [26, -24], [26, top], [-26, top]], -16, 6, COL.part, [[0, 0, 14.2]]); return done(g);
    },
    // Y motor mount: a plate for the motor face on two wedge-shaped arms, bolted to the end of the beam
    yMount: function (s) {
      var g = new T.Group(); prism(g, 'y', mir(s, [[712, 20], [771, 20], [771, 80], [712, 80]]), 727, 741, COL.part, [[s * 741, 50, 19.2]]);
      [[19, 27], [75, 83]].forEach(function (z) { prism(g, 'z', mir(s, [[720.5, 689], [732, 689], [771, 727], [771, 741], [720.5, 741]]), z[0], z[1], COL.part); });
      return done(g);
    },
    // put a part somewhere: pos is [x, y, z] in machine millimetres, len and up are machine directions such as '+y' or '-z'
    at: function (obj, pos, len, up) {
      function V(d) { var s = d.charAt(0) === '-' ? -1 : 1, a = d.charAt(d.length - 1); return a === 'x' ? new T.Vector3(s, 0, 0) : a === 'y' ? new T.Vector3(0, 0, -s) : new T.Vector3(0, s, 0); }
      var l = V(len || '+x'), u = V(up || '+z'), w = new T.Vector3().crossVectors(l, u);
      obj.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(l, u, w)); obj.position.set(pos[0] * S, pos[2] * S, -pos[1] * S); return obj;
    }
  };
  return K;
};

/* Where things are on the assembled machine, in millimetres. X is measured from the middle of the gantry, Y from the middle of the
   base (front is negative) and Z from the floor. Every bench and the main model use these, so change them here only. */
CNC.GEO = {
  work: 1220,          // cutting area, X and Y
  x0: -610, y0: -700,  // machine position of work X0 Y0, the front-left corner of the cutting area
  tableZ: 76,          // top of the spoilboard
  tipZ: 182,           // bit tip with Z at the top of its travel
  toolY: -100,         // the bit is this far in front of the gantry's own zero (the middle of its Y rail blocks)
  yBeam: 710, yScrew: 741, xScrewZ: 229, beamTop: 289
};
CNC.GEO.lift = CNC.GEO.tipZ - CNC.GEO.tableZ; // free height under a fully raised bit
CNC.GEO.wx = function (X) { return CNC.GEO.x0 + X; };
CNC.GEO.wy = function (Y) { return CNC.GEO.y0 + Y; };

/* The whole machine, built from the kit. put(part, group, object, step) receives every part;
   group is 'base', 'gantry', 'car' (X carriage) or 'zs' (Z slide). Positions are the machine millimetres described above. */
CNC.assemble = function (K, put) {
  var C = K.COL, st = 1, G = CNC.GEO, SIDES = [-1, 1];
  function P(part, g, obj, pos, len, up) { put(part, g, K.at(obj, pos || [0, 0, 0], len, up), st); return obj; }
  // a printed part drawn straight in machine millimetres
  function D(part, g, draw) { var o = K.group(); draw(o); return P(part, g, K.done(o)); }
  var YB = G.yBeam, YS = G.yScrew, XZ = G.xScrewZ, XY = 19.5;

  // 1 base frame: two 2080 beams on edge, four 2040 cross members, corner brackets at every joint
  SIDES.forEach(function (s) { P('ybeam', 'base', K.ext(20, 80, 1400), [s * YB, 0, 40], '+y'); });
  [-680, -227, 227, 680].forEach(function (y) {
    P('cross', 'base', K.ext(20, 40, 1400), [0, y, 20], '+x');
    SIDES.forEach(function (sx) { SIDES.forEach(function (sy) { if (y + sy * 30 < 700 && y + sy * 30 > -700) P('cross', 'base', K.bracket(), [sx * 700, y + sy * 10, 20], sx > 0 ? '-x' : '+x', sy > 0 ? '+y' : '-y'); }); });
  });

  // 2 Y rails and blocks
  st = 2;
  SIDES.forEach(function (s) { P('rail', 'base', K.rail(1400), [s * YB, 0, 80], '+y'); [-45, 45].forEach(function (dy) { P('block', 'gantry', K.block(), [s * YB, dy, 80], '+y'); }); });

  // 3 Y ball screws on the outer faces, floating end at the front, fixed end at the back
  st = 3;
  SIDES.forEach(function (s) {
    var out = s > 0 ? '+x' : '-x';
    P('screw', 'base', K.screw(1400, { ends: [22, 60] }), [s * YS, 10, 50], '+y'); P('nut', 'gantry', K.nut(), [s * YS, -6, 50], '+y', '+z');
    P('bearing', 'base', K.bf({ off: 21 }), [s * YS, -678, 50], '+y', out); P('bearing', 'base', K.bk({ off: 21 }), [s * YS, 670, 50], '+y', out);
  });

  // 4 gantry ends: printed brackets on the Y blocks, 2060 uprights, and the plates that hold the Y ball nuts
  st = 4;
  SIDES.forEach(function (s) {
    P('plate', 'gantry', K.foot(s));
    P('gantry', 'gantry', K.ext(20, 60, 200), [s * 760, 63, 189], '+z', '+y');
    P('gantry', 'gantry', K.ext(20, 40, 100), [s * 760, -17, 108], '+y', '+z');
    P('plate', 'gantry', K.nutPlate(s));
  });

  // 5 gantry beam: 2060 flat, 2080 upright, 2060 flat (front is -Y)
  st = 5;
  P('gantry', 'gantry', K.ext(60, 20, 1500), [0, 63, 179]); P('gantry', 'gantry', K.ext(20, 80, 1500), [0, 63, XZ]); P('gantry', 'gantry', K.ext(60, 20, 1500), [0, 63, 279]);
  [-3, -2, -1, 0, 1, 2, 3].forEach(function (i) { [['+y', 73], ['-y', 53]].forEach(function (f) { P('gantry', 'gantry', K.bracket(), [i * 225, f[1], 189], f[0], '+z'); P('gantry', 'gantry', K.bracket(), [i * 225, f[1], 269], f[0], '-z'); }); });
  SIDES.forEach(function (s) { P('gantry', 'gantry', K.tri(), [s * 770, 93, 289], s > 0 ? '-x' : '-z', s > 0 ? '-z' : '+x'); P('gantry', 'gantry', K.tri(), [s * 770, 93, 169], s > 0 ? '+z' : '+x', s > 0 ? '-x' : '+z'); });

  // 6 X rails on the front edges of the two 2060s, X ball screw between them (motor and fixed end on the left)
  st = 6;
  [179, 279].forEach(function (z) { P('rail', 'gantry', K.rail(1400), [0, 33, z], '+x', '-y'); [-38, 38].forEach(function (dx) { P('block', 'car', K.block(), [dx, 33, z], '+x', '-y'); }); });
  P('screw', 'gantry', K.screw(1400, { ends: [22, 60] }), [-46, XY, XZ], '-x', '+z'); P('nut', 'car', K.nut(), [-5, XY, XZ], '+x', '-y');
  P('bearing', 'gantry', K.bk({ off: 33.5, t: 32 }), [-706, XY, XZ], '-x', '-y'); P('bearing', 'gantry', K.bf({ off: 33.5, t: 16 }), [646, XY, XZ], '-x', '-y');

  // 7 X carriage plate and Z axis
  st = 7;
  D('zaxis', 'car', function (g) {
    K.slab(g, -65.5, 65.5, -12, 5, 159, 459, C.part); K.prism(g, 'x', [[5, 204], [46, 204], [46, 254], [5, 254]], -21, 20, C.part, [[XY, XZ, 14.2]]);
    [179, 279].forEach(function (z) { [-51, -25, 25, 51].forEach(function (x) { [-13, 13].forEach(function (d) { if (Math.abs(x) === 25 || Math.abs(x) === 51) K.rod(g, 'y', x, -12.6, z + d, 3.8, 1.4, C.bolt, false, 12); }); }); });
  });
  SIDES.forEach(function (s) { P('rail', 'car', K.rail(300), [s * 43, -12, 309], '+z', '-y'); [326, 406].forEach(function (z) { P('block', 'zs', K.block(), [s * 43, -12, z], '+z', '-y'); }); });
  P('screw', 'car', K.screw(292, { ends: [6, 60] }), [0, -34, 306], '+z', '-y'); P('nut', 'zs', K.nut(), [0, -34, 316], '+z', '+x'); P('bearing', 'car', K.bk({ off: 22, over: 15, w: 50, t: 31 }), [0, -34, 421.5], '+z', '-y');
  D('zaxis', 'zs', function (g) {
    // slide plate, thinner behind the top so it clears the bearing block when it is fully raised
    K.slab(g, -63.5, 63.5, -60, -40, 288, 394, C.part); K.slab(g, -63.5, 63.5, -60, -52, 394, 444, C.part); SIDES.forEach(function (s) { K.slab(g, s * 28, s * 63.5, -52, -40, 394, 444, C.part); });
    K.prism(g, 'z', [[-25, -40], [25, -40], [25, -17], [-25, -17]], 300, 330, C.part, [[0, -34, 0.1]]);
    [326, 406].forEach(function (z) { SIDES.forEach(function (s) { [-13, 13].forEach(function (a) { [-13, 13].forEach(function (b) { K.rod(g, 'y', s * 43 + a, -60.7, z + b, 3.8, 1.4, C.bolt, false, 12); }); }); }); });
  });
  P('zaxis', 'zs', K.clamp(60), [0, G.toolY, 320]);

  // 8 motors, their printed mounts, and couplers
  st = 8;
  SIDES.forEach(function (s) {
    P('coupler', 'base', K.coupler(), [s * YS, 711, 50], '+y');
    P('mount', 'base', K.yMount(s));
    P('motor', 'base', K.motor(), [s * YS, 741, 50], '-y');
  });
  P('coupler', 'gantry', K.coupler(), [-750, XY, XZ], '-x');
  D('mount', 'gantry', function (g) {
    K.prism(g, 'x', [[-11, 197], [93, 197], [93, 261], [-11, 261]], -782, -770, C.part, [[XY, XZ, 19.2]]);
    [56, 84].forEach(function (y) { [208, 250].forEach(function (z) { K.rod(g, 'x', -783.4, y, z, 4.6, 2.8, C.bolt, false, 12); }); });
  });
  P('motor', 'gantry', K.motor(), [-782, XY, XZ], '+x');
  P('coupler', 'car', K.coupler(), [0, -34, 458], '+z', '-y');
  D('mount', 'car', function (g) {
    K.prism(g, 'z', [[-31, -64], [31, -64], [31, 5], [-31, 5]], 479, 489, C.part, [[0, -34, 19.2]]);
    SIDES.forEach(function (s) { K.prism(g, 'x', [[-12, 440], [5, 440], [5, 479], [-60, 479], [-60, 474], [-34, 459], [-12, 459]], s * 24, s * 31, C.part); }); K.slab(g, -31, 31, -4, 5, 459, 479, C.part);
  });
  P('motor', 'car', K.motor(), [0, -34, 489], '-z', '+y');

  // 9 table: a base board between the beams and a replaceable spoilboard with a grid of clamping holes on top
  st = 9;
  D('spoil', 'base', function (g) { K.slab(g, -699, 699, -700, 700, 40, 58, C.mdf2); });
  D('spoil', 'base', function (g) {
    K.slab(g, -625, 625, -700, 520, 58, G.tableZ, C.mdf);
    for (var x = -600; x <= 600; x += 75) for (var y = -675; y <= 510; y += 75) K.rod(g, 'z', x, y, G.tableZ + 0.1, 4.5, 0.4, C.hole, false, 8);
  });

  // 10 the cutting motor: a trim router in the 65 mm clamp
  st = 10;
  P('spindle', 'zs', K.router(), [0, G.toolY, G.tipZ], '+x', '+z');

  // 11 switches, cable chains and cables
  st = 11;
  P('limit', 'gantry', K.limit(), [-700, -2, 304], '+z', '+x');           // X: pressed by the carriage plate at the left end
  D('limit', 'gantry', function (g) { K.slab(g, -716, -709, -10, 62, 289, 318, C.part); K.slab(g, -716, -690, 34, 62, 289, 294, C.part); });
  P('limit', 'car', K.limit(), [-80, -36, 392], '+y', '-z');              // Z: pressed by a tab on the slide at the top
  D('limit', 'car', function (g) { K.slab(g, -88, -65.5, -12, -5, 384, 402, C.part); K.slab(g, -88, -73, -50, -5, 399, 404, C.part); });
  D('limit', 'zs', function (g) { K.slab(g, -86, -63.5, -58, -41, 368, 377, C.part); });
  P('limit', 'base', K.limit(), [-775, 654.5, 48], '+z', '-y');           // Y: pressed by the left nut plate at the back
  D('limit', 'base', function (g) { K.slab(g, -782, -767, 662, 669, 30, 66, C.part); });
  // the Y chain runs along the floor beside the left beam, the X chain rides on top of the gantry
  var cy = P('chain', 'base', K.chain({ len: 1440, R: 71, w: 40, F: -551 }), [-808, 0, 13], '-y', '+z');
  D('chain', 'base', function (g) { K.slab(g, -828, -720, 548, 574, 0, 3, C.alu2); K.slab(g, -728, -720, 548, 574, 0, 34, C.alu2); });
  D('chain', 'gantry', function (g) { K.slab(g, -828, -782, 20, 72, 167, 172, C.part); K.prism(g, 'y', [[-794, 172], [-782, 172], [-782, 197], [-770, 197], [-770, 208], [-794, 208]], 60, 72, C.part); });
  var cx = P('chain', 'gantry', K.chain({ len: 816, R: 43, w: 40, F: 0 }), [0, 63, 301], '+x', '+z');
  D('chain', 'car', function (g) { K.slab(g, -20, 20, 5, 84, 399, 404, C.part); K.slab(g, -20, -14, 5, 30, 380, 399, C.part); K.slab(g, 14, 20, 5, 30, 380, 399, C.part); });
  D('chain', 'gantry', function (g) { // cables from one chain to the next, and to the X motor
    [[0, 5], [9, 4], [-8, 3.4]].forEach(function (c, i) { K.cable(g, [[-806, 44, 160], [-812 + i * 4, 82, 172], [-800, 104 + c[0] * 0.4, 230], [-782, 104 + c[0] * 0.4, 280], [-740, 80 + c[0], 293.5], [-600, 70 + c[0], 293.5], [-100, 63 + c[0], 293.5], [-6, 63 + c[0], 299]], c[1]); });
    K.cable(g, [[-808, 50, 158], [-846, 40, 190], [-848, 22, 252], [-848, 20, 262]], 3.6);
  });
  D('chain', 'car', function (g) { // Z motor cable, and a free loop to the switch
    K.cable(g, [[4, 66, 388], [30, 70, 420], [34, 44, 520], [16, 8, 556], [0, -2, 555]], 3.8);
    K.cable(g, [[-6, 66, 388], [-40, 50, 412], [-72, 18, 440], [-86, -20, 424], [-84, -36, 404]], 2.4);
  });
  // call sync(yGantry, xCarriage, zSlide) with the three group offsets in millimetres whenever an axis moves
  function sync(gy, x) { cy.userData.setEnd(-gy - 40); cx.userData.setEnd(x); }
  sync(0, 0);
  return { sync: sync, steps: 11, tipZ: G.tipZ, tableZ: G.tableZ, toolY: G.toolY };
};
