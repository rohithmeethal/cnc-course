PART('Cutting');

L({ id: 'bits', title: 'Bits and what each is for', level: 'core', mins: 11,
  lede: 'The bit is the only part of the machine that touches the work. Choosing the right one matters more than any setting.',
  html: `
<h2>Anatomy of a bit</h2>
<ul>
<li><b>Shank.</b> The plain cylinder gripped by the collet. Common sizes: 3.175 mm (1/8 inch), 6 mm, 6.35 mm (1/4 inch) and 8 mm.</li>
<li><b>Flutes.</b> The cutting edges and the spiral grooves that carry chips away. Fewer flutes leave more room for chips. More flutes give a finer finish at the same feed.</li>
<li><b>Cutting diameter</b> and <b>cutting length.</b> How wide and how deep it can cut.</li>
</ul>
<p>Router bits that cut on their sides are properly called <b>end mills</b>. Almost all are solid carbide: very hard, stays sharp a long time, and brittle. Drop one on a concrete floor and the tip chips.</p>
<div data-w="bits3d"></div>
<h2>Which way the spiral goes matters</h2>
<p>An upcut bit pulls chips and the workpiece upward. A downcut bit pushes both down. For sheet goods with a decorative face, such as laminated plywood, that decides whether the visible edge is crisp or frayed. A compression bit does both at once and is the usual choice for cutting laminated board in one pass.</p>
<h2>A starter set</h2>
<div class="tbl"><table>
<thead><tr><th>Bit</th><th>Use</th><th>Rough cost</th></tr></thead>
<tbody>
<tr><td>6 mm 2-flute upcut end mill</td><td>General cutting and pockets in wood and MDF</td><td>₹300 to ₹900</td></tr>
<tr><td>6 mm 2-flute downcut end mill</td><td>Clean top edges in plywood and laminate</td><td>₹400 to ₹1,000</td></tr>
<tr><td>3.175 mm 2-flute upcut</td><td>Fine detail, small inside corners</td><td>₹150 to ₹500</td></tr>
<tr><td>6 mm single O-flute</td><td>Acrylic, ACP, aluminium</td><td>₹400 to ₹1,200</td></tr>
<tr><td>90° and 60° V-bits</td><td>Lettering, chamfers, ACP folding</td><td>₹300 to ₹1,000</td></tr>
<tr><td>6 mm ball nose</td><td>3D carving</td><td>₹400 to ₹1,000</td></tr>
<tr><td>Surfacing bit, 22 to 38 mm</td><td>Flattening the spoilboard</td><td>₹600 to ₹2,500</td></tr>
</tbody></table></div>
<p class="cap">Rough ranges for orientation. Quality varies a lot at the low end. A few good bits beat a box of forty poor ones.</p>
<h2>Collets</h2>
<p>The collet is a slotted steel sleeve. Tightening the nut squeezes it around the shank. It must match the shank diameter exactly. A 6.35 mm (1/4 inch) shank in a 6 mm collet will not go in, and a 6 mm shank in a 6.35 mm collet will seem to hold and then slip or run off-centre. The two are easy to confuse, so keep them apart and label them.</p>
<div data-w="collet3d"></div>
<ul>
<li>Insert the shank until at least three quarters of the collet length is filled, but not bottomed out against the spindle.</li>
<li>Keep stick-out as short as the cut allows. Twice the stick-out means eight times the bending.</li>
<li>Blow dust out of the collet and nut every time. A grain of dust under the collet makes the bit run out of true.</li>
<li>Collets wear. A bit that keeps slipping or leaves a rough finish is often telling you to replace a ₹200 collet.</li>
</ul>
<div class="note why"><b>Bit diameter and corners</b><p>A round bit cannot cut a sharp inside corner. Every inside corner comes out with a radius of half the bit diameter. If a square peg must fit a routed square hole, use a smaller bit for the corners, or have CAM add small relief notches ("dog bones") at each corner.</p></div>
<div class="take"><h3>Remember</h3><ul>
<li>Upcut clears chips and frays the top. Downcut gives a clean top. Compression does both faces.</li>
<li>Single flute for plastics and aluminium. V-bit for letters. Ball nose for 3D. Wide bit for surfacing.</li>
<li>Match the collet to the shank exactly, and keep stick-out short.</li>
<li>Inside corners always have the bit's radius.</li>
</ul></div>`,
  quiz: [
    { q: 'You are cutting laminated plywood and the top face must stay perfect. Which bit?', a: ['Upcut spiral', 'Downcut spiral', 'Drill bit'], c: 1, why: 'A downcut presses the top fibres down as it cuts, leaving a clean top edge.' },
    { q: 'Why is a single O-flute bit used for acrylic?', a: ['It is cheaper', 'It makes large chips that carry heat away, so the plastic does not melt', 'It spins faster'], c: 1, why: 'Melting is the enemy with plastics. Big chips and room to eject them keep the cut cool.' },
    { q: 'A pocket is cut with a 6 mm bit. Its inside corners will be:', a: ['Perfectly sharp', 'Rounded with a 3 mm radius', 'Rounded with a 6 mm radius'], c: 1, why: 'The corner radius equals the radius of the bit, half its diameter.' }
  ] });

L({ id: 'feeds', title: 'Feeds and speeds', level: 'core', mins: 12,
  lede: 'Two numbers decide whether a cut is clean, burnt or broken: how fast the bit spins and how fast it travels. What matters is the relationship between them.',
  html: `
<h2>The one idea: chip load</h2>
<p>Each time a cutting edge comes round, it slices off a chip. The thickness of that chip is the <b>chip load</b>. It is the number the bit actually cares about.</p>
<p style="font-family:var(--f-mono);font-size:15px;background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:10px 14px">chip load = feed rate ÷ (spindle rpm × number of flutes)</p>
<p>Example: 2400 mm/min, 12,000 rpm, 2 flutes. That is 2400 ÷ 24,000 = 0.1 mm per tooth.</p>
<div class="note why"><b>Why too slow is as bad as too fast</b><p>It feels safe to creep along. It is not. If the chip is too thin, the edge does not cut. It rubs. Rubbing makes heat, and with no chip to carry the heat away it goes into the bit and the wood. You get burn marks and a bit that goes blunt in minutes. A proper chip is the bit's cooling system.</p></div>
<div data-w="feeds"></div>
<p>Play with it. Notice that halving the rpm has the same effect on chip load as doubling the feed. If your machine cannot move fast enough for a proper chip, slow the spindle down instead.</p>
<h2>Depth and width of cut</h2>
<p>Chip load is only how thick each bite is. The total load on the machine also depends on how much of the bit is buried.</p>
<ul>
<li><b>Depth per pass.</b> For wood on a machine like yours, start at half the bit diameter and work up to one diameter if it sounds happy. For aluminium, 0.5 to 1 mm with a 6 mm bit.</li>
<li><b>Width of cut (stepover).</b> A full-width slot is the hardest cut there is, because the bit is buried on both sides and chips have nowhere to go. Pocketing at 40% stepover is much easier on everything.</li>
<li><b>Plunge rate.</b> Most end mills cut poorly straight down. Plunge at about a third of the feed rate, or better, have CAM ramp into the cut at an angle.</li>
</ul>
<h2>Your machine's limits</h2>
<p>Your ball screws top out at a few metres per minute, and a light gantry cannot take the heavy cuts an industrial router can. So the practical recipe for this machine is:</p>
<ol>
<li>Pick the chip load from the low to middle of the band.</li>
<li>Run the spindle at the lower end of its range, 12,000 to 16,000 rpm, so that a proper chip load is reachable at feeds of 1500 to 3000 mm/min.</li>
<li>Take shallow passes and more of them.</li>
</ol>
<h2>Listening and looking</h2>
<div class="tbl"><table>
<thead><tr><th>What you notice</th><th>What it means</th><th>Do this</th></tr></thead>
<tbody>
<tr><td>Fine dust, burnt smell, dark edges</td><td>Chip too thin, rubbing</td><td>Feed faster or lower the rpm</td></tr>
<tr><td>Small curled chips or flakes, steady hum</td><td>Good</td><td>Note the settings</td></tr>
<tr><td>Loud squeal, rippled edge</td><td>Chatter: the machine or bit is flexing</td><td>Shallower pass, shorter stick-out, change rpm by 10 to 20%</td></tr>
<tr><td>Motor sound drops, gantry shudders</td><td>Overloaded, about to lose steps</td><td>Feed hold. Reduce depth</td></tr>
<tr><td>Plastic welding itself back behind the bit</td><td>Melting</td><td>Single flute, lower rpm, faster feed</td></tr>
</tbody></table></div>
<div class="note"><b>Keep a notebook</b><p>Every combination of machine, bit and material has its own sweet spot. Write down what worked: material, bit, rpm, feed, depth. After a month you will have a feeds chart made for your machine, which is worth more than any table.</p></div>
<div class="take"><h3>Remember</h3><ul>
<li>Chip load = feed ÷ (rpm × flutes). Keep it in the band for the material.</li>
<li>Too slow burns. Too fast breaks.</li>
<li>On a light machine: moderate rpm, shallow passes, sensible feed.</li>
<li>The sound and the chips tell you more than the numbers.</li>
</ul></div>`,
  quiz: [
    { q: 'Feed 3000 mm/min, 15,000 rpm, 2 flutes. What is the chip load?', a: ['0.05 mm', '0.1 mm', '0.2 mm'], c: 1, why: '3000 ÷ (15,000 × 2) = 0.1 mm per tooth.' },
    { q: 'You get burn marks on hardwood. The usual fix is to:', a: ['Slow the feed right down', 'Feed faster or reduce the spindle speed', 'Use a longer bit'], c: 1, why: 'Burning means the edge is rubbing. A thicker chip carries the heat away.' },
    { q: 'Your machine cannot feed fast enough to reach a good chip load. What else can you change?', a: ['Lower the spindle rpm', 'Raise the spindle rpm', 'Cut deeper'], c: 0, why: 'Chip load is feed divided by rpm and flutes. Lowering rpm thickens the chip at the same feed.' }
  ] });

L({ id: 'materials', title: 'Materials and starting settings', level: 'core', mins: 10,
  lede: 'A table you can cut from on day one: bit, speed, feed and depth for the sheet materials you will find in an Indian timber shop, and what to watch for in each.',
  html: `
<p>The <a href="#feeds">feeds and speeds lesson</a> gave you the idea of chip load. This lesson turns it into numbers for this machine. They are starting points chosen to be safe on a light ball-screw router. Begin here, listen, and adjust.</p>
<h2>Starting settings with a 6 mm bit</h2>
<div class="tbl"><table><thead><tr><th>Material</th><th>Bit</th><th>Spindle speed</th><th>Feed</th><th>Depth per pass</th><th>Watch for</th></tr></thead><tbody>
<tr><td>MDF</td><td>2-flute upcut or downcut</td><td>12,000 rpm</td><td>2400 to 3000 mm/min</td><td>3 to 6 mm</td><td>Very fine dust. Use extraction and a mask. Blunts bits faster than wood.</td></tr>
<tr><td>Plywood</td><td>2-flute upcut. Downcut or compression for a clean top face</td><td>12,000 to 14,000 rpm</td><td>2000 to 2800 mm/min</td><td>3 to 5 mm</td><td>Top veneer fraying. Hard glue lines and hidden gaps inside cheap sheets.</td></tr>
<tr><td>Softwood and rubberwood</td><td>2-flute upcut</td><td>12,000 rpm</td><td>2400 to 3000 mm/min</td><td>3 to 5 mm</td><td>Fuzzy edges on pine: take a light finishing pass.</td></tr>
<tr><td>Hardwood such as teak or mahogany</td><td>2-flute upcut</td><td>12,000 rpm</td><td>1500 to 2400 mm/min</td><td>2 to 3 mm</td><td>Burning if you go slowly. Teak contains fine grit that blunts edges.</td></tr>
<tr><td>Cast acrylic</td><td>Single O-flute</td><td>14,000 to 16,000 rpm</td><td>1000 to 1800 mm/min</td><td>2 to 3 mm</td><td>Melting. Chips must come out as flakes, not as a sticky string.</td></tr>
<tr><td>ACP sheet</td><td>Single O-flute</td><td>16,000 rpm</td><td>800 to 1600 mm/min</td><td>Full 3 or 4 mm in one or two passes</td><td>Burrs on the aluminium skin. Keep the bit sharp.</td></tr>
<tr><td>PVC foam board</td><td>Single O-flute</td><td>14,000 to 16,000 rpm</td><td>2000 to 3000 mm/min</td><td>Up to 5 mm</td><td>Heat. A slow or blunt cut makes harmful fumes, so cut fast and ventilate.</td></tr>
<tr><td>HDPE</td><td>Single O-flute</td><td>14,000 rpm</td><td>1400 to 2800 mm/min</td><td>3 to 5 mm</td><td>Stringy chips wrapping round the bit.</td></tr>
<tr><td>Aluminium plate</td><td>Single O-flute made for aluminium</td><td>16,000 rpm</td><td>300 to 800 mm/min</td><td>0.5 to 1 mm</td><td>Chips welding to the bit. Use a drop of cutting fluid and clear the chips.</td></tr>
</tbody></table></div><p class="cap">Plunge at about one third of the feed, or ramp in. These figures match the green band of the calculator in the feeds and speeds lesson.</p>
<div class="note"><b>For a 3 mm bit</b><p>A thinner bit is weaker and needs a thinner chip. Keep the same spindle speed, halve the feed and halve the depth per pass. A 3.175 mm bit in plywood: about 1000 to 1400 mm/min at 12,000 rpm, 1.5 mm per pass.</p></div><div class="note why"><b>With a trim router</b><p>A trim router cannot go below about 10,000 rpm and is hard to set exactly. Use dial setting 1 to 2 for wood and plastics, which is roughly 10,000 to 12,000 rpm on a Makita-type router, and use the lower feeds in the table. Check the speed table in your router's manual.</p></div>
<h2>Knowing your sheet materials</h2>
<div class="cards">
<div class="card"><h3>Plywood</h3><p>Thin wood layers glued with the grain crossed. Commercial (MR grade) sheets are cheapest and may have gaps inside. BWR and marine (BWP) grades use harder waterproof glue: stronger, and harder on bits. Thickness is nominal: "18 mm" may measure 16.5 to 18.5 mm.</p></div>
<div class="card"><h3>MDF and HDHMR</h3><p>Wood fibre and resin pressed flat, the same all the way through, with no grain. It cuts cleanly and holds fine detail. HDHMR is a denser, moisture-resistant version: it cuts like hard MDF and blunts bits a little sooner. Both swell if their edges get wet.</p></div>
<div class="card"><h3>Pre-laminated board</h3><p>Particle board or MDF with a hard decorative skin on both faces. The skin chips easily. Use a compression bit, or a downcut bit with the last pass just breaking through.</p></div>
<div class="card"><h3>Solid wood</h3><p>It has grain, so the edge is clean on one side of a curve and furry on the other. Leave 0.3 mm and take a light finishing pass. Wood must be dry, or the part changes shape after it is cut.</p></div>
<div class="card"><h3>Acrylic</h3><p>Buy cast acrylic for routing. Extruded acrylic is cheaper and melts much more easily. Leave the protective film on while cutting.</p></div>
<div class="card"><h3>ACP</h3><p>Two 0.2 to 0.5 mm aluminium skins on a plastic core. Cut it through with an O-flute. To fold it, a 90° V-bit cuts from the back and leaves the front skin and a thin layer of core, so the sheet bends into a sharp corner.</p></div>
</div>
<h2>Before you cut any sheet</h2>
<ul>
<li><b>Measure the real thickness</b> with calipers in three or four places and enter the largest in CAM. If you zero Z on the spoilboard, as the <a href="#homing">homing lesson</a> suggests for cut-outs, thickness errors stop mattering for the through cut.</li>
<li><b>Check that it lies flat.</b> A bowed sheet lifts in the middle and the bit cuts too deep there. Add screws or clamps in the waste areas.</li>
<li><b>Store sheets flat and off the floor.</b> A sheet leaned against a damp wall for a week in the monsoon takes a permanent curve.</li>
<li><b>Test on an offcut first.</b> A 50 mm square with a pocket in it tells you in two minutes whether the feed, the depth and the fit are right.</li>
</ul>
<h2>When a bit is worn out</h2>
<p>Carbide bits do not last for ever, and a blunt bit does more damage than a broken one because it keeps working badly. Change it when you see any of these:</p>
<ul>
<li>Burn marks or fuzz with settings that used to cut cleanly.</li>
<li>A louder, harsher sound at the same feed.</li>
<li>A shiny rounded line along the cutting edge where it used to be sharp, or tiny chips out of the edge. Look with a phone camera zoomed in.</li>
<li>Pockets coming out slightly too small and outside shapes slightly too big, because a worn bit is thinner than it was.</li>
</ul><p>As a rough guide, a decent 6 mm carbide bit cuts some hundreds of metres in plywood and less in MDF and laminates. Keep bits in their plastic tubes. Carbide edges chip when they knock against each other in a drawer.</p>
<div class="take"><h3>Remember</h3><ul>
<li>Start from the table, then listen and look at the chips.</li>
<li>Thinner bit: same rpm, half the feed, half the depth.</li>
<li>Wood and MDF: two flutes. Plastics and aluminium: one O-flute.</li>
<li>Measure every sheet. Nominal thickness is never the real thickness.</li>
<li>A blunt bit burns, shouts and cuts the wrong size. Replace it.</li>
</ul></div>`,
  quiz: [
    { q: 'You switch from a 6 mm bit to a 3 mm bit in the same plywood. A sensible change is:', a: ['Double the feed', 'Keep the rpm, halve the feed and halve the depth per pass', 'Double the rpm and the depth'], c: 1, why: 'A thinner bit is weaker and needs a thinner chip and a shallower cut.' },
    { q: 'Acrylic chips are coming off as a sticky melted string. You should:', a: ['Slow the feed down', 'Use a single O-flute, feed faster or lower the rpm', 'Cut deeper'], c: 1, why: 'Melting means too much rubbing and too little chip. Bigger chips carry the heat away.' },
    { q: 'Why measure a sheet instead of trusting its label?', a: ['Shops always lie', 'Nominal thickness varies by a millimetre or more, which changes cut depth and joint fit', 'Calipers need exercise'], c: 1, why: 'An "18 mm" sheet is often 16.5 to 18.5 mm. Slots, pockets and through cuts all depend on the real figure.' }
  ] });

L({ id: 'spindles', title: 'Trim router or VFD spindle', level: 'core', mins: 10,
  lede: 'The kit leaves the cutting motor to you. There are two sensible choices, and one detail that lets you start cheap and upgrade without rebuilding anything.',
  html: `
<h2>The two options</h2>
<div class="tbl"><table>
<thead><tr><th></th><th>Trim router</th><th>VFD spindle</th></tr></thead>
<tbody>
<tr><td>What it is</td><td>A handheld woodworking router (for example Makita RT0700C, 710 W) clamped in the Z axis</td><td>A purpose-built motor (1.5 or 2.2 kW) with a separate electronic drive box, the VFD</td></tr>
<tr><td>Speed</td><td>10,000 to 30,000 rpm, set by a dial on the router</td><td>About 6,000 to 24,000 rpm, set from G-code</td></tr>
<tr><td>Noise</td><td>Very loud, a harsh whine. Ear protection always</td><td>Much quieter. The cut is louder than the motor</td></tr>
<tr><td>Usable power</td><td>Modest. Bogs down in heavy cuts</td><td>Two to three times more, with steady torque</td></tr>
<tr><td>Running for hours</td><td>Not designed for it. Brushes wear, bearings heat</td><td>Designed for continuous duty</td></tr>
<tr><td>Bit holding</td><td>6 mm and 8 mm or 1/4 inch collets supplied by the maker</td><td>ER collets: every size from 1 mm up, precise and cheap</td></tr>
<tr><td>Runout (wobble)</td><td>Acceptable</td><td>Better, so cleaner cuts and longer bit life</td></tr>
<tr><td>Wiring</td><td>Plug into the wall</td><td>VFD setup, shielded motor cable, careful earthing</td></tr>
<tr><td>Weight</td><td>About 1.8 kg</td><td>About 3 kg (1.5 kW, 65 mm) to 5 kg (2.2 kW, 80 mm)</td></tr>
<tr><td>Rough cost</td><td>₹7,000 to ₹10,000</td><td>₹18,000 to ₹35,000 for motor, VFD and collets</td></tr>
</tbody></table></div>
<p class="cap">Prices are rough late-2026 ranges. Check current listings.</p>
<div data-w="motor65"></div>
<h2>What a VFD is</h2>
<p>A spindle motor is a three-phase induction motor wound for high frequency. Its speed follows the frequency of the electricity it is fed: 400 Hz gives 24,000 rpm, 200 Hz gives 12,000 rpm. A variable frequency drive takes your ordinary 230 V single-phase mains and manufactures three-phase power at whatever frequency you ask for. The controller can tell the VFD what speed to run, so the <code>S</code> word in G-code finally does something.</p>
<h2>Air-cooled or water-cooled</h2>
<ul>
<li><b>Air-cooled.</b> A fan on the motor shaft. Simple, nothing to leak. The fan slows with the motor, so do not run it for long below about 8,000 rpm. Somewhat louder.</li>
<li><b>Water-cooled.</b> A small pump circulates coolant from a bucket or radiator. Very quiet, and cooling does not depend on speed. More plumbing, and a failed pump can cook the spindle. Add a little anti-corrosion coolant, not plain tap water.</li>
</ul>
<h2>ER collets</h2>
<p>Spindles use a standard collet system called ER. The number is the collet size: ER11 takes shanks up to 7 mm, ER16 up to 10 mm, ER20 up to 13 mm. Most 1.5 kW 65 mm spindles are ER11, which covers 3.175 mm and 6 mm bits. 2.2 kW 80 mm spindles are usually ER20 and can hold 12 mm shanks.</p>
<div class="note"><b>The upgrade path on your machine</b><p>A Makita-style trim router has a 65 mm body. So do the common 800 W and 1.5 kW spindles. If your Z axis has a 65 mm clamp you can start with the router, learn the machine, and later bolt a 65 mm spindle into the same mount. A 2.2 kW spindle needs an 80 mm mount and weighs about 5 kg, which is a lot to hang on a printed Z axis. For this machine a 1.5 kW 65 mm air-cooled spindle is a well-matched ceiling.</p></div>
<h2>First run of a VFD spindle</h2>
<p>A VFD arrives set up for an ordinary 50 Hz factory motor. Running a spindle on those settings can burn it out in seconds, so set these before the first start. The parameter numbers differ between VFD brands. The names are the same, and the values come from the label on the spindle.</p>
<div class="tbl"><table><thead><tr><th>Setting</th><th>Value for a typical 24,000 rpm spindle</th><th>Why</th></tr></thead><tbody>
<tr><td>Maximum frequency and motor rated frequency</td><td>400 Hz</td><td>400 Hz is 24,000 rpm. Left at 50 Hz, the spindle gets full voltage at a crawl and overheats.</td></tr>
<tr><td>Motor rated voltage</td><td>220 V</td><td>From the spindle label.</td></tr>
<tr><td>Motor rated current</td><td>From the label, about 5 A for 1.5 kW</td><td>Lets the VFD protect the motor from overload.</td></tr>
<tr><td>Minimum frequency</td><td>100 to 130 Hz for air-cooled (6,000 to 8,000 rpm)</td><td>Stops you running it too slowly to cool itself.</td></tr>
<tr><td>Acceleration and deceleration time</td><td>3 to 5 seconds</td><td>Too short trips the VFD on overcurrent or overvoltage.</td></tr>
<tr><td>Source of the run command and the speed</td><td>Keypad to begin with. Later the controller, through a 0 to 10 V signal or RS-485</td><td>Get it running by hand first, then hand control to the controller.</td></tr>
</tbody></table></div><ul>
<li><b>Check the direction before fitting a bit.</b> Seen from above, the spindle must turn clockwise. If it turns the other way, switch off, wait five minutes, and swap any two of the three motor wires at the VFD.</li>
<li><b>Run it in.</b> A new spindle should run for about ten minutes each at a low, a middle and a high speed with no bit, so the bearing grease spreads. It should become warm, not hot.</li>
<li><b>Water-cooled:</b> see the water moving in the return hose before every start.</li>
</ul>
<h2>Power in an Indian workshop</h2>
<ul>
<li>At full load a 1.5 kW spindle and its VFD can draw 12 A or more from a single-phase supply, and a 2.2 kW close to 20 A, though ordinary wood cutting uses a fraction of that. Give a 1.5 kW spindle a 16 A socket on its own circuit, not an extension board shared with the dust collector. A 2.2 kW needs a dedicated 20 A circuit.</li>
<li>Buy a VFD whose input is rated for <b>single-phase 220 to 240 V</b>. Many are, but not all.</li>
<li>Earth the spindle body, the VFD and the machine frame. A VFD on a poorly earthed machine gives tingles from the frame and wrecks USB communication.</li>
<li>Use shielded 4-core cable from VFD to spindle, with the shield earthed at the VFD.</li>
<li>Voltage dips are common in many areas. A VFD tolerates them better than a router does, but a servo stabiliser on the supply is worth considering if your lights flicker when the pump starts.</li>
</ul>
<div class="take"><h3>Remember</h3><ul>
<li>Trim router: cheap, simple, loud, limited. Fine to learn on.</li>
<li>VFD spindle: quiet, strong, speed from G-code, runs all day, needs careful wiring.</li>
<li>65 mm is the mount size shared by trim routers and 1.5 kW spindles.</li>
<li>Earth everything, and give the spindle its own circuit.</li>
</ul></div>`,
  quiz: [
    { q: 'What does a VFD do?', a: ['Cools the spindle', 'Converts mains into three-phase power of adjustable frequency to set spindle speed', 'Holds the bit'], c: 1, why: 'Spindle speed follows supply frequency. The VFD generates that frequency on demand.' },
    { q: 'Why is a 65 mm mount a useful choice on this machine?', a: ['It is the lightest', 'A trim router and a 1.5 kW spindle both fit it, so you can upgrade later without new parts', 'It is required by GRBL'], c: 1, why: 'Both have a 65 mm body, so one clamp serves both.' },
    { q: 'An air-cooled spindle should not be run for long at very low rpm because:', a: ['The collet loosens', 'Its cooling fan is on the shaft and slows down with it', 'The VFD cannot make low frequencies'], c: 1, why: 'Less fan speed means less cooling while the motor still makes heat.' }
  ] });

L({ id: 'spoilboard', title: 'Spoilboard and holding the work', level: 'core', mins: 11,
  lede: 'The table under your work is a consumable part of the machine, and holding the work still is half of getting a good cut.',
  html: `
<h2>What the spoilboard is for</h2>
<ul>
<li><b>To be cut into.</b> To cut a part free from a sheet, the bit has to go slightly past the bottom of the sheet, by 0.2 to 0.5 mm. It needs something harmless to go into. The spoilboard is "spoiled" a little on every job, and that is its purpose.</li>
<li><b>To be flat relative to the machine.</b> More on this below. It is the important one.</li>
<li><b>To hold things down.</b> You can drive screws into it, bolt clamps to it or stick things to it.</li>
</ul>
<p>MDF is the standard material: cheap, flat, the same all the way through, and easy to machine. On your machine there are two sheets of about 18 mm. The lower one, the base board, is screwed to the four 2040 cross members and stays for good. The upper one is the spoilboard proper. When it is worn thin you replace only that. The maker's drawing has a grid of holes 75 mm apart in it for clamps.</p>
<h2>Surfacing: making the table true</h2>
<p>However carefully you build, the table will not be perfectly parallel to the path the gantry travels. One corner will be half a millimetre high, the MDF will have a slight bow. The fix is neat: let the machine cut its own table. A wide surfacing bit skims the whole spoilboard at one fixed Z height. Whatever shape the table had, its top is now exactly parallel to the machine's motion.</p>
<div data-w="surface3d"></div>
<div class="note why"><b>Parallel, not level</b><p>It does not matter whether the table is level with the floor. What matters is that the distance from the bit to the table is the same everywhere. Surfacing guarantees that by definition, because the bit made the surface.</p></div>
<h3>How to do it</h3>
<ol>
<li>Sink every screw holding the spoilboard at least 6 mm below the surface. Check twice.</li>
<li>Fit a surfacing bit (22 to 38 mm). Set Z zero on the highest part of the board.</li>
<li>Run a facing toolpath over the whole reachable area: 0.3 to 0.5 mm deep, stepover 40 to 60% of the bit, around 2000 mm/min at 12,000 to 14,000 rpm.</li>
<li>Pencil squiggles all over the board first. When every pencil mark is gone, the board is flat.</li>
</ol>
<p>If the bit leaves fine ridges between passes, the spindle is leaning slightly. That is a tramming job, covered in <a href="#assembly">assembly and squaring</a>.</p>
<div class="note"><b>On your machine, in Kerala</b><p>MDF absorbs moisture from humid air and swells, mostly at exposed edges and unevenly. Expect to re-surface at the start of the monsoon and again when it ends. Sealing the edges and underside with a coat of sanding sealer or diluted wood glue slows it down. Many builders use two layers: a fixed base board with threaded inserts, and a thin replaceable top sheet that takes the cuts.</p></div>
<h2>Holding the work</h2>
<p>The cutter pushes sideways and, with an upcut bit, pulls upward. If the work moves even slightly, the part is scrap and the bit may snap. Options, from simplest:</p>
<div class="cards">
<div class="card"><h3>Screws</h3><p>Screw the stock straight into the spoilboard through the waste areas. Fast, strong, free. Keep them well away from the toolpath. Brass screws are kinder to a bit that finds one.</p></div>
<div class="card"><h3>Clamps and T-track</h3><p>Aluminium T-track let into the spoilboard, or a grid of threaded inserts, with step clamps or cam clamps. Reusable and quick. Make sure the safe height clears the clamps.</p></div>
<div class="card"><h3>Tape and glue</h3><p>Masking tape on the spoilboard, masking tape on the work, superglue between the tapes. Holds thin, small or awkward parts flat with nothing in the bit's way. Peels off clean.</p></div>
<div class="card"><h3>Double-sided tape</h3><p>Quick for small flat parts and plastics. Hold varies with dust and temperature.</p></div>
<div class="card"><h3>Tabs and onion skin</h3><p>Not hold-downs, but they keep cut-out parts attached: small uncut bridges, or a 0.2 mm skin left at the bottom to cut with a knife afterwards.</p></div>
<div class="card"><h3>Vacuum table</h3><p>Suction through a porous board holds full sheets instantly. The industrial answer, and it needs a large, power-hungry blower. An upgrade for later.</p></div>
</div>
<h2>A fence saves time</h2>
<p>Screw two straight strips along the left and front edges of the spoilboard, then have the machine trim their inner faces. They are now exactly parallel to X and Y. Push any sheet into that corner and it is aligned to the machine, with its corner at a known position.</p>
<div class="take"><h3>Remember</h3><ul>
<li>The spoilboard is sacrificial. Cut 0.2 to 0.5 mm into it on through-cuts.</li>
<li>Surfacing makes it parallel to the machine's motion, which is what gives even depth.</li>
<li>Re-surface when humidity changes or the board gets chewed up.</li>
<li>If the work can move, it will. Test by pushing it hard before every job.</li>
</ul></div>`,
  quiz: [
    { q: 'Why is the spoilboard surfaced with the machine itself?', a: ['To make it level with the floor', 'To make its top exactly parallel to the path the bit travels', 'To make it thinner and lighter'], c: 1, why: 'The bit cuts the surface at a constant Z, so the distance from bit to table becomes the same everywhere.' },
    { q: 'Before surfacing, the most important check is:', a: ['The spindle is at full speed', 'Every hold-down screw is well below the surface', 'The board is painted'], c: 1, why: 'A surfacing bit hitting a steel screw is destroyed instantly and can throw fragments.' },
    { q: 'You need to hold a small, thin acrylic part with no clamps in the way. A good method is:', a: ['Hold it by hand', 'Masking tape on both surfaces with superglue between them', 'Rest a weight on it'], c: 1, why: 'The tape-and-glue method holds the whole underside flat and leaves the top clear for the bit.' }
  ] });
