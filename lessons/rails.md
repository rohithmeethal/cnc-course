# Linear rails and blocks

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Mechanics, lesson 6 of 32. Level: core. About 9 minutes. Interactive version: https://cnc.rohu.in/lessons/rails/

Rails are the machine's sense of straight. They allow one motion and refuse five others.

## One freedom out of six

A loose object can move in six basic ways: slide in three directions and rotate about three axes. Every other movement you can think of is a mix of those six. A carriage on a pair of rails has five of those taken away. It can only slide along the rail. Not sideways, not up, and no tilting, rocking or twisting. That is what turns a motor's push into a straight cut.

> On the web page: Interactive: Six ways to move, five of them blocked. Push the carriage each way. Then put it on the rails and try again.

## What is inside a block

Each block holds four rows of hardened steel balls. The balls sit in grooves ground into the rail and roll as the block moves. At the end of the block they are scooped up, sent back through a return channel and fed in again at the other end. They circulate for as long as the block keeps moving.

> On the web page: Interactive: Inside a rail block. The block slides, the balls roll. Make the block see-through or cut it open to follow them.

> **Why rolling balls?**
>
> Sliding surfaces need a small gap to move at all, and that gap is play. Balls can be fitted with no gap, even slightly squeezed (this is called preload), and still roll with almost no friction. You get zero play and free movement at the same time, which nothing that slides can give you.

## Reading the name: HGR15

- **HG**: the heavy-load series with four ball rows in contact at 45°. The block carries the same load whether you push down, pull up or push from either side. Useful on your machine, where the X rails are mounted on a vertical face and loaded sideways all the time.
- **R**: rail. The matching blocks are called HGH15.
- **15**: the rail is 15 mm wide.

## Why two rails per axis and two blocks per rail

One block on one rail can still rock slightly about the rail. Two blocks spaced apart on the same rail stop it pitching. A second rail, parallel to the first, stops it rolling. Four blocks at the corners of a rectangle give a carriage that resists tilt in every direction. The wider and longer that rectangle, the better it resists the leverage of the cutter.

| Axis | Rails | Blocks | Mounted on |
| --- | --- | --- | --- |
| **Y** | 2 × 1400 mm | 4 | Top slot of each 2080 base beam, 1.4 m apart |
| **X** | 2 × 1400 mm | 4 | Front edges of the two gantry 2060s, 100 mm apart |
| **Z** | 2 × 300 mm | 4 | The X carriage plate |

## Handling rules that save money

- **Never slide a block off the end of its rail.** The balls fall out and you will be on the floor looking for 60 tiny spheres. New blocks come on a plastic dummy rail: push it against the real rail and slide the block across.
- **Rails are only as straight as what they are bolted to.** A rail is flexible on its own. It takes its straightness from the extrusion and from how you align it.
- **Two rails must be parallel.** If they converge, the blocks bind at one end of travel. The assembly lesson shows the standard trick: fix one rail, let the carriage position the other.
- **Keep them oiled.** In a humid coastal climate bare rail steel shows rust within weeks. Wipe with light machine oil and grease the blocks through their nipples. The [maintenance lesson](https://cnc.rohu.in/lessons/maintenance.md) shows how and how often.

> ### Remember
>
> - A rail allows one straight motion and blocks all others.
> - Recirculating balls give free movement with no play.
> - Four blocks in a rectangle per axis. Wider spacing resists leverage better.
> - Do not let a block leave its rail.

## Check yourself

1. What is the job of a linear rail?
   - a) To push the axis along
   - b) To guide the axis in a straight line and stop every other movement
   - c) To measure the position

   Answer: b. Rails guide. The ball screw does the pushing.

2. Why do the balls inside a block recirculate?
   - a) To cool them down
   - b) So the block can travel any distance while balls keep rolling between block and rail
   - c) To make a clicking sound for feedback

   Answer: b. A ball rolls at half the speed of the block, so it would be left behind. The return channel brings it back to the front.

3. A carriage moves freely at one end of the axis and binds at the other. The likely cause is:
   - a) The two rails are not parallel
   - b) The motor is too weak
   - c) The blocks have too much oil

   Answer: a. If the rails get closer or further apart along their length, the blocks are forced sideways and jam.

---

Previous: [The frame and why stiffness matters](https://cnc.rohu.in/lessons/frame.md) · Next: [Ball screws](https://cnc.rohu.in/lessons/ballscrews.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
