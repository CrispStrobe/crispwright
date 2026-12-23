# Native Arcade: Sprite values from procedures and lists, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-sprite-values`, from base `008ef101`. **Status: DONE**

**What changes** The lowerer refuses Sprite expressions that pinned PXT compiles
and runs:

- assigning a Sprite variable from a procedure result or a list item, such as
  `target = getNearestEnemy()` and `next = list[randint(0, 11)]`
- calling a procedure with a Sprite result from a collision callback
- `[sprites.create(...), ...]` list literals in declarations and assignments

Ten unchanged corpus projects stop there: `willamstowers-code/jjs`,
`JEFFKO6909/doom`, `Devon-Grder/arkanoid-project`,
`jtsus2019/final-project-lucas-juan-`, `mrlilholt/capturethememes`,
`mrlilholt/lilholtisinvincible-invincibility-explained`, `MrDGuy/robot`,
`kcockrell2028-maker/spacerace`, `C64HexCoder/space-invaders_MakeCode` and
`AustinMara/DuckGame`. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** Recursion, class fields and methods, nested Sprite lists,
MC-WALL, MC-GAME, package support, the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each form. The Crossy
Road, Geometry Dash, wall velocity, image argument, Vaisseau and More Math
regressions pass. The full native corpus is compared with the previous batch,
every new pass compiles with pinned PXT, and the PR gets one hosted
qualification set.

**Result** 551/1,199 native smoke passes, up from 546, with no pass lost and all
546 prior frame-hash sets unchanged. Five projects are new passes and five more
reach a later blocker. The batch also accepts a nested `sprites.create` as an
argument, `push` value or return value, and `removeAt` on Sprite lists.
`verify-sprite-values.mjs` matches 324 PXT frames in nine cases.
`verify-modal-projectiles.mjs` differs from PXT at frame 24, with the same pixels
before and after this batch.
