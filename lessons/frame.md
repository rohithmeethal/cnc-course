# The frame and why stiffness matters

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Mechanics, lesson 5 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/frame/

The frame has one job: stay exactly the same shape while the cutter pushes on it. How well it does that sets the limit for everything else.

## The cutter pushes back

When a 6 mm bit cuts plywood it pushes on the wood with a force of a few kilograms, about the push you would use to slide a full bucket of water across the floor, and the wood pushes back just as hard. (Engineers measure force in newtons. One kilogram of push is about 10 newtons. This course uses kilograms because you can feel them.) That force travels up the bit, through the spindle, the Z axis, the gantry, the brackets at its ends, the Y beams and back through the table to the workpiece. Engineers call this the **force loop**.

> On the web page: Interactive: The force loop. The bit pushes the wood, the wood pushes the bit, and the frame has to carry that push all the way round.

Every part in the loop bends a little under that force. If the total bend is 0.3 mm, the bit is 0.3 mm away from where the controller believes it is, and your part is wrong by that much. Worse, the force changes thousands of times a second as each cutting edge bites, so a flexible frame vibrates. That vibration is **chatter**: a screaming noise, a rippled surface and broken bits.

> **Stiffness and strength are different things**
>
> Strength is about not breaking. Stiffness is about not bending. Your frame is hundreds of times stronger than it needs to be. It will never break. The question is only how many hundredths of a millimetre it bends.

## Shape beats material

How much a beam bends depends hugely on how its cross-section is arranged relative to the load. The rule: material far from the centre line, in the direction of the push, does nearly all the work. Height counts with the power of three. Double the height and the beam is eight times stiffer.

Try it. The same 2080 extrusion laid flat or stood on edge, then the I-beam your gantry uses.

> On the web page: Interactive: Beam stiffness bench. Same aluminium, different shape. Load the middle of a 1500 mm span.

Two things to notice. Standing a 2080 on edge makes it 16 times stiffer against a downward load, but weak sideways. The I-beam is stiff in both directions, which is exactly what a gantry needs: the cutter pushes it up and down when plunging and front to back when cutting along Y.

## Your Y base

> On the web page: Diagram: Cross-section of one Y base beam, to scale.

> On the web page: Interactive: One Y base beam in 3D. A short slice of the left side of the base, seen from outside the machine, with everything that bolts to it.

Each Y beam is a 2080 on edge, 1400 mm long, carrying the weight of the gantry on its strong axis. The four 2040 cross members tie the two beams together so they cannot spread or twist, and the base board screwed on top of them works like one big flat bracket. A flat sheet is very hard to push out of square. A second sheet, the spoilboard, sits on top of that and takes the cuts.

## Your gantry

> On the web page: Diagram: Cross-section of the gantry I-beam, to scale.

> On the web page: Interactive: The gantry I-beam in 3D. A short slice of the gantry with the X carriage on it, seen from the front of the machine.

The gantry is the hardest part of any router to make stiff, because it is a long bridge supported only at its ends, with the cutting force applied on a lever arm hanging off its front. Three things in this design fight that:

- **The I-beam.** Stiff in bending both ways, as you saw. Corner brackets inside the beam, front and back, keep the three bars from sliding against each other.
- **Two X rails spaced 100 mm apart vertically.** The cutter sits well below the gantry and tries to twist it. A wide rail spacing gives a long lever to resist that twist.
- **Short overhang.** The further the spindle hangs in front of and below the gantry, the more every small flex is magnified at the tip. Keep the bit stick-out and Z extension as short as the job allows.

> **On your machine: the printed parts**
>
> The gantry brackets, nut plates, motor mounts, bearing blocks and Z plates are 3D printed. Plastic is around 30 times more flexible than aluminium for the same shape, so these parts are thick and ribbed to compensate, and they are the first thing to upgrade later. Print them with plenty of perimeters and high infill. In Kerala's heat, PETG, ABS or ASA are safer than PLA for anything bolted to a motor: a hard-working stepper reaches 60 to 70 °C, which is where PLA starts to creep.

## Joints matter as much as beams

A frame of very stiff beams joined by loose brackets is a floppy frame. Every bolted joint is a possible hinge. That is why the kit has 30 corner brackets and 40 flat triangular plates. Joints are held in two planes, and every T-nut must be fully turned in its slot and tightened hard. The lesson on [tools, bolts and printed parts](https://cnc.rohu.in/lessons/toolkit.md) shows how a T-nut grips and how to tell when one has not turned.

> On the web page: Interactive: Corner bracket. Holds two extrusions at a right angle.

> On the web page: Interactive: Triangular plate. Ties two extrusions together across their faces.

> ### Remember
>
> - Cutting force flows in a loop through every part. Any flex in the loop becomes error at the bit.
> - Height in the direction of the load is what makes a beam stiff.
> - The gantry is the critical member. Its I-beam shape and wide rail spacing are there to resist bending and twisting.
> - Tight joints and short tool stick-out cost nothing and help a lot.

## Check yourself

1. A 2080 beam is turned from flat to on edge. Against a downward load it becomes about:
   - a) Twice as stiff
   - b) 4 times as stiff
   - c) 16 times as stiff

   Answer: c. Stiffness goes with width × height³. Going from 20 mm tall to 80 mm tall is 4× the height, and 4³ ÷ 4 (the width shrinks) gives 16.

2. What is chatter?
   - a) Vibration of a flexible machine as the cutting edges bite
   - b) Noise from the cooling fan
   - c) Electrical interference on the cables

   Answer: a. The cutting force pulses with every edge. If the frame is springy it resonates, leaving ripples and breaking bits.

3. Which of these reduces flex at the bit without spending anything?
   - a) Running the spindle faster
   - b) Pushing the bit deeper into the collet so less sticks out
   - c) Using longer bolts

   Answer: b. A shorter lever arm between the gantry and the cutting edge magnifies flex less.

---

Previous: [A tour of your machine](https://cnc.rohu.in/lessons/tour.md) · Next: [Linear rails and blocks](https://cnc.rohu.in/lessons/rails.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
