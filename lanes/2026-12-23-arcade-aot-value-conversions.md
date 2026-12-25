# Native Arcade: number and text conditions, fractional variables and small value gaps, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-value-conversions`, from base `039e0893`. **Status: DONE**

**What changes** The lowerer refuses value uses that pinned PXT compiles and runs:

- a number or string used as a condition, such as `if (moving)` or `!(attacking)`
- a variable that starts as an integer and later receives a fraction
- a bare `return` in a procedure that also returns a value
- an Image held in a `let` variable
- `controller.moveSprite` speeds computed at run time
- `Image.equals`, `string.charAt`, comparing two tile locations, lists of enum
  members, `console.log`, and a new Sprite passed straight to a placement or
  overlap call

These unchanged corpus projects stop there, and pinned PXT builds each of them:
`BroccoliSurprise/spillmaker-2025-gi-gass-tutorial`,
`AeriaVelocity/a-sword-hell-game`, `ticopi87/esoosa`,
`Discordbot301/nothing-2-verison-2`, `cpagan4/microman-testcristina`,
`Devon-Grder/arkanoid-project`, `alex-kulcsar/jubilant-couscous`,
`billybobpm/deliverypt2`, `ChihHsiangChien/Mario_arcade_game`,
`JamesPBurke/sinistar_arcade`, `Yu-Hayate/Yu-hayates_Mouse`,
`Soon-pyt/Jogoecogrupomelhor`, `cjarro-uky/supermartinbro`,
`bman-prog/akanoid-project`, `CaptainChicky/Microsoft-MakeCode-Archive`,
`tohohogis/speed-run-makecode`, `Yumberries/rpg_V2`,
`jasonc1025-333/26-1616-0740-elecfreak_retro_controller-textgrahics_multipage`,
`juliahooper/final-project`, `ivawzh/rgb-stop`, `AustinMara/DuckGame`,
`awdriggs/gp2-01-demo`, `ruby168/ruby` and
`Devon-Grder/thanksgiving-game-project`. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** Recursion, class fields and methods, `any` and object values,
MC-WALL, MC-GAME, package support, the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each form, or an exact
diagnostic where the form stays refused. The Crossy Road, Geometry Dash, wall
velocity, image argument, Vaisseau and More Math regressions pass. The full
native corpus is compared with the previous batch, every new pass compiles with
pinned PXT, and the PR gets one hosted qualification set.

**Result** 575/1,199 native smoke passes, up from 562, with no pass lost and all
562 prior frame-hash sets unchanged. Thirteen projects newly pass and ten reach a
later blocker. `ivawzh/rgb-stop` still stops where it did.
`verify-value-conversions.mjs` matches pinned PXT in fourteen cases and checks
three exact refusals.

- The batch goes past the listed forms: `Math.random`, `console.logValue`,
  `controller.dx` and `dy`, scaled sprite sizes, and comparing a list item with a
  fraction, which also repairs `verify-real-number-lists.mjs`.
- The projects use a bare `return` in event handlers, not in procedures that
  return a value as the claim says. In a button handler it used to skip restoring
  the loop budget and left a pointer to an expired stack variable. That is fixed.
- Still refused: a reassigned `let` image inside a literal animation frame list,
  and `return null` from a number procedure.
- `verify-text-procedures.mjs` fails on this batch and on its base alike. The
  lowerer crashes when a waiting procedure is called with a default argument
  omitted. The waiting handler batch fixes it.
