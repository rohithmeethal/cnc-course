# Spoilboard and holding the work

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Cutting, lesson 21 of 32. Level: core. About 11 minutes. Interactive version: https://cnc.rohu.in/lessons/spoilboard/

The table under your work is a consumable part of the machine, and holding the work still is half of getting a good cut.

## What the spoilboard is for

- **To be cut into.** To cut a part free from a sheet, the bit has to go slightly past the bottom of the sheet, by 0.2 to 0.5 mm. It needs something harmless to go into. The spoilboard is "spoiled" a little on every job, and that is its purpose.
- **To be flat relative to the machine.** More on this below. It is the important one.
- **To hold things down.** You can drive screws into it, bolt clamps to it or stick things to it.

MDF is the standard material: cheap, flat, the same all the way through, and easy to machine. On your machine there are two sheets of about 18 mm. The lower one, the base board, is screwed to the four 2040 cross members and stays for good. The upper one is the spoilboard proper. When it is worn thin you replace only that. The maker's drawing has a grid of holes 75 mm apart in it for clamps.

## Surfacing: making the table true

However carefully you build, the table will not be perfectly parallel to the path the gantry travels. One corner will be half a millimetre high, the MDF will have a slight bow. The fix is neat: let the machine cut its own table. A wide surfacing bit skims the whole spoilboard at one fixed Z height. Whatever shape the table had, its top is now exactly parallel to the machine's motion.

> On the web page: Interactive: Why you surface the spoilboard. The bit always travels in a straight line set by the rails, whatever the table does.

> **Parallel, not level**
>
> It does not matter whether the table is level with the floor. What matters is that the distance from the bit to the table is the same everywhere. Surfacing guarantees that by definition, because the bit made the surface.

### How to do it

1. Sink every screw holding the spoilboard at least 6 mm below the surface. Check twice.
2. Fit a surfacing bit (22 to 38 mm). Set Z zero on the highest part of the board.
3. Run a facing toolpath over the whole reachable area: 0.3 to 0.5 mm deep, stepover 40 to 60% of the bit, around 2000 mm/min at 12,000 to 14,000 rpm.
4. Pencil squiggles all over the board first. When every pencil mark is gone, the board is flat.

If the bit leaves fine ridges between passes, the spindle is leaning slightly. That is a tramming job, covered in [assembly and squaring](https://cnc.rohu.in/lessons/assembly.md).

> **On your machine, in Kerala**
>
> MDF absorbs moisture from humid air and swells, mostly at exposed edges and unevenly. Expect to re-surface at the start of the monsoon and again when it ends. Sealing the edges and underside with a coat of sanding sealer or diluted wood glue slows it down. Many builders use two layers: a fixed base board with threaded inserts, and a thin replaceable top sheet that takes the cuts.

## Holding the work

The cutter pushes sideways and, with an upcut bit, pulls upward. If the work moves even slightly, the part is scrap and the bit may snap. Options, from simplest:

### Screws

Screw the stock straight into the spoilboard through the waste areas. Fast, strong, free. Keep them well away from the toolpath. Brass screws are kinder to a bit that finds one.

### Clamps and T-track

Aluminium T-track let into the spoilboard, or a grid of threaded inserts, with step clamps or cam clamps. Reusable and quick. Make sure the safe height clears the clamps.

### Tape and glue

Masking tape on the spoilboard, masking tape on the work, superglue between the tapes. Holds thin, small or awkward parts flat with nothing in the bit's way. Peels off clean.

### Double-sided tape

Quick for small flat parts and plastics. Hold varies with dust and temperature.

### Tabs and onion skin

Not hold-downs, but they keep cut-out parts attached: small uncut bridges, or a 0.2 mm skin left at the bottom to cut with a knife afterwards.

### Vacuum table

Suction through a porous board holds full sheets instantly. The industrial answer, and it needs a large, power-hungry blower. An upgrade for later.

## A fence saves time

Screw two straight strips along the left and front edges of the spoilboard, then have the machine trim their inner faces. They are now exactly parallel to X and Y. Push any sheet into that corner and it is aligned to the machine, with its corner at a known position.

> ### Remember
>
> - The spoilboard is sacrificial. Cut 0.2 to 0.5 mm into it on through-cuts.
> - Surfacing makes it parallel to the machine's motion, which is what gives even depth.
> - Re-surface when humidity changes or the board gets chewed up.
> - If the work can move, it will. Test by pushing it hard before every job.

## Check yourself

1. Why is the spoilboard surfaced with the machine itself?
   - a) To make it level with the floor
   - b) To make its top exactly parallel to the path the bit travels
   - c) To make it thinner and lighter

   Answer: b. The bit cuts the surface at a constant Z, so the distance from bit to table becomes the same everywhere.

2. Before surfacing, the most important check is:
   - a) The spindle is at full speed
   - b) Every hold-down screw is well below the surface
   - c) The board is painted

   Answer: b. A surfacing bit hitting a steel screw is destroyed instantly and can throw fragments.

3. You need to hold a small, thin acrylic part with no clamps in the way. A good method is:
   - a) Hold it by hand
   - b) Masking tape on both surfaces with superglue between them
   - c) Rest a weight on it

   Answer: b. The tape-and-glue method holds the whole underside flat and leaves the top clear for the bit.

---

Previous: [Trim router or VFD spindle](https://cnc.rohu.in/lessons/spindles.md) · Next: [Tools, bolts and printed parts](https://cnc.rohu.in/lessons/toolkit.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
