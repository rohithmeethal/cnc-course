# Tool changing, from touch plate to ATC

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Advanced, lesson 30 of 32. Level: advanced. About 14 minutes. Interactive version: https://cnc.rohu.in/lessons/tool-changing/

Real jobs use more than one bit. There is a ladder of ways to change tools, from a spanner and a touch plate up to a spindle that swaps its own.

## The real problem is length, not swapping

Undoing a collet nut takes thirty seconds. The hard part is that the new bit sticks out a different amount from the old one. The controller's idea of where the tip is, the Z zero you set so carefully, is now wrong by the difference. Every level of tool changing is a different answer to one question: how does the machine learn the new tool's length?

> On the web page: Interactive: Tool length offset. Every bit sticks out a different amount. Measure it, or the machine cuts at the wrong depth.

Change tools with the measurement on, then untick the box and change again to see what the same program does when the controller is working from the old length.

## Level 1: manual change, re-zero on the work

The job is split into one G-code file per tool, or the program pauses at each `M6`. You swap the bit and set Z zero again on the stock with paper or a touch plate, then continue.

- **Needs:** nothing extra. A touch plate (a few hundred rupees) makes it quick.
- **Catch:** the surface you zeroed on must still exist. If the first tool machined it away, you need to plan a reference spot that stays untouched.

## Level 2: manual change with a fixed tool setter

A tool setter is a small, accurate switch bolted to a fixed place at the edge of the table. After each manual change the machine goes to it, touches off the new bit and works out the length difference by itself. You set Z zero on the work once, with the first tool, and never again in that job.

- **Needs:** a tool setter (roughly ₹1,500 to ₹6,000), a homed machine, and a controller with tool-change support. grblHAL, FluidNC, LinuxCNC and Mach can all do this.
- **Why it is the sweet spot for your machine:** it gives you nearly all the convenience of a tool changer for almost no money or weight. A bit change takes under a minute and cannot introduce a depth error.

## Level 3: quick-change with a standard spindle

Systems such as RapidChange ATC use a row of sockets that grip the ER collet nut. The spindle lowers into a socket and turns slowly in reverse to unscrew the nut and leave the tool behind, then moves to another socket and turns forward to screw a different tool on. A tool setter then measures it.

- **Needs:** a VFD spindle that the controller can run slowly in both directions (a trim router cannot do this), a spare collet and nut for every tool, and controller support. Plug-ins or macros exist for grblHAL and several other controllers.
- **Catch:** everything depends on the spindle arriving exactly over each socket, so it wants reliable homing and a rigid machine.

## Level 4: an ATC spindle

An automatic tool change spindle has a tapered socket in its nose and a spring-loaded gripper inside. Each bit lives permanently in its own tool holder (ISO20, ISO30 or BT30 taper). Compressed air releases the gripper. Springs clamp it. Because every bit stays in its holder, its length is measured once and stored in a tool table.

> On the web page: Interactive: Automatic tool change, step by step. An ATC spindle swaps its own tool holder at a rack on the edge of the table.

| You need | Why | Rough cost |
| --- | --- | --- |
| ATC spindle and VFD, 2.2 to 3 kW | The pneumatic drawbar is built in | ₹1.2 to ₹2.5 lakh |
| Tool holders and pull studs | One per tool | ₹1,500 to ₹3,500 each |
| Tool rack or carousel | Parks the holders | ₹10,000 upward, or home-made |
| Air compressor with dryer and filter, 6 to 7 bar | Releases the drawbar and blows the taper clean. Wet air ruins spindles, which matters in a humid climate | ₹15,000 to ₹40,000 |
| Solenoid valves and sensors | The controller must know: drawbar open? tool present? | ₹5,000 to ₹10,000 |
| A controller with tool tables and change logic | LinuxCNC, grblHAL, Mach4 and industrial controls | varies |

*Rough orientation only. Imported spindle prices move with exchange rates and duty.*

> **On your machine**
>
> An ATC spindle weighs 8 to 12 kg and is designed for a heavy steel or cast gantry. Your Z axis is 3D printed on 15 mm rails and carries a 2 to 3 kg router or spindle comfortably. Hanging 10 kg on it would wreck stiffness and risk the Z motor dropping the load. Treat a true ATC as something for a later, heavier machine, or after rebuilding the Z axis and gantry plates in aluminium. Level 2 is the right target for this build.

## Multi-spindle heads

Many production routers skip tool changing by carrying two to four separate spindles side by side on the Z axis, each with a different bit. Pneumatic cylinders push down whichever one is needed. The controller applies a stored X, Y and Z offset for each head.

- **Good:** a change takes one or two seconds, and the mechanism is simple and robust. Common on door and furniture machines that always use the same three or four tools.
- **Less good:** each extra spindle adds weight and takes away X travel, and you are limited to as many tools as you have spindles.

## Twin and multi-gantry machines

Some large machines have two gantries on the same pair of Y rails, each with its own head. They can work on two sheets at once, or one can drill while the other routes. Each gantry needs its own drives and the controller must stop them colliding. This is factory equipment: the cost and control complexity only pay back in high-volume production. It is useful to know the term because you will see it in catalogues.

## Which level, when

| Your situation | Go for |
| --- | --- |
| Learning, one or two tools per job | Level 1 with a touch plate |
| Regular jobs with three or four tools | Level 2: fixed tool setter |
| Small production, VFD spindle, well-tuned machine | Level 3: quick-change magazine |
| Daily production on a heavy machine | Level 4: ATC, or a multi-spindle head |

> ### Remember
>
> - Changing tools is easy. Knowing the new tool's length is the real problem.
> - A fixed tool setter solves it cheaply and suits this machine well.
> - True ATC needs a heavy spindle, compressed air, tool holders and a capable controller.
> - Multi-spindle and twin-gantry machines are production answers to the same problem.

## Check yourself

1. After swapping to a longer bit without re-measuring, a move to Z0 will:
   - a) Stop above the work
   - b) Drive the bit into the work by the difference in length
   - c) Be unaffected

   Answer: b. The controller still positions the spindle for the old, shorter bit, so the longer one goes too deep.

2. What does a fixed tool setter give you?
   - a) Automatic bit swapping
   - b) Automatic measurement of each new tool's length, so Z zero stays valid
   - c) Higher spindle speed

   Answer: b. You still swap by hand, but the machine measures the new length and corrects for it.

3. Why is a true ATC spindle a poor fit for this machine as built?
   - a) It is too slow
   - b) It weighs 8 to 12 kg, far more than the printed Z axis is designed to carry
   - c) It cannot cut wood

   Answer: b. The mass alone would overwhelm the Z axis stiffness, before counting the compressor and tool rack.

---

Previous: [Maintenance and care](https://cnc.rohu.in/lessons/maintenance.md) · Next: [Upgrades and going further](https://cnc.rohu.in/lessons/going-further.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
