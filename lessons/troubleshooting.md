# Fault finding

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 28 of 32. Level: core. About 10 minutes. Interactive version: https://cnc.rohu.in/lessons/troubleshooting/

Most faults on a DIY router come from a short list of causes. Check the cheap, likely things first.

> On the web page: Interactive: Fault finder. Choose what you see. Causes are listed with the most likely first.

### Cuts are the wrong size by the same amount every time

1. Bit diameter in CAM does not match the real bit. Measure the bit with calipers.
2. Toolpath is on the wrong side of the line (on-line instead of outside).
3. The error grows with the size of the part? Then it is the steps per mm. Run the calibration move and correct the setting.

### Position drifts during a job, and cuts shift sideways

1. Lost steps: feed rate or acceleration too high for the motor torque. Lower both by a third.
2. Driver current set too low, or driver overheating and cutting out.
3. A coupler clamp screw is loose, so the motor shaft slips inside it. Mark shaft and coupler with a pen line, run the job, and see if the lines still meet.
4. Electrical noise causing extra pulses: check shielding and keep signal wires away from the spindle cable.

### Circles come out slightly flat or oval

1. Backlash: check for a loose ball nut bracket, loose FM12 lock nut or a loose coupler.
2. One axis is miscalibrated compared with the other.
3. The gantry is not square to the Y axis: re-square it.

### Rectangles come out as parallelograms

1. Gantry racked: one Y side is ahead of the other. Square it, then home with a switch on each side.
2. Check the diagonals of the base frame as well.

### Wavy edge and a loud squeal (chatter)

1. Bit sticking out too far: push it deeper into the collet.
2. Cut too deep or too wide for the machine. Halve the depth per pass.
3. Something loose: a rail block bolt, a nut bracket or a printed part. Go round with a hex key.
4. Spindle speed too high for the feed: raise the feed or lower the rpm.

### Burn marks on the wood

1. Chip load too small: feed faster or lower the rpm.
2. Blunt bit. Carbide bits last long but not for ever, and MDF dulls them quickly.
3. The tool is pausing in the cut. Avoid dwells and sharp slow-downs in corners.

### A motor whines but does not turn, or stutters

1. One motor wire is loose or the coil pairs are mixed up. Check A+ A− and B+ B− with a multimeter.
2. Speed or acceleration too high: the motor stalls.
3. Mechanical binding: disconnect the coupler and turn the screw by hand. It should turn smoothly along the whole travel.

### The Z axis drops when the power goes off

1. Normal for a ball screw: it is so efficient that the weight of the spindle can turn it. Park Z on a block, or choose a Z motor with a brake.

### Depth of cut varies across the table

1. Spoilboard has not been surfaced, or has swollen with humidity. Surface it again.
2. Spindle not trammed: the bit is not at a right angle to the table.
3. Stock is not lying flat: add more hold-down in the middle.

### Homing fails or an axis homes the wrong way

1. The axis moves away from its switch: flip the homing direction setting for that axis ($23 on GRBL-family controllers).
2. It reaches the switch and carries on: the switch is not wired, or its signal is inverted. Watch the switch state on the sender screen while pressing it by hand.
3. It stops short with alarm 9: the maximum travel setting is smaller than the real travel.
4. It stops with alarm 8: the pull-off distance is too small to release the switch.

### The machine is in alarm as soon as it is switched on

1. Normal when homing is enabled: the controller wants to be homed. Press Home.
2. A limit switch is pressed, or one of its wires has come off. Normally-closed wiring reports a broken wire as a pressed switch.
3. The E-stop is still pressed.

### Bits keep breaking

1. Depth per pass too great for the bit. Start at half the bit diameter.
2. A rapid move through material: the safe height is too low or Z zero was set wrongly.
3. The work or a cut-out piece moved into the bit. Add tabs and hold-down.
4. Chips packing in a deep slot. Use an upcut bit, extraction, or widen the slot in two passes.
5. Too much stick-out, or a worn collet letting the bit wobble.

### The cut does not go all the way through, or goes too deep

1. Z zero was set on the wrong surface for this file: top of the stock against top of the spoilboard.
2. The sheet is thicker or thinner than the figure entered in CAM. Measure it.
3. The bit slipped up or down in the collet. Clean and tighten, or replace the collet.
4. Z lost steps on a fast plunge or a fast lift. Lower the Z speed and acceleration.

### Fuzzy or chipped edges

1. Wrong spiral for the face that matters: downcut for a clean top, upcut for a clean bottom, compression for both.
2. Blunt bit.
3. Feed too slow for the spindle speed, so the edge rubs.
4. Thin veneer lifting: put masking tape over the cut line, or leave 0.3 mm and take a finishing pass.

### The part comes loose before the job ends

1. No tabs, or tabs too thin. Use four or more, 6 mm wide and 2 mm thick, in plywood.
2. Hold-down only at the edges of a sheet that bows in the middle.
3. Tape and glue hold-down on a dusty or oily surface.

### The spindle will not start, or the VFD shows a fault

1. The VFD is set to take its start signal from its own keypad and not from the controller, or the other way round.
2. An overcurrent fault on start: the acceleration time in the VFD is too short. Set 3 to 5 seconds.
3. One of the three spindle wires is loose. Check with the power off and after a five-minute wait.
4. The controller has no spindle output configured, so M3 does nothing.

### Motors or drivers get very hot

1. Driver current set above the motor rating. Go one switch setting lower.
2. No idle current reduction: on most drivers one switch halves the current when the motor stands still. Turn it on.
3. No airflow in the electronics box. Add a fan.

### The sender will not connect

1. Wrong port or the wrong baud rate (115200 for GRBL-family boards).
2. A charge-only USB cable. Use a short data cable with ferrites.
3. Another program is already holding the port. Close it.
4. The board needs a driver installed on the computer for its USB chip.

### Random stops, alarms or lost connection when the spindle runs

1. Electrical noise. Use shielded cable for the spindle, earth the shield, fit ferrites on the USB cable.
2. Limit switches wired without shielding next to motor cables. Reroute them, and wire them normally closed.

## A method that works

1. **Can you repeat it?** Run the same file again in the air. If the fault appears in the same place every time, suspect the file or a mechanical tight spot. If it moves around, suspect electrical noise or something loose.
2. **Which axis?** Look at which way the part is wrong. A shift along Y only is a Y problem.
3. **Mechanical before electrical before software.** In practice the order of likelihood is: loose fastener, wrong feed or depth, wiring, settings, and only then a faulty component.
4. **Change one thing at a time** and test.

## Alarm numbers

When a GRBL-family controller locks itself it gives a number. Senders usually show the text too. These are the ones you will meet. Numbers 1 to 9 are the same on GRBL, grblHAL and FluidNC. Numbers from 10 up are grblHAL's.

| Alarm | Meaning | What to do |
| --- | --- | --- |
| 1 | A limit switch was hit while moving (hard limit) | Position is lost. Find out why it reached the switch, then home. If nothing was near a switch, suspect electrical noise on the switch wires. |
| 2 | A move would go past the end of travel (soft limit) | Position is still good. Unlock with `$X`. The work zero or the part is too close to the edge of the table. |
| 3 | Reset while moving | Position is lost. Home again. |
| 4, 5 | Probe fault: already touching before the start, or never touched | Check the clip and plate wiring. Start closer to the plate. |
| 6, 7 | Homing was interrupted | Home again. |
| 8 | Homing could not back off the switch | A switch is stuck or wired the wrong way round, or the pull-off distance is too small. |
| 9 | Homing never found a switch | A switch is not wired, the axis is homing in the wrong direction, or the maximum travel setting is too short. |
| 10 | E-stop is pressed | Release it and reset. |
| 11 | Homing is required before anything else | Run `$H`. |
| 12 | A limit switch is already pressed at start-up | Jog or push the axis off the switch. If none is pressed, a switch wire has come off: that is normally-closed wiring doing its job. |
| 14 | The spindle did not report reaching speed in time | Check the VFD and its signal wire. |
| 15 | Auto-squaring: the second Y switch was not found | One Y switch is not working, or the gantry is badly out of square. Check both switches by hand. |

## Error numbers

An error is milder than an alarm: the controller refused one line and stays ready. In the middle of a job the sender normally pauses.

| Error | Meaning | Usual cause |
| --- | --- | --- |
| 1, 2 | The line is not valid G-code | A damaged file, or noise on the USB cable. If it happens at random places, it is noise. |
| 9 | Commands are locked out | The controller is in alarm. Home or unlock first. |
| 10 | Soft limits need homing to be switched on | Enable homing before soft limits. |
| 15 | A jog would leave the machine travel | Nothing is wrong. You reached the edge. |
| 20 | Unsupported command | The wrong post-processor was used in CAM. |
| 22 | No feed rate has been set | The file has a G1 before any F word. Wrong post-processor, or a hand edit. |
| 33 | An arc does not add up | The arc's end point and centre do not agree. Usually a post-processor rounding problem: export arcs as short lines, or use the right post. |

*Your controller's own documentation has the full lists. These are the ones that come up in practice.*

Most faults never happen on a machine that is kept clean and tight. The routine for that is in the next lesson, [maintenance and care](https://cnc.rohu.in/lessons/maintenance.md).

> ### Remember
>
> - Loose fasteners cause more faults than everything else combined.
> - Repeatable fault: file or mechanics. Random fault: noise or looseness.
> - An alarm locks the machine and often means the position is lost. An error only rejects one line.

## Check yourself

1. A job loses position at a different place each time you run it. First suspect:
   - a) The G-code file
   - b) Electrical noise or something loose
   - c) The bit diameter setting

   Answer: b. A file error or a tight spot repeats at the same place. Random faults point to noise or looseness.

2. The sender shows Alarm 2 the moment you start a job. What does it mean?
   - a) A limit switch is broken
   - b) A move in the file would go past the end of travel, so the controller refused it
   - c) The spindle is too slow

   Answer: b. Alarm 2 is the soft limit. The part, as placed, does not fit inside the travel. Move the work zero or the stock.

3. A fault appears only when the spindle is running. First suspect:
   - a) The G-code file
   - b) Electrical noise from the spindle or its cable
   - c) The spoilboard

   Answer: b. A spindle and its cable are the strongest source of electrical noise on the machine.

---

Previous: [Safety](https://cnc.rohu.in/lessons/safety.md) · Next: [Maintenance and care](https://cnc.rohu.in/lessons/maintenance.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
