/* The 3D model of the HTMCNC MK2 and the views that show it. The machine itself is assembled in kit3d.js.
   Machine axes: X left-right along the gantry, Y front-back along the base, Z up. */
CNC.partInfo = {
  ybeam: { n: 'Y base beams', spec: '2 × 2080 extrusion, 1400 mm, standing on edge', what: 'The two long beams the whole gantry travels along.', why: 'Standing on edge puts 80 mm of aluminium in the direction of the load, so the beam barely sags under the gantry.' },
  cross: { n: 'Cross members', spec: '4 × 2040 extrusion, 1400 mm', what: 'They tie the two Y beams together and carry the table.', why: 'Without them the two beams could spread, twist or go out of parallel.' },
  spoil: { n: 'Table and spoilboard', spec: 'Two MDF sheets, about 18 mm each. Not in the kit', what: 'A base board fills the space between the beams. A second board on top, the spoilboard, takes the cuts, and has a grid of holes for clamps.', why: 'You need to cut all the way through a sheet without hitting the frame. When the top board is worn out you replace only that one.' },
  rail: { n: 'Linear rails', spec: 'HGR15: 4 × 1400 mm, 2 × 300 mm', what: 'Hardened steel tracks. They decide the direction each axis may move in.', why: 'A rail allows motion along its length and blocks every other motion. That is what keeps a cut straight.' },
  block: { n: 'Rail blocks', spec: '12 × HGH15 carriages, 2 per rail', what: 'Carriages full of recirculating steel balls that roll along the rail.', why: 'Rolling balls give almost no friction and almost no play at the same time.' },
  screw: { n: 'Ball screws', spec: 'SFU1605: 3 × 1400 mm, 1 × 300 mm', what: 'A threaded shaft, 5 mm of travel for every full turn. One runs beside each Y beam, one along the gantry and a short one up the Z axis.', why: 'It converts the motor\'s rotation into precise straight-line motion with very little backlash.' },
  nut: { n: 'Ball nuts', spec: '4 × SFU1605 nuts, one per screw', what: 'The nut rides along the screw as it turns. It is bolted by its flange to the part that has to move.', why: 'Every push from a motor passes through one of these nuts. Two flats on the flange let it sit close beside the beam.' },
  bearing: { n: 'Screw end supports', spec: 'Printed blocks. Fixed end: 7001 angular contact pair and FM12 lock nut. Floating end: 6000 bearing', what: 'Bearing housings that hold each end of a ball screw.', why: 'The fixed end takes all the push and pull. The floating end only stops the screw from whipping.' },
  plate: { n: 'Gantry brackets', spec: '3D printed, one set per side', what: 'A wedge-shaped bracket sits on the two Y rail blocks and carries the end of the gantry beam. A plate outside it reaches down to the Y ball nut.', why: 'This is where the Y motors\' push enters the gantry, so stiffness here matters a lot.' },
  gantry: { n: 'Gantry beam and uprights', spec: '2060 + 2080 + 2060, 1500 mm, bolted as an I-beam. Uprights: 2 × 2060, 200 mm', what: 'The bridge that spans the table and carries the X and Z axes. A short upright closes each end.', why: 'An I-beam shape resists bending both downward and front-to-back while staying light.' },
  motor: { n: 'Stepper motors', spec: '4 × NEMA 23 (57HS76), 3 A, 200 steps per turn', what: 'Motors that turn in exact small steps: two at the back for Y, one at the left end of the gantry for X, one on top for Z.', why: 'Counting steps lets the controller know the position without any sensor.' },
  mount: { n: 'Motor mounts', spec: '3D printed, 4 pieces', what: 'Each one holds a motor square to its ball screw, with room for the coupler between them.', why: 'If the mount bends, the screw waits while the motor turns, and the axis lags behind.' },
  coupler: { n: 'Shaft couplers', spec: 'D20 × L30, 8 mm to 10 mm', what: 'Short clamps that join each motor shaft to its ball screw.', why: 'They pass the torque and forgive a small misalignment between motor and screw.' },
  zaxis: { n: 'X carriage and Z axis', spec: 'Printed plates: a carriage on 4 X blocks, a slide on 4 Z blocks, and a 65 mm clamp', what: 'The carriage rides left-right on the gantry. The Z slide on it moves the cutting motor up and down.', why: 'Z sets the depth of cut. It carries the weight of the cutting motor and all the cutting force.' },
  spindle: { n: 'Router or spindle', spec: 'Not in the kit: a trim router (shown) or a VFD spindle with a 65 mm body', what: 'The motor that spins the cutting bit at 10,000 to 24,000 rpm.', why: 'The axes only position the tool. This motor does the actual cutting.' },
  bit: { n: 'Bit (end mill)', spec: 'Usually 3.175 mm or 6 mm shank', what: 'The cutter. Its shape decides what kind of cut you get.', why: 'Every dimension the machine cuts is measured from the centre and tip of this tool.' },
  limit: { n: 'Limit switches', spec: '3 lever switches in the kit', what: 'Small switches at one end of each axis: X at the left end of the gantry, Y at the back of the left beam, Z beside the top of the slide.', why: 'The machine finds its home position by touching them, and they stop it running off the end.' },
  chain: { n: 'Cable chains', spec: '3 one-metre lengths, clipped together into two runs', what: 'Chains of hinged plastic links with the motor and switch cables running inside. One run lies along the left side for Y, the other rides on top of the gantry for X. One end is bolted to the part that stays still, the other to the part that moves, and the spare length rolls along as a U-shaped loop. Jog the machine to watch them roll.', why: 'A loose cable on a moving machine snags, kinks and finally breaks inside its insulation. The chain forces every cable to bend in one gentle, fixed curve, always in the same place.' }
};

/* Shared mouse and touch handling for every 3D view.
   Mouse: drag turns, wheel zooms (after a click in the view, so the page still scrolls normally), right-drag or Shift-drag moves.
   Touch: one finger turns, two fingers pinch to zoom and slide to move. The Move button makes a plain drag move the view instead of turning it.
   o: { dist(), rotate(dx, dy, touch), zoom(factor), pan(x, y, z), start(), tap(e) } */
CNC.gestures = function (host, cam, views, o) {
  var drag = null, moved = 0, active = false, moveMode = false, pinch = null;
  var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  function panPx(dx, dy) {
    var k = 2 * o.dist() * Math.tan(cam.fov * Math.PI / 360) / Math.max(1, host.clientHeight), m = cam.matrixWorld.elements;
    o.pan((-dx * m[0] + dy * m[4]) * k, (-dx * m[1] + dy * m[5]) * k, (-dx * m[2] + dy * m[6]) * k);
  }
  var mb = el('<button type="button" aria-pressed="false" aria-label="Move mode: drag slides the view instead of turning it">Move</button>');
  mb.addEventListener('click', function (e) { e.stopPropagation(); moveMode = !moveMode; mb.setAttribute('aria-pressed', moveMode); host.style.touchAction = moveMode ? 'none' : ''; host.style.cursor = moveMode ? 'move' : ''; });
  mb.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  views.appendChild(mb);
  var hint = el('<span class="hint">' + (coarse ? 'Drag: turn · Pinch: zoom · Two fingers: move' : 'Drag: turn · Click, then scroll: zoom · Right-drag: move') + (o.tap ? ' · Tap a part' : '') + '</span>');
  host.appendChild(hint);
  // the hint fades a few seconds after the view first scrolls into sight, or as soon as the view is used
  if (window.IntersectionObserver) { var hio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { hint.classList.add('seen'); hio.disconnect(); } }, { threshold: 0.5 }); hio.observe(host); onClean(function () { hio.disconnect(); }); }
  host.addEventListener('pointerdown', function (e) {
    if (pinch) return; o.start(); active = true; moved = 0; hint.classList.add('used');
    drag = { x: e.clientX, y: e.clientY, pan: moveMode || e.button === 2 || e.button === 1 || e.shiftKey };
    try { host.setPointerCapture(e.pointerId); } catch (er) {}
  });
  host.addEventListener('pointermove', function (e) {
    if (!drag || pinch) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved += Math.abs(dx) + Math.abs(dy);
    if (drag.pan) panPx(dx, dy); else o.rotate(dx, dy, e.pointerType === 'touch');
    drag.x = e.clientX; drag.y = e.clientY;
  });
  host.addEventListener('pointerup', function (e) { if (drag && moved < 6 && !drag.pan && o.tap) o.tap(e); drag = null; });
  host.addEventListener('pointercancel', function () { drag = null; });
  host.addEventListener('pointerleave', function () { if (!drag) active = false; });
  host.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  host.addEventListener('wheel', function (e) {
    if (!active && !e.ctrlKey) return; // not clicked yet: let the page scroll. Ctrl+wheel is a trackpad pinch
    e.preventDefault(); o.start();
    var d = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    o.zoom(Math.exp(clamp(d, -120, 120) * (e.ctrlKey ? 0.01 : 0.0016)));
  }, { passive: false });
  function two(e) { var a = e.touches[0], b = e.touches[1]; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1, x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; }
  host.addEventListener('touchstart', function (e) { if (e.touches.length === 2) { e.preventDefault(); drag = null; o.start(); pinch = two(e); } }, { passive: false });
  host.addEventListener('touchmove', function (e) {
    if (!pinch || e.touches.length !== 2) return; e.preventDefault();
    var n = two(e); o.zoom(pinch.d / n.d); panPx(n.x - pinch.x, n.y - pinch.y); pinch = n;
  }, { passive: false });
  host.addEventListener('touchend', function (e) { if (e.touches.length < 2) pinch = null; });
  host.addEventListener('touchcancel', function () { pinch = null; });
};

CNC.Model = function (host, opt) {
  opt = opt || {};
  if (!window.THREE) throw new Error('3D library did not load');
  var T = THREE, S = 0.001, self = this;
  host.classList.add('m3d'); host.style.aspectRatio = opt.aspect || '16 / 11';
  var renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.appendChild(renderer.domElement);
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1.45, 0.05, 30);
  scene.add(new T.HemisphereLight(0xffffff, 0x6b7785, 0.85));
  var sun = new T.DirectionalLight(0xffffff, 0.55); sun.position.set(2, 4, 3); scene.add(sun);

  var meshes = [];
  var G = { base: new T.Group(), gantry: new T.Group(), car: new T.Group(), zs: new T.Group() };
  scene.add(G.base); scene.add(G.gantry); G.gantry.add(G.car); G.car.add(G.zs);
  // every part comes from the shared kit (kit3d.js), so it matches the close-up models elsewhere in the course
  var K = CNC.kit(T, S), GEO = CNC.GEO, sets = {};
  // pieces of one part that move together become one mesh per colour, which keeps the model quick to draw
  var INFO = CNC.assemble(K, function (part, gk, obj, st) {
    var id = gk + '|' + part + '|' + st + (obj.userData.live ? '|' + Object.keys(sets).length : ''), q = sets[id];
    if (!q) { q = sets[id] = new T.Group(); q.userData = { gk: gk, part: part, st: st }; }
    q.add(obj);
  });
  Object.keys(sets).forEach(function (id) {
    var q = sets[id], u = q.userData; CNC.fuse(T, q); G[u.gk].add(q);
    q.traverse(function (m) {
      if (!m.isMesh) return;
      Object.assign(m.userData, { part: m.userData.sub || u.part, step: u.st, base: m.material.color.getHex() });
      meshes.push(m);
    });
  });
  meshes.forEach(function (m) { if (m.userData.edge) m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry, 30), new T.LineBasicMaterial({ color: 0x1b2530, transparent: true, opacity: 0.35 }))); });
  this.maxStep = INFO.steps;

  /* axis arrows and labels at the work origin (front-left corner of the table) */
  var ax = new T.Group(); scene.add(ax);
  function sprite(txt, col) {
    var cv = document.createElement('canvas'); cv.width = cv.height = 64; var x = cv.getContext('2d');
    x.font = 'bold 46px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(txt, 32, 34);
    var sp = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), depthTest: false })); sp.scale.set(0.11, 0.11, 1); return sp;
  }
  function axis(dir, col, txt) {
    /* The axis marker stands outside the front-left corner of the frame, and is drawn over everything, so no part of the machine can hide it. */
    var o = new T.Vector3(-1.0, 0.0, 0.86), a = new T.ArrowHelper(dir, o, 0.36, col, 0.07, 0.04); ax.add(a);
    [a.line, a.cone].forEach(function (q) { q.material.depthTest = false; q.material.transparent = true; q.renderOrder = 10; });
    var sp = sprite(txt, '#' + col.toString(16).padStart(6, '0')); sp.position.copy(o).addScaledVector(dir, 0.42); ax.add(sp);
  }
  axis(new T.Vector3(1, 0, 0), 0xd43a3a, 'X'); axis(new T.Vector3(0, 0, -1), 0x23a047, 'Y'); axis(new T.Vector3(0, 1, 0), 0x2a6fdb, 'Z');
  ax.visible = !!opt.axes;

  /* tool path trace */
  var trace = null;

  /* position: x, y in 0..1220 across the cutting area, z = 0 with the bit fully raised and negative going down */
  this.pos = { x: 610, y: 500, z: -40 };
  this.setPos = function (x, y, zz) {
    self.pos = { x: x, y: y, z: zz };
    var cx = GEO.wx(x), gy = GEO.wy(y) - GEO.toolY;
    G.car.position.x = cx * S; G.gantry.position.z = -gy * S; G.zs.position.y = zz * S;
    INFO.sync(gy, cx); // cable chains follow the axes
  };

  /* highlight */
  this.highlight = function (key) {
    meshes.forEach(function (m) {
      var on = key && (Array.isArray(key) ? key.indexOf(m.userData.part) >= 0 : m.userData.part === key);
      m.material.emissive.setHex(on ? 0xaa7700 : 0x000000);
      m.material.color.setHex(on ? 0xffd666 : m.userData.base);
      if (m.userData.part === 'spoil') m.visible = key !== 'cross';
    });
  };
  /* Fly the camera to a part. Each entry names the best example of that part to look at: the group it moves with, its position in
     machine millimetres, how much around it to show (mm), and the direction to look from (turn, tilt). */
  var FOCUS = {
    ybeam: ['base', -710, -260, 40, 520, -0.95, 0.32], cross: ['base', 0, -250, 20, 820, -0.5, 0.85], spoil: ['base', 0, -90, 76, 860, -0.4, 0.8], rail: ['gantry', -420, 10, 180, 420, -0.62, 0.4],
    block: ['gantry', -705, -30, 96, 130, 0.72, 0.5], screw: ['gantry', -330, 20, 229, 330, -0.55, 0.22], nut: ['gantry', -741, -28, 52, 120, -0.72, 0.3], bearing: ['base', -741, 668, 52, 140, -1.05, 0.55],
    plate: ['gantry', -742, 0, 110, 210, -0.85, 0.34], gantry: ['gantry', 0, 60, 229, 780, -0.32, 0.42], motor: ['gantry', -800, 10, 229, 190, -0.8, 0.38], mount: ['base', -745, 715, 50, 140, -1.75, 0.6],
    coupler: ['base', -741, 711, 50, 90, -1.35, 0.75], zaxis: ['car', 0, -40, 320, 290, -0.52, 0.22], spindle: ['zs', 0, -100, 290, 200, -0.42, 0.16], bit: ['zs', 0, -100, 200, 75, -0.35, 0.12],
    limit: ['gantry', -700, 0, 302, 95, -0.55, 0.5], chain: ['gantry', 60, 60, 340, 480, -0.35, 0.3]
  };
  var fly = null;
  this.flyTo = function (key) {
    var f = FOCUS[key]; if (!f) return;
    scene.updateMatrixWorld(true);
    var c = G[f[0]].localToWorld(new T.Vector3(f[1] * S, f[3] * S, -f[2] * S)), dy = f[5] - yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    fly = { t0: performance.now(), dur: 1400, y0: yaw, y1: yaw + dy, p0: pitch, p1: f[6], d0: dist, d1: Math.max(0.3, f[4] * S * 3.4), a: target.clone(), b: c };
    if (RM) fly.dur = 1;
  };
  function flyStep() {
    if (!fly) return;
    var u = clamp((performance.now() - fly.t0) / fly.dur, 0, 1), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    yaw = lerp(fly.y0, fly.y1, e); pitch = lerp(fly.p0, fly.p1, e);
    dist = lerp(fly.d0, fly.d1, e) + (fly.flat ? 0 : Math.sin(Math.PI * u) * 0.35); // pull back a little mid-flight, like a crane shot
    target.lerpVectors(fly.a, fly.b, e); place();
    if (u >= 1) fly = null;
  }
  /* Build sequence: show everything up to step n. The new parts glide into place from o.from (mm, in x, y, z) while the camera moves to o.at, how much to show, turn and tilt. */
  var drop = null;
  this.showStep = function (n, o) {
    var now = [];
    meshes.forEach(function (m) {
      m.visible = m.userData.step <= n; m.position.set(0, 0, 0);
      var cur = m.userData.step === n; if (cur) now.push(m);
      m.material.emissive.setHex(cur ? 0x8a6200 : 0x000000);
      m.material.color.setHex(cur ? 0xffd666 : m.userData.base);
    });
    if (!o) return;
    drop = { t0: performance.now(), m: now, f: o.from }; dropStep();
    fly = { t0: performance.now(), dur: RM ? 1 : 1100, y0: yaw, y1: yaw + Math.atan2(Math.sin(o.turn - yaw), Math.cos(o.turn - yaw)), p0: pitch, p1: o.tilt, d0: dist, d1: o.show * S * 3.4, a: target.clone(), b: new T.Vector3(o.at[0] * S, o.at[2] * S, -o.at[1] * S), flat: 1 };
  };
  function dropStep() {
    if (!drop) return;
    var u = RM ? 1 : clamp((performance.now() - drop.t0) / 1300, 0, 1), k = Math.pow(1 - u, 3) * S;
    drop.m.forEach(function (m) { m.position.set(drop.f[0] * k, drop.f[2] * k, -drop.f[1] * k); });
    if (u >= 1) drop = null;
  }
  this.axes = function (v) { ax.visible = v; };

  /* camera orbit */
  var HOME = opt.axes ? new T.Vector3(-0.13, 0.12, 0.14) : new T.Vector3(0, 0.12, 0), ZK = opt.axes ? 1.22 : 1;
  var yaw = -0.62, pitch = 0.5, dist = 3.0 * ZK, target = HOME.clone();
  function place() {
    cam.position.set(target.x + dist * Math.sin(yaw) * Math.cos(pitch), target.y + dist * Math.sin(pitch), target.z + dist * Math.cos(yaw) * Math.cos(pitch));
    cam.lookAt(target);
  }
  this.view = function (v) {
    var p = { iso: [-0.62, 0.5, 3.0], front: [0, 0.08, 2.9], top: [0, 1.5, 3.0], side: [1.5708, 0.1, 2.9] }[v];
    fly = null; target.copy(HOME); yaw = p[0]; pitch = p[1]; dist = p[2] * ZK; place();
  };
  var views = el('<div class="views"></div>');
  [['iso', '3D'], ['front', 'Front'], ['side', 'Side'], ['top', 'Top'], ['in', '+'], ['out', '−']].forEach(function (v) {
    var bt = el('<button type="button" aria-label="' + (v[0] === 'in' ? 'Zoom in' : v[0] === 'out' ? 'Zoom out' : v[1] + ' view') + '">' + v[1] + '</button>');
    bt.addEventListener('click', function (e) { e.stopPropagation(); fly = null; if (v[0] === 'in') { dist = Math.max(0.3, dist * 0.82); place(); } else if (v[0] === 'out') { dist = Math.min(6, dist * 1.2); place(); } else self.view(v[0]); });
    bt.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    views.appendChild(bt);
  });
  host.appendChild(views);
  var ray = new T.Raycaster();
  CNC.gestures(host, cam, views, {
    dist: function () { return dist; },
    start: function () { fly = null; },
    rotate: function (dx, dy, touch) { yaw -= dx * 0.008; if (!touch) pitch = clamp(pitch + dy * 0.006, 0.03, 1.5); place(); },
    zoom: function (f) { dist = clamp(dist * f, 0.3, 6); place(); },
    pan: function (x, y, z) { target.x = clamp(target.x + x, -1.1, 1.1); target.y = clamp(target.y + y, -0.2, 0.9); target.z = clamp(target.z + z, -1.1, 1.1); place(); },
    tap: opt.pick ? function (e) {
      var r = renderer.domElement.getBoundingClientRect();
      ray.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
      var hit = ray.intersectObjects(meshes.filter(function (m) { return m.visible; }), false)[0];
      if (hit) opt.pick(hit.object.userData.part);
    } : null
  });

  function size() {
    var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  var ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(host);
  /* nothing is drawn while the model is scrolled out of sight */
  var seen = true, io = window.IntersectionObserver ? new IntersectionObserver(function (en) { seen = en[0].isIntersecting; }) : null; if (io) io.observe(host);
  var dead = false, raf = 0;
  function frame() { if (dead) return; if (seen) { flyStep(); dropStep(); if (opt.tick) opt.tick(); renderer.render(scene, cam); } raf = requestAnimationFrame(frame); }
  this.traceAlpha = function (a) { if (trace) trace.material.opacity = a; };
  this.setTrace = function (pts, segs) {
    if (trace) { scene.remove(trace); trace.geometry.dispose(); }
    if (!pts || pts.length < 2) { trace = null; return; }
    var geo = new T.BufferGeometry().setFromPoints(pts.map(function (p) { return new T.Vector3(GEO.wx(p[0]) * S, (GEO.tableZ + 1 + Math.max(0, p[2])) * S, -GEO.wy(p[1]) * S); }));
    trace = new (segs ? T.LineSegments : T.Line)(geo, new T.LineBasicMaterial({ color: 0xe8590c, transparent: true })); scene.add(trace);
  };
  this.setPos(this.pos.x, this.pos.y, this.pos.z); this.view(opt.view || 'iso'); size(); frame();
  onClean(function () {
    dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect();
    meshes.forEach(function (m) { m.geometry.dispose(); m.material.dispose(); m.children.forEach(function (e) { e.geometry.dispose(); e.material.dispose(); }); });
    renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {}
  });
};

/* ---- helpers shared by every 3D widget ---- */
/* A titled widget with the 3D stage on the left and a control panel on the right. */
function stage3d(host, title, sub) {
  var body = frame(host, title, sub), row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  return { body: body, st: row.firstChild, pan: row.lastChild };
}
/* Start a 3D view, or say so in its place when WebGL is not available. Both return null in that case. */
var NO3D = '<p class="cap">The 3D view could not start in this browser. The text and controls beside it still work.</p>';
function mini3d(st, build, opt) { try { return new CNC.Mini(st, build, opt); } catch (e) { console.error('3D view', e); st.innerHTML = NO3D; return null; } }
function model3d(st, opt) { try { return new CNC.Model(st, opt); } catch (e) { console.error('3D view', e); st.innerHTML = NO3D; return null; } }

/* ---- widgets that use the model ---- */
W('m3d-jog', function (host) {
  var body = frame(host, 'Jog the machine', 'Move each axis and watch which parts travel');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var m = new CNC.Model(row.firstChild, { axes: true });
  var pan = row.lastChild, read = el('<div class="read"></div>');
  function upd(s) {
    m.setPos(s.x, s.y, s.z);
    read.innerHTML = 'Position<span class="big"><b class="x">X' + fx(s.x, 0) + '</b> <b class="y">Y' + fx(s.y, 0) + '</b> <b class="z">Z' + fx(s.z, 0) + '</b></span>' +
      '<span class="cap">Z0 is the top of travel here. Negative Z goes down. At Z−' + CNC.GEO.lift + ' this bit touches the table.</span>';
  }
  var s = sliders(pan, [
    { k: 'x', label: 'X: carriage along the gantry', min: 0, max: 1220, val: 610, unit: 'mm' },
    { k: 'y', label: 'Y: whole gantry along the base', min: 0, max: 1220, val: 500, unit: 'mm' },
    { k: 'z', label: 'Z: spindle up and down', min: -CNC.GEO.lift, max: 0, val: -40, unit: 'mm' }], upd);
  pan.appendChild(read); upd(s);
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  var play = null;
  // a path is a list of [x, y, draw]: draw = 1 cuts a line to this point, 0 lifts the bit and travels there
  function arc(cx, cy, r, a0, a1, n) {
    var o = []; for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a), i ? 1 : 0]); }
    return o;
  }
  var TAU = Math.PI * 2, DOWNZ = 1 - CNC.GEO.lift, UPZ = 40 - CNC.GEO.lift;
  var PATHS = {
    'Trace a square': [[300, 300, 0], [900, 300, 1], [900, 900, 1], [300, 900, 1], [300, 300, 1]],
    'Trace a circle': arc(610, 610, 330, -TAU / 4, TAU * 3 / 4, 72),
    'Trace a smiley': arc(610, 610, 380, -TAU / 4, TAU * 3 / 4, 72)
      .concat(arc(480, 740, 45, 0, TAU, 28), arc(740, 740, 45, 0, TAU, 28), arc(610, 610, 230, Math.PI * 1.17, Math.PI * 1.83, 30))
  };
  function run(P) {
    var L = [0], i, t0 = performance.now(), SPEED = 520, zc = s.z, done = 0;
    for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    var total = L[L.length - 1], lead = Math.hypot(P[0][0] - s.x, P[0][1] - s.y) / SPEED + 0.35, sx = s.x, sy = s.y;
    function segs(k, cx, cy) {
      var o = [], j; for (j = 1; j <= k; j++) if (P[j][2]) o.push([P[j - 1][0], P[j - 1][1], 0], [P[j][0], P[j][1], 0]);
      if (k + 1 < P.length && P[k + 1][2]) o.push([P[k][0], P[k][1], 0], [cx, cy, 0]);
      return o;
    }
    play = function () {
      var t = (performance.now() - t0) / 1000, down, cx, cy;
      if (t < lead) { // lift, then travel to the start point
        var f = Math.min(1, t / Math.max(0.05, lead - 0.35)); cx = lerp(sx, P[0][0], f); cy = lerp(sy, P[0][1], f); down = f >= 1;
      } else {
        var d = (t - lead) * SPEED;
        if (d >= total) {
          // keep the finished drawing for 2 s, then fade it out over 1.5 s
          var h = (d - total) / SPEED;
          if (!done) { done = 1; m.setTrace(segs(P.length - 1), true); }
          if (h > 3.5) { m.setTrace(null); play = null; return; }
          m.traceAlpha(h < 2 ? 1 : 1 - (h - 2) / 1.5);
          zc = lerp(zc, UPZ, 0.15); s._set('z', zc); upd(s); return;
        }
        var k = 0; while (k < P.length - 2 && L[k + 1] <= d) k++;
        var g = (d - L[k]) / Math.max(1e-6, L[k + 1] - L[k]);
        cx = lerp(P[k][0], P[k + 1][0], g); cy = lerp(P[k][1], P[k + 1][1], g); down = !!P[k + 1][2];
        m.setTrace(segs(k, cx, cy), true);
      }
      zc = lerp(zc, down ? DOWNZ : UPZ, 0.25);
      s._set('x', cx); s._set('y', cy); s._set('z', zc); upd(s);
    };
  }
  Object.keys(PATHS).forEach(function (name) { button(bs, name, function () { m.setTrace(null); run(PATHS[name]); }, true); });
  (function tick() { if (play) play(); if (host.isConnected) requestAnimationFrame(tick); })();
});

W('m3d-parts', function (host) {
  var body = frame(host, 'Part explorer', 'Pick a name below and the camera flies to that part. You can also click the model');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var info = el('<div class="read" aria-live="polite"></div>'), list = el('<div class="partlist"></div>');
  function pick(k) {
    var p = CNC.partInfo[k]; m.highlight(k);
    info.innerHTML = '<span class="big">' + p.n + '</span><p class="cap">' + p.spec + '</p><p><b style="font-family:inherit;font-weight:600">What it does.</b> ' + p.what + '</p><p><b style="font-family:inherit;font-weight:600">Why it matters.</b> ' + p.why + '</p>';
    $$('button', list).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === k); });
  }
  var m = new CNC.Model(row.firstChild, { pick: pick });
  row.lastChild.appendChild(info);
  Object.keys(CNC.partInfo).forEach(function (k) {
    var b = el('<button type="button" data-k="' + k + '" aria-pressed="false">' + CNC.partInfo[k].n + '</button>');
    b.addEventListener('click', function () { pick(k); m.flyTo(k); }); list.appendChild(b);
  });
  body.appendChild(list); pick('gantry');
});

W('m3d-build', function (host) {
  var steps = [
    ['Base frame', 'Bolt the four 2040 cross members between the two 2080 Y beams with corner brackets, on a flat floor or bench. Leave the bolts snug, not tight. Measure both diagonals and tap the frame until they match, then tighten.'],
    ['Y rails and blocks', 'Bolt an HGR15 rail to the top slot of each Y beam. Fully tighten one rail first as the master. The second rail gets tightened later, guided by the gantry itself.'],
    ['Y ball screws', 'Fit the bearing blocks and the two 1400 mm screws on the outer faces. The fixed end (angular contact pair, FM12 lock nut) goes at the back, where the motors will be.'],
    ['Gantry ends', 'Bolt a printed bracket onto each pair of Y blocks and stand a 2060 upright beside it. The plate on the outside reaches down to the Y ball nut. Leave the nut bolts loose for now.'],
    ['Gantry beam', 'Bolt the 2060, 2080 and 2060 into an I-beam with corner brackets inside, front and back, and set it on the two brackets between the uprights. Now slide the gantry end to end: the loose second Y rail settles parallel to the master. Tighten it as you go.'],
    ['X rails and X screw', 'Two rails on the front edges of the 2060s, with the X ball screw between them. Its fixed end is on the left. Use the same trick: tighten one rail as master, let the carriage align the other.'],
    ['X carriage and Z axis', 'Mount the carriage plate on the four X blocks and bolt the X ball nut into the housing behind it. Then fit the 300 mm Z rails, the Z screw, the slide plate and the 65 mm clamp.'],
    ['Motors and couplers', 'Fit the four printed motor mounts, the NEMA 23 motors and the 8 to 10 mm couplers. Move each nut close to its fixed bearing before you tighten the nut bolts, so the screw centres itself.'],
    ['Table', 'Screw the base board down to the cross members, then the spoilboard on top of it. Sink the screws well below the surface, so a bit can never reach them.'],
    ['Router or spindle, and bit', 'Clamp the router or spindle in the Z slide. You will tram it (make it exactly vertical) later.'],
    ['Switches, chains and wiring', 'Three limit switches, two cable chain runs, then the shielded motor and switch cables back to the electronics box.']
  ];
  var body = frame(host, 'Assembly sequence', 'Step through the build. New parts in each step are highlighted');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var m = new CNC.Model(row.firstChild, {}), n = 1, info = el('<div class="read" aria-live="polite"></div>'), bs = el('<div class="btns"></div>');
  row.lastChild.appendChild(info); row.lastChild.appendChild(bs);
  var LOOK = [ // for each step: where the new parts come from (mm), then the camera
    { from: [0, 0, 260], at: [0, 0, 40], show: 850, turn: -0.62, tilt: 0.55 }, { from: [0, 0, 200], at: [-60, -20, 80], show: 850, turn: -0.62, tilt: 0.5 },
    { from: [0, 0, 200], at: [-420, 200, 60], show: 640, turn: -1.1, tilt: 0.42 }, { from: [0, 0, 260], at: [-300, 0, 140], show: 640, turn: -0.75, tilt: 0.36 },
    { from: [0, 0, 260], at: [0, 0, 200], show: 800, turn: -0.5, tilt: 0.4 }, { from: [0, -260, 0], at: [0, 0, 220], show: 720, turn: -0.4, tilt: 0.3 },
    { from: [0, -260, 0], at: [0, -30, 300], show: 340, turn: -0.55, tilt: 0.24 }, { from: [0, 0, 220], at: [-260, 200, 240], show: 720, turn: -0.95, tilt: 0.45 },
    { from: [0, 0, 300], at: [0, -60, 80], show: 850, turn: -0.5, tilt: 0.62 }, { from: [0, -200, 60], at: [0, -80, 290], show: 330, turn: -0.5, tilt: 0.2 },
    { from: [0, 0, 200], at: [-240, -20, 220], show: 720, turn: -0.75, tilt: 0.4 }];
  function go(d) { n = clamp(n + d, 1, steps.length); m.showStep(n, LOOK[n - 1]); info.innerHTML = '<span class="cap">Step ' + n + ' of ' + steps.length + '</span><span class="big">' + steps[n - 1][0] + '</span><p>' + steps[n - 1][1] + '</p>'; prev.disabled = n === 1; next.disabled = n === steps.length; }
  var prev = button(bs, 'Previous', function () { go(-1); }, true), next = button(bs, 'Next step', function () { go(1); });
  m.setPos(610, 600, -20); go(0);
});

/* ---- small close-up models: one assembly each, with labels that face the camera ---- */
CNC.Mini = function (host, build, opt) {
  opt = opt || {};
  if (!window.THREE) throw new Error('3D library did not load');
  var T = THREE, S = 0.001;
  host.classList.add('m3d', 'm3d-mini'); host.style.aspectRatio = opt.aspect || '16 / 11';
  var renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); host.appendChild(renderer.domElement);
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1.45, 0.005, 20), root = new T.Group(), tags = new T.Group(); scene.add(root); scene.add(tags);
  scene.add(new T.HemisphereLight(0xffffff, 0x6b7785, 0.8));
  var sun = new T.DirectionalLight(0xffffff, 0.55); sun.position.set(2, 4, 3); scene.add(sun);
  var disposables = [];
  function add(geo, col) {
    var m = new T.Mesh(geo, new T.MeshLambertMaterial({ color: col }));
    m.add(new T.LineSegments(new T.EdgesGeometry(geo, 30), new T.LineBasicMaterial({ color: 0x1b2530, transparent: true, opacity: 0.4 })));
    (into || root).add(m); disposables.push(geo, m.material); return m;
  }
  var KIT = CNC.kit(T, S);
  // labels follow the theme: dark pills with light text on a light page, the reverse on a dark one
  var TH = cols(), TAGBG = TH.ink || '#1b232c', TAGFG = TH.panel || '#fff';
  // take a kit part into this model: outline it, remember it for clean-up, and attach it
  function adopt(obj, par) {
    var list = []; obj.traverse(function (m) { if (m.isMesh) list.push(m); });
    list.forEach(function (m) { disposables.push(m.geometry, m.material); if (m.userData.edge) m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry, 30), new T.LineBasicMaterial({ color: 0x1b2530, transparent: true, opacity: 0.4 }))); });
    (par || into || root).add(obj); return obj;
  }
  var into = null, A = {
    T: T, S: S, root: root, mesh: add, K: KIT, adopt: adopt,
    put: function (obj, pos, len, up) { return adopt(KIT.at(obj, pos, len, up)); },
    group: function (par) { var g = new T.Group(); (par || into || root).add(g); return g; },
    // mesh without outline edges, for smooth or tiny shapes
    plain: function (geo, col, opt) { var m = new T.Mesh(geo, new T.MeshLambertMaterial(Object.assign({ color: col }, opt || {}))); (into || root).add(m); disposables.push(geo, m.material); return m; },
    sphere: function (cx, cy, cz, r, col) { var m = A.plain(new T.SphereGeometry(r * S, 16, 12), col); m.position.set(cx * S, cz * S, -cy * S); return m; },
    // a thread: a thin tube wound round the local x axis, centred on the origin. pitch < 0 winds the other way
    helix: function (r, len, pitch, tube, col, phase) {
      var pts = [], n = Math.max(12, Math.ceil(Math.abs(len / pitch) * 14)), i, a;
      for (i = 0; i <= n; i++) { a = 2 * Math.PI * (i / n) * len / pitch + (phase || 0); pts.push(new T.Vector3((-len / 2 + (i / n) * len) * S, r * S * Math.cos(a), r * S * Math.sin(a))); }
      return A.plain(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, tube * S, 6, false), col);
    },
    arrow: function (from, to, col) {
      var a = new T.Vector3(from[0] * S, from[2] * S, -from[1] * S), b = new T.Vector3(to[0] * S, to[2] * S, -to[1] * S), d = b.clone().sub(a), L = d.length();
      var h = new T.ArrowHelper(d.normalize(), a, L, col, L * 0.28, L * 0.16); (into || root).add(h); disposables.push(h.line.geometry, h.line.material, h.cone.geometry, h.cone.material); return h;
    },
    keep: function (o) { disposables.push(o); },
    into: function (g) { into = g; },
    COL: KIT.COL,
    // box centred at (cx, cy, cz) in mm; x right, y back, z up
    box: function (cx, cy, cz, sx, sy, sz, col) { var m = add(new T.BoxGeometry(sx * S, sz * S, sy * S), col); m.position.set(cx * S, cz * S, -cy * S); return m; },
    cyl: function (axis, cx, cy, cz, r, len, col) {
      var m = add(new T.CylinderGeometry(r * S, r * S, len * S, 24), col);
      if (axis === 'x') m.rotation.z = Math.PI / 2; if (axis === 'y') m.rotation.x = Math.PI / 2;
      m.position.set(cx * S, cz * S, -cy * S); return m;
    },
    // T-slot extrusion from the shared kit. axis = direction of its length. u, v = cross-section size:
    // axis 'y': u along x, v up.  axis 'x': u along y, v up.  axis 'z': u along x, v along y.
    prof: function (axis, cx, cy, cz, u, v, len, col) {
      return A.put(KIT.ext(u, v, len, col), [cx, cy, cz], '+' + axis, axis === 'z' ? '+y' : '+z');
    },
    // flat part cut from sheet: outline pts [[x, z], ...] seen from the front, thickness t along y, centred at yc
    plateXZ: function (pts, yc, t, col) {
      var sh = new T.Shape(); pts.forEach(function (p, i) { i ? sh.lineTo(p[0] * S, p[1] * S) : sh.moveTo(p[0] * S, p[1] * S); });
      var m = add(new T.ExtrudeGeometry(sh, { depth: t * S, bevelEnabled: false }), col); m.position.z = -(yc + t / 2) * S; return m;
    },
    // any cross-section [[y, z], ...] pushed out along x for a length, centred at cx
    sect: function (pts, cx, len, col) {
      var sh = new T.Shape(); pts.forEach(function (p, i) { i ? sh.lineTo(p[0] * S, p[1] * S) : sh.moveTo(p[0] * S, p[1] * S); });
      var geo = new T.ExtrudeGeometry(sh, { depth: len * S, bevelEnabled: false }); geo.translate(0, 0, -len * S / 2);
      var m = add(geo, col); m.rotation.y = Math.PI / 2; m.position.x = cx * S; return m;
    },
    // flat part lying down: outline pts [[x, y], ...] seen from above, thickness t, bottom face at z
    plateXY: function (pts, z, t, col) {
      var sh = new T.Shape(); pts.forEach(function (p, i) { i ? sh.lineTo(p[0] * S, p[1] * S) : sh.moveTo(p[0] * S, p[1] * S); });
      var m = add(new T.ExtrudeGeometry(sh, { depth: t * S, bevelEnabled: false }), col); m.rotation.x = -Math.PI / 2; m.position.y = z * S; return m;
    },
    // label with a leader line from the part (at) to the text (to). Pass the moving group as `follow` when the part moves:
    // at and to are then measured in that group's own frame, and the label travels with it
    tag: function (text, at, to, follow) {
      var cv = document.createElement('canvas'), g = cv.getContext('2d'), fs = 34; g.font = '600 ' + fs + 'px "IBM Plex Sans", Arial, sans-serif';
      var w = Math.ceil(g.measureText(text).width) + 36; cv.width = w; cv.height = 58;
      g.font = '600 ' + fs + 'px "IBM Plex Sans", Arial, sans-serif'; g.globalAlpha = 0.92; g.fillStyle = TAGBG;
      g.beginPath(); var r = 12; g.moveTo(r, 0); g.arcTo(w, 0, w, 58, r); g.arcTo(w, 58, 0, 58, r); g.arcTo(0, 58, 0, 0, r); g.arcTo(0, 0, w, 0, r); g.fill();
      g.globalAlpha = 1; g.fillStyle = TAGFG; g.textBaseline = 'middle'; g.fillText(text, 18, 30);
      var tex = new T.CanvasTexture(cv), mat = new T.SpriteMaterial({ map: tex, depthTest: false, transparent: true }), sp = new T.Sprite(mat);
      sp.userData.aspect = w / 58; sp.position.set(to[0] * S, to[2] * S, -to[1] * S); sp.renderOrder = 12; tags.add(sp); disposables.push(tex, mat);
      var lg = new T.BufferGeometry().setFromPoints([new T.Vector3(at[0] * S, at[2] * S, -at[1] * S), sp.position.clone()]);
      var lm = new T.LineBasicMaterial({ color: TAGBG, depthTest: false, transparent: true, opacity: 0.75 }), ln = new T.Line(lg, lm); ln.renderOrder = 11; tags.add(ln);
      var dg = new T.SphereGeometry(1, 10, 8), dm = new T.MeshBasicMaterial({ color: TAGBG, depthTest: false, transparent: true }), dot = new T.Mesh(dg, dm); dot.position.set(at[0] * S, at[2] * S, -at[1] * S); dot.renderOrder = 11; tags.add(dot);
      disposables.push(lg, lm, dg, dm);
      labels.push({ sp: sp, ln: ln, dot: dot, home: sp.position.clone(), dx: 0, dy: 0 });
      if (follow) live.push({ f: follow, at: dot.position.clone(), off: sp.position.clone().sub(dot.position), q: labels[labels.length - 1] });
    }
  };
  var live = [], labels = [], tv = new T.Vector3();
  function tagsUpdate() {
    live.forEach(function (t) { var q = t.q; q.sp.visible = q.ln.visible = q.dot.visible = t.f.visible; t.f.updateWorldMatrix(true, false); // a hidden part hides its label
      tv.copy(t.at).applyMatrix4(t.f.matrixWorld); t.q.dot.position.copy(tv); t.q.home.copy(tv).add(t.off); });
  }
  var free = { x: -1, top: 0.98, bottom: -0.98 }; // what the view buttons and the hint line leave free, measured in size()
  /* Keep every label inside the picture and off its neighbours. Works in screen units (-1 to 1) and eases, so labels glide and never jump. */
  function tagsLayout(first) {
    var tanV = Math.tan(cam.fov * Math.PI / 360), L = labels.length, th = tagHeight() / 2 * Math.max(1, d0 / dist * 0.8 + 0.2), i, j, n, a, b;
    cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    labels.forEach(function (q) {
      tv.copy(q.home).applyMatrix4(cam.matrixWorldInverse); var d = Math.max(1e-4, -tv.z); q.p = tv.copy(q.home).project(cam).clone();
      var h = th * 2 * d * tanV; q.sp.scale.set(h * q.sp.userData.aspect, h, 1); q.dot.scale.setScalar(h * 0.14);
      q.hh = th; q.hw = th * q.sp.userData.aspect / cam.aspect; q.x = q.p.x; q.y = q.p.y;
    });
    function inside(q) { // inside the frame, below the view buttons and above the hint line
      q.x = clamp(q.x, -1 + q.hw + 0.02, 1 - q.hw - 0.02); q.y = clamp(q.y, free.bottom + q.hh, (q.x - q.hw < free.x ? free.top : 0.98) - q.hh);
    }
    labels.forEach(inside);
    for (n = 0; n < 6; n++) for (i = 0; i < L; i++) for (j = i + 1; j < L; j++) {
      a = labels[i]; b = labels[j]; if (!a.sp.visible || !b.sp.visible || Math.abs(a.x - b.x) > a.hw + b.hw + 0.01) continue;
      var g = (a.hh + b.hh) * 1.12 - Math.abs(a.y - b.y); if (g <= 0) continue;
      var up = a.p.y >= b.p.y ? 1 : -1; a.y += up * g / 2; b.y -= up * g / 2; inside(a); inside(b);
    }
    labels.forEach(function (q) {
      var e = first ? 1 : 0.18; q.dx += (q.x - q.p.x - q.dx) * e; q.dy += (q.y - q.p.y - q.dy) * e;
      q.sp.position.set(q.p.x + q.dx, q.p.y + q.dy, q.p.z).unproject(cam);
      var p = q.ln.geometry.attributes.position; p.setXYZ(0, q.dot.position.x, q.dot.position.y, q.dot.position.z); p.setXYZ(1, q.sp.position.x, q.sp.position.y, q.sp.position.z); p.needsUpdate = true; q.ln.geometry.computeBoundingSphere();
    });
  }
  build(A); tagsUpdate();
  // frame the camera on what was built, labels included
  var bb = new T.Box3().setFromObject(root), R0 = bb.getSize(new T.Vector3()).length() / 2; tags.children.forEach(function (o) { if (o.isSprite) bb.expandByPoint(o.position); });
  var target = bb.getCenter(new T.Vector3()), R = Math.max(R0 * 1.12, bb.getSize(new T.Vector3()).length() / 2 * 0.86) * (opt.pad || 1);
  /* labels are the same height on screen in every close-up, about 13 to 16 px, near or far, and stay that size when you zoom in */
  function tagHeight() { var H = host.clientHeight || 360; return clamp(H * 0.045, 12.5, 16) / H * 2; } // as a share of half the picture height
  var yaw0 = opt.yaw == null ? -0.65 : opt.yaw, pitch0 = opt.pitch == null ? 0.42 : opt.pitch, d0 = R / Math.sin(15 * Math.PI / 180) * 0.92;
  var yaw = yaw0, pitch = pitch0, dist = d0, spin = !RM && opt.spin !== false;
  /* on a phone the stage is squarer than it was drawn for, so the camera backs off to keep the sides in view */
  var asp0 = (function (a) { return a[0] / a[1]; })((opt.aspect || '16 / 11').split('/').map(Number)), ak = 1;
  function place() { var d = dist * ak; cam.position.set(target.x + d * Math.sin(yaw) * Math.cos(pitch), target.y + d * Math.sin(pitch), target.z + d * Math.cos(yaw) * Math.cos(pitch)); cam.lookAt(target); }
  var views = el('<div class="views"></div>');
  [['reset', 'Reset'], ['labels', 'Labels'], ['in', '+'], ['out', '−']].forEach(function (v) {
    var bt = el('<button type="button" aria-label="' + ({ reset: 'Reset the view', labels: 'Show or hide labels', 'in': 'Zoom in', out: 'Zoom out' })[v[0]] + '">' + v[1] + '</button>');
    bt.addEventListener('click', function (e) {
      e.stopPropagation(); spin = false;
      if (v[0] === 'in') dist = Math.max(d0 * 0.12, dist * 0.82); else if (v[0] === 'out') dist = Math.min(d0 * 2, dist * 1.2);
      else if (v[0] === 'labels') tags.visible = !tags.visible; else { yaw = yaw0; pitch = pitch0; dist = d0; target.copy(target0); }
      place();
    });
    bt.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); views.appendChild(bt);
  });
  host.appendChild(views);
  var target0 = target.clone();
  CNC.gestures(host, cam, views, {
    dist: function () { return dist; },
    start: function () { spin = false; },
    rotate: function (dx, dy, touch) { yaw -= dx * 0.008; if (!touch) pitch = clamp(pitch + dy * 0.006, -0.6, 1.5); },
    zoom: function (f) { dist = clamp(dist * f, d0 * 0.12, d0 * 2); },
    pan: function (x, y, z) { target.x += x; target.y += y; target.z += z; var off = target.clone().sub(target0); if (off.length() > R * 1.6) target.copy(target0).add(off.setLength(R * 1.6)); }
  });
  function size() { var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); ak = Math.max(1, asp0 / cam.aspect) * clamp(300 / h, 1, 1.2);
    free.x = 2 * (views.offsetLeft + views.offsetWidth + 6) / w - 1; free.top = 1 - 2 * (views.offsetTop + views.offsetHeight + 3) / h; free.bottom = -1 + 52 / h; }
  var ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(host);
  var seen = true, io = window.IntersectionObserver ? new IntersectionObserver(function (en) { seen = en[0].isIntersecting; }) : null; if (io) io.observe(host);
  var dead = false, raf = 0, last = performance.now(), first = true;
  function frame(now) {
    if (dead) return; var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)) || 0; last = now;
    if (seen) { if (spin) yaw = yaw0 + 0.45 * Math.sin((now / 1000) * 0.5); if (opt.tick) opt.tick(dt); tagsUpdate(); place(); if (tags.visible && labels.length) { tagsLayout(first); first = false; } renderer.render(scene, cam); }
    raf = requestAnimationFrame(frame);
  }
  this.look = function (y, p, k) { spin = false; yaw = y; pitch = p; dist = d0 * k; };
  var cleaned = false; function clean() { if (cleaned) return; cleaned = true; dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); disposables.forEach(function (d) { d.dispose(); }); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} if (renderer.domElement.parentNode) host.innerHTML = ''; }
  this.destroy = clean;
  this.tags = tags;
  size(); place(); raf = requestAnimationFrame(frame);
  onClean(clean);
};

CNC.details = {
  ybeam: {
    title: 'One Y base beam in 3D', sub: 'A short slice of the left side of the base, seen from outside the machine, with everything that bolts to it', yaw: -0.62, pitch: 0.3, pad: 0.84,
    cap: 'The same parts as the drawing above. The 2080 stands on edge and the rail rides its top slot. The printed gantry bracket sits on the rail blocks. The plate outside it reaches down past the beam to the ball nut, so when the screw turns, the nut pushes that plate and the whole gantry follows.',
    build: function (A) {
      var C = A.COL, K = A.K, L = 300, G = CNC.GEO, X = G.yBeam; // everything keeps its place on the machine, moved right so the beam is at 0
      A.prof('y', 0, 0, 40, 20, 80, L); A.put(K.rail(L), [0, 0, 80], '+y');
      A.put(K.screw(L), [X - G.yScrew, 0, 50], '+y'); A.put(K.nut(), [X - G.yScrew, 14, 50], '+y', '+z');
      [-25, 65].forEach(function (y) { A.put(K.block(), [0, y, 80], '+y'); });
      A.put(K.foot(-1), [X, 20, 0]); A.put(K.nutPlate(-1), [X, 20, 0]);
      A.put(K.ext(20, 60, 190), [X - 760, 83, 184], '+z', '+y'); A.put(K.ext(20, 40, 100), [X - 760, 3, 108], '+y', '+z');
      A.put(K.ext(60, 20, 170), [35, 83, 179]); A.put(K.ext(20, 80, 170), [35, 83, 229]);
      A.prof('x', 105, -100, 20, 20, 40, 190); A.put(K.bracket(), [10, -90, 20], '+x', '+y'); A.put(K.bracket(), [10, -110, 20], '+x', '-y');
      A.box(105, 0, 49, 190, L, 18, C.mdf2); A.box(142, 0, 67, 115, L, 18, C.mdf);
      A.tag('2080 on edge', [0, -150, 14], [20, -170, -45]);
      A.tag('HGR15 rail', [0, -120, 95], [60, -140, 160]);
      A.tag('Rail block', [0, -55, 100], [110, -70, 190]);
      A.tag('Gantry bracket', [0, -20, 142], [-40, -60, 250]);
      A.tag('Nut plate', [-70, 20, 105], [-150, -20, 190]);
      A.tag('Ball nut', [-31, -12, 50], [-120, -130, 90]);
      A.tag('Ball screw', [-31, -120, 50], [-120, -150, 10]);
      A.tag('2040 cross member', [170, -110, 18], [180, -140, -45]);
      A.tag('Base board', [150, -150, 49], [250, -140, 15]); A.tag('Spoilboard', [160, -150, 67], [250, -120, 120]);
    }
  },
  gantry: {
    title: 'The gantry I-beam in 3D', sub: 'A short slice of the gantry with the X carriage on it, seen from the front of the machine', yaw: -0.7, pitch: 0.28, pad: 0.84,
    cap: 'Three extrusions make a capital I: two flat 2060s as the flanges and the upright 2080 as the web, with corner brackets in all four inside corners. The X rails sit on the front edges of the two 2060s, far apart. The X ball screw runs between them in front of the web, and its nut is bolted into a housing on the back of the carriage plate, which is drawn see-through here.',
    build: function (A) {
      var C = A.COL, K = A.K, L = 360, XZ = CNC.GEO.xScrewZ;
      A.prof('x', 0, 63, 279, 60, 20, L); A.prof('x', 0, 63, XZ, 20, 80, L); A.prof('x', 0, 63, 179, 60, 20, L);
      [-112, 112].forEach(function (x) { [['+y', 73], ['-y', 53]].forEach(function (f) { A.put(K.bracket(), [x, f[1], 189], f[0], '+z'); A.put(K.bracket(), [x, f[1], 269], f[0], '-z'); }); });
      [179, 279].forEach(function (z) { A.put(K.rail(L), [0, 33, z], '+x', '-y'); [22, 98].forEach(function (x) { A.put(K.block(), [x, 33, z], '+x', '-y'); }); });
      A.put(K.screw(L), [0, 19.5, XZ], '+x'); A.put(K.nut(), [55, 19.5, XZ], '+x', '-y');
      var h = K.group(); K.prism(h, 'x', [[5, 204], [46, 204], [46, 254], [5, 254]], 39, 80, C.part, [[19.5, XZ, 14.2]]); A.adopt(K.done(h)); // the plate is drawn like glass so the nut behind it shows
      var pl = A.box(60, -3.5, 239.5, 131, 17, 161, C.part2); pl.material.transparent = true; pl.material.opacity = 0.4; pl.material.depthWrite = false;
      A.tag('2060 flat (top flange)', [-130, 60, 289], [-130, 80, 345]);
      A.tag('2080 upright (web)', [-180, 63, 240], [-215, 60, 250]);
      A.tag('2060 flat (bottom flange)', [-60, 40, 169], [30, 40, 112]);
      A.tag('X rails', [-70, 18, 279], [-160, -50, 318]);
      A.tag('Rail blocks', [-8, 12, 179], [-110, -60, 118]);
      A.tag('X ball screw', [-90, 12, XZ], [-210, -60, 200]);
      A.tag('Ball nut', [32, 5, XZ + 10], [-60, -110, 262]);
      A.tag('Corner bracket', [-112, 40, 192], [-250, -10, 140]);
      A.tag('X carriage plate', [100, -12, 300], [160, -40, 350]);
    }
  },
  bracket: {
    title: 'Corner bracket', sub: 'Holds two extrusions at a right angle', yaw: 0.55, pitch: 0.3, pad: 0.8, aspect: '4 / 3',
    cap: 'A cast L with a wall on each side. One bolt and T-nut goes into each extrusion. The side walls are what stop the corner from folding like a hinge.',
    build: function (A) {
      A.prof('x', 0, 0, 10, 40, 20, 150); A.prof('z', 0, 0, 70, 20, 40, 100);
      [-10, 10].forEach(function (y) { A.put(A.K.bracket(), [10, y, 20], '+x', '+z'); A.put(A.K.bracket(), [-10, y, 20], '-x', '+z'); });
      A.tag('Corner bracket', [30, -19, 24], [70, -20, 66]);
      A.tag('Bolt into a T-nut', [-25, -10, 25], [-72, -20, 58]);
      A.tag('Side wall', [20, -19, 32], [55, -20, 100]);
    }
  },
  plate: {
    title: 'Triangular plate', sub: 'Ties two extrusions together across their faces', yaw: 0.5, pitch: 0.62, pad: 0.8, aspect: '4 / 3',
    cap: 'A flat steel triangle bolted across the corner, with several bolts into each extrusion. It stops the joint from sliding or twisting in its own plane. Used together with corner brackets, the joint is held in two planes.',
    build: function (A) {
      A.prof('x', 60, 10, 10, 20, 20, 120); A.prof('y', 10, 75, 10, 20, 20, 110); // the first bar runs along the front, the second away from its left end
      A.adopt((function () { var g = A.K.group(), t = A.K.at(A.K.tri(), [0, 0, 20], '+x', '+y'); g.add(t); return A.K.done(g); })());
      A.tag('Triangular plate', [38, 26, 23], [90, 60, 70]);
      A.tag('Bolts into T-nuts', [50, 10, 26], [100, -30, 55]);
      A.tag('Joint line', [20, 6, 19], [-15, -45, 45]);
    }
  }
};

W('m3d-detail', function (host, d) {
  var M = CNC.details[d.mode], body = frame(host, M.title, M.sub);
  var st = el('<div class="w-solo" style="max-width:' + (M.aspect ? 460 : 640) + 'px"></div>'); body.appendChild(st);
  mini3d(st, M.build, M);
  body.appendChild(el('<p class="cap" style="margin:10px 0 0">' + M.cap + '</p>'));
});

/* Six degrees of freedom: push a carriage each of the six basic ways, loose and then on rails. */
W('dof', function (host) {
  var body = frame(host, 'Six ways to move, five of them blocked', 'Push the carriage each way. Then put it on the rails and try again');
  var stage = el('<div class="dof-stage"></div>'), pan = el('<div class="dof-pan"></div>'); body.appendChild(stage); body.appendChild(pan);
  var row = { firstChild: stage }, onRails = false, cur = -1, u = 0, queue = [], car, rails, axisG, bx = 0, mats = [];
  var M = [
    { n: 'Slide along the rail', ax: 'along X', k: 'px', amp: 95, v: 'side', an: 'dofx' }, { n: 'Slide sideways', ax: 'along Y', k: 'pz', amp: 70, v: 'end', an: 'dofx' }, { n: 'Lift up and down', ax: 'along Z', k: 'py', amp: 55, v: 'side', an: 'dofy' },
    { n: 'Roll', ax: 'around X', k: 'rx', amp: 0.5, v: 'end', an: 'dofr' }, { n: 'Pitch', ax: 'around Y', k: 'rz', amp: 0.4, v: 'side', an: 'dofr' }, { n: 'Twist flat', ax: 'around Z', k: 'ry', amp: 0.55, v: 'top', an: 'dofr' }
  ];
  var WHY = ['',
    'Each block wraps around its rail like a hand around a bar, so it cannot shift sideways off it.',
    'The block does not just sit on top of the rail. The rail has a groove along each side, and rows of steel balls inside the block run in those grooves, below the widest part of the rail. The block is hooked on, so it cannot lift off. Choose "Along the rail" to see the gold balls sitting in the grooves.',
    'To roll, one rail\'s blocks would have to lift while the other rail\'s blocks press down. Blocks cannot lift, so the two rails side by side stop it.',
    'To pitch, the front blocks would have to lift while the back blocks press down. Two blocks spaced apart on each rail stop it.',
    'To twist, the blocks would have to move sideways in opposite directions. Each block is held sideways, so four blocks spread apart stop it.'];
  function free(i) { return !onRails || i === 0; }
  var bar = el('<div class="dof-bar"></div>'); pan.appendChild(bar);
  var modeSeg = seg(bar, [[0, 'Loose in the air'], [1, 'On a pair of rails']], 0, function (v) { setRails(!!v); }, 'Carriage');
  var viewSeg = seg(bar, [['3d', '3D view'], ['end', 'Along the rail']], '3d', function (v) {
    if (v === 'end') { if (!onRails) { setRails(true); $$('button', modeSeg).forEach(function (x, i) { x.setAttribute('aria-pressed', i === 1); }); } bx = -140; if (axisG) axisG.visible = false; reset(); if (mini) { mini.tags.visible = false; mini.look(-1.5708, 0.06, 0.8); } }
    else { bx = 0; if (axisG) axisG.visible = true; reset(); if (mini) { mini.tags.visible = true; mini.look(-0.55, 0.42, 1); } }
  }, 'View');
  button(bar, 'Try all six in turn', function () { queue = [1, 2, 3, 4, 5]; start(0); }, true);
  var sum = el('<div class="dof-sum" aria-live="polite"></div>'); bar.appendChild(sum);
  // six small pictures: each one plays its movement when it is free and stands still with a cross when it is blocked
  function pic(m) {
    var h = '<svg viewBox="0 0 96 60" aria-hidden="true">';
    if (m.v === 'side') h += '<rect class="rl" x="6" y="43" width="84" height="6" rx="1"/><g class="mv"><rect class="bk" x="31" y="26" width="34" height="17" rx="2"/></g>';
    else if (m.v === 'end') h += '<rect class="rl" x="27" y="41" width="8" height="9" rx="1"/><rect class="rl" x="61" y="41" width="8" height="9" rx="1"/><g class="mv"><rect class="bk" x="20" y="27" width="56" height="14" rx="2"/></g>';
    else h += '<rect class="rl" x="6" y="15" width="84" height="5" rx="1"/><rect class="rl" x="6" y="40" width="84" height="5" rx="1"/><g class="mv"><rect class="bk" x="30" y="11" width="36" height="38" rx="2"/><path class="mk" d="M36 30h24M53 24l7 6-7 6"/></g>';
    return h + '</svg>';
  }
  var list = el('<div class="dof-tiles"></div>'), rows = []; pan.appendChild(list);
  M.forEach(function (m, i) {
    var r = el('<button type="button" class="dof-tile" aria-pressed="false" style="--an:' + m.an + '"><span class="dof-pic">' + pic(m) + '<i></i></span><span class="t">' + m.n + '<small>' + m.ax + ', seen from the ' + m.v + '</small></span><span class="pill"></span></button>');
    r.addEventListener('click', function () { queue = []; start(i); }); list.appendChild(r); rows.push(r);
  });
  var read = el('<p class="cap dof-why" aria-live="polite"></p>'); pan.appendChild(read);
  function setRails(v) { onRails = v; if (rails) rails.visible = v; queue = []; cur = -1; reset(); show(); }
  function start(i) { reset(); cur = i; u = 0; show(); }
  function reset() { if (!car) return; car.position.set(bx * 0.001, onRails ? 0 : 0.04, 0); car.rotation.set(0, 0, 0); mats.forEach(function (m) { m.emissive.setHex(0); }); }
  function show() {
    sum.innerHTML = onRails ? '<b>1</b> free <span>·</span> <b>5</b> blocked' : '<b>6</b> free';
    list.classList.toggle('rails', onRails);
    rows.forEach(function (r, i) { var f = free(i), p = r.lastChild; r.setAttribute('aria-pressed', i === cur); r.classList.toggle('no', !f); p.className = 'pill ' + (f ? 'ok' : 'no'); p.textContent = f ? '\u2713 Free' : '\u2715 Blocked'; r.querySelector('.dof-pic i').textContent = f ? '' : '\u2715'; });
    read.innerHTML = cur < 0 ? (onRails ? 'On rails, only sliding along the rail is left. That one freedom is the axis. Click any picture to try it on the model.' : 'Loose, the carriage can do all six. Any other movement is a mix of these. Click any picture to try it on the model.') :
      free(cur) ? 'It moves freely.' : '<b>Why it is blocked.</b> ' + WHY[cur] + ' On a good machine it does not even shudder.';
  }
  var mini = mini3d(row.firstChild, function (A) {
      var C = A.COL;
      rails = A.group(); A.into(rails);
      // rail and block cross-sections, drawn 1.6 times real size so the grooves are easy to see
      var K = 1.6, Z0 = -38.2, RAIL = A.K.RAIL,
        BLOCK = [[-17, 3], [-8.3, 3], [-8.3, 6.6], [-5.2, 9], [-8.3, 11.4], [-8.3, 15.8], [8.3, 15.8], [8.3, 11.4], [5.2, 9], [8.3, 6.6], [8.3, 3], [17, 3], [17, 19.5], [-17, 19.5]];
      function at(P, y) { return P.map(function (q) { return [y + q[0] * K, Z0 + q[1] * K]; }); }
      [-45, 45].forEach(function (y) { A.sect(at(RAIL, y), 0, 460, C.steel); A.prof('x', 0, y, Z0 - 20, 20, 40, 460); });
      rails.visible = false; A.into(null);
      car = A.group(); A.into(car);
      mats.push(A.box(0, 0, 0, 170, 130, 14, C.part).material);
      [[-50, -45], [50, -45], [-50, 45], [50, 45]].forEach(function (p) {
        mats.push(A.sect(at(BLOCK, p[1]), p[0], 58, C.block).material);
        // four rows of balls: two above the waist of the rail and two below it
        [[-6.3, 7.4], [6.3, 7.4], [-6.3, 10.6], [6.3, 10.6]].forEach(function (b) { A.cyl('x', p[0], p[1] + b[0] * K, Z0 + b[1] * K, 1.25 * K, 59.5, C.bracket); });
      });
      A.box(0, 0, 22, 44, 44, 30, C.bracket); // a block on top so rotation is easy to see
      A.into(null);
      // small axis marker at the front-left corner
      axisG = A.group(); A.into(axisG); A.box(-200, -120, -70, 70, 5, 5, 0xd9363e); A.box(-235, -85, -70, 5, 70, 5, 0x2f9e44); A.box(-235, -120, -35, 5, 5, 70, 0x1c7ed6); A.into(null);
      A.tag('X', [-165, -120, -70], [-150, -120, -70]); A.tag('Y', [-235, -50, -70], [-235, -35, -70]); A.tag('Z', [-235, -120, 0], [-235, -120, 15]);
    }, { yaw: -0.55, pitch: 0.42, spin: false, pad: 0.78, aspect: '16 / 9', tick: function (dt) {
      if (cur < 0 || !car) return;
      u += dt / 1.7; var m = M[cur], f = free(cur), s = Math.sin(u * Math.PI * 2), v;
      if (f) v = m.amp * s; else v = m.amp * 0.035 * Math.sin(u * Math.PI * 2 * 9) * Math.max(0, 1 - u * 0.4);
      var mm = 0.001; car.position.set(bx * mm, onRails ? 0 : 0.04, 0); car.rotation.set(0, 0, 0);
      if (m.k === 'px') car.position.x = (bx + v * (bx ? 0.6 : 1)) * mm; else if (m.k === 'pz') car.position.z = -v * mm; else if (m.k === 'py') car.position.y += v * mm;
      else if (m.k === 'rx') car.rotation.x = v; else if (m.k === 'rz') car.rotation.z = v; else car.rotation.y = v;
      mats.forEach(function (mt) { mt.emissive.setHex(f ? 0 : (Math.sin(u * 40) > 0 ? 0x7a1010 : 0x300808)); });
      if (u >= 1) { reset(); if (queue.length) start(queue.shift()); else { cur = -1; show(); } }
    } });
  show();
});

/* Inside a rail block, in 3D: four ball circuits recirculating as the block slides. */
W('rail3d', function (host) {
  var body = frame(host, 'Inside a rail block', 'The block slides, the balls roll. Make the block see-through or cut it open to follow them');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var pan = row.lastChild, mode = 'glass', run = true, tt = 0, mini = null, blk, halves = [], caps = [], balls = [], matLoad, matBack, T = window.THREE;
  seg(pan, [['solid', 'Solid'], ['glass', 'See-through'], ['cut', 'Cut open']], 'glass', function (v) { mode = v; look(); }, 'Block');
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  var pb = button(bs, 'Pause', function () { run = !run; pb.textContent = run ? 'Pause' : 'Play'; }, true);
  button(bs, 'Look along the rail', function () { if (mini) { mini.tags.visible = false; mini.look(-1.5708, 0.07, 0.72); } }, true);
  button(bs, '3D view', function () { if (mini) { mini.tags.visible = true; mini.look(-0.6, 0.4, 1); } }, true);
  pan.appendChild(el('<div class="read"><dl class="kv" style="grid-template-columns:auto 1fr;gap:8px 10px;align-items:start">' +
    '<dt><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#e8590c"></span></dt><dd style="font-family:inherit">Orange balls are squeezed between the block and the groove in the rail. They carry the load and roll as the block moves.</dd>' +
    '<dt><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#aab4bf"></span></dt><dd style="font-family:inherit">Grey balls carry nothing. They are travelling back through a tunnel in the block to be used again.</dd>' +
    '<dt><span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:#3a424c"></span></dt><dd style="font-family:inherit">Dark end caps scoop the balls out of the groove and turn them round into the return tunnel.</dd></dl>' +
    '<p class="cap">There are four loops of balls: two run above the narrow waist of the rail and two below it, on each side. The lower loops stop the block lifting off, the upper loops carry weight pressing down, and together they resist pushes from any side. Drawn simplified, with larger balls than a real HGH15 block.</p></div>'));
  function look() {
    halves.concat(caps).forEach(function (h) {
      var m = h.mesh.material, glass = mode === 'glass';
      m.transparent = glass; m.opacity = glass ? (h.cap ? 0.3 : 0.2) : 1; m.depthWrite = !glass; m.needsUpdate = true;
      h.mesh.visible = !(mode === 'cut' && h.front); h.mesh.children.forEach(function (e) { e.material.opacity = glass ? 0.25 : 0.4; });
    });
  }
  var HALF = [[-17, 3], [-8.3, 3], [-8.3, 6.6], [-5.6, 9], [-8.3, 11.4], [-8.3, 15.8], [0, 15.8], [0, 19.5], [-17, 19.5]];
  var LB = 40, CAP = 7, BR = 1.45, N = 26;
  // the four loops: where the loaded row runs (in the rail groove) and where its return tunnel is (inside the block)
  var LOOPS = [{ l: [-6.5, 7.3], r: [-13, 6.6] }, { l: [-6.5, 10.7], r: [-13, 13.2] }, { l: [6.5, 7.3], r: [13, 6.6] }, { l: [6.5, 10.7], r: [13, 13.2] }];
  LOOPS.forEach(function (c) { var hx = (c.r[0] - c.l[0]) / 2, hz = (c.r[1] - c.l[1]) / 2; c.rad = Math.hypot(hx, hz); c.e = [hx / c.rad, hz / c.rad]; c.m = [(c.l[0] + c.r[0]) / 2, (c.l[1] + c.r[1]) / 2]; c.per = 2 * LB + 2 * Math.PI * c.rad; });
  function track(c, s) { // returns [x, y, z, loaded]
    var a, R = c.rad;
    if (s < LB) return [-LB / 2 + s, c.l[0], c.l[1], 1];
    s -= LB; if (s < Math.PI * R) { a = s / R; return [LB / 2 + R * Math.sin(a), c.m[0] - c.e[0] * R * Math.cos(a), c.m[1] - c.e[1] * R * Math.cos(a), 0]; }
    s -= Math.PI * R; if (s < LB) return [LB / 2 - s, c.r[0], c.r[1], 0];
    s -= LB; a = s / R; return [-LB / 2 - R * Math.sin(a), c.m[0] + c.e[0] * R * Math.cos(a), c.m[1] + c.e[1] * R * Math.cos(a), 0];
  }
  mini = mini3d(row.firstChild, function (A) {
      var C = A.COL, S = 0.001;
      A.sect(A.K.RAIL, 0, 150, C.steel);
      for (var hx = -60; hx <= 60; hx += 40) A.cyl('z', hx, 0, 15, 2.4, 0.5, C.bolt);
      blk = A.group(); A.into(blk);
      [1, -1].forEach(function (sg) {
        var P = HALF.map(function (q) { return [q[0] * sg, q[1]]; }); if (sg < 0) P.reverse();
        halves.push({ mesh: A.sect(P, 0, LB, C.block), front: sg > 0 });
        caps.push({ mesh: A.sect(P, -(LB + CAP) / 2, CAP, C.part), front: sg > 0, cap: 1 }); caps.push({ mesh: A.sect(P, (LB + CAP) / 2, CAP, C.part), front: sg > 0, cap: 1 });
      });
      var geo = new T.SphereGeometry(BR * S, 14, 10); matLoad = new T.MeshLambertMaterial({ color: 0xe8590c }); matBack = new T.MeshLambertMaterial({ color: 0xaab4bf });
      A.keep(geo); A.keep(matLoad); A.keep(matBack);
      LOOPS.forEach(function (c, ci) { for (var i = 0; i < N; i++) { var m = new T.Mesh(geo, matBack); blk.add(m); balls.push({ m: m, c: c, k: i / N }); } });
      A.into(null);
      A.tag('Rail (fixed)', [-70, 0, 15], [-58, 0, 42]);
    }, { yaw: -0.6, pitch: 0.4, spin: false, pad: 0.7, tick: function (dt) {
      if (run) tt += dt;
      var xb = 36 * Math.sin(tt * 0.9); blk.position.x = xb * 0.001;
      balls.forEach(function (b) {
        var s = (((b.k * b.c.per - xb / 2) % b.c.per) + b.c.per) % b.c.per, p = track(b.c, s);
        b.m.position.set(p[0] * 0.001, p[2] * 0.001, -p[1] * 0.001); b.m.material = p[3] ? matLoad : matBack;
      });
    } });
  if (mini) look();
});
