# Feeds and speeds

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Cutting, lesson 18 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/feeds/

Two numbers decide whether a cut is clean, burnt or broken: how fast the bit spins and how fast it travels. What matters is the relationship between them.

## The one idea: chip load

Each time a cutting edge comes round, it slices off a chip. The thickness of that chip is the **chip load**. It is the number the bit actually cares about.

chip load = feed rate ÷ (spindle rpm × number of flutes)

Example: 2400 mm/min, 12,000 rpm, 2 flutes. That is 2400 ÷ 24,000 = 0.1 mm per tooth.

> **Why too slow is as bad as too fast**
>
> It feels safe to creep along. It is not. If the chip is too thin, the edge does not cut. It rubs. Rubbing makes heat, and with no chip to carry the heat away it goes into the bit and the wood. You get burn marks and a bit that goes blunt in minutes. A proper chip is the bit's cooling system.

> On the web page: Interactive: Feeds and speeds calculator. Chip load = feed ÷ (rpm × flutes). Keep it in the green band.

Play with it. Notice that halving the rpm has the same effect on chip load as doubling the feed. If your machine cannot move fast enough for a proper chip, slow the spindle down instead.

## Depth and width of cut

Chip load is only how thick each bite is. The total load on the machine also depends on how much of the bit is buried.

- **Depth per pass.** For wood on a machine like yours, start at half the bit diameter and work up to one diameter if it sounds happy. For aluminium, 0.5 to 1 mm with a 6 mm bit.
- **Width of cut (stepover).** A full-width slot is the hardest cut there is, because the bit is buried on both sides and chips have nowhere to go. Pocketing at 40% stepover is much easier on everything.
- **Plunge rate.** Most end mills cut poorly straight down. Plunge at about a third of the feed rate, or better, have CAM ramp into the cut at an angle.

## Your machine's limits

Your ball screws top out at a few metres per minute, and a light gantry cannot take the heavy cuts an industrial router can. So the practical recipe for this machine is:

1. Pick the chip load from the low to middle of the band.
2. Run the spindle at the lower end of its range, 12,000 to 16,000 rpm, so that a proper chip load is reachable at feeds of 1500 to 3000 mm/min.
3. Take shallow passes and more of them.

## Listening and looking

| What you notice | What it means | Do this |
| --- | --- | --- |
| Fine dust, burnt smell, dark edges | Chip too thin, rubbing | Feed faster or lower the rpm |
| Small curled chips or flakes, steady hum | Good | Note the settings |
| Loud squeal, rippled edge | Chatter: the machine or bit is flexing | Shallower pass, shorter stick-out, change rpm by 10 to 20% |
| Motor sound drops, gantry shudders | Overloaded, about to lose steps | Feed hold. Reduce depth |
| Plastic welding itself back behind the bit | Melting | Single flute, lower rpm, faster feed |

> **Keep a notebook**
>
> Every combination of machine, bit and material has its own sweet spot. Write down what worked: material, bit, rpm, feed, depth. After a month you will have a feeds chart made for your machine, which is worth more than any table.

> ### Remember
>
> - Chip load = feed ÷ (rpm × flutes). Keep it in the band for the material.
> - Too slow burns. Too fast breaks.
> - On a light machine: moderate rpm, shallow passes, sensible feed.
> - The sound and the chips tell you more than the numbers.

## Check yourself

1. Feed 3000 mm/min, 15,000 rpm, 2 flutes. What is the chip load?
   - a) 0.05 mm
   - b) 0.1 mm
   - c) 0.2 mm

   Answer: b. 3000 ÷ (15,000 × 2) = 0.1 mm per tooth.

2. You get burn marks on hardwood. The usual fix is to:
   - a) Slow the feed right down
   - b) Feed faster or reduce the spindle speed
   - c) Use a longer bit

   Answer: b. Burning means the edge is rubbing. A thicker chip carries the heat away.

3. Your machine cannot feed fast enough to reach a good chip load. What else can you change?
   - a) Lower the spindle rpm
   - b) Raise the spindle rpm
   - c) Cut deeper

   Answer: a. Chip load is feed divided by rpm and flutes. Lowering rpm thickens the chip at the same feed.

---

Previous: [Bits and what each is for](https://cnc.rohu.in/lessons/bits.md) · Next: [Materials and starting settings](https://cnc.rohu.in/lessons/materials.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
