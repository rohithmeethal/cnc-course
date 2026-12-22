# Tools, bolts and printed parts

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 22 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/toolkit/

Before the first bolt goes in: what you need on the bench, which bolt goes where, how a T-slot joint really holds, and how to print parts that last.

The kit arrives as a pile of bars, rails, screws and bags of fasteners. This lesson turns that pile into something you can name and check, so the assembly lesson can concentrate on getting things straight and square.

## Tools you need

Nothing here is exotic. The measuring tools matter most, because the machine can only be as true as what you check it with.

| Tool | What you use it for | Rough cost |
| --- | --- | --- |
| Hex key set, 1.5 to 6 mm, with ball ends | Nearly every bolt on the machine. The 3 mm and 4 mm keys do most of the work, so buy good ones. | ₹300 to ₹800 |
| Steel rule, 300 mm, and a steel tape, 3 m or 5 m | Diagonals of the base and gantry. Calibration over 1000 mm. | ₹200 to ₹600 |
| Engineer's square, 150 mm | Checking that plates and beams meet at 90°. | ₹300 to ₹800 |
| Digital caliper, 150 mm | Measuring bits, sheet thickness and test cuts. | ₹800 to ₹2,500 |
| Multimeter | Finding motor coil pairs, checking supply voltage and continuity. | ₹500 to ₹1,500 |
| Dial indicator with magnetic base | Backlash, rail straightness, tramming. Can wait until the machine moves. | ₹1,000 to ₹2,000 |
| Wire stripper, crimping tool and bootlace ferrules | Clean wire ends that stay tight in screw terminals. | ₹600 to ₹1,500 |
| Small screwdrivers, side cutters, long-nose pliers | Driver terminals, cable ties, switch wiring. | ₹300 to ₹800 |
| Rubber mallet | Tapping the frame square without marking it. | ₹150 to ₹300 |
| Small grease gun, lithium grease, light machine oil | First lubrication of blocks and nuts, then routine care. | ₹500 to ₹1,000 |
| Blue (medium) thread locker | Bolts that vibration would shake loose. | ₹150 to ₹300 |
| Cable ties, heat-shrink tube, a marker and masking tape | Tidy wiring, and labelling everything as you go. | ₹200 to ₹400 |

*Rough late-2026 ranges for orientation, not quotes. A local hardware shop will have most of it.*

## Check the parts before you build

- **Count everything against the kit list.** It is far easier to chase a missing bag of T-nuts now than with a half-built gantry on the bench.
- **Roll each ball screw on a flat surface** such as a sheet of glass, with the nut hanging over the edge. A bent screw shows as one end rising and falling. Send a bent screw back. It cannot be fixed.
- **Slide each block along its rail.** It should move smoothly with no gritty spots. Keep the blocks on their rails or plastic dummy rails at all times.
- **Wipe off the shipping oil.** Rails and screws arrive coated in a sticky rust-preventing oil. It is not a lubricant. Wipe it off with a clean rag and put on fresh oil and grease, as the [maintenance lesson](https://cnc.rohu.in/lessons/maintenance.md) describes.
- **Sight along each extrusion.** A slight bow over 1.4 m is normal and the rails pull it straight. A twist or a dent is not.

## Which bolt goes where

A bolt name such as M5 × 10 means 5 mm thread diameter and 10 mm length under the head. Almost everything on this machine uses socket-head or button-head bolts turned with a hex key.

| Bolt | Where it is used | Screws into |
| --- | --- | --- |
| M5 × 8, round head | Corner brackets and flat triangular plates on the extrusions. The kit has 150 of them | A T-nut in the slot |
| M4, 14 to 20 mm long | Every hole of every HGR15 rail, one about every 60 mm | A T-nut in the slot |
| M4, 14 to 30 mm long | The four holes in the top of each HGH15 rail block | The block itself, which is threaded |
| M5 | The six holes in the flange of each ball nut | The printed nut housing |
| M5 | The four corners of each NEMA 23 motor | The motor mount |
| M5, up to 60 mm, and M6 × 60 | Through thick printed parts: bearing blocks, gantry brackets and the router clamp | T-nuts, or a lock nut on the far side |
| M3 × 20 | Limit switches | Printed parts |

> **The designer's list is the authority**
>
> This table shows what to expect. Exact lengths and counts depend on the version of the printed parts, so follow the bill of materials that comes with the design files. A bolt that is 3 mm too long bottoms out in a T-slot and feels tight while clamping nothing.

## How a T-slot joint holds

Every structural joint on the frame works the same way. A T-nut sits in the slot of the bar. A bolt passes through a bracket or plate into that nut. Tightening the bolt squeezes the lips of the slot between the nut and the bracket. Only friction holds the joint, so a nut that is not gripping the lips holds nothing at all.

> On the web page: Interactive: How a T-nut grips. One M5 bolt, one joining plate and one hammer-head T-nut in a 2040 bar, seen from the end.

Try the second setting, "Nut fails to turn". This is the most common hidden fault on an extrusion frame: the bolt feels tight, and the joint is loose.

| Type of T-nut | How it goes in | Good to know |
| --- | --- | --- |
| Hammer-head (drop-in) | Drops into the slot from above and turns a quarter turn as the bolt tightens | Can be added anywhere at any time. Check that each one really turned. Some have a line marked on them that shows which way the head points. |
| Sliding (square or roll-in) | Slides in from the open end of the bar | Grips over a larger area and cannot fail to turn. But it must be loaded before the end of the bar is closed off, so count how many each slot needs before you join the bars. |
| Spring-ball | Pressed in from above, and held in place by a small sprung ball | Stays where you put it on upright bars. Handy for the gantry. |

## How tight

- **Snug, align, then tight.** Fit every bolt of a stage finger-tight plus a little. Align the parts. Then tighten fully, working across the joint from side to side.
- **Bolts into T-nuts and steel:** hold the short arm of the hex key in the bolt and turn the long arm firmly with your whole hand. That is about 4 to 5 newton metres for M5 and 2 to 3 for M4. Add a pipe to the key and you will strip the thread.
- **Bolts into printed plastic:** stop as soon as the head seats and the bolt firms up. Plastic strips with no warning. Where the design uses brass heat-set inserts, these are pressed into the plastic with a hot soldering iron and give a proper metal thread.
- **Thread locker** goes on bolts that see vibration and are metal into metal: coupler clamp screws, motor bolts, ball nut bolts, rail block bolts. One small drop is enough. Keep it away from printed parts, because it can make some plastics crack.
- **Mark what is done.** A paint-marker stripe across each tightened bolt head shows at a glance which ones you have finished, and later shows if one has turned.

## Printing the plastic parts

The gantry brackets, nut plates, motor mounts, bearing blocks and Z parts are printed. They are structural: they sit in the force loop you met in [the frame lesson](https://cnc.rohu.in/lessons/frame.md). Print them to be stiff, not to be quick.

| Material | Stiffness | Heat | Verdict for this machine |
| --- | --- | --- | --- |
| PLA | Stiffest of the three | Softens near 55 to 60 °C and slowly creeps under a constant load | Fine for parts away from motors in a cool room. Risky near motors and in a hot shed. |
| PETG | A little more flexible | Good to about 75 °C | A safe all-round choice. Easy to print. |
| ABS or ASA | Similar to PETG | Good to about 95 °C | Best near motors. Needs an enclosed printer and ventilation. |

- **Walls before infill.** Use 5 or 6 perimeters and 40 to 60% infill. The outer walls carry most of the load, so extra walls add more stiffness than extra infill.
- **Mind the layer direction.** A printed part is weakest when the load tries to peel its layers apart. Orient each part as the designer's print guide shows, so that bolts squeeze the layers together.
- **Holes come out small.** Run a drill bit of the right size through each bolt hole by hand. Do not force a bolt to cut its own way.
- **Check the flat faces.** A face that bolts to a rail block or an extrusion must sit flat. Rub it lightly on sandpaper laid on glass to take off blobs and the first-layer lip.
- **Print spares** of the small parts while the printer is set up. A cracked mount in the middle of a job is then a ten-minute fix.

> ### Remember
>
> - Measuring tools matter more than fancy spanners. Buy a good square, caliper and hex keys.
> - Check the screws, rails and part count before building.
> - A T-slot joint holds by friction. A T-nut that did not turn holds nothing.
> - Snug, align, tighten. Firm into metal, gentle into plastic.
> - Printed parts are structural: many walls, the right material, the right orientation.

## Check yourself

1. What actually holds a bracket to an extrusion?
   - a) Glue in the slot
   - b) Friction, from the bolt squeezing the slot lips between the T-nut and the bracket
   - c) The weight of the gantry

   Answer: b. The T-nut and bracket clamp the lips of the slot. If the nut is not gripping the lips, the joint is loose however tight the bolt feels.

2. A bolt into a T-nut feels tight but the bracket still wiggles. The most likely cause is:
   - a) The bolt is too short
   - b) The hammer-head nut did not turn, or the bolt is too long and has bottomed out in the slot
   - c) The extrusion is too hard

   Answer: b. Both faults give a tight-feeling bolt that clamps nothing. Take it out and look.

3. Which printed-part setting adds the most stiffness?
   - a) More perimeters (walls)
   - b) A brighter colour
   - c) Faster printing

   Answer: a. The outer walls carry most of the load, so 5 or 6 perimeters matter more than extra infill.

---

Previous: [Spoilboard and holding the work](https://cnc.rohu.in/lessons/spoilboard.md) · Next: [Assembly and squaring](https://cnc.rohu.in/lessons/assembly.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
