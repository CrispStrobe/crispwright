# Native Arcade: nested lists and sprite lifecycle waits, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-nested-lists`, from base `0f760427`. **Status: DONE**

**What changes** Pinned PXT builds these unchanged projects and native does not pass
them yet.

- Lists of lists, such as `number[][]` and `Sprite[][]`:
  `IanOstrom/arkanoid-clone`, `felixtsu/arcade-reversi`,
  `RotomReploid/hey-now-here-is-my-song`,
  `pslib-cz/2020p2web-makecode-project-olirezn019`
- Object literals with a fixed set of fields, and lists of them:
  `MrRogersOG/bathroom-trainer`, `alex-kulcsar/football-launcher-demo`,
  `alex-kulcsar/algorithm-demo`, `Yu-Hayate/hitbox-extension`
- Waits in `sprites.onDestroyed` and `sprites.onCreated` handlers, and background
  scripts started in a handler: `sellorm/xmas_adventure`,
  `jch/monkey-madness--ghouls--ghosts`, `crazyboy1243/block-craft`,
  `Noahscratch493/timer`, `calavia-org/penguins`
- More than 32 tilemaps in one program: `valgolei/plateforme`, `lhalcom2028/arkanoid`
- Paint callbacks that call procedures which change the game:
  `Mrsiigma/benjamin-netanyahu`, `subforgery/pxt-snake-example-predone`
- Single remaining gaps: `calavia-org/quail-hatching` (`followingSprites`),
  `forten-asa/test-luciano` (a saved tilemap scale), `gnano222/caterpillar`,
  `zegof/spiel-05`
- Two runtime failures that PXT does not have: `vicstup/randomfall` (a very large
  acceleration) and `Devon-Grder/arkanoid-project` (reading a destroyed sprite)

Some may stop at a later blocker. Of the other eight native runtime failures, seven
also stop with a null reference in pinned PXT, so they are not targets. The last,
`Lumosity51/god-of-war`, is not checked yet.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Order** Code starts after the score waits batch
(`2026-12-23-arcade-aot-score-waits-single-gaps.md`) merges, and builds on it.

**Out of scope** Class generics and SDK class extension, `sevenseg`, the MC-WALL and
MC-GAME lanes, package support, the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each form, or an exact
diagnostic where the form stays refused. The Crossy Road, Geometry Dash, wall
velocity, image argument, Vaisseau and More Math regressions pass. The full native
corpus is compared with the previous batch, every new pass compiles with pinned PXT,
and the PR gets one hosted qualification set.

**Result** 648/1,199 native smoke passes, up from 637, with no pass lost. 636 of the
637 prior frame-hash sets are unchanged. `Luciano0921/dungeon-proyect` changed: its
projectile was drawn in the wrong place, and it now matches pinned PXT. Pinned PXT
builds all eleven new passes. `verify-list-queries.mjs` compares 14 cases with pinned
PXT and `verify-destroyed-waits.mjs` compares 21.

- Vaisseau now leaves its title and reaches zero health at the same time as PXT. It
  was 40 ms early, and `verify-vaisseau-lifecycle.mjs` had expected that.
- `verify-mutable-images.mjs` passes again. It had expected a refusal that no longer
  applies, and one image fewer in memory than a readable destroyed sprite needs.
- `sellorm/xmas_adventure` and `Lumosity51/god-of-war` stop with a null reference in
  native and in pinned PXT.
- Added without being named in the claim: `filter`, `map`, `some` and `every`,
  fractional countdowns, player score colors and `control.millis()`.
- From the claim, not done:
  - object literals with fixed fields, and paint callbacks that change the game
  - waiting `sprites.onCreated` handlers, which no project in the corpus needs
  - `lhalcom2028/arkanoid`, which now stops at a collision callback that replaces a sprite
  - `forten-asa/test-luciano`, whose saved tilemap scale is `-Infinity`
  - `calavia-org/quail-hatching`, `gnano222/caterpillar` and `zegof/spiel-05`
- Older replay failures that remain: `modal-camera-shake`, `modal-projectiles` and
  `modal-animations`.
