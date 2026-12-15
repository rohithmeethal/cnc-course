# Safety

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 27 of 32. Level: basics. About 8 minutes. Interactive version: https://cnc.rohu.in/lessons/safety/

A CNC router is a 20,000 rpm cutter on a robot that does exactly what the file says, including when the file is wrong. A few habits make it a safe tool.

## What can hurt you

### The bit

Carbide is brittle. A bit that breaks sends a fragment out at high speed. A part that comes loose can be thrown the same way.

### The moving machine

The gantry pushes with tens of kilograms of force and does not know your hand is there. Pinch points exist at every end of travel.

### Dust

Fine wood and MDF dust damages lungs over years, and MDF dust contains resin. It is also a fire and explosion hazard in quantity.

### Noise

A trim router in a cut exceeds 95 dB. Hearing loss is gradual, painless and permanent.

### Fire

A dull bit rubbing in one spot can light wood dust. A stalled gantry with the spindle running is the classic cause.

### Electricity

230 V at the power supply and VFD. A VFD's capacitors stay charged for minutes after unplugging.

## Rules worth making automatic

1. **Safety glasses on before the spindle starts.** Every time, including "just a quick test".
2. **Ear protection** whenever the spindle runs.
3. **Dust mask** (FFP2 / N95 or better) when cutting MDF or sanding, and a dust shoe with extraction on the machine.
4. **No gloves, no loose sleeves, no dangling cords or jewellery, long hair tied back.** Anything a spinning bit can grab, it will wind in with your hand attached.
5. **Hands out of the work area while anything is moving.** Never hold work by hand. Never brush chips away near a running bit.
6. **Never leave a running machine alone.** Not for a phone call. Most workshop fires start with "I was only gone for a minute".
7. **Spindle fully stopped** and, for a router, unplugged before changing a bit.
8. **Know where the E-stop is** without looking, and test it weekly.
9. **Keep a fire extinguisher** (ABC powder or CO₂) by the door, not behind the machine.
10. **Keep children and visitors behind a line** while it runs.

## Dust extraction

Dust is the hazard that does its harm slowly, so it is the one people ignore. It is also bad for the machine: it dries out grease, holds moisture on the rails and hides your cut line.

- **Catch it at the bit.** A dust shoe is a brush skirt around the bit with a hose port. It can be printed. It removes most of the dust before it reaches the air.
- **A shop vacuum is the usual start.** It has strong suction through a 32 to 38 mm hose. Add a cyclone separator on a bucket in front of it, so chips drop into the bucket and the filter does not clog in ten minutes.
- **Fine dust passes through cheap filters** and is blown back into the room. Use a fine or HEPA-class filter, or put the vacuum outside the window.
- **Hang the hose from above** so it follows the gantry without dragging on it or catching on clamps.
- **Earth the hose if you feel static shocks.** A bare wire run along a plastic hose and tied to the machine earth is enough.
- **Still wear the mask** when cutting MDF. No extraction catches everything.

## Electrical safety at home

- Feed the machine through an RCCB rated 30 mA. It trips on leakage to earth and is what saves you if a live wire touches the frame.
- Proper earth on a three-pin plug. Check that the socket's earth really is connected: in older houses it sometimes is not.
- Wait five minutes after unplugging before opening a VFD or power supply.
- Keep liquids, including spindle coolant, away from the electronics box.

## Materials to avoid

- **PVC sheet in a hot cut** releases hydrochloric acid fumes that corrode your rails and your lungs. PVC foam board cut cool with a sharp single flute is common in sign work, but ventilate well.
- **Carbon fibre and fibreglass** make dust that is seriously harmful and conductive. Not without proper extraction and wet cutting.
- **Unknown painted or treated timber.** Old paint may contain lead. Treated wood can contain arsenic or chromium compounds.

> ### Remember
>
> - Eyes, ears, lungs: protect all three.
> - Nothing loose near the spindle. Hands out while it moves.
> - Never leave it running unattended.
> - RCCB, earth, and an extinguisher within reach.

## Check yourself

1. Why should you not wear gloves at a CNC router?
   - a) They make your hands sweat
   - b) A spinning bit can catch the glove and pull your hand in
   - c) They damage the bit

   Answer: b. Rotating tools grab fabric. Bare skin gets a cut. A caught glove takes the hand with it.

2. The machine is 40 minutes into a 2-hour carve and you want tea. You should:
   - a) Go, it has been fine so far
   - b) Pause the job, stop the spindle, and resume when you are back
   - c) Speed up the feed so it finishes sooner

   Answer: b. Fires and crashes happen when nobody is watching. Feed hold costs nothing.

3. What does an RCCB protect against?
   - a) Voltage dips
   - b) Electric shock from current leaking to earth, for example through you
   - c) Overheating motors

   Answer: b. It compares live and neutral current and trips within milliseconds if some is escaping to earth.

---

Previous: [Running the machine day to day](https://cnc.rohu.in/lessons/daily-use.md) · Next: [Fault finding](https://cnc.rohu.in/lessons/troubleshooting.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
