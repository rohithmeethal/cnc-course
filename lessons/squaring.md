# Dual Y motors, squaring and racking

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Mechanics, lesson 11 of 32. Level: core. About 11 minutes. Interactive version: https://cnc.rohu.in/lessons/squaring/

Your gantry is driven by two separate screws that have no mechanical link between them. Keeping them in step is what keeps your rectangles rectangular.

## What racking is

Push one end of a long gantry and the other end lags behind. The gantry pivots slightly and is no longer at 90° to the Y axis. That is racking. A machine driven from one side only does it under every cutting load, which is why wide machines are driven from both sides.

On your machine each side has its own motor and screw. Mechanically that is very stiff. But nothing forces the two sides to be at the same position. If one motor is 2 mm ahead when the power comes on, it stays 2 mm ahead all day.

> On the web page: Interactive: Gantry racking. The two Y screws are only linked by electronics. Put one side ahead of the other.

## How the two sides get out of step

- **At power-on.** A stepper with no power can be turned by hand. When power arrives, each motor snaps to its nearest full-step position, and the two sides may snap in different directions.
- **Lost steps on one side.** One motor stalls briefly, for example because a clamp was in the way, and the other does not.
- **Someone leaning on one end** of the gantry while the drivers are off.

## Squaring the gantry

### By hand, with hard stops

With the drivers switched off, push the gantry toward one end until both ends touch fixed stops that you have set at exactly the same position on each beam. Power up while holding it there. The gantry now starts square. This is simple and works with any controller, but you have to remember to do it.

### Automatically, with a switch on each side

Give each Y motor its own driver output on the controller and its own limit switch. During homing the controller drives both sides toward the switches. When one side's switch clicks, that motor stops while the other keeps going until its own switch clicks. The gantry is pulled square on every homing cycle. Press "Home with a switch on each side" in the bench above to watch it.

> **On your machine**
>
> The kit has three limit switches: one each for X, Y and Z. The Y one sits at the back of the left beam. For automatic squaring you need a fourth at the back of the right beam, and a controller that can drive the two Y motors independently. grblHAL, FluidNC and LinuxCNC all can. Classic 3-axis GRBL cannot: it sends one signal to both Y drivers. A switch costs under ₹100, so plan for four.

## Setting the switches so "square" is truly square

Auto-squaring makes the gantry line up with the two switches. If one switch sits 1 mm further back than the other, the gantry will be squared 1 mm crooked every time, very repeatably. So the switch positions have to be tuned once:

1. Home the machine.
2. Cut or mark the corners of the largest rectangle that fits, for example 1000 × 1000 mm, with a V-bit just touching the surface.
3. Measure both diagonals with a steel tape.
4. If they are equal, the gantry is square. If not, move one Y switch (or change its offset setting in the controller) and repeat.

> **Why diagonals?**
>
> A rectangle and a parallelogram can have identical sides. Only their diagonals differ. For a 1 m square, a diagonal difference of 1 mm means the gantry is out by about 0.7 mm per metre. A tape measure can see that easily, so this method is more sensitive than any square you own.

## The frame has to be square too

Squaring the gantry assumes the two Y rails are parallel and the base is not a parallelogram itself. That is done once at assembly, again by matching diagonals, and is covered in [the assembly lesson](https://cnc.rohu.in/lessons/assembly.md).

> ### Remember
>
> - Two Y motors are linked only by the controller. They can start out of step.
> - A racked gantry turns rectangles into parallelograms.
> - Best cure: one switch and one driver output per Y motor, squared on every homing.
> - Check squareness by comparing diagonals.

## Check yourself

1. The right Y motor is 3 mm ahead of the left. What happens to a rectangle you cut?
   - a) It comes out smaller
   - b) It comes out as a parallelogram
   - c) Nothing, the controller corrects it

   Answer: b. X moves follow the skewed gantry while Y moves follow the straight screws, so the corners are no longer 90°.

2. What does automatic squaring need?
   - a) A stronger power supply
   - b) A separate driver output and a separate limit switch for each Y motor
   - c) A belt joining the two screws

   Answer: b. The controller must be able to stop one side while the other keeps moving to its own switch.

3. How do you check a large rectangle is truly square?
   - a) Measure all four sides
   - b) Measure both diagonals and compare them
   - c) Look along the edge by eye

   Answer: b. A parallelogram can have correct sides. Equal diagonals prove the corners are 90°.

---

Previous: [Precision, accuracy and backlash](https://cnc.rohu.in/lessons/precision.md) · Next: [Controller, drivers and power supply](https://cnc.rohu.in/lessons/controllers.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
