# Stepper motors

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Mechanics, lesson 8 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/steppers/

A stepper does not spin freely like a fan motor. It moves in exact steps, one for each electrical pulse, so the controller can count its way to any position.

## Position by counting

An ordinary motor turns when you apply power and you have no idea how far it went. A stepper is different: each pulse of current moves it one fixed step and then it stops and holds. Send 200 pulses and it has made exactly one turn. Send 40,000 and the axis has moved exactly one metre. No sensor is needed. The controller simply keeps count.

## How a step happens

Inside are two separate coils of wire, called phase A and phase B, wound around the outside, and a magnetised rotor in the middle. Put current through a coil and it becomes an electromagnet that pulls the rotor into line with it. Switch the coils in the right sequence and the rotor is dragged round step by step.

> On the web page: Interactive: How a stepper steps. Two coils, switched in sequence, drag the rotor round one step at a time.

Try all three modes. In full-step mode the rotor snaps from one position to the next. In microstep mode the driver shares the current between both coils in a smooth sine pattern, and the rotor glides through many small positions in between.

## The numbers for your motors

|  |  |
| --- | --- |
| NEMA 23 | A mounting standard: the face is 57 mm square (2.3 inches). It says nothing about power. |
| 1.8° per step | 200 full steps per turn. |
| 3 A | The current each coil is rated for. You set this on the driver. More current gives more torque and more heat. |
| 4 wires | Two for coil A, two for coil B. |
| 8 mm shaft | Matches the small end of the kit's couplers. |

## Resolution on your machine

One turn is 200 steps and moves the axis 5 mm, so one full step is 5 ÷ 200 = **0.025 mm**. With the driver set to 1/8 microstepping there are 1600 pulses per turn, and one pulse is 0.003 mm.

> **Microsteps are for smoothness, not accuracy**
>
> The small positions between full steps are soft. The motor only holds them weakly, and friction can pull it off by a full microstep or more. Use microstepping because it makes the machine quiet and smooth and avoids resonance. Do not expect 0.003 mm accuracy from it. 1/8 is a good setting for this machine.

## Torque drops as speed rises

A stepper is strongest when standing still. As it speeds up, each coil has less time to fill with current before it must switch again, and torque falls away. A higher supply voltage fills the coils faster and keeps the torque up for longer.

> On the web page: Interactive: Torque falls with speed. Why supply voltage sets your top speed.

This is why CNC machines run their steppers from 36 V or 48 V even though the motor's nameplate voltage is only about 3 V. The driver limits the current to a safe 3 A. The extra voltage is there for speed.

## Lost steps

If you ask for more torque than the motor has at that speed, it stalls or skips. The controller does not know, because nothing is measuring position. It carries on counting, and from then on every position is wrong by the skipped amount. This is the main weakness of an open-loop stepper system. Open loop means commands go out and nothing comes back to confirm them.

Causes, in order of likelihood: acceleration set too high, top speed set too high, cutting too aggressively, driver current set too low, or something binding mechanically. The cure is always to leave a margin. Find the speed at which a motor stalls and set your limit a third below it.

> ### Remember
>
> - One pulse, one step. 200 steps per turn, 0.025 mm per full step on your screws.
> - Microstepping smooths motion. It does not add real accuracy.
> - Torque falls with speed. Higher supply voltage pushes the fall further out.
> - A stalled stepper loses position silently. Run with a margin.

## Check yourself

1. How does the controller know where an axis is?
   - a) A sensor on the motor reports the angle
   - b) It counts the step pulses it has sent
   - c) It measures the motor current

   Answer: b. Standard steppers are open loop. Position is simply the running total of pulses, which is why lost steps are serious.

2. With 1/8 microstepping, how many pulses make one turn of a 200-step motor?
   - a) 200
   - b) 800
   - c) 1600

   Answer: c. 200 × 8 = 1600 pulses per turn, or 320 pulses per mm on a 5 mm screw.

3. Why run a 3 V motor from a 36 V supply?
   - a) To force more than 3 A through it
   - b) The higher voltage builds current in the coils faster, so torque holds up at speed
   - c) Because 3 V supplies are hard to find

   Answer: b. The driver still limits current to the set value. Voltage buys speed, not extra current.

---

Previous: [Ball screws](https://cnc.rohu.in/lessons/ballscrews.md) · Next: [Ball screw against rack and pinion](https://cnc.rohu.in/lessons/drive-types.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
