/* Build, run and maintain: T-nut close-up, tramming bench, maintenance map. Built on CNC.Mini, CNC.Model and the shared kit. */

/* ---------- how a T-nut grips ---------- */
W('tnut3d', function (host) {
  var U = stage3d(host, 'How a T-nut grips', 'One M5 bolt, one joining plate and one hammer-head T-nut in a 2040 bar, seen from the end');
  var t = 0, ok = true, auto = !RM, dir = 1, hold = 0, glassOn = true, nutG, boltG, plateG, extMats = [], last = '';
  var s = sliders(U.pan, [{ k: 't', label: 'Tighten the bolt', min: 0, max: 100, step: 1, val: 0, unit: '%' }], function (v) { t = v.t / 100; auto = false; bt.textContent = 'Run'; });
  seg(U.pan, [[1, 'Nut turns as it should'], [0, 'Nut fails to turn']], 1, function (v) { ok = !!+v; }, 'Nut behaviour');
  var bs = el('<div class="btns"></div>'); U.pan.appendChild(bs);
  var bt = button(bs, auto ? 'Pause' : 'Run', function () { auto = !auto; bt.textContent = auto ? 'Pause' : 'Run'; }, true);
  function glass() { gb.textContent = glassOn ? 'Solid bar' : 'See through the bar'; extMats.forEach(function (m) { m.transparent = glassOn; m.opacity = glassOn ? 0.3 : 1; m.depthWrite = !glassOn; m.needsUpdate = true; }); }
  var gb = button(bs, '', function () { glassOn = !glassOn; glass(); }, true);
  var read = el('<div class="read" aria-live="polite"></div>'); U.pan.appendChild(read);
  function show() {
    var h;
    if (ok) h = t < 0.05 ? '<span class="big">Dropped in</span><p style="margin:6px 0 0">The nut is narrower than the slot opening one way round, so it drops straight in from above, anywhere along the bar.</p>' :
      t < 0.4 ? '<span class="big">Turning</span><p style="margin:6px 0 0">The first turn of the bolt drags the nut round with it. After a quarter turn its long side lies across the slot and its ends hit the slot walls, so it cannot turn any further.</p>' :
      t < 0.75 ? '<span class="big">Pulling up</span><p style="margin:6px 0 0">Now the nut cannot spin, so the bolt screws into it and pulls it up under the two lips of the slot.</p>' :
      '<span class="big ok">Clamped</span><p style="margin:6px 0 0">The lips are squeezed between the nut below and the plate above. Friction on those faces is what holds the joint. That is why a T-slot joint must be properly tight.</p>';
    else h = t < 0.05 ? '<span class="big">Dropped in</span><p style="margin:6px 0 0">Same start. But this time swarf in the slot, a burr, or a nut put in at an angle stops it from turning.</p>' :
      t < 0.4 ? '<span class="big no">Not turning</span><p style="margin:6px 0 0">The bolt turns and the nut stays lined up with the slot. Nothing looks wrong from outside.</p>' :
      t < 0.75 ? '<span class="big no">Lifting out</span><p style="margin:6px 0 0">The nut is still narrow enough to pass through the opening, so the bolt simply pulls it back up out of the slot.</p>' :
      '<span class="big no">Holding nothing</span><p style="margin:6px 0 0">The bolt feels tight because the nut is jammed against the plate. But nothing grips the bar, and the plate can be wiggled by hand. Check every joint by trying to move it after tightening.</p>';
    if (h !== last) { read.innerHTML = h; last = h; }
  }
  mini3d(U.st, function (A) {
    var C = A.COL, K = A.K;
    var ex = A.put(K.ext(40, 20, 70), [0, 0, 0], '+y'); ex.traverse(function (m) { if (m.isMesh) { m.material = m.material.clone(); extMats.push(m.material); } });
    nutG = A.group(); A.into(nutG); A.box(0, 0, 0, 5.6, 9.2, 2.6, 0xd4a017); A.cyl('z', 0, 0, 1.6, 2.8, 1.4, 0xd4a017); A.into(null);
    plateG = A.group(); A.into(plateG); A.box(0, 0, 0, 38, 26, 3, C.bracket); A.cyl('z', -10, 0, 1.55, 3.1, 0.2, 0x2b3138); A.into(null);
    boltG = A.group(); A.into(boltG); A.cyl('z', 0, 0, 1.6, 4.6, 3.2, C.bolt); A.cyl('z', 0, 0, -5, 2.5, 10, C.thread); A.box(0, 0, 3.3, 1.2, 5, 0.3, 0xffffff); A.into(null);
    A.tag('T-nut', [2, -5, 0], [12, -18, -12], nutG); A.tag('Slot lips', [-10, -35, 9], [-32, -44, -6]); A.tag('Plate', [-18, -13, 0], [-34, -20, 12], plateG); A.tag('M5 bolt', [0, 0, 3], [12, -4, 16], boltG);
  }, { yaw: -0.24, pitch: 0.2, spin: false, pad: 0.8, tagK: 0.085, aspect: '16 / 11', tick: function (dt) {
    if (auto) { if (hold > 0) hold -= dt; else { t += dir * dt * 0.22; if (t >= 1) { t = 1; dir = -1; hold = 1.6; } if (t <= 0) { t = 0; dir = 1; hold = 0.8; } s._set('t', Math.round(t * 100)); } }
    var S = 0.001, X = 10, Y = -22, a = clamp(t / 0.4, 0, 1), b = clamp((t - 0.4) / 0.35, 0, 1), nz, pz;
    if (ok) { nz = lerp(6.3, 6.9, b); pz = lerp(13.4, 11.5, clamp((t - 0.3) / 0.45, 0, 1)); nutG.rotation.y = a * Math.PI / 2; plateG.rotation.z = 0; }
    else { nz = lerp(6.3, 10.6, b); pz = 13.4 + 0.5 * b; nutG.rotation.y = 0; plateG.rotation.z = t > 0.75 ? 0.035 * Math.sin(performance.now() / 260) : 0; }
    nutG.position.set(X * S, nz * S, -Y * S); plateG.position.set(0, pz * S, -Y * S);
    boltG.position.set(X * S, (pz + 1.5) * S, -Y * S); boltG.rotation.y = -t * 9;
    show();
  } });
  glass(); show();
});

/* ---------- tramming ---------- */
W('tram3d', function (host) {
  var U = stage3d(host, 'Tramming bench', 'A bent rod in the collet, swung by hand, shows which way the spindle leans');
  var R = 110, L = 215, ang = 0, auto = !RM, G, SW, gapBar, last = '', S = 0.001, T = window.THREE;
  var s = sliders(U.pan, [
    { k: 'lr', label: 'Lean sideways', min: -2, max: 2, step: 0.1, val: 1.2, fmt: function (v) { return v ? fx(Math.abs(v), 1) + '° ' + (v > 0 ? 'right' : 'left') : 'none'; } },
    { k: 'fb', label: 'Lean front to back', min: -2, max: 2, step: 0.1, val: -0.6, fmt: function (v) { return v ? fx(Math.abs(v), 1) + '° ' + (v > 0 ? 'back' : 'front') : 'none'; } },
    { k: 'a', label: 'Swing the arm', min: 0, max: 360, step: 5, val: 0, unit: '°' }], function (v, k) { if (k === 'a') { ang = v.a; auto = false; bt.textContent = 'Swing by itself'; } });
  var bs = el('<div class="btns"></div>'); U.pan.appendChild(bs);
  var bt = button(bs, auto ? 'Stop the swing' : 'Swing by itself', function () { auto = !auto; bt.textContent = auto ? 'Stop the swing' : 'Swing by itself'; }, true);
  button(bs, 'Make it true', function () { s._set('lr', 0); s._set('fb', 0); }, true);
  var read = el('<div class="read" aria-live="polite"></div>'); U.pan.appendChild(read);
  function tipY(a) { var v = new T.Vector3(R * S, -L * S, 0).applyAxisAngle(new T.Vector3(0, 1, 0), a).applyEuler(G.rotation); return v; }
  mini3d(U.st, function (A) {
    var C = A.COL, K = A.K;
    A.box(0, 0, -9, 380, 380, 18, C.mdf); A.cyl('z', 0, 0, 0.1, R + 1.2, 0.3, 0x0f8a7e); A.cyl('z', 0, 0, 0.2, R - 1.2, 0.3, C.mdf);
    G = A.group(); A.into(G);
    A.box(0, 44, -60, 120, 12, 190, C.alu); A.box(0, 22, -90, 96, 34, 44, C.part); A.box(0, 22, -10, 96, 34, 30, C.part);
    A.put(K.spindle({ bit: false }), [0, 0, -200], '+x', '+z');
    SW = A.group(G); A.into(SW);
    A.cyl('z', 0, 0, -172, 3, 46, C.steel); A.box(R / 2, 0, -192, R + 6, 6, 6, C.steel); A.cyl('z', R, 0, -204, 2.2, 22, C.steel); A.cyl('z', R, 0, -214, 1.2, 3, C.bit);
    A.into(null);
    gapBar = A.box(0, 0, 0, 5, 5, 1, 0xd9363e);
    A.tag('Table', [150, -190, 0], [200, -230, 20]); A.tag('Tram rod', [40, 0, -186], [120, -60, -120], SW); A.tag('Spindle', [30, -20, -60], [150, -90, 10], G);
  }, { yaw: -0.5, pitch: 0.24, spin: false, pad: 0.86, tagK: 0.07, aspect: '16 / 13', tick: function (dt) {
    if (auto) { ang = (ang + dt * 50) % 360; s._set('a', Math.round(ang / 5) * 5); }
    G.rotation.set(s.fb * Math.PI / 180, 0, s.lr * Math.PI / 180); SW.rotation.y = ang * Math.PI / 180;
    var mn = 1e9, i, g = [], v;
    for (i = 0; i < 72; i++) { v = tipY(i * Math.PI / 36).y; if (v < mn) mn = v; }
    G.position.y = -mn + 0.0004;
    [0, 90, 180, 270].forEach(function (d) { g.push((tipY(d * Math.PI / 180).y - mn) / S); });
    v = tipY(ang * Math.PI / 180); var gap = (v.y - mn) / S;
    gapBar.visible = gap > 0.08; gapBar.scale.y = Math.max(gap, 0.01); gapBar.position.set(v.x, gap * S / 2 + 0.0004, v.z);
    var lean = Math.sqrt(s.lr * s.lr + s.fb * s.fb), mx = Math.max.apply(null, g), tips = [];
    if (Math.abs(g[0] - g[2]) > 0.15) tips.push(g[0] > g[2] ? 'The gap is bigger on the right, so the nose of the spindle leans to the right. Loosen the mount and nudge the nose to the left.' : 'The gap is bigger on the left, so the nose of the spindle leans to the left. Loosen the mount and nudge the nose to the right.');
    if (Math.abs(g[1] - g[3]) > 0.15) tips.push(g[1] > g[3] ? 'The gap is bigger at the back, so the nose leans toward the back. Put a shim behind the bottom of the spindle mount.' : 'The gap is bigger at the front, so the nose leans toward the front. Put a shim behind the top of the spindle mount.');
    var h = '<dl class="kv"><dt>Gap under the tip now</dt><dd class="' + (gap < 0.1 ? 'ok' : 'no') + '">' + fx(gap, 2) + ' mm</dd><dt>Gap at right, left</dt><dd>' + fx(g[0], 1) + ', ' + fx(g[2], 1) + ' mm</dd><dt>Gap at back, front</dt><dd>' + fx(g[1], 1) + ', ' + fx(g[3], 1) + ' mm</dd><dt>Ridge from a 25 mm bit</dt><dd class="' + (lean < 0.05 ? 'ok' : '') + '">' + fx(25 * Math.tan(lean * Math.PI / 180), 2) + ' mm</dd></dl>' +
      (mx < 0.15 ? '<p style="margin:6px 0 0" class="ok">The tip touches all the way round. The spindle is in tram.</p>' : '<p style="margin:6px 0 0">' + tips.join(' ') + '</p>') +
      '<p class="cap">The rod reaches ' + R + ' mm from the centre. A longer rod shows the same lean as a bigger gap, which is why a long arm is more sensitive.</p>';
    if (h !== last) { read.innerHTML = h; last = h; }
  } });
});

/* ---------- maintenance map ---------- */
/* Kept on CNC so tools/build-pages.js can also write it into the static pages. */
CNC.MAINT = {
  session: ['Session', ['rail', 'screw', 'spoil', 'spindle', 'bit'], [
    ['Vacuum chips and dust off the rails, the screws and the table', 'Dust holds moisture against bare steel and works into the blocks and nuts as grit.'],
    ['Blow or brush out the collet and its nut', 'One grain of dust under the collet makes the bit wobble.'],
    ['Look at the cutting edges of the bit', 'A chipped or shiny, rounded edge burns the wood and loads the machine.'],
    ['Listen while the axes jog end to end', 'A new click, grind or squeak is the earliest warning you get.']]],
  week: ['Weekly', ['rail', 'screw', 'chain', 'limit'], [
    ['Wipe the rails and screws with a lightly oiled rag', 'A thin film of oil stops rust. In monsoon months do this even if the machine was not used.'],
    ['Run each cable chain through its full travel and watch the cables', 'A cable that rubs or kinks will break inside its insulation and give faults that come and go.'],
    ['Press each limit switch by hand and watch the sender', 'A switch that has stopped working shows itself here and not as a crash.'],
    ['Press the E-stop and check that everything stops', 'You need to know it works before the day you need it.']]],
  month: ['Monthly', ['block', 'coupler', 'bearing', 'plate', 'zaxis', 'motor'], [
    ['Grease the 12 rail blocks and the 4 ball nuts', 'One or two small pumps each, then run the axis end to end and wipe off what comes out.'],
    ['Check every coupler clamp screw', 'Draw a pen line across shaft and coupler. If the line breaks later, it slipped.'],
    ['Push and pull each screw endways by hand', 'Any click or movement means the lock nut at the fixed end has loosened.'],
    ['Go round every bolt with a hex key, printed parts first', 'Plastic creeps under a bolt, so these joints loosen fastest.'],
    ['Look for cracks in printed parts, mostly around bolt holes', 'A cracked mount behaves like backlash. Print a spare before it fails.'],
    ['Measure backlash on each axis and write it down', 'A number that grows from month to month tells you something is wearing or loosening.']]],
  season: ['Season', ['spoil', 'gantry', 'spindle', 'cross'], [
    ['Re-surface the spoilboard', 'MDF swells and shrinks with humidity, so its top stops being flat.'],
    ['Check gantry squareness with the two diagonals', 'Switches and brackets shift a little over months.'],
    ['Re-check spindle tram', 'A hard crash or a re-tightened mount can tilt it.'],
    ['Check the base frame bolts and the diagonals of the base', 'The frame carries everything else.'],
    ['Open the electronics box with the power off: blow out dust, check terminals and fans', 'Screw terminals work loose with heat cycles, and a loose terminal gets hot.'],
    ['Trim router: check the brushes. Water-cooled spindle: change the coolant', 'Both wear out quietly.']]]
};

W('maint', function (host) {
  var SETS = CNC.MAINT;
  var body = frame(host, 'Maintenance map', 'Pick an interval. The parts it concerns light up on the machine, and the jobs are listed below it');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var m = null, cur = 'session', pan = row.lastChild;
  try { m = new CNC.Model(row.firstChild, {}); } catch (e) { row.firstChild.innerHTML = '<p class="cap">The 3D view could not start in this browser. The lists still work.</p>'; }
  seg(pan, Object.keys(SETS).map(function (k) { return [k, SETS[k][0]]; }), cur, function (v) { cur = v; show(); }, 'Interval');
  var ul = el('<ul class="checks"></ul>'), read = el('<p class="cap" aria-live="polite"></p>'); pan.appendChild(ul); pan.appendChild(read);
  function upd() { var n = $$('input:checked', ul).length, t = SETS[cur][2].length; read.innerHTML = n === t ? '<span class="ok">All ' + n + ' done.</span> Nothing is saved here, so note the date in your maintenance log.' : n + ' of ' + t + ' done.'; }
  function show() {
    var st = SETS[cur]; if (m) m.highlight(st[1]);
    ul.innerHTML = '';
    st[2].forEach(function (t, i) { var id = 'mt-' + cur + '-' + i, li = el('<li><label for="' + id + '"><input type="checkbox" id="' + id + '"><span><b style="font-weight:600">' + t[0] + '.</b> ' + t[1] + '</span></label></li>'); li.querySelector('input').addEventListener('change', upd); ul.appendChild(li); });
    upd();
  }
  show();
});
