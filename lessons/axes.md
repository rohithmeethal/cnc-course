# The three axes: X, Y and Z

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Start here, lesson 3 of 32. Level: basics. About 8 minutes. Interactive version: https://cnc.rohu.in/lessons/axes/

Every position the machine can reach is described by three numbers. Learn which direction is which and the rest of CNC reads like a map.

## Three names first

This lesson uses three names for the parts that move. The next lesson shows every part, so for now this is enough:

- The **gantry** is the bridge that spans the table from left to right.
- The **carriage** is the plate that slides along the gantry.
- The **spindle** is the motor on the carriage that spins the cutter, which is called the **bit**.

## Three directions at right angles

Stand at the front of the machine, where you will load material.

- **X** runs left to right. The carriage slides along the gantry.
- **Y** runs front to back. The whole gantry travels along the base.
- **Z** runs up and down. The spindle moves toward or away from the table.

Move the sliders and watch which parts of the machine travel for each axis. Moving an axis by hand like this, a little at a time, is called **jogging**. Notice that Y has to carry the gantry and everything on it, X carries only the carriage and Z axis, and Z carries only the spindle. Each axis rides on the one before it.

> On the web page: Interactive: Jog the machine. Move each axis and watch which parts travel.

## Plus and minus

Positive X is to the right, positive Y is away from you, positive Z is up. This is the same right-handed system used in maths and in every CAD program, which is why a drawing on your screen comes out the same way round on the table.

> **Why is Z negative when cutting?**
>
> By convention Z zero is the top surface of your material. Above the surface is positive, safe air. Below it is negative: inside the material. So `Z-3` means "3 mm deep". If you see a positive Z in a cutting move, something is wrong.

> **Is this naming the same on every machine?**
>
> The rule everyone shares is that Z is the spindle's own direction, up and down. For X and Y the usual convention on a gantry router is the one used here: X along the gantry, Y along the base. Some makers swap them, most often on long 4 × 8 ft machines. Nothing breaks if a machine is labelled the other way. What matters is that the controller, the CAM software and you all agree.

## Axes describe the tool, not the motors

Your machine has four motors but three axes. Y is so wide that it is driven from both sides, by two motors turning two ball screws together. They are one axis and must always move as one. The lesson on [dual Y motors and squaring](https://cnc.rohu.in/lessons/squaring.md) is about what happens when they do not.

## Coordinates

A position is written as three numbers, for example `X610 Y300 Z-5`: 610 mm to the right of zero, 300 mm back, 5 mm below the surface. Where zero is turns out to be something you choose for each job, and there are two zeros to know about, the machine's and the job's. The lesson on [homing and zero](https://cnc.rohu.in/lessons/homing.md) covers both.

| Axis | Direction | What moves | Travel | Driven by |
| --- | --- | --- | --- | --- |
| **X** | Left to right | Carriage on the gantry | 1220 mm | 1 motor, 1 × 1400 mm screw |
| **Y** | Front to back | The whole gantry | 1220 mm | 2 motors, 2 × 1400 mm screws |
| **Z** | Up and down | The spindle | about 130 mm | 1 motor, 1 × 300 mm screw |

> ### Remember
>
> - X is left-right, Y is front-back, Z is up-down.
> - Z0 is usually the top of the material, so cutting depths are negative Z.
> - Y uses two motors but is still one axis.

## Check yourself

1. You jog Y in the positive direction. What moves?
   - a) Only the spindle, upward
   - b) The carriage, to the right
   - c) The whole gantry, away from you

   Answer: c. Y carries the entire gantry along the base, and positive Y is toward the back.

2. A line of G-code says Z-6. Where is the tip of the bit?
   - a) 6 mm above the material
   - b) 6 mm below the top surface of the material
   - c) 6 mm from the left edge

   Answer: b. With Z zero on the top of the stock, negative Z is depth into the material.

3. Why does the Y axis have two motors?
   - a) The gantry is wide, so it is pushed from both ends to keep it square
   - b) One is a spare
   - c) One moves it forward and the other backward

   Answer: a. Driving only one end of a 1.5 m gantry would let the other end lag behind and twist.

---

Previous: [What a CNC router is](https://cnc.rohu.in/lessons/what-is-cnc.md) · Next: [A tour of your machine](https://cnc.rohu.in/lessons/tour.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
