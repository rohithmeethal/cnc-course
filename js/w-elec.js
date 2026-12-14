/* Widgets for the electronics lessons. */

W('stepdir', function (host) {
  var body = frame(host, 'STEP and DIR on an oscilloscope', 'Two wires per motor carry everything: one pulse = one step, one level = which way');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 620, 250), ctx = c.ctx, pan = row.lastChild, micro = 8, ph = 0, read = el('<div class="read"></div>');
  var s = sliders(pan, [{ k: 'f', label: 'Feed rate (negative = reverse)', min: -6000, max: 6000, step: 100, val: 1500, unit: 'mm/min' }], function () { lp.kick(); });
  seg(pan, [[1, 'Full'], [2, '1/2'], [4, '1/4'], [8, '1/8'], [16, '1/16'], [32, '1/32']], 8, function (v) { micro = v; lp.kick(); }, 'Microstepping');
  pan.appendChild(read);
  var lp = loop(function (t, dt) {
    var C = cols(), spm = 40 * micro, hz = Math.abs(s.f) / 60 * spm, vis = hz ? clamp(Math.log10(hz + 1) * 1.6, 0.4, 9) : 0; ph += dt * vis;
    ctx.clearRect(0, 0, c.w, c.h); ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    for (var gx = 70; gx <= 600; gx += 53) { ctx.beginPath(); ctx.moveTo(gx, 20); ctx.lineTo(gx, 220); ctx.stroke(); }
    label(ctx, 'STEP', 14, 84, C.accent, 'left', 13); label(ctx, 'DIR', 14, 174, C.z, 'left', 13); label(ctx, '5 V', 62, 54, C.ink2, 'right', 11); label(ctx, '0 V', 62, 104, C.ink2, 'right', 11);
    var per = 530 / (vis * 2.2 || 1); ctx.strokeStyle = C.accent; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(70, 100);
    if (hz) for (var x = 70 - ((ph * per) % per); x < 600; x += per) { var a = Math.max(70, x), b = Math.min(600, x + per * 0.4); if (b > 70) { ctx.lineTo(a, 100); ctx.lineTo(a, 50); ctx.lineTo(b, 50); ctx.lineTo(b, 100); } }
    ctx.lineTo(600, 100); ctx.stroke();
    var dy = s.f >= 0 ? 140 : 190; ctx.strokeStyle = C.z; ctx.beginPath(); ctx.moveTo(70, dy); ctx.lineTo(600, dy); ctx.stroke();
    label(ctx, s.f >= 0 ? 'high: move in the positive direction' : 'low: move in the negative direction', 80, dy - 8, C.ink2, 'left', 12);
    label(ctx, hz ? 'Slowed down about ' + fx(hz / (vis * 2.2), 0) + ' times so you can see the pulses' : 'No motion: no pulses', 70, 240, C.ink2, 'left', 12);
    read.innerHTML = '<dl class="kv"><dt>Pulses per mm (200 × ' + micro + ' ÷ 5)</dt><dd>' + spm + '</dd><dt>Pulse rate</dt><dd style="white-space:nowrap">' + fx(hz / 1000, 1) + ' kHz</dd><dt>8-bit GRBL (30 kHz limit)</dt><dd style="white-space:nowrap" class="' + (hz > 30000 ? 'no' : 'ok') + '">' + (hz > 30000 ? 'too fast' : 'fine') + '</dd><dt>32-bit boards (100 kHz and up)</dt><dd style="white-space:nowrap" class="' + (hz > 100000 ? 'mid' : 'ok') + '">' + (hz > 100000 ? 'check board' : 'fine') + '</dd></dl>';
  });
});

W('ctrlpick', function (host) {
  var body = frame(host, 'Which controller suits you?', 'Three questions, one suggestion. A starting point, not a verdict');
  var a = { run: 'usb', lvl: 'tinker', fut: 'basic' }, out = el('<div class="read" aria-live="polite"></div>');
  function q(text, key, opts) { var d = el('<div><p style="margin:0 0 4px;font-weight:600">' + text + '</p></div>'); seg(d, opts, a[key], function (v) { a[key] = v; calc(); }, text); body.appendChild(d); }
  q('How do you want to send jobs to the machine?', 'run', [['usb', 'Laptop on a USB cable'], ['wifi', 'Wi-Fi or SD card, no PC attached'], ['pc', 'A dedicated PC at the machine']]);
  q('How much setup are you happy to do?', 'lvl', [['simple', 'As little as possible'], ['tinker', 'I enjoy configuring things'], ['pro', 'I want industrial-style control']]);
  q('What might you add later?', 'fut', [['basic', 'Just 3-axis wood cutting'], ['more', 'Tool changer, rotary axis or servos']]);
  body.appendChild(out);
  var info = {
    grblhal: ['grblHAL on a 32-bit board', 'The modern successor to GRBL. It runs the two Y motors as a proper pair and squares the gantry on every homing, has high pulse rates, and works with friendly senders such as ioSender and gSender. Choose a board with at least four external driver outputs.'],
    fluid: ['FluidNC on an ESP32 board', 'GRBL-compatible firmware with Wi-Fi built in. You control the machine from a browser on your phone or laptop and set it up with one readable text file. It also squares a dual-motor Y axis during homing.'],
    linux: ['LinuxCNC with a Mesa card', 'Free, open and as capable as industrial controls: real tool tables, rigid tapping, servo loops, custom tool-changer logic. It needs a dedicated PC and more learning than the others.'],
    mach: ['Mach3 or Mach4 with a motion card', 'What most small Indian router builders ship, so local help and spare boards are easy to find. Mach3 is old and no longer developed; Mach4 is its paid successor. Runs on a Windows PC.'],
    grbl: ['Classic GRBL on an Arduino', 'The cheapest way to see an axis move and a good learning tool. It drives both Y motors from one signal, so it cannot square the gantry by itself, and its 30 kHz pulse limit caps speed at fine microstepping.']
  };
  function calc() {
    var s = { grblhal: 0, fluid: 0, linux: 0, mach: 0, grbl: 0 };
    if (a.run === 'usb') { s.grblhal += 2; s.grbl += 1; s.mach += 1; } if (a.run === 'wifi') { s.fluid += 3; } if (a.run === 'pc') { s.linux += 2; s.mach += 1.5; s.grblhal += 1; }
    if (a.lvl === 'simple') { s.grblhal += 1.5; s.fluid += 1.5; s.grbl += 1; s.mach += 1; } if (a.lvl === 'tinker') { s.grblhal += 2; s.fluid += 2; s.linux += 1; } if (a.lvl === 'pro') { s.linux += 3; s.grblhal += 1; }
    if (a.fut === 'basic') { s.grblhal += 1; s.fluid += 1; } else { s.linux += 2; s.grblhal += 2; s.mach += 1; }
    var best = Object.keys(s).sort(function (x, y) { return s[y] - s[x]; }), b = info[best[0]], r = info[best[1]];
    out.innerHTML = 'Suggested<span class="big">' + b[0] + '</span><p style="margin:4px 0">' + b[1] + '</p><p class="cap">Runner-up: ' + r[0] + '.</p>';
  }
  calc();
});

W('wiring', function (host) {
  var body = frame(host, 'Wiring map for one axis', 'Click a wire group or a box to see what it carries and the rule for wiring it');
  var K = {
    mains: ['Mains in: 230 V AC', 'Live, neutral and earth from the wall to the power supply, through a fuse or MCB and a 30 mA RCCB. Earth must reach the supply case and the metal frame of the machine. This is the only part that can kill you: unplug before you touch it.'],
    dc: ['Motor power: 36 V DC', 'Thick wires (1.5 mm² or 16 AWG) from the supply to each driver. Run a separate pair from the supply to every driver (a star), never driver to driver in a chain. Never unplug this while powered.'],
    sig: ['STEP, DIR and ENABLE signals', 'Thin 5 V signal wires from the controller to the driver inputs PUL, DIR and ENA. Each has a + and a − terminal. A common way: join all the + terminals to the controller\'s 5 V, and take each − to its controller pin. Keep these away from motor and spindle cables.'],
    mot: ['Motor phases: A+ A− B+ B−', 'Four wires, two per coil. Use the 18 AWG 4-core shielded cable from the kit. Find coil pairs with a multimeter: the two wires of one coil show a few ohms between them. Never disconnect a motor while the driver is powered. It destroys drivers.'],
    lim: ['Limit switch', 'Two-core shielded cable (22 AWG in the kit) to a controller input. Wire it normally closed (NC): the signal is present all the time and disappears when the switch is hit. A broken wire then looks like a triggered switch, and the machine stops instead of crashing.'],
    estop: ['Emergency stop', 'A red mushroom button within reach. At minimum it tells the controller to halt. Better: it also cuts power to the drivers and spindle through a contactor, so it works even if the controller has crashed.'],
    usb: ['Computer link', 'USB, Ethernet or Wi-Fi from your computer to the controller. USB is the one most upset by electrical noise from a spindle: use a short shielded cable with ferrites, or choose Ethernet or Wi-Fi.'],
    shield: ['Shield and earth', 'The foil or braid around each cable is connected to earth at the electronics box end only, and left unconnected (and insulated) at the motor end. All earths meet at one star point. This keeps motor noise out of the switch and signal wires.']
  };
  var info = el('<div class="read" aria-live="polite"></div>');
  function box(x, y, w, h, t, t2, k) { return '<g data-k="' + (k || '') + '" ' + (k ? 'tabindex="0" role="button" aria-label="' + K[k][0] + '" style="cursor:pointer"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="var(--panel2)" stroke="var(--ink)" stroke-width="1.5"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 - (t2 ? 3 : -5)) + '" text-anchor="middle" font-size="14" font-weight="600">' + t + '</text>' + (t2 ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 15) + '" text-anchor="middle" font-size="12" fill="var(--ink2)" style="fill:var(--ink2)">' + t2 + '</text>' : '') + '</g>'; }
  function wire(k, col, paths, w, dash) { return '<g data-k="' + k + '" tabindex="0" role="button" aria-label="' + K[k][0] + '" style="cursor:pointer">' + paths.map(function (p) { return '<polyline points="' + p + '" fill="none" stroke="transparent" stroke-width="16"/><polyline class="wv" points="' + p + '" fill="none" stroke="var(--' + col + ')" stroke-width="' + (w || 2.5) + '"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>'; }).join('') + '</g>'; }
  function tag(x, y, t, anchor) { return '<text x="' + x + '" y="' + y + '" font-size="11.5" text-anchor="' + (anchor || 'start') + '" style="fill:var(--ink2)">' + t + '</text>'; }
  var svg = '<svg viewBox="0 0 780 430" role="img" aria-label="Wiring diagram: mains to power supply, supply to driver, controller signals to driver, driver to motor, switches to controller" style="color:var(--ink);display:block;width:100%;height:auto;min-width:560px">' +
    wire('mains', 'bad', ['120,55 180,55', '120,70 180,70', '120,85 180,85'], 3) +
    wire('dc', 'x', ['310,55 400,55', '310,75 400,75'], 4.5) +
    wire('sig', 'accent', ['330,250 365,250 365,110 400,110', '330,270 375,270 375,128 400,128', '330,290 385,290 385,146 400,146']) +
    wire('mot', 'z', ['550,60 640,60', '550,78 640,78', '550,104 640,104', '550,122 640,122'], 3) +
    wire('lim', 'good', ['330,320 440,320 440,268', '330,335 455,335 455,268']) +
    wire('estop', 'warn', ['330,360 440,360', '330,375 440,375']) +
    wire('usb', 'ink2', ['120,290 180,290'], 4) +
    wire('shield', 'ink2', ['595,140 595,400 250,400 250,380', '250,400 60,400 60,100'], 1.5, true) +
    box(20, 40, 100, 60, 'Mains 230 V', 'RCCB + fuse', 'mains') + box(180, 30, 130, 80, 'Power supply', '36 V DC, 10 A', 'dc') +
    box(400, 30, 150, 140, 'Stepper driver', 'one per motor', 'sig') + box(640, 40, 110, 100, 'Motor', 'NEMA 23', 'mot') +
    box(180, 230, 150, 160, 'Controller', 'reads G-code') + box(20, 260, 100, 60, 'Computer', 'sender app', 'usb') +
    box(400, 220, 110, 48, 'Limit switch', '', 'lim') + box(440, 340, 110, 50, 'E-stop', '', 'estop') +
    tag(345, 50, 'V+') + tag(345, 92, 'GND') + tag(396, 106, 'PUL', 'end') + tag(396, 124, 'DIR', 'end') + tag(396, 142, 'ENA', 'end') +
    tag(596, 54, 'A+ A−', 'middle') + tag(596, 98, 'B+ B−', 'middle') + tag(140, 418, 'shield and earth to one star point') + tag(150, 282, 'USB', 'middle') + '</svg>';
  var wrap = el('<div style="overflow-x:auto">' + svg + '</div>'); body.appendChild(wrap); body.appendChild(info);
  function pick(k) { if (!K[k]) return; info.innerHTML = '<span class="big">' + K[k][0] + '</span>' + K[k][1]; $$('g[data-k]', wrap).forEach(function (g) { g.style.opacity = (g.dataset.k === k || !g.dataset.k || g.querySelector('rect')) ? 1 : 0.25; }); }
  $$('g[data-k]', wrap).forEach(function (g) { if (!g.dataset.k) return; g.addEventListener('click', function () { pick(g.dataset.k); }); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g.dataset.k); } }); });
  pick('mot');
});

W('dip', function (host) {
  var body = frame(host, 'Driver DIP switches', 'Set motor current and microstepping. Example table from a common DM542');
  var sw = [0, 1, 0, 0, 0, 0, 1, 1]; // true = ON. Default: 3.76 A peak, half current, 1600 pulses/rev
  sw = [true, false, false, false, false, false, true, true];
  var dip = el('<div class="dip" style="margin:22px 0 0"></div>'), read = el('<div class="read"></div>');
  var CUR = [[1.00, 0.71], [1.46, 1.04], [1.91, 1.36], [2.37, 1.69], [2.84, 2.03], [3.31, 2.36], [3.76, 2.69], [4.20, 3.00]];
  var MS = [0, 400, 800, 1600, 3200, 6400, 12800, 25600, 1000, 2000, 4000, 5000, 8000, 10000, 20000, 25000];
  sw.forEach(function (v, i) { var b = el('<button type="button" aria-pressed="' + v + '" aria-label="Switch ' + (i + 1) + '"><span>' + (i + 1) + '</span></button>'); b.addEventListener('click', function () { sw[i] = !sw[i]; b.setAttribute('aria-pressed', sw[i]); calc(); }); dip.appendChild(b); });
  var row = el('<div class="w-row"><div class="w-panel" style="flex:0 1 300px"><p class="cap" style="margin:0">Up = ON. Switches 1 to 3 set current, 4 sets idle current, 5 to 8 set microstepping.</p></div></div>'); row.firstChild.appendChild(dip); row.appendChild(read); read.classList.add('w-panel'); body.appendChild(row);
  function calc() {
    var ci = (sw[0] ? 0 : 1) + (sw[1] ? 0 : 2) + (sw[2] ? 0 : 4), mi = (sw[4] ? 0 : 1) + (sw[5] ? 0 : 2) + (sw[6] ? 0 : 4) + (sw[7] ? 0 : 8), c = CUR[ci], ppr = MS[mi];
    var cv = c[1] > 3.01 ? ['no', 'too high for a 3 A motor'] : c[1] >= 2.3 ? ['ok', 'good for a 3 A motor'] : ['mid', 'safe, but the motor gives less torque than it could'];
    var h = '<dl class="kv"><dt>Current</dt><dd>' + fx(c[0]) + ' A peak, ' + fx(c[1]) + ' A RMS</dd><dt></dt><dd class="' + cv[0] + '" style="font-family:inherit">' + cv[1] + '</dd><dt>Idle current</dt><dd style="font-family:inherit">' + (sw[3] ? 'full (motor runs hotter)' : 'halved when stopped (cooler, usual choice)') + '</dd>';
    if (ppr) { var spm = ppr / 5, hz = 3000 / 60 * spm; h += '<dt>Pulses per turn</dt><dd>' + ppr + ' (1/' + ppr / 200 + ' step)</dd><dt>Steps per mm</dt><dd>' + ppr + ' ÷ 5 = ' + spm + '</dd><dt>Smallest move</dt><dd>' + fx(1 / spm, 5) + ' mm</dd><dt>Pulse rate at 3000 mm/min</dt><dd class="' + (hz > 30000 ? 'mid' : 'ok') + '">' + fx(hz / 1000, 1) + ' kHz</dd>'; }
    else h += '<dt>Pulses per turn</dt><dd style="font-family:inherit">driver default (varies by maker)</dd>';
    read.innerHTML = h + '</dl><p class="cap">Tables differ between brands and even batches. Always use the table printed on the side of your own driver.</p>';
  }
  calc();
});

W('homing', function (host) {
  var body = frame(host, 'Homing and work zero', 'Run a homing cycle, then click the table to jog and set a work zero');
  var row = el('<div class="w-row"><div class="w-stage"></div><div class="w-panel"></div></div>'); body.appendChild(row);
  var c = canvas(row.firstChild, 600, 430), ctx = c.ctx, pan = row.lastChild;
  var p = { x: 700, y: 520, z: -60 }, tgt = null, ph = 0, homed = false, wz = { x: 0, y: 0, z: 0 }, msg = 'The machine has just been switched on. It has no idea where its axes are.';
  var bs = el('<div class="btns"></div>'); pan.appendChild(bs);
  button(bs, 'Run homing cycle', function () { ph = 1; tgt = null; });
  button(bs, 'Set work zero here', function () { wz = { x: p.x, y: p.y, z: p.z }; msg = 'Work zero stored. The offset from machine zero is saved as G54, so it survives a power cut as long as you home again.'; lp.kick(); }, true);
  var read = el('<div class="read" aria-live="polite"></div>'); pan.appendChild(read);
  var k = 480 / 1220, ox = 70, oy = 400; function X(x) { return ox + x * k; } function Y(y) { return oy - y * k * 0.72; }
  c.cv.style.cursor = 'crosshair';
  c.cv.addEventListener('click', function (e) { if (ph) return; var r = c.cv.getBoundingClientRect(), mx = (e.clientX - r.left) * c.w / r.width, my = (e.clientY - r.top) * c.h / r.height; tgt = { x: clamp((mx - ox) / k, 0, 1220), y: clamp((oy - my) / (k * 0.72), 0, 1220) }; if (!homed) msg = 'You can jog before homing, but the numbers mean nothing yet and soft limits cannot protect you.'; lp.kick(); });
  function mv(a, to, sp, dt) { var d = to - p[a]; if (Math.abs(d) <= sp * dt) { p[a] = to; return true; } p[a] += Math.sign(d) * sp * dt; return false; }
  var lp = loop(function (t, dt) {
    if (ph === 1) { msg = '1. Z goes up first, so the bit is clear of clamps and work, until it touches the Z switch.'; if (mv('z', 0, 90, dt)) ph = 2; }
    else if (ph === 2) { msg = '2. X and Y travel quickly toward their switches (the seek pass).'; var a = mv('x', 0, 520, dt), b = mv('y', 0, 520, dt); if (a && b) ph = 3; }
    else if (ph === 3) { msg = '3. Each axis backs off a few millimetres.'; var a3 = mv('x', 40, 120, dt), b3 = mv('y', 40, 120, dt), c3 = mv('z', -12, 60, dt); if (a3 && b3 && c3) ph = 4; }
    else if (ph === 4) { msg = '4. It creeps back slowly and stops the instant the switch clicks. Slow means repeatable: within a few hundredths of a millimetre every time.'; var a4 = mv('x', 0, 22, dt), b4 = mv('y', 0, 22, dt), c4 = mv('z', 0, 8, dt); if (a4 && b4 && c4) ph = 5; }
    else if (ph === 5) { msg = '5. It pulls off 3 mm so the switches are not left pressed. The point where the switches clicked is machine zero, so from now on every position is known.'; var a5 = mv('x', 3, 20, dt), b5 = mv('y', 3, 20, dt), c5 = mv('z', -3, 10, dt); if (a5 && b5 && c5) { ph = 0; homed = true; } }
    else if (tgt) { var a6 = mv('x', tgt.x, 700, dt), b6 = mv('y', tgt.y, 700, dt); if (a6 && b6) tgt = null; }
    var C = cols(); ctx.clearRect(0, 0, c.w, c.h);
    ctx.fillStyle = C.mdf; ctx.globalAlpha = 0.5; ctx.fillRect(X(0), Y(1220), 1220 * k, 1220 * k * 0.72); ctx.globalAlpha = 1; ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; ctx.strokeRect(X(0), Y(1220), 1220 * k, 1220 * k * 0.72);
    ctx.fillStyle = C.warn; ctx.fillRect(X(0) - 16, Y(0) - 4, 12, 12); ctx.fillRect(X(0) - 2, Y(0) + 6, 12, 12); label(ctx, 'X and Y switches', X(0) + 16, Y(0) + 18, C.ink2, 'left', 12);
    label(ctx, 'Table from above. Front of the machine is at the bottom.', X(0), 18, C.ink2, 'left', 12);
    // gantry and tool
    ctx.fillStyle = C.part; ctx.globalAlpha = 0.85; ctx.fillRect(X(0) - 30, Y(p.y) - 9, 1220 * k + 60, 18); ctx.globalAlpha = 1;
    ctx.fillStyle = C.x; ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 9, 0, 7); ctx.fill(); ctx.fillStyle = C.panel; ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 3, 0, 7); ctx.fill();
    // work zero marker
    ctx.strokeStyle = C.accent; ctx.lineWidth = 2; var wx = X(wz.x), wy = Y(wz.y); ctx.beginPath(); ctx.arc(wx, wy, 9, 0, 7); ctx.moveTo(wx - 14, wy); ctx.lineTo(wx + 14, wy); ctx.moveTo(wx, wy - 14); ctx.lineTo(wx, wy + 14); ctx.stroke(); label(ctx, 'work zero', wx + 14, wy - 10, C.accent, 'left', 12);
    // Z strip
    var zx = 576; ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; ctx.strokeRect(zx - 8, 60, 16, 260); ctx.fillStyle = C.warn; ctx.fillRect(zx - 8, 50, 16, 8);
    ctx.fillStyle = C.z; ctx.fillRect(zx - 8, 60 + (-p.z) * 2, 16, 30); label(ctx, 'Z', zx, 40, C.z, 'center', 13);
    var dash = homed ? function (v) { return fx(v, 1).replace('-', '\u2212') + '</span>'; } : function () { return '?</span>'; }, nb = '<span style="white-space:nowrap">';
    read.innerHTML = '<p style="margin:0 0 6px">' + msg + '</p><dl class="kv"><dt>Machine position</dt><dd>' + nb + 'X' + dash(p.x) + ' ' + nb + 'Y' + dash(p.y) + ' ' + nb + 'Z' + dash(p.z) + '</dd><dt>Work position (G54)</dt><dd>' + nb + 'X' + dash(p.x - wz.x) + ' ' + nb + 'Y' + dash(p.y - wz.y) + ' ' + nb + 'Z' + dash(p.z - wz.z) + '</dd><dt>State</dt><dd class="' + (homed ? 'ok' : 'mid') + '" style="font-family:inherit">' + (ph ? 'homing' : homed ? 'homed' : 'not homed') + '</dd></dl>';
  });
});
