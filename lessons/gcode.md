# G-code, line by line

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Electronics and software, lesson 16 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/gcode/

G-code looks cryptic for about ten minutes. It is a short list of words, and you will read it fluently by the end of this page.

## The grammar

A program is plain text. Each line is one instruction made of **words**. A word is a letter followed by a number. The machine reads a line, does it, and moves to the next.

G1 X160 Y30 Z-3 F1500

Read it as: "`G1` move in a straight line, cutting, to `X160 Y30 Z-3`, at a feed of `F1500` mm per minute."

## The words you will meet

| Word | Meaning |
| --- | --- |
| `G0` | Rapid move. Go there as fast as possible. Only used in the air. |
| `G1` | Straight cutting move at the set feed rate. |
| `G2` / `G3` | Arc, clockwise / counter-clockwise. `I` and `J` give the arc's centre, measured from the start point. |
| `X Y Z` | The target position in mm. |
| `F` | Feed rate in mm per minute. Stays in force until changed. |
| `S` | Spindle speed in rpm. Only acts if the controller can control the spindle. |
| `M3` / `M5` | Spindle on (clockwise) / spindle off. |
| `G21` / `G20` | Units are millimetres / inches. Always use G21. |
| `G90` / `G91` | Positions are absolute (from work zero) / relative (from where you are). |
| `G54` | Use the first stored work zero. |
| `T2 M6` | Change to tool 2. On a machine without a tool changer, this pauses for you. |
| `M30` | End of program. |
| `; text` or `(text)` | A comment for humans. The machine ignores it. |

> **Modal: commands that stick**
>
> Most G-code words stay in force until replaced. After one `G1`, every following line with coordinates is also a G1 move, so `X40` alone on a line means "cut straight to X40". The same goes for `F`. That is why real programs look so bare.

## Run it

Press Play, or step one line at a time and read the plain-language explanation. Then open "Edit the program", change a number and run it again. Try making the square 10 mm bigger, or cutting the circle deeper.

> On the web page: Interactive: G-code simulator. Run a real program line by line on a 200 × 150 mm board with a 6 mm bit.

## The shape of every program

1. **Setup lines**: units, absolute mode, work zero. `G21 G90 G54`
2. **Spindle on**, and lift to a safe height. `M3 S12000`, `G0 Z5`
3. **Rapid** to above the first cut. `G0 X.. Y..`
4. **Plunge** slowly into the material. `G1 Z-3 F300`
5. **Cut** with a string of G1, G2 and G3 moves.
6. **Retract**, move to the next cut, and repeat.
7. **Finish**: lift, spindle off, end. `G0 Z5`, `M5`, `M30`

## A few more words you will see

| Word | Meaning |
| --- | --- |
| `G4 P2` | Dwell: wait 2 seconds. Used after M3 so the spindle reaches speed. |
| `G53` | For this one line, read the position in machine coordinates and not work coordinates. |
| `G10 L20 P1 X0 Y0 Z0` | Set the first work zero (G54) so that the present position becomes zero. This is what the zero buttons send. |
| `G38.2 Z-20 F100` | Probe: move down slowly, up to 20 mm, and stop the moment the touch plate or tool setter makes contact. |
| `G43.1 Z..`, `G49` | Apply a tool length offset, and cancel it. |
| `M0` | Pause the program until you press resume. |
| `M8`, `M9` | Coolant or dust extraction relay on, and off. |
| `M2` | End of program. Some posts use it in place of M30. |

Commands that start with a dollar sign, such as `$H` to home, are not G-code. They are instructions to the controller itself, and they are listed in [running the machine day to day](https://cnc.rohu.in/lessons/daily-use.md).

## Why learn it if CAM writes it?

- You can read the first twenty lines of any file and spot a wrong unit, a missing spindle start or a silly feed rate before it reaches the machine.
- You can type single commands into the sender to move the machine exactly: `G0 X0 Y0` to return to work zero, `G53 G0 Z-5` to lift Z to 5 mm below the top of its travel, in machine coordinates.
- When something goes wrong at line 4,812, you can see what the machine was trying to do.

> **The two classic disasters**
>
> A `G0` rapid with the bit still down in the material: the machine drags the buried bit sideways at full rapid speed and snaps it. And cutting with the spindle off. The simulator flags both. Real controllers do not.

> ### Remember
>
> - One line, one instruction. Letter plus number.
> - G0 is fast and in the air. G1, G2 and G3 cut at feed rate F.
> - Commands are modal: they stay active until changed.
> - Skim the top of every file before you run it.

## Check yourself

1. What does G0 X100 Y50 do?
   - a) Cuts a straight line to X100 Y50
   - b) Moves rapidly to X100 Y50 without cutting
   - c) Sets work zero at X100 Y50

   Answer: b. G0 is a rapid positioning move, used only with the bit clear of the material.

2. After the line G1 X50 F1200, the next line is just Y80. What happens?
   - a) An error: no command given
   - b) A straight cutting move to Y80 at 1200 mm/min
   - c) A rapid move to Y80

   Answer: b. G1 and F are modal. They remain active until another motion command or feed replaces them.

3. In G2 X140 Y75 I40 J0, what are I and J?
   - a) The arc's radius and angle
   - b) The position of the arc's centre, measured from the start point
   - c) The spindle speed and feed

   Answer: b. I is the X distance and J the Y distance from the starting point to the centre of the arc.

---

Previous: [From drawing to toolpath: CAD and CAM](https://cnc.rohu.in/lessons/workflow.md) · Next: [Bits and what each is for](https://cnc.rohu.in/lessons/bits.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
