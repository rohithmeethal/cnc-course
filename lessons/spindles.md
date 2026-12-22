# Trim router or VFD spindle

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Cutting, lesson 20 of 32. Level: core. About 10 minutes. Interactive version: https://cnc.rohu.in/lessons/spindles/

The kit leaves the cutting motor to you. There are two sensible choices, and one detail that lets you start cheap and upgrade without rebuilding anything.

## The two options

|  | Trim router | VFD spindle |
| --- | --- | --- |
| What it is | A handheld woodworking router (for example Makita RT0700C, 710 W) clamped in the Z axis | A purpose-built motor (1.5 or 2.2 kW) with a separate electronic drive box, the VFD |
| Speed | 10,000 to 30,000 rpm, set by a dial on the router | About 6,000 to 24,000 rpm, set from G-code |
| Noise | Very loud, a harsh whine. Ear protection always | Much quieter. The cut is louder than the motor |
| Usable power | Modest. Bogs down in heavy cuts | Two to three times more, with steady torque |
| Running for hours | Not designed for it. Brushes wear, bearings heat | Designed for continuous duty |
| Bit holding | 6 mm and 8 mm or 1/4 inch collets supplied by the maker | ER collets: every size from 1 mm up, precise and cheap |
| Runout (wobble) | Acceptable | Better, so cleaner cuts and longer bit life |
| Wiring | Plug into the wall | VFD setup, shielded motor cable, careful earthing |
| Weight | About 1.8 kg | About 3 kg (1.5 kW, 65 mm) to 5 kg (2.2 kW, 80 mm) |
| Rough cost | ₹7,000 to ₹10,000 | ₹18,000 to ₹35,000 for motor, VFD and collets |

*Prices are rough late-2026 ranges. Check current listings.*

> On the web page: Interactive: Two motors, one 65 mm clamp. A trim router and a 1.5 kW spindle, to the same scale, in the clamp of your Z axis.

## What a VFD is

A spindle motor is a three-phase induction motor wound for high frequency. Its speed follows the frequency of the electricity it is fed: 400 Hz gives 24,000 rpm, 200 Hz gives 12,000 rpm. A variable frequency drive takes your ordinary 230 V single-phase mains and manufactures three-phase power at whatever frequency you ask for. The controller can tell the VFD what speed to run, so the `S` word in G-code finally does something.

## Air-cooled or water-cooled

- **Air-cooled.** A fan on the motor shaft. Simple, nothing to leak. The fan slows with the motor, so do not run it for long below about 8,000 rpm. Somewhat louder.
- **Water-cooled.** A small pump circulates coolant from a bucket or radiator. Very quiet, and cooling does not depend on speed. More plumbing, and a failed pump can cook the spindle. Add a little anti-corrosion coolant, not plain tap water.

## ER collets

Spindles use a standard collet system called ER. The number is the collet size: ER11 takes shanks up to 7 mm, ER16 up to 10 mm, ER20 up to 13 mm. Most 1.5 kW 65 mm spindles are ER11, which covers 3.175 mm and 6 mm bits. 2.2 kW 80 mm spindles are usually ER20 and can hold 12 mm shanks.

> **The upgrade path on your machine**
>
> A Makita-style trim router has a 65 mm body. So do the common 800 W and 1.5 kW spindles. If your Z axis has a 65 mm clamp you can start with the router, learn the machine, and later bolt a 65 mm spindle into the same mount. A 2.2 kW spindle needs an 80 mm mount and weighs about 5 kg, which is a lot to hang on a printed Z axis. For this machine a 1.5 kW 65 mm air-cooled spindle is a well-matched ceiling.

## First run of a VFD spindle

A VFD arrives set up for an ordinary 50 Hz factory motor. Running a spindle on those settings can burn it out in seconds, so set these before the first start. The parameter numbers differ between VFD brands. The names are the same, and the values come from the label on the spindle.

| Setting | Value for a typical 24,000 rpm spindle | Why |
| --- | --- | --- |
| Maximum frequency and motor rated frequency | 400 Hz | 400 Hz is 24,000 rpm. Left at 50 Hz, the spindle gets full voltage at a crawl and overheats. |
| Motor rated voltage | 220 V | From the spindle label. |
| Motor rated current | From the label, about 5 A for 1.5 kW | Lets the VFD protect the motor from overload. |
| Minimum frequency | 100 to 130 Hz for air-cooled (6,000 to 8,000 rpm) | Stops you running it too slowly to cool itself. |
| Acceleration and deceleration time | 3 to 5 seconds | Too short trips the VFD on overcurrent or overvoltage. |
| Source of the run command and the speed | Keypad to begin with. Later the controller, through a 0 to 10 V signal or RS-485 | Get it running by hand first, then hand control to the controller. |

- **Check the direction before fitting a bit.** Seen from above, the spindle must turn clockwise. If it turns the other way, switch off, wait five minutes, and swap any two of the three motor wires at the VFD.
- **Run it in.** A new spindle should run for about ten minutes each at a low, a middle and a high speed with no bit, so the bearing grease spreads. It should become warm, not hot.
- **Water-cooled:** see the water moving in the return hose before every start.

## Power in an Indian workshop

- At full load a 1.5 kW spindle and its VFD can draw 12 A or more from a single-phase supply, and a 2.2 kW close to 20 A, though ordinary wood cutting uses a fraction of that. Give a 1.5 kW spindle a 16 A socket on its own circuit, not an extension board shared with the dust collector. A 2.2 kW needs a dedicated 20 A circuit.
- Buy a VFD whose input is rated for **single-phase 220 to 240 V**. Many are, but not all.
- Earth the spindle body, the VFD and the machine frame. A VFD on a poorly earthed machine gives tingles from the frame and wrecks USB communication.
- Use shielded 4-core cable from VFD to spindle, with the shield earthed at the VFD.
- Voltage dips are common in many areas. A VFD tolerates them better than a router does, but a servo stabiliser on the supply is worth considering if your lights flicker when the pump starts.

> ### Remember
>
> - Trim router: cheap, simple, loud, limited. Fine to learn on.
> - VFD spindle: quiet, strong, speed from G-code, runs all day, needs careful wiring.
> - 65 mm is the mount size shared by trim routers and 1.5 kW spindles.
> - Earth everything, and give the spindle its own circuit.

## Check yourself

1. What does a VFD do?
   - a) Cools the spindle
   - b) Converts mains into three-phase power of adjustable frequency to set spindle speed
   - c) Holds the bit

   Answer: b. Spindle speed follows supply frequency. The VFD generates that frequency on demand.

2. Why is a 65 mm mount a useful choice on this machine?
   - a) It is the lightest
   - b) A trim router and a 1.5 kW spindle both fit it, so you can upgrade later without new parts
   - c) It is required by GRBL

   Answer: b. Both have a 65 mm body, so one clamp serves both.

3. An air-cooled spindle should not be run for long at very low rpm because:
   - a) The collet loosens
   - b) Its cooling fan is on the shaft and slows down with it
   - c) The VFD cannot make low frequencies

   Answer: b. Less fan speed means less cooling while the motor still makes heat.

---

Previous: [Materials and starting settings](https://cnc.rohu.in/lessons/materials.md) · Next: [Spoilboard and holding the work](https://cnc.rohu.in/lessons/spoilboard.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
