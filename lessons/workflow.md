# From drawing to toolpath: CAD and CAM

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Electronics and software, lesson 15 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/workflow/

Before the machine moves, two pieces of software do their work. CAD describes the part. CAM decides how to cut it.

## The three steps on the computer

1. **CAD** (design). You draw the shape. For flat parts this is a 2D drawing of outlines. For carvings it is a 3D model.
2. **CAM** (toolpaths). You choose a bit and a cutting strategy for each feature. The software calculates the path the centre of the bit must follow, and shows a preview.
3. **Post-processing.** CAM writes the toolpath out as G-code in the dialect of your controller. Choose the post-processor that matches: "GRBL", "LinuxCNC" or "Mach3".

Then a fourth program, the **sender**, runs on the computer at the machine. It connects to the controller, lets you jog and set zero, and feeds the G-code file through line by line.

## Software to start with

| Program | Does | Cost | Good for |
| --- | --- | --- | --- |
| Carbide Create | 2D CAD and CAM together | Free | A first sign or cut-out within an hour |
| Estlcam | CAM for 2D drawings and 3D models | Low-cost licence | Simple, quick, popular with DIY builders |
| Vectric VCarve, Aspire | 2D and relief CAD and CAM | Paid, from mid to high | Sign making and woodwork. The standard in Indian router shops |
| Fusion (personal use) | Full 3D CAD and CAM | Free for hobby use with limits | Mechanical parts, 3D work, aluminium |
| FreeCAD | Full 3D CAD and CAM | Free, open source | Those who want no licence strings |
| Inkscape | 2D vector drawing only | Free | Drawing or tracing artwork to bring into CAM |

### Senders

For GRBL-family controllers: gSender, Universal G-code Sender (UGS), CNCjs, and ioSender for grblHAL. FluidNC has its own browser interface. LinuxCNC and Mach have the sender built into their main screen.

## Toolpath types

### Profile (contour)

Follow an outline to cut a part out of the sheet, or to cut a hole. You choose inside, outside or on the line.

### Pocket

Clear all the material inside a boundary down to a set depth, leaving a flat-bottomed recess.

### Drill

Plunge straight down at points. Deep holes are "pecked": down a bit, up to clear chips, down further.

### V-carve

A V-bit follows the middle of letters and shapes, varying its depth to vary the width. Gives sharp inside corners.

### 3D rough and finish

Roughing removes bulk in layers with a flat bit. Finishing traces the true surface with a ball-nose bit in many close passes.

### Facing (surfacing)

Skim a wide flat area to make it level. Used on the spoilboard and on rough slabs.

## The bit has width

The most common beginner mistake is forgetting that G-code steers the *centre* of the bit, and the bit removes material half its diameter either side of that. CAM handles it for you, but only if you tell it which side of the line to cut.

> On the web page: Interactive: Which side of the line? You drew a 100 × 60 mm rectangle. The bit has cut right through the board.

Lift the piece out and compare it with the dark outline. Then say you want the hole instead, and see which side of the line gives you the right size.

## Things you set for every toolpath

- **Tool.** Type, diameter and number of flutes. Measure the real diameter.
- **Feed rate and spindle speed.** See [feeds and speeds](https://cnc.rohu.in/lessons/feeds.md).
- **Depth per pass.** A 12 mm deep cut with a 6 mm bit is done in two to four passes, not one.
- **Stepover.** For pockets, how far each pass overlaps the last, usually 40% of the bit diameter.
- **Safe height.** How high Z lifts for rapid moves between cuts. It must clear your clamps.
- **Tabs.** Small bridges left in a profile cut so the part does not come loose and get thrown by the bit on the last pass.
- **Lead-in and ramp.** Entering the cut along a slope or arc instead of plunging straight down is kinder to the bit and leaves no mark.

## Climb and conventional cutting

*Figure: Seen from above: the same clockwise bit and feed direction give conventional cutting with the material on one side and climb cutting with it on the other. Seen from above. The bit spins clockwise and travels to the right in both pictures. Only the side the material is on differs. With the material on the near side, the edge in the cut moves against the feed. With the material on the far side, it moves with the feed.*

Climb cutting usually leaves a cleaner edge in wood, but it pulls the tool into the work, which a machine with any slack will answer with a jerk. Conventional cutting pushes steadily against the drive. A good habit on a light machine: rough conventional, leave 0.3 mm, then take one light climb pass to finish.

> ### Remember
>
> - CAD draws, CAM plans, the post-processor writes G-code, the sender delivers it.
> - G-code steers the bit's centre. Tell CAM which side of the line to cut.
> - Several shallow passes, tabs on cut-outs, safe height above the clamps.
> - Pick the post-processor that matches your controller.

## Check yourself

1. What does CAM software produce?
   - a) The drawing of the part
   - b) Toolpaths, written out as G-code
   - c) Step pulses for the motors

   Answer: b. CAM turns geometry plus your tool and cutting choices into a toolpath, and its post-processor writes that as G-code.

2. You want a 100 mm square part and cut "on the line" with a 6 mm bit. The part measures:
   - a) 100 mm
   - b) 94 mm
   - c) 106 mm

   Answer: b. The bit removes 3 mm inside the line on every side, so the part loses 6 mm overall.

3. What are tabs for?
   - a) Holding the cut-out part in the sheet until the job ends
   - b) Labelling the part
   - c) Cooling the bit

   Answer: a. Without tabs the part comes free on the last pass, shifts into the bit and is damaged or thrown.

---

Previous: [Limit switches, homing and zero](https://cnc.rohu.in/lessons/homing.md) · Next: [G-code, line by line](https://cnc.rohu.in/lessons/gcode.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
