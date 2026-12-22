PART('Electronics and software');

L({ id: 'controllers', title: 'Controller, drivers and power supply', level: 'core', mins: 14,
  lede: 'Three boxes turn a text file into motion. None of them is in your kit, so this lesson explains what each does and how to choose.',
  html: `
<h2>Who does what</h2>
<div class="tbl"><table>
<thead><tr><th>Box</th><th>Job</th><th>Think of it as</th></tr></thead>
<tbody>
<tr><td><b>Controller</b></td><td>Reads G-code, plans speed and acceleration, and outputs step and direction pulses for every motor. Also watches the limit switches and E-stop.</td><td>The brain</td></tr>
<tr><td><b>Stepper drivers</b> (4)</td><td>Each takes the tiny pulses for one motor and switches the heavy coil current to match.</td><td>The muscles' nerves</td></tr>
<tr><td><b>Power supply</b></td><td>Turns 230 V mains into steady low-voltage direct current (DC), 36 V or 48 V, that the drivers feed to the motors.</td><td>The heart</td></tr>
</tbody></table></div>
<h2>The language between controller and driver</h2>
<p>Each driver listens to two signals. <b>STEP</b>: every pulse means "move one step". <b>DIR</b>: high or low means "this way" or "that way". Speed is simply how fast the pulses come. A third signal, ENABLE, switches the motor current on or off.</p>
<div data-w="stepdir"></div>
<p>Push the feed rate up at 1/16 or 1/32 microstepping and watch the pulse rate climb past what an 8-bit board such as the Arduino Uno can produce: about 30 kHz, which is 30,000 pulses a second. This is a real limit you will meet when choosing settings.</p>
<h2>Controller options</h2>
<div class="tbl"><table>
<thead><tr><th>Option</th><th>Runs on</th><th>Good</th><th>Less good</th><th>Rough cost</th></tr></thead>
<tbody>
<tr><td><b>GRBL</b> (classic)</td><td>Arduino Uno with a breakout shield</td><td>Cheapest, huge community, simple</td><td>3 axes only, 30 kHz pulse limit, cannot square two Y motors itself, no longer developed</td><td>₹1,000 to ₹2,000</td></tr>
<tr><td><b>grblHAL</b></td><td>32-bit boards (Teensy 4.1 based, STM32, and others)</td><td>Dual-motor axes with auto-squaring, fast pulses, Ethernet on some boards, tool-change and probing support, active development</td><td>You must pick a board that suits external drivers</td><td>₹4,000 to ₹15,000</td></tr>
<tr><td><b>FluidNC</b></td><td>ESP32 boards</td><td>Wi-Fi and a browser interface built in, one readable config file, auto-squaring</td><td>Fewer spare input and output pins on small boards</td><td>₹3,000 to ₹10,000</td></tr>
<tr><td><b>LinuxCNC</b></td><td>A PC running Linux, plus a Mesa interface card</td><td>Industrial-grade: any number of axes, servos, full tool tables, custom logic. Free software</td><td>Needs a dedicated PC, and the most learning</td><td>₹15,000 to ₹30,000 for the card, plus a PC</td></tr>
<tr><td><b>Mach3 / Mach4</b></td><td>A Windows PC plus a USB or Ethernet motion card</td><td>What most Indian router builders use, so local help and parts exist. Many screen layouts</td><td>Mach3 is old and unsupported. Licence is paid. Cheap USB cards vary in quality</td><td>₹3,000 to ₹15,000 for the card, plus licence</td></tr>
<tr><td><b>Standalone (DDCS and similar)</b></td><td>A self-contained box with screen and keypad</td><td>No PC at the machine. Reads G-code from a USB stick</td><td>Small screen, limited support, quirks</td><td>₹12,000 to ₹25,000</td></tr>
</tbody></table></div>
<p class="cap">Prices are rough late-2026 ranges for orientation. Check current listings before you budget.</p>
<div data-w="ctrlpick"></div>
<div class="note"><b>A sensible default for this machine</b><p>A 32-bit board running grblHAL or FluidNC, with at least four outputs for external drivers and at least four limit inputs. That gives each Y motor its own driver and switch for automatic squaring, enough speed for any microstep setting, and it uses the same G-code and sender programs as the enormous GRBL community. If you later want a tool changer, grblHAL has the most room to grow short of LinuxCNC.</p></div>
<h2>Drivers</h2>
<p>You need four, one per motor, each able to supply 3 A.</p>
<div class="tbl"><table>
<thead><tr><th>Driver</th><th>What it is</th><th>Verdict</th><th>Rough cost each</th></tr></thead>
<tbody>
<tr><td>TB6600</td><td>Basic analogue driver, up to about 40 V</td><td>Works, but noisy and rough at low speed. The ratings on clones are optimistic.</td><td>₹500 to ₹900</td></tr>
<tr><td>DM542</td><td>Digital driver, 20 to 50 V, up to 4.2 A peak</td><td>The standard choice for NEMA 23 at 3 A. Quiet and smooth.</td><td>₹1,200 to ₹2,500</td></tr>
<tr><td>DM556</td><td>As DM542 with more current headroom (5.6 A)</td><td>Fine, slightly more than you need.</td><td>₹1,800 to ₹3,000</td></tr>
<tr><td>Closed-loop set (motor with encoder plus matching driver)</td><td>The driver watches the motor and corrects or raises an alarm if it falls behind</td><td>Removes silent lost steps. You would replace the kit motors, so treat it as a later upgrade.</td><td>₹6,000 to ₹10,000 per axis</td></tr>
</tbody></table></div>
<h2>Power supply</h2>
<h3>Voltage</h3>
<p>You saw in the stepper lesson that voltage buys speed. Stay inside the driver's limit with a margin, because a slowing motor pushes voltage back into the supply. For DM542 drivers (50 V maximum) a <b>36 V</b> supply is the comfortable choice. 48 V is too close to the limit for that driver.</p>
<h3>Current</h3>
<p>The motors never all draw full current from the supply at once. A common rule is two thirds of the total rated motor current:</p>
<p style="font-family:var(--f-mono);font-size:14.5px">4 motors × 3 A × 0.67 ≈ 8 A &nbsp;→&nbsp; choose a 36 V, 10 A (350 W) supply</p>
<p>A 36 V 10 A switch-mode supply costs roughly ₹2,000 to ₹3,500. The controller usually wants its own small 5 V, 12 V or 24 V supply. Keeping logic power separate from motor power avoids a lot of strange faults.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Controller thinks, drivers amplify, supply feeds.</li>
<li>STEP and DIR are the whole interface to a driver.</li>
<li>Choose a controller that can drive two Y motors independently.</li>
<li>Four DM542-class drivers and a 36 V 10 A supply fit your motors.</li>
</ul></div>`,
  quiz: [
    { q: 'What does one pulse on the STEP wire do?', a: ['Moves the motor one (micro)step', 'Sets the motor current', 'Turns the spindle on'], c: 0, why: 'Each pulse is one increment. The pulse rate is the speed and the count is the distance.' },
    { q: 'Why is classic GRBL on an Arduino Uno a weak match for this machine?', a: ['It cannot read G-code', 'It has only three axis outputs, so it cannot drive the two Y motors separately to square the gantry', 'It needs a Windows PC'], c: 1, why: 'Both Y drivers would share one signal. grblHAL, FluidNC and LinuxCNC can treat them as a squared pair.' },
    { q: 'Four 3 A motors. Which supply is sensible with DM542 drivers?', a: ['12 V, 3 A', '36 V, 10 A', '60 V, 20 A'], c: 1, why: '36 V leaves margin below the driver\'s 50 V limit, and about two thirds of 12 A total is 8 A.' }
  ] });

L({ id: 'wiring', title: 'Wiring it up', level: 'core', mins: 13,
  lede: 'Wiring is where most first builds lose a weekend. A few rules, followed every time, prevent nearly all of it.',
  html: `
<div class="note warn"><b>Mains can kill</b><p>The power supply and any spindle drive carry 230 V. Wire the mains side with the plug out of the wall, cover every mains terminal, earth all metal, and feed the machine through an RCCB (30 mA) and a correctly rated MCB. The RCCB trips if current leaks to earth, for example through you. The MCB trips on overload or a short circuit. You need both. If you are not sure about the mains side, have an electrician do that part. The low-voltage side is safe to learn on.</p></div>
<h2>The map</h2>
<p>This shows one axis. The other three motors and drivers are wired the same way, and the two Y drivers each get their own signals if your controller supports squaring.</p>
<div data-w="wiring"></div>
<h2>Finding the motor coils</h2>
<p>A stepper has four wires: two for coil A, two for coil B. Colours are not standard. To find the pairs, set a multimeter to resistance. Two wires of the same coil read a few ohms. Wires from different coils read open circuit. No multimeter handy? Touch two bare wire ends together and turn the shaft by hand. If it becomes noticeably harder to turn, those two are a pair.</p>
<p>Connect one pair to A+ and A−, the other to B+ and B−. If the motor turns the wrong way, do not swap wires. Change the direction setting in the controller.</p>
<div class="note warn"><b>The rule that saves drivers</b><p>Never connect or disconnect a motor while its driver is powered. The collapsing current in the coil makes a voltage spike that destroys the driver's output stage instantly. Power off, wait ten seconds, then touch the plugs.</p></div>
<h2>The terminals on a driver</h2>
<p>A DM542 and its relatives have two green terminal strips. The names are printed beside each screw.</p>
<div class="tbl"><table><thead><tr><th>Terminal</th><th>Connect to</th><th>Note</th></tr></thead><tbody>
<tr><td>PUL+ and PUL−</td><td>The controller's STEP output for that motor</td><td>One pulse here is one microstep.</td></tr>
<tr><td>DIR+ and DIR−</td><td>The controller's DIR output</td><td>Sets which way the motor turns.</td></tr>
<tr><td>ENA+ and ENA−</td><td>The controller's ENABLE output, or leave both empty</td><td>Left empty, the driver is always on, which is fine to start with.</td></tr>
<tr><td>+V (or VDC) and GND</td><td>The 36 V supply, plus and minus</td><td>Each driver gets its own pair of wires back to the supply. Do not chain from one driver to the next.</td></tr>
<tr><td>A+, A−, B+, B−</td><td>The two motor coils</td><td>One coil pair to A, the other to B.</td></tr>
</tbody></table></div><p>Each signal has a plus and a minus because it drives a tiny light inside the driver (an opto-isolator), which keeps motor noise out of the controller. Two ways of wiring it are common. Either join all the plus terminals to the controller's 5 V and take each minus terminal to its STEP, DIR or ENABLE pin. Or take each plus terminal to its pin and join all the minus terminals to the controller's ground. Your controller board's manual shows which one it expects. Many boards made for external drivers have a labelled plug per axis that settles it for you.</p>
<h2>Wire sizes</h2>
<div class="tbl"><table><thead><tr><th>Run</th><th>Wire</th><th>Why</th></tr></thead><tbody>
<tr><td>Mains to the power supply and VFD</td><td>1.5 mm², three-core with earth</td><td>Carries the full load. Fuse or MCB to suit.</td></tr>
<tr><td>Power supply to each driver</td><td>0.75 to 1 mm² (18 AWG)</td><td>Up to 3 to 4 A each.</td></tr>
<tr><td>Driver to motor</td><td>0.75 mm² (18 AWG), four-core, shielded, flexible</td><td>Moves in the cable chain all day.</td></tr>
<tr><td>Limit switches, probe, E-stop signal</td><td>0.3 mm² (22 AWG), two-core, shielded</td><td>Tiny currents. The shield matters more than the thickness.</td></tr>
<tr><td>VFD to spindle</td><td>1.5 mm² four-core, shielded, flexible</td><td>Three phases and earth.</td></tr>
<tr><td>Earth wires</td><td>Same size as the mains wire, green and yellow</td><td>To one common stud.</td></tr>
</tbody></table></div>
<h2>Inside the electronics box</h2>
<ul>
<li><b>Mains comes in through a switch and a fuse or MCB</b>, then goes to the power supply. Nothing else touches mains.</li>
<li><b>Keep the noisy things on one side</b> (power supply, drivers, VFD if it is in the same box) and the controller on the other. Cross signal wires over power wires at right angles, and do not run them side by side.</li>
<li><b>Crimp a ferrule on every stranded wire</b> that goes under a screw terminal. Loose strands are the classic cause of a short.</li>
<li><b>Label both ends of every cable</b>: X, Y1, Y2, Z, and each switch. You will thank yourself at the first fault.</li>
<li><b>Give it air.</b> Drivers and the supply make heat. A fan blowing in through a filter, and a vent at the top, is enough.</li>
<li><b>Use plugs between the box and the machine</b>, such as GX16 aviation connectors, so the box can be taken off. Remember the rule: never pull a motor plug with the power on.</li>
</ul>
<h2>Setting the driver</h2>
<p>Each driver has a row of small switches. They set the motor current and the microstepping. The table for decoding them is printed on the driver's case.</p>
<div data-w="dip"></div>
<p>Send pulses at two different microstep settings. The same 200 pulses turn the shaft half as far when you double the pulses per turn.</p>
<p>For your 3 A motors, pick the setting whose RMS value is at or just under 3 A. The table on the driver shows two columns, peak and RMS. RMS is the steady, heating value of the current and is the one to match to the motor's rating. On a DM542 that is the 4.2 A peak, 3.0 A RMS row. If the motors are too hot to keep a hand on after an hour, go one setting lower. For microstepping, 1600 pulses per turn (1/8) is a good balance.</p>
<h2>Limit switches: wire them normally closed</h2>
<p>A switch has three terminals: common (C), normally open (NO) and normally closed (NC). Use C and NC. Current flows through the switch all the time and stops when the switch is pressed.</p>
<div class="note why"><b>Why normally closed?</b><p>Think about what happens when a wire breaks or a plug falls out. With NC wiring the signal disappears, which looks exactly like a pressed switch, so the machine stops and tells you. With NO wiring a broken wire looks like "not pressed" for ever, and the first you know of it is the gantry hitting the end stop.</p></div>
<h2>Noise: the invisible problem</h2>
<p>Motor cables carry current that is switched on and off tens of thousands of times a second. A spindle cable is worse. Each acts as a small radio transmitter, and the limit switch wires next to them are aerials. The result is false limit alarms, lost USB connections and jobs that stop for no reason. The defences:</p>
<ul>
<li><b>Shielded cable</b> for motors and switches. Your kit includes 18 AWG 4-core for motors and 22 AWG 2-core for switches, both shielded.</li>
<li><b>Earth each shield at the electronics box end only.</b> Connected at both ends, the shield becomes a loop that carries noise itself.</li>
<li><b>One earth point.</b> Run every earth wire to a single stud in the box, like the spokes of a wheel.</li>
<li><b>Keep power and signal apart.</b> Do not bundle switch wires with motor or spindle cables. In the cable chains, put them on opposite sides.</li>
<li><b>Earth the frame.</b> Anodised extrusions do not conduct reliably to each other through the coating. Run an earth wire to each major part: both Y beams, the gantry and the Z axis.</li>
</ul>
<h2>Cable chains</h2>
<p>Your machine has two runs, made by clipping the kit's three one-metre lengths together. The Y run lies beside the left beam and carries every cable from the gantry back to the electronics box. The X run rides on top of the gantry and carries the cables of the Z axis and the spindle. The Z axis moves so little that its cable just hangs in a free loop. Leave cables slightly loose inside the chain so they can slide rather than stretch, never tie them tight to the links, and leave a service loop at each end. Use flexible stranded cable. Solid-core wire work-hardens and snaps after a few thousand bends.</p>
<h2>The E-stop</h2>
<p>Mount a red mushroom button where your hand reaches without thinking. Wire it normally closed, like the limit switches. The simple version tells the controller to halt. The better version also drops a contactor (a heavy relay) that removes power from the drivers and spindle, so it works even if the controller has frozen.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Mains side: covered, earthed, protected, or done by an electrician.</li>
<li>Never unplug a motor from a live driver.</li>
<li>Switches and E-stop normally closed, so a broken wire stops the machine.</li>
<li>Shields earthed at one end, all earths to one point, signals kept away from power.</li>
</ul></div>`,
  quiz: [
    { q: 'A motor turns the wrong way on first test. What should you do?', a: ['Swap two motor wires while it is running', 'Change the direction setting for that axis in the controller', 'Replace the driver'], c: 1, why: 'A setting change is instant and safe. Unplugging motor wires under power kills drivers.' },
    { q: 'Why are limit switches wired normally closed?', a: ['It uses less wire', 'A broken wire then looks like a triggered switch, so the machine stops safely', 'Normally open switches wear out faster'], c: 1, why: 'Fail-safe wiring: any fault in the circuit produces the safe result.' },
    { q: 'Where should a cable shield be connected to earth?', a: ['At both ends', 'At the electronics box end only', 'Nowhere'], c: 1, why: 'One end only. Earthing both ends forms a loop that picks up and carries noise.' }
  ] });

L({ id: 'homing', title: 'Limit switches, homing and zero', level: 'core', mins: 11,
  lede: 'When you switch on, the controller has no idea where the axes are. Homing gives it a fixed reference. Setting work zero tells it where your material is.',
  html: `
<h2>Why homing exists</h2>
<p>Steppers have no memory of position. At power-on the controller's counters all read zero, wherever the gantry happens to be standing. Homing fixes this: each axis drives to its limit switch, and the spot where the switch clicks becomes the reference for everything else, called machine zero. On your machine the switches are at the left end of the gantry (X), at the back of the left beam (Y) and beside the top of the Z slide (Z). From then on the controller knows the true position of everything.</p>
<div data-w="homing3d"></div>
<p>Run the homing cycle, then move the bit with the Jog X and Jog Y sliders, and press "Set work zero here". Watch the two sets of coordinates: machine position is always measured from the switches, work position from the zero you chose.</p>
<div class="note why"><b>Why are the machine numbers negative?</b><p>Y homes at the back and Z homes at the top, so every place you can cut is in front of and below the switches. Counting from there, Y and Z are always zero or less. That is normal and nothing is wrong. Some controllers count X from its far end too, and show about −1217 at the left switch where the bench above shows 3. You rarely need these numbers. Your own work zero is the one you read all day.</p></div>
<h2>What homing gives you</h2>
<ul>
<li><b>Soft limits.</b> Knowing where the ends of travel are, the controller can refuse any move that would run past them. This prevents most crashes.</li>
<li><b>Recovery.</b> After a power cut or an E-stop, home again and your saved work zero is still valid. You can carry on with a job, or cut a second part in exactly the same place tomorrow.</li>
<li><b>A square gantry</b>, if each Y side has its own switch, as in the <a href="#squaring">previous lesson</a>.</li>
<li><b>Fixed locations</b> such as a tool setter or a tool rack. They only work if machine coordinates mean the same thing every day.</li>
</ul>
<h2>Two zeros</h2>
<div class="tbl"><table>
<thead><tr><th></th><th>Machine zero</th><th>Work zero</th></tr></thead>
<tbody>
<tr><td>Set by</td><td>The homing cycle and the switch positions</td><td>You, for each job</td></tr>
<tr><td>Where</td><td>A fixed corner of the machine: back left, bit raised</td><td>Usually the front-left corner and top surface of your material</td></tr>
<tr><td>Changes?</td><td>Never</td><td>Every time you load new stock</td></tr>
<tr><td>Stored as</td><td>Built into the machine</td><td>An offset called G54 (and G55 to G59 for more)</td></tr>
</tbody></table></div>
<p>Your G-code is written in work coordinates. That is why the same file cuts correctly wherever you clamp the stock, as long as you set work zero on it first.</p>
<h2>Setting work zero in practice</h2>
<h3>X and Y</h3>
<p>Jog until the centre of the bit is over the corner of the stock that your CAM file uses as its origin, then press "zero X" and "zero Y" in the sender. For sheet work it rarely needs to be closer than a millimetre, because you cut the part's outline anyway.</p>
<h3>Z</h3>
<p>Z matters much more, because it sets the depth of every cut. Three ways, from simple to good:</p>
<ol>
<li><b>Paper.</b> Lower the bit in small steps onto a sheet of paper lying on the stock, sliding the paper back and forth. When the paper just starts to drag, you are about 0.1 mm above the surface. Zero Z there.</li>
<li><b>Touch plate.</b> A metal plate of known thickness sits on the stock, wired to the controller's probe input, with a clip on the bit. The probe command lowers Z slowly until bit and plate make electrical contact, and the controller sets Z to the plate thickness. Accurate to a few hundredths, the same every time, and costs a few hundred rupees.</li>
<li><b>Fixed tool setter.</b> For when you change bits during a job. Covered in <a href="#tool-changing">the tool changing lesson</a>.</li>
</ol>
<p>Try it below. Then untick the box and set zero again: forgetting the plate thickness is the classic touch plate mistake.</p>
<div data-w="zero3d"></div>
<div class="note why"><b>Top of stock or top of spoilboard?</b><p>You can set Z zero on the top of the material or on the spoilboard under it. Top is natural for engraving and pockets, where depth from the surface matters. Spoilboard is better for cutting parts out of sheet, because the final pass then ends exactly at the table whatever the real sheet thickness is, and "18 mm" plywood is rarely 18.0 mm. Whichever you choose must match what you told the CAM software.</p></div>
<h2>Switch types</h2>
<p>The kit's switches are simple mechanical micro-switches. They repeat within a few hundredths of a millimetre when approached slowly, which is plenty. Inductive proximity sensors are a common upgrade. They have no moving parts and are sealed against dust, and they need a 12 to 24 V supply and a metal target to sense.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Home after every power-on. It takes twenty seconds and makes soft limits and saved zeros work.</li>
<li>Machine zero is fixed. Work zero is yours to set for every job.</li>
<li>Z zero must match what the CAM file assumes: top of stock or top of spoilboard.</li>
<li>A touch plate makes Z zero quick and repeatable.</li>
</ul></div>`,
  quiz: [
    { q: 'Why must the machine be homed after power-on?', a: ['To warm up the motors', 'Because the controller has no knowledge of where the axes are until they touch the switches', 'To sharpen the bit'], c: 1, why: 'Steppers do not report position. Homing gives the count a true starting point.' },
    { q: 'What is G54?', a: ['The command to start the spindle', 'A stored offset from machine zero to your work zero', 'The maximum feed rate'], c: 1, why: 'G54 is the first work coordinate system. G-code positions are measured from it.' },
    { q: 'You are cutting parts out of plywood that might be 17.4 or 18.3 mm thick. The safest Z zero is:', a: ['The top of the plywood', 'The top of the spoilboard', 'The top of the gantry'], c: 1, why: 'Zeroing on the spoilboard makes the last pass end at the table surface regardless of sheet thickness.' }
  ] });

L({ id: 'workflow', title: 'From drawing to toolpath: CAD and CAM', level: 'core', mins: 12,
  lede: 'Before the machine moves, two pieces of software do their work. CAD describes the part. CAM decides how to cut it.',
  html: `
<h2>The three steps on the computer</h2>
<ol>
<li><b>CAD</b> (design). You draw the shape. For flat parts this is a 2D drawing of outlines. For carvings it is a 3D model.</li>
<li><b>CAM</b> (toolpaths). You choose a bit and a cutting strategy for each feature. The software calculates the path the centre of the bit must follow, and shows a preview.</li>
<li><b>Post-processing.</b> CAM writes the toolpath out as G-code in the dialect of your controller. Choose the post-processor that matches: "GRBL", "LinuxCNC" or "Mach3".</li>
</ol>
<p>Then a fourth program, the <b>sender</b>, runs on the computer at the machine. It connects to the controller, lets you jog and set zero, and feeds the G-code file through line by line.</p>
<h2>Software to start with</h2>
<div class="tbl"><table>
<thead><tr><th>Program</th><th>Does</th><th>Cost</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Carbide Create</td><td>2D CAD and CAM together</td><td>Free</td><td>A first sign or cut-out within an hour</td></tr>
<tr><td>Estlcam</td><td>CAM for 2D drawings and 3D models</td><td>Low-cost licence</td><td>Simple, quick, popular with DIY builders</td></tr>
<tr><td>Vectric VCarve, Aspire</td><td>2D and relief CAD and CAM</td><td>Paid, from mid to high</td><td>Sign making and woodwork. The standard in Indian router shops</td></tr>
<tr><td>Fusion (personal use)</td><td>Full 3D CAD and CAM</td><td>Free for hobby use with limits</td><td>Mechanical parts, 3D work, aluminium</td></tr>
<tr><td>FreeCAD</td><td>Full 3D CAD and CAM</td><td>Free, open source</td><td>Those who want no licence strings</td></tr>
<tr><td>Inkscape</td><td>2D vector drawing only</td><td>Free</td><td>Drawing or tracing artwork to bring into CAM</td></tr>
</tbody></table></div>
<h3>Senders</h3>
<p>For GRBL-family controllers: gSender, Universal G-code Sender (UGS), CNCjs, and ioSender for grblHAL. FluidNC has its own browser interface. LinuxCNC and Mach have the sender built into their main screen.</p>
<h2>Toolpath types</h2>
<div class="cards">
<div class="card"><h3>Profile (contour)</h3><p>Follow an outline to cut a part out of the sheet, or to cut a hole. You choose inside, outside or on the line.</p></div>
<div class="card"><h3>Pocket</h3><p>Clear all the material inside a boundary down to a set depth, leaving a flat-bottomed recess.</p></div>
<div class="card"><h3>Drill</h3><p>Plunge straight down at points. Deep holes are "pecked": down a bit, up to clear chips, down further.</p></div>
<div class="card"><h3>V-carve</h3><p>A V-bit follows the middle of letters and shapes, varying its depth to vary the width. Gives sharp inside corners.</p></div>
<div class="card"><h3>3D rough and finish</h3><p>Roughing removes bulk in layers with a flat bit. Finishing traces the true surface with a ball-nose bit in many close passes.</p></div>
<div class="card"><h3>Facing (surfacing)</h3><p>Skim a wide flat area to make it level. Used on the spoilboard and on rough slabs.</p></div>
</div>
<h2>The bit has width</h2>
<p>The most common beginner mistake is forgetting that G-code steers the <i>centre</i> of the bit, and the bit removes material half its diameter either side of that. CAM handles it for you, but only if you tell it which side of the line to cut.</p>
<div data-w="offset"></div>
<p>Lift the piece out and compare it with the dark outline. Then say you want the hole instead, and see which side of the line gives you the right size.</p>
<h2>Things you set for every toolpath</h2>
<ul>
<li><b>Tool.</b> Type, diameter and number of flutes. Measure the real diameter.</li>
<li><b>Feed rate and spindle speed.</b> See <a href="#feeds">feeds and speeds</a>.</li>
<li><b>Depth per pass.</b> A 12 mm deep cut with a 6 mm bit is done in two to four passes, not one.</li>
<li><b>Stepover.</b> For pockets, how far each pass overlaps the last, usually 40% of the bit diameter.</li>
<li><b>Safe height.</b> How high Z lifts for rapid moves between cuts. It must clear your clamps.</li>
<li><b>Tabs.</b> Small bridges left in a profile cut so the part does not come loose and get thrown by the bit on the last pass.</li>
<li><b>Lead-in and ramp.</b> Entering the cut along a slope or arc instead of plunging straight down is kinder to the bit and leaves no mark.</li>
</ul>
<h2>Climb and conventional cutting</h2>
<figure><svg viewBox="0 0 720 220" role="img" aria-label="Seen from above: the same clockwise bit and feed direction give conventional cutting with the material on one side and climb cutting with it on the other" style="color:var(--ink)">
<rect x="30" y="134" width="300" height="50" fill="var(--mdf)"/><circle cx="180" cy="100" r="34" fill="var(--steel)" stroke="var(--ink)"/>
<path d="M 160 82 A 26 26 0 0 1 200 82" fill="none" stroke="var(--panel)" stroke-width="3"/><polygon points="206,90 192,84 202,76" fill="var(--panel)"/>
<line x1="40" y1="100" x2="110" y2="100" stroke="var(--x)" stroke-width="3"/><polygon points="122,100 108,93 108,107" fill="var(--x)"/><text x="40" y="88" font-size="12">feed</text>
<line x1="200" y1="146" x2="160" y2="146" stroke="var(--ink)" stroke-width="2"/><polygon points="150,146 162,140 162,152" fill="var(--ink)"/><text x="210" y="150" font-size="12">edge in the cut</text>
<text x="180" y="208" text-anchor="middle" font-size="13" font-weight="600">Conventional: edge moves against the feed</text>
<rect x="390" y="16" width="300" height="50" fill="var(--mdf)"/><circle cx="540" cy="100" r="34" fill="var(--steel)" stroke="var(--ink)"/>
<path d="M 520 82 A 26 26 0 0 1 560 82" fill="none" stroke="var(--panel)" stroke-width="3"/><polygon points="566,90 552,84 562,76" fill="var(--panel)"/>
<line x1="400" y1="100" x2="470" y2="100" stroke="var(--x)" stroke-width="3"/><polygon points="482,100 468,93 468,107" fill="var(--x)"/><text x="400" y="88" font-size="12">feed</text>
<line x1="520" y1="54" x2="560" y2="54" stroke="var(--ink)" stroke-width="2"/><polygon points="570,54 558,48 558,60" fill="var(--ink)"/><text x="400" y="58" font-size="12">edge in the cut</text>
<text x="540" y="208" text-anchor="middle" font-size="13" font-weight="600">Climb: edge moves with the feed</text>
</svg><figcaption>Seen from above. The bit spins clockwise and travels to the right in both pictures. Only the side the material is on differs. With the material on the near side, the edge in the cut moves against the feed. With the material on the far side, it moves with the feed.</figcaption></figure>
<p>Climb cutting usually leaves a cleaner edge in wood, but it pulls the tool into the work, which a machine with any slack will answer with a jerk. Conventional cutting pushes steadily against the drive. A good habit on a light machine: rough conventional, leave 0.3 mm, then take one light climb pass to finish.</p>
<div class="take"><h3>Remember</h3><ul>
<li>CAD draws, CAM plans, the post-processor writes G-code, the sender delivers it.</li>
<li>G-code steers the bit's centre. Tell CAM which side of the line to cut.</li>
<li>Several shallow passes, tabs on cut-outs, safe height above the clamps.</li>
<li>Pick the post-processor that matches your controller.</li>
</ul></div>`,
  quiz: [
    { q: 'What does CAM software produce?', a: ['The drawing of the part', 'Toolpaths, written out as G-code', 'Step pulses for the motors'], c: 1, why: 'CAM turns geometry plus your tool and cutting choices into a toolpath, and its post-processor writes that as G-code.' },
    { q: 'You want a 100 mm square part and cut "on the line" with a 6 mm bit. The part measures:', a: ['100 mm', '94 mm', '106 mm'], c: 1, why: 'The bit removes 3 mm inside the line on every side, so the part loses 6 mm overall.' },
    { q: 'What are tabs for?', a: ['Holding the cut-out part in the sheet until the job ends', 'Labelling the part', 'Cooling the bit'], c: 0, why: 'Without tabs the part comes free on the last pass, shifts into the bit and is damaged or thrown.' }
  ] });

L({ id: 'gcode', title: 'G-code, line by line', level: 'core', mins: 12,
  lede: 'G-code looks cryptic for about ten minutes. It is a short list of words, and you will read it fluently by the end of this page.',
  html: `
<h2>The grammar</h2>
<p>A program is plain text. Each line is one instruction made of <b>words</b>. A word is a letter followed by a number. The machine reads a line, does it, and moves to the next.</p>
<p style="font-family:var(--f-mono);font-size:17px;background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:10px 14px">G1 X160 Y30 Z-3 F1500</p>
<p>Read it as: "<code>G1</code> move in a straight line, cutting, to <code>X160 Y30 Z-3</code>, at a feed of <code>F1500</code> mm per minute."</p>
<h2>The words you will meet</h2>
<div class="tbl"><table>
<thead><tr><th>Word</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>G0</code></td><td>Rapid move. Go there as fast as possible. Only used in the air.</td></tr>
<tr><td><code>G1</code></td><td>Straight cutting move at the set feed rate.</td></tr>
<tr><td><code>G2</code> / <code>G3</code></td><td>Arc, clockwise / counter-clockwise. <code>I</code> and <code>J</code> give the arc's centre, measured from the start point.</td></tr>
<tr><td><code>X Y Z</code></td><td>The target position in mm.</td></tr>
<tr><td><code>F</code></td><td>Feed rate in mm per minute. Stays in force until changed.</td></tr>
<tr><td><code>S</code></td><td>Spindle speed in rpm. Only acts if the controller can control the spindle.</td></tr>
<tr><td><code>M3</code> / <code>M5</code></td><td>Spindle on (clockwise) / spindle off.</td></tr>
<tr><td><code>G21</code> / <code>G20</code></td><td>Units are millimetres / inches. Always use G21.</td></tr>
<tr><td><code>G90</code> / <code>G91</code></td><td>Positions are absolute (from work zero) / relative (from where you are).</td></tr>
<tr><td><code>G54</code></td><td>Use the first stored work zero.</td></tr>
<tr><td><code>T2 M6</code></td><td>Change to tool 2. On a machine without a tool changer, this pauses for you.</td></tr>
<tr><td><code>M30</code></td><td>End of program.</td></tr>
<tr><td><code>; text</code> or <code>(text)</code></td><td>A comment for humans. The machine ignores it.</td></tr>
</tbody></table></div>
<div class="note why"><b>Modal: commands that stick</b><p>Most G-code words stay in force until replaced. After one <code>G1</code>, every following line with coordinates is also a G1 move, so <code>X40</code> alone on a line means "cut straight to X40". The same goes for <code>F</code>. That is why real programs look so bare.</p></div>
<h2>Run it</h2>
<p>Press Play, or step one line at a time and read the plain-language explanation. Then open "Edit the program", change a number and run it again. Try making the square 10 mm bigger, or cutting the circle deeper.</p>
<div data-w="gcode"></div>
<h2>The shape of every program</h2>
<ol>
<li><b>Setup lines</b>: units, absolute mode, work zero. <code>G21 G90 G54</code></li>
<li><b>Spindle on</b>, and lift to a safe height. <code>M3 S12000</code>, <code>G0 Z5</code></li>
<li><b>Rapid</b> to above the first cut. <code>G0 X.. Y..</code></li>
<li><b>Plunge</b> slowly into the material. <code>G1 Z-3 F300</code></li>
<li><b>Cut</b> with a string of G1, G2 and G3 moves.</li>
<li><b>Retract</b>, move to the next cut, and repeat.</li>
<li><b>Finish</b>: lift, spindle off, end. <code>G0 Z5</code>, <code>M5</code>, <code>M30</code></li>
</ol>
<h2>A few more words you will see</h2>
<div class="tbl"><table><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>
<tr><td><code>G4 P2</code></td><td>Dwell: wait 2 seconds. Used after M3 so the spindle reaches speed.</td></tr>
<tr><td><code>G53</code></td><td>For this one line, read the position in machine coordinates and not work coordinates.</td></tr>
<tr><td><code>G10 L20 P1 X0 Y0 Z0</code></td><td>Set the first work zero (G54) so that the present position becomes zero. This is what the zero buttons send.</td></tr>
<tr><td><code>G38.2 Z-20 F100</code></td><td>Probe: move down slowly, up to 20 mm, and stop the moment the touch plate or tool setter makes contact.</td></tr>
<tr><td><code>G43.1 Z..</code>, <code>G49</code></td><td>Apply a tool length offset, and cancel it.</td></tr>
<tr><td><code>M0</code></td><td>Pause the program until you press resume.</td></tr>
<tr><td><code>M8</code>, <code>M9</code></td><td>Coolant or dust extraction relay on, and off.</td></tr>
<tr><td><code>M2</code></td><td>End of program. Some posts use it in place of M30.</td></tr>
</tbody></table></div><p>Commands that start with a dollar sign, such as <code>$H</code> to home, are not G-code. They are instructions to the controller itself, and they are listed in <a href="#daily-use">running the machine day to day</a>.</p>
<h2>Why learn it if CAM writes it?</h2>
<ul>
<li>You can read the first twenty lines of any file and spot a wrong unit, a missing spindle start or a silly feed rate before it reaches the machine.</li>
<li>You can type single commands into the sender to move the machine exactly: <code>G0 X0 Y0</code> to return to work zero, <code>G53 G0 Z-5</code> to lift Z to 5 mm below the top of its travel, in machine coordinates.</li>
<li>When something goes wrong at line 4,812, you can see what the machine was trying to do.</li>
</ul>
<div class="note warn"><b>The two classic disasters</b><p>A <code>G0</code> rapid with the bit still down in the material: the machine drags the buried bit sideways at full rapid speed and snaps it. And cutting with the spindle off. The simulator flags both. Real controllers do not.</p></div>
<div class="take"><h3>Remember</h3><ul>
<li>One line, one instruction. Letter plus number.</li>
<li>G0 is fast and in the air. G1, G2 and G3 cut at feed rate F.</li>
<li>Commands are modal: they stay active until changed.</li>
<li>Skim the top of every file before you run it.</li>
</ul></div>`,
  quiz: [
    { q: 'What does G0 X100 Y50 do?', a: ['Cuts a straight line to X100 Y50', 'Moves rapidly to X100 Y50 without cutting', 'Sets work zero at X100 Y50'], c: 1, why: 'G0 is a rapid positioning move, used only with the bit clear of the material.' },
    { q: 'After the line G1 X50 F1200, the next line is just Y80. What happens?', a: ['An error: no command given', 'A straight cutting move to Y80 at 1200 mm/min', 'A rapid move to Y80'], c: 1, why: 'G1 and F are modal. They remain active until another motion command or feed replaces them.' },
    { q: 'In G2 X140 Y75 I40 J0, what are I and J?', a: ['The arc\'s radius and angle', 'The position of the arc\'s centre, measured from the start point', 'The spindle speed and feed'], c: 1, why: 'I is the X distance and J the Y distance from the starting point to the centre of the arc.' }
  ] });
