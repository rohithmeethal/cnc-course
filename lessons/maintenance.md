# Maintenance and care

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 29 of 32. Level: core. About 11 minutes. Interactive version: https://cnc.rohu.in/lessons/maintenance/

Dust, humidity and vibration work on the machine every day. Fifteen minutes a week keeps it cutting like new for years.

Nothing on this machine wears out quickly if it is kept clean, oiled and tight. Almost every machine that "lost its accuracy" has a loose bolt, a dry rail or a swollen spoilboard. This lesson is the routine that prevents all three.

> On the web page: Interactive: Maintenance map. Pick an interval. The parts it concerns light up on the machine, and the jobs are listed below it.

### Session

- **Vacuum chips and dust off the rails, the screws and the table.** Dust holds moisture against bare steel and works into the blocks and nuts as grit.
- **Blow or brush out the collet and its nut.** One grain of dust under the collet makes the bit wobble.
- **Look at the cutting edges of the bit.** A chipped or shiny, rounded edge burns the wood and loads the machine.
- **Listen while the axes jog end to end.** A new click, grind or squeak is the earliest warning you get.

### Weekly

- **Wipe the rails and screws with a lightly oiled rag.** A thin film of oil stops rust. In monsoon months do this even if the machine was not used.
- **Run each cable chain through its full travel and watch the cables.** A cable that rubs or kinks will break inside its insulation and give faults that come and go.
- **Press each limit switch by hand and watch the sender.** A switch that has stopped working shows itself here and not as a crash.
- **Press the E-stop and check that everything stops.** You need to know it works before the day you need it.

### Monthly

- **Grease the 12 rail blocks and the 4 ball nuts.** One or two small pumps each, then run the axis end to end and wipe off what comes out.
- **Check every coupler clamp screw.** Draw a pen line across shaft and coupler. If the line breaks later, it slipped.
- **Push and pull each screw endways by hand.** Any click or movement means the lock nut at the fixed end has loosened.
- **Go round every bolt with a hex key, printed parts first.** Plastic creeps under a bolt, so these joints loosen fastest.
- **Look for cracks in printed parts, mostly around bolt holes.** A cracked mount behaves like backlash. Print a spare before it fails.
- **Measure backlash on each axis and write it down.** A number that grows from month to month tells you something is wearing or loosening.

### Season

- **Re-surface the spoilboard.** MDF swells and shrinks with humidity, so its top stops being flat.
- **Check gantry squareness with the two diagonals.** Switches and brackets shift a little over months.
- **Re-check spindle tram.** A hard crash or a re-tightened mount can tilt it.
- **Check the base frame bolts and the diagonals of the base.** The frame carries everything else.
- **Open the electronics box with the power off: blow out dust, check terminals and fans.** Screw terminals work loose with heat cycles, and a loose terminal gets hot.
- **Trim router: check the brushes. Water-cooled spindle: change the coolant.** Both wear out quietly.

## The schedule on one page

| When | What |
| --- | --- |
| Every session | Vacuum chips off the rails, screws and table. Clean the collet and nut. Look at the bit's edges. Listen as the axes move. |
| Weekly, or every 20 hours of cutting | Wipe rails and screws with a lightly oiled rag. Check that the cable chains move freely. Test the E-stop and the limit switches. |
| Monthly | Grease the rail blocks and ball nuts. Check couplers, lock nuts, nut brackets and all bolts, printed parts first. Look for cracks. Measure backlash and log it. |
| Every season, and at the start and end of the monsoon | Re-surface the spoilboard. Re-check gantry squareness and spindle tram. Check the base frame. Clean the electronics box. Check router brushes or spindle coolant. |

## Lubrication

Two things need lubricant: the twelve rail blocks and the four ball nuts. Both are full of rolling steel balls, and both have a grease nipple, a small one-way valve that a grease gun pushes onto.

| What | Use | How much |
| --- | --- | --- |
| Rail blocks (grease nipple on the end cap) | Light lithium grease, NLGI grade 1 or 2 | One or two small pumps. Stop when a little fresh grease shows at the wiper seals. |
| Ball nuts (nipple or oil hole on the flange) | The same grease | One or two small pumps, then run the axis end to end. |
| Rails and screws (the bare steel) | Light machine oil or slideway oil on a rag | A thin film. If you can see it drip, it is too much. |
| Screw end bearings | Nothing. They are sealed for life | Replace them if they become rough or noisy. |

1. Wipe the nipple clean so the gun does not push grit into the block.
2. Push the grease gun squarely onto the nipple and give one small pump.
3. Slide the block, or run the axis, over its whole travel to spread the grease.
4. Wipe away what comes out at the seals. Grease left on the outside collects dust and turns into grinding paste.

> **If your blocks have no nipple fitted**
>
> Some kits ship the nipples in a separate bag, and on a few blocks the printed parts cover the hole. Fit the nipples before assembly where you can reach them. Where you cannot, use a grease gun with a needle tip at the gap between the wiper seal and the rail.

> **Not WD-40**
>
> WD-40 is a thin solvent. It washes grease out of the blocks and evaporates, leaving them dry. Use it to clean off rust or old sticky oil if you must, then put proper oil and grease back.

## Checks that catch faults early

| Check | How | Good result |
| --- | --- | --- |
| Coupler slip | Draw a pen line across the motor shaft and coupler, and another across the coupler and screw | The lines still meet after a week of work |
| Screw end play | With the drivers off, grip the screw near the fixed end and push and pull it along its length | No click, no movement you can feel |
| Axis smoothness | With the drivers off, turn each screw by hand over the full travel | The same light, even drag everywhere |
| Backlash | The dial indicator test in [the precision lesson](https://cnc.rohu.in/lessons/precision.md) | A few hundredths of a millimetre, and not growing |
| Squareness | Mark a large square and compare its diagonals | Within about 1 mm over a 1 m square |
| Tram | Swing a bent rod in the collet, as in [the assembly lesson](https://cnc.rohu.in/lessons/assembly.md) | The tip touches all the way round |
| Motor and driver temperature | A hand on each motor after an hour of cutting | Hot but touchable for a few seconds. Too hot to touch means the current is set too high |

## The cutting motor

- **Trim router:** its carbon brushes wear down. Check them about every 100 hours of running and replace the pair when they are near the wear mark, or about 5 mm long. Blow dust out of its air vents every session, because it breathes the dust it makes.
- **Air-cooled spindle:** keep the fan cover and fins clear of dust.
- **Water-cooled spindle:** check the coolant level and that it is really flowing before every session. Change the coolant every few months and whenever it turns cloudy.
- **Any spindle after a long rest:** run it for a few minutes at low speed and then at medium speed before cutting. This spreads the bearing grease.
- **Collets are wear parts.** Replace one when bits start to slip, when the finish gets worse with no other cause, or if it has ever been tightened with no bit in it.

## The spoilboard and the electronics

- Re-surface the spoilboard when cut depth starts to vary across the table, or when it is too scarred to hold thin work flat. Each skim takes about 0.5 mm. Replace the board when the screw heads are getting close to the surface.
- Once a season, with the mains unplugged and after a five-minute wait, open the electronics box. Blow out the dust. Check every screw terminal with a screwdriver, because they loosen with heating and cooling. Check that the fans turn and their filters are clean.
- Look along each cable chain for cables with worn or cracked insulation. Replace a damaged cable at once. A motor wire that breaks while its driver is powered can destroy the driver.

> **Coastal Kerala and rust**
>
> Salt air and monsoon humidity rust bare steel quickly, and the rails and ball screws are bare bearing steel. If the machine will stand for more than a few days, wipe them with oil and put a cover over it. Wood dust left on a rail holds moisture against it, so cleaning is also rust prevention. A few bags of silica gel in the electronics box help too. Light surface rust comes off with oil and a nylon scouring pad. Never use sandpaper on a rail.

## Spares worth keeping

| Spare | Why |
| --- | --- |
| Bits you use most, two of each | A broken bit on a Sunday evening should not end the job. |
| A collet for each shank size | Cheap, and it wears. |
| One limit switch, one coupler | Small parts that stop the whole machine when they fail. |
| One stepper driver | The most likely electronic part to fail, and all four are the same. |
| Fuses, T-nuts, M4 and M5 bolts | Dropped ones are never found again. |
| Printed spares of the small mounts | Print them while the printer is set up. |
| Router brushes, if you use a trim router | They always wear out in the middle of a job. |

## The log

Keep one page per month: the date, hours run, what you greased, tightened or replaced, and your measured backlash and diagonals. A fault that grows slowly, such as backlash creeping from 0.03 to 0.08 mm, is invisible day to day and obvious in a log.

> ### Remember
>
> - Clean every session, oil weekly, grease and tighten monthly, re-surface each season.
> - A little grease, often. Wipe off the extra.
> - Pen marks on couplers and bolt heads show movement at a glance.
> - Log backlash and squareness. Trends tell you more than single readings.
> - In humid weather, oil the bare steel even when the machine is not used.

## Check yourself

1. Which is the best routine lubricant for rail blocks and ball nuts?
   - a) WD-40
   - b) A small amount of light lithium grease
   - c) Cooking oil

   Answer: b. WD-40 dissolves grease. Bearings need a proper grease or slideway oil in small quantities.

2. You draw a pen line across a coupler and its shaft. A week later the two halves of the line no longer meet. This means:
   - a) The pen was faulty
   - b) The coupler has slipped on the shaft and its clamp screw needs tightening
   - c) The motor is too strong

   Answer: b. A broken line is direct proof of slip, which shows up in the work as lost position.

3. Why write backlash measurements in a log?
   - a) It is a legal requirement
   - b) A slow increase over months shows that something is wearing or loosening before it spoils a job
   - c) To calculate the feed rate

   Answer: b. One reading says little. A rising trend tells you to go looking for the cause.

---

Previous: [Fault finding](https://cnc.rohu.in/lessons/troubleshooting.md) · Next: [Tool changing, from touch plate to ATC](https://cnc.rohu.in/lessons/tool-changing.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
