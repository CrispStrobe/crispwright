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
and observation clocks retain their timing. In a separate sweep all 16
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

The separate gear stop bench shares its reference arm, controller and
comparisons with the CLI. All 179 focused checks passed. The 15 standard
and control results and all 19 sweep comparisons matched the earlier
JSON byte for byte. Touch Chromium exercised both drive directions,
the 670 ms torque difference and the finer comparison, preserving the
original robot, simulation clock and replay.
