# What a CNC router is

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Start here, lesson 2 of 32. Level: basics. About 8 minutes. Interactive version: https://cnc.rohu.in/lessons/what-is-cnc/

A CNC router is a machine that moves a spinning cutter along a path a computer gives it. That is the whole idea. Everything else is detail about doing it accurately.

## Three letters

**CNC** stands for computer numerical control. "Numerical" is the important word. The machine does not understand shapes. It understands numbers: go to this position, at this speed. A circle, to a CNC, is a few hundred tiny moves described by coordinates.

A **router** is a high-speed cutting motor, the same kind a carpenter holds by hand to round the edge of a table. Bolt one to a frame that can move it precisely in three directions, and you have a CNC router.

> **Why bother?**
>
> By hand, you can cut one curved chair leg well if you are skilled. A CNC cuts the fortieth one exactly like the first, and it does not care whether the shape is a straight line or your signature. The skill moves from your hands to your preparation.

## Subtractive, not additive

A 3D printer starts with nothing and adds plastic. A CNC router starts with a sheet or block and removes everything that is not the part. That is called subtractive manufacturing. It means the machine has to push a cutter through solid material, and the material pushes back. Keep that in mind: most of the design of your machine is about resisting that push.

## The chain from idea to chips

Nine things have to happen between you imagining a part and holding it. Each later lesson opens up one or two of these.

> On the web page: Interactive: From idea to chips. Follow the arrows. Click a stage to read what happens there.

## What your machine can do

| It is good at | It can do, with care | It is not meant for |
| --- | --- | --- |
| Plywood, MDF, solid wood, acrylic, PVC foam board, ACP sheet. Cutting shapes from sheets up to 1220 × 1220 mm, signs, lettering, furniture parts, 3D reliefs. | Aluminium plate with shallow passes, a suitable bit and patience. Engraving brass. | Steel. Heavy production runs. Anything needing accuracy of a hundredth of a millimetre. |

A full plywood sheet in India is 2440 × 1220 mm (8 × 4 ft). Your work area takes half a sheet at a time.

> ### Remember
>
> - CNC means a computer positions the tool using numbers.
> - A router cuts material away. The material pushes back, so stiffness matters.
> - The chain is: design, toolpath, G-code, controller, drivers, motors, screws, cutter.

## Check yourself

1. What does the controller on the machine actually read?
   - a) The 3D model of your part
   - b) A text file of G-code, one move per line
   - c) A photograph of the drawing

   Answer: b. CAM software converts the design into G-code. The controller only ever sees that list of numbered moves.

2. Why is a CNC router called a subtractive machine?
   - a) It removes material from a larger piece
   - b) It subtracts numbers to find its position
   - c) It uses less electricity than a printer

   Answer: a. It starts with stock and cuts away what is not the part, the opposite of a 3D printer.

3. Which job is outside what this machine is for?
   - a) Cutting a cabinet side from 18 mm plywood
   - b) Carving a wooden sign
   - c) Milling a steel gear

   Answer: c. Steel needs far more stiffness and force than an aluminium-extrusion router can give.

---

Previous: [How this course works](https://cnc.rohu.in/lessons/welcome.md) · Next: [The three axes: X, Y and Z](https://cnc.rohu.in/lessons/axes.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
