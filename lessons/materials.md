# Materials and starting settings

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Cutting, lesson 19 of 32. Level: core. About 10 minutes. Interactive version: https://cnc.rohu.in/lessons/materials/

A table you can cut from on day one: bit, speed, feed and depth for the sheet materials you will find in an Indian timber shop, and what to watch for in each.

The [feeds and speeds lesson](https://cnc.rohu.in/lessons/feeds.md) gave you the idea of chip load. This lesson turns it into numbers for this machine. They are starting points chosen to be safe on a light ball-screw router. Begin here, listen, and adjust.

## Starting settings with a 6 mm bit

| Material | Bit | Spindle speed | Feed | Depth per pass | Watch for |
| --- | --- | --- | --- | --- | --- |
| MDF | 2-flute upcut or downcut | 12,000 rpm | 2400 to 3000 mm/min | 3 to 6 mm | Very fine dust. Use extraction and a mask. Blunts bits faster than wood. |
| Plywood | 2-flute upcut. Downcut or compression for a clean top face | 12,000 to 14,000 rpm | 2000 to 2800 mm/min | 3 to 5 mm | Top veneer fraying. Hard glue lines and hidden gaps inside cheap sheets. |
| Softwood and rubberwood | 2-flute upcut | 12,000 rpm | 2400 to 3000 mm/min | 3 to 5 mm | Fuzzy edges on pine: take a light finishing pass. |
| Hardwood such as teak or mahogany | 2-flute upcut | 12,000 rpm | 1500 to 2400 mm/min | 2 to 3 mm | Burning if you go slowly. Teak contains fine grit that blunts edges. |
| Cast acrylic | Single O-flute | 14,000 to 16,000 rpm | 1000 to 1800 mm/min | 2 to 3 mm | Melting. Chips must come out as flakes, not as a sticky string. |
| ACP sheet | Single O-flute | 16,000 rpm | 800 to 1600 mm/min | Full 3 or 4 mm in one or two passes | Burrs on the aluminium skin. Keep the bit sharp. |
| PVC foam board | Single O-flute | 14,000 to 16,000 rpm | 2000 to 3000 mm/min | Up to 5 mm | Heat. A slow or blunt cut makes harmful fumes, so cut fast and ventilate. |
| HDPE | Single O-flute | 14,000 rpm | 1400 to 2800 mm/min | 3 to 5 mm | Stringy chips wrapping round the bit. |
| Aluminium plate | Single O-flute made for aluminium | 16,000 rpm | 300 to 800 mm/min | 0.5 to 1 mm | Chips welding to the bit. Use a drop of cutting fluid and clear the chips. |

*Plunge at about one third of the feed, or ramp in. These figures match the green band of the calculator in the feeds and speeds lesson.*

> **For a 3 mm bit**
>
> A thinner bit is weaker and needs a thinner chip. Keep the same spindle speed, halve the feed and halve the depth per pass. A 3.175 mm bit in plywood: about 1000 to 1400 mm/min at 12,000 rpm, 1.5 mm per pass.

> **With a trim router**
>
> A trim router cannot go below about 10,000 rpm and is hard to set exactly. Use dial setting 1 to 2 for wood and plastics, which is roughly 10,000 to 12,000 rpm on a Makita-type router, and use the lower feeds in the table. Check the speed table in your router's manual.

## Knowing your sheet materials

### Plywood

Thin wood layers glued with the grain crossed. Commercial (MR grade) sheets are cheapest and may have gaps inside. BWR and marine (BWP) grades use harder waterproof glue: stronger, and harder on bits. Thickness is nominal: "18 mm" may measure 16.5 to 18.5 mm.

### MDF and HDHMR

Wood fibre and resin pressed flat, the same all the way through, with no grain. It cuts cleanly and holds fine detail. HDHMR is a denser, moisture-resistant version: it cuts like hard MDF and blunts bits a little sooner. Both swell if their edges get wet.

### Pre-laminated board

Particle board or MDF with a hard decorative skin on both faces. The skin chips easily. Use a compression bit, or a downcut bit with the last pass just breaking through.

### Solid wood

It has grain, so the edge is clean on one side of a curve and furry on the other. Leave 0.3 mm and take a light finishing pass. Wood must be dry, or the part changes shape after it is cut.

### Acrylic

Buy cast acrylic for routing. Extruded acrylic is cheaper and melts much more easily. Leave the protective film on while cutting.

### ACP

Two 0.2 to 0.5 mm aluminium skins on a plastic core. Cut it through with an O-flute. To fold it, a 90° V-bit cuts from the back and leaves the front skin and a thin layer of core, so the sheet bends into a sharp corner.

## Before you cut any sheet

- **Measure the real thickness** with calipers in three or four places and enter the largest in CAM. If you zero Z on the spoilboard, as the [homing lesson](https://cnc.rohu.in/lessons/homing.md) suggests for cut-outs, thickness errors stop mattering for the through cut.
- **Check that it lies flat.** A bowed sheet lifts in the middle and the bit cuts too deep there. Add screws or clamps in the waste areas.
- **Store sheets flat and off the floor.** A sheet leaned against a damp wall for a week in the monsoon takes a permanent curve.
- **Test on an offcut first.** A 50 mm square with a pocket in it tells you in two minutes whether the feed, the depth and the fit are right.

## When a bit is worn out

Carbide bits do not last for ever, and a blunt bit does more damage than a broken one because it keeps working badly. Change it when you see any of these:

- Burn marks or fuzz with settings that used to cut cleanly.
- A louder, harsher sound at the same feed.
- A shiny rounded line along the cutting edge where it used to be sharp, or tiny chips out of the edge. Look with a phone camera zoomed in.
- Pockets coming out slightly too small and outside shapes slightly too big, because a worn bit is thinner than it was.

As a rough guide, a decent 6 mm carbide bit cuts some hundreds of metres in plywood and less in MDF and laminates. Keep bits in their plastic tubes. Carbide edges chip when they knock against each other in a drawer.

> ### Remember
>
> - Start from the table, then listen and look at the chips.
> - Thinner bit: same rpm, half the feed, half the depth.
> - Wood and MDF: two flutes. Plastics and aluminium: one O-flute.
> - Measure every sheet. Nominal thickness is never the real thickness.
> - A blunt bit burns, shouts and cuts the wrong size. Replace it.

## Check yourself

1. You switch from a 6 mm bit to a 3 mm bit in the same plywood. A sensible change is:
   - a) Double the feed
   - b) Keep the rpm, halve the feed and halve the depth per pass
   - c) Double the rpm and the depth

   Answer: b. A thinner bit is weaker and needs a thinner chip and a shallower cut.

2. Acrylic chips are coming off as a sticky melted string. You should:
   - a) Slow the feed down
   - b) Use a single O-flute, feed faster or lower the rpm
   - c) Cut deeper

   Answer: b. Melting means too much rubbing and too little chip. Bigger chips carry the heat away.

3. Why measure a sheet instead of trusting its label?
   - a) Shops always lie
   - b) Nominal thickness varies by a millimetre or more, which changes cut depth and joint fit
   - c) Calipers need exercise

   Answer: b. An "18 mm" sheet is often 16.5 to 18.5 mm. Slots, pockets and through cuts all depend on the real figure.

---

Previous: [Feeds and speeds](https://cnc.rohu.in/lessons/feeds.md) · Next: [Trim router or VFD spindle](https://cnc.rohu.in/lessons/spindles.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
