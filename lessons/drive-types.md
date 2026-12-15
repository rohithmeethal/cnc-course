# Ball screw against rack and pinion

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Mechanics, lesson 9 of 32. Level: core. About 8 minutes. Interactive version: https://cnc.rohu.in/lessons/drive-types/

There are four common ways to turn a motor's rotation into axis travel. Knowing all four explains why your machine differs from the ready-made routers you may have seen quoted.

> On the web page: Interactive: Four ways to move an axis. Pick a drive and compare.

## Why big commercial routers use rack and pinion

A 4 × 8 ft machine needs about 2.5 m of travel on its long axis. A ball screw that long would have to be thick and expensive to avoid whipping, and would still be limited in speed. A rack is just a toothed bar bolted to the frame. It can be any length, and the motor rides along with the gantry. So nearly all ready-made 1325 routers sold in India (1325 means a 1300 × 2500 mm table, the 4 × 8 ft size) use a rack with slanted teeth, called helical rack, on X and Y and a ball screw only on the short Z axis.

## Why ball screws suit a 1220 mm machine

- At 1400 mm long, a 16 mm screw is still within its comfortable speed range.
- A 5 mm lead gives large pushing force from a modest motor, with no gearbox. A rack moves the axis 60 to 100 mm per motor turn, so it needs a belt or gear reduction to get force and resolution back.
- Backlash is low without any adjustment.
- The screw is enclosed inside its nut. A rack is open to dust and needs regular cleaning and greasing.

|  | Ball screw (yours) | Rack and pinion |
| --- | --- | --- |
| Travel per motor turn | 5 mm | about 25 mm after a typical 3:1 or 4:1 reduction |
| Rapid speed | 3 to 5 m/min | 15 to 30 m/min |
| Positioning quality | Excellent | Good, depends on rack quality and pinion preload |
| Best for | Detail work, hard materials, accuracy | Sheet cutting at speed, long axes |

> **What this means for you**
>
> Your machine trades speed for precision and pushing force. It will cut a sheet of plywood more slowly than a rack-driven production router, and it will carve fine detail, inlays and aluminium better than most of them. For a learning and small-business machine that is a sensible trade.

> ### Remember
>
> - Ball screw: precise and strong, limited in length and speed.
> - Rack and pinion: any length, fast, a little less precise and more exposed to dust.
> - Belts are for light loads. Plain lead screws wear and waste torque.

## Check yourself

1. Why do most 4 × 8 ft routers use rack and pinion on their long axes?
   - a) Racks are more accurate than ball screws
   - b) A ball screw that long would whip and be slow and expensive
   - c) Racks need no lubrication

   Answer: b. Critical speed falls with the square of length. A rack has no such limit.

2. Which statement about your ball-screw machine is true?
   - a) It is faster than a rack machine
   - b) It gives high force and fine resolution without a gearbox
   - c) It cannot cut aluminium

   Answer: b. A 5 mm lead is a large built-in reduction: lots of push and 0.025 mm per full step directly from the motor.

---

Previous: [Stepper motors](https://cnc.rohu.in/lessons/steppers.md) · Next: [Precision, accuracy and backlash](https://cnc.rohu.in/lessons/precision.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
