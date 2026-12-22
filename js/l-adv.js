PART('Advanced');

L({ id: 'tool-changing', title: 'Tool changing, from touch plate to ATC', level: 'adv', mins: 14,
  lede: 'Real jobs use more than one bit. There is a ladder of ways to change tools, from a spanner and a touch plate up to a spindle that swaps its own.',
  html: `
<h2>The real problem is length, not swapping</h2>
<p>Undoing a collet nut takes thirty seconds. The hard part is that the new bit sticks out a different amount from the old one. The controller's idea of where the tip is, the Z zero you set so carefully, is now wrong by the difference. Every level of tool changing is a different answer to one question: how does the machine learn the new tool's length?</p>
<div data-w="tlo3d"></div>
<p>Change tools with the measurement on, then untick the box and change again to see what the same program does when the controller is working from the old length.</p>
<h2>Level 1: manual change, re-zero on the work</h2>
<p>The job is split into one G-code file per tool, or the program pauses at each <code>M6</code>. You swap the bit and set Z zero again on the stock with paper or a touch plate, then continue.</p>
<ul>
<li><b>Needs:</b> nothing extra. A touch plate (a few hundred rupees) makes it quick.</li>
<li><b>Catch:</b> the surface you zeroed on must still exist. If the first tool machined it away, you need to plan a reference spot that stays untouched.</li>
</ul>
<h2>Level 2: manual change with a fixed tool setter</h2>
<p>A tool setter is a small, accurate switch bolted to a fixed place at the edge of the table. After each manual change the machine goes to it, touches off the new bit and works out the length difference by itself. You set Z zero on the work once, with the first tool, and never again in that job.</p>
<ul>
<li><b>Needs:</b> a tool setter (roughly ₹1,500 to ₹6,000), a homed machine, and a controller with tool-change support. grblHAL, FluidNC, LinuxCNC and Mach can all do this.</li>
<li><b>Why it is the sweet spot for your machine:</b> it gives you nearly all the convenience of a tool changer for almost no money or weight. A bit change takes under a minute and cannot introduce a depth error.</li>
</ul>
<h2>Level 3: quick-change with a standard spindle</h2>
<p>Systems such as RapidChange ATC use a row of sockets that grip the ER collet nut. The spindle lowers into a socket and turns slowly in reverse to unscrew the nut and leave the tool behind, then moves to another socket and turns forward to screw a different tool on. A tool setter then measures it.</p>
<ul>
<li><b>Needs:</b> a VFD spindle that the controller can run slowly in both directions (a trim router cannot do this), a spare collet and nut for every tool, and controller support. Plug-ins or macros exist for grblHAL and several other controllers.</li>
<li><b>Catch:</b> everything depends on the spindle arriving exactly over each socket, so it wants reliable homing and a rigid machine.</li>
</ul>
<h2>Level 4: an ATC spindle</h2>
<p>An automatic tool change spindle has a tapered socket in its nose and a spring-loaded gripper inside. Each bit lives permanently in its own tool holder (ISO20, ISO30 or BT30 taper). Compressed air releases the gripper. Springs clamp it. Because every bit stays in its holder, its length is measured once and stored in a tool table.</p>
<div data-w="atc3d"></div>
<div class="tbl"><table>
<thead><tr><th>You need</th><th>Why</th><th>Rough cost</th></tr></thead>
<tbody>
<tr><td>ATC spindle and VFD, 2.2 to 3 kW</td><td>The pneumatic drawbar is built in</td><td>₹1.2 to ₹2.5 lakh</td></tr>
<tr><td>Tool holders and pull studs</td><td>One per tool</td><td>₹1,500 to ₹3,500 each</td></tr>
<tr><td>Tool rack or carousel</td><td>Parks the holders</td><td>₹10,000 upward, or home-made</td></tr>
<tr><td>Air compressor with dryer and filter, 6 to 7 bar</td><td>Releases the drawbar and blows the taper clean. Wet air ruins spindles, which matters in a humid climate</td><td>₹15,000 to ₹40,000</td></tr>
<tr><td>Solenoid valves and sensors</td><td>The controller must know: drawbar open? tool present?</td><td>₹5,000 to ₹10,000</td></tr>
<tr><td>A controller with tool tables and change logic</td><td>LinuxCNC, grblHAL, Mach4 and industrial controls</td><td>varies</td></tr>
</tbody></table></div>
<p class="cap">Rough orientation only. Imported spindle prices move with exchange rates and duty.</p>
<div class="note warn"><b>On your machine</b><p>An ATC spindle weighs 8 to 12 kg and is designed for a heavy steel or cast gantry. Your Z axis is 3D printed on 15 mm rails and carries a 2 to 3 kg router or spindle comfortably. Hanging 10 kg on it would wreck stiffness and risk the Z motor dropping the load. Treat a true ATC as something for a later, heavier machine, or after rebuilding the Z axis and gantry plates in aluminium. Level 2 is the right target for this build.</p></div>
<h2>Multi-spindle heads</h2>
<p>Many production routers skip tool changing by carrying two to four separate spindles side by side on the Z axis, each with a different bit. Pneumatic cylinders push down whichever one is needed. The controller applies a stored X, Y and Z offset for each head.</p>
<ul>
<li><b>Good:</b> a change takes one or two seconds, and the mechanism is simple and robust. Common on door and furniture machines that always use the same three or four tools.</li>
<li><b>Less good:</b> each extra spindle adds weight and takes away X travel, and you are limited to as many tools as you have spindles.</li>
</ul>
<h2>Twin and multi-gantry machines</h2>
<p>Some large machines have two gantries on the same pair of Y rails, each with its own head. They can work on two sheets at once, or one can drill while the other routes. Each gantry needs its own drives and the controller must stop them colliding. This is factory equipment: the cost and control complexity only pay back in high-volume production. It is useful to know the term because you will see it in catalogues.</p>
<h2>Which level, when</h2>
<div class="tbl"><table>
<thead><tr><th>Your situation</th><th>Go for</th></tr></thead>
<tbody>
<tr><td>Learning, one or two tools per job</td><td>Level 1 with a touch plate</td></tr>
<tr><td>Regular jobs with three or four tools</td><td>Level 2: fixed tool setter</td></tr>
<tr><td>Small production, VFD spindle, well-tuned machine</td><td>Level 3: quick-change magazine</td></tr>
<tr><td>Daily production on a heavy machine</td><td>Level 4: ATC, or a multi-spindle head</td></tr>
</tbody></table></div>
<div class="take"><h3>Remember</h3><ul>
<li>Changing tools is easy. Knowing the new tool's length is the real problem.</li>
<li>A fixed tool setter solves it cheaply and suits this machine well.</li>
<li>True ATC needs a heavy spindle, compressed air, tool holders and a capable controller.</li>
<li>Multi-spindle and twin-gantry machines are production answers to the same problem.</li>
</ul></div>`,
  quiz: [
    { q: 'After swapping to a longer bit without re-measuring, a move to Z0 will:', a: ['Stop above the work', 'Drive the bit into the work by the difference in length', 'Be unaffected'], c: 1, why: 'The controller still positions the spindle for the old, shorter bit, so the longer one goes too deep.' },
    { q: 'What does a fixed tool setter give you?', a: ['Automatic bit swapping', 'Automatic measurement of each new tool\'s length, so Z zero stays valid', 'Higher spindle speed'], c: 1, why: 'You still swap by hand, but the machine measures the new length and corrects for it.' },
    { q: 'Why is a true ATC spindle a poor fit for this machine as built?', a: ['It is too slow', 'It weighs 8 to 12 kg, far more than the printed Z axis is designed to carry', 'It cannot cut wood'], c: 1, why: 'The mass alone would overwhelm the Z axis stiffness, before counting the compressor and tool rack.' }
  ] });

L({ id: 'going-further', title: 'Upgrades and going further', level: 'adv', mins: 10,
  lede: 'Once the machine cuts reliably, here is where extra money and effort pay back most, in rough order of value.',
  html: `
<h2>Upgrades worth doing early</h2>
<div class="cards">
<div class="card"><h3>Dust shoe and extraction</h3><p>A brush skirt around the bit connected to a shop vacuum or dust collector. Better for your lungs, the rails and the cut. The single best quality-of-life upgrade.</p></div>
<div class="card"><h3>Touch plate and tool setter</h3><p>Fast, repeatable Z zero and painless tool changes. See <a href="#tool-changing">tool changing</a>.</p></div>
<div class="card"><h3>Fourth limit switch</h3><p>One per Y motor, for a gantry that squares itself on every homing.</p></div>
<div class="card"><h3>Fence and hold-down grid</h3><p>A machined corner fence and a grid of threaded inserts or T-track in the spoilboard. Setup time drops from minutes to seconds.</p></div>
<div class="card"><h3>Proper electronics enclosure</h3><p>A metal box with a fan and filter, a mains switch, an E-stop contactor and labelled connectors. Reliability comes from here.</p></div>
<div class="card"><h3>Pendant or wireless jog control</h3><p>Jog and zero while standing at the work rather than at the laptop.</p></div>
</div>
<h2>Bigger upgrades</h2>
<h3>VFD spindle</h3>
<p>If you started with a trim router, a 1.5 kW 65 mm spindle is the largest single improvement in cut quality, noise and endurance. See <a href="#spindles">the spindle lesson</a>.</p>
<h3>Aluminium in place of printed parts</h3>
<p>The designer rebuilt the smaller first HTMCNC with aluminium in place of the printed parts, and <a href="#welcome">wrote it up</a>. You can also use the machine to make its own replacements: cut the plates from 10 to 12 mm aluminium with a single-flute bit, shallow passes and a little cutting fluid. Start with the parts that carry the most load: the gantry brackets and nut plates, then the Z axis plates, then the motor mounts.</p>
<h3>Closed-loop motors</h3>
<p>A stepper with an encoder and a matching driver that corrects position errors and raises an alarm if it cannot keep up. No more silent lost steps, and usually higher usable speed. Worth it on Y first, where a lost step also racks the gantry.</p>
<h3>Rotary (fourth) axis</h3>
<p>A motor-driven chuck and tailstock lying along the table. The work rotates under the bit, so you can carve table legs, columns and round signs. It needs a spare driver and a controller with a fourth axis that is not already used for the second Y motor.</p>
<h3>Laser module</h3>
<p>A diode laser clamped beside the spindle engraves wood and cuts thin material using the same G-code. Needs eye protection rated for its wavelength, an enclosure, and a controller with a laser mode.</p>
<h2>Techniques to grow into</h2>
<ul>
<li><b>V-carve inlay.</b> A pocket and a matching plug, both cut with a V-bit, glue together into an inlay with no visible gap.</li>
<li><b>Two-sided machining.</b> Flip the part and carry on, using dowel pins in the spoilboard to keep both sides aligned.</li>
<li><b>Tiling.</b> Cutting something longer than 1220 mm by sliding the sheet along and re-registering on pins.</li>
<li><b>3D relief carving.</b> Rough with a flat end mill, finish with a ball nose at 8 to 10% stepover. Hours of machine time, striking results.</li>
<li><b>Aluminium.</b> Single-flute carbide, 0.5 to 1 mm depth, chip load 0.02 to 0.05 mm, lubricant mist or a drop of cutting fluid, and chips cleared so they are never cut twice.</li>
<li><b>Probing.</b> A touch probe in the spindle finds edges and hole centres and can map a warped surface so the engraving depth follows it.</li>
</ul>
<h2>Where to keep learning</h2>
<ul>
<li>The designer's build video and Onshape model for anything specific to this machine.</li>
<li>The documentation wiki of whichever controller firmware you pick. They are thorough and kept current.</li>
<li>Your own notebook of feeds, speeds and mistakes. It becomes the most valuable reference you own.</li>
</ul>
<div class="take"><h3>Remember</h3><ul>
<li>Dust control, a tool setter and a fourth limit switch give the most for the least.</li>
<li>Replace printed parts with aluminium where the load is highest, and the machine can make them itself.</li>
<li>New techniques cost nothing but time. Take them one at a time.</li>
</ul></div>` });

L({ id: 'glossary', title: 'Glossary and quick reference', level: 'basic', mins: 5,
  lede: 'Every term used in the course in one place, plus the handful of numbers worth knowing by heart.',
  html: `
<h2>Your machine in numbers</h2>
<div class="tbl"><table>
<tbody>
<tr><th>Work area</th><td class="num">1220 × 1220 mm, Z travel about 130 mm</td></tr>
<tr><th>Free height under a raised bit</th><td class="num">about 105 mm with a normal bit fitted</td></tr>
<tr><th>Home corner</th><td class="num">back left, bit raised</td></tr>
<tr><th>Screw lead</th><td class="num">5 mm per turn (SFU1605)</td></tr>
<tr><th>Motor</th><td class="num">200 steps per turn, 3 A per phase</td></tr>
<tr><th>Travel per full step</th><td class="num">0.025 mm</td></tr>
<tr><th>Steps per mm</th><td class="num">40 × microsteps: 160 at 1/4, 320 at 1/8, 640 at 1/16</td></tr>
<tr><th>Rails</th><td class="num">HGR15, 12 blocks</td></tr>
<tr><th>Bolts</th><td class="num">M5 into T-nuts for brackets, M4 for rails and blocks</td></tr>
<tr><th>Pulse rate at 3000 mm/min, 1/8 microstep</th><td class="num">16 kHz</td></tr>
<tr><th>Grease</th><td class="num">Lithium, NLGI 1 or 2, monthly</td></tr>
<tr><th>Typical supply</th><td class="num">36 V DC, 10 A</td></tr>
<tr><th>Chip load</th><td class="num">feed ÷ (rpm × flutes)</td></tr>
<tr><th>Starting point in plywood, 6 mm 2-flute</th><td class="num">12,000 to 14,000 rpm, 2000 to 2800 mm/min, 3 mm per pass</td></tr>
</tbody></table></div>
<h2>Where each reference table is</h2>
<div class="tbl"><table><thead><tr><th>You need</th><th>Go to</th></tr></thead><tbody>
<tr><td>What is in the kit, and how to read part names</td><td><a href="#tour">A tour of your machine</a></td></tr>
<tr><td>Tools, bolt sizes, T-nuts, print settings</td><td><a href="#toolkit">Tools, bolts and printed parts</a></td></tr>
<tr><td>Controller, driver and power supply choices</td><td><a href="#controllers">Controller, drivers and power supply</a></td></tr>
<tr><td>Driver terminals, wire sizes, switch wiring</td><td><a href="#wiring">Wiring it up</a></td></tr>
<tr><td>G-code words</td><td><a href="#gcode">G-code, line by line</a></td></tr>
<tr><td>Chip load calculator</td><td><a href="#feeds">Feeds and speeds</a></td></tr>
<tr><td>Bit, speed, feed and depth for each material</td><td><a href="#materials">Materials and starting settings</a></td></tr>
<tr><td>VFD settings for a first run</td><td><a href="#spindles">Trim router or VFD spindle</a></td></tr>
<tr><td>Controller settings and calibration</td><td><a href="#setup">First power-up and calibration</a></td></tr>
<tr><td>Start-up and shut-down routines, sender commands, recovering a job</td><td><a href="#daily-use">Running the machine day to day</a></td></tr>
<tr><td>Fault finder, alarm and error numbers</td><td><a href="#troubleshooting">Fault finding</a></td></tr>
<tr><td>Maintenance schedule, lubrication, spares</td><td><a href="#maintenance">Maintenance and care</a></td></tr>
</tbody></table></div><h2>Every term</h2>
<p>These are the same explanations that appear when you tap a dotted word in a lesson.</p>
<div data-w="glossary"></div>
` });
