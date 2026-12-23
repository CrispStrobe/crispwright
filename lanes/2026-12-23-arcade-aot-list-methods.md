# Native Arcade: remaining list methods, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-list-methods`, from base `8789616a`. **Status: DONE**

**What changes** The lowerer refuses list methods that pinned PXT compiles and
runs on number, Boolean, string, Image, Sprite and tile lists:

- `pop` as a value and as a statement, including on an empty list
- `reverse`, `slice` and `splice`
- `forEach` with an inline synchronous handler

Unchanged corpus projects that stop there: `Yumberries/rpg_V2`,
`ecarter-kvhs/impossible-game---js-only`, `j-tech2011/stpaddddddy`,
`ruby168/ruby` and
`jasonc1025-333/26-1616-0740-elecfreak_retro_controller-textgrahics_multipage`.
`MrDGuy/robot`, `NeverStopTheCoder/toggle` and `NeverStopTheCoder/buttons` also
use them after an earlier blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** `map`, `sort`, `find`, waiting handlers, lists of class
instances, nested lists, MC-WALL, MC-GAME, package support, the corpus and the
PXT pin.

**Qualification** A pinned offline PXT differential covers each form. The Crossy
Road, Geometry Dash, wall velocity, image argument, Vaisseau and More Math
regressions pass. The full native corpus is compared with the previous batch,
every new pass compiles with pinned PXT, and the PR gets one hosted
qualification set.

**Result** 562/1,199 native smoke passes, up from 558, with no pass lost and all
558 prior frame-hash sets unchanged. The audit covers this batch and the namespace startup batch
together: four new passes, and fifteen projects that reach a later blocker.
`verify-list-methods.mjs` matches pinned PXT in eleven cases of 36 frames. The
batch also goes past the listed forms: `removeAt`, `insertAt` and `unshift` work
on every list type, and an unannotated list of number literals is inferred as a
number list. The older `verify-real-number-lists.mjs` replay fails on this batch
and on its base alike, because `list[i] > 20.5` is refused. The value conversion
batch fixes that comparison.
