# Glossary and quick reference

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Advanced, lesson 32 of 32. Level: basics. About 5 minutes. Interactive version: https://cnc.rohu.in/lessons/glossary/

Every term used in the course in one place, plus the handful of numbers worth knowing by heart.

## Your machine in numbers

|  |  |
| --- | --- |
| Work area | 1220 × 1220 mm, Z travel about 130 mm |
| Free height under a raised bit | about 105 mm with a normal bit fitted |
| Home corner | back left, bit raised |
| Screw lead | 5 mm per turn (SFU1605) |
| Motor | 200 steps per turn, 3 A per phase |
| Travel per full step | 0.025 mm |
| Steps per mm | 40 × microsteps: 160 at 1/4, 320 at 1/8, 640 at 1/16 |
| Rails | HGR15, 12 blocks |
| Bolts | M5 into T-nuts for brackets, M4 for rails and blocks |
| Pulse rate at 3000 mm/min, 1/8 microstep | 16 kHz |
| Grease | Lithium, NLGI 1 or 2, monthly |
| Typical supply | 36 V DC, 10 A |
| Chip load | feed ÷ (rpm × flutes) |
| Starting point in plywood, 6 mm 2-flute | 12,000 to 14,000 rpm, 2000 to 2800 mm/min, 3 mm per pass |

## Where each reference table is

| You need | Go to |
| --- | --- |
| What is in the kit, and how to read part names | [A tour of your machine](https://cnc.rohu.in/lessons/tour.md) |
| Tools, bolt sizes, T-nuts, print settings | [Tools, bolts and printed parts](https://cnc.rohu.in/lessons/toolkit.md) |
| Controller, driver and power supply choices | [Controller, drivers and power supply](https://cnc.rohu.in/lessons/controllers.md) |
| Driver terminals, wire sizes, switch wiring | [Wiring it up](https://cnc.rohu.in/lessons/wiring.md) |
| G-code words | [G-code, line by line](https://cnc.rohu.in/lessons/gcode.md) |
| Chip load calculator | [Feeds and speeds](https://cnc.rohu.in/lessons/feeds.md) |
| Bit, speed, feed and depth for each material | [Materials and starting settings](https://cnc.rohu.in/lessons/materials.md) |
| VFD settings for a first run | [Trim router or VFD spindle](https://cnc.rohu.in/lessons/spindles.md) |
| Controller settings and calibration | [First power-up and calibration](https://cnc.rohu.in/lessons/setup.md) |
| Start-up and shut-down routines, sender commands, recovering a job | [Running the machine day to day](https://cnc.rohu.in/lessons/daily-use.md) |
| Fault finder, alarm and error numbers | [Fault finding](https://cnc.rohu.in/lessons/troubleshooting.md) |
| Maintenance schedule, lubrication, spares | [Maintenance and care](https://cnc.rohu.in/lessons/maintenance.md) |

## Every term

These are the same explanations that appear when you tap a dotted word in a lesson.

- **Acceleration**: How quickly an axis is allowed to change speed, in mm/s². Too high and motors lose steps in corners.
- **Accuracy**: How close the real position is to the position that was asked for.
- **ACP**: Aluminium composite panel: two thin aluminium skins with a plastic core. Common sign-board material.
- **Air cut**: Running a program with Z raised above the work, so you can watch the path without cutting anything.
- **Alarm**: The controller has stopped and locked itself because something is wrong, for example a limit switch was hit. It must be cleared before the machine will move again.
- **Angular contact bearing**: A ball bearing built to take force along the shaft as well as across it. Used in pairs at the fixed end of each ball screw.
- **Anodised**: Aluminium with a hard, thin oxide coating. It resists corrosion but does not conduct electricity well.
- **ATC**: Automatic tool changer. A spindle that can release and grip tool holders by itself, plus a rack of holders.
- **AWG**: American wire gauge. A wire thickness number: a smaller number is a thicker wire. 18 AWG is about 0.8 mm², 22 AWG about 0.3 mm².
- **Axis**: One direction of controlled movement: X, Y or Z.
- **Back to back**: Two angular contact bearings mounted facing opposite ways, so that one takes the push along a shaft and the other takes the pull.
- **Backlash**: Lost motion when an axis reverses direction, caused by a small gap somewhere in the drive.
- **Ball nose**: A bit with a rounded, half-ball tip. Used for 3D carving.
- **Ball nut**: The nut of a ball screw. It is bolted to the part that has to move.
- **Ball screw**: A screw and nut with steel balls rolling between them. Turns rotation into precise straight motion.
- **Bit**: The cutting tool held in the spindle. Also called a cutter, a tool or an end mill.
- **CAD**: Computer-aided design. Drawing the part.
- **CAM**: Computer-aided manufacturing. Turning the drawing into toolpaths and G-code.
- **Carbide**: A very hard, brittle material used for the cutting edges of router bits. It stays sharp far longer than steel and chips if dropped.
- **Carriage**: The plate that slides along the gantry on the X rails and carries the Z axis.
- **Chatter**: Vibration between bit and work during a cut. It squeals, leaves a rippled surface and breaks bits.
- **Chip load**: The thickness of material each cutting edge removes per turn. Feed ÷ (rpm × flutes).
- **Chips**: The small pieces of material the bit cuts away. Good chips look like flakes or curls, not dust.
- **Climb cut**: Cutting with the edge of the bit moving the same way as the feed. Cleaner on a rigid machine, grabby on a loose one.
- **Closed loop**: A motor system with a sensor that checks the motor really moved, and corrects or raises an alarm if it did not.
- **Collet**: The split sleeve that grips the bit's shank inside the spindle nose. It must match the shank diameter exactly.
- **Compression bit**: A bit whose lower part cuts upward and upper part cuts downward, so both faces of a sheet stay clean.
- **Contactor**: A heavy-duty relay: a switch worked by a small electric signal that can turn a large load on and off.
- **Controller**: The small computer on the machine that reads G-code and generates step pulses.
- **Conventional cut**: Cutting with the bit's edge moving against the feed. Gentler on a light machine.
- **Corner bracket**: A small cast right-angle piece that bolts two extrusions together at 90°.
- **Coupler**: The clamp that joins a motor shaft to a ball screw.
- **Critical speed**: The turning speed at which a long screw starts to bow and whip. It sets the top speed of long ball screws.
- **DC**: Direct current: steady electricity that flows one way, like from a battery. Mains is AC, which reverses 50 times a second.
- **Deflection**: How far something bends under load.
- **Depth of cut**: How deep the bit goes in one pass.
- **Dial indicator**: A gauge with a spring plunger and a needle. It shows movements as small as 0.01 mm.
- **DIP switches**: The row of tiny on/off switches on a driver that set motor current and microstepping.
- **Dog bone**: A small round notch cut at an inside corner so a square-cornered part can fit into it.
- **Downcut**: A bit whose spiral pushes chips and the top fibres downward. Leaves a clean top edge.
- **Driver**: The electronic module that feeds current to one stepper motor in response to step and direction pulses.
- **Dummy rail**: The plastic strip a new rail block is shipped on. It keeps the balls in until the block is slid onto the real rail.
- **Dust shoe**: A brush skirt around the bit, connected to a vacuum hose, that catches dust where it is made.
- **Earth**: A wire that connects metal parts to the ground terminal of the building wiring, so a fault trips the breaker instead of shocking you.
- **End mill**: A router bit that cuts on its sides as well as its tip.
- **ER collet**: The standard collet family used by spindles. ER11 holds shanks up to 7 mm, ER16 up to 10 mm, ER20 up to 13 mm.
- **E-stop**: Emergency stop: a red mushroom button that halts the machine at once.
- **Extrusion**: Aluminium bar with T-shaped slots along its faces. The number gives its cross-section: 2080 means 20 × 80 mm.
- **Feed hold**: A pause button in the sender. Motion slows to a clean stop and can be resumed without losing position.
- **Feed override**: A control in the sender that speeds up or slows down the programmed feed rate while the job runs.
- **Feed rate**: How fast the tool moves through the material, in mm per minute.
- **Ferrule**: A small metal sleeve crimped onto the end of a stranded wire so that a screw terminal holds every strand.
- **Firmware**: The program that runs inside the controller board, such as GRBL, grblHAL or FluidNC.
- **Fixed end**: The end of a ball screw held by a pair of bearings so it cannot move lengthwise. On this machine it is the motor end.
- **Flange**: A flat rim. On an I-beam, the flat top and bottom. On a ball nut, the round plate with bolt holes.
- **Floating end**: The end of a ball screw held by one bearing that lets it slide lengthwise as it warms up.
- **Flute**: A cutting edge and the groove beside it that carries chips away.
- **Force loop**: The closed path the cutting force takes: bit, spindle, Z axis, gantry, base, table, work, and back to the bit.
- **Full step**: The basic step of a stepper motor: 1.8°, so 200 to a turn.
- **Gantry**: The bridge that spans the table and travels along Y. It carries the X and Z axes.
- **G-code**: The text language CNC machines read. One move per line.
- **G54**: The first stored work coordinate system: where your work zero is, relative to machine zero.
- **GRBL**: Popular free firmware for hobby CNC controllers. grblHAL and FluidNC are its 32-bit descendants.
- **Grease nipple**: A small one-way valve on a rail block or ball nut. A grease gun pushes grease in through it.
- **Hard limits**: A controller setting that stops everything the moment a limit switch is touched during normal running.
- **Hex key**: An L-shaped six-sided key, also called an Allen key, for socket-head bolts.
- **HGR15**: The rail type on this machine: a heavy-load profile rail 15 mm wide. Its matching blocks are HGH15.
- **Homing**: Driving each axis to its switch so the controller learns where the machine is.
- **I-beam**: A beam shaped like a capital I: flat top and bottom joined by an upright middle. Stiff for its weight.
- **Jog**: Moving an axis by hand using the keyboard, the screen or a pendant.
- **Kerf**: The width of the slot a bit leaves.
- **kHz**: Kilohertz: thousands of times per second. 30 kHz means 30,000 pulses a second.
- **Lead**: How far a screw's nut travels in one turn. 5 mm on SFU1605.
- **Lead-in**: A short extra move that brings the bit into the cut gently, along a slope or an arc.
- **Lead screw**: A plain screw and nut that slide against each other, with no balls. Cheaper than a ball screw, with more friction and play.
- **Limit switch**: A switch at the end of an axis, used for homing and to stop over-travel.
- **Linear rail**: A hardened steel track with a ball-bearing block riding on it. Guides motion in one straight line.
- **Lock nut**: A nut that clamps the fixed-end bearings onto the ball screw. On this machine it is the FM12 nut.
- **Lost steps**: Steps the controller sent but the motor did not make, because it stalled or skipped. Every position after that is off.
- **Machine zero**: The fixed origin found by homing.
- **MCB**: Miniature circuit breaker. It trips when too much current flows, protecting the wiring from overload and short circuits.
- **MDF**: Medium density fibreboard: wood fibres and resin pressed into a flat, even sheet.
- **Microstepping**: Dividing each motor step into smaller parts for smoother, quieter motion.
- **Modal**: A G-code command that stays in force on later lines until another command replaces it.
- **NEMA 23**: A motor size standard: a 57 mm square mounting face.
- **Normally closed**: A switch contact that passes current when untouched and breaks it when pressed. Written NC.
- **Normally open**: A switch contact that passes no current until it is pressed. Written NO.
- **Nut housing**: The printed block that holds a ball nut and passes its push to the part that has to move.
- **O-flute**: A bit with a single, wide, polished flute. It makes big chips and is used for plastics and aluminium.
- **Onion skin**: A very thin layer left at the bottom of a cut-out so the part stays in the sheet. It is cut with a knife afterwards.
- **Open loop**: A system that sends commands without checking the result. Ordinary steppers are open loop: nothing measures where they really are.
- **Pendant**: A handheld remote for jogging the machine and setting zero.
- **Plunge**: Moving the bit straight down into the material.
- **Pocket**: A flat-bottomed recess cut to a set depth, or the toolpath that makes one.
- **Post-processor**: The part of CAM that writes G-code in the dialect your controller understands.
- **Power supply**: The box that turns mains into the low DC voltage the drivers use. Often written PSU.
- **Preload**: A slight built-in squeeze on the balls of a rail block, ball nut or bearing pair, so there is no free play.
- **Probe**: An input on the controller that senses the moment the tool touches a plate or a switch. Used for setting Z zero and measuring tools.
- **Profile cut**: A toolpath that follows an outline, to cut a part out or cut a hole.
- **Pull-off**: The short move away from a limit switch after homing, so the switch is released.
- **Rack and pinion**: A drive made of a toothed bar (the rack) and a small gear on the motor (the pinion) that walks along it.
- **Racking**: A gantry going out of square because one side is ahead of the other.
- **Ramp**: Entering the material on a slope instead of plunging straight down.
- **Rapid**: A fast positioning move with the bit out of the material (G0).
- **RCCB**: Residual current circuit breaker. It trips when current leaks to earth, for example through a person. Also sold as RCD or ELCB.
- **Repeatability**: How closely the machine returns to the same spot every time.
- **Resolution**: The smallest move the controller can ask for.
- **Resonance**: A speed at which a stepper motor shakes in time with its own steps. It gets rough and loud there and can lose steps. Microstepping smooths it out.
- **RMS**: The steady, heating value of a current that rises and falls. For a stepper driver it is about 0.7 of the peak value.
- **rpm**: Revolutions per minute: how many full turns in one minute.
- **Runout**: Wobble of the bit as it spins. It makes cuts wider than the bit and wears one edge faster.
- **Safe height**: The Z height the bit lifts to for rapid moves between cuts. It must clear the work and the clamps.
- **Sender**: The program on your computer that connects to the controller, lets you jog and set zero, and feeds it the G-code file.
- **Servo**: A motor with a built-in sensor that reports where it is, so the drive can correct any error. Stronger and faster than a stepper, and dearer.
- **SFU1605**: The ball screw type on this machine: 16 mm diameter, 5 mm travel per turn.
- **Shank**: The plain round part of a bit that the collet grips.
- **Shielded cable**: Cable with a foil or braid wrapped around its wires to keep electrical noise in or out.
- **Shim**: A thin strip of metal or foil slipped into a joint to adjust its angle or height slightly.
- **Soft limits**: Travel limits enforced by the controller using its knowledge of position after homing.
- **Spindle**: The motor that spins the bit. In this course the word also covers a trim router used for the same job.
- **Spoilboard**: A sacrificial sheet on the table that the bit may cut into.
- **Stall**: A motor that stops turning because it was asked for more force than it has.
- **Stepover**: How far the bit moves sideways between neighbouring passes, as a percentage of its diameter.
- **Stepper motor**: A motor that turns in fixed steps, 200 per turn on this machine.
- **Steps per mm**: The controller setting that says how many step pulses move an axis one millimetre. 320 at 1/8 microstepping on this machine.
- **Stick-out**: How far the bit projects below the collet. Shorter is stiffer.
- **Stiffness**: Resistance to bending. Not the same as strength, which is resistance to breaking.
- **Stock**: The piece of raw material you cut the part from.
- **Surfacing**: Skimming a wide flat area with a large bit so it becomes flat and parallel to the machine's motion.
- **Tabs**: Small bridges of material left uncut so a part stays attached to the sheet until you break it free.
- **Taper**: A cone-shaped fit. Pushing the two parts together along the axis centres them and grips them, as in a collet or a tool holder.
- **Thread locker**: A liquid put on bolt threads that sets and stops the bolt shaking loose. The blue, medium-strength kind can still be undone with hand tools.
- **Thrust**: Force along the length of a shaft, pushing or pulling it endways.
- **T-nut**: A small nut shaped to sit inside the slot of an extrusion. A bolt through a bracket screws into it and clamps the bracket to the bar.
- **Tool holder**: On an ATC spindle, the tapered carrier that a bit lives in permanently.
- **Tool length offset**: The stored difference in length between tools, so depth stays right after a change.
- **Tool setter**: A small, accurate switch at a fixed spot on the table. The machine touches each new bit on it to measure its length.
- **Toolpath**: The route the centre of the bit follows.
- **Torque**: Turning force: how hard a motor can twist its shaft.
- **Touch plate**: A metal plate of known thickness used to set Z zero electrically.
- **Tramming**: Adjusting the spindle so the bit is exactly at right angles to the table.
- **T-slot**: The T-shaped groove that runs along each face of an extrusion. T-nuts slide and lock in it.
- **Upcut**: A bit whose spiral pulls chips upward and out of the cut. Clears chips well but can fray the top edge.
- **V-bit**: A bit with a pointed, V-shaped tip. Used for lettering, engraving and chamfers.
- **V-carve**: A toolpath in which a V-bit varies its depth to vary the width of the cut. Gives sharp inside corners in letters.
- **VFD**: Variable frequency drive. The box that powers a spindle and sets its speed.
- **Web**: The upright middle part of an I-beam that joins the top and bottom flanges.
- **Whip**: A long screw bowing outward and skipping like a rope when it is spun too fast.
- **Work area**: The largest rectangle the bit can reach: 1220 × 1220 mm on this machine.
- **Work zero**: The origin of your job, set by you on the stock.

---

Previous: [Upgrades and going further](https://cnc.rohu.in/lessons/going-further.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
