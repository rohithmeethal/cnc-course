PART('Build and run');

L({ id: 'toolkit', title: 'Tools, bolts and printed parts', level: 'core', mins: 12,
  lede: 'Before the first bolt goes in: what you need on the bench, which bolt goes where, how a T-slot joint really holds, and how to print parts that last.',
  html: `
<p>The kit arrives as a pile of bars, rails, screws and bags of fasteners. This lesson turns that pile into something you can name and check, so the assembly lesson can concentrate on getting things straight and square.</p>
<h2>Tools you need</h2>
<p>Nothing here is exotic. The measuring tools matter most, because the machine can only be as true as what you check it with.</p>
<div class="tbl"><table><thead><tr><th>Tool</th><th>What you use it for</th><th>Rough cost</th></tr></thead><tbody>
<tr><td>Hex key set, 1.5 to 6 mm, with ball ends</td><td>Nearly every bolt on the machine. The 3 mm and 4 mm keys do most of the work, so buy good ones.</td><td>₹300 to ₹800</td></tr>
<tr><td>Steel rule, 300 mm, and a steel tape, 3 m or 5 m</td><td>Diagonals of the base and gantry. Calibration over 1000 mm.</td><td>₹200 to ₹600</td></tr>
<tr><td>Engineer's square, 150 mm</td><td>Checking that plates and beams meet at 90°.</td><td>₹300 to ₹800</td></tr>
<tr><td>Digital caliper, 150 mm</td><td>Measuring bits, sheet thickness and test cuts.</td><td>₹800 to ₹2,500</td></tr>
<tr><td>Multimeter</td><td>Finding motor coil pairs, checking supply voltage and continuity.</td><td>₹500 to ₹1,500</td></tr>
<tr><td>Dial indicator with magnetic base</td><td>Backlash, rail straightness, tramming. Can wait until the machine moves.</td><td>₹1,000 to ₹2,000</td></tr>
<tr><td>Wire stripper, crimping tool and bootlace ferrules</td><td>Clean wire ends that stay tight in screw terminals.</td><td>₹600 to ₹1,500</td></tr>
<tr><td>Small screwdrivers, side cutters, long-nose pliers</td><td>Driver terminals, cable ties, switch wiring.</td><td>₹300 to ₹800</td></tr>
<tr><td>Rubber mallet</td><td>Tapping the frame square without marking it.</td><td>₹150 to ₹300</td></tr>
<tr><td>Small grease gun, lithium grease, light machine oil</td><td>First lubrication of blocks and nuts, then routine care.</td><td>₹500 to ₹1,000</td></tr>
<tr><td>Blue (medium) thread locker</td><td>Bolts that vibration would shake loose.</td><td>₹150 to ₹300</td></tr>
<tr><td>Cable ties, heat-shrink tube, a marker and masking tape</td><td>Tidy wiring, and labelling everything as you go.</td><td>₹200 to ₹400</td></tr>
</tbody></table></div><p class="cap">Rough late-2026 ranges for orientation, not quotes. A local hardware shop will have most of it.</p>
<h2>Check the parts before you build</h2>
<ul>
<li><b>Count everything against the kit list.</b> It is far easier to chase a missing bag of T-nuts now than with a half-built gantry on the bench.</li>
<li><b>Roll each ball screw on a flat surface</b> such as a sheet of glass, with the nut hanging over the edge. A bent screw shows as one end rising and falling. Send a bent screw back. It cannot be fixed.</li>
<li><b>Slide each block along its rail.</b> It should move smoothly with no gritty spots. Keep the blocks on their rails or plastic dummy rails at all times.</li>
<li><b>Wipe off the shipping oil.</b> Rails and screws arrive coated in a sticky rust-preventing oil. It is not a lubricant. Wipe it off with a clean rag and put on fresh oil and grease, as the <a href="#maintenance">maintenance lesson</a> describes.</li>
<li><b>Sight along each extrusion.</b> A slight bow over 1.4 m is normal and the rails pull it straight. A twist or a dent is not.</li>
</ul>
<h2>Which bolt goes where</h2>
<p>A bolt name such as M5 × 10 means 5 mm thread diameter and 10 mm length under the head. Almost everything on this machine uses socket-head or button-head bolts turned with a hex key.</p>
<div class="tbl"><table><thead><tr><th>Bolt</th><th>Where it is used</th><th>Screws into</th></tr></thead><tbody>
<tr><td>M5 × 8, round head</td><td>Corner brackets and flat triangular plates on the extrusions. The kit has 150 of them</td><td>A T-nut in the slot</td></tr>
<tr><td>M4, 14 to 20 mm long</td><td>Every hole of every HGR15 rail, one about every 60 mm</td><td>A T-nut in the slot</td></tr>
<tr><td>M4, 14 to 30 mm long</td><td>The four holes in the top of each HGH15 rail block</td><td>The block itself, which is threaded</td></tr>
<tr><td>M5</td><td>The six holes in the flange of each ball nut</td><td>The printed nut housing</td></tr>
<tr><td>M5</td><td>The four corners of each NEMA 23 motor</td><td>The motor mount</td></tr>
<tr><td>M5, up to 60 mm, and M6 × 60</td><td>Through thick printed parts: bearing blocks, gantry brackets and the router clamp</td><td>T-nuts, or a lock nut on the far side</td></tr>
<tr><td>M3 × 20</td><td>Limit switches</td><td>Printed parts</td></tr>
</tbody></table></div><div class="note warn"><b>The designer's list is the authority</b><p>This table shows what to expect. Exact lengths and counts depend on the version of the printed parts, so follow the bill of materials that comes with the design files. A bolt that is 3 mm too long bottoms out in a T-slot and feels tight while clamping nothing.</p></div>
<h2>How a T-slot joint holds</h2>
<p>Every structural joint on the frame works the same way. A T-nut sits in the slot of the bar. A bolt passes through a bracket or plate into that nut. Tightening the bolt squeezes the lips of the slot between the nut and the bracket. Only friction holds the joint, so a nut that is not gripping the lips holds nothing at all.</p>
<div data-w="tnut3d"></div>
<p>Try the second setting, "Nut fails to turn". This is the most common hidden fault on an extrusion frame: the bolt feels tight, and the joint is loose.</p>
<div class="tbl"><table><thead><tr><th>Type of T-nut</th><th>How it goes in</th><th>Good to know</th></tr></thead><tbody>
<tr><td>Hammer-head (drop-in)</td><td>Drops into the slot from above and turns a quarter turn as the bolt tightens</td><td>Can be added anywhere at any time. Check that each one really turned. Some have a line marked on them that shows which way the head points.</td></tr>
<tr><td>Sliding (square or roll-in)</td><td>Slides in from the open end of the bar</td><td>Grips over a larger area and cannot fail to turn. But it must be loaded before the end of the bar is closed off, so count how many each slot needs before you join the bars.</td></tr>
<tr><td>Spring-ball</td><td>Pressed in from above, and held in place by a small sprung ball</td><td>Stays where you put it on upright bars. Handy for the gantry.</td></tr>
</tbody></table></div>
<h2>How tight</h2>
<ul>
<li><b>Snug, align, then tight.</b> Fit every bolt of a stage finger-tight plus a little. Align the parts. Then tighten fully, working across the joint from side to side.</li>
<li><b>Bolts into T-nuts and steel:</b> hold the short arm of the hex key in the bolt and turn the long arm firmly with your whole hand. That is about 4 to 5 newton metres for M5 and 2 to 3 for M4. Add a pipe to the key and you will strip the thread.</li>
<li><b>Bolts into printed plastic:</b> stop as soon as the head seats and the bolt firms up. Plastic strips with no warning. Where the design uses brass heat-set inserts, these are pressed into the plastic with a hot soldering iron and give a proper metal thread.</li>
<li><b>Thread locker</b> goes on bolts that see vibration and are metal into metal: coupler clamp screws, motor bolts, ball nut bolts, rail block bolts. One small drop is enough. Keep it away from printed parts, because it can make some plastics crack.</li>
<li><b>Mark what is done.</b> A paint-marker stripe across each tightened bolt head shows at a glance which ones you have finished, and later shows if one has turned.</li>
</ul>
<h2>Printing the plastic parts</h2>
<p>The gantry brackets, nut plates, motor mounts, bearing blocks and Z parts are printed. They are structural: they sit in the force loop you met in <a href="#frame">the frame lesson</a>. Print them to be stiff, not to be quick.</p>
<div class="tbl"><table><thead><tr><th>Material</th><th>Stiffness</th><th>Heat</th><th>Verdict for this machine</th></tr></thead><tbody>
<tr><td>PLA</td><td>Stiffest of the three</td><td>Softens near 55 to 60 °C and slowly creeps under a constant load</td><td>Fine for parts away from motors in a cool room. Risky near motors and in a hot shed.</td></tr>
<tr><td>PETG</td><td>A little more flexible</td><td>Good to about 75 °C</td><td>A safe all-round choice. Easy to print.</td></tr>
<tr><td>ABS or ASA</td><td>Similar to PETG</td><td>Good to about 95 °C</td><td>Best near motors. Needs an enclosed printer and ventilation.</td></tr>
</tbody></table></div><ul>
<li><b>Walls before infill.</b> Use 5 or 6 perimeters and 40 to 60% infill. The outer walls carry most of the load, so extra walls add more stiffness than extra infill.</li>
<li><b>Mind the layer direction.</b> A printed part is weakest when the load tries to peel its layers apart. Orient each part as the designer's print guide shows, so that bolts squeeze the layers together.</li>
<li><b>Holes come out small.</b> Run a drill bit of the right size through each bolt hole by hand. Do not force a bolt to cut its own way.</li>
<li><b>Check the flat faces.</b> A face that bolts to a rail block or an extrusion must sit flat. Rub it lightly on sandpaper laid on glass to take off blobs and the first-layer lip.</li>
<li><b>Print spares</b> of the small parts while the printer is set up. A cracked mount in the middle of a job is then a ten-minute fix.</li>
</ul>
<div class="take"><h3>Remember</h3><ul>
<li>Measuring tools matter more than fancy spanners. Buy a good square, caliper and hex keys.</li>
<li>Check the screws, rails and part count before building.</li>
<li>A T-slot joint holds by friction. A T-nut that did not turn holds nothing.</li>
<li>Snug, align, tighten. Firm into metal, gentle into plastic.</li>
<li>Printed parts are structural: many walls, the right material, the right orientation.</li>
</ul></div>`,
  quiz: [
    { q: 'What actually holds a bracket to an extrusion?', a: ['Glue in the slot', 'Friction, from the bolt squeezing the slot lips between the T-nut and the bracket', 'The weight of the gantry'], c: 1, why: 'The T-nut and bracket clamp the lips of the slot. If the nut is not gripping the lips, the joint is loose however tight the bolt feels.' },
    { q: 'A bolt into a T-nut feels tight but the bracket still wiggles. The most likely cause is:', a: ['The bolt is too short', 'The hammer-head nut did not turn, or the bolt is too long and has bottomed out in the slot', 'The extrusion is too hard'], c: 1, why: 'Both faults give a tight-feeling bolt that clamps nothing. Take it out and look.' },
    { q: 'Which printed-part setting adds the most stiffness?', a: ['More perimeters (walls)', 'A brighter colour', 'Faster printing'], c: 0, why: 'The outer walls carry most of the load, so 5 or 6 perimeters matter more than extra infill.' }
  ] });

L({ id: 'assembly', title: 'Assembly and squaring', level: 'core', mins: 14,
  lede: 'A machine is only as accurate as its assembly. The order you tighten things in matters more than how tight they are.',
  html: `
<p>The designer's <a href="#welcome">build guide, video and CAD model</a> show the exact order and place of the printed parts. This lesson explains the reasoning behind a good order, so you know what each step is protecting.</p>
<div class="note"><b>Before this lesson</b><p>The lesson on <a href="#toolkit">tools, bolts and printed parts</a> covers the tools, how a T-nut grips and how tight is tight. This lesson assumes you have read it.</p></div>
<div data-w="m3d-build"></div>
<h2>Three principles</h2>
<h3>1. Build from the reference outward</h3>
<p>Each stage becomes the reference for the next. A square base makes parallel Y rails possible. Parallel Y rails make a square gantry possible. Fix an error at the stage where it starts, because it cannot be fixed later.</p>
<h3>2. Snug first, tight last</h3>
<p>Assemble each stage with bolts just tight enough to hold. Align. Then tighten fully, in a pattern, checking that nothing moved. Tightening as you go locks in whatever misalignment was there at that moment.</p>
<h3>3. Let the machine align itself</h3>
<p>You cannot measure two rails parallel to 0.05 mm over 1.4 m with a tape. But a carriage riding on both will show you instantly, by binding. So fix one rail, leave the other loose, and let the carriage pull it into line.</p>
<h2>Squaring the base</h2>
<ol>
<li>Assemble the two Y beams and four cross members on the flattest surface you have. A twisted base gives a twisted machine: if the floor is uneven, shim under the frame until all four corners sit without rocking.</li>
<li>Measure the two diagonals of the rectangle, corner to corner, hooking the tape on the same feature each time.</li>
<li>If they differ, tap the long diagonal's corners inward. Repeat until they match within 1 mm.</li>
<li>Tighten every bracket. Measure again.</li>
</ol>
<h2>Aligning the rails</h2>
<ol>
<li><b>Master rail.</b> Bolt one Y rail down fully, pressed against a straight reference: a machined edge of the slot, or a straightedge clamped alongside. Work from the middle outward.</li>
<li><b>Slave rail.</b> Fit the second rail with its bolts loose.</li>
<li><b>Fit the gantry</b> across both.</li>
<li><b>Slide and tighten.</b> Move the gantry to one end and tighten the slave rail bolts nearest to it. Move it a little, tighten the next bolts, and so on to the other end. The gantry holds the rail at the right spacing at each point.</li>
<li><b>Test.</b> The gantry should glide end to end with one finger and feel the same everywhere. Any tight spot means the rails converge there.</li>
</ol>
<p>The same method does the two X rails on the gantry and the two Z rails.</p>
<h2>Aligning the ball screws</h2>
<p>A screw that is not parallel to its rails bends on every turn. It feels tight at one end of travel, wears the nut, and steals motor torque.</p>
<ol>
<li>Leave the ball nut bolts and the bearing housing bolts slightly loose.</li>
<li>Move the axis right up to the fixed bearing end. The nut and bearing are now close together, so the screw centres itself. Tighten the fixed housing and the nut bolts.</li>
<li>Move the axis to the far end. Tighten the floating housing there.</li>
<li>Turn the screw by hand over the whole travel with the motor uncoupled. It should feel the same everywhere.</li>
</ol>
<div class="note warn"><b>Never unscrew a ball nut from its screw</b><p>The balls will fall out, just as with a rail block. If the nut has to come off, slide it onto a tube or dowel of the same diameter held against the screw end.</p></div>
<h2>Squaring the gantry to the Y axis</h2>
<p>With the drivers off, push the gantry against two stops set at identical positions on the Y beams, then measure diagonals of a large rectangle marked by the machine, as described in <a href="#squaring">the squaring lesson</a>. Adjust until they match.</p>
<h2>Tramming the spindle</h2>
<p>Tram means the spindle axis is exactly at right angles to the table, both left-right and front-back. If it leans, a flat-bottomed bit cuts a slightly dished pocket floor and a surfacing bit leaves ridges.</p>
<div data-w="tram3d"></div>
<p>Set a lean with the first two sliders, then swing the arm and watch the gap open and close. The readout tells you which way the spindle leans and where to shim. Then press "Make it true" to see what you are aiming for.</p>
<p>A simple tram tool is a 200 mm rod bent into a Z shape. Shim the spindle mount with strips of aluminium foil or drinks can until the tip just kisses the table at front, back, left and right.</p>
<h2>Final pass</h2>
<p>Go over every fastener on the machine one more time. Then again after the first few hours of cutting. Printed parts and T-nuts settle, and a bolt that was tight on day one is often loose on day three.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Square the base by matching diagonals before anything else goes on.</li>
<li>One master rail, one slave rail, let the carriage set the spacing.</li>
<li>Tighten ball screw mounts with the nut next to them.</li>
<li>Tram the spindle, then re-tighten everything after a few hours of use.</li>
</ul></div>`,
  quiz: [
    { q: 'How do you get two long rails parallel without precision instruments?', a: ['Measure the gap with a tape at each end', 'Fix one rail, then tighten the other step by step while the carriage sits at each point', 'Tighten both fully and force the carriage on'], c: 1, why: 'The carriage holds the correct spacing wherever it sits, so tightening beside it copies the master rail\'s line.' },
    { q: 'When should the bolts of a ball screw bearing housing be tightened?', a: ['With the nut at the far end of travel', 'With the ball nut right next to that housing', 'Before the screw is fitted'], c: 1, why: 'With the nut close, the screw is held on centre by the nut itself, so the housing settles in the right place.' },
    { q: 'What does tramming correct?', a: ['Backlash in the Z screw', 'A spindle that is not at a right angle to the table', 'An unsquare gantry'], c: 1, why: 'Tram is the squareness of the spindle axis to the table surface.' }
  ] });

L({ id: 'setup', title: 'First power-up and calibration', level: 'core', mins: 12,
  lede: 'The moment of truth, done in an order that finds mistakes while they are still harmless.',
  html: `
<h2>Before any power</h2>
<ul>
<li>Look over every terminal. No stray wire strands, no bare copper showing.</li>
<li>Check with a multimeter that there is no connection between the supply's V+ and GND, and none between either and the frame.</li>
<li>Set the driver switches for current and microstepping.</li>
<li>Remove the bit from the spindle. Move every axis to the middle of its travel by turning the screws by hand, so there is room to go either way.</li>
</ul>
<h2>Power-up in stages</h2>
<div data-w="checklist" data-set="power" data-title="First power-up checklist"></div>
<h2>The settings that describe your machine</h2>
<p>The controller needs to be told what it is driving. In GRBL-family firmware these are numbered settings that start with a dollar sign. FluidNC keeps the same information in a text file, and LinuxCNC and Mach have their own configuration screens, but the quantities are the same everywhere.</p>
<div data-w="grblcalc"></div>
<div class="note why"><b>Where steps per mm comes from</b><p>It is not a magic number. It is three facts multiplied: 200 steps per motor turn, times your microstep setting, divided by the 5 mm the screw moves per turn. At 1/8 microstepping: 200 × 8 ÷ 5 = 320. If you ever change the driver switches, this setting must change with them.</p></div>
<h2>If an axis moves or homes the wrong way</h2>
<p>Two different settings are involved, and beginners often change the wrong one.</p>
<div class="tbl"><table><thead><tr><th>What you see</th><th>Setting to change (GRBL family)</th></tr></thead><tbody>
<tr><td>Pressing X+ moves the carriage to the left</td><td>Direction invert, <code>$3</code>. It flips which way the motor turns for that axis.</td></tr>
<tr><td>Jogging is right, but homing sets off away from the switch</td><td>Homing direction invert, <code>$23</code>. It flips which end the axis looks for its switch.</td></tr>
<tr><td>One Y motor turns the opposite way to the other</td><td>Direction invert for that one motor. On grblHAL the second Y motor has its own bit in the "ganged direction invert" setting. Fix this before the gantry moves more than a few millimetres, because the two screws are fighting.</td></tr>
</tbody></table></div><p>FluidNC keeps the same choices in its configuration file under each axis and motor. Whatever the controller, never swap motor wires to fix direction.</p>
<div class="note"><b>Back up the settings</b><p>When the machine moves correctly, type <code>$$</code> in the sender, copy the whole list into a text file and keep it with a photo of the driver switches. Do it again after calibration.</p></div>
<h2>Tuning speed and acceleration</h2>
<ol>
<li>Start low: 2000 mm/min and 150 mm/s².</li>
<li>Jog an axis back and forth over its full travel. Raise the top speed in steps of 500 until the motor stalls: a sudden buzz and the axis stops.</li>
<li>Set the limit at about two thirds of the stall speed.</li>
<li>Do the same for acceleration, using short rapid back-and-forth moves.</li>
<li>Repeat for each axis. Y, with two motors and the whole gantry, will be the slowest. Z should be set conservatively because it lifts weight.</li>
</ol>
<h2>Calibration</h2>
<p>With ball screws, the calculated steps per mm will already be very close. Check it over the longest distance you can measure well, because a longer distance makes the measurement more sensitive.</p>
<ol>
<li>Fit a V-bit. Lower it to just mark the spoilboard or a strip of tape.</li>
<li>Make a mark, jog exactly 1000 mm along the axis, make another mark.</li>
<li>Measure between the marks with the best steel rule or tape you have.</li>
<li>Enter the numbers below.</li>
</ol>
<div data-w="calib"></div>
<p>Then cut a test square, for example 100 × 100 mm in MDF, and measure it with calipers. If it is too small or too big by the same amount on both axes, the bit diameter entered in CAM is wrong, not the steps.</p>
<h2>Checking squareness and backlash</h2>
<ul>
<li><b>Squareness:</b> mark a 1000 × 1000 mm square and compare its diagonals.</li>
<li><b>Backlash:</b> the dial indicator test from <a href="#precision">the precision lesson</a>, on each axis.</li>
<li><b>Circle test:</b> cut a 100 mm circle and measure it across at several angles. A true circle confirms both axes agree and backlash is small.</li>
</ul>
<div class="take"><h3>Remember</h3><ul>
<li>Power up in stages and test one thing at a time.</li>
<li>Steps per mm = 200 × microsteps ÷ 5.</li>
<li>Find the stall point for speed and acceleration, then back off by a third.</li>
<li>Calibrate over a long distance. Check square with diagonals and round with a circle.</li>
</ul></div>`,
  quiz: [
    { q: 'Drivers are set to 1/16 microstepping on a 5 mm screw. Steps per mm should be:', a: ['320', '640', '3200'], c: 1, why: '200 × 16 ÷ 5 = 640.' },
    { q: 'An axis stalls at 4500 mm/min during testing. A sensible maximum rate setting is:', a: ['4500', '4400', 'about 3000'], c: 2, why: 'Leave roughly a third in reserve so that cutting loads and a warm motor do not cause lost steps.' },
    { q: 'A 100 mm test square measures 99.6 mm on both X and Y. The most likely cause is:', a: ['Steps per mm wrong on both axes by the same amount', 'The real bit is larger than the diameter entered in CAM', 'The gantry is racked'], c: 1, why: 'A fixed error of the same size on both axes points to the tool diameter or toolpath side. A steps error would scale with distance.' }
  ] });

L({ id: 'first-job', title: 'Your first job, start to finish', level: 'core', mins: 9,
  lede: 'One simple project that uses every step: a 150 mm coaster with a pocket, cut from 12 mm plywood or MDF.',
  html: `
<h2>1. Design</h2>
<p>In your CAD or CAM program draw a 150 mm circle. Inside it, draw a 110 mm circle. Put the origin at the front-left of a 200 × 200 mm stock rectangle and set the stock thickness to what your calipers say, not what the shop said.</p>
<h2>2. Toolpaths</h2>
<div class="tbl"><table>
<thead><tr><th>Order</th><th>Toolpath</th><th>Settings for a 6 mm 2-flute upcut bit</th></tr></thead>
<tbody>
<tr><td class="num">1</td><td>Pocket the inner circle, 4 mm deep</td><td>12,000 rpm, feed 2000 mm/min, 2 mm per pass, 40% stepover</td></tr>
<tr><td class="num">2</td><td>Profile the outer circle, outside the line, through the stock</td><td>Feed 2000 mm/min, 3 mm per pass, final depth = thickness + 0.3 mm, four tabs 6 mm wide and 2 mm thick</td></tr>
</tbody></table></div>
<p>Always cut inside features first and the outline last. Once the outline is cut the part is held only by tabs.</p>
<p>Look at the simulation. Does the pocket stay inside the outline? Are the tabs there? Save the G-code with the post-processor for your controller.</p>
<h2>3. At the machine</h2>
<div data-w="checklist" data-set="first" data-title="Before you press start"></div>
<h2>4. The air cut</h2>
<p>For a first run of any new file: set Z zero 20 mm above the real surface and run the program in the air with the spindle off. Watch the path. Does it stay over the stock? Does it clear the clamps? Then set the true Z zero and run for real.</p>
<h2>5. While it cuts</h2>
<ul>
<li>Stay with the machine. Listen. The sound should be steady.</li>
<li>Know where <b>feed hold</b> is in your sender: it pauses motion cleanly and can be resumed. The E-stop is for emergencies and loses your position.</li>
<li>Most senders have a feed override. Nudge it between 80% and 120% and hear how the cut changes. This is the fastest way to learn feeds.</li>
</ul>
<h2>6. Afterwards</h2>
<ul>
<li>Wait for the spindle to stop completely before reaching in.</li>
<li>Vacuum the chips. Cut the tabs with a chisel or flush-cut saw and sand them off.</li>
<li>Measure the part. Is the outer diameter 150 mm? Is the pocket 4 mm deep? Write down what you find and what you would change.</li>
</ul>
<div class="note"><b>If something goes wrong</b><p>It will, and it is how everyone learns. Hit feed hold or E-stop, lift Z, and work out what happened before trying again. The <a href="#troubleshooting">fault finder</a> lists the usual causes.</p></div>
<div class="take"><h3>Remember</h3><ul>
<li>Inside features first, outline last, tabs on the outline.</li>
<li>Air cut every new file.</li>
<li>Feed hold pauses. E-stop is for emergencies.</li>
<li>Measure the result and write down what you learned.</li>
</ul></div>`,
  quiz: [
    { q: 'In what order should the coaster be cut?', a: ['Outline first, then the pocket', 'Pocket first, then the outline', 'It does not matter'], c: 1, why: 'After the outline is cut the part is only held by tabs. Do the inside work while the stock is still solid.' },
    { q: 'What is an air cut?', a: ['Running the program above the stock to check the path before cutting', 'Blowing chips away with compressed air', 'Cutting foam'], c: 0, why: 'A dry run with Z raised shows any gross error in the file or the zero while it can do no harm.' }
  ] });

L({ id: 'daily-use', title: 'Running the machine day to day', level: 'core', mins: 12,
  lede: 'The routine around the cutting: starting up, reading the sender screen, changing a bit, and getting a job back after something interrupts it.',
  html: `
<p>Your <a href="#first-job">first job</a> walked through one project. This lesson is about every job after that. Good habits here are what make the machine boring in the best sense: it does the same thing every time.</p>
<h2>Starting up</h2>
<div data-w="checklist" data-set="start" data-title="Start of the session"></div>
<div class="note why"><b>Why power goes on in that order</b><p>If the controller and the motor supply have separate switches, switch the controller on first and off last. Its outputs are then in a known state whenever the drivers have power, so no axis twitches. The sender connects after both.</p></div>
<h2>Reading the sender screen</h2>
<p>Every sender shows the same few things, whatever its layout. Find these on yours before you cut anything.</p>
<div class="tbl"><table><thead><tr><th>On screen</th><th>What it tells you</th></tr></thead><tbody>
<tr><td><b>State: Idle</b></td><td>Ready and waiting.</td></tr>
<tr><td><b>Run</b></td><td>A program or a move is running.</td></tr>
<tr><td><b>Hold</b></td><td>Paused by feed hold. The position is still good. Resume carries on.</td></tr>
<tr><td><b>Jog</b></td><td>Moving because you pressed a jog button.</td></tr>
<tr><td><b>Home</b></td><td>A homing cycle is running.</td></tr>
<tr><td><b>Alarm</b></td><td>The controller has locked itself: a limit was hit, homing failed, or it has just been switched on and wants to be homed. Nothing moves until you home or unlock.</td></tr>
<tr><td><b>Check</b></td><td>A test mode that reads a whole file for errors without moving.</td></tr>
<tr><td><b>Machine position</b> (MPos)</td><td>Where the axes are, measured from the home switches. It never changes meaning.</td></tr>
<tr><td><b>Work position</b> (WPos)</td><td>Where the bit is, measured from the work zero you set. This is what your G-code uses.</td></tr>
<tr><td><b>Feed and speed overrides</b></td><td>Percent controls that speed up or slow down the programmed feed and spindle speed while the job runs.</td></tr>
</tbody></table></div>
<h2>Commands worth knowing</h2>
<p>These work on GRBL, grblHAL and FluidNC. Your sender has a button for most of them, and you can also type them into its console line.</p>
<div class="tbl"><table><thead><tr><th>Type this</th><th>What happens</th></tr></thead><tbody>
<tr><td><code>$H</code></td><td>Run the homing cycle.</td></tr>
<tr><td><code>$X</code></td><td>Unlock after an alarm without homing. Use it only when you know why the alarm happened, and remember the position may be wrong.</td></tr>
<tr><td><code>$$</code></td><td>List every setting. Copy the list into a text file as a backup.</td></tr>
<tr><td><code>?</code></td><td>Report the state and the position right now.</td></tr>
<tr><td><code>!</code></td><td>Feed hold: slow to a stop, keeping position.</td></tr>
<tr><td><code>~</code></td><td>Resume after a feed hold.</td></tr>
<tr><td>Ctrl-X</td><td>Soft reset. Stops everything at once. If the machine was moving, treat the position as lost and home again.</td></tr>
<tr><td><code>G10 L20 P1 X0 Y0</code></td><td>Make the present spot X0 Y0 of the first work zero (G54). This is what the "zero X" and "zero Y" buttons send.</td></tr>
<tr><td><code>G53 G0 Z-5</code></td><td>Lift Z to 5 mm below the top of its travel, in machine coordinates. A safe first move before going anywhere. It needs a homed machine.</td></tr>
<tr><td><code>G0 X0 Y0</code></td><td>Go to work zero in X and Y. Lift Z first.</td></tr>
</tbody></table></div>
<h2>Changing a bit</h2>
<ol class="steps">
<li><b>Stop the spindle and wait until it is still.</b> With a trim router, pull its plug. With a VFD spindle, stop it and keep your hand off the start button.</li>
<li><b>Lift Z</b> so there is room for your hands and the spanners.</li>
<li><b>Hold the bit</b> with a cloth or your fingers so it does not drop onto the table when the collet lets go. Loosen the collet nut with the two spanners, or with the spanner and the spindle lock button.</li>
<li><b>Clean</b> the collet, the nut and the taper inside the spindle nose. Blow or brush the dust out.</li>
<li><b>With an ER collet, click the collet into the nut first.</b> Push it in at a slight angle until it snaps past the ring inside the nut. Only then screw the nut onto the spindle. A collet that is dropped into the spindle loose, with the nut screwed on after it, grips off-centre and can jam.</li>
<li><b>Insert the new bit</b> so the collet grips shank along at least three quarters of its length, with none of the flutes inside the collet and the shank not touching the bottom.</li>
<li><b>Tighten firmly.</b> Two spanners squeezed together in one hand is the right amount. Do not use a hammer or a pipe.</li>
<li><b>Set Z zero again.</b> The new bit sticks out a different amount. X and Y zero are still good.</li>
</ol>
<h2>When a job is interrupted</h2>
<p>Sooner or later a bit breaks, the power fails or something looks wrong halfway through. What you can save depends on one question: does the controller still know where the machine is?</p>
<div class="tbl"><table><thead><tr><th>What happened</th><th>Is the position still good?</th><th>What to do</th></tr></thead><tbody>
<tr><td>You pressed feed hold</td><td>Yes</td><td>Look, fix, press resume. If you stopped the spindle, start it and let it reach speed before resuming.</td></tr>
<tr><td>A bit broke</td><td>Yes, if you used feed hold and not reset</td><td>Hold. Stop the spindle. Note the line number the sender shows. Lift Z, fit a new bit and set Z zero again. Restart the file from a little before that line. Most senders have "start from line".</td></tr>
<tr><td>E-stop or soft reset while moving</td><td>No</td><td>Home the machine. Your work zero is stored in the controller, so it is still right after homing. Restart the file from before the stopping point.</td></tr>
<tr><td>Power cut</td><td>No</td><td>When power returns: home, check the work zero by jogging to X0 Y0 above the stock, then restart from a line before the cut stopped. This recovery is the strongest reason to fit home switches.</td></tr>
<tr><td>Motors lost steps (a shift in the cut)</td><td>No, and the controller does not know it</td><td>Stop. Home. Find the cause before restarting: a clamp in the way, too much depth, too much speed. The fault finder lists them.</td></tr>
<tr><td>The sender lost its connection</td><td>Usually no</td><td>Reconnect and home. If it happens when the spindle starts, it is electrical noise: see the wiring lesson.</td></tr>
</tbody></table></div><div class="note warn"><b>Restarting from a line, safely</b><p>Pick a line that is a rapid move at safe height, just before the cut you want to redo. The sender must first replay the setup words from the top of the file (units, absolute mode, spindle on, feed rate). "Start from line" does this for you. If you instead cut the file in two by hand, copy the setup lines into the second half. Always do the restart with a hand on feed hold.</p></div>
<h2>Shutting down</h2>
<div data-w="checklist" data-set="stop" data-title="End of the session"></div>
<h2>Keep three records</h2>
<ul>
<li><b>A settings backup.</b> The text of <code>$$</code> saved in a file, and a photo of the driver switch positions. If the controller ever resets itself to defaults, you are back in five minutes.</li>
<li><b>A feeds notebook.</b> Material, bit, rpm, feed, depth, and how it went.</li>
<li><b>A machine log.</b> Date, hours run, what was tightened, greased or replaced, and any backlash and squareness measurements. The <a href="#maintenance">maintenance lesson</a> uses it.</li>
</ul>
<div class="take"><h3>Remember</h3><ul>
<li>Same start-up and shut-down routine every time.</li>
<li>Know your state line: Idle, Run, Hold, Alarm.</li>
<li>Feed hold keeps position. Reset and E-stop do not.</li>
<li>After any loss of position: home first, then restart from a safe line.</li>
<li>New bit means new Z zero. X and Y stay.</li>
<li>Back up your settings.</li>
</ul></div>`,
  quiz: [
    { q: 'A bit snaps in the middle of a job. Which action keeps the most of your work?', a: ['Press E-stop', 'Press feed hold, stop the spindle, note the line number', 'Switch off at the wall'], c: 1, why: 'Feed hold keeps the position, so only Z needs re-zeroing after the new bit goes in.' },
    { q: 'After a power cut, why can you often carry on with the same job?', a: ['The motors remember where they were', 'Homing gives back the machine position, and the stored work zero is measured from it', 'The sender guesses'], c: 1, why: 'Machine zero comes from the switches and the work zero is stored as an offset from it, so homing restores both.' },
    { q: 'You have just changed the bit. What must be set again?', a: ['X, Y and Z zero', 'Z zero only', 'Nothing'], c: 1, why: 'A different bit sticks out a different amount. X and Y have not moved.' }
  ] });

L({ id: 'safety', title: 'Safety', level: 'basic', mins: 8,
  lede: 'A CNC router is a 20,000 rpm cutter on a robot that does exactly what the file says, including when the file is wrong. A few habits make it a safe tool.',
  html: `
<h2>What can hurt you</h2>
<div class="cards">
<div class="card"><h3>The bit</h3><p>Carbide is brittle. A bit that breaks sends a fragment out at high speed. A part that comes loose can be thrown the same way.</p></div>
<div class="card"><h3>The moving machine</h3><p>The gantry pushes with tens of kilograms of force and does not know your hand is there. Pinch points exist at every end of travel.</p></div>
<div class="card"><h3>Dust</h3><p>Fine wood and MDF dust damages lungs over years, and MDF dust contains resin. It is also a fire and explosion hazard in quantity.</p></div>
<div class="card"><h3>Noise</h3><p>A trim router in a cut exceeds 95 dB. Hearing loss is gradual, painless and permanent.</p></div>
<div class="card"><h3>Fire</h3><p>A dull bit rubbing in one spot can light wood dust. A stalled gantry with the spindle running is the classic cause.</p></div>
<div class="card"><h3>Electricity</h3><p>230 V at the power supply and VFD. A VFD's capacitors stay charged for minutes after unplugging.</p></div>
</div>
<h2>Rules worth making automatic</h2>
<ol>
<li><b>Safety glasses on before the spindle starts.</b> Every time, including "just a quick test".</li>
<li><b>Ear protection</b> whenever the spindle runs.</li>
<li><b>Dust mask</b> (FFP2 / N95 or better) when cutting MDF or sanding, and a dust shoe with extraction on the machine.</li>
<li><b>No gloves, no loose sleeves, no dangling cords or jewellery, long hair tied back.</b> Anything a spinning bit can grab, it will wind in with your hand attached.</li>
<li><b>Hands out of the work area while anything is moving.</b> Never hold work by hand. Never brush chips away near a running bit.</li>
<li><b>Never leave a running machine alone.</b> Not for a phone call. Most workshop fires start with "I was only gone for a minute".</li>
<li><b>Spindle fully stopped</b> and, for a router, unplugged before changing a bit.</li>
<li><b>Know where the E-stop is</b> without looking, and test it weekly.</li>
<li><b>Keep a fire extinguisher</b> (ABC powder or CO₂) by the door, not behind the machine.</li>
<li><b>Keep children and visitors behind a line</b> while it runs.</li>
</ol>
<h2>Dust extraction</h2>
<p>Dust is the hazard that does its harm slowly, so it is the one people ignore. It is also bad for the machine: it dries out grease, holds moisture on the rails and hides your cut line.</p>
<ul>
<li><b>Catch it at the bit.</b> A dust shoe is a brush skirt around the bit with a hose port. It can be printed. It removes most of the dust before it reaches the air.</li>
<li><b>A shop vacuum is the usual start.</b> It has strong suction through a 32 to 38 mm hose. Add a cyclone separator on a bucket in front of it, so chips drop into the bucket and the filter does not clog in ten minutes.</li>
<li><b>Fine dust passes through cheap filters</b> and is blown back into the room. Use a fine or HEPA-class filter, or put the vacuum outside the window.</li>
<li><b>Hang the hose from above</b> so it follows the gantry without dragging on it or catching on clamps.</li>
<li><b>Earth the hose if you feel static shocks.</b> A bare wire run along a plastic hose and tied to the machine earth is enough.</li>
<li><b>Still wear the mask</b> when cutting MDF. No extraction catches everything.</li>
</ul>
<h2>Electrical safety at home</h2>
<ul>
<li>Feed the machine through an RCCB rated 30 mA. It trips on leakage to earth and is what saves you if a live wire touches the frame.</li>
<li>Proper earth on a three-pin plug. Check that the socket's earth really is connected: in older houses it sometimes is not.</li>
<li>Wait five minutes after unplugging before opening a VFD or power supply.</li>
<li>Keep liquids, including spindle coolant, away from the electronics box.</li>
</ul>
<h2>Materials to avoid</h2>
<ul>
<li><b>PVC sheet in a hot cut</b> releases hydrochloric acid fumes that corrode your rails and your lungs. PVC foam board cut cool with a sharp single flute is common in sign work, but ventilate well.</li>
<li><b>Carbon fibre and fibreglass</b> make dust that is seriously harmful and conductive. Not without proper extraction and wet cutting.</li>
<li><b>Unknown painted or treated timber.</b> Old paint may contain lead. Treated wood can contain arsenic or chromium compounds.</li>
</ul>
<div class="take"><h3>Remember</h3><ul>
<li>Eyes, ears, lungs: protect all three.</li>
<li>Nothing loose near the spindle. Hands out while it moves.</li>
<li>Never leave it running unattended.</li>
<li>RCCB, earth, and an extinguisher within reach.</li>
</ul></div>`,
  quiz: [
    { q: 'Why should you not wear gloves at a CNC router?', a: ['They make your hands sweat', 'A spinning bit can catch the glove and pull your hand in', 'They damage the bit'], c: 1, why: 'Rotating tools grab fabric. Bare skin gets a cut. A caught glove takes the hand with it.' },
    { q: 'The machine is 40 minutes into a 2-hour carve and you want tea. You should:', a: ['Go, it has been fine so far', 'Pause the job, stop the spindle, and resume when you are back', 'Speed up the feed so it finishes sooner'], c: 1, why: 'Fires and crashes happen when nobody is watching. Feed hold costs nothing.' },
    { q: 'What does an RCCB protect against?', a: ['Voltage dips', 'Electric shock from current leaking to earth, for example through you', 'Overheating motors'], c: 1, why: 'It compares live and neutral current and trips within milliseconds if some is escaping to earth.' }
  ] });

L({ id: 'troubleshooting', title: 'Fault finding', level: 'core', mins: 10,
  lede: 'Most faults on a DIY router come from a short list of causes. Check the cheap, likely things first.',
  html: `
<div data-w="trouble"></div>
<h2>A method that works</h2>
<ol>
<li><b>Can you repeat it?</b> Run the same file again in the air. If the fault appears in the same place every time, suspect the file or a mechanical tight spot. If it moves around, suspect electrical noise or something loose.</li>
<li><b>Which axis?</b> Look at which way the part is wrong. A shift along Y only is a Y problem.</li>
<li><b>Mechanical before electrical before software.</b> In practice the order of likelihood is: loose fastener, wrong feed or depth, wiring, settings, and only then a faulty component.</li>
<li><b>Change one thing at a time</b> and test.</li>
</ol>
<h2>Alarm numbers</h2>
<p>When a GRBL-family controller locks itself it gives a number. Senders usually show the text too. These are the ones you will meet. Numbers 1 to 9 are the same on GRBL, grblHAL and FluidNC. Numbers from 10 up are grblHAL's.</p>
<div class="tbl"><table><thead><tr><th>Alarm</th><th>Meaning</th><th>What to do</th></tr></thead><tbody>
<tr><td class="num">1</td><td>A limit switch was hit while moving (hard limit)</td><td>Position is lost. Find out why it reached the switch, then home. If nothing was near a switch, suspect electrical noise on the switch wires.</td></tr>
<tr><td class="num">2</td><td>A move would go past the end of travel (soft limit)</td><td>Position is still good. Unlock with <code>$X</code>. The work zero or the part is too close to the edge of the table.</td></tr>
<tr><td class="num">3</td><td>Reset while moving</td><td>Position is lost. Home again.</td></tr>
<tr><td class="num">4, 5</td><td>Probe fault: already touching before the start, or never touched</td><td>Check the clip and plate wiring. Start closer to the plate.</td></tr>
<tr><td class="num">6, 7</td><td>Homing was interrupted</td><td>Home again.</td></tr>
<tr><td class="num">8</td><td>Homing could not back off the switch</td><td>A switch is stuck or wired the wrong way round, or the pull-off distance is too small.</td></tr>
<tr><td class="num">9</td><td>Homing never found a switch</td><td>A switch is not wired, the axis is homing in the wrong direction, or the maximum travel setting is too short.</td></tr>
<tr><td class="num">10</td><td>E-stop is pressed</td><td>Release it and reset.</td></tr>
<tr><td class="num">11</td><td>Homing is required before anything else</td><td>Run <code>$H</code>.</td></tr>
<tr><td class="num">12</td><td>A limit switch is already pressed at start-up</td><td>Jog or push the axis off the switch. If none is pressed, a switch wire has come off: that is normally-closed wiring doing its job.</td></tr>
<tr><td class="num">14</td><td>The spindle did not report reaching speed in time</td><td>Check the VFD and its signal wire.</td></tr>
<tr><td class="num">15</td><td>Auto-squaring: the second Y switch was not found</td><td>One Y switch is not working, or the gantry is badly out of square. Check both switches by hand.</td></tr>
</tbody></table></div>
<h2>Error numbers</h2>
<p>An error is milder than an alarm: the controller refused one line and stays ready. In the middle of a job the sender normally pauses.</p>
<div class="tbl"><table><thead><tr><th>Error</th><th>Meaning</th><th>Usual cause</th></tr></thead><tbody>
<tr><td class="num">1, 2</td><td>The line is not valid G-code</td><td>A damaged file, or noise on the USB cable. If it happens at random places, it is noise.</td></tr>
<tr><td class="num">9</td><td>Commands are locked out</td><td>The controller is in alarm. Home or unlock first.</td></tr>
<tr><td class="num">10</td><td>Soft limits need homing to be switched on</td><td>Enable homing before soft limits.</td></tr>
<tr><td class="num">15</td><td>A jog would leave the machine travel</td><td>Nothing is wrong. You reached the edge.</td></tr>
<tr><td class="num">20</td><td>Unsupported command</td><td>The wrong post-processor was used in CAM.</td></tr>
<tr><td class="num">22</td><td>No feed rate has been set</td><td>The file has a G1 before any F word. Wrong post-processor, or a hand edit.</td></tr>
<tr><td class="num">33</td><td>An arc does not add up</td><td>The arc's end point and centre do not agree. Usually a post-processor rounding problem: export arcs as short lines, or use the right post.</td></tr>
</tbody></table></div><p class="cap">Your controller's own documentation has the full lists. These are the ones that come up in practice.</p>
<p>Most faults never happen on a machine that is kept clean and tight. The routine for that is in the next lesson, <a href="#maintenance">maintenance and care</a>.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Loose fasteners cause more faults than everything else combined.</li>
<li>Repeatable fault: file or mechanics. Random fault: noise or looseness.</li>
<li>An alarm locks the machine and often means the position is lost. An error only rejects one line.</li>
</ul></div>`,
  quiz: [
    { q: 'A job loses position at a different place each time you run it. First suspect:', a: ['The G-code file', 'Electrical noise or something loose', 'The bit diameter setting'], c: 1, why: 'A file error or a tight spot repeats at the same place. Random faults point to noise or looseness.' },
    { q: 'The sender shows Alarm 2 the moment you start a job. What does it mean?', a: ['A limit switch is broken', 'A move in the file would go past the end of travel, so the controller refused it', 'The spindle is too slow'], c: 1, why: 'Alarm 2 is the soft limit. The part, as placed, does not fit inside the travel. Move the work zero or the stock.' },
    { q: 'A fault appears only when the spindle is running. First suspect:', a: ['The G-code file', 'Electrical noise from the spindle or its cable', 'The spoilboard'], c: 1, why: 'A spindle and its cable are the strongest source of electrical noise on the machine.' }
  ] });

L({ id: 'maintenance', title: 'Maintenance and care', level: 'core', mins: 11,
  lede: 'Dust, humidity and vibration work on the machine every day. Fifteen minutes a week keeps it cutting like new for years.',
  html: `
<p>Nothing on this machine wears out quickly if it is kept clean, oiled and tight. Almost every machine that "lost its accuracy" has a loose bolt, a dry rail or a swollen spoilboard. This lesson is the routine that prevents all three.</p>
<div data-w="maint"></div>
<h2>The schedule on one page</h2>
<div class="tbl"><table><thead><tr><th>When</th><th>What</th></tr></thead><tbody>
<tr><td>Every session</td><td>Vacuum chips off the rails, screws and table. Clean the collet and nut. Look at the bit's edges. Listen as the axes move.</td></tr>
<tr><td>Weekly, or every 20 hours of cutting</td><td>Wipe rails and screws with a lightly oiled rag. Check that the cable chains move freely. Test the E-stop and the limit switches.</td></tr>
<tr><td>Monthly</td><td>Grease the rail blocks and ball nuts. Check couplers, lock nuts, nut brackets and all bolts, printed parts first. Look for cracks. Measure backlash and log it.</td></tr>
<tr><td>Every season, and at the start and end of the monsoon</td><td>Re-surface the spoilboard. Re-check gantry squareness and spindle tram. Check the base frame. Clean the electronics box. Check router brushes or spindle coolant.</td></tr>
</tbody></table></div>
<h2>Lubrication</h2>
<p>Two things need lubricant: the twelve rail blocks and the four ball nuts. Both are full of rolling steel balls, and both have a grease nipple, a small one-way valve that a grease gun pushes onto.</p>
<div class="tbl"><table><thead><tr><th>What</th><th>Use</th><th>How much</th></tr></thead><tbody>
<tr><td>Rail blocks (grease nipple on the end cap)</td><td>Light lithium grease, NLGI grade 1 or 2</td><td>One or two small pumps. Stop when a little fresh grease shows at the wiper seals.</td></tr>
<tr><td>Ball nuts (nipple or oil hole on the flange)</td><td>The same grease</td><td>One or two small pumps, then run the axis end to end.</td></tr>
<tr><td>Rails and screws (the bare steel)</td><td>Light machine oil or slideway oil on a rag</td><td>A thin film. If you can see it drip, it is too much.</td></tr>
<tr><td>Screw end bearings</td><td>Nothing. They are sealed for life</td><td>Replace them if they become rough or noisy.</td></tr>
</tbody></table></div><ol class="steps">
<li>Wipe the nipple clean so the gun does not push grit into the block.</li>
<li>Push the grease gun squarely onto the nipple and give one small pump.</li>
<li>Slide the block, or run the axis, over its whole travel to spread the grease.</li>
<li>Wipe away what comes out at the seals. Grease left on the outside collects dust and turns into grinding paste.</li>
</ol><div class="note"><b>If your blocks have no nipple fitted</b><p>Some kits ship the nipples in a separate bag, and on a few blocks the printed parts cover the hole. Fit the nipples before assembly where you can reach them. Where you cannot, use a grease gun with a needle tip at the gap between the wiper seal and the rail.</p></div><div class="note warn"><b>Not WD-40</b><p>WD-40 is a thin solvent. It washes grease out of the blocks and evaporates, leaving them dry. Use it to clean off rust or old sticky oil if you must, then put proper oil and grease back.</p></div>
<h2>Checks that catch faults early</h2>
<div class="tbl"><table><thead><tr><th>Check</th><th>How</th><th>Good result</th></tr></thead><tbody>
<tr><td>Coupler slip</td><td>Draw a pen line across the motor shaft and coupler, and another across the coupler and screw</td><td>The lines still meet after a week of work</td></tr>
<tr><td>Screw end play</td><td>With the drivers off, grip the screw near the fixed end and push and pull it along its length</td><td>No click, no movement you can feel</td></tr>
<tr><td>Axis smoothness</td><td>With the drivers off, turn each screw by hand over the full travel</td><td>The same light, even drag everywhere</td></tr>
<tr><td>Backlash</td><td>The dial indicator test in <a href="#precision">the precision lesson</a></td><td>A few hundredths of a millimetre, and not growing</td></tr>
<tr><td>Squareness</td><td>Mark a large square and compare its diagonals</td><td>Within about 1 mm over a 1 m square</td></tr>
<tr><td>Tram</td><td>Swing a bent rod in the collet, as in <a href="#assembly">the assembly lesson</a></td><td>The tip touches all the way round</td></tr>
<tr><td>Motor and driver temperature</td><td>A hand on each motor after an hour of cutting</td><td>Hot but touchable for a few seconds. Too hot to touch means the current is set too high</td></tr>
</tbody></table></div>
<h2>The cutting motor</h2>
<ul>
<li><b>Trim router:</b> its carbon brushes wear down. Check them about every 100 hours of running and replace the pair when they are near the wear mark, or about 5 mm long. Blow dust out of its air vents every session, because it breathes the dust it makes.</li>
<li><b>Air-cooled spindle:</b> keep the fan cover and fins clear of dust.</li>
<li><b>Water-cooled spindle:</b> check the coolant level and that it is really flowing before every session. Change the coolant every few months and whenever it turns cloudy.</li>
<li><b>Any spindle after a long rest:</b> run it for a few minutes at low speed and then at medium speed before cutting. This spreads the bearing grease.</li>
<li><b>Collets are wear parts.</b> Replace one when bits start to slip, when the finish gets worse with no other cause, or if it has ever been tightened with no bit in it.</li>
</ul>
<h2>The spoilboard and the electronics</h2>
<ul>
<li>Re-surface the spoilboard when cut depth starts to vary across the table, or when it is too scarred to hold thin work flat. Each skim takes about 0.5 mm. Replace the board when the screw heads are getting close to the surface.</li>
<li>Once a season, with the mains unplugged and after a five-minute wait, open the electronics box. Blow out the dust. Check every screw terminal with a screwdriver, because they loosen with heating and cooling. Check that the fans turn and their filters are clean.</li>
<li>Look along each cable chain for cables with worn or cracked insulation. Replace a damaged cable at once. A motor wire that breaks while its driver is powered can destroy the driver.</li>
</ul><div class="note"><b>Coastal Kerala and rust</b><p>Salt air and monsoon humidity rust bare steel quickly, and the rails and ball screws are bare bearing steel. If the machine will stand for more than a few days, wipe them with oil and put a cover over it. Wood dust left on a rail holds moisture against it, so cleaning is also rust prevention. A few bags of silica gel in the electronics box help too. Light surface rust comes off with oil and a nylon scouring pad. Never use sandpaper on a rail.</p></div>
<h2>Spares worth keeping</h2>
<div class="tbl"><table><thead><tr><th>Spare</th><th>Why</th></tr></thead><tbody>
<tr><td>Bits you use most, two of each</td><td>A broken bit on a Sunday evening should not end the job.</td></tr>
<tr><td>A collet for each shank size</td><td>Cheap, and it wears.</td></tr>
<tr><td>One limit switch, one coupler</td><td>Small parts that stop the whole machine when they fail.</td></tr>
<tr><td>One stepper driver</td><td>The most likely electronic part to fail, and all four are the same.</td></tr>
<tr><td>Fuses, T-nuts, M4 and M5 bolts</td><td>Dropped ones are never found again.</td></tr>
<tr><td>Printed spares of the small mounts</td><td>Print them while the printer is set up.</td></tr>
<tr><td>Router brushes, if you use a trim router</td><td>They always wear out in the middle of a job.</td></tr>
</tbody></table></div>
<h2>The log</h2>
<p>Keep one page per month: the date, hours run, what you greased, tightened or replaced, and your measured backlash and diagonals. A fault that grows slowly, such as backlash creeping from 0.03 to 0.08 mm, is invisible day to day and obvious in a log.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Clean every session, oil weekly, grease and tighten monthly, re-surface each season.</li>
<li>A little grease, often. Wipe off the extra.</li>
<li>Pen marks on couplers and bolt heads show movement at a glance.</li>
<li>Log backlash and squareness. Trends tell you more than single readings.</li>
<li>In humid weather, oil the bare steel even when the machine is not used.</li>
</ul></div>`,
  quiz: [
    { q: 'Which is the best routine lubricant for rail blocks and ball nuts?', a: ['WD-40', 'A small amount of light lithium grease', 'Cooking oil'], c: 1, why: 'WD-40 dissolves grease. Bearings need a proper grease or slideway oil in small quantities.' },
    { q: 'You draw a pen line across a coupler and its shaft. A week later the two halves of the line no longer meet. This means:', a: ['The pen was faulty', 'The coupler has slipped on the shaft and its clamp screw needs tightening', 'The motor is too strong'], c: 1, why: 'A broken line is direct proof of slip, which shows up in the work as lost position.' },
    { q: 'Why write backlash measurements in a log?', a: ['It is a legal requirement', 'A slow increase over months shows that something is wearing or loosening before it spoils a job', 'To calculate the feed rate'], c: 1, why: 'One reading says little. A rising trend tells you to go looking for the cause.' }
  ] });
