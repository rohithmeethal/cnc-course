# Limit switches, homing and zero

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Electronics and software, lesson 14 of 32. Level: core. About 11 minutes. Interactive version: https://cnc.rohu.in/lessons/homing/

When you switch on, the controller has no idea where the axes are. Homing gives it a fixed reference. Setting work zero tells it where your material is.

## Why homing exists

Steppers have no memory of position. At power-on the controller's counters all read zero, wherever the gantry happens to be standing. Homing fixes this: each axis drives to its limit switch, and the spot where the switch clicks becomes the reference for everything else, called machine zero. On your machine the switches are at the left end of the gantry (X), at the back of the left beam (Y) and beside the top of the Z slide (Z). From then on the controller knows the true position of everything.

> On the web page: Interactive: Homing and work zero. Run a homing cycle, then jog and set a work zero.

Run the homing cycle, then move the bit with the Jog X and Jog Y sliders, and press "Set work zero here". Watch the two sets of coordinates: machine position is always measured from the switches, work position from the zero you chose.

> **Why are the machine numbers negative?**
>
> Y homes at the back and Z homes at the top, so every place you can cut is in front of and below the switches. Counting from there, Y and Z are always zero or less. That is normal and nothing is wrong. Some controllers count X from its far end too, and show about −1217 at the left switch where the bench above shows 3. You rarely need these numbers. Your own work zero is the one you read all day.

## What homing gives you

- **Soft limits.** Knowing where the ends of travel are, the controller can refuse any move that would run past them. This prevents most crashes.
- **Recovery.** After a power cut or an E-stop, home again and your saved work zero is still valid. You can carry on with a job, or cut a second part in exactly the same place tomorrow.
- **A square gantry**, if each Y side has its own switch, as in the [previous lesson](https://cnc.rohu.in/lessons/squaring.md).
- **Fixed locations** such as a tool setter or a tool rack. They only work if machine coordinates mean the same thing every day.

## Two zeros

|  | Machine zero | Work zero |
| --- | --- | --- |
| Set by | The homing cycle and the switch positions | You, for each job |
| Where | A fixed corner of the machine: back left, bit raised | Usually the front-left corner and top surface of your material |
| Changes? | Never | Every time you load new stock |
| Stored as | Built into the machine | An offset called G54 (and G55 to G59 for more) |

Your G-code is written in work coordinates. That is why the same file cuts correctly wherever you clamp the stock, as long as you set work zero on it first.

## Setting work zero in practice

### X and Y

Jog until the centre of the bit is over the corner of the stock that your CAM file uses as its origin, then press "zero X" and "zero Y" in the sender. For sheet work it rarely needs to be closer than a millimetre, because you cut the part's outline anyway.

### Z

Z matters much more, because it sets the depth of every cut. Three ways, from simple to good:

1. **Paper.** Lower the bit in small steps onto a sheet of paper lying on the stock, sliding the paper back and forth. When the paper just starts to drag, you are about 0.1 mm above the surface. Zero Z there.
2. **Touch plate.** A metal plate of known thickness sits on the stock, wired to the controller's probe input, with a clip on the bit. The probe command lowers Z slowly until bit and plate make electrical contact, and the controller sets Z to the plate thickness. Accurate to a few hundredths, the same every time, and costs a few hundred rupees.
3. **Fixed tool setter.** For when you change bits during a job. Covered in [the tool changing lesson](https://cnc.rohu.in/lessons/tool-changing.md).

Try it below. Then untick the box and set zero again: forgetting the plate thickness is the classic touch plate mistake.

> On the web page: Interactive: Set Z zero. Lower the bit until it touches, tell the controller, then check with a 4 mm deep pocket.

> **Top of stock or top of spoilboard?**
>
> You can set Z zero on the top of the material or on the spoilboard under it. Top is natural for engraving and pockets, where depth from the surface matters. Spoilboard is better for cutting parts out of sheet, because the final pass then ends exactly at the table whatever the real sheet thickness is, and "18 mm" plywood is rarely 18.0 mm. Whichever you choose must match what you told the CAM software.

## Switch types

The kit's switches are simple mechanical micro-switches. They repeat within a few hundredths of a millimetre when approached slowly, which is plenty. Inductive proximity sensors are a common upgrade. They have no moving parts and are sealed against dust, and they need a 12 to 24 V supply and a metal target to sense.

> ### Remember
>
> - Home after every power-on. It takes twenty seconds and makes soft limits and saved zeros work.
> - Machine zero is fixed. Work zero is yours to set for every job.
> - Z zero must match what the CAM file assumes: top of stock or top of spoilboard.
> - A touch plate makes Z zero quick and repeatable.

## Check yourself

1. Why must the machine be homed after power-on?
   - a) To warm up the motors
   - b) Because the controller has no knowledge of where the axes are until they touch the switches
   - c) To sharpen the bit

   Answer: b. Steppers do not report position. Homing gives the count a true starting point.

2. What is G54?
   - a) The command to start the spindle
   - b) A stored offset from machine zero to your work zero
   - c) The maximum feed rate

   Answer: b. G54 is the first work coordinate system. G-code positions are measured from it.

3. You are cutting parts out of plywood that might be 17.4 or 18.3 mm thick. The safest Z zero is:
   - a) The top of the plywood
   - b) The top of the spoilboard
   - c) The top of the gantry

   Answer: b. Zeroing on the spoilboard makes the last pass end at the table surface regardless of sheet thickness.

---

Previous: [Wiring it up](https://cnc.rohu.in/lessons/wiring.md) · Next: [From drawing to toolpath: CAD and CAM](https://cnc.rohu.in/lessons/workflow.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
