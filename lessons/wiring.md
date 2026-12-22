# Wiring it up

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Electronics and software, lesson 13 of 32. Level: core. About 13 minutes. Interactive version: https://cnc.rohu.in/lessons/wiring/

Wiring is where most first builds lose a weekend. A few rules, followed every time, prevent nearly all of it.

> **Mains can kill**
>
> The power supply and any spindle drive carry 230 V. Wire the mains side with the plug out of the wall, cover every mains terminal, earth all metal, and feed the machine through an RCCB (30 mA) and a correctly rated MCB. The RCCB trips if current leaks to earth, for example through you. The MCB trips on overload or a short circuit. You need both. If you are not sure about the mains side, have an electrician do that part. The low-voltage side is safe to learn on.

## The map

This shows one axis. The other three motors and drivers are wired the same way, and the two Y drivers each get their own signals if your controller supports squaring.

> On the web page: Interactive: Wiring map for one axis. Click a wire group or a box to see what it carries and the rule for wiring it.

## Finding the motor coils

A stepper has four wires: two for coil A, two for coil B. Colours are not standard. To find the pairs, set a multimeter to resistance. Two wires of the same coil read a few ohms. Wires from different coils read open circuit. No multimeter handy? Touch two bare wire ends together and turn the shaft by hand. If it becomes noticeably harder to turn, those two are a pair.

Connect one pair to A+ and A−, the other to B+ and B−. If the motor turns the wrong way, do not swap wires. Change the direction setting in the controller.

> **The rule that saves drivers**
>
> Never connect or disconnect a motor while its driver is powered. The collapsing current in the coil makes a voltage spike that destroys the driver's output stage instantly. Power off, wait ten seconds, then touch the plugs.

## The terminals on a driver

A DM542 and its relatives have two green terminal strips. The names are printed beside each screw.

| Terminal | Connect to | Note |
| --- | --- | --- |
| PUL+ and PUL− | The controller's STEP output for that motor | One pulse here is one microstep. |
| DIR+ and DIR− | The controller's DIR output | Sets which way the motor turns. |
| ENA+ and ENA− | The controller's ENABLE output, or leave both empty | Left empty, the driver is always on, which is fine to start with. |
| +V (or VDC) and GND | The 36 V supply, plus and minus | Each driver gets its own pair of wires back to the supply. Do not chain from one driver to the next. |
| A+, A−, B+, B− | The two motor coils | One coil pair to A, the other to B. |

Each signal has a plus and a minus because it drives a tiny light inside the driver (an opto-isolator), which keeps motor noise out of the controller. Two ways of wiring it are common. Either join all the plus terminals to the controller's 5 V and take each minus terminal to its STEP, DIR or ENABLE pin. Or take each plus terminal to its pin and join all the minus terminals to the controller's ground. Your controller board's manual shows which one it expects. Many boards made for external drivers have a labelled plug per axis that settles it for you.

## Wire sizes

| Run | Wire | Why |
| --- | --- | --- |
| Mains to the power supply and VFD | 1.5 mm², three-core with earth | Carries the full load. Fuse or MCB to suit. |
| Power supply to each driver | 0.75 to 1 mm² (18 AWG) | Up to 3 to 4 A each. |
| Driver to motor | 0.75 mm² (18 AWG), four-core, shielded, flexible | Moves in the cable chain all day. |
| Limit switches, probe, E-stop signal | 0.3 mm² (22 AWG), two-core, shielded | Tiny currents. The shield matters more than the thickness. |
| VFD to spindle | 1.5 mm² four-core, shielded, flexible | Three phases and earth. |
| Earth wires | Same size as the mains wire, green and yellow | To one common stud. |

## Inside the electronics box

- **Mains comes in through a switch and a fuse or MCB**, then goes to the power supply. Nothing else touches mains.
- **Keep the noisy things on one side** (power supply, drivers, VFD if it is in the same box) and the controller on the other. Cross signal wires over power wires at right angles, and do not run them side by side.
- **Crimp a ferrule on every stranded wire** that goes under a screw terminal. Loose strands are the classic cause of a short.
- **Label both ends of every cable**: X, Y1, Y2, Z, and each switch. You will thank yourself at the first fault.
- **Give it air.** Drivers and the supply make heat. A fan blowing in through a filter, and a vent at the top, is enough.
- **Use plugs between the box and the machine**, such as GX16 aviation connectors, so the box can be taken off. Remember the rule: never pull a motor plug with the power on.

## Setting the driver

Each driver has a row of small switches. They set the motor current and the microstepping. The table for decoding them is printed on the driver's case.

> On the web page: Interactive: Driver switches and what they do. Set the motor current and the microstepping, then send pulses. The table is from a common DM542.

Send pulses at two different microstep settings. The same 200 pulses turn the shaft half as far when you double the pulses per turn.

For your 3 A motors, pick the setting whose RMS value is at or just under 3 A. The table on the driver shows two columns, peak and RMS. RMS is the steady, heating value of the current and is the one to match to the motor's rating. On a DM542 that is the 4.2 A peak, 3.0 A RMS row. If the motors are too hot to keep a hand on after an hour, go one setting lower. For microstepping, 1600 pulses per turn (1/8) is a good balance.

## Limit switches: wire them normally closed

A switch has three terminals: common (C), normally open (NO) and normally closed (NC). Use C and NC. Current flows through the switch all the time and stops when the switch is pressed.

> **Why normally closed?**
>
> Think about what happens when a wire breaks or a plug falls out. With NC wiring the signal disappears, which looks exactly like a pressed switch, so the machine stops and tells you. With NO wiring a broken wire looks like "not pressed" for ever, and the first you know of it is the gantry hitting the end stop.

## Noise: the invisible problem

Motor cables carry current that is switched on and off tens of thousands of times a second. A spindle cable is worse. Each acts as a small radio transmitter, and the limit switch wires next to them are aerials. The result is false limit alarms, lost USB connections and jobs that stop for no reason. The defences:

- **Shielded cable** for motors and switches. Your kit includes 18 AWG 4-core for motors and 22 AWG 2-core for switches, both shielded.
- **Earth each shield at the electronics box end only.** Connected at both ends, the shield becomes a loop that carries noise itself.
- **One earth point.** Run every earth wire to a single stud in the box, like the spokes of a wheel.
- **Keep power and signal apart.** Do not bundle switch wires with motor or spindle cables. In the cable chains, put them on opposite sides.
- **Earth the frame.** Anodised extrusions do not conduct reliably to each other through the coating. Run an earth wire to each major part: both Y beams, the gantry and the Z axis.

## Cable chains

Your machine has two runs, made by clipping the kit's three one-metre lengths together. The Y run lies beside the left beam and carries every cable from the gantry back to the electronics box. The X run rides on top of the gantry and carries the cables of the Z axis and the spindle. The Z axis moves so little that its cable just hangs in a free loop. Leave cables slightly loose inside the chain so they can slide rather than stretch, never tie them tight to the links, and leave a service loop at each end. Use flexible stranded cable. Solid-core wire work-hardens and snaps after a few thousand bends.

## The E-stop

Mount a red mushroom button where your hand reaches without thinking. Wire it normally closed, like the limit switches. The simple version tells the controller to halt. The better version also drops a contactor (a heavy relay) that removes power from the drivers and spindle, so it works even if the controller has frozen.

> ### Remember
>
> - Mains side: covered, earthed, protected, or done by an electrician.
> - Never unplug a motor from a live driver.
> - Switches and E-stop normally closed, so a broken wire stops the machine.
> - Shields earthed at one end, all earths to one point, signals kept away from power.

## Check yourself

1. A motor turns the wrong way on first test. What should you do?
   - a) Swap two motor wires while it is running
   - b) Change the direction setting for that axis in the controller
   - c) Replace the driver

   Answer: b. A setting change is instant and safe. Unplugging motor wires under power kills drivers.

2. Why are limit switches wired normally closed?
   - a) It uses less wire
   - b) A broken wire then looks like a triggered switch, so the machine stops safely
   - c) Normally open switches wear out faster

   Answer: b. Fail-safe wiring: any fault in the circuit produces the safe result.

3. Where should a cable shield be connected to earth?
   - a) At both ends
   - b) At the electronics box end only
   - c) Nowhere

   Answer: b. One end only. Earthing both ends forms a loop that picks up and carries noise.

---

Previous: [Controller, drivers and power supply](https://cnc.rohu.in/lessons/controllers.md) · Next: [Limit switches, homing and zero](https://cnc.rohu.in/lessons/homing.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
