# Native Arcade: reopened namespaces, recursion and small value gaps, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-namespaces-recursion`, from base `a68b751d`. **Status: DONE**

**What changes** The lowerer refuses code that pinned PXT compiles and runs:

- a project namespace that adds members to a built-in one, such as `game`,
  `Math`, `sprites` or `music`
- a procedure that calls itself, directly or through another procedure
- a list declared in a namespace, a list of lists, and an unused `any[]` parameter
- a song or sound kept in a constant
- `Buffer.create` with `image.setPalette`, and `parseInt` on part of a string
- a class reference that starts as `null`, and an `effects.ParticleEffect`
  parameter
- members of `game.currentScene()`, and `sprite.data` with a literal key
- a function or class that a runnable program never uses. Pinned PXT leaves it
  out of the build, but the lowerer refuses the whole program when it contains
  something unsupported. A library with no startup code is still lowered in full.

- `game.onGameOver`, `controller.setRepeatDefault`, `music.randomizeSound`,
  `setBounceOnWall`, `SpriteFlag.ShowPhysics` and `image.doubled()`
- a local sprite with the name of a top-level one, and a sprite used before the
  statement that declares it
- a sprite or tile location in `console.log` text
- `list.length = 0` as a value, a comparison as a statement, and `indexOf` on a
  sprite list

These unchanged corpus projects stop there, and pinned PXT builds each of them.
Some may stop at a later blocker.

- Reopened namespaces: `UnsignedArduino/SystemMenuBlocks`,
  `UnsignedArduino/LogBlock`, `UnsignedArduino/ExtraNumberBLocks`,
  `Quarequin/bettermath`, `Quarequin/math-aurism-check`,
  `Quarequin/arcade-sprite-more-data`,
  `WeCodeMakeCode/arcade-sprite-data-revised`,
  `Brohann3214/uniquedev-fx-brohann`
- Recursion: `SumeonPetkov/soul-survivors`, `lhalcom2028/arkanoid`,
  `valgolei/plateforme`, `pslib-cz/2020p2web-makecode-project-olirezn019`,
  `felixtsu/arcade-reversi`, `Yu-Hayate/arcade-advance-Utils`,
  `mirrorcult/makecode-raytracer`
- Values: `HomeschoolCoding/FighterGame2`, `karlronsaria/makecodeproject1`,
  `lbayerl/pxt-ludwig-assets`, `mooman/snake`, `IanOstrom/arkanoid-clone`,
  `thewykittens/scanning2`, `cycomachead/makecode`,
  `NeverStopTheCoder/screen-brightness`, `ManlyMan5000/XtraMath`,
  `meltedelement/darts`, `SzucsKar/treasurehunter`,
  `calavia-org/quail-hatching`, `Viha123/sprite-visibility`,
  `billybobpm/deliverypt2`
- Unused code: `NeverStopTheCoder/toggle`, `NeverStopTheCoder/buttons`,
  `NeverStopTheCoder/enchating-table-extension`, `jacobcarpenter/pxt-qr-code`,
  `Sonicblaston62/Sprite-Walls`, `eanders-ms/pxt-contraption`,
  `Rolypollys123/snake-clicker`, `EugeneRedwing8/arcade-sprite-basics`,
  `Chemthunder/coil`, `davidtitherley/gravityandjump`,
  `RotomReploid/hey-now-here-is-my-song`, `alex-kulcsar/jubilant-couscous`,
  and four of the projects above
- Operations and names: `SarahSidAhmed/space-alien`,
  `MiaomiaoWang0129/mini-mazegame-miaomiao`, `calavia-org/feed-the-panda`,
  `yandod/singularity`, `VascoTheBuddy69/pong`, `mpot05/cookie-clicker-mkc`,
  `bluekiwidev/basic-coin-game`, `gothicghub/StatusBarTestForCodeUsage`,
  `niky19/celsius-to-farenheit`, `25183791/A2dogfetchmania`, `zach-s-app/wooo`,
  `fireninjaro/the-pigeon`, `Gokuei12/YOUCANCOPY`, `catguy92/platformer`,
  `catguy92/dino-run`

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Order** Code starts after the handler effects batch
(`2026-12-23-arcade-aot-handler-effects.md`) merges, and builds on it.

**Out of scope** Class fields, inheritance and generics, waits in lifecycle and
score handlers, the MC-WALL and MC-GAME lanes, package support, the corpus and
the PXT pin.

**Qualification** A pinned offline PXT differential covers each form, or an exact
diagnostic where the form stays refused. Recursion past the native limit stops
with an exact diagnostic. The Crossy Road, Geometry Dash, wall velocity, image
argument, Vaisseau and More Math regressions pass. The full native corpus is
compared with the previous batch, every new pass compiles with pinned PXT, and
the PR gets one hosted qualification set.

**Result** 621/1,199 native smoke passes, up from 603, with no pass lost and all
603 prior frame-hash sets unchanged. Sixteen of the claimed projects newly pass, and
so do `Yu-Hayate/Yu-hayates_Mouse` and `issue4th/walkways-2`. Pinned PXT comparisons
cover recursion (thirteen cases), unused code, twenty-four small forms and randomized
sounds.

- Done: recursion, unused code, `game.onGameOver`, `controller.setRepeatDefault`,
  `music.randomizeSound`, `SpriteFlag.ShowPhysics`, `image.doubled()`, sprite data
  with a literal key, local names that repeat a top-level one, and sprite or location
  text in dialogs, speech and `console.log`. The `console.log` text is not compared
  with PXT.
- Not done: reopened namespaces, lists in a namespace, lists of lists, an unused
  `any[]` parameter, song constants, `Buffer.create` with `image.setPalette`,
  `parseInt` on part of a string, class references that start as `null`,
  `effects.ParticleEffect` parameters, members of `game.currentScene()`,
  `setBounceOnWall`, `list.length = 0` as a value, a comparison as a statement,
  `indexOf` on a sprite list, and startup code that uses a sprite above the statement
  that declares it. All eight reopened
  namespace projects are libraries, so they would not add a pass.
- None of the seven recursion projects newly passes. Each stops at another blocker.
- `calavia-org/feed-the-panda` cannot pass. It calls `setBounceOnWall` on a sprite
  that does not exist, which also throws in PXT.
- `davidtitherley/gravityandjump` was claimed by mistake. Pinned PXT rejects an
  undeclared name in its unused code, and native now does too.
- The recursion limit is checked in native only. PXT's own overflow was read from its
  source, not run.
