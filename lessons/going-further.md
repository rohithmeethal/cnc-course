# Upgrades and going further

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Advanced, lesson 31 of 32. Level: advanced. About 10 minutes. Interactive version: https://cnc.rohu.in/lessons/going-further/

Once the machine cuts reliably, here is where extra money and effort pay back most, in rough order of value.

## Upgrades worth doing early

### Dust shoe and extraction

A brush skirt around the bit connected to a shop vacuum or dust collector. Better for your lungs, the rails and the cut. The single best quality-of-life upgrade.

### Touch plate and tool setter

Fast, repeatable Z zero and painless tool changes. See [tool changing](https://cnc.rohu.in/lessons/tool-changing.md).

### Fourth limit switch

One per Y motor, for a gantry that squares itself on every homing.

### Fence and hold-down grid

A machined corner fence and a grid of threaded inserts or T-track in the spoilboard. Setup time drops from minutes to seconds.

### Proper electronics enclosure

A metal box with a fan and filter, a mains switch, an E-stop contactor and labelled connectors. Reliability comes from here.

### Pendant or wireless jog control

Jog and zero while standing at the work rather than at the laptop.

## Bigger upgrades

### VFD spindle

If you started with a trim router, a 1.5 kW 65 mm spindle is the largest single improvement in cut quality, noise and endurance. See [the spindle lesson](https://cnc.rohu.in/lessons/spindles.md).

### Aluminium in place of printed parts

The designer rebuilt the smaller first HTMCNC with aluminium in place of the printed parts, and [wrote it up](https://cnc.rohu.in/lessons/welcome.md). You can also use the machine to make its own replacements: cut the plates from 10 to 12 mm aluminium with a single-flute bit, shallow passes and a little cutting fluid. Start with the parts that carry the most load: the gantry brackets and nut plates, then the Z axis plates, then the motor mounts.

### Closed-loop motors

A stepper with an encoder and a matching driver that corrects position errors and raises an alarm if it cannot keep up. No more silent lost steps, and usually higher usable speed. Worth it on Y first, where a lost step also racks the gantry.

### Rotary (fourth) axis

A motor-driven chuck and tailstock lying along the table. The work rotates under the bit, so you can carve table legs, columns and round signs. It needs a spare driver and a controller with a fourth axis that is not already used for the second Y motor.

### Laser module

A diode laser clamped beside the spindle engraves wood and cuts thin material using the same G-code. Needs eye protection rated for its wavelength, an enclosure, and a controller with a laser mode.

## Techniques to grow into

- **V-carve inlay.** A pocket and a matching plug, both cut with a V-bit, glue together into an inlay with no visible gap.
- **Two-sided machining.** Flip the part and carry on, using dowel pins in the spoilboard to keep both sides aligned.
- **Tiling.** Cutting something longer than 1220 mm by sliding the sheet along and re-registering on pins.
- **3D relief carving.** Rough with a flat end mill, finish with a ball nose at 8 to 10% stepover. Hours of machine time, striking results.
- **Aluminium.** Single-flute carbide, 0.5 to 1 mm depth, chip load 0.02 to 0.05 mm, lubricant mist or a drop of cutting fluid, and chips cleared so they are never cut twice.
- **Probing.** A touch probe in the spindle finds edges and hole centres and can map a warped surface so the engraving depth follows it.

## Where to keep learning

- The designer's build video and Onshape model for anything specific to this machine.
- The documentation wiki of whichever controller firmware you pick. They are thorough and kept current.
- Your own notebook of feeds, speeds and mistakes. It becomes the most valuable reference you own.

> ### Remember
>
> - Dust control, a tool setter and a fourth limit switch give the most for the least.
> - Replace printed parts with aluminium where the load is highest, and the machine can make them itself.
> - New techniques cost nothing but time. Take them one at a time.

---

Previous: [Tool changing, from touch plate to ATC](https://cnc.rohu.in/lessons/tool-changing.md) · Next: [Glossary and quick reference](https://cnc.rohu.in/lessons/glossary.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
