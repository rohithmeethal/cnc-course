/* One shared parts kit. Every 3D model in the course builds its machine parts from here, so a rail, a motor
   or a ball screw looks the same wherever it appears. Sizes are real millimetres.
   Each part is a THREE.Group in its own local frame: length along local X, "up" along local Y, width along local Z. */
CNC.kit = function (T, S) {
  var COL = { alu: 0xc3ccd6, alu2: 0xaab4c0, steel: 0x8b97a4, thread: 0x5d6975, block: 0x3f9a63, block2: 0x2d7a4b, seal: 0xc0392b, part: 0x3a424c, mdf: 0xc9a877, motor: 0x2b3138, brass: 0xd9a441,
    sw: 0xe8590c, spin: 0x9aa5b1, bit: 0xd4a017, bolt: 0x23282e, bracket: 0xe0a82e, ball: 0xf2b400, support: 0x4a5563 };
  function mesh(g, geo, col, edge) { var m = new T.Mesh(geo, new T.MeshLambertMaterial({ color: col })); m.userData.edge = edge !== false; g.add(m); return m; }
  function box(g, cx, cy, cz, sx, sy, sz, col, edge) { var m = mesh(g, new T.BoxGeometry(sx * S, sy * S, sz * S), col, edge); m.position.set(cx * S, cy * S, cz * S); return m; }
  function cyl(g, ax, cx, cy, cz, r, len, col, edge, seg) {
    var m = mesh(g, new T.CylinderGeometry(r * S, r * S, len * S, seg || 24), col, edge); if (ax === 'x') m.rotation.z = Math.PI / 2; if (ax === 'z') m.rotation.x = Math.PI / 2; m.position.set(cx * S, cy * S, cz * S); return m;
  }
  // a cross-section [[z, y], ...] pushed out along local X, centred on x = cx
  function sect(g, pts, cx, len, col, edge) {
    var sh = new T.Shape(); pts.forEach(function (p, i) { i ? sh.lineTo(p[0] * S, p[1] * S) : sh.moveTo(p[0] * S, p[1] * S); });
    var geo = new T.ExtrudeGeometry(sh, { depth: len * S, bevelEnabled: false }); geo.translate(0, 0, -len * S / 2); geo.rotateY(Math.PI / 2);
    var m = mesh(g, geo, col, edge); m.position.x = cx * S; return m;
  }
  function helix(g, r, len, pitch, tube, col, phase) {
    var pts = [], n = Math.max(12, Math.ceil(Math.abs(len / pitch) * 10)), i, a;
    for (i = 0; i <= n; i++) { a = 2 * Math.PI * (i / n) * len / pitch + (phase || 0); pts.push(new T.Vector3((-len / 2 + (i / n) * len) * S, r * S * Math.cos(a), r * S * Math.sin(a))); }
    return mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, tube * S, 5, false), col, false);
  }
  var RAIL = [[-7.5, 0], [7.5, 0], [7.5, 6.5], [4.2, 9], [7.5, 11.5], [7.5, 14], [6.5, 15], [-6.5, 15], [-7.5, 14], [-7.5, 11.5], [-4.2, 9], [-7.5, 6.5]],
    BLOCK = [[-17, 4.3], [-8.3, 4.3], [-8.3, 6.6], [-5.2, 9], [-8.3, 11.4], [-8.3, 15.8], [8.3, 15.8], [8.3, 11.4], [5.2, 9], [8.3, 6.6], [8.3, 4.3], [17, 4.3], [17, 28], [-17, 28]];
  var K = {
    COL: COL, RAIL: RAIL, BLOCK: BLOCK, box0: box, cyl0: cyl, sect0: sect, helix0: helix,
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
    // HGR15 rail: 15 wide, 15 tall, ball grooves down both sides, a bolt hole every 60 mm. Origin: middle of the underside
    rail: function (len) {
      var g = new T.Group(), x; sect(g, RAIL, 0, len, COL.steel);
      for (x = -len / 2 + 20; x <= len / 2 - 10; x += 60) cyl(g, 'y', x, 15.05, 0, 3.4, 0.3, COL.bolt, false, 12);
      return g;
    },
    // HGH15 block: wraps the rail, green end caps, red wiper seals, four bolt holes. Origin: on the underside of its rail
    block: function (o) {
      var g = new T.Group(); o = o || {};
      sect(g, BLOCK, 0, 40, COL.block);
      [-1, 1].forEach(function (s) { sect(g, BLOCK, s * 24, 8, COL.block2); sect(g, BLOCK, s * 28.8, 1.6, COL.seal, false); });
      [[-13, -13], [13, -13], [-13, 13], [13, 13]].forEach(function (p) { cyl(g, 'y', p[0], 28.05, p[1], 2.4, 0.3, COL.bolt, false, 10); });
      cyl(g, 'x', 32, 20, 0, 1.8, 5, COL.brass, false, 8);
      if (o.balls) [[-6.3, 7.4], [6.3, 7.4], [-6.3, 10.6], [6.3, 10.6]].forEach(function (b) { cyl(g, 'x', 0, b[1], b[0], 1.25, 59.6, COL.ball, false, 8); });
      return g;
    },
    // SFU1605 ball screw: 16 mm across, one thread turn every 5 mm. Origin: its middle
    screw: function (len, o) {
      var g = new T.Group(); o = o || {};
      cyl(g, 'x', 0, 0, 0, o.lead ? 5.4 : 6.4, len, COL.steel, false);
      helix(g, o.lead ? 6.6 : 7.6, len - 24, o.pitch || 5, o.lead ? 1.5 : 1.0, COL.thread);
      return g;
    },
    // ball nut with its bolting flange. Origin: middle of the body; the flange is at the -X end
    nut: function (o) {
      var g = new T.Group(), i, a; o = o || {};
      if (o.lead) { cyl(g, 'x', 0, 0, 0, 12, 26, 0xb8792e); cyl(g, 'x', -16, 0, 0, 20, 6, 0xb8792e); return g; }
      cyl(g, 'x', 0, 0, 0, 14, 32, COL.steel); cyl(g, 'x', -21, 0, 0, 24, 10, COL.steel);
      for (i = 0; i < 6; i++) { a = i * Math.PI / 3 + 0.52; cyl(g, 'x', -26.1, 19 * Math.cos(a), 19 * Math.sin(a), 2.6, 0.3, COL.bolt, false, 10); }
      return g;
    },
    // NEMA 23 stepper: 56 mm square. Origin: the middle of its mounting face; the shaft points along +X
    motor: function (len) {
      var g = new T.Group(); len = len || 76;
      box(g, -3, 0, 0, 6, 56.4, 56.4, COL.alu2); box(g, -len / 2, 0, 0, len - 12, 54, 54, COL.motor); box(g, -len + 3, 0, 0, 6, 56.4, 56.4, COL.alu2);
      cyl(g, 'x', 0.8, 0, 0, 19, 1.6, COL.alu2, false); cyl(g, 'x', 11, 0, 0, 4, 22, COL.steel, false, 14);
      [[-23.5, -23.5], [23.5, -23.5], [-23.5, 23.5], [23.5, 23.5]].forEach(function (p) { cyl(g, 'x', 0.6, p[0], p[1], 3.2, 1.4, COL.bolt, false, 10); });
      box(g, -len + 12, 31, 0, 14, 8, 18, COL.bolt, false);
      return g;
    },
    // flexible shaft coupler, 20 mm across and 30 mm long: two clamp hubs with a red spider between. Origin: its middle
    coupler: function () {
      var g = new T.Group(); cyl(g, 'x', -9.5, 0, 0, 10, 11, COL.alu); cyl(g, 'x', 0, 0, 0, 9.4, 8, COL.seal, false); cyl(g, 'x', 9.5, 0, 0, 10, 11, COL.alu);
      box(g, -9.5, 9.6, 0, 4, 1.6, 4, COL.bolt, false); box(g, 9.5, 9.6, 0, 4, 1.6, 4, COL.bolt, false); return g;
    },
    // BK12 fixed-end screw support. Origin: on the screw axis, which is 25 mm above the mounting face
    bk: function () {
      var g = new T.Group(); box(g, 0, -3.5, 0, 25, 43, 60, COL.support); cyl(g, 'x', 0, 0, 0, 16, 26.4, COL.alu2, false); cyl(g, 'x', 15.5, 0, 0, 11, 5, COL.bolt, false);
      [-23, 23].forEach(function (z) { cyl(g, 'y', 0, 18.1, z, 3.2, 0.3, COL.bolt, false, 10); }); return g;
    },
    // BF12 floating-end screw support
    bf: function () {
      var g = new T.Group(); box(g, 0, -3.5, 0, 20, 43, 60, COL.support); cyl(g, 'x', 0, 0, 0, 14, 21.4, COL.alu2, false);
      [-23, 23].forEach(function (z) { cyl(g, 'y', 0, 18.1, z, 3.2, 0.3, COL.bolt, false, 10); }); return g;
    },
    // a cutting bit standing upright with its tip at the origin
    bit: function (len, r, col) {
      var g = new T.Group(), fl = Math.min(len - 6, 26), h; len = len || 48; r = r || 3;
      var a = cyl(g, 'y', 0, len - (len - fl) / 2, 0, r, len - fl, col || COL.bit, false, 14), b = cyl(g, 'y', 0, fl / 2, 0, r * 0.62, fl, col || COL.bit, false, 12);
      [0, Math.PI].forEach(function (ph) { h = helix(g, r * 0.8, fl - 1, 14, r * 0.3, COL.bolt, ph); h.rotation.z = Math.PI / 2; h.position.y = fl / 2 * S; });
      a.userData.sub = b.userData.sub = 'bit'; g.children.forEach(function (m) { m.userData.sub = 'bit'; }); return g;
    },
    // 65 mm spindle standing upright. Origin: the tip of a 48 mm bit (or where that tip would be)
    spindle: function (o) {
      var g = new T.Group(), r = 32.5; o = o || {};
      cyl(g, 'y', 0, 180, 0, r, 210, COL.spin); cyl(g, 'y', 0, 290, 0, r - 2, 10, COL.bolt, false); box(g, 0, 300, 0, 22, 12, 22, COL.bolt, false);
      cyl(g, 'y', 0, 69, 0, 24, 12, COL.alu2, false); cyl(g, 'y', 0, 53, 0, 11, 18, COL.bolt, false, 8);
      [100, 108, 116, 244, 252, 260].forEach(function (y) { cyl(g, 'y', 0, y, 0, r + 0.3, 1.2, 0x7d8894, false); });
      if (o.bit !== false) { var b = K.bit(48, 3); g.add(b); }
      g.userData.tip = true; return g;
    },
    // cast corner bracket for 20-series bar: two 20 mm legs, two webs, one M5 bolt per leg. Origin: the inside corner, legs along local X and Y
    bracket: function () {
      var g = new T.Group(), m;
      box(g, 10, 1.5, 0, 20, 3, 17, COL.bracket); box(g, 1.5, 10, 0, 3, 20, 17, COL.bracket);
      [-7.5, 7.5].forEach(function (z) { m = box(g, 9, 9, z, 21, 2.4, 2, COL.bracket, false); m.rotation.z = -Math.PI / 4; });
      cyl(g, 'y', 11.5, 3.9, 0, 4.2, 1.8, COL.bolt, false, 10); cyl(g, 'x', 3.9, 11.5, 0, 4.2, 1.8, COL.bolt, false, 10);
      return g;
    },
    // limit switch: orange body with a lever and roller
    limit: function () { var g = new T.Group(); box(g, 0, 0, 0, 28, 16, 10, COL.sw); box(g, 2, 10, 0, 22, 1, 4, COL.alu2, false); cyl(g, 'z', 13, 11.5, 0, 2.2, 4, COL.bolt, false, 10); return g; },
    // cable chain (drag chain): hinged plastic links that carry the cables. One end is fixed, the other follows the moving part,
    // and the spare length rolls over in a U-shaped loop. Local frame: X along the travel, Y from the fixed run up to the moving run.
    // o.len = chain length, o.R = loop radius, o.w = width, o.F = where the fixed end is. Call obj.userData.setEnd(m) with the moving end's position.
    chain: function (o) {
      var g = new T.Group(), pitch = o.pitch || 24, n = Math.round(o.len / pitch), R = o.R, links = [], i;
      for (i = 0; i < n; i++) {
        var l = new T.Group(); box(l, 0, 0, 0, pitch * 0.86, 15, o.w, 0x2f353c); box(l, 0, 0, 0, pitch * 0.3, 15.6, o.w * 0.62, 0x596270, false);
        cyl(l, 'z', pitch / 2, 0, 0, 7.5, o.w + 1.5, 0x23282e, false, 10); g.add(l); links.push(l);
      }
      g.userData.setEnd = function (m) {
        var b = (n * pitch - Math.PI * R + o.F + m) / 2, L1 = b - o.F, arc = Math.PI * R;
        links.forEach(function (l, j) {
          var d = (j + 0.5) * pitch, x, y, a;
          if (d < L1) { x = o.F + d; y = 0; a = 0; } else if (d < L1 + arc) { a = (d - L1) / R; x = b + R * Math.sin(a); y = R - R * Math.cos(a); } else { x = b - (d - L1 - arc); y = 2 * R; a = Math.PI; }
          l.position.set(x * S, y * S, 0); l.rotation.z = a;
        });
      };
      g.userData.setEnd(o.F); return g;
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

/* The whole machine, built from the kit. put(part, group, object, step) receives every part;
   group is 'base', 'gantry', 'car' (X carriage) or 'zs' (Z slide). Positions are machine millimetres:
   X across the gantry from the middle, Y front to back from the middle, Z up from the floor. */
CNC.assemble = function (K, put) {
  var C = K.COL, st = 1;
  function P(part, g, obj, pos, len, up) { put(part, g, K.at(obj, pos, len, up), st); return obj; }
  function B(part, g, cx, cy, cz, sx, sy, sz, col) { return P(part, g, K.box(sx, sy, sz, col), [cx, cy, cz]); }
  var YS = 745, XS = -25; // screw axes sit 25 mm off the faces their end supports bolt to
  // 1 frame
  [-1, 1].forEach(function (s) { P('ybeam', 'base', K.ext(20, 80, 1400), [s * 710, 0, 40], '+y'); });
  [-680, -227, 227, 680].forEach(function (y) { P('cross', 'base', K.ext(20, 40, 1400), [0, y, 20], '+x'); });
  // corner brackets tie every cross member to both Y beams
  [-680, -227, 227, 680].forEach(function (y) { [-1, 1].forEach(function (sx) { [-1, 1].forEach(function (sy) { P('cross', 'base', K.bracket(), [sx * 700, y + sy * 10, 20], sx > 0 ? '-x' : '+x', sy > 0 ? '+y' : '-y'); }); }); });
  // 2 Y rails and blocks
  st = 2;
  [-1, 1].forEach(function (s) { P('rail', 'base', K.rail(1400), [s * 710, 0, 80], '+y'); [-45, 45].forEach(function (dy) { P('block', 'gantry', K.block(), [s * 710, dy, 80], '+y'); }); });
  // 3 Y screws, nuts and end supports
  st = 3;
  [-1, 1].forEach(function (s) {
    var out = s > 0 ? '+x' : '-x';
    P('screw', 'base', K.screw(1400), [s * YS, 0, 50], '+y'); P('screw', 'gantry', K.nut(), [s * YS, -95, 50], '-y', '+z');
    P('bearing', 'base', K.bk(), [s * YS, 685, 50], '+y', out); P('bearing', 'base', K.bf(), [s * YS, -688, 50], '+y', out);
  });
  // 4 gantry side plates, each with the bracket that the Y ball nut bolts to
  st = 4;
  [-1, 1].forEach(function (s) { B('plate', 'gantry', s * 762, 0, 175, 24, 130, 310, C.part); B('plate', 'gantry', s * 748, -61, 65, 52, 16, 86, C.part); B('plate', 'gantry', s * 730, 0, 121.5, 90, 120, 27, C.part); });
  // 5 gantry I-beam (front is -Y)
  st = 5;
  P('gantry', 'gantry', K.ext(60, 20, 1500), [0, 0, 210]); P('gantry', 'gantry', K.ext(20, 80, 1500), [0, 10, 260]); P('gantry', 'gantry', K.ext(60, 20, 1500), [0, 0, 310]);
  [-600, -300, 0, 300, 600].forEach(function (x) { P('gantry', 'gantry', K.bracket(), [x, 20, 220], '+y', '+z'); P('gantry', 'gantry', K.bracket(), [x, 20, 300], '+y', '-z'); });
  // 6 X rails, blocks, screw
  st = 6;
  [210, 310].forEach(function (zz) { P('rail', 'gantry', K.rail(1400), [0, -30, zz], '+x', '-y'); [-40, 40].forEach(function (dx) { P('block', 'car', K.block(), [dx, -30, zz], '+x', '-y'); }); });
  P('screw', 'gantry', K.screw(1400), [22, XS, 260], '+x'); P('screw', 'car', K.nut(), [51, XS, 260], '+x');
  P('bearing', 'gantry', K.bk(), [700, XS, 260], '+x', '-y'); P('bearing', 'gantry', K.bf(), [-668, XS, 260], '+x', '-y');
  // 7 X carriage and Z axis
  st = 7;
  B('zaxis', 'car', 0, -64, 330, 150, 12, 300, C.part); B('zaxis', 'car', 0, -40, 260, 50, 36, 62, C.part);
  [-48, 48].forEach(function (dx) { P('rail', 'car', K.rail(300), [dx, -70, 330], '+z', '-y'); [335, 435].forEach(function (zz) { P('block', 'zs', K.block(), [dx, -70, zz], '+z', '-y'); }); });
  P('screw', 'car', K.screw(290), [0, -84, 330], '+z', '-y'); P('bearing', 'car', K.bk(), [0, -84, 462], '+z', '-y');
  B('zaxis', 'zs', 0, -104, 370, 140, 12, 170, C.part); B('zaxis', 'zs', 0, -84, 400, 44, 28, 40, C.part); B('zaxis', 'zs', 0, -150, 330, 96, 80, 46, C.part); B('zaxis', 'zs', 0, -150, 420, 96, 80, 30, C.part);
  // 8 motors and couplers
  st = 8;
  [-1, 1].forEach(function (s) { P('coupler', 'base', K.coupler(), [s * YS, 715, 50], '+y'); B('bearing', 'base', s * YS, 734, 50, 62, 8, 62, C.part); P('motor', 'base', K.motor(), [s * YS, 738, 50], '-y'); });
  P('coupler', 'gantry', K.coupler(), [737, XS, 260], '+x'); P('motor', 'gantry', K.motor(), [774, XS, 260], '-x');
  P('coupler', 'car', K.coupler(), [0, -84, 490], '+z', '-y'); B('bearing', 'car', 0, -84, 509, 62, 62, 8, C.part); P('motor', 'car', K.motor(), [0, -84, 513], '-z', '-y');
  // 9 spoilboard
  st = 9;
  B('spoil', 'base', 0, 0, 49, 1378, 1400, 18, C.mdf);
  // 10 spindle and bit
  st = 10;
  P('spindle', 'zs', K.spindle(), [0, -150, 190], '+x', '+z');
  // 11 switches and cable chains
  st = 11;
  P('limit', 'base', K.limit(), [-710, -686, 104], '+y', '+z'); P('limit', 'gantry', K.limit(), [-712, -40, 332], '+z', '-y'); P('limit', 'car', K.limit(), [62, -78, 486], '+x', '+z');
  // Y chain lies in a tray beside the left Y beam; X chain rides on top of the gantry; Z chain hangs beside the Z plate
  var cy = P('chain', 'base', K.chain({ len: 900, R: 40, w: 36, F: -100 }), [-822, 0, 10], '+y', '+z');
  B('chain', 'base', -822, 150, 0.5, 48, 1100, 3, C.alu2); B('chain', 'gantry', -802, 0, 99, 76, 30, 6, C.part);
  var cx = P('chain', 'gantry', K.chain({ len: 768, R: 35, w: 30, F: 0 }), [0, 14, 328], '+x', '+z');
  B('chain', 'car', 0, -24, 407, 40, 100, 6, C.part);
  var cz = P('chain', 'car', K.chain({ len: 264, R: 25, w: 22, F: 330, pitch: 22 }), [-84, -64, 0], '+z', '-x');
  B('chain', 'zs', -104, -84, 379, 70, 40, 6, C.part);
  // call sync(yGantry, xCarriage, zSlide) with the three group offsets in millimetres whenever an axis moves
  function sync(gy, x, zz) { cy.userData.setEnd(gy); cx.userData.setEnd(x); cz.userData.setEnd(370 + zz); }
  sync(0, 0, 0);
  return { sync: sync, steps: 11, tipZ: 190, tableZ: 58, toolY: -150 };
};
