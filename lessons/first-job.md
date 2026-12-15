# Your first job, start to finish

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 25 of 32. Level: core. About 9 minutes. Interactive version: https://cnc.rohu.in/lessons/first-job/

One simple project that uses every step: a 150 mm coaster with a pocket, cut from 12 mm plywood or MDF.

## 1. Design

In your CAD or CAM program draw a 150 mm circle. Inside it, draw a 110 mm circle. Put the origin at the front-left of a 200 × 200 mm stock rectangle and set the stock thickness to what your calipers say, not what the shop said.

## 2. Toolpaths

| Order | Toolpath | Settings for a 6 mm 2-flute upcut bit |
| --- | --- | --- |
| 1 | Pocket the inner circle, 4 mm deep | 12,000 rpm, feed 2000 mm/min, 2 mm per pass, 40% stepover |
| 2 | Profile the outer circle, outside the line, through the stock | Feed 2000 mm/min, 3 mm per pass, final depth = thickness + 0.3 mm, four tabs 6 mm wide and 2 mm thick |

Always cut inside features first and the outline last. Once the outline is cut the part is held only by tabs.

Look at the simulation. Does the pocket stay inside the outline? Are the tabs there? Save the G-code with the post-processor for your controller.

## 3. At the machine

> On the web page: Interactive: Before you press start.

- Safety glasses and ear protection on, sleeves rolled up, no gloves
- Work is held down and does not move when you push it hard
- Clamps and screws are outside the path the bit will take
- Correct bit in the collet, shank at least 20 mm deep, nut tight
- Machine homed
- X and Y zero set at the corner your CAM file expects
- Z zero set on the surface your CAM file expects (top of stock or spoilboard)
- Dry run done with Z raised 20 mm: the path looks right and stays on the stock
- Dust extraction on, spindle up to speed
- Hand near the E-stop or feed hold for the first cut

## 4. The air cut

For a first run of any new file: set Z zero 20 mm above the real surface and run the program in the air with the spindle off. Watch the path. Does it stay over the stock? Does it clear the clamps? Then set the true Z zero and run for real.

## 5. While it cuts

- Stay with the machine. Listen. The sound should be steady.
- Know where **feed hold** is in your sender: it pauses motion cleanly and can be resumed. The E-stop is for emergencies and loses your position.
- Most senders have a feed override. Nudge it between 80% and 120% and hear how the cut changes. This is the fastest way to learn feeds.

## 6. Afterwards

- Wait for the spindle to stop completely before reaching in.
- Vacuum the chips. Cut the tabs with a chisel or flush-cut saw and sand them off.
- Measure the part. Is the outer diameter 150 mm? Is the pocket 4 mm deep? Write down what you find and what you would change.

> **If something goes wrong**
>
> It will, and it is how everyone learns. Hit feed hold or E-stop, lift Z, and work out what happened before trying again. The [fault finder](https://cnc.rohu.in/lessons/troubleshooting.md) lists the usual causes.

> ### Remember
>
> - Inside features first, outline last, tabs on the outline.
> - Air cut every new file.
> - Feed hold pauses. E-stop is for emergencies.
> - Measure the result and write down what you learned.

## Check yourself

1. In what order should the coaster be cut?
   - a) Outline first, then the pocket
   - b) Pocket first, then the outline
   - c) It does not matter

   Answer: b. After the outline is cut the part is only held by tabs. Do the inside work while the stock is still solid.

2. What is an air cut?
   - a) Running the program above the stock to check the path before cutting
   - b) Blowing chips away with compressed air
   - c) Cutting foam

   Answer: a. A dry run with Z raised shows any gross error in the file or the zero while it can do no harm.

---

Previous: [First power-up and calibration](https://cnc.rohu.in/lessons/setup.md) · Next: [Running the machine day to day](https://cnc.rohu.in/lessons/daily-use.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
