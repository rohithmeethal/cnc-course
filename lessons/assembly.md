# Assembly and squaring

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 23 of 32. Level: core. About 14 minutes. Interactive version: https://cnc.rohu.in/lessons/assembly/

A machine is only as accurate as its assembly. The order you tighten things in matters more than how tight they are.

The designer's [build guide, video and CAD model](https://cnc.rohu.in/lessons/welcome.md) show the exact order and place of the printed parts. This lesson explains the reasoning behind a good order, so you know what each step is protecting.

> **Before this lesson**
>
> The lesson on [tools, bolts and printed parts](https://cnc.rohu.in/lessons/toolkit.md) covers the tools, how a T-nut grips and how tight is tight. This lesson assumes you have read it.

> On the web page: Interactive: Assembly sequence. Step through the build. New parts in each step are highlighted.

## Three principles

### 1. Build from the reference outward

Each stage becomes the reference for the next. A square base makes parallel Y rails possible. Parallel Y rails make a square gantry possible. Fix an error at the stage where it starts, because it cannot be fixed later.

### 2. Snug first, tight last

Assemble each stage with bolts just tight enough to hold. Align. Then tighten fully, in a pattern, checking that nothing moved. Tightening as you go locks in whatever misalignment was there at that moment.

### 3. Let the machine align itself

You cannot measure two rails parallel to 0.05 mm over 1.4 m with a tape. But a carriage riding on both will show you instantly, by binding. So fix one rail, leave the other loose, and let the carriage pull it into line.

## Squaring the base

1. Assemble the two Y beams and four cross members on the flattest surface you have. A twisted base gives a twisted machine: if the floor is uneven, shim under the frame until all four corners sit without rocking.
2. Measure the two diagonals of the rectangle, corner to corner, hooking the tape on the same feature each time.
3. If they differ, tap the long diagonal's corners inward. Repeat until they match within 1 mm.
4. Tighten every bracket. Measure again.

## Aligning the rails

1. **Master rail.** Bolt one Y rail down fully, pressed against a straight reference: a machined edge of the slot, or a straightedge clamped alongside. Work from the middle outward.
2. **Slave rail.** Fit the second rail with its bolts loose.
3. **Fit the gantry** across both.
4. **Slide and tighten.** Move the gantry to one end and tighten the slave rail bolts nearest to it. Move it a little, tighten the next bolts, and so on to the other end. The gantry holds the rail at the right spacing at each point.
5. **Test.** The gantry should glide end to end with one finger and feel the same everywhere. Any tight spot means the rails converge there.

The same method does the two X rails on the gantry and the two Z rails.

## Aligning the ball screws

A screw that is not parallel to its rails bends on every turn. It feels tight at one end of travel, wears the nut, and steals motor torque.

1. Leave the ball nut bolts and the bearing housing bolts slightly loose.
2. Move the axis right up to the fixed bearing end. The nut and bearing are now close together, so the screw centres itself. Tighten the fixed housing and the nut bolts.
3. Move the axis to the far end. Tighten the floating housing there.
4. Turn the screw by hand over the whole travel with the motor uncoupled. It should feel the same everywhere.

> **Never unscrew a ball nut from its screw**
>
> The balls will fall out, just as with a rail block. If the nut has to come off, slide it onto a tube or dowel of the same diameter held against the screw end.

## Squaring the gantry to the Y axis

With the drivers off, push the gantry against two stops set at identical positions on the Y beams, then measure diagonals of a large rectangle marked by the machine, as described in [the squaring lesson](https://cnc.rohu.in/lessons/squaring.md). Adjust until they match.

## Tramming the spindle

Tram means the spindle axis is exactly at right angles to the table, both left-right and front-back. If it leans, a flat-bottomed bit cuts a slightly dished pocket floor and a surfacing bit leaves ridges.

> On the web page: Interactive: Tramming bench. A bent rod in the collet, swung by hand, shows which way the spindle leans.

Set a lean with the first two sliders, then swing the arm and watch the gap open and close. The readout tells you which way the spindle leans and where to shim. Then press "Make it true" to see what you are aiming for.

A simple tram tool is a 200 mm rod bent into a Z shape. Shim the spindle mount with strips of aluminium foil or drinks can until the tip just kisses the table at front, back, left and right.

## Final pass

Go over every fastener on the machine one more time. Then again after the first few hours of cutting. Printed parts and T-nuts settle, and a bolt that was tight on day one is often loose on day three.

> ### Remember
>
> - Square the base by matching diagonals before anything else goes on.
> - One master rail, one slave rail, let the carriage set the spacing.
> - Tighten ball screw mounts with the nut next to them.
> - Tram the spindle, then re-tighten everything after a few hours of use.

## Check yourself

1. How do you get two long rails parallel without precision instruments?
   - a) Measure the gap with a tape at each end
   - b) Fix one rail, then tighten the other step by step while the carriage sits at each point
   - c) Tighten both fully and force the carriage on

   Answer: b. The carriage holds the correct spacing wherever it sits, so tightening beside it copies the master rail's line.

2. When should the bolts of a ball screw bearing housing be tightened?
   - a) With the nut at the far end of travel
   - b) With the ball nut right next to that housing
   - c) Before the screw is fitted

   Answer: b. With the nut close, the screw is held on centre by the nut itself, so the housing settles in the right place.

3. What does tramming correct?
   - a) Backlash in the Z screw
   - b) A spindle that is not at a right angle to the table
   - c) An unsquare gantry

   Answer: b. Tram is the squareness of the spindle axis to the table surface.

---

Previous: [Tools, bolts and printed parts](https://cnc.rohu.in/lessons/toolkit.md) · Next: [First power-up and calibration](https://cnc.rohu.in/lessons/setup.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
