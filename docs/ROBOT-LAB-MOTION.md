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

Try 120°/s at 39 LDU. Both runs stop, yet torque differs by 55.68 mN·m at
670 ms. Tap **−5 ms** to see how the shaft speeds diverged at the end of
the preceding tick (83.04 and 16.54°/s). Tap **+5 ms** to return to the
peak. Select 400 / 800 Hz to see the finer comparison. The first result
remains available. The bench and CLI share the fixture, run loop, checks
and refinement rule. Neither changes the open project's solver settings.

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
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --floors --strict > rates.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --only stop --sweep --refine > sweep.json
node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs --only stop --fixed --refine > fixed.json
node scripts/verify-sim-lab-browser.mjs --part=ui --ui-only=motion
node --import ./scripts/lib/register-gui-scope.mjs --test --test-concurrency=1 \
  test/bw-sim-motion-precision.test.mjs test/bw-sim-motion-review.test.mjs \
  test/bw-sim-travel.test.mjs test/bw-sim-gear-trains.test.mjs \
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

## Loaded comparisons

Use `--trace` to retain each tick's motor angle in degrees, mean torque in
N·m, final speed in degrees per second and cumulative work in joules.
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
| Blocked arm | 4.518 | 4.684 | Both stall at 13.26° | Pass |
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
state. The 5 ms controller, comparison thresholds and gear floors are
unchanged. The standard four-second arm run used 1,379 native steps at
200 Hz and 2,737 at 400 Hz. A free arm used 800 and 1,600. Prolonged
moving contact can cost more. The JSON reports `solverSteps` and
`peakSubsteps` for each run.

The maximum paired angle difference fell to 0.121°, the mean torque
difference to 2.41 mN·m and gear phase error below 0.001°. The motor turned
less than 0.01° during the last second. These are simulation results.
Agreement at two rates does not establish accuracy on a physical robot.

### Additional contacts

Run `--only stop --sweep --refine` for wall centres 26, 30, 36 and 39 LDraw
units from the shaft along Z. Each offset uses 120, 240 and 300°/s, plus
a mirrored stop at −300°/s. All 16 stalled within 2° of the predicted
contact. Fourteen passed every numerical comparison at 200 versus 400 Hz.

Two impacts occurred near a controller sample. At offset 36 and 300°/s,
the 305 ms encoder sample caught one motor slowing before the other.
The next tick differed by 11.28 mN·m. The first passing pair was 800 and
1,600 Hz. At offset 39 and 120°/s the next tick differed by 55.68 mN·m
and the work estimates by 0.162 mJ. The first passing pair was 400 and
800 Hz. Adding `--strict` to this sweep returns status 2.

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

Averaging the angular velocity across each refined 5 ms interval changed
the failed cases and raised their count from two to three. Allowing 64
and 128 contact slices per fixed step still left one and two failures
respectively. Targeting a common 6,400 or 12,800 Hz contact frequency made
all 16 pairs agree, but both runs then used the same finest contact step.
That experiment cannot establish convergence under independent refinement
of the collision itself. The production comparison keeps instantaneous
encoder feedback and the 32-slice bound at each rate.
