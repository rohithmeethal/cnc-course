PART('Mechanics');

L({ id: 'frame', title: 'The frame and why stiffness matters', level: 'core', mins: 12,
  lede: 'The frame has one job: stay exactly the same shape while the cutter pushes on it. How well it does that sets the limit for everything else.',
  html: `
<h2>The cutter pushes back</h2>
<p>When a 6 mm bit cuts plywood it pushes on the wood with a force of a few kilograms, about the push you would use to slide a full bucket of water across the floor, and the wood pushes back just as hard. (Engineers measure force in newtons. One kilogram of push is about 10 newtons. This course uses kilograms because you can feel them.) That force travels up the bit, through the spindle, the Z axis, the gantry, the brackets at its ends, the Y beams and back through the table to the workpiece. Engineers call this the <b>force loop</b>.</p>
<div data-w="forceloop3d"></div>
<p>Every part in the loop bends a little under that force. If the total bend is 0.3 mm, the bit is 0.3 mm away from where the controller believes it is, and your part is wrong by that much. Worse, the force changes thousands of times a second as each cutting edge bites, so a flexible frame vibrates. That vibration is <b>chatter</b>: a screaming noise, a rippled surface and broken bits.</p>
<div class="note why"><b>Stiffness and strength are different things</b><p>Strength is about not breaking. Stiffness is about not bending. Your frame is hundreds of times stronger than it needs to be. It will never break. The question is only how many hundredths of a millimetre it bends.</p></div>
<h2>Shape beats material</h2>
<p>How much a beam bends depends hugely on how its cross-section is arranged relative to the load. The rule: material far from the centre line, in the direction of the push, does nearly all the work. Height counts with the power of three. Double the height and the beam is eight times stiffer.</p>
<p>Try it. The same 2080 extrusion laid flat or stood on edge, then the I-beam your gantry uses.</p>
<div data-w="beam3d"></div>
<p>Two things to notice. Standing a 2080 on edge makes it 16 times stiffer against a downward load, but weak sideways. The I-beam is stiff in both directions, which is exactly what a gantry needs: the cutter pushes it up and down when plunging and front to back when cutting along Y.</p>
<h2>Your Y base</h2>
<div data-w="xsec" data-mode="ybase"></div>
<div data-w="m3d-detail" data-mode="ybeam"></div>
<p>Each Y beam is a 2080 on edge, 1400 mm long, carrying the weight of the gantry on its strong axis. The four 2040 cross members tie the two beams together so they cannot spread or twist, and the base board screwed on top of them works like one big flat bracket. A flat sheet is very hard to push out of square. A second sheet, the spoilboard, sits on top of that and takes the cuts.</p>
<h2>Your gantry</h2>
<div data-w="xsec" data-mode="gantry"></div>
<div data-w="m3d-detail" data-mode="gantry"></div>
<p>The gantry is the hardest part of any router to make stiff, because it is a long bridge supported only at its ends, with the cutting force applied on a lever arm hanging off its front. Three things in this design fight that:</p>
<ul>
<li><b>The I-beam.</b> Stiff in bending both ways, as you saw. Corner brackets inside the beam, front and back, keep the three bars from sliding against each other.</li>
<li><b>Two X rails spaced 100 mm apart vertically.</b> The cutter sits well below the gantry and tries to twist it. A wide rail spacing gives a long lever to resist that twist.</li>
<li><b>Short overhang.</b> The further the spindle hangs in front of and below the gantry, the more every small flex is magnified at the tip. Keep the bit stick-out and Z extension as short as the job allows.</li>
</ul>
<div class="note"><b>On your machine: the printed parts</b><p>The gantry brackets, nut plates, motor mounts, bearing blocks and Z plates are 3D printed. Plastic is around 30 times more flexible than aluminium for the same shape, so these parts are thick and ribbed to compensate, and they are the first thing to upgrade later. Print them with plenty of perimeters and high infill. In Kerala's heat, PETG, ABS or ASA are safer than PLA for anything bolted to a motor: a hard-working stepper reaches 60 to 70 °C, which is where PLA starts to creep.</p></div>
<h2>Joints matter as much as beams</h2>
<p>A frame of very stiff beams joined by loose brackets is a floppy frame. Every bolted joint is a possible hinge. That is why the kit has 30 corner brackets and 40 flat triangular plates. Joints are held in two planes, and every T-nut must be fully turned in its slot and tightened hard. The lesson on <a href="#toolkit">tools, bolts and printed parts</a> shows how a T-nut grips and how to tell when one has not turned.</p>
<div class="duo"><div data-w="m3d-detail" data-mode="bracket"></div><div data-w="m3d-detail" data-mode="plate"></div></div>
<div class="take"><h3>Remember</h3><ul>
<li>Cutting force flows in a loop through every part. Any flex in the loop becomes error at the bit.</li>
<li>Height in the direction of the load is what makes a beam stiff.</li>
<li>The gantry is the critical member. Its I-beam shape and wide rail spacing are there to resist bending and twisting.</li>
<li>Tight joints and short tool stick-out cost nothing and help a lot.</li>
</ul></div>`,
  quiz: [
    { q: 'A 2080 beam is turned from flat to on edge. Against a downward load it becomes about:', a: ['Twice as stiff', '4 times as stiff', '16 times as stiff'], c: 2, why: 'Stiffness goes with width × height³. Going from 20 mm tall to 80 mm tall is 4× the height, and 4³ ÷ 4 (the width shrinks) gives 16.' },
    { q: 'What is chatter?', a: ['Vibration of a flexible machine as the cutting edges bite', 'Noise from the cooling fan', 'Electrical interference on the cables'], c: 0, why: 'The cutting force pulses with every edge. If the frame is springy it resonates, leaving ripples and breaking bits.' },
    { q: 'Which of these reduces flex at the bit without spending anything?', a: ['Running the spindle faster', 'Pushing the bit deeper into the collet so less sticks out', 'Using longer bolts'], c: 1, why: 'A shorter lever arm between the gantry and the cutting edge magnifies flex less.' }
  ] });

L({ id: 'rails', title: 'Linear rails and blocks', level: 'core', mins: 9,
  lede: 'Rails are the machine\'s sense of straight. They allow one motion and refuse five others.',
  html: `
<h2>One freedom out of six</h2>
<p>A loose object can move in six basic ways: slide in three directions and rotate about three axes. Every other movement you can think of is a mix of those six. A carriage on a pair of rails has five of those taken away. It can only slide along the rail. Not sideways, not up, and no tilting, rocking or twisting. That is what turns a motor's push into a straight cut.</p>
<div data-w="dof"></div>
<h2>What is inside a block</h2>
<p>Each block holds four rows of hardened steel balls. The balls sit in grooves ground into the rail and roll as the block moves. At the end of the block they are scooped up, sent back through a return channel and fed in again at the other end. They circulate for as long as the block keeps moving.</p>
<div data-w="rail3d"></div>
<div class="note why"><b>Why rolling balls?</b><p>Sliding surfaces need a small gap to move at all, and that gap is play. Balls can be fitted with no gap, even slightly squeezed (this is called preload), and still roll with almost no friction. You get zero play and free movement at the same time, which nothing that slides can give you.</p></div>
<h2>Reading the name: HGR15</h2>
<ul>
<li><b>HG</b>: the heavy-load series with four ball rows in contact at 45°. The block carries the same load whether you push down, pull up or push from either side. Useful on your machine, where the X rails are mounted on a vertical face and loaded sideways all the time.</li>
<li><b>R</b>: rail. The matching blocks are called HGH15.</li>
<li><b>15</b>: the rail is 15 mm wide.</li>
</ul>
<h2>Why two rails per axis and two blocks per rail</h2>
<p>One block on one rail can still rock slightly about the rail. Two blocks spaced apart on the same rail stop it pitching. A second rail, parallel to the first, stops it rolling. Four blocks at the corners of a rectangle give a carriage that resists tilt in every direction. The wider and longer that rectangle, the better it resists the leverage of the cutter.</p>
<div class="tbl"><table>
<thead><tr><th>Axis</th><th>Rails</th><th>Blocks</th><th>Mounted on</th></tr></thead>
<tbody>
<tr><td><b class="y">Y</b></td><td>2 × 1400 mm</td><td class="num">4</td><td>Top slot of each 2080 base beam, 1.4 m apart</td></tr>
<tr><td><b class="x">X</b></td><td>2 × 1400 mm</td><td class="num">4</td><td>Front edges of the two gantry 2060s, 100 mm apart</td></tr>
<tr><td><b class="z">Z</b></td><td>2 × 300 mm</td><td class="num">4</td><td>The X carriage plate</td></tr>
</tbody></table></div>
<h2>Handling rules that save money</h2>
<ul>
<li><b>Never slide a block off the end of its rail.</b> The balls fall out and you will be on the floor looking for 60 tiny spheres. New blocks come on a plastic dummy rail: push it against the real rail and slide the block across.</li>
<li><b>Rails are only as straight as what they are bolted to.</b> A rail is flexible on its own. It takes its straightness from the extrusion and from how you align it.</li>
<li><b>Two rails must be parallel.</b> If they converge, the blocks bind at one end of travel. The assembly lesson shows the standard trick: fix one rail, let the carriage position the other.</li>
<li><b>Keep them oiled.</b> In a humid coastal climate bare rail steel shows rust within weeks. Wipe with light machine oil and grease the blocks through their nipples. The <a href="#maintenance">maintenance lesson</a> shows how and how often.</li>
</ul>
<div class="take"><h3>Remember</h3><ul>
<li>A rail allows one straight motion and blocks all others.</li>
<li>Recirculating balls give free movement with no play.</li>
<li>Four blocks in a rectangle per axis. Wider spacing resists leverage better.</li>
<li>Do not let a block leave its rail.</li>
</ul></div>`,
  quiz: [
    { q: 'What is the job of a linear rail?', a: ['To push the axis along', 'To guide the axis in a straight line and stop every other movement', 'To measure the position'], c: 1, why: 'Rails guide. The ball screw does the pushing.' },
    { q: 'Why do the balls inside a block recirculate?', a: ['To cool them down', 'So the block can travel any distance while balls keep rolling between block and rail', 'To make a clicking sound for feedback'], c: 1, why: 'A ball rolls at half the speed of the block, so it would be left behind. The return channel brings it back to the front.' },
    { q: 'A carriage moves freely at one end of the axis and binds at the other. The likely cause is:', a: ['The two rails are not parallel', 'The motor is too weak', 'The blocks have too much oil'], c: 0, why: 'If the rails get closer or further apart along their length, the blocks are forced sideways and jam.' }
  ] });

L({ id: 'ballscrews', title: 'Ball screws', level: 'core', mins: 11,
  lede: 'A ball screw turns the motor\'s rotation into straight-line travel: exactly 5 mm for every turn.',
  html: `
<h2>A nut that cannot spin must travel</h2>
<p>Hold a nut so it cannot rotate, turn the bolt, and the nut moves along the bolt. That is all a screw drive is. The axis is fixed to the nut. The motor turns the screw. The rails stop the nut from spinning, so it travels.</p>
<div data-w="screw3d"></div>
<h2>Why balls</h2>
<p>In an ordinary nut the threads slide against each other. That wastes most of the motor's effort as friction, wears the nut, and needs a gap to work at all. In a ball screw, steel balls roll in a spiral groove between the screw and the nut, then return through a tube to roll again, just like the balls in a rail block.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Ball screw</th><th>Plain lead screw</th></tr></thead>
<tbody>
<tr><td>Motor effort that becomes push</td><td>about 90%</td><td>30 to 50%</td></tr>
<tr><td>Play when reversing</td><td>a few hundredths of a mm</td><td>0.1 mm and growing with wear</td></tr>
<tr><td>Holds position with power off</td><td>No. It can be back-driven</td><td>Yes</td></tr>
</tbody></table></div>
<p>The last row has a practical consequence: with the power off, the weight of the spindle can turn the Z screw and the Z axis may slowly sink. Park it on a block of wood.</p>
<h2>Reading the name: SFU1605</h2>
<ul>
<li><b>SFU</b>: a single flanged nut. The round flange with bolt holes is how the nut is fixed to the axis.</li>
<li><b>16</b>: the screw is 16 mm in diameter.</li>
<li><b>05</b>: the lead is 5 mm. One turn moves the nut 5 mm.</li>
</ul>
<div class="note why"><b>What the lead decides</b><p>A small lead means fine resolution and lots of pushing force but low top speed. A large lead is the reverse. 5 mm is a middle choice: your 200-step motor gives 0.025 mm per full step, far finer than wood needs, with plenty of force.</p></div>
<h2>How the ends are held</h2>
<p>The screw has to be held so that it can spin freely but cannot move along its own length. If it could shift even 0.05 mm lengthwise, the whole axis would shift with it.</p>
<figure><svg viewBox="0 0 720 190" role="img" aria-label="A ball screw held by a fixed bearing pair at the motor end and a floating bearing at the far end" style="color:var(--ink)">
<rect x="20" y="62" width="70" height="66" rx="5" fill="var(--ink)"/><text x="55" y="150" text-anchor="middle" font-size="12">Motor</text>
<rect x="96" y="80" width="30" height="30" fill="var(--warn)"/><text x="111" y="126" text-anchor="middle" font-size="12">Coupler</text>
<rect x="90" y="89" width="570" height="12" fill="var(--steel)" stroke="var(--ink)"/>
<rect x="140" y="56" width="64" height="78" rx="4" fill="var(--part)"/><rect x="150" y="70" width="18" height="50" fill="var(--panel2)" stroke="var(--ink)"/><rect x="174" y="70" width="18" height="50" fill="var(--panel2)" stroke="var(--ink)"/>
<rect x="208" y="82" width="14" height="26" fill="var(--accent)"/>
<text x="172" y="46" text-anchor="middle" font-size="13" font-weight="600">Fixed end</text><text x="172" y="150" text-anchor="middle" font-size="12">2 × 7001 angular contact</text><text x="172" y="166" text-anchor="middle" font-size="12">clamped by the FM12 lock nut</text>
<rect x="390" y="72" width="70" height="46" rx="4" fill="var(--accent)"/><text x="425" y="100" text-anchor="middle" font-size="12" style="fill:var(--accent-ink)">Ball nut</text>
<rect x="610" y="62" width="44" height="66" rx="4" fill="var(--part)"/><rect x="623" y="74" width="18" height="42" fill="var(--panel2)" stroke="var(--ink)"/>
<text x="632" y="46" text-anchor="middle" font-size="13" font-weight="600">Floating end</text><text x="632" y="150" text-anchor="middle" font-size="12">1 × 6000 bearing</text><text x="632" y="166" text-anchor="middle" font-size="12">free to slide lengthwise</text>
<line x1="250" y1="30" x2="330" y2="30" stroke="var(--x)" stroke-width="2.5"/><polygon points="250,30 260,25 260,35" fill="var(--x)"/><polygon points="330,30 320,25 320,35" fill="var(--x)"/><text x="290" y="22" text-anchor="middle" font-size="12">push and pull taken here</text>
</svg><figcaption>One end is fixed, the other floats. The fixed end takes all the push and pull along the screw, which is called thrust. The floating end only stops the far end from waving about.</figcaption></figure>
<ul>
<li><b>Fixed end, at the motor.</b> A pair of 7001 angular contact bearings, mounted facing each other and squeezed together by the FM12 lock nut. Angular contact bearings are made to take force along the shaft. Squeezing the pair removes all end play.</li>
<li><b>Floating end.</b> A single 6000 deep-groove bearing that supports the screw sideways but lets it slide lengthwise.</li>
</ul>
<div class="note why"><b>Why not fix both ends?</b><p>Aluminium and steel expand by different amounts when they warm up. Over 1.4 m and a 10 °C change, the frame grows about 0.15 mm more than the screw. If both ends were clamped, that difference would stretch the screw or crush the bearings. Letting one end float gives the difference somewhere to go.</p></div>
<h2>Whip: the speed limit of long screws</h2>
<p>A long thin shaft spun fast enough starts to bow outward and skip like a rope. For a 16 mm screw about 1.3 m between supports, that critical speed is roughly 1000 to 1200 rpm, which is 5 to 6 m/min of travel. In practice your stepper motors run out of torque before that, so the limit rarely bites, but it is the reason very large routers use rack and pinion instead.</p>
<h2>The coupler</h2>
<p>The motor shaft is 8 mm and the machined end of the screw is 10 mm, so the D20 × L30 coupler has a different bore at each end. It clamps both shafts and tolerates a small misalignment. Tighten the clamp screws properly. A slipping coupler is one of the most common causes of a machine that slowly loses position.</p>
<div class="take"><h3>Remember</h3><ul>
<li>One turn = 5 mm. With 200 steps per turn, one full step = 0.025 mm.</li>
<li>Balls roll instead of slide: efficient and nearly free of play.</li>
<li>Fixed end takes the thrust, floating end allows for heat expansion.</li>
<li>Ball screws can be back-driven, so Z may sink with the power off.</li>
</ul></div>`,
  quiz: [
    { q: 'The motor makes 12 full turns. How far does the axis travel on an SFU1605 screw?', a: ['12 mm', '60 mm', '192 mm'], c: 1, why: 'The lead is 5 mm per turn: 12 × 5 = 60 mm.' },
    { q: 'What does the FM12 lock nut do?', a: ['Stops the ball nut from falling off', 'Squeezes the pair of angular contact bearings together so the screw has no end play', 'Locks the motor shaft'], c: 1, why: 'It preloads the fixed-end bearing pair. If it works loose, the whole screw can shift lengthwise and the axis shows backlash.' },
    { q: 'Why is one end of the screw left free to slide in its bearing?', a: ['To make assembly quicker', 'So the frame and screw can expand by different amounts with temperature', 'So the screw can be removed without tools'], c: 1, why: 'Aluminium grows more than steel when warm. A floating end stops that difference from loading the bearings.' }
  ] });

L({ id: 'steppers', title: 'Stepper motors', level: 'core', mins: 12,
  lede: 'A stepper does not spin freely like a fan motor. It moves in exact steps, one for each electrical pulse, so the controller can count its way to any position.',
  html: `
<h2>Position by counting</h2>
<p>An ordinary motor turns when you apply power and you have no idea how far it went. A stepper is different: each pulse of current moves it one fixed step and then it stops and holds. Send 200 pulses and it has made exactly one turn. Send 40,000 and the axis has moved exactly one metre. No sensor is needed. The controller simply keeps count.</p>
<h2>How a step happens</h2>
<p>Inside are two separate coils of wire, called phase A and phase B, wound around the outside, and a magnetised rotor in the middle. Put current through a coil and it becomes an electromagnet that pulls the rotor into line with it. Switch the coils in the right sequence and the rotor is dragged round step by step.</p>
<div data-w="stepper3d"></div>
<p>Try all three modes. In full-step mode the rotor snaps from one position to the next. In microstep mode the driver shares the current between both coils in a smooth sine pattern, and the rotor glides through many small positions in between.</p>
<h2>The numbers for your motors</h2>
<div class="tbl"><table>
<tbody>
<tr><th>NEMA 23</th><td>A mounting standard: the face is 57 mm square (2.3 inches). It says nothing about power.</td></tr>
<tr><th>1.8° per step</th><td>200 full steps per turn.</td></tr>
<tr><th>3 A</th><td>The current each coil is rated for. You set this on the driver. More current gives more torque and more heat.</td></tr>
<tr><th>4 wires</th><td>Two for coil A, two for coil B.</td></tr>
<tr><th>8 mm shaft</th><td>Matches the small end of the kit's couplers.</td></tr>
</tbody></table></div>
<h2>Resolution on your machine</h2>
<p>One turn is 200 steps and moves the axis 5 mm, so one full step is 5 ÷ 200 = <b>0.025 mm</b>. With the driver set to 1/8 microstepping there are 1600 pulses per turn, and one pulse is 0.003 mm.</p>
<div class="note warn"><b>Microsteps are for smoothness, not accuracy</b><p>The small positions between full steps are soft. The motor only holds them weakly, and friction can pull it off by a full microstep or more. Use microstepping because it makes the machine quiet and smooth and avoids resonance. Do not expect 0.003 mm accuracy from it. 1/8 is a good setting for this machine.</p></div>
<h2>Torque drops as speed rises</h2>
<p>A stepper is strongest when standing still. As it speeds up, each coil has less time to fill with current before it must switch again, and torque falls away. A higher supply voltage fills the coils faster and keeps the torque up for longer.</p>
<div data-w="torque"></div>
<p>This is why CNC machines run their steppers from 36 V or 48 V even though the motor's nameplate voltage is only about 3 V. The driver limits the current to a safe 3 A. The extra voltage is there for speed.</p>
<h2>Lost steps</h2>
<p>If you ask for more torque than the motor has at that speed, it stalls or skips. The controller does not know, because nothing is measuring position. It carries on counting, and from then on every position is wrong by the skipped amount. This is the main weakness of an open-loop stepper system. Open loop means commands go out and nothing comes back to confirm them.</p>
<p>Causes, in order of likelihood: acceleration set too high, top speed set too high, cutting too aggressively, driver current set too low, or something binding mechanically. The cure is always to leave a margin. Find the speed at which a motor stalls and set your limit a third below it.</p>
<div class="take"><h3>Remember</h3><ul>
<li>One pulse, one step. 200 steps per turn, 0.025 mm per full step on your screws.</li>
<li>Microstepping smooths motion. It does not add real accuracy.</li>
<li>Torque falls with speed. Higher supply voltage pushes the fall further out.</li>
<li>A stalled stepper loses position silently. Run with a margin.</li>
</ul></div>`,
  quiz: [
    { q: 'How does the controller know where an axis is?', a: ['A sensor on the motor reports the angle', 'It counts the step pulses it has sent', 'It measures the motor current'], c: 1, why: 'Standard steppers are open loop. Position is simply the running total of pulses, which is why lost steps are serious.' },
    { q: 'With 1/8 microstepping, how many pulses make one turn of a 200-step motor?', a: ['200', '800', '1600'], c: 2, why: '200 × 8 = 1600 pulses per turn, or 320 pulses per mm on a 5 mm screw.' },
    { q: 'Why run a 3 V motor from a 36 V supply?', a: ['To force more than 3 A through it', 'The higher voltage builds current in the coils faster, so torque holds up at speed', 'Because 3 V supplies are hard to find'], c: 1, why: 'The driver still limits current to the set value. Voltage buys speed, not extra current.' }
  ] });

L({ id: 'drive-types', title: 'Ball screw against rack and pinion', level: 'core', mins: 8,
  lede: 'There are four common ways to turn a motor\'s rotation into axis travel. Knowing all four explains why your machine differs from the ready-made routers you may have seen quoted.',
  html: `
<div data-w="drives3d"></div>
<h2>Why big commercial routers use rack and pinion</h2>
<p>A 4 × 8 ft machine needs about 2.5 m of travel on its long axis. A ball screw that long would have to be thick and expensive to avoid whipping, and would still be limited in speed. A rack is just a toothed bar bolted to the frame. It can be any length, and the motor rides along with the gantry. So nearly all ready-made 1325 routers sold in India (1325 means a 1300 × 2500 mm table, the 4 × 8 ft size) use a rack with slanted teeth, called helical rack, on X and Y and a ball screw only on the short Z axis.</p>
<h2>Why ball screws suit a 1220 mm machine</h2>
<ul>
<li>At 1400 mm long, a 16 mm screw is still within its comfortable speed range.</li>
<li>A 5 mm lead gives large pushing force from a modest motor, with no gearbox. A rack moves the axis 60 to 100 mm per motor turn, so it needs a belt or gear reduction to get force and resolution back.</li>
<li>Backlash is low without any adjustment.</li>
<li>The screw is enclosed inside its nut. A rack is open to dust and needs regular cleaning and greasing.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th></th><th>Ball screw (yours)</th><th>Rack and pinion</th></tr></thead>
<tbody>
<tr><td>Travel per motor turn</td><td class="num">5 mm</td><td class="num">about 25 mm after a typical 3:1 or 4:1 reduction</td></tr>
<tr><td>Rapid speed</td><td>3 to 5 m/min</td><td>15 to 30 m/min</td></tr>
<tr><td>Positioning quality</td><td>Excellent</td><td>Good, depends on rack quality and pinion preload</td></tr>
<tr><td>Best for</td><td>Detail work, hard materials, accuracy</td><td>Sheet cutting at speed, long axes</td></tr>
</tbody></table></div>
<div class="note"><b>What this means for you</b><p>Your machine trades speed for precision and pushing force. It will cut a sheet of plywood more slowly than a rack-driven production router, and it will carve fine detail, inlays and aluminium better than most of them. For a learning and small-business machine that is a sensible trade.</p></div>
<div class="take"><h3>Remember</h3><ul>
<li>Ball screw: precise and strong, limited in length and speed.</li>
<li>Rack and pinion: any length, fast, a little less precise and more exposed to dust.</li>
<li>Belts are for light loads. Plain lead screws wear and waste torque.</li>
</ul></div>`,
  quiz: [
    { q: 'Why do most 4 × 8 ft routers use rack and pinion on their long axes?', a: ['Racks are more accurate than ball screws', 'A ball screw that long would whip and be slow and expensive', 'Racks need no lubrication'], c: 1, why: 'Critical speed falls with the square of length. A rack has no such limit.' },
    { q: 'Which statement about your ball-screw machine is true?', a: ['It is faster than a rack machine', 'It gives high force and fine resolution without a gearbox', 'It cannot cut aluminium'], c: 1, why: 'A 5 mm lead is a large built-in reduction: lots of push and 0.025 mm per full step directly from the motor.' }
  ] });

L({ id: 'precision', title: 'Precision, accuracy and backlash', level: 'core', mins: 11,
  lede: 'Four words get mixed up constantly: resolution, repeatability, accuracy and backlash. Each one has a different cause and a different cure.',
  html: `
<h2>Four different things</h2>
<div class="tbl"><table>
<thead><tr><th>Word</th><th>Question it answers</th><th>On your machine</th></tr></thead>
<tbody>
<tr><td><b>Resolution</b></td><td>What is the smallest move I can command?</td><td>0.025 mm per full step, 0.003 mm at 1/8 microstep</td></tr>
<tr><td><b>Repeatability</b></td><td>If I go to the same spot ten times, how close together do I land?</td><td>A few hundredths of a mm if everything is tight</td></tr>
<tr><td><b>Accuracy</b></td><td>How close is the real position to the commanded one?</td><td>Around 0.05 to 0.1 mm over short distances after calibration</td></tr>
<tr><td><b>Backlash</b></td><td>How much motion is lost when I reverse direction?</td><td>0.02 to 0.05 mm from the ball nut, more if anything is loose</td></tr>
</tbody></table></div>
<p>The trap is believing that fine resolution means fine accuracy. Resolution is only what you can ask for. What you get depends on the screws, the frame and the cut.</p>
<div data-w="target"></div>
<h2>Where the errors come from</h2>
<ul>
<li><b>The screw itself.</b> Affordable rolled ball screws are grade C7: the lead may be off by up to 0.05 mm in any 300 mm. Mostly this is a steady error you can calibrate out.</li>
<li><b>Backlash.</b> Lost motion on reversal. Explained below.</li>
<li><b>Deflection.</b> The frame and the bit bend under cutting force. This depends on how hard you cut. A light finishing pass is always more accurate than a heavy roughing pass.</li>
<li><b>Squareness.</b> If X is not at exactly 90° to Y, every rectangle is a parallelogram. That is the next lesson.</li>
<li><b>The bit.</b> A "6 mm" bit may measure 5.95 mm, and it may not spin perfectly true. Measure and enter the real diameter in CAM.</li>
<li><b>The material.</b> Wood moves with humidity by more than all of the above. Chasing 0.02 mm in plywood is pointless.</li>
</ul>
<h2>Backlash</h2>
<p>Somewhere between the motor and the axis there is a tiny gap. While the axis is pushed in one direction the gap is closed and all is well. Reverse the motor, and it has to turn a little way to cross the gap before it starts pushing the other way. For that moment the controller's count goes up and the axis stands still.</p>
<div data-w="backlash3d"></div>
<p>Set the backlash to zero and the red line sits on the grey line. Add some, and the red line gets a flat step at every reversal.</p>
<h3>What it does to parts</h3>
<ul>
<li>Circles get small flats at the four points where one axis changes direction.</li>
<li>A pocket and the plug meant to fit it differ by the backlash amount.</li>
<li>Fine engraving looks slightly doubled where strokes meet.</li>
</ul>
<h3>Where to look for it on your machine</h3>
<p>The ball nut itself contributes only a few hundredths. When you measure more, it is nearly always one of these, all of which act exactly like backlash:</p>
<ol>
<li>FM12 lock nut not tight, so the screw shifts in its fixed bearings.</li>
<li>Coupler clamp slipping on a shaft.</li>
<li>Ball nut bolts loose in the nut bracket.</li>
<li>A printed bracket flexing or cracked.</li>
<li>Fixed bearing housing loose on the extrusion.</li>
</ol>
<div class="note"><b>How to measure it</b><p>A dial indicator is a gauge with a spring plunger and a needle that shows movements of 0.01 mm. Clamp one to the table with its tip against the spindle. Jog the axis 1 mm toward the indicator, zero the dial, jog a further 1 mm the same way, then jog back 1 mm. The dial should return to zero. Whatever it is short by is your backlash. A basic dial indicator with a magnetic base costs roughly ₹1,000 to ₹2,000 and is the most useful measuring tool you can buy for this machine.</p></div>
<div class="note why"><b>Software backlash compensation</b><p>Some controllers can add extra steps at every reversal to cover a known gap. It helps with positioning moves but cannot fully fix a cut, because the gap is uncontrolled while the cutter is pushing the axis around inside it. Fix the mechanics first and treat compensation as a last few hundredths.</p></div>
<div class="take"><h3>Remember</h3><ul>
<li>Resolution is what you can command. Accuracy is what you get.</li>
<li>A steady error can be calibrated away. Scatter means something is loose.</li>
<li>Backlash appears only on reversal, and is usually a loose fastener rather than the screw.</li>
<li>Light finishing passes are more accurate than heavy cuts.</li>
</ul></div>`,
  quiz: [
    { q: 'Your parts are all exactly 0.4 mm too long, every time. This is a problem of:', a: ['Repeatability', 'Accuracy', 'Resolution'], c: 1, why: 'The machine repeats well but lands in the wrong place. A constant error like this is fixed by calibrating steps per mm or correcting the bit diameter in CAM.' },
    { q: 'When does backlash cause an error?', a: ['All the time, in proportion to speed', 'Only when an axis reverses direction', 'Only on the Z axis'], c: 1, why: 'While moving one way the gap stays closed. The loss happens when the drive has to cross the gap to push the other way.' },
    { q: 'You measure 0.3 mm of backlash on X. The most sensible first step is:', a: ['Turn on software compensation of 0.3 mm', 'Check the lock nut, coupler and nut bracket bolts for looseness', 'Replace the ball screw'], c: 1, why: 'A sound ball nut has only a few hundredths of play. 0.3 mm means something is loose.' }
  ] });

L({ id: 'squaring', title: 'Dual Y motors, squaring and racking', level: 'core', mins: 11,
  lede: 'Your gantry is driven by two separate screws that have no mechanical link between them. Keeping them in step is what keeps your rectangles rectangular.',
  html: `
<h2>What racking is</h2>
<p>Push one end of a long gantry and the other end lags behind. The gantry pivots slightly and is no longer at 90° to the Y axis. That is racking. A machine driven from one side only does it under every cutting load, which is why wide machines are driven from both sides.</p>
<p>On your machine each side has its own motor and screw. Mechanically that is very stiff. But nothing forces the two sides to be at the same position. If one motor is 2 mm ahead when the power comes on, it stays 2 mm ahead all day.</p>
<div data-w="racking3d"></div>
<h2>How the two sides get out of step</h2>
<ul>
<li><b>At power-on.</b> A stepper with no power can be turned by hand. When power arrives, each motor snaps to its nearest full-step position, and the two sides may snap in different directions.</li>
<li><b>Lost steps on one side.</b> One motor stalls briefly, for example because a clamp was in the way, and the other does not.</li>
<li><b>Someone leaning on one end</b> of the gantry while the drivers are off.</li>
</ul>
<h2>Squaring the gantry</h2>
<h3>By hand, with hard stops</h3>
<p>With the drivers switched off, push the gantry toward one end until both ends touch fixed stops that you have set at exactly the same position on each beam. Power up while holding it there. The gantry now starts square. This is simple and works with any controller, but you have to remember to do it.</p>
<h3>Automatically, with a switch on each side</h3>
<p>Give each Y motor its own driver output on the controller and its own limit switch. During homing the controller drives both sides toward the switches. When one side's switch clicks, that motor stops while the other keeps going until its own switch clicks. The gantry is pulled square on every homing cycle. Press "Home with a switch on each side" in the bench above to watch it.</p>
<div class="note"><b>On your machine</b><p>The kit has three limit switches: one each for X, Y and Z. The Y one sits at the back of the left beam. For automatic squaring you need a fourth at the back of the right beam, and a controller that can drive the two Y motors independently. grblHAL, FluidNC and LinuxCNC all can. Classic 3-axis GRBL cannot: it sends one signal to both Y drivers. A switch costs under ₹100, so plan for four.</p></div>
<h2>Setting the switches so "square" is truly square</h2>
<p>Auto-squaring makes the gantry line up with the two switches. If one switch sits 1 mm further back than the other, the gantry will be squared 1 mm crooked every time, very repeatably. So the switch positions have to be tuned once:</p>
<ol>
<li>Home the machine.</li>
<li>Cut or mark the corners of the largest rectangle that fits, for example 1000 × 1000 mm, with a V-bit just touching the surface.</li>
<li>Measure both diagonals with a steel tape.</li>
<li>If they are equal, the gantry is square. If not, move one Y switch (or change its offset setting in the controller) and repeat.</li>
</ol>
<div class="note why"><b>Why diagonals?</b><p>A rectangle and a parallelogram can have identical sides. Only their diagonals differ. For a 1 m square, a diagonal difference of 1 mm means the gantry is out by about 0.7 mm per metre. A tape measure can see that easily, so this method is more sensitive than any square you own.</p></div>
<h2>The frame has to be square too</h2>
<p>Squaring the gantry assumes the two Y rails are parallel and the base is not a parallelogram itself. That is done once at assembly, again by matching diagonals, and is covered in <a href="#assembly">the assembly lesson</a>.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Two Y motors are linked only by the controller. They can start out of step.</li>
<li>A racked gantry turns rectangles into parallelograms.</li>
<li>Best cure: one switch and one driver output per Y motor, squared on every homing.</li>
<li>Check squareness by comparing diagonals.</li>
</ul></div>`,
  quiz: [
    { q: 'The right Y motor is 3 mm ahead of the left. What happens to a rectangle you cut?', a: ['It comes out smaller', 'It comes out as a parallelogram', 'Nothing, the controller corrects it'], c: 1, why: 'X moves follow the skewed gantry while Y moves follow the straight screws, so the corners are no longer 90°.' },
    { q: 'What does automatic squaring need?', a: ['A stronger power supply', 'A separate driver output and a separate limit switch for each Y motor', 'A belt joining the two screws'], c: 1, why: 'The controller must be able to stop one side while the other keeps moving to its own switch.' },
    { q: 'How do you check a large rectangle is truly square?', a: ['Measure all four sides', 'Measure both diagonals and compare them', 'Look along the edge by eye'], c: 1, why: 'A parallelogram can have correct sides. Equal diagonals prove the corners are 90°.' }
  ] });
