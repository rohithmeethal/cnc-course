# Precision, accuracy and backlash

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Mechanics, lesson 10 of 32. Level: core. About 11 minutes. Interactive version: https://cnc.rohu.in/lessons/precision/

Four words get mixed up constantly: resolution, repeatability, accuracy and backlash. Each one has a different cause and a different cure.

## Four different things

| Word | Question it answers | On your machine |
| --- | --- | --- |
| **Resolution** | What is the smallest move I can command? | 0.025 mm per full step, 0.003 mm at 1/8 microstep |
| **Repeatability** | If I go to the same spot ten times, how close together do I land? | A few hundredths of a mm if everything is tight |
| **Accuracy** | How close is the real position to the commanded one? | Around 0.05 to 0.1 mm over short distances after calibration |
| **Backlash** | How much motion is lost when I reverse direction? | 0.02 to 0.05 mm from the ball nut, more if anything is loose |

The trap is believing that fine resolution means fine accuracy. Resolution is only what you can ask for. What you get depends on the screws, the frame and the cut.

> On the web page: Interactive: Accuracy and repeatability are different things. Each dot is one attempt to cut at the centre.

## Where the errors come from

- **The screw itself.** Affordable rolled ball screws are grade C7: the lead may be off by up to 0.05 mm in any 300 mm. Mostly this is a steady error you can calibrate out.
- **Backlash.** Lost motion on reversal. Explained below.
- **Deflection.** The frame and the bit bend under cutting force. This depends on how hard you cut. A light finishing pass is always more accurate than a heavy roughing pass.
- **Squareness.** If X is not at exactly 90° to Y, every rectangle is a parallelogram. That is the next lesson.
- **The bit.** A "6 mm" bit may measure 5.95 mm, and it may not spin perfectly true. Measure and enter the real diameter in CAM.
- **The material.** Wood moves with humidity by more than all of the above. Chasing 0.02 mm in plywood is pointless.

## Backlash

Somewhere between the motor and the axis there is a tiny gap. While the axis is pushed in one direction the gap is closed and all is well. Reverse the motor, and it has to turn a little way to cross the gap before it starts pushing the other way. For that moment the controller's count goes up and the axis stands still.

> On the web page: Interactive: Backlash bench. Move the motor back and forth. The axis lags every time you reverse.

Set the backlash to zero and the red line sits on the grey line. Add some, and the red line gets a flat step at every reversal.

### What it does to parts

- Circles get small flats at the four points where one axis changes direction.
- A pocket and the plug meant to fit it differ by the backlash amount.
- Fine engraving looks slightly doubled where strokes meet.

### Where to look for it on your machine

The ball nut itself contributes only a few hundredths. When you measure more, it is nearly always one of these, all of which act exactly like backlash:

1. FM12 lock nut not tight, so the screw shifts in its fixed bearings.
2. Coupler clamp slipping on a shaft.
3. Ball nut bolts loose in the nut bracket.
4. A printed bracket flexing or cracked.
5. Fixed bearing housing loose on the extrusion.

> **How to measure it**
>
> A dial indicator is a gauge with a spring plunger and a needle that shows movements of 0.01 mm. Clamp one to the table with its tip against the spindle. Jog the axis 1 mm toward the indicator, zero the dial, jog a further 1 mm the same way, then jog back 1 mm. The dial should return to zero. Whatever it is short by is your backlash. A basic dial indicator with a magnetic base costs roughly ₹1,000 to ₹2,000 and is the most useful measuring tool you can buy for this machine.

> **Software backlash compensation**
>
> Some controllers can add extra steps at every reversal to cover a known gap. It helps with positioning moves but cannot fully fix a cut, because the gap is uncontrolled while the cutter is pushing the axis around inside it. Fix the mechanics first and treat compensation as a last few hundredths.

> ### Remember
>
> - Resolution is what you can command. Accuracy is what you get.
> - A steady error can be calibrated away. Scatter means something is loose.
> - Backlash appears only on reversal, and is usually a loose fastener rather than the screw.
> - Light finishing passes are more accurate than heavy cuts.

## Check yourself

1. Your parts are all exactly 0.4 mm too long, every time. This is a problem of:
   - a) Repeatability
   - b) Accuracy
   - c) Resolution

   Answer: b. The machine repeats well but lands in the wrong place. A constant error like this is fixed by calibrating steps per mm or correcting the bit diameter in CAM.

2. When does backlash cause an error?
   - a) All the time, in proportion to speed
   - b) Only when an axis reverses direction
   - c) Only on the Z axis

   Answer: b. While moving one way the gap stays closed. The loss happens when the drive has to cross the gap to push the other way.

3. You measure 0.3 mm of backlash on X. The most sensible first step is:
   - a) Turn on software compensation of 0.3 mm
   - b) Check the lock nut, coupler and nut bracket bolts for looseness
   - c) Replace the ball screw

   Answer: b. A sound ball nut has only a few hundredths of play. 0.3 mm means something is loose.

---

Previous: [Ball screw against rack and pinion](https://cnc.rohu.in/lessons/drive-types.md) · Next: [Dual Y motors, squaring and racking](https://cnc.rohu.in/lessons/squaring.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
