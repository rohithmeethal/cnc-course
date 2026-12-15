/* Widgets for the build, run and advanced lessons. */

W('grblcalc', function (host) {
  var body = frame(host, 'Settings calculator for your machine', 'GRBL-style settings worked out from the screw, the motor and your driver switches');
  var row = el('<div class="w-row"><div class="w-panel"></div><div class="w-stage"></div></div>'); body.appendChild(row);
  var pan = row.firstChild, out = el('<div class="tbl" style="margin:0"></div>'), micro = 8; row.lastChild.appendChild(out);
  var d = el('<div><span class="cap">Microstepping set on the drivers</span><br></div>'); seg(d, [[4, '1/4'], [8, '1/8'], [16, '1/16']], 8, function (v) { micro = v; calc(); }, 'Microstepping'); pan.appendChild(d);
  var s = sliders(pan, [{ k: 'v', label: 'Top speed, X and Y', min: 1000, max: 6000, step: 100, val: 3000, unit: 'mm/min' }, { k: 'a', label: 'Acceleration, X and Y', min: 50, max: 800, step: 10, val: 250, unit: 'mm/s²' }], calc);
  function calc() {
    var spm = 200 * micro / 5, hz = s.v / 60 * spm, t = s.v / 60 / s.a, dist = 0.5 * s.a * t * t;
    var rows = [['$100, $101, $102', spm, 'Steps per mm for X, Y, Z: 200 × ' + micro + ' ÷ 5'], ['$110, $111', s.v, 'Top speed for X and Y, mm/min'], ['$112', Math.round(s.v * 0.5), 'Top speed for Z. Keep Z slower: it lifts the spindle'], ['$120, $121', s.a, 'Acceleration for X and Y, mm/s²'], ['$122', Math.round(s.a * 0.6), 'Acceleration for Z'], ['$130, $131', 1220, 'Travel of X and Y in mm. Measure yours'], ['$132', 130, 'Travel of Z in mm. Measure yours'], ['$22', 1, 'Homing cycle on'], ['$20', 1, 'Soft limits on (needs homing)'], ['$24 / $25', '100 / 1500', 'Homing speeds: slow latch pass / fast seek pass'], ['$27', 3, 'Pull-off distance from the switch, mm']];
    out.innerHTML = '<table><thead><tr><th>Setting</th><th>Value</th><th>Meaning</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td class="num"><code>' + r[0] + '</code></td><td class="num">' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table><p class="cap" style="margin-top:8px">Pulse rate at top speed: <b class="' + (hz > 30000 ? 'no' : 'ok') + '">' + fx(hz / 1000, 1) + ' kHz</b>' + (hz > 30000 ? ' (too fast for an 8-bit GRBL board, fine for 32-bit boards)' : '') + '. The axis needs ' + fx(t, 2) + ' s and ' + fx(dist, 0) + ' mm to reach top speed. Start with these, then raise speed and acceleration in small steps until a motor stalls, and back off by a third.</p>';
  }
  calc();
});

W('calib', function (host) {
  var body = frame(host, 'Steps-per-mm correction', 'Command a long move, measure what really happened, get the corrected setting');
  var f = el('<div class="w-row"><div class="w-panel"><div class="ctl"><label for="cal-s">Current steps per mm</label><span></span><input type="number" id="cal-s" value="320" step="0.001" style="grid-column:1/-1"></div><div class="ctl"><label for="cal-c">Distance you commanded, mm</label><span></span><input type="number" id="cal-c" value="1000" style="grid-column:1/-1"></div><div class="ctl"><label for="cal-m">Distance you measured, mm</label><span></span><input type="number" id="cal-m" value="999.2" step="0.01" style="grid-column:1/-1"></div></div><div class="read w-panel" aria-live="polite"></div></div>');
  body.appendChild(f); var out = f.lastChild;
  function calc() { var a = +$('#cal-s', f).value, c = +$('#cal-c', f).value, m = +$('#cal-m', f).value; if (!(a > 0 && c > 0 && m > 0)) { out.innerHTML = 'Enter three positive numbers.'; return; } var n = a * c / m, e = (m - c) / c * 100; out.innerHTML = 'New steps per mm<span class="big">' + fx(n, 3) + '</span>= ' + a + ' × ' + c + ' ÷ ' + m + '<p class="cap">The axis was ' + (e < 0 ? 'short' : 'long') + ' by ' + fx(Math.abs(e), 3) + '%. A ball screw should be within about 0.02% of its nominal value. If you are much further out than that, suspect your measuring before you change the setting.</p>'; }
  $$('input', f).forEach(function (i) { i.addEventListener('input', calc); }); calc();
});

/* Kept on CNC so tools/build-pages.js can also write it into the static pages. */
CNC.CHECKS = {
  first: ['Safety glasses and ear protection on, sleeves rolled up, no gloves', 'Work is held down and does not move when you push it hard', 'Clamps and screws are outside the path the bit will take', 'Correct bit in the collet, shank at least 20 mm deep, nut tight', 'Machine homed', 'X and Y zero set at the corner your CAM file expects', 'Z zero set on the surface your CAM file expects (top of stock or spoilboard)', 'Dry run done with Z raised 20 mm: the path looks right and stays on the stock', 'Dust extraction on, spindle up to speed', 'Hand near the E-stop or feed hold for the first cut'],
  start: ['Look over the table and the rails: nothing lying where the gantry will travel', 'Mains on, then the electronics. E-stop released', 'Connect the sender and home the machine', 'Jog each axis a short way and listen. It should sound the same as yesterday', 'Fit the bit and check the collet nut is tight', 'Clamp the stock, then set X, Y and Z zero', 'Dust extraction and ear and eye protection ready before the spindle starts'],
  stop: ['Spindle stopped. Lift Z and jog the gantry to the back so the table is clear', 'Take the bit out and put it back in its case', 'Vacuum the table, the rails and the screws', 'Rest the Z axis on a block of wood if it tends to sink', 'Electronics off, then mains off at the wall. Unplug a trim router', 'Note anything odd in the log: a new noise, a loose bolt, a setting you changed', 'In humid months, wipe the rails and screws with an oily rag and cover the machine'],
  power: ['All mains wiring covered. Frame and supply case earthed', 'Motors connected to drivers before power goes on', 'Multimeter shows the expected DC voltage at each driver', 'Driver current and microstep switches set', 'Controller connects and reports its status', 'Each axis jogs 10 mm in the right direction. If reversed, flip the direction setting, not the wires', 'Both Y motors move the same way and the same distance', 'Each limit switch changes state on screen when pressed by hand', 'E-stop stops motion', 'Homing completes on all axes', 'Soft limits stop a jog at the end of travel']
};

W('checklist', function (host, d) {
  var SETS = CNC.CHECKS;
  var items = SETS[d.set], body = frame(host, d.title, 'Tick each item. Nothing is saved, so use it fresh every time'), ul = el('<ul class="checks"></ul>'), read = el('<p class="cap" aria-live="polite"></p>');
  items.forEach(function (t, i) { var id = 'ck-' + d.set + '-' + i, li = el('<li><label for="' + id + '"><input type="checkbox" id="' + id + '"><span>' + t + '</span></label></li>'); li.querySelector('input').addEventListener('change', upd); ul.appendChild(li); });
  function upd() { var n = $$('input:checked', ul).length; read.innerHTML = n === items.length ? '<span class="ok">All ' + n + ' checked. Good to go.</span>' : n + ' of ' + items.length + ' checked.'; }
  body.appendChild(ul); body.appendChild(read); upd();
});

/* Kept on CNC so tools/build-pages.js can also write it into the static pages. */
CNC.FAULTS = {
  'Cuts are the wrong size by the same amount every time': ['Steps per mm not calibrated: run the calibration move and correct the setting.', 'Bit diameter in CAM does not match the real bit. Measure the bit with calipers.', 'Toolpath is on the wrong side of the line (on-line instead of outside).'],
  'Position drifts during a job, and cuts shift sideways': ['Lost steps: feed rate or acceleration too high for the motor torque. Lower both by a third.', 'Driver current set too low, or driver overheating and cutting out.', 'A coupler clamp screw is loose, so the motor shaft slips inside it. Mark shaft and coupler with a pen line, run the job, and see if the lines still meet.', 'Electrical noise causing extra pulses: check shielding and keep signal wires away from the spindle cable.'],
  'Circles come out slightly flat or oval': ['Backlash: check for a loose ball nut bracket, loose FM12 lock nut or a loose coupler.', 'One axis is miscalibrated compared with the other.', 'The gantry is not square to the Y axis: re-square it.'],
  'Rectangles come out as parallelograms': ['Gantry racked: one Y side is ahead of the other. Square it, then home with a switch on each side.', 'Check the diagonals of the base frame as well.'],
  'Wavy edge and a loud squeal (chatter)': ['Bit sticking out too far: push it deeper into the collet.', 'Cut too deep or too wide for the machine. Halve the depth per pass.', 'Something loose: a rail block bolt, a nut bracket or a printed part. Go round with a hex key.', 'Spindle speed too high for the feed: raise the feed or lower the rpm.'],
  'Burn marks on the wood': ['Chip load too small: feed faster or lower the rpm.', 'Blunt bit. Carbide bits last long but not for ever, and MDF dulls them quickly.', 'The tool is pausing in the cut. Avoid dwells and sharp slow-downs in corners.'],
  'A motor whines but does not turn, or stutters': ['One motor wire is loose or the coil pairs are mixed up. Check A+ A− and B+ B− with a multimeter.', 'Speed or acceleration too high: the motor stalls.', 'Mechanical binding: disconnect the coupler and turn the screw by hand. It should turn smoothly along the whole travel.'],
  'The Z axis drops when the power goes off': ['Normal for a ball screw: it is so efficient that the weight of the spindle can turn it. Park Z on a block, or choose a Z motor with a brake.'],
  'Depth of cut varies across the table': ['Spoilboard has not been surfaced, or has swollen with humidity. Surface it again.', 'Spindle not trammed: the bit is not at a right angle to the table.', 'Stock is not lying flat: add more hold-down in the middle.'],
  'Homing fails or an axis homes the wrong way': ['The axis moves away from its switch: flip the homing direction setting for that axis ($23 on GRBL-family controllers).', 'It reaches the switch and carries on: the switch is not wired, or its signal is inverted. Watch the switch state on the sender screen while pressing it by hand.', 'It stops short with alarm 9: the maximum travel setting is smaller than the real travel.', 'It stops with alarm 8: the pull-off distance is too small to release the switch.'],
  'The machine is in alarm as soon as it is switched on': ['Normal when homing is enabled: the controller wants to be homed. Press Home.', 'A limit switch is pressed, or one of its wires has come off. Normally-closed wiring reports a broken wire as a pressed switch.', 'The E-stop is still pressed.'],
  'Bits keep breaking': ['Depth per pass too great for the bit. Start at half the bit diameter.', 'A rapid move through material: the safe height is too low or Z zero was set wrongly.', 'The work or a cut-out piece moved into the bit. Add tabs and hold-down.', 'Chips packing in a deep slot. Use an upcut bit, extraction, or widen the slot in two passes.', 'Too much stick-out, or a worn collet letting the bit wobble.'],
  'The cut does not go all the way through, or goes too deep': ['Z zero was set on the wrong surface for this file: top of the stock against top of the spoilboard.', 'The sheet is thicker or thinner than the figure entered in CAM. Measure it.', 'The bit slipped up or down in the collet. Clean and tighten, or replace the collet.', 'Z lost steps on a fast plunge or a fast lift. Lower the Z speed and acceleration.'],
  'Fuzzy or chipped edges': ['Wrong spiral for the face that matters: downcut for a clean top, upcut for a clean bottom, compression for both.', 'Blunt bit.', 'Feed too slow for the spindle speed, so the edge rubs.', 'Thin veneer lifting: put masking tape over the cut line, or leave 0.3 mm and take a finishing pass.'],
  'The part comes loose before the job ends': ['No tabs, or tabs too thin. Use four or more, 6 mm wide and 2 mm thick, in plywood.', 'Hold-down only at the edges of a sheet that bows in the middle.', 'Tape and glue hold-down on a dusty or oily surface.'],
  'The spindle will not start, or the VFD shows a fault': ['The VFD is set to take its start signal from its own keypad and not from the controller, or the other way round.', 'An overcurrent fault on start: the acceleration time in the VFD is too short. Set 3 to 5 seconds.', 'One of the three spindle wires is loose. Check with the power off and after a five-minute wait.', 'The controller has no spindle output configured, so M3 does nothing.'],
  'Motors or drivers get very hot': ['Driver current set above the motor rating. Go one switch setting lower.', 'No idle current reduction: on most drivers one switch halves the current when the motor stands still. Turn it on.', 'No airflow in the electronics box. Add a fan.'],
  'The sender will not connect': ['Wrong port or the wrong baud rate (115200 for GRBL-family boards).', 'A charge-only USB cable. Use a short data cable with ferrites.', 'Another program is already holding the port. Close it.', 'The board needs a driver installed on the computer for its USB chip.'],
  'Random stops, alarms or lost connection when the spindle runs': ['Electrical noise. Use shielded cable for the spindle, earth the shield, fit ferrites on the USB cable.', 'Limit switches wired without shielding next to motor cables. Reroute them, and wire them normally closed.']
};

W('trouble', function (host) {
  var T = CNC.FAULTS;
  var body = frame(host, 'Fault finder', 'Choose what you see. Causes are listed with the most likely first');
  var sel = el('<select id="tr-sel" aria-label="Symptom" style="width:100%"></select>'); Object.keys(T).forEach(function (k) { var o = document.createElement('option'); o.textContent = k; sel.appendChild(o); });
  var out = el('<div class="read" aria-live="polite"></div>'); body.appendChild(sel); body.appendChild(out);
  function show() { out.innerHTML = '<ol style="margin:0">' + T[sel.value].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'; }
  sel.addEventListener('change', show); show();
});

W('tlo', function (host) {
  var body = frame(host, 'Tool length offset', 'Every bit sticks out a different amount. Measure it, or the machine cuts at the wrong depth');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 600, 320), ctx = c.ctx, pan = row.lastChild, LEN = [44, 62, 30], tool = 0, known = 44, measure = true, seq = null, x = 430, z = 60, msg = 'Tool 1 is loaded and Z zero was set with it on top of the work.';
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  [0, 1, 2].forEach(function (i) { button(bs, 'Change to tool ' + (i + 1), function () { start(i); }, i !== 1); });
  var lab = el('<label style="display:flex;gap:8px;align-items:center;font-size:14.5px"><input type="checkbox" id="tlo-m" checked> Measure on the tool setter after each change</label>'); pan.appendChild(lab); lab.firstChild.addEventListener('change', function (e) { measure = e.target.checked; });
  var read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  var surf = 230, sens = 250, sx = 110; // y of work surface and sensor top; spindle nose y = zNose
  function start(i) { tool = i; seq = { step: 0 }; msg = 'Spindle lifts. You swap in tool ' + (i + 1) + ' by hand.'; z = 60; }
  function mv(cur, to, sp, dt) { var d = to - cur; return Math.abs(d) <= sp * dt ? to : cur + Math.sign(d) * sp * dt; }
  var lp = loop(function (t, dt) {
    if (seq) {
      if (seq.step === 0) { z = mv(z, 40, 120, dt); if (z === 40) seq.step = measure ? 1 : 4; }
      else if (seq.step === 1) { msg = 'It moves over the tool setter, a switch at a fixed, known spot.'; x = mv(x, sx, 260, dt); if (x === sx) seq.step = 2; }
      else if (seq.step === 2) { msg = 'It comes down slowly until the tip presses the switch.'; var tz = sens - LEN[tool]; z = mv(z, tz, 95, dt); if (z === tz) { known = LEN[tool]; seq.step = 3; seq.w = 0; } }
      else if (seq.step === 3) { msg = 'Touch. This tool is ' + (LEN[tool] - LEN[0] >= 0 ? (LEN[tool] - LEN[0]) + ' mm longer' : (LEN[0] - LEN[tool]) + ' mm shorter') + ' than tool 1. The controller stores that as the tool length offset.'; seq.w += dt; if (seq.w > 1.4) { seq.step = 4; } }
      else if (seq.step === 4) { z = mv(z, 40, 120, dt); if (z === 40) seq.step = 5; }
      else if (seq.step === 5) { x = mv(x, 430, 260, dt); if (x === 430) seq.step = 6; }
      else if (seq.step === 6) { var tz2 = surf - known; msg = 'The program says: go to Z0, the top of the work.'; z = mv(z, tz2, 90, dt); if (z === tz2) { var e = LEN[tool] - known; msg = e === 0 ? 'The tip stops exactly on the surface. The offset made the new bit behave like the old one.' : e > 0 ? 'Crash. The controller still thinks the old bit is loaded, so this longer bit is driven ' + e + ' mm into the work.' : 'Cutting air. The controller still thinks the old bit is loaded, so this shorter bit stops ' + (-e) + ' mm above the work.'; seq = null; } }
    }
    var C = cols(); ctx.clearRect(0, 0, c.w, c.h);
    ctx.fillStyle = C.mdf; ctx.globalAlpha = 0.5; ctx.fillRect(20, 270, 560, 30); ctx.globalAlpha = 1; ctx.fillStyle = C.mdf; ctx.fillRect(300, surf, 260, 40); label(ctx, 'work', 540, surf + 26, C.ink, 'right', 12);
    ctx.fillStyle = C.part; ctx.fillRect(sx - 26, sens + 6, 52, 14); ctx.fillStyle = C.warn; ctx.fillRect(sx - 14, sens, 28, 8); label(ctx, 'tool setter', sx, 296, C.ink2, 'center', 12);
    ctx.strokeStyle = C.accent; ctx.setLineDash([5, 4]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(290, surf); ctx.lineTo(580, surf); ctx.stroke(); ctx.setLineDash([]); label(ctx, 'Z0', 584, surf + 4, C.accent, 'left', 12);
    // spindle and bit
    ctx.fillStyle = C.metal; ctx.fillRect(x - 28, z - 110, 56, 100); ctx.fillStyle = C.metal2; ctx.fillRect(x - 12, z - 10, 24, 10);
    var tip = z + LEN[tool], bad = tip > surf + 0.5 && x > 290; ctx.fillStyle = bad ? C.bad : C.steel; ctx.fillRect(x - 4, z, 8, LEN[tool]);
    label(ctx, 'tool ' + (tool + 1), x, z - 118, C.ink, 'center', 12);
    read.innerHTML = '<p style="margin:0 0 6px">' + msg + '</p><dl class="kv"><dt>Real length of this bit</dt><dd>' + LEN[tool] + ' mm</dd><dt>Length the controller believes</dt><dd class="' + (known === LEN[tool] ? 'ok' : 'no') + '">' + known + ' mm</dd></dl>';
  });
});

W('atc', function (host) {
  var body = frame(host, 'Automatic tool change, step by step', 'An ATC spindle swaps its own tool holder at a rack on the edge of the table');
  var c = canvas(body, 720, 300), ctx = c.ctx, read = el('<div class="read" aria-live="polite"></div>'), bs = el('<div class="btns"></div>'); body.appendChild(bs); body.appendChild(read);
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
  ], i = 0, f = 0, playing = !RM;
  var pb = button(bs, playing ? 'Pause' : 'Play', function () { playing = !playing; pb.textContent = playing ? 'Pause' : 'Play'; }, true);
  button(bs, 'Next step', function () { playing = false; pb.textContent = 'Play'; i = (i + 1) % K.length; f = 1; lp.kick(); });
  button(bs, 'Restart', function () { i = 0; f = 0; lp.kick(); }, true);
  var lp = loop(function (t, dt) {
    if (playing) { f += dt * 0.75; if (f >= 1.6) { f = 0; i = (i + 1) % K.length; } }
    var a = K[(i + K.length - 1) % K.length], b = K[i], u = clamp(f, 0, 1); if (i === 0) a = b;
    var x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u), hold = u < 1 ? a[2] : b[2], C = cols(); if (u >= 0.5 && a[0] === b[0] && a[1] === b[1]) hold = b[2];
    ctx.clearRect(0, 0, c.w, c.h);
    ctx.fillStyle = C.mdf; ctx.globalAlpha = 0.5; ctx.fillRect(20, 270, 680, 18); ctx.globalAlpha = 1;
    ctx.fillStyle = C.part; ctx.fillRect(490, 224, 180, 8); ctx.fillRect(496, 232, 8, 38); ctx.fillRect(656, 232, 8, 38); label(ctx, 'tool rack', 580, 298, C.ink2, 'center', 12);
    ctx.fillStyle = C.part; ctx.fillRect(64, 256, 52, 14); ctx.fillStyle = C.warn; ctx.fillRect(76, 248, 28, 8); label(ctx, 'tool setter', 90, 298, C.ink2, 'center', 12);
    function holder(hx, hy, n) { ctx.fillStyle = C.steel; ctx.beginPath(); ctx.moveTo(hx - 9, hy - 22); ctx.lineTo(hx + 9, hy - 22); ctx.lineTo(hx + 14, hy); ctx.lineTo(hx - 14, hy); ctx.closePath(); ctx.fill(); ctx.fillRect(hx - 20, hy, 40, 8); ctx.fillRect(hx - 10, hy + 8, 20, 14); ctx.fillStyle = [C.x, C.z, C.good][n]; ctx.fillRect(hx - 3 - n, hy + 22, 6 + 2 * n, n === 1 ? 32 : 22 + n * 4); }
    var inSp = hold === 0 ? 0 : hold === 1 ? 1 : -1;
    ctx.fillStyle = C.metal; ctx.fillRect(x - 32, z - 10, 64, 106); ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.strokeRect(x - 32, z - 10, 64, 106); label(ctx, 'ATC spindle', x, z - 16, C.ink, 'center', 12);
    ctx.fillStyle = C.panel2; ctx.beginPath(); ctx.moveTo(x - 9, z + 74); ctx.lineTo(x + 9, z + 74); ctx.lineTo(x + 14, z + 96); ctx.lineTo(x - 14, z + 96); ctx.closePath(); ctx.fill();
    [0, 1, 2].forEach(function (n) { if (n !== inSp) holder(slot[n], 216, n); });
    if (inSp >= 0) holder(x, z + 96, inSp);
    read.innerHTML = '<span class="cap">Step ' + (i + 1) + ' of ' + K.length + '</span><p style="margin:2px 0 0">' + b[3] + '</p>';
  });
});

W('glossary', function (host) {
  var G = CNC.GLOSS;
  var body = frame(host, 'Glossary', G.length + ' terms used in this course');
  var inp = el('<input type="search" id="gl-q" placeholder="Type to filter, for example: zero" aria-label="Filter glossary" style="width:100%">'), dl = el('<dl class="gloss" style="margin:0"></dl>'); body.appendChild(inp); body.appendChild(dl);
  function show() { var q = inp.value.trim().toLowerCase(), h = G.filter(function (g) { return !q || (g[0] + ' ' + g[1]).toLowerCase().indexOf(q) >= 0; }).map(function (g) { return '<dt>' + g[0] + '</dt><dd>' + g[1] + '</dd>'; }).join(''); dl.innerHTML = h || '<p class="cap">No term matches. Try a shorter word.</p>'; }
  inp.addEventListener('input', show); show();
});
