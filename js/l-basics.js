PART('Start here');

L({ id: 'welcome', title: 'How this course works', level: 'basic', mins: 4,
  lede: 'A complete path from "what is a CNC?" to tool changers, built around the machine you are making: the HTMCNC 3DP MK2 with a 1220 × 1220 mm work area.',
  html: `
<p>You do not need to know anything about CNC to start. Each lesson explains one part of the machine: what it is, how it works, and why it was built that way. Almost every lesson has something to play with, because a ball screw makes more sense when you turn one.</p>
<div data-w="m3d-parts"></div>
<h2>How to use it</h2>
<ul>
<li><b>Go in order the first time.</b> The lessons build on each other. The list on the left is the whole course.</li>
<li><b>Tap the dotted words.</b> Any word with a dotted underline is explained on the spot when you tap or click it. The full list is in the <a href="#glossary">glossary and quick reference</a> at the end.</li>
<li><b>Touch everything.</b> Drag the 3D model, move the sliders, press the buttons. Nothing can break.</li>
<li><b>Answer the questions</b> at the end of each lesson. A lesson is ticked off when you have tried all of them. Your progress is remembered on this device.</li>
<li><b>Come back to it during the build.</b> The tools, assembly, wiring, setup, day-to-day, fault-finding and maintenance lessons are written to be used at the machine.</li>
</ul>
<h2>The route</h2>
<div class="cards">
<a class="card" href="#what-is-cnc"><div class="eyebrow"><span class="chip basic">Basics</span></div><h3>Start here</h3><p>What a CNC router is, the three axes, and a tour of every part of your machine.</p></a>
<a class="card" href="#frame"><div class="eyebrow"><span class="chip core">Core</span></div><h3>Mechanics</h3><p>Frame stiffness, linear rails, ball screws, stepper motors, backlash and gantry squaring.</p></a>
<a class="card" href="#controllers"><div class="eyebrow"><span class="chip core">Core</span></div><h3>Electronics and software</h3><p>Controllers, drivers, wiring, homing, the CAD to CAM workflow and G-code.</p></a>
<a class="card" href="#bits"><div class="eyebrow"><span class="chip core">Core</span></div><h3>Cutting</h3><p>Bits, feeds and speeds, settings for each material, routers against spindles, the spoilboard and holding work down.</p></a>
<a class="card" href="#toolkit"><div class="eyebrow"><span class="chip core">Core</span></div><h3>Build and run</h3><p>Tools and fasteners, assembly order, squaring, first power-up, calibration, your first job, daily running, safety, fault finding and maintenance.</p></a>
<a class="card" href="#tool-changing"><div class="eyebrow"><span class="chip adv">Advanced</span></div><h3>Advanced</h3><p>Tool length offsets, automatic tool changers, multi-head machines and worthwhile upgrades.</p></a>
</div>
<h2>The original design and its maker</h2>
<p>The HTMCNC was designed by Dejan of How To Mechatronics, who published the full build and sells the kit through HT Mechatronics. This course is an independent learning companion to that design, not an official guide. For exact geometry, part counts and the build order of the printed parts, the maker's own pages are the authority. These links open in a new tab.</p>
<div class="cards">
<a class="card" href="https://howtomechatronics.com/cnc/large-4x4-diy-cnc-router-complete-guide-htmcnc-3dp-mk2/" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>Build page</span></div><h3>MK2 build guide ↗</h3><p>The maker's own guide to this machine, with the full parts list for each size. Some sections were still being written in December 2026.</p></a>
<a class="card" href="https://www.youtube.com/watch?v=hEhhxfRWKd8" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>YouTube</span></div><h3>MK2 video ↗</h3><p>The video that goes with the build guide. Watch it once before you start and again at each stage.</p></a>
<a class="card" href="https://cad.onshape.com/documents/0a200ad4afe7b4dac73ba2a1/w/39c92c04e84bc3af4fbaf6f8/e/bb461ba6f6f22cd3d5868cdc" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>Onshape</span></div><h3>MK2 CAD model ↗</h3><p>The full design in 3D, in your browser. Measure any part or hide the ones in front of it. The machine model in this course was drawn from its dimensions.</p></a>
<a class="card" href="https://howtomechatronics.com/cnc/diy-3d-printed-cnc-machine-can-cut-metal-complete-build-htmcnc/" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>Build page</span></div><h3>The smaller first version ↗</h3><p>The complete write-up of the first HTMCNC. The size is different, but the wiring, the controller setup and the way the parts work are the same, and it shows measured stiffness and accuracy.</p></a>
<a class="card" href="https://www.youtube.com/channel/UCmkP178NasnhR3TWQyyP4Gw" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>YouTube</span></div><h3>How To Mechatronics channel ↗</h3><p>The maker's channel, with the follow-up videos on upgrades and other CNC projects.</p></a>
<a class="card" href="https://ht-mechatronics.com/" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>Maker's shop</span></div><h3>HT Mechatronics ↗</h3><p>The maker's shop website.</p></a>
<a class="card" href="https://ht-mechatronics.com/products/diy-cnc-build-kit-for-htmcnc-mk2-cnc-router" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>Maker's shop</span></div><h3>MK2 build kit ↗</h3><p>The kit page, with the list of what the kit contains for each size.</p></a>
<a class="card" href="https://howtomechatronics.com/cnc/upgrading-my-diy-cnc-machine-from-3d-printed-to-all-aluminum-parts/" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>Upgrade article</span></div><h3>All-aluminium version ↗</h3><p>How the maker replaced the printed parts with aluminium ones. Useful when you plan upgrades.</p></a>
<a class="card" href="https://cults3d.com/en/3d-model/tool/4x4-diy-cnc-router-htmcnc-3dp-mk2" target="_blank" rel="noopener noreferrer"><div class="eyebrow"><span>3D files</span></div><h3>MK2 print files ↗</h3><p>The maker's listing with the files for the 3D-printed parts.</p></a>
</div>
<div class="note"><b>About your machine</b><p>The numbers in this course are the ones from your kit list: 2080, 2060 and 2040 aluminium extrusion, HGR15 linear rails, SFU1605 ball screws and four NEMA 23 motors. The kit does not include a controller, drivers, power supply or spindle. Those lessons explain the choices so you can decide.</p></div>
<div class="note warn"><b>What the 3D model is</b><p>The machine in this course follows the maker's MK2 CAD model for the 1220 × 1220 mm size: the beams, rails, screws, motors and printed parts sit where they do in the real design, to within a few millimetres. Small details of the printed parts are simplified, and the cables and the table holes are only typical. When you cut, drill or print something, take the size from the maker's own files.</p></div>
` });

L({ id: 'what-is-cnc', title: 'What a CNC router is', level: 'basic', mins: 8,
  lede: 'A CNC router is a machine that moves a spinning cutter along a path a computer gives it. That is the whole idea. Everything else is detail about doing it accurately.',
  html: `
<h2>Three letters</h2>
<p><b>CNC</b> stands for computer numerical control. "Numerical" is the important word. The machine does not understand shapes. It understands numbers: go to this position, at this speed. A circle, to a CNC, is a few hundred tiny moves described by coordinates.</p>
<p>A <b>router</b> is a high-speed cutting motor, the same kind a carpenter holds by hand to round the edge of a table. Bolt one to a frame that can move it precisely in three directions, and you have a CNC router.</p>
<div class="note why"><b>Why bother?</b><p>By hand, you can cut one curved chair leg well if you are skilled. A CNC cuts the fortieth one exactly like the first, and it does not care whether the shape is a straight line or your signature. The skill moves from your hands to your preparation.</p></div>
<h2>Subtractive, not additive</h2>
<p>A 3D printer starts with nothing and adds plastic. A CNC router starts with a sheet or block and removes everything that is not the part. That is called subtractive manufacturing. It means the machine has to push a cutter through solid material, and the material pushes back. Keep that in mind: most of the design of your machine is about resisting that push.</p>
<h2>The chain from idea to chips</h2>
<p>Nine things have to happen between you imagining a part and holding it. Each later lesson opens up one or two of these.</p>
<div data-w="flow"></div>
<h2>What your machine can do</h2>
<div class="tbl"><table>
<thead><tr><th>It is good at</th><th>It can do, with care</th><th>It is not meant for</th></tr></thead>
<tbody><tr>
<td>Plywood, MDF, solid wood, acrylic, PVC foam board, ACP sheet. Cutting shapes from sheets up to 1220 × 1220 mm, signs, lettering, furniture parts, 3D reliefs.</td>
<td>Aluminium plate with shallow passes, a suitable bit and patience. Engraving brass.</td>
<td>Steel. Heavy production runs. Anything needing accuracy of a hundredth of a millimetre.</td>
</tr></tbody></table></div>
<p>A full plywood sheet in India is 2440 × 1220 mm (8 × 4 ft). Your work area takes half a sheet at a time.</p>
<div class="take"><h3>Remember</h3><ul>
<li>CNC means a computer positions the tool using numbers.</li>
<li>A router cuts material away. The material pushes back, so stiffness matters.</li>
<li>The chain is: design, toolpath, G-code, controller, drivers, motors, screws, cutter.</li>
</ul></div>`,
  quiz: [
    { q: 'What does the controller on the machine actually read?', a: ['The 3D model of your part', 'A text file of G-code, one move per line', 'A photograph of the drawing'], c: 1, why: 'CAM software converts the design into G-code. The controller only ever sees that list of numbered moves.' },
    { q: 'Why is a CNC router called a subtractive machine?', a: ['It removes material from a larger piece', 'It subtracts numbers to find its position', 'It uses less electricity than a printer'], c: 0, why: 'It starts with stock and cuts away what is not the part, the opposite of a 3D printer.' },
    { q: 'Which job is outside what this machine is for?', a: ['Cutting a cabinet side from 18 mm plywood', 'Carving a wooden sign', 'Milling a steel gear'], c: 2, why: 'Steel needs far more stiffness and force than an aluminium-extrusion router can give.' }
  ] });

L({ id: 'axes', title: 'The three axes: X, Y and Z', level: 'basic', mins: 8,
  lede: 'Every position the machine can reach is described by three numbers. Learn which direction is which and the rest of CNC reads like a map.',
  html: `
<h2>Three names first</h2>
<p>This lesson uses three names for the parts that move. The next lesson shows every part, so for now this is enough:</p>
<ul>
<li>The <b>gantry</b> is the bridge that spans the table from left to right.</li>
<li>The <b>carriage</b> is the plate that slides along the gantry.</li>
<li>The <b>spindle</b> is the motor on the carriage that spins the cutter, which is called the <b>bit</b>.</li>
</ul>
<h2>Three directions at right angles</h2>
<p>Stand at the front of the machine, where you will load material.</p>
<ul>
<li><b class="x">X</b> runs left to right. The carriage slides along the gantry.</li>
<li><b class="y">Y</b> runs front to back. The whole gantry travels along the base.</li>
<li><b class="z">Z</b> runs up and down. The spindle moves toward or away from the table.</li>
</ul>
<p>Move the sliders and watch which parts of the machine travel for each axis. Moving an axis by hand like this, a little at a time, is called <b>jogging</b>. Notice that Y has to carry the gantry and everything on it, X carries only the carriage and Z axis, and Z carries only the spindle. Each axis rides on the one before it.</p>
<div data-w="m3d-jog"></div>
<h2>Plus and minus</h2>
<p>Positive X is to the right, positive Y is away from you, positive Z is up. This is the same right-handed system used in maths and in every CAD program, which is why a drawing on your screen comes out the same way round on the table.</p>
<div class="note why"><b>Why is Z negative when cutting?</b><p>By convention Z zero is the top surface of your material. Above the surface is positive, safe air. Below it is negative: inside the material. So <code>Z-3</code> means "3 mm deep". If you see a positive Z in a cutting move, something is wrong.</p></div>
<div class="note why"><b>Is this naming the same on every machine?</b><p>The rule everyone shares is that Z is the spindle's own direction, up and down. For X and Y the usual convention on a gantry router is the one used here: X along the gantry, Y along the base. Some makers swap them, most often on long 4 × 8 ft machines. Nothing breaks if a machine is labelled the other way. What matters is that the controller, the CAM software and you all agree.</p></div>
<h2>Axes describe the tool, not the motors</h2>
<p>Your machine has four motors but three axes. Y is so wide that it is driven from both sides, by two motors turning two ball screws together. They are one axis and must always move as one. The lesson on <a href="#squaring">dual Y motors and squaring</a> is about what happens when they do not.</p>
<h2>Coordinates</h2>
<p>A position is written as three numbers, for example <code>X610 Y300 Z-5</code>: 610 mm to the right of zero, 300 mm back, 5 mm below the surface. Where zero is turns out to be something you choose for each job, and there are two zeros to know about, the machine's and the job's. The lesson on <a href="#homing">homing and zero</a> covers both.</p>
<div class="tbl"><table>
<thead><tr><th>Axis</th><th>Direction</th><th>What moves</th><th>Travel</th><th>Driven by</th></tr></thead>
<tbody>
<tr><td><b class="x">X</b></td><td>Left to right</td><td>Carriage on the gantry</td><td class="num">1220 mm</td><td>1 motor, 1 × 1400 mm screw</td></tr>
<tr><td><b class="y">Y</b></td><td>Front to back</td><td>The whole gantry</td><td class="num">1220 mm</td><td>2 motors, 2 × 1400 mm screws</td></tr>
<tr><td><b class="z">Z</b></td><td>Up and down</td><td>The spindle</td><td class="num">about 130 mm</td><td>1 motor, 1 × 300 mm screw</td></tr>
</tbody></table></div>
<div class="take"><h3>Remember</h3><ul>
<li>X is left-right, Y is front-back, Z is up-down.</li>
<li>Z0 is usually the top of the material, so cutting depths are negative Z.</li>
<li>Y uses two motors but is still one axis.</li>
</ul></div>`,
  quiz: [
    { q: 'You jog Y in the positive direction. What moves?', a: ['Only the spindle, upward', 'The carriage, to the right', 'The whole gantry, away from you'], c: 2, why: 'Y carries the entire gantry along the base, and positive Y is toward the back.' },
    { q: 'A line of G-code says Z-6. Where is the tip of the bit?', a: ['6 mm above the material', '6 mm below the top surface of the material', '6 mm from the left edge'], c: 1, why: 'With Z zero on the top of the stock, negative Z is depth into the material.' },
    { q: 'Why does the Y axis have two motors?', a: ['The gantry is wide, so it is pushed from both ends to keep it square', 'One is a spare', 'One moves it forward and the other backward'], c: 0, why: 'Driving only one end of a 1.5 m gantry would let the other end lag behind and twist.' }
  ] });

L({ id: 'tour', title: 'A tour of your machine', level: 'basic', mins: 10,
  lede: 'Eighteen kinds of part make up the whole machine. Meet each one before the lessons take them apart.',
  html: `
<p>Click the parts. For each one, read what it does and why it is there. You do not need to memorise anything yet. The aim is that no word in the later lessons is new.</p>
<div data-w="m3d-parts"></div>
<h2>Three groups of parts</h2>
<h3>Structure: holds everything still</h3>
<p>The base beams, cross members, gantry beam and the brackets at its ends. Their only job is to not move, bend or vibrate. A cutter that is held rigidly cuts where it is told.</p>
<h3>Motion: moves the tool</h3>
<p>Rails and blocks decide <i>where</i> an axis is allowed to go: in one straight line. Motors, couplers and ball screws decide <i>how far</i> along that line it goes. Keep those two jobs separate in your head. A rail never pushes anything and a screw never guides anything.</p>
<h3>Control: decides what happens</h3>
<p>Limit switches, cables, and the electronics that are not on the frame: controller, drivers and power supply. Plus the spindle, which does the cutting.</p>
<h2>Reading the names on the kit list</h2>
<p>Part names look like codes, and they are. Each one packs a size into a few characters. Once you can read them the kit list stops being a wall of numbers.</p>
<div class="tbl"><table><thead><tr><th>Name</th><th>How to read it</th></tr></thead><tbody>
<tr><td><b>2080</b>, 2060, 2040</td><td>Aluminium bar (extrusion) with a cross-section of 20 × 80 mm, 20 × 60 mm or 20 × 40 mm. The length is given separately.</td></tr>
<tr><td><b>T-slot</b></td><td>The T-shaped groove along each face of the bar. A small T-nut sits in the groove, and a bolt into that nut clamps a bracket anywhere along the bar. No drilling needed.</td></tr>
<tr><td><b>HGR15</b></td><td>A linear rail 15 mm wide. The blocks that ride on it are HGH15.</td></tr>
<tr><td><b>SFU1605</b></td><td>A ball screw 16 mm in diameter that moves its nut 5 mm for each turn.</td></tr>
<tr><td><b>NEMA 23</b></td><td>A motor with a 57 mm square face (2.3 inches). The name gives the size of the face, not the power.</td></tr>
<tr><td><b>M5 × 10</b></td><td>A metric bolt 5 mm in diameter and 10 mm long. Most bolts on this machine are M5, with M4 on the rails and M3 on the switches.</td></tr>
</tbody></table></div>
<h2>What is in the kit</h2>
<div class="tbl"><table>
<thead><tr><th>Part</th><th>Size</th><th>Qty</th><th>Where it goes</th></tr></thead>
<tbody>
<tr><td>2080 extrusion</td><td class="num">1400 mm</td><td class="num">2</td><td>Y base beams, on edge</td></tr>
<tr><td>2080 extrusion</td><td class="num">1500 mm</td><td class="num">1</td><td>Gantry web (upright)</td></tr>
<tr><td>2060 extrusion</td><td class="num">1500 mm</td><td class="num">2</td><td>Gantry flanges (flat, top and bottom)</td></tr>
<tr><td>2060 extrusion</td><td class="num">200 mm</td><td class="num">2</td><td>Uprights that close the two ends of the gantry</td></tr>
<tr><td>2040 extrusion</td><td class="num">1400 mm</td><td class="num">4</td><td>Cross members under the table</td></tr>
<tr><td>2040 extrusion</td><td class="num">100 mm</td><td class="num">2</td><td>Short bars that tie each upright to its Y ball nut plate</td></tr>
<tr><td>Corner brackets, 20 × 28</td><td></td><td class="num">30</td><td>Inside corners of the base and the gantry beam</td></tr>
<tr><td>Flat triangular plates</td><td></td><td class="num">40</td><td>Across the faces of the joints</td></tr>
<tr><td>HGR15 rail</td><td class="num">1400 mm</td><td class="num">4</td><td>Two on Y, two on X</td></tr>
<tr><td>HGR15 rail</td><td class="num">300 mm</td><td class="num">2</td><td>Z axis</td></tr>
<tr><td>Rail blocks</td><td>HGH15</td><td class="num">12</td><td>Two per rail</td></tr>
<tr><td>SFU1605 ball screw</td><td class="num">1400 mm</td><td class="num">3</td><td>Two on Y, one on X</td></tr>
<tr><td>SFU1605 ball screw</td><td class="num">300 mm</td><td class="num">1</td><td>Z axis</td></tr>
<tr><td>NEMA 23 stepper, 3 A</td><td>57HS76</td><td class="num">4</td><td>Two on Y, one on X, one on Z</td></tr>
<tr><td>Coupler D20 × L30</td><td>8 to 10 mm</td><td class="num">4</td><td>Motor to screw</td></tr>
<tr><td>7001 angular contact bearings</td><td>pairs</td><td class="num">4</td><td>Fixed end of each screw</td></tr>
<tr><td>6000 ball bearings</td><td></td><td class="num">4</td><td>Floating end of each screw</td></tr>
<tr><td>FM12 lock nuts</td><td>M12 × 1</td><td class="num">4</td><td>Clamp each screw into its fixed bearings</td></tr>
<tr><td>Limit switches</td><td>lever type</td><td class="num">3</td><td>One per axis</td></tr>
<tr><td>Cable chain, 15 × 30 mm inside</td><td class="num">1 m</td><td class="num">3</td><td>Clipped together into two runs: beside the left Y beam, and along the top of the gantry</td></tr>
<tr><td>Shielded cable</td><td class="num">20 m each</td><td class="num">2</td><td>4-core 18 AWG for the motors, 2-core 22 AWG for the switches</td></tr>
<tr><td>Bolts and T-nuts</td><td>M3 to M6</td><td class="num">bags</td><td>Including 120 M4 and 250 M5 T-nuts</td></tr>
</tbody></table></div>
<p class="cap">Counts are for the 1220 × 1220 mm size, from the maker's kit page and parts list in December 2026. The two pages do not agree on everything: the bearings, for example, are in the build guide's parts list and not on the kit page. Check your own order before you start.</p>
<div class="note"><b>Not in the kit, and yours to choose</b><p>The 3D-printed parts, controller, four stepper drivers, power supply, spindle or router, MDF for the table, wiring enclosure and E-stop. The lessons on <a href="#controllers">the controller, drivers and power supply</a>, <a href="#wiring">wiring</a> and <a href="#spindles">the spindle</a> walk through the options and rough prices in rupees.</p></div>
<div class="take"><h3>Remember</h3><ul>
<li>Structure holds still, motion parts move the tool, control decides.</li>
<li>Rails guide. Screws push. They are different jobs.</li>
<li>The electronics and spindle are your choice.</li>
</ul></div>`,
  quiz: [
    { q: 'Which part decides the direction an axis is allowed to move in?', a: ['The ball screw', 'The linear rail', 'The stepper motor'], c: 1, why: 'The rail constrains motion to one straight line. The screw only sets how far along that line.' },
    { q: 'How many rail blocks does the machine use, and how are they shared out?', a: ['12: two on each of the six rails', '6: one per rail', '8: four on Y and four on Z'], c: 0, why: 'Four long rails and two short ones, each with two blocks. Two blocks per rail stop the carriage from tilting.' },
    { q: 'Which of these do you still have to choose and buy separately?', a: ['Ball screws', 'Linear rails', 'Controller, drivers, power supply and spindle'], c: 2, why: 'The kit covers the mechanics. The electronics and the spindle are left open.' }
  ] });
