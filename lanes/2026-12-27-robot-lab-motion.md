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
inertia checks. All five mechanisms met their motion requirements at 200
and 400 Hz. Four passed the separate rate comparison. The blocked arm's
impact first met all thresholds at 3,200 versus 6,400 Hz offline.
Production solver and controller rates remain unchanged. See
[Motion review](../docs/ROBOT-LAB-MOTION.md) for reproduction and limits.

A fresh integrated GUI build preserved all 957 SDK assets and 22 projects.
All seven CAD Chromium variants, the complete Quasar cycle and document
versions 41 through 110 passed. Touch emulation exercised a moving LEGO
base, the worker, the joint plot, shared replay cursor and the visibility
of the collision result in Statistics.
The CAD-disabled build hid the tab and prevented SDK fetches even with
a saved opt-in. The LEGO worker still recorded signed work on touch.
The pin checker caught all 19 mutations, restored nine files byte for
byte and passed again.
