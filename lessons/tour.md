# A tour of your machine

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Start here, lesson 4 of 32. Level: basics. About 10 minutes. Interactive version: https://cnc.rohu.in/lessons/tour/

Eighteen kinds of part make up the whole machine. Meet each one before the lessons take them apart.

Click the parts. For each one, read what it does and why it is there. You do not need to memorise anything yet. The aim is that no word in the later lessons is new.

> On the web page: Interactive: Part explorer. Pick a name below and the camera flies to that part. You can also click the model.

## Three groups of parts

### Structure: holds everything still

The base beams, cross members, gantry beam and the brackets at its ends. Their only job is to not move, bend or vibrate. A cutter that is held rigidly cuts where it is told.

### Motion: moves the tool

Rails and blocks decide *where* an axis is allowed to go: in one straight line. Motors, couplers and ball screws decide *how far* along that line it goes. Keep those two jobs separate in your head. A rail never pushes anything and a screw never guides anything.

### Control: decides what happens

Limit switches, cables, and the electronics that are not on the frame: controller, drivers and power supply. Plus the spindle, which does the cutting.

## Reading the names on the kit list

Part names look like codes, and they are. Each one packs a size into a few characters. Once you can read them the kit list stops being a wall of numbers.

| Name | How to read it |
| --- | --- |
| **2080**, 2060, 2040 | Aluminium bar (extrusion) with a cross-section of 20 × 80 mm, 20 × 60 mm or 20 × 40 mm. The length is given separately. |
| **T-slot** | The T-shaped groove along each face of the bar. A small T-nut sits in the groove, and a bolt into that nut clamps a bracket anywhere along the bar. No drilling needed. |
| **HGR15** | A linear rail 15 mm wide. The blocks that ride on it are HGH15. |
| **SFU1605** | A ball screw 16 mm in diameter that moves its nut 5 mm for each turn. |
| **NEMA 23** | A motor with a 57 mm square face (2.3 inches). The name gives the size of the face, not the power. |
| **M5 × 10** | A metric bolt 5 mm in diameter and 10 mm long. Most bolts on this machine are M5, with M4 on the rails and M3 on the switches. |

## What is in the kit

| Part | Size | Qty | Where it goes |
| --- | --- | --- | --- |
| 2080 extrusion | 1400 mm | 2 | Y base beams, on edge |
| 2080 extrusion | 1500 mm | 1 | Gantry web (upright) |
| 2060 extrusion | 1500 mm | 2 | Gantry flanges (flat, top and bottom) |
| 2060 extrusion | 200 mm | 2 | Uprights that close the two ends of the gantry |
| 2040 extrusion | 1400 mm | 4 | Cross members under the table |
| 2040 extrusion | 100 mm | 2 | Short bars that tie each upright to its Y ball nut plate |
| Corner brackets, 20 × 28 |  | 30 | Inside corners of the base and the gantry beam |
| Flat triangular plates |  | 40 | Across the faces of the joints |
| HGR15 rail | 1400 mm | 4 | Two on Y, two on X |
| HGR15 rail | 300 mm | 2 | Z axis |
| Rail blocks | HGH15 | 12 | Two per rail |
| SFU1605 ball screw | 1400 mm | 3 | Two on Y, one on X |
| SFU1605 ball screw | 300 mm | 1 | Z axis |
| NEMA 23 stepper, 3 A | 57HS76 | 4 | Two on Y, one on X, one on Z |
| Coupler D20 × L30 | 8 to 10 mm | 4 | Motor to screw |
| 7001 angular contact bearings | pairs | 4 | Fixed end of each screw |
| 6000 ball bearings |  | 4 | Floating end of each screw |
| FM12 lock nuts | M12 × 1 | 4 | Clamp each screw into its fixed bearings |
| Limit switches | lever type | 3 | One per axis |
| Cable chain, 15 × 30 mm inside | 1 m | 3 | Clipped together into two runs: beside the left Y beam, and along the top of the gantry |
| Shielded cable | 20 m each | 2 | 4-core 18 AWG for the motors, 2-core 22 AWG for the switches |
| Bolts and T-nuts | M3 to M6 | bags | Including 120 M4 and 250 M5 T-nuts |

*Counts are for the 1220 × 1220 mm size, from the maker's kit page and parts list in December 2026. The two pages do not agree on everything: the bearings, for example, are in the build guide's parts list and not on the kit page. Check your own order before you start.*

> **Not in the kit, and yours to choose**
>
> The 3D-printed parts, controller, four stepper drivers, power supply, spindle or router, MDF for the table, wiring enclosure and E-stop. The lessons on [the controller, drivers and power supply](https://cnc.rohu.in/lessons/controllers.md), [wiring](https://cnc.rohu.in/lessons/wiring.md) and [the spindle](https://cnc.rohu.in/lessons/spindles.md) walk through the options and rough prices in rupees.

> ### Remember
>
> - Structure holds still, motion parts move the tool, control decides.
> - Rails guide. Screws push. They are different jobs.
> - The electronics and spindle are your choice.

## Check yourself

1. Which part decides the direction an axis is allowed to move in?
   - a) The ball screw
   - b) The linear rail
   - c) The stepper motor

   Answer: b. The rail constrains motion to one straight line. The screw only sets how far along that line.

2. How many rail blocks does the machine use, and how are they shared out?
   - a) 12: two on each of the six rails
   - b) 6: one per rail
   - c) 8: four on Y and four on Z

   Answer: a. Four long rails and two short ones, each with two blocks. Two blocks per rail stop the carriage from tilting.

3. Which of these do you still have to choose and buy separately?
   - a) Ball screws
   - b) Linear rails
   - c) Controller, drivers, power supply and spindle

   Answer: c. The kit covers the mechanics. The electronics and the spindle are left open.

---

Previous: [The three axes: X, Y and Z](https://cnc.rohu.in/lessons/axes.md) · Next: [The frame and why stiffness matters](https://cnc.rohu.in/lessons/frame.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
