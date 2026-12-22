# Bits and what each is for

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Cutting, lesson 17 of 32. Level: core. About 11 minutes. Interactive version: https://cnc.rohu.in/lessons/bits/

The bit is the only part of the machine that touches the work. Choosing the right one matters more than any setting.

## Anatomy of a bit

- **Shank.** The plain cylinder gripped by the collet. Common sizes: 3.175 mm (1/8 inch), 6 mm, 6.35 mm (1/4 inch) and 8 mm.
- **Flutes.** The cutting edges and the spiral grooves that carry chips away. Fewer flutes leave more room for chips. More flutes give a finer finish at the same feed.
- **Cutting diameter** and **cutting length.** How wide and how deep it can cut.

Router bits that cut on their sides are properly called **end mills**. Almost all are solid carbide: very hard, stays sharp a long time, and brittle. Drop one on a concrete floor and the tip chips.

> On the web page: Interactive: Bit library. Pick a bit to see its shape, which way the chips go and the cut it leaves.

## Which way the spiral goes matters

An upcut bit pulls chips and the workpiece upward. A downcut bit pushes both down. For sheet goods with a decorative face, such as laminated plywood, that decides whether the visible edge is crisp or frayed. A compression bit does both at once and is the usual choice for cutting laminated board in one pass.

## A starter set

| Bit | Use | Rough cost |
| --- | --- | --- |
| 6 mm 2-flute upcut end mill | General cutting and pockets in wood and MDF | ₹300 to ₹900 |
| 6 mm 2-flute downcut end mill | Clean top edges in plywood and laminate | ₹400 to ₹1,000 |
| 3.175 mm 2-flute upcut | Fine detail, small inside corners | ₹150 to ₹500 |
| 6 mm single O-flute | Acrylic, ACP, aluminium | ₹400 to ₹1,200 |
| 90° and 60° V-bits | Lettering, chamfers, ACP folding | ₹300 to ₹1,000 |
| 6 mm ball nose | 3D carving | ₹400 to ₹1,000 |
| Surfacing bit, 22 to 38 mm | Flattening the spoilboard | ₹600 to ₹2,500 |

*Rough ranges for orientation. Quality varies a lot at the low end. A few good bits beat a box of forty poor ones.*

## Collets

The collet is a slotted steel sleeve. Tightening the nut squeezes it around the shank. It must match the shank diameter exactly. A 6.35 mm (1/4 inch) shank in a 6 mm collet will not go in, and a 6 mm shank in a 6.35 mm collet will seem to hold and then slip or run off-centre. The two are easy to confuse, so keep them apart and label them.

> On the web page: Interactive: How a collet grips the bit. The nose of a spindle, cut open. Tighten the nut and watch the collet close.

- Insert the shank until at least three quarters of the collet length is filled, but not bottomed out against the spindle.
- Keep stick-out as short as the cut allows. Twice the stick-out means eight times the bending.
- Blow dust out of the collet and nut every time. A grain of dust under the collet makes the bit run out of true.
- Collets wear. A bit that keeps slipping or leaves a rough finish is often telling you to replace a ₹200 collet.

> **Bit diameter and corners**
>
> A round bit cannot cut a sharp inside corner. Every inside corner comes out with a radius of half the bit diameter. If a square peg must fit a routed square hole, use a smaller bit for the corners, or have CAM add small relief notches ("dog bones") at each corner.

> ### Remember
>
> - Upcut clears chips and frays the top. Downcut gives a clean top. Compression does both faces.
> - Single flute for plastics and aluminium. V-bit for letters. Ball nose for 3D. Wide bit for surfacing.
> - Match the collet to the shank exactly, and keep stick-out short.
> - Inside corners always have the bit's radius.

## Check yourself

1. You are cutting laminated plywood and the top face must stay perfect. Which bit?
   - a) Upcut spiral
   - b) Downcut spiral
   - c) Drill bit

   Answer: b. A downcut presses the top fibres down as it cuts, leaving a clean top edge.

2. Why is a single O-flute bit used for acrylic?
   - a) It is cheaper
   - b) It makes large chips that carry heat away, so the plastic does not melt
   - c) It spins faster

   Answer: b. Melting is the enemy with plastics. Big chips and room to eject them keep the cut cool.

3. A pocket is cut with a 6 mm bit. Its inside corners will be:
   - a) Perfectly sharp
   - b) Rounded with a 3 mm radius
   - c) Rounded with a 6 mm radius

   Answer: b. The corner radius equals the radius of the bit, half its diameter.

---

Previous: [G-code, line by line](https://cnc.rohu.in/lessons/gcode.md) · Next: [Feeds and speeds](https://cnc.rohu.in/lessons/feeds.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
