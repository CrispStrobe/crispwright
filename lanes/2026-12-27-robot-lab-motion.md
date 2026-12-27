# Robot Lab dynamics and the CrispCAD integration

**Ready for review.** The CAD maintainer split the changes across
`chore/cad-sdk-f3776939` (#3057) and its follow-up `feat/lego-motion-review`.
The SDK and 22 programmed robot projects are independent of LEGO physics.
No board, compiler or machine pin moves.

Local checks on 27 December 2026 used the linked lockfile dependencies.
All 215 focused tests passed, including the native worker comparison,
loaded crane, excavator, gearbox, replay, SDK pin and CAD project tests.
The dependency scope check passed. All 147 LEGO files and 984 dynamic
bodies passed initial mass and inertia checks. All five mechanisms met
their motion requirements at 200 and 400 Hz. The separate strict rate
comparison flags the blocked arm and gearbox selector. See
[Motion review](../docs/ROBOT-LAB-MOTION.md) for reproduction and limits.

The SDK-only Chromium runs with and without Shapes passed. A component
fixture exercised touch, the overlap preview, part selection and keyboard
return to the live pose. Full release qualification requires the fresh
GUI build, the integrated browser checks and the CAD-disabled build.
