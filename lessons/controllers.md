# Controller, drivers and power supply

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Electronics and software, lesson 12 of 32. Level: core. About 14 minutes. Interactive version: https://cnc.rohu.in/lessons/controllers/

Three boxes turn a text file into motion. None of them is in your kit, so this lesson explains what each does and how to choose.

## Who does what

| Box | Job | Think of it as |
| --- | --- | --- |
| **Controller** | Reads G-code, plans speed and acceleration, and outputs step and direction pulses for every motor. Also watches the limit switches and E-stop. | The brain |
| **Stepper drivers** (4) | Each takes the tiny pulses for one motor and switches the heavy coil current to match. | The muscles' nerves |
| **Power supply** | Turns 230 V mains into steady low-voltage direct current (DC), 36 V or 48 V, that the drivers feed to the motors. | The heart |

## The language between controller and driver

Each driver listens to two signals. **STEP**: every pulse means "move one step". **DIR**: high or low means "this way" or "that way". Speed is simply how fast the pulses come. A third signal, ENABLE, switches the motor current on or off.

> On the web page: Interactive: STEP and DIR on an oscilloscope. Two wires per motor carry everything: one pulse = one step, one level = which way.

Push the feed rate up at 1/16 or 1/32 microstepping and watch the pulse rate climb past what an 8-bit board such as the Arduino Uno can produce: about 30 kHz, which is 30,000 pulses a second. This is a real limit you will meet when choosing settings.

## Controller options

| Option | Runs on | Good | Less good | Rough cost |
| --- | --- | --- | --- | --- |
| **GRBL** (classic) | Arduino Uno with a breakout shield | Cheapest, huge community, simple | 3 axes only, 30 kHz pulse limit, cannot square two Y motors itself, no longer developed | ₹1,000 to ₹2,000 |
| **grblHAL** | 32-bit boards (Teensy 4.1 based, STM32, and others) | Dual-motor axes with auto-squaring, fast pulses, Ethernet on some boards, tool-change and probing support, active development | You must pick a board that suits external drivers | ₹4,000 to ₹15,000 |
| **FluidNC** | ESP32 boards | Wi-Fi and a browser interface built in, one readable config file, auto-squaring | Fewer spare input and output pins on small boards | ₹3,000 to ₹10,000 |
| **LinuxCNC** | A PC running Linux, plus a Mesa interface card | Industrial-grade: any number of axes, servos, full tool tables, custom logic. Free software | Needs a dedicated PC, and the most learning | ₹15,000 to ₹30,000 for the card, plus a PC |
| **Mach3 / Mach4** | A Windows PC plus a USB or Ethernet motion card | What most Indian router builders use, so local help and parts exist. Many screen layouts | Mach3 is old and unsupported. Licence is paid. Cheap USB cards vary in quality | ₹3,000 to ₹15,000 for the card, plus licence |
| **Standalone (DDCS and similar)** | A self-contained box with screen and keypad | No PC at the machine. Reads G-code from a USB stick | Small screen, limited support, quirks | ₹12,000 to ₹25,000 |

*Prices are rough late-2026 ranges for orientation. Check current listings before you budget.*

> On the web page: Interactive: Which controller suits you? Three questions, one suggestion. A starting point, not a verdict.

> **A sensible default for this machine**
>
> A 32-bit board running grblHAL or FluidNC, with at least four outputs for external drivers and at least four limit inputs. That gives each Y motor its own driver and switch for automatic squaring, enough speed for any microstep setting, and it uses the same G-code and sender programs as the enormous GRBL community. If you later want a tool changer, grblHAL has the most room to grow short of LinuxCNC.

## Drivers

You need four, one per motor, each able to supply 3 A.

| Driver | What it is | Verdict | Rough cost each |
| --- | --- | --- | --- |
| TB6600 | Basic analogue driver, up to about 40 V | Works, but noisy and rough at low speed. The ratings on clones are optimistic. | ₹500 to ₹900 |
| DM542 | Digital driver, 20 to 50 V, up to 4.2 A peak | The standard choice for NEMA 23 at 3 A. Quiet and smooth. | ₹1,200 to ₹2,500 |
| DM556 | As DM542 with more current headroom (5.6 A) | Fine, slightly more than you need. | ₹1,800 to ₹3,000 |
| Closed-loop set (motor with encoder plus matching driver) | The driver watches the motor and corrects or raises an alarm if it falls behind | Removes silent lost steps. You would replace the kit motors, so treat it as a later upgrade. | ₹6,000 to ₹10,000 per axis |

## Power supply

### Voltage

You saw in the stepper lesson that voltage buys speed. Stay inside the driver's limit with a margin, because a slowing motor pushes voltage back into the supply. For DM542 drivers (50 V maximum) a **36 V** supply is the comfortable choice. 48 V is too close to the limit for that driver.

### Current

The motors never all draw full current from the supply at once. A common rule is two thirds of the total rated motor current:

4 motors × 3 A × 0.67 ≈ 8 A → choose a 36 V, 10 A (350 W) supply

A 36 V 10 A switch-mode supply costs roughly ₹2,000 to ₹3,500. The controller usually wants its own small 5 V, 12 V or 24 V supply. Keeping logic power separate from motor power avoids a lot of strange faults.

> ### Remember
>
> - Controller thinks, drivers amplify, supply feeds.
> - STEP and DIR are the whole interface to a driver.
> - Choose a controller that can drive two Y motors independently.
> - Four DM542-class drivers and a 36 V 10 A supply fit your motors.

## Check yourself

1. What does one pulse on the STEP wire do?
   - a) Moves the motor one (micro)step
   - b) Sets the motor current
   - c) Turns the spindle on

   Answer: a. Each pulse is one increment. The pulse rate is the speed and the count is the distance.

2. Why is classic GRBL on an Arduino Uno a weak match for this machine?
   - a) It cannot read G-code
   - b) It has only three axis outputs, so it cannot drive the two Y motors separately to square the gantry
   - c) It needs a Windows PC

   Answer: b. Both Y drivers would share one signal. grblHAL, FluidNC and LinuxCNC can treat them as a squared pair.

3. Four 3 A motors. Which supply is sensible with DM542 drivers?
   - a) 12 V, 3 A
   - b) 36 V, 10 A
   - c) 60 V, 20 A

   Answer: b. 36 V leaves margin below the driver's 50 V limit, and about two thirds of 12 A total is 8 A.

---

Previous: [Dual Y motors, squaring and racking](https://cnc.rohu.in/lessons/squaring.md) · Next: [Wiring it up](https://cnc.rohu.in/lessons/wiring.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
