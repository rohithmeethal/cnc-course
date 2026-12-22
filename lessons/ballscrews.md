# Ball screws

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Mechanics, lesson 7 of 32. Level: core. About 11 minutes. Interactive version: https://cnc.rohu.in/lessons/ballscrews/

A ball screw turns the motor's rotation into straight-line travel: exactly 5 mm for every turn.

## A nut that cannot spin must travel

Hold a nut so it cannot rotate, turn the bolt, and the nut moves along the bolt. That is all a screw drive is. The axis is fixed to the nut. The motor turns the screw. The rails stop the nut from spinning, so it travels.

> On the web page: Interactive: Ball screw bench. Turn the motor and watch the nut travel. SFU1605: 16 mm diameter, 5 mm per turn.

## Why balls

In an ordinary nut the threads slide against each other. That wastes most of the motor's effort as friction, wears the nut, and needs a gap to work at all. In a ball screw, steel balls roll in a spiral groove between the screw and the nut, then return through a tube to roll again, just like the balls in a rail block.

|  | Ball screw | Plain lead screw |
| --- | --- | --- |
| Motor effort that becomes push | about 90% | 30 to 50% |
| Play when reversing | a few hundredths of a mm | 0.1 mm and growing with wear |
| Holds position with power off | No. It can be back-driven | Yes |

The last row has a practical consequence: with the power off, the weight of the spindle can turn the Z screw and the Z axis may slowly sink. Park it on a block of wood.

## Reading the name: SFU1605

- **SFU**: a single flanged nut. The round flange with bolt holes is how the nut is fixed to the axis.
- **16**: the screw is 16 mm in diameter.
- **05**: the lead is 5 mm. One turn moves the nut 5 mm.

> **What the lead decides**
>
> A small lead means fine resolution and lots of pushing force but low top speed. A large lead is the reverse. 5 mm is a middle choice: your 200-step motor gives 0.025 mm per full step, far finer than wood needs, with plenty of force.

## How the ends are held

The screw has to be held so that it can spin freely but cannot move along its own length. If it could shift even 0.05 mm lengthwise, the whole axis would shift with it.

> On the web page: Interactive: How the screw ends are held. A shortened Y ball screw. Pull it apart, cut it open, warm it up.

One end is fixed, the other floats. The fixed end takes all the push and pull along the screw, which is called thrust. The floating end only stops the far end from waving about. On your machine the fixed ends are at the back for the two Y screws, at the left for X and at the top for Z: always the end with the motor.

- **Fixed end, at the motor.** A pair of 7001 angular contact bearings, mounted back to back and squeezed together by the FM12 lock nut. The letters DB in the parts list mean exactly that: a pair ground to be mounted back to back, so fit them with the wide faces of the outer rings touching. Angular contact bearings are made to take force along the shaft. Squeezing the pair removes all end play.
- **Floating end.** A single 6000 deep-groove bearing that supports the screw sideways but lets it slide lengthwise.

> **Why not fix both ends?**
>
> Aluminium and steel expand by different amounts when they warm up. Over 1.4 m and a 10 °C change, the frame grows about 0.15 mm more than the screw. If both ends were clamped, that difference would stretch the screw or crush the bearings. Letting one end float gives the difference somewhere to go.

## Whip: the speed limit of long screws

A long thin shaft spun fast enough starts to bow outward and skip like a rope. For a 16 mm screw about 1.3 m between supports, that critical speed is roughly 1000 to 1200 rpm, which is 5 to 6 m/min of travel. In practice your stepper motors run out of torque before that, so the limit rarely bites, but it is the reason very large routers use rack and pinion instead.

## The coupler

The motor shaft is 8 mm and the machined end of the screw is 10 mm, so the D20 × L30 coupler has a different bore at each end. It clamps both shafts and tolerates a small misalignment. Tighten the clamp screws properly. A slipping coupler is one of the most common causes of a machine that slowly loses position.

> ### Remember
>
> - One turn = 5 mm. With 200 steps per turn, one full step = 0.025 mm.
> - Balls roll instead of slide: efficient and nearly free of play.
> - Fixed end takes the thrust, floating end allows for heat expansion.
> - Ball screws can be back-driven, so Z may sink with the power off.

## Check yourself

1. The motor makes 12 full turns. How far does the axis travel on an SFU1605 screw?
   - a) 12 mm
   - b) 60 mm
   - c) 192 mm

   Answer: b. The lead is 5 mm per turn: 12 × 5 = 60 mm.

2. What does the FM12 lock nut do?
   - a) Stops the ball nut from falling off
   - b) Squeezes the pair of angular contact bearings together so the screw has no end play
   - c) Locks the motor shaft

   Answer: b. It preloads the fixed-end bearing pair. If it works loose, the whole screw can shift lengthwise and the axis shows backlash.

3. Why is one end of the screw left free to slide in its bearing?
   - a) To make assembly quicker
   - b) So the frame and screw can expand by different amounts with temperature
   - c) So the screw can be removed without tools

   Answer: b. Aluminium grows more than steel when warm. A floating end stops that difference from loading the bearings.

---

Previous: [Linear rails and blocks](https://cnc.rohu.in/lessons/rails.md) · Next: [Stepper motors](https://cnc.rohu.in/lessons/steppers.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
