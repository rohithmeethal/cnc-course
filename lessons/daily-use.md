# Running the machine day to day

Part of [CNC router course for the HTMCNC MK2](https://cnc.rohu.in/llms.txt). Build and run, lesson 26 of 32. Level: core. About 12 minutes. Interactive version: https://cnc.rohu.in/lessons/daily-use/

The routine around the cutting: starting up, reading the sender screen, changing a bit, and getting a job back after something interrupts it.

Your [first job](https://cnc.rohu.in/lessons/first-job.md) walked through one project. This lesson is about every job after that. Good habits here are what make the machine boring in the best sense: it does the same thing every time.

## Starting up

> On the web page: Interactive: Start of the session.

- Look over the table and the rails: nothing lying where the gantry will travel
- Mains on, then the electronics. E-stop released
- Connect the sender and home the machine
- Jog each axis a short way and listen. It should sound the same as yesterday
- Fit the bit and check the collet nut is tight
- Clamp the stock, then set X, Y and Z zero
- Dust extraction and ear and eye protection ready before the spindle starts

> **Why power goes on in that order**
>
> If the controller and the motor supply have separate switches, switch the controller on first and off last. Its outputs are then in a known state whenever the drivers have power, so no axis twitches. The sender connects after both.

## Reading the sender screen

Every sender shows the same few things, whatever its layout. Find these on yours before you cut anything.

| On screen | What it tells you |
| --- | --- |
| **State: Idle** | Ready and waiting. |
| **Run** | A program or a move is running. |
| **Hold** | Paused by feed hold. The position is still good. Resume carries on. |
| **Jog** | Moving because you pressed a jog button. |
| **Home** | A homing cycle is running. |
| **Alarm** | The controller has locked itself: a limit was hit, homing failed, or it has just been switched on and wants to be homed. Nothing moves until you home or unlock. |
| **Check** | A test mode that reads a whole file for errors without moving. |
| **Machine position** (MPos) | Where the axes are, measured from the home switches. It never changes meaning. |
| **Work position** (WPos) | Where the bit is, measured from the work zero you set. This is what your G-code uses. |
| **Feed and speed overrides** | Percent controls that speed up or slow down the programmed feed and spindle speed while the job runs. |

## Commands worth knowing

These work on GRBL, grblHAL and FluidNC. Your sender has a button for most of them, and you can also type them into its console line.

| Type this | What happens |
| --- | --- |
| `$H` | Run the homing cycle. |
| `$X` | Unlock after an alarm without homing. Use it only when you know why the alarm happened, and remember the position may be wrong. |
| `$$` | List every setting. Copy the list into a text file as a backup. |
| `?` | Report the state and the position right now. |
| `!` | Feed hold: slow to a stop, keeping position. |
| `~` | Resume after a feed hold. |
| Ctrl-X | Soft reset. Stops everything at once. If the machine was moving, treat the position as lost and home again. |
| `G10 L20 P1 X0 Y0` | Make the present spot X0 Y0 of the first work zero (G54). This is what the "zero X" and "zero Y" buttons send. |
| `G53 G0 Z-5` | Lift Z to 5 mm below the top of its travel, in machine coordinates. A safe first move before going anywhere. It needs a homed machine. |
| `G0 X0 Y0` | Go to work zero in X and Y. Lift Z first. |

## Changing a bit

1. **Stop the spindle and wait until it is still.** With a trim router, pull its plug. With a VFD spindle, stop it and keep your hand off the start button.
2. **Lift Z** so there is room for your hands and the spanners.
3. **Hold the bit** with a cloth or your fingers so it does not drop onto the table when the collet lets go. Loosen the collet nut with the two spanners, or with the spanner and the spindle lock button.
4. **Clean** the collet, the nut and the taper inside the spindle nose. Blow or brush the dust out.
5. **With an ER collet, click the collet into the nut first.** Push it in at a slight angle until it snaps past the ring inside the nut. Only then screw the nut onto the spindle. A collet that is dropped into the spindle loose, with the nut screwed on after it, grips off-centre and can jam.
6. **Insert the new bit** so the collet grips shank along at least three quarters of its length, with none of the flutes inside the collet and the shank not touching the bottom.
7. **Tighten firmly.** Two spanners squeezed together in one hand is the right amount. Do not use a hammer or a pipe.
8. **Set Z zero again.** The new bit sticks out a different amount. X and Y zero are still good.

## When a job is interrupted

Sooner or later a bit breaks, the power fails or something looks wrong halfway through. What you can save depends on one question: does the controller still know where the machine is?

| What happened | Is the position still good? | What to do |
| --- | --- | --- |
| You pressed feed hold | Yes | Look, fix, press resume. If you stopped the spindle, start it and let it reach speed before resuming. |
| A bit broke | Yes, if you used feed hold and not reset | Hold. Stop the spindle. Note the line number the sender shows. Lift Z, fit a new bit and set Z zero again. Restart the file from a little before that line. Most senders have "start from line". |
| E-stop or soft reset while moving | No | Home the machine. Your work zero is stored in the controller, so it is still right after homing. Restart the file from before the stopping point. |
| Power cut | No | When power returns: home, check the work zero by jogging to X0 Y0 above the stock, then restart from a line before the cut stopped. This recovery is the strongest reason to fit home switches. |
| Motors lost steps (a shift in the cut) | No, and the controller does not know it | Stop. Home. Find the cause before restarting: a clamp in the way, too much depth, too much speed. The fault finder lists them. |
| The sender lost its connection | Usually no | Reconnect and home. If it happens when the spindle starts, it is electrical noise: see the wiring lesson. |

> **Restarting from a line, safely**
>
> Pick a line that is a rapid move at safe height, just before the cut you want to redo. The sender must first replay the setup words from the top of the file (units, absolute mode, spindle on, feed rate). "Start from line" does this for you. If you instead cut the file in two by hand, copy the setup lines into the second half. Always do the restart with a hand on feed hold.

## Shutting down

> On the web page: Interactive: End of the session.

- Spindle stopped. Lift Z and jog the gantry to the back so the table is clear
- Take the bit out and put it back in its case
- Vacuum the table, the rails and the screws
- Rest the Z axis on a block of wood if it tends to sink
- Electronics off, then mains off at the wall. Unplug a trim router
- Note anything odd in the log: a new noise, a loose bolt, a setting you changed
- In humid months, wipe the rails and screws with an oily rag and cover the machine

## Keep three records

- **A settings backup.** The text of `$$` saved in a file, and a photo of the driver switch positions. If the controller ever resets itself to defaults, you are back in five minutes.
- **A feeds notebook.** Material, bit, rpm, feed, depth, and how it went.
- **A machine log.** Date, hours run, what was tightened, greased or replaced, and any backlash and squareness measurements. The [maintenance lesson](https://cnc.rohu.in/lessons/maintenance.md) uses it.

> ### Remember
>
> - Same start-up and shut-down routine every time.
> - Know your state line: Idle, Run, Hold, Alarm.
> - Feed hold keeps position. Reset and E-stop do not.
> - After any loss of position: home first, then restart from a safe line.
> - New bit means new Z zero. X and Y stay.
> - Back up your settings.

## Check yourself

1. A bit snaps in the middle of a job. Which action keeps the most of your work?
   - a) Press E-stop
   - b) Press feed hold, stop the spindle, note the line number
   - c) Switch off at the wall

   Answer: b. Feed hold keeps the position, so only Z needs re-zeroing after the new bit goes in.

2. After a power cut, why can you often carry on with the same job?
   - a) The motors remember where they were
   - b) Homing gives back the machine position, and the stored work zero is measured from it
   - c) The sender guesses

   Answer: b. Machine zero comes from the switches and the work zero is stored as an offset from it, so homing restores both.

3. You have just changed the bit. What must be set again?
   - a) X, Y and Z zero
   - b) Z zero only
   - c) Nothing

   Answer: b. A different bit sticks out a different amount. X and Y have not moved.

---

Previous: [Your first job, start to finish](https://cnc.rohu.in/lessons/first-job.md) · Next: [Safety](https://cnc.rohu.in/lessons/safety.md) · All lessons: [llms.txt](https://cnc.rohu.in/llms.txt)
