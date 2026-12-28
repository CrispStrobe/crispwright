# Robot Lab dynamics and the CrispCAD integration

**Ready for review.** The CAD maintainer split the changes across
`chore/cad-sdk-f3776939` (#3057) and its follow-up `feat/lego-motion-review` (#3058).
The SDK and 22 programmed robot projects are independent of LEGO physics.
No board, compiler or machine pin moves.

Local checks on 27 December 2026 used the linked lockfile dependencies.
All 215 focused tests passed, including the native worker comparison,
loaded crane, excavator, gearbox, replay, SDK pin and CAD project tests.
All 140 follow-up checks passed, covering work, braking, rollback, older
packets and the independent Python reader. Dependency scope checks passed.

All 147 LEGO files and 984 dynamic bodies passed the initial mass and
inertia checks. The expanded suite passed all 165 checks, including
the impulse history across worker redo and rollback. The suites overlap.

All five standard mechanisms pass the strict 200 versus 400 Hz checks.
Fixed-axis gear trains can now take smaller internal steps against
stationary stops. Motor work includes every impulse while the controller
and observation clocks retain their timing. With the previous solver all 16
cases stopped correctly. Two first met the numerical thresholds at finer
rates. See [Motion review](../docs/ROBOT-LAB-MOTION.md) for reproduction,
the additional computation during contact and the remaining limitations.

A fresh integrated GUI build preserved all 957 SDK assets and 22 projects.
All seven CAD Chromium variants, the complete Quasar cycle and document
versions 41 through 110 passed. Touch emulation exercised a moving LEGO
base, the worker, the joint plot, shared replay cursor and the visibility
of the collision result in Statistics.
The CAD-disabled build hid the tab and prevented SDK fetches even with
a saved opt-in. The LEGO worker still recorded signed work on touch.
The pin checker caught all 19 mutations, restored nine files byte for
byte and passed again.

The gear stop bench shares its reference arm, controller and checks
with the CLI. The latest 182 focused tests passed. Conditioning fixed
shafts and measuring encoder speed over a full tick resolved both
discrepancies. All 64 settings passed at 200 / 400 and 400 / 800 Hz.
The previous solver still reproduces all 19 earlier comparisons.
Touch Chromium exercised both drive directions, both solvers, the
two speed readings and the finer comparison. The original robot,
simulation clock and replay stayed intact. The catalogue audit was
byte-identical for all 147 files and 984 dynamic bodies.

Whole-robot replay completed five 4.2 s and five 19.985 s simulations.
Each set covered 598 pairs including 87 exclusions. The earlier checker
exhausted 29 pairs in the short set. All four ground findings remain.
The extended crane run shows two possible contacts during continued
hoisting and later sampling ambiguity. See docs/ROBOT-LAB-MOTION.md.

All 166 focused geometry, motion and editor tests passed. A separate
117-test run including worker sessions and replay passed after moving
sampling to accepted advances. In the rebuilt touch editor the longest
excavator sample gap was 33.3 ms. All 325 pairs completed, the selected
overlap appeared in the viewer and the settled clock stayed paused.
The final app matched all 957 SDK assets and 22 projects.

The crane now trips an optional winding stop at 32 mm of free line.
Its old geometry and example program remain intact. The virtual SPIKE
hub releases a stall when commanded away from the obstruction, including
after worker state transfer. The 20 s winding and 2 s reversal comparison
paid out 27.72 mm versus 0 mm for the control. Neither internal overlap
nor the fast guide motion appeared with the switch. The remaining
outrigger finding is against the ground. At a requested 1100°/s, leave
room for the measured 2.74 mm of travel after triggering.

All 186 focused tests passed. The low-priority editor build started at
a load of 14.98 with a temporary 1.875 per CPU cutoff. It matched all
957 SDK digests and 22 projects. The Build input and recorded positions
passed isolated touch checks in shared Chromium. The first integrated
run timed out taking a gear bench screenshot under high machine load.

A stalled motor now releases the previous effort on Hold or zero
speed and still resists a sustained load. All 21 SPIKE power and DC
motor tests passed. The new editor and worker test also passed. After
a change to 36 mm, the crane stopped at 35.250 mm and paid out to
55.625 mm. Tension and free line agreed with main-thread physics in
all 67 samples, with zero controller disagreements. Both dependency
scope checks passed.

On a tilted shaft at 1,600 Hz, a 0.005°/s command could give either
zero travel or 0.007667° in one second. Keeping the unrounded
orientation between small steps gave 0.0049997° in both cases.
Worker rollback preserves a pending increment even before the first
visible rotation. All 20 precision and slider tests and four worker
tests passed. The edited crane still stopped at 35.250 mm and paid
out to 55.625 mm. Dependency scope checks passed.

The CAD SDK in #3057 pins 5205377e. It includes the slow-rotation
change from 96f6aabb and revised contacts on Quasar, Titan and Cyclone.
All 22 CAD robot archives matched a fresh build byte for byte. Chromium
ran the packaged simulation worker through the full Quasar stroke and
return, Titan clamp to 120° and Cyclone sweep. The CAD tab retains its
200 Hz solver. The LEGO implementation runs independently.

The replay CLI now accepts `--scenario FILE` with an optional `--trace`.
The crane script used the editor's 36 mm stop, reversed at 5,200 ms and
recorded 194 samples. All 91 body pairs were accounted for, including
14 exclusions. That run left two unresolved checks for the outriggers
against the floor. Selecting the hit at 350 ms showed the rope
reading from that frame. A local motor bench with a deliberately
missed target finished its later phases and returned status 3.
All 53 focused tests and the dependency scope check passed.

### Production GUI and emulated touch, 28 December

The production build at `f195664b7b` passed the seven CAD browser
variants and the shipped Quasar, Titan and Cyclone programs with the
updated browser checks. A separate CAD-disabled build passed as well.

Both Robot Lab touch runs passed in Chromium. Starting the example
program had put the crane winch on hold during a direct motor test.
The crane and excavator tests now drive C with a single controller.
The hoist run selected the 350 ms sample with 85.11 mm free. The
combined motion run rendered the interpolated pose with 85.41 mm
from the preceding sample. Both kept the live stop intact and paid
out to about 56.2 mm at the first sample after 1.5 s of reverse.
The combined run also accounted for all 325 excavator pairs.

The focused suite passed 92 tests. The edited crane worker test passed
separately. The English and German crane lessons now describe all
three motors and the winch limit. Both lesson tests passed and the
generator reproduced all 314 lesson files.

### Bracketing the first overlap, 28 December

The two unresolved checks in the 36 mm scenario came from different
feet in the same interval. Both crossed the 0.2 mm allowance by the
350 ms sample. The distance cutoff hid their order and the last part
checked could win. The checker now narrows the time range across all
candidate parts. Ambiguous turns, earlier unresolved spans and exhausted
work still suppress the lower bound. Simulation and saved poses are
unchanged.

The original CLI and worker checks agreed on the left front foot.
The production browser disagreed. The CLI rounded 21 part transforms
to six decimals after an edit and started the crane at its authored
placement. Build keeps twelve decimals and the Plain mat sets a start
pose. With both inputs matched, all eleven poses through 350 ms were
identical in Node and Chromium. Scripts can now set an optional `mat`
ID. Omitting it keeps the authored placement.

With 35 ms samples the right front foot crosses the 0.2 mm allowance
first between 343.480 and 343.494 ms. All 91 pairs are accounted for,
including 14 exclusions, with no unresolved checks. With a 36 mm stop
the worker and main thread agree on 35.249 mm before reversal and
55.611 mm after 1.5 s of payout.

The checker also accounts for the different overlap allowances on
shaft caps and sides. All 2,352 perpendicular shaft crossings now fall
within the reported bounds. The earlier search missed 1,176. Three
parallel slides each finished in 28 probes within a budget of 200.
Both replay lengths on the five standard models covered 598 body pairs
including 87 exclusions with no unresolved checks.

The 101 focused tests and two worker checks passed, including the
dependency scope check. Two independent CPU runs produced identical
194-sample traces. The rebuilt production GUI preserved 957 SDK assets
and 22 robot projects. The startup payload check and both integrated
Chromium touch checks passed. In the rendered hoist preview the right
foot overlapped the floor by 0.200002 mm and the left by 0.178413 mm.
The browser test checks the displayed time range, the selected part
and the 315 ms rope reading before advancing the slider to 350 ms.

### Recording completed steps, 28 December

The 30 Hz recorder used the VM clock for both sampling and timestamps.
At 333.33 ms the core had reached 330 ms. A partial tick could also
add an identical pose when pausing. The recorder now schedules samples
by the elapsed clock and dates them by the last accepted physics step.
When a backlog exceeds 20 steps the worker drops whole steps and keeps
the fractional remainder on both clocks.

In the 36 mm example, setting `sampleHz` to 30 reproduces the steady VM
schedule. The right front foot crosses the allowance between 341.689
and 341.694 ms. Recording all 200 steps per second gives 341.967 to
341.973 ms. The two ranges apply to different interpolations. Across
five schedules all motor and rope readings agree at shared steps.
Omitting the rate reproduces the original 194-sample trace byte for byte.

At 200 Hz the earlier search left four checks unresolved near the floor.
A fixed box face stays available to the overlap test throughout the
motion. Using that fact cleared the uncertainty. A separate 16 nanoradian
turn exposed a dot product rounding to one. The checker now measures
the distance between quaternion endpoints and flags an uncertain onset
instead of reporting an exact hit at the end of the interval.

Both lengths on the five standard models covered 598 pairs including
87 exclusions with no unresolved checks. All findings and time ranges
matched the previous run. The two checks needed 39,143 and 221,880
narrow probes respectively.

The production build preserved the 957 SDK assets and 22 projects.
The startup payload and dependency scope checks passed, along with
106 focused tests and four worker checks. The backlog test failed on
the earlier clock at 133.33 ms and passed at 131.67 ms with 35 ms
dropped. Both integrated Chromium touch runs passed. The excavator
recording had 293 poses, all on completed steps. The largest gap was
35 ms. The crane preview at 30 Hz matched the CLI at 341.6937255859375 ms.

A separate check rotated a 1.002 m arm towards a floor by 16 nanoradians
to 0.6 radians with three translation rates, both quaternion signs, both
body orders and 49 crossing times. It found all 5,292 overlaps. The
3,408 reported time ranges contained the calculated crossing. The
remaining 1,884 cases flagged uncertain onset. Small motions near the
numerical margin still limit the precision of the search.

### Slow crossings against a fixed box face

The replay checker now uses Build's box overlap cutoff and keeps separate
rounding allowances for world positions and local geometry. The travel
suite repeats all 5,292 arm crossings above. Every range contained the
calculated time, including the 1,884 previously unresolved cases.

A translating inclined floor added 1,728 crossings at each of five
offsets. All ranges through 100 m contained the expected crossing. At
10 km the checker found all contacts and withheld 380 lower bounds.
The short and long stock runs retained the same findings and ranges
with 39,141 and 221,878 probes. The scripted crane's 200 Hz range
narrowed from 4.88 to 0.61 microseconds with two extra probes.

All 82 focused editor, replay and travel tests, four worker checks and
the dependency scope check passed. The isolated Chromium touch checks
at 35 ms and 30 Hz agreed with the CLI on the crane foot and preview
time. The integrated build above predates this numerical change.

### Compare recording intervals, 29 December

`--scenario FILE --compare-steps` in `c741366991` checks the recorded
motion against every completed physics step from one simulation. The
recordings share snapshots and apply the collider sample limit separately.
With the edited crane the default preview was 1.521 ms later than the
every-step preview. At 1 Hz the difference rose to 588.204 ms.

On the long standard excavator run, two body pairs exhausted the
50,000-probe budget at 200 Hz. Both wheels and the rear ball had
unresolved contact times. In `ce875bb7a8` a separation proof includes
the end of its interval. The fixed floor check projects the cylinder
disk and uses the same tolerance as Build for all three shapes.
The excavator now completes in 184,873 probes with all four contacts
bounded. The work limits are unchanged.

All five standard models at both lengths matched separate 200 Hz runs
exactly in their every-step reports. The recorded and every-step
checks finished with zero unresolved checks. All observed times and
part identities were preserved within each schedule. The largest
shift between the two schedules was 6.318 ms for the front ball.

The production checks used the combined tree of `8562b9cfb3` and
`main` at `62ae77582c`, with the changes above applied. The first
desktop Robots-to-CAD check timed out after selecting the CAD setting.
The test now waits for the Code workspace to mount before opening
Settings and checks that each toggle persisted. Both desktop and
emulated iPad runs passed on the rebuilt editor. The original cause
of the timeout remains unconfirmed.

The final build passed 131 focused checks, four worker checks, the
dependency scope and boot payload checks, 957 SDK file digests and
22 project hashes. Both touch runs passed. The hoist and motion
previews matched the CLI at 343.493 and 341.694 ms respectively.
The other five CAD browser variants and the Quasar, Titan and Cyclone
programs passed on the first build. Webpack reported its asset and
entrypoint size warnings on both builds. A later `main` bump to the
wired 386DX drive UI (`8e06b63f07`) is outside the tested tree.
