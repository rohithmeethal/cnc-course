# First power-up and calibration

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 24 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/setup/

The moment of truth, done in an order that finds mistakes while they are still harmless.

## Before any power

- Look over every terminal. No stray wire strands, no bare copper showing.
- Check with a multimeter that there is no connection between the supply's V+ and GND, and none between either and the frame.
- Set the driver switches for current and microstepping.
- Remove the bit from the spindle. Move every axis to the middle of its travel by turning the screws by hand, so there is room to go either way.

## Power-up in stages

> On the web page: Interactive: First power-up checklist.

- All mains wiring covered. Frame and supply case earthed
- Motors connected to drivers before power goes on
- Multimeter shows the expected DC voltage at each driver
- Driver current and microstep switches set
- Controller connects and reports its status
- Each axis jogs 10 mm in the right direction. If reversed, flip the direction setting, not the wires
- Both Y motors move the same way and the same distance
- Each limit switch changes state on screen when pressed by hand
- E-stop stops motion
- Homing completes on all axes
- Soft limits stop a jog at the end of travel

## The settings that describe your machine

The controller needs to be told what it is driving. In GRBL-family firmware these are numbered settings that start with a dollar sign. FluidNC keeps the same information in a text file, and LinuxCNC and Mach have their own configuration screens, but the quantities are the same everywhere.

> On the web page: Interactive: Settings calculator for your machine. GRBL-style settings worked out from the screw, the motor and your driver switches.

> **Where steps per mm comes from**
>
> It is not a magic number. It is three facts multiplied: 200 steps per motor turn, times your microstep setting, divided by the 5 mm the screw moves per turn. At 1/8 microstepping: 200 × 8 ÷ 5 = 320. If you ever change the driver switches, this setting must change with them.

## If an axis moves or homes the wrong way

Two different settings are involved, and beginners often change the wrong one.

| What you see | Setting to change (GRBL family) |
| --- | --- |
| Pressing X+ moves the carriage to the left | Direction invert, `$3`. It flips which way the motor turns for that axis. |
| Jogging is right, but homing sets off away from the switch | Homing direction invert, `$23`. It flips which end the axis looks for its switch. |
| One Y motor turns the opposite way to the other | Direction invert for that one motor. On grblHAL the second Y motor has its own bit in the "ganged direction invert" setting. Fix this before the gantry moves more than a few millimetres, because the two screws are fighting. |

FluidNC keeps the same choices in its configuration file under each axis and motor. Whatever the controller, never swap motor wires to fix direction.

> **Back up the settings**
>
> When the machine moves correctly, type `$$` in the sender, copy the whole list into a text file and keep it with a photo of the driver switches. Do it again after calibration.

## Tuning speed and acceleration

1. Start low: 2000 mm/min and 150 mm/s².
2. Jog an axis back and forth over its full travel. Raise the top speed in steps of 500 until the motor stalls: a sudden buzz and the axis stops.
3. Set the limit at about two thirds of the stall speed.
4. Do the same for acceleration, using short rapid back-and-forth moves.
5. Repeat for each axis. Y, with two motors and the whole gantry, will be the slowest. Z should be set conservatively because it lifts weight.

## Calibration

With ball screws, the calculated steps per mm will already be very close. Check it over the longest distance you can measure well, because a longer distance makes the measurement more sensitive.

1. Fit a V-bit. Lower it to just mark the spoilboard or a strip of tape.
2. Make a mark, jog exactly 1000 mm along the axis, make another mark.
3. Measure between the marks with the best steel rule or tape you have.
4. Enter the numbers below.

> On the web page: Interactive: Steps-per-mm correction. Command a long move, measure what really happened, get the corrected setting.

Then cut a test square, for example 100 × 100 mm in MDF, and measure it with calipers. If it is too small or too big by the same amount on both axes, the bit diameter entered in CAM is wrong, not the steps.

## Checking squareness and backlash

- **Squareness:** mark a 1000 × 1000 mm square and compare its diagonals.
- **Backlash:** the dial indicator test from [the precision lesson](https://cnc.rohu.in/lessons/precision.md), on each axis.
- **Circle test:** cut a 100 mm circle and measure it across at several angles. A true circle confirms both axes agree and backlash is small.

> ### Remember
>
> - Power up in stages and test one thing at a time.
> - Steps per mm = 200 × microsteps ÷ 5.
> - Find the stall point for speed and acceleration, then back off by a third.
> - Calibrate over a long distance. Check square with diagonals and round with a circle.

## Check yourself

1. Drivers are set to 1/16 microstepping on a 5 mm screw. Steps per mm should be:
   - a) 320
   - b) 640
   - c) 3200

   Answer: b. 200 × 16 ÷ 5 = 640.

2. An axis stalls at 4500 mm/min during testing. A sensible maximum rate setting is:
   - a) 4500
   - b) 4400
   - c) about 3000

   Answer: c. Leave roughly a third in reserve so that cutting loads and a warm motor do not cause lost steps.

3. A 100 mm test square measures 99.6 mm on both X and Y. The most likely cause is:
   - a) Steps per mm wrong on both axes by the same amount
   - b) The real bit is larger than the diameter entered in CAM
   - c) The gantry is racked

   Answer: b. A fixed error of the same size on both axes points to the tool diameter or toolpath side. A steps error would scale with distance.

---

Previous: [Assembly and squaring](https://cnc.rohu.in/lessons/assembly.md) · Next: [Your first job, start to finish](https://cnc.rohu.in/lessons/first-job.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
