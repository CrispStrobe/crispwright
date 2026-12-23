# Native Arcade: prompt answers and fractional scores in expressions, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-prompt-values`, from base `8789616a`. **Status: DONE**

**What changes** The lowerer refuses value uses that pinned PXT compiles and runs:

- `game.ask`, `game.askForNumber` and `game.askForString` inside an `if`
  condition, arithmetic or a dialog argument, such as
  `if (game.ask("..."))` and `game.askForNumber("...") * 1000`
- fractional arguments to `info.setScore`, `info.changeScoreBy`, `info.setLife`
  and `info.changeLifeBy`, which PXT truncates after the update

These unchanged corpus projects stop there: `giulia1709/progettovideo`,
`dig-up/dottor-sunshine`, `crazyboy1243/block-craft`,
`MartinaCosta1/nuovo--martina`, `GoldManeitor/proyecto-taller-profe`,
`Noahscratch493/timer`, `CataGenovese/conversor_rural_make_arcade_code`,
`scythemeep/project`, `juliahooper/final-project`, `AS-Developer15/crushed-io`
and `Lannaap/jogo`. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** Prompts in loop conditions, recursion, class fields and methods,
MC-WALL, MC-GAME, package support, the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each form. The Crossy
Road, Geometry Dash, wall velocity, image argument, Vaisseau and More Math
regressions pass. The full native corpus is compared with the previous batch,
every new pass compiles with pinned PXT, and the PR gets one hosted
qualification set.

**Result** 558/1,199 native smoke passes, up from 551, with no pass lost and all
551 prior frame-hash sets unchanged. Seven projects are new passes and four more
reach a later blocker. `verify-prompt-values.mjs` matches 453 PXT frames in ten
cases. A prompt that follows another value in the same expression, or sits on
the right of `&&` or `||`, is still refused.
