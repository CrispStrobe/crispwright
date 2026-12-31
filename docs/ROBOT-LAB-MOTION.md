# Reviewing Robot Lab motion

In **Simulate → Show → Show statistics**, open **Motion review**. Select a
moving body to inspect the configured and solver masses in grams and the
norms of the inertia tensors in kg·mm². The norm summarizes all nine
entries. The response about a specific shaft also depends on its direction
and distance from the centre of mass.

Run a program, pause, then select a hinge or slider. The graph shows degrees
or millimetres over the last 20 seconds of accepted poses. Scrubbing moves
the existing replay cursor. Resuming continues at the live state.

Select a second body and choose **Check replay**. **Show parts** displays
the earliest overlap observed during the search and highlights the parts in
the 3D view. This is a temporary view. It leaves the program, physics,
measurements, drawing ink and saved project untouched.

## Checking a whole recording

Choose **Check whole robot** to include every body pair with at least one
moving body. The ground and static obstacles participate. The count includes
excluded pairs. Open **Review finding** to select a body pair. The list
starts with observed overlaps in time order, followed by pairs that need
more samples. **Show parts** jumps to the selected pair's earliest observed
overlap. **Cancel check** stops the scan without changing the recording.

A finding describes the collision proxies. A tyre or outrigger reported
against the ground can indicate a loaded support. Check the part names
and the pose before interpreting it as a build error. An unresolved
interval can precede a witnessed overlap. Its exact onset is then unknown.
A hinge turning half a revolution or more between recorded poses is flagged
on the affected pairs. A short quaternion arc alone cannot tell which
direction the shaft travelled or how many turns it made. The checker
retains a warning even when the two saved orientations are identical.

**First overlap in replay** gives the time range for the selected body
pair to exceed the 0.2 mm allowance. **Show parts** shows the pose at
the upper end. In the CLI, `hit.earliestPossibleTime` and `hit.time` give
the two bounds in milliseconds. If a pair has an unresolved earlier
interval, ambiguous rotation or an interrupted search, it has no lower
bound. The time range applies to the interpolation of the saved poses.
It cannot establish when a real foot first touched the floor.

The editor uses elapsed VM time to decide when to sample (at least
33 ms apart during a run). It timestamps each pose with its last
completed 5 ms physics step. At 30 Hz the first three clock readings
are 33.33, 66.67 and 100 ms. The corresponding poses and rope readings
are from 30, 65 and 100 ms. A partial tick changes the elapsed time
without producing a second copy of the same pose.

The VM clock can advance repeatedly between paints. In a touch
browser run with software rendering, sampling only on screen updates
saved 20 poses across 4.67 s. One gap spanned 822° of hinge travel.
The recorder now listens for accepted advances and keeps the final
paused pose. A slow display no longer discards intermediate advances.
Large individual solver batches and very fast shafts can still leave
uncertain intervals.

The worker can solve up to 20 steps in one batch. If four 30 Hz
ticks queue behind the first, the next batch has 27 steps due. It
drops seven steps (35 ms). After five ticks the elapsed clock reads
131.67 ms and the pose is at 130 ms. The remainder carries into the
next step. Previously the clock advanced to 133.33 ms, so the sum of
elapsed and dropped time exceeded the time requested.

### How the search stays bounded

The checker encloses each collider's path in boxes for groups of eight
intervals. Adjacent groups form a tree. For an angular change θ and a
point at distance r from the body origin, each coordinate's interpolation
error is bounded by r θ² / 8. This follows from the second derivative of
constant-speed rotation. Translation of the body origin is linear.
Expanding the endpoint boxes by this amount encloses intermediate motion,
including a tip swinging past an obstacle clear of both endpoints. A
sphere needs only the offset of its centre. Each scan builds these bounds
once and shares them across pairs.

The narrow check projects relative translation onto the separating
direction. A tyre moving along a surface therefore incurs no closing
speed from its forward travel alone. For an oblique cylinder the bounding
square can extend beyond the actual disk. Closest points on the two
solids suggest additional directions. A direction can dismiss a candidate
only when the full projected shapes and remaining travel allow it.
The build editor uses the same disk projections and measures distances to
a cylinder's flat caps and rim. Tolerances are lengths in the caller's
units, LDraw units during building and metres during replay.

For perpendicular shafts the overlap test reduces each radius by half
the allowance and keeps the flat ends in place. Along a shaft axis only
the other radius contributes. Across both shafts the two reductions add
up. The swept boxes allow for the smaller reduction. When the shafts can
turn through a right angle, the narrow check projects the two disks onto
the direction being tested. This keeps the search consistent with the
overlap test at a shaft end.

The regression moves a shaft from 110.02 to 109.62 mm in 100 ms.
With a 100 mm half-length, 10 mm radius and 0.2 mm allowance, the
threshold is near 109.90 mm. The previous search discarded the first
half of the interval and reported 50 ms. The revised bounds enclose
30 ms. The test varies the approach direction, body order, allowance
and crossing time across 2,352 cases.

The normal of a box face that does not turn remains a separating axis
candidate throughout the interval. The other part may be a box, a
sphere or a cylinder. Both Build and replay project the actual disk
onto the face normal. The cross product of the cylinder axis and the
normal retains small tilts even if their dot product rounds to one.
The checker bounds translation and rotation along the face normal
against the same 1 nm cutoff used in Build.
It allows for rounding separately on the body positions and on the
local geometry rotated around each pivot. This keeps the check useful
when the entire model is translated.

A separation proof covers both endpoints. The search tests the
initial pose explicitly and rechecks the final pose only for parts
still capable of contact there. A hit beginning after the last
subdivision midpoint is still visible. In the sliding test a sphere,
box and cylinder each reach the later impact in 21 probes out of
a budget of 200. A separate 4 nm inward movement still registers.

The angle comes from the distance between the two unit quaternions,
choosing their nearer signs. For a 16 nanoradian rotation their dot
product rounded to one even though a corner 1.002 m from the pivot
moved 16 nm. The old search reported an exact endpoint hit at 100 ms.
The checker now brackets the crossing at 74.829–74.854 ms, rounded
outwards. The travel test varies the angle, approach speed, quaternion
sign, body order and crossing time. All 5,292 ranges contain the
calculated onset. The widest spans 0.0367 ms or less over a 100 ms step.

The search used to stop below 0.01 mm of remaining travel. Two crane
feet crossed the threshold within that distance. The last part tested
at 350 ms could win even though the other foot crossed first. The search
now splits candidate intervals down to 1/4096 of a sample interval.
The earliest span still capable of contact across all candidate parts
sets the lower bound. If a probe witnesses overlap within 1/1024 of
the sample interval from that bound, the range covers the remaining
uncertainty. A wider gap still produces a warning. For pairs containing
a box with fixed orientation, an inconclusive miss can stop early
when remaining motion falls within the rounding allowance. Other pairs
keep the 1 nm stopping distance. An inconclusive miss still contributes
to the uncertainty in either case.

Per pair, the default search allows 50,000 candidate checks and 50,000
narrow probes. The full scan admits up to a million collider samples and
4,096 body pairs. It stops starting pairs after two million narrow probes.
A limit produces an incomplete result. A connection excluded from the
simulation gives no clearance evidence.

### Script a recording from the terminal

Run the [crane scenario](../test/fixtures/bw-sim/crane-reverse.json) from
the repository root. It changes the stop in memory through the Build
editor, winds the line, reverses and checks the length after each phase.
The original LDraw file stays unchanged.

```sh
node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs \
  --scenario test/fixtures/bw-sim/crane-reverse.json --trace > crane.json
```

```json
{
  "model": "crane.ldr",
  "mat": "plain",
  "hoistStopsMm": {"hoistCord": 36},
  "phases": [
    {"ms": 5200, "motors": {"C": -300}, "expect": {"freeMm": {"hoistCord": [35, 36]}}},
    {"ms": 1500, "motors": {"C": 300}, "expect": {"freeMm": {"hoistCord": [54, 57]}}}
  ]
}
```

Use a shipped model name or a path relative to the JSON file. Use
`./crane.ldr` for a local file that shares a catalogue name. Set `mat` to an
[editor mat ID](../overlay/scratch-gui/src/lib/bw-sim/world/mats.js)
to include its starting pose, surface, obstacles and loads. IDs are
case sensitive. Omit `mat` to keep the model at its authored placement.
Even the Plain mat sets a starting pose.

The optional `hoistStopsMm` map uses rope identifiers from the model.
A value of `null` removes that stop for the run. The CLI writes edited
transforms in memory with the same twelve decimal places as Build.
Rounding them to six changed which crane foot reached the floor first.

* Give each phase a positive `ms` duration in multiples of the 5 ms
  controller tick. The full script fits in the editor's 20 s replay window.
* Set multiple motors together in `motors`. A number requests a signed
  speed in degrees per second. The strings `"hold"`, `"brake"` and
  `"coast"` select a stop action. Omitted motors keep their command.
  The keys in `initial.angleDeg` list motor ports, using actuator IDs
  for repeated ports on a model with multiple hubs.
* Each optional `expect` entry checks an inclusive range at the end of
  that phase. Use `angleDeg` or `speedDps` by motor and `freeMm` or
  `tensionN` by rope. Check the names in `initial` when two ropes follow
  the same route.
* Add `"sampleHz": 30` beside `"mat"` to reproduce a steady 30 Hz
  VM clock. The CLI accepts whole rates from 1 through 200 Hz.
  At each scheduled time it takes the last completed physics step.
  At 200 Hz it tests every step. This changes how many poses the
  checker inspects. The physics rate stays at 200 Hz.
* The command prints a JSON array with a single recording. `phases`
  reports cumulative end times, commands and measurements. Add `--trace`
  to include `samples`. Omitting `sampleHz` keeps the 35 ms interval.
  Each phase boundary adds a sample if needed, without shifting the
  later samples. For example, the 5,200 ms reversal falls between
  5,180 and 5,215 ms on the default schedule. The same poses go
  through the collision check even when `--trace` is absent.
* Add `--compare-steps` to [check the effect of sampling](#how-sampling-affects-the-time-estimate)
  against every 5 ms pose in the same run. This works with or without
  `--trace`. The top-level findings and trace keep the requested schedule.

An input or simulation error exits with status 1. Incomplete collision
coverage in either scan gives status 2. A missed range gives status 3 after all phases
finish. If both happen, status 2 takes precedence and `failures` still
lists the missed ranges. Check `findings` and `unresolved` even on
success. A contact can be part of the design, such as a wheel on the floor.

### Five example recordings

The replay CLI drives one motor continuously on each example. It records
a pose every seven 5 ms controller ticks. The short run spans 4.2 s and
`--full` spans 19.985 s. Exit status 2 means the checker hit a work
limit. Read the findings even when the command succeeds.

| Model | Port and speed (°/s) | Body pairs | Excluded | Short run hits | Long run hits |
| --- | ---: | ---: | ---: | ---: | ---: |
| Driving base | A +300 | 10 | 3 | 0 | 0 |
| Gearbox | A +300 | 36 | 15 | 0 | 0 |
| Excavator | C +300 | 325 | 31 | 3 | 4 |
| Crane | C −300 | 91 | 14 | 1 | 1 |
| Differential car | A +300 | 136 | 24 | 0 | 0 |

Before the hoist change below, the short recordings reached the old checker’s limit on
29 pairs. The new scan finished all 598, including 87 excluded connections.
Narrow probes fell from 4,173,103 to 39,044, excluding work to prepare
the bounds. Both found the same four possible overlaps with the floor.
That run left three checks near the onset of those contacts uncertain.

With the current checker, both recordings cover all 598 pairs, including
87 exclusions, with no unresolved checks. The short run uses 19,662
narrow probes and the long run uses 111,039. Before reusing the interval
proof at its endpoint, the counts were 39,141 and 221,878. The same
parts are first observed at the same times. The lower bounds are tighter
for both excavator wheels and the rear ball.

The long excavator run has 3,998 poses at 200 Hz. Two actuator pairs
previously exhausted their 50,000 probes apiece. Three ground contacts
also lacked a lower time bound. Reusing the separation proof and
refining against the fixed floor reduced the total from 358,556 probes
to 184,873. All 325 pairs finished and all four contacts have bounds.

At 12.8625 s the differential car's front left tyre bounding box appeared
to intersect the steering tie rod. Projecting the cylinder and rod along
a separating direction gives at least 4.14 mm of clearance at that pose.

## Winch travel and the crane

In **Build**, select any part on the rope route. In **Properties** set
**Hoist stop (mm)** to the length to leave between the last guide (or
the drum on a direct winch) and the tie point. Use at least 2 mm and
less than the entire cord length. Clear the field to remove the switch.
Changes support undo, redo and saving. Older ropes have no stop.

Pause in **Simulate** and open **Motion review**. A configured rope
shows the threshold and its free length at the selected sample. At an
interpolated contact the panel labels the recorded sample it used.
A hit exactly on a recorded pose selects that frame for the slider,
readings and 3D view.

With the Plain mat and 35 ms samples, the scripted 36 mm crane run
shows the right front outrigger crossing the 0.2 mm floor allowance
first. The bounds round outwards to 343.48–343.50 ms. All 91 body
pairs are accounted for, including 14 exclusions, with zero unresolved
checks. The preview shows the interpolated pose and labels the 315 ms
reading of 85.63 mm. Move the slider forward one step for the 350 ms
pose and 85.11 mm reading.

### How sampling affects the time estimate

Run one simulation and check two recordings of it.

```sh
node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs \
  --scenario test/fixtures/bw-sim/crane-reverse.json --compare-steps
```

`stepReview` includes the initial pose and every completed physics step.
It has its own counts and findings. An index in these findings addresses
the 5 ms recording. The controller and solver run only once. The two
recordings share poses at common times. When all poses already appear
in the requested recording, the CLI reuses its scan.

`stepReview.comparisons` matches findings by body pair, even when
their order changes. `recorded` and `everyStep` each report a `hit`,
an `unresolved` check without a hit, or `clear` for a pair absent
from a completed scan. An absent pair in an incomplete scan is
`unknown`. If a recording exceeds the collider sample limit the CLI
discards its poses, counts the remaining frames and marks that scan
incomplete. The other recording can still finish.

For two hits, `sameParts` compares the parts at the first observed
overlap. `observedDeltaMs` subtracts the every-step hit time from
the recorded hit time. A positive value means the recorded path
showed the overlap later. `rangesOverlap` compares the two time
ranges and is omitted if either lower bound is unknown. A hit can
still have earlier unresolved checks. Inspect both findings before
interpreting the time difference.

Run the same script with the indicated `sampleHz` values. At 200 Hz
there are no skipped physics steps. All five runs selected the right
front foot, checked all 91 pairs and left zero unresolved checks.
The motor and rope readings agree exactly at every shared sample.

| Sampling | Poses | Surrounding poses (ms) | First overlap bounds (ms, rounded outwards) |
| --- | ---: | ---: | ---: |
| Default, every 35 ms | 194 | 315–350 | 343.488–343.494 |
| 30 Hz | 202 | 330–365 | 341.689–341.694 |
| 60 Hz | 403 | 330–350 | 341.855–341.858 |
| 100 Hz | 671 | 340–350 | 341.928–341.930 |
| 200 Hz | 1,341 | 340–345 | 341.971–341.973 |

Each range describes the path interpolated between its own two poses.
The default estimate differs from the every-step estimate by about
1.52 ms, much more than either range spans. At 1 Hz the nine saved
poses put the same foot at 930.18 ms, about 588 ms late. The sparse
recording flags 288 unresolved checks, while its 1,341-pose comparison
flags none. Even the every-step result interpolates between poses.

### How the stop works

Free length means line available below the guide. It can exceed the
actual distance to the tie when there is slack.

The optional LDraw line `0 !BW HOIST_STOP hoistCord 80` names the rope
and sets the threshold in LDraw units (80 × 0.4 mm = 32 mm). The crane
uses four studs to allow room for the suspended V-frame and the guide.
The compiler carries the setting into the rope coupling in metres.
The simulation follows the signed ratios from the drum to its motor.
When the free length reaches the threshold, the switch suppresses the
winding request while allowing reverse. The motor retains damping in
torque mode. Velocity or position requests can resume if guide motion
releases the switch. No position, cable length or encoder is reset.

This virtual switch limits motor drive. Momentum can carry the drum
past the threshold, and an external force or moving boom can change
the distance further. A passive drum has no drive to interrupt. Leave
room for braking and verify the actual movement in replay.

Run `scripts/review-robot-replay.mjs --hoist` to compare the shipped
crane with a copy that omits only its switch. Each run winds C at
−300°/s for 20 s then requests +300°/s for 2 s. The controller runs
every 5 ms. The command records the shortest free length, drum turns,
line at reversal and payout as well as replay findings.

Without the switch the counterweight and boom show a possible overlap
at 4.8371 s, followed by the stop and axle pin at 4.9876 s. The original
19.985 s replay had 198 intervals of ambiguous hinge travel. The old
2 mm solver floor let the drum keep counting turns when no line remained.
Reversing for two seconds still left the line at that floor.

With the switch the shortest line was 31.19 mm and two seconds of
reverse paid out 27.72 mm. The outrigger still presses against the
floor. Neither mechanism overlap nor the fast guide motion appeared.
These are simulated collision shapes. The switch is a model setting
and would need a separate implementation on a physical crane.

### Testing an edited stop

The worker test changes the crane setting in Build from 32 to 36 mm,
serializes the edited model, and loads it on the Plain mat in two
simulations. Free line and tension agreed exactly in all 67 samples
taken at 100 ms intervals.
The main thread and worker reported the same poses, encoders and motor
state before and after reverse, with zero controller disagreements.

| Phase at 300°/s | Time | Free line |
| --- | ---: | ---: |
| Initial | 0 s | 88.880 mm |
| Stopped, just before reverse | 5.2 s | 35.249 mm |
| After reverse | 6.7 s | 55.611 mm |

Run the four worker checks with
`node --import ./scripts/lib/register-gui-scope.mjs --test --test-name-pattern='30 Hz|first outrigger contact|an edited crane hoist' test/bw-sim-physics-worker-session.test.mjs`.

Both touch checks use `scripts/verify-sim-lab-browser.mjs --part=ui`.
They edit the stop, drive motor C, select the outrigger contact with
**Show parts**, scrub to the start, then reverse at the live stop.
The motor API starts the clock. Tapping Run as well starts the example
program, which holds C while it raises and slews the boom.

- With `--ui-only=hoist`, the worker first advances in ten steps of
  35 ms, matching the CLI recording. The test measures both front
  feet in the displayed pose. At 343.493 ms the right overlaps the
  floor by 0.200002 mm and the left by 0.178413 mm. It also checks
  the slider and the next recorded sample.
- With `--ui-only=motion`, the normal VM clock runs at 30 Hz.
  With one accepted reply per tick, interpolation between the 330
  and 365 ms poses gives a preview at 341.69 ms. The panel shows
  85.41 mm from 330 ms and 84.89 mm at the next sample. Previously,
  using elapsed time for these poses gave a preview at 344.47 ms.
  If the worker combines ticks it can return a different set of poses.

The stopped clock stays put during review. A Pause tap can arrive late
on a slow display, so the test measures payout at the first sample
1.5 s after reversing and checks the live position separately.

### Releasing a stalled SPIKE motor

The virtual hub used to wait for movement before clearing its simulated
stall load. That same load prevented the controller from starting a
reverse trajectory. The hub now keeps the blocked direction in its
worker state. Opposite demand releases that stall and restarts the
trajectory at the measured encoder position. Continuing to drive into
the obstruction leaves the stall in place. A second obstruction can
stall the motor again.

Hold and zero speed could also clear the visible stall flag while
leaving the controller at full duty against the obstruction. The hub
now distinguishes a change to zero demand from continued zero demand.
With a locked shaft, either command removes the old effort in one
5 ms tick. Moving the shaft two degrees then produces opposing torque.
An additional ten degrees of displacement keeps that torque saturated
for the full 500 ms test without moving the reference to the new angle.

The table reports free line paid out in the 1.5 s after reversing.
Both runs use the 32 mm switch, with 5 ms controller updates.

| Requested speed | Reverse at | Solver | Shortest line | Previous controller | Current controller |
| --- | ---: | ---: | ---: | ---: | ---: |
| 300°/s | 6 s | 200 Hz | 31.19 mm | 0.09 mm | 20.38 mm |
| 300°/s | 6 s | 400 Hz | 31.12 mm | 0.10 mm | 20.55 mm |
| 1100°/s | 3.5 s | 200 Hz | 29.26 mm | 0.10 mm | 54.88 mm |
| 1100°/s | 3.5 s | 400 Hz | 29.26 mm | 0.10 mm | 55.07 mm |

## Comparing a geared arm at two solver rates

Pause, open **Motion review → Gear stop bench**, choose a motor speed and
stop offset, then press **Compare solver rates**. The test drives an 8-tooth
gear against a 24-tooth gear on a clamped frame. An arm on the output shaft
hits a wall. Offset is the distance from the shaft to the wall's centre
along the sweep direction, in LDraw units (1 LDU = 0.4 mm). Negative speed
puts the wall on the opposite side.

This is a reference mechanism. It runs in its own disposable worker with a
fresh virtual SPIKE hub. It uses no geometry, program or recordings from
the open project. Changing a setting, closing the test or running the
project cancels an outstanding comparison. A browser without workers can
still use the existing replay tools.

The first comparison runs at 200 and 400 Hz. Each run lasts four simulated
seconds. Check the final arm angles and signed motor work in rate order.
The two curves show the motor's mean torque over each 5 ms controller tick.
The graph follows the slider with a 200 ms window. **Peak difference**
returns to the tick with the largest absolute torque disagreement. The
reported maximum angle difference is measured on the motor shaft and may
occur at another time.

Try 120°/s at 39 LDU and press **Largest speed change**. At 665 ms the
encoder reports 113.18 and 111.60°/s. Choose **Speed at tick end** to see
−8.61 and −26.03°/s. Both arms had already begun to rebound by the end of
the tick. Use **−5 ms** and **+5 ms** to inspect adjacent ticks.

Enable **Use previous solver** and run the test again. Both arms still
stop, yet torque differs by 55.68 mN·m at 670 ms. Select 400 / 800 Hz to
see the finer comparison. The first result remains available. The bench
and CLI share the fixture, run loop, checks and refinement rule. Neither
changes the open project's solver settings.

## What the results mean

* **Small inertia repaired** means Jolt substituted a one-metre sphere for
  the shape. Robot Lab restores the scaled collider tensor, then checks the
  full local matrix, including off-diagonal entries. The relative Frobenius
  error limit is 100 ppm and the mass limit is 10 ppm. An invalid transfer
  stops initialization. The displayed error is measured at that stage.
* **Solver adjustment** covers subsequent tuning such as gear floors and
  rotor contributions. A body can have both labels. The collider mass
  distribution is a modelling assumption. For physical parts, measure the
  actual values separately.
* A motion check uses the compiled collision shapes and honours whole-body
  and per-part exclusions, including lists that allow only specific contacts.
  Linear interpolation of body origins and shortest-arc rotation approximate
  travel between samples. A separating projection wider than the remaining
  travel bound rules out an overlap beyond the 0.2 mm allowance. The search
  refines possible hits in time order. Narrow gaps, depth or work limits can
  leave unresolved checks. An excluded connection gives no clearance result.
* Round shapes can give conservative hits. Flexible elements, full turns
  between samples, exact tooth shapes and events missing from the recorded
  path require separate checks. Inspect the highlighted pose before changing
  the build. The slider follows recorded frames and the highlighted preview
  can fall between them.

## Reproducing the checks

Use a linked checkout with the GUI overlay applied. Run these from the root.

```sh
node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-lab.mjs > bodies.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs > replay.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs --full > replay-full.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs --hoist > hoist.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --floors --strict > rates.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --only stop --extended --strict --trace > extended.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --only stop --extended --strict --hz 400 > high.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --only stop --sweep --previous --refine > previous.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --only stop --fixed --refine > fixed.json
# The motion run includes the crane. To check just the crane, use --ui-only=hoist.
node scripts/verify-sim-lab-browser.mjs --part=ui --ui-only=motion
node --import ./scripts/lib/register-gui-scope.mjs --test --test-concurrency=1 \
  test/bw-sim-motion-precision.test.mjs test/bw-sim-motion-review.test.mjs \
  test/bw-sim-travel.test.mjs test/bw-sim-overlap.test.mjs test/bw-sim-gear-trains.test.mjs \
  test/bw-sim-replay-readings.test.mjs test/bw-sim-physics-worker.test.mjs
```

The catalogue check initializes each distinct standard LDraw model once.
The 2026-12-27 run covered 147 files and 984 dynamic bodies. All passed,
with a maximum relative tensor error of 1.242 ppm. It counted 297 repairs,
278 inertia adjustments and 194 mass adjustments. These sets overlap.

In the signed creep test the native solver reported movement at 0.005°/s
while leaving the orientation fixed at 200 Hz. The core now applies an
angular increment only on an active body when the rotation is unchanged and
the increment is between 10⁻¹² and 10⁻⁶ radians. It preserves the solved
centre of mass, samples again after rollback and leaves native changes alone.
The tests cover both directions, 200 through 1,600 Hz, offset bodies,
sleep, limits, a geared load, impulse and a 100 g weight on a 100 mm lever.

### Slow travel on a tilted shaft

The first correction worked from the identity pose but rounded the result
to single precision after every step. Once a shaft has turned, each
increment can be smaller than the spacing of the quaternion components.
A nonzero reported velocity can then accompany a stationary shaft, or a
one-float change can overstate the actual movement.

These runs turn a centred 10 mm cube at a requested 0.005°/s for one second.
Quaternions use x, y, z, w order.

| Starting orientation | Solver | Original correction | With retained precision |
| --- | ---: | ---: | ---: |
| Identity | 1,600 Hz | 0.005000° | 0.005000° |
| Quarter turn about Y | 200 Hz | 0.004829° | 0.005000° |
| Quarter turn about Y | 1,600 Hz | 0.007667° | 0.005000° |
| (0.5, 0.5, 0.5, 0.5) | 200 Hz | 0.005464° | 0.005000° |
| (0.5, 0.5, 0.5, 0.5) | 1,600 Hz | 0° | 0.005000° |

The core retains the unrounded orientation across small steps while its
rounded components agree with the body's pose. It drops the value on
sleep, a native change or a step outside the correction range. A worker
checkpoint saves this state even before the first visible movement.
The rollback regression discards a later fast command and checks the
second step against the original run, component by component.

## Loaded comparisons

Use `--trace` to retain each tick's motor angle in degrees, mean torque in
N·m, final shaft speed (`speedDps`), speed supplied to the controller
(`encoderDps`), both in degrees per second, and cumulative work in joules.
The two traces in each comparison follow the order of the runs.

The virtual hub and control loop run every 5 ms. Only the number of physics
steps per tick changes. Compare a base rate of 200, 400, 800, 1,600 or
3,200 Hz against twice that rate. Torque is averaged over each tick.

For each step, multiply the motor impulse by the mean of the initial and
final signed joint velocities. The sum in `workJ` matches the change in
kinetic energy of an isolated rotor or carriage driven only by the motor.
Contact and simultaneous constraints can still make this estimate sensitive
to step size. The JSON retains the previous end-of-step power integral as
`endStepWorkJ`. On the gearbox, that estimate gave 0.413 and 0.255 mJ.
With the new estimator the two results differ by less than 1 µJ.

These are the results with production settings. Work is for the
observed motor, including the selector on the gearbox.

| Mechanism | 200 Hz work (mJ) | 400 Hz work (mJ) | Movement | Rate comparison |
| --- | ---: | ---: | --- | --- |
| Free arm | 6.362 | 6.363 | 300°/s drive | Pass |
| Blocked arm | 4.839 | 4.852 | Both stall at 13.26° | Pass |
| Gearbox | 0.089 | 0.090 | Both select −⅓ and −1 | Pass |
| Excavator | 17.624 | 16.846 | Slews and reverses | Pass |
| Crane | 5.949 | 5.951 | Raises load 14.02 and 14.34 mm | Pass |

A functional failure exits with status 2. With `--strict`, a production
comparison also exits with status 2 if any of the following fail.

* The same effort direction in at least one comparable window and in every
  window where both magnitudes exceed 1 mN·m.
* At most 1° of paired motor position difference and 10 mN·m of paired
  mean torque difference.
* A work difference within 10% of the larger magnitude or 0.1 mJ,
  whichever is larger.
* At most 0.1 mm of anchor drift and 0.5° of gear phase error.

## How gear impacts are resolved

The 8T pinion drives a 24T gear and its arm into a box. A sharp tip corner
49 LDraw units along the arm and 9 across touches the face at 13.261°.
The original solver kept reporting a stall while the shaft crept forward.
At 200 Hz, work grew from 5.025 mJ at one second to 11.629 mJ at four.
Doubling the gear velocity iterations alone still left a 2.51° discrepancy.

For motorized trains with stationary hinge supports, ordinary gear meshes
and a separate static stop, the core reuses resting contacts. While a shaft
is moving above 0.1 rad/s and Jolt reports contact with the stop, including
speculative contact, it doubles the number of native steps per fixed step
up to 32. After six quiet steps it halves the count at each step until it
reaches one. Jumping straight from eight steps to one made the arm bounce
again. This policy excludes mobile frames, rolling resistance, other coupling
types and native rotors. The ground alone does not activate it.
The bench clamps the motor housing. The 147 stock LEGO files have no
such setup as loaded. The catalogue command reports the active policy for
each file in `fixedGearImpact`.

Each internal step recomputes the motor spring for its own duration, advances
the gears and records impulse and speed. These impulses contribute to one
fixed-step effort and work sample. Checkpoints include the ramp and hold
state. The controller interval is still 5 ms. The four-second stopped arm
uses 1,224 native steps at 200 Hz and 2,396 at 400 Hz. A free arm uses 800
and 1,600. Prolonged moving contact can cost more. The JSON reports
`solverSteps` and `peakSubsteps` for each run.

### Why the encoder and the shaft can disagree

The previous solver used the final velocity of the last contact slice for
the hub's speed reading. A tiny change in impact time can move that sample
across a reversal. At 39 LDU and 120°/s the next motor torque differed by
55.68 mN·m and signed work by 0.162 mJ. The simulation also showed a large
rebound even below the material bounce threshold. Increasing the solver's
iteration count and refining time alone both left failures.

Two changes address those observations together.

* The iterative solver spent part of each impulse translating and tilting
  the shaft, then correcting those motions at the hinge. On a clamped gear
  train with one hinge per moving body, only gears already raised to the
  gear mass floor receive extra resistance to these constrained motions.
  The solver can use up to 10 times the floored mass and adds 99 times
  the minimum moment perpendicular to the shaft. These are empirical
  numerical settings. The centre of mass stays fixed and the gravity
  factor falls in proportion to the mass increase to preserve weight.
  With shaft unit vector a and centre offset d from the line, the permitted
  moment is aᵀ I a + m d². Subtracting Δm d² from the axial COM moment
  preserves this value relative to the preceding gear floors. The
  subtraction is capped at half the minimum moment by limiting Δm.
  The rotor is added separately. Statistics still reports the original
  collider and the effective solver values.
* In those trains the motor encoder uses unwrapped angle change divided by
  the whole controller interval, including during approach and release.
  This requires an integral number of physics steps per controller tick.
  The encoder's previous angle is already in the worker checkpoint.
  Joint velocity, instantaneous power and impulse-based work keep their
  original definitions. The simulation can still show a brief reversal.

The 40-setting development comparison caught seven torque disagreements
with whole-tick encoder speed alone. With both changes it passed all 40.
A further 24 settings tested other wall positions and speeds. The largest
angle disagreement on the standard stopped arm is 0.018° and its largest
mean torque disagreement is 2.03 mN·m. These are numerical comparisons.
Accuracy on a physical robot still needs independent measurements.

### Additional contacts

Run `--only stop --sweep --strict` for wall centres 26, 30, 36 and 39 LDraw
units from the shaft along Z. Each uses 120, 240 and 300°/s plus a mirrored
stop at −300°/s. Use `--extended` in place of `--sweep` for all 64 settings.
All stopped at the expected angles and passed the original limits at 200
versus 400 Hz and again at 400 versus 800 Hz. Maximum paired mean torque
differences were 4.18 and 2.99 mN·m respectively. Every arm showed zero
net motor movement during the final second at the recorded precision.

| Offset and drive | Previous peak torque difference | Current peak torque difference |
| --- | ---: | ---: |
| 36 LDU, 300°/s | 11.28 mN·m | 1.68 mN·m |
| 39 LDU, 120°/s | 55.68 mN·m | 1.69 mN·m |

The `--previous` control keeps adaptive stepping with the earlier gear
properties and instantaneous encoder. The original 16-case sweep with
`--previous --strict` returns 2. At 36 LDU the first passing pair was
800 and 1,600 Hz. At 39 LDU it was 400 and 800 Hz.

### Uniform-step control

Use `--only stop --fixed --refine` to reproduce the earlier behaviour
with contact reuse and adaptive stepping disabled. After
a production pair passes motion but fails comparison, the script reuses the
finer run and doubles the rate again until a pair passes or reaches 6,400 Hz.
All pairs remain in the output and earlier failures still count in `--strict`.

| Compared rates (Hz) | Maximum angle difference (°) | Maximum mean torque difference (mN·m) | Outside limits |
| --- | ---: | ---: | --- |
| 200 / 400 | 4.80 | 35.41 | Angle, torque, work, phase |
| 400 / 800 | 1.86 | 60.07 | Angle, torque, work |
| 800 / 1,600 | 0.93 | 20.98 | Torque |
| 1,600 / 3,200 | 0.41 | 8.24 | Work |
| 3,200 / 6,400 | 0.23 | 4.53 | None |

The `--floors` option adds half-strength and disabled gear mass and inertia
floors as offline controls. With both disabled, the 400 Hz run missed the
stall indication and needed 36,474 native steps. These controls are
excluded from the production verdict.

### Experiments at the two difficult contact timings

In earlier trials, averaging the angular velocity across each refined 5 ms interval changed
the failed cases and raised their count from two to three. Allowing 64
and 128 contact slices per fixed step still left one and two failures
respectively. Targeting a common 6,400 or 12,800 Hz contact frequency made
all 16 pairs agree, but both runs then used the same finest contact step.
That experiment cannot establish convergence under independent refinement
of the collision itself. The production comparison still uses up to 32 slices at each rate.

## Qualification with CrispCAD document version 120

The combined production build used CrispWright main at `dbab2cf59c`
and the CAD SDK draft at `e1cddd7bb0`, which pins CrispCAD
`6ed490b5c`. The built GUI preserved all 957 SDK file digests and all
22 CAD robot project archives. All 210 tests in the 17 changed Robot Lab
suites passed.

Touch Chromium passed the forward and reverse gear-bench sequence,
signed work, joint plots, collision previews and the whole excavator
scan of 325 body pairs. In the crane replay, the right-front outrigger
was highlighted at 341.7 ms in the recorded poses and 343.5 ms in the
every-step comparison. Both runs exercised the 36 mm hoist limit and
reversed to pay out the line.

The browser measurement check exercised native slider and screw readings,
accepted-step period and work, CSV download and project save and reopen.
The independent reader verified the two-model SB3 and its source bindings,
593 fixed-step samples and the coverage joins for 60 models and 493 role
packs. See [the local measurement procedure](ROBOT-LAB-MEASUREMENTS.md#run-the-focused-browser-measurement-check).

Desktop and touch Chromium passed the Robots blocker notice lifecycle,
the switch from Robots through Code to CAD, the persisted CAD session
and host Undo. Touch Chromium also reopened a saved version 120 drawing,
exported the SVG detail and centre marks, and undid the edit.

Quasar Press ran its default index, press and ejection cycle from the
project controls through Circuit to the CAD joints, then passed Stop and
Reset. A separate CAD-disabled production build passed the browser check
with a saved CAD opt-in. The CAD tab, setting and SDK payload were absent.
