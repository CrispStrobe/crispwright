# Native Arcade: startup statements and state inside namespaces, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-namespace-startup`, from base `8789616a`. **Status: DONE**

**What changes** Pinned PXT runs the statements of a namespace at startup, in
file order. The lowerer refuses them, along with some namespace variables:

- calls, assignments, conditions and event registrations in a namespace body
- `string` and `Image` namespace variables, exported or private

Unchanged corpus projects that stop there: `NeverStopTheCoder/toggle`,
`NeverStopTheCoder/buttons`, `NeverStopTheCoder/enchating-table-extension`,
`NeverStopTheCoder/level-extension`, `NeverStopTheCoder/array-stats`,
`SzucsKar/treasurehunter`, `cle-spec/weather-extension`,
`Viha123/sprite-visibility`, `kojima/pxt-2d-action-pack`,
`pelikhan/arcade-browser`, `pelikhan/arcade-webcam`,
`lbayerl/pxt-ludwig-assets` and `MrDGuy/robot`. Several will stop at a later
blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** Duplicate namespace names, classes in namespaces, simulator
messages, MC-WALL, MC-GAME, package support, the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each form. The Crossy
Road, Geometry Dash, wall velocity, image argument, Vaisseau and More Math
regressions pass. The full native corpus is compared with the previous batch,
every new pass compiles with pinned PXT, and the PR gets one hosted
qualification set.

**Result** 562/1,199 native smoke passes, up from 558, with no pass lost and all
558 prior frame-hash sets unchanged. The audit covers this batch and the list method batch
together: four new passes, and fifteen projects that reach a later blocker.
`verify-namespace-startup.mjs` matches pinned PXT in seven cases of 36 frames.
Statements in the SDK `controller` namespace and in `namespace Math` are still
refused.
