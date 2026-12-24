# Native Arcade: waiting score handlers and single remaining gaps, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-score-waits`, from base `487d1b47`. **Status: DONE**

**What changes** The lowerer refuses code that pinned PXT compiles and runs. Most of
these projects have only one or two refused forms left.

- Waits
  - `info.onScore` handlers that pause, open a dialog or play blocking music:
    `frederkt/flappy`, `mrgrindnonstop/bleh---copy`,
    `jch/monkey-madness--ghouls--ghosts`, `lhalcom2028/arkanoid`
  - `pauseUntil` in procedures called from handlers
  - procedures that both wait and return a value, and waiting results passed as
    arguments: `niky19/celsius-to-farenheit`,
    `ITEC-BCN/ra1-pr01-retro-game-usman`, `sellorm/xmas_adventure`
- Drawing
  - `scene.createRenderable`: `Lalithprashu/rally-master`
  - local values and built text in `game.onPaint`: `firewolfz5/space-project`
  - a paint helper that changes the game: `Mrsiigma/benjamin-netanyahu`
- Sprites and values
  - `sprite.onDestroyed`: `wangkekekexili/SpaceShooter`
  - a status bar used by a handler registered inside a script:
    `gothicghub/StatusBarTestForCodeUsage`
  - an animation interval from a variable: `JollyGreenFrogs/make_code_playing-around`
  - an `effects.ParticleEffect` parameter: `SzucsKar/treasurehunter`
  - class references that start as `null`, or that are tested as a condition:
    `meltedelement/darts`, `Kikketer/arcade-testshare`
- Assets and small calls
  - older packed image headers: `JonWoessner/jumpy-platformer`
  - `assets.tilemap` names: `AlexanderEveland-DeWan/capstone-project-for-unit-6-final-project`
  - melody notes outside the editor's range: `Soon-pyt/Jogoecogrupomelhor`
  - trailing song bytes and unusual game over text: `clampert/galga`
  - `game.stats` and `control.simmessages`:
    `DeveloperTryingToCodeLikeOtherOfThem/rotating-sprites-positions`,
    `killercraft-thecoder/confusing`

Pinned PXT builds each of these unchanged projects. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Order** Code starts after the recursion and unused code batch
(`2026-12-23-arcade-aot-namespaces-recursion.md`) merges, and builds on it.

**Out of scope** Class fields, inheritance and generics, waits in sprite created and
destroyed handlers, the MC-WALL and MC-GAME lanes, package support, the corpus and
the PXT pin.

**Qualification** A pinned offline PXT differential covers each form, or an exact
diagnostic where the form stays refused. The Crossy Road, Geometry Dash, wall
velocity, image argument, Vaisseau and More Math regressions pass. The full native
corpus is compared with the previous batch, every new pass compiles with pinned PXT,
and the PR gets one hosted qualification set.

**Result** 637/1,199 native smoke passes, up from 621, with no pass lost and all
621 prior frame-hash sets unchanged. Pinned PXT builds all sixteen new passes.
`verify-score-waits.mjs` compares 24 cases with pinned PXT, and `verify-music.mjs`
gained a song velocity case.

The full replay run found one older regression from #2978: tilemap and image sizes
became fractional values in programs that also use sprite scales. It is fixed here and
has a test. Four older replay failures remain and are not part of this
batch: `modal-camera-shake`, `modal-projectiles`, `modal-animations` and `mutable-images`.

- Done from the claim: everything except the projects below.
- Added without being named in the claim: `game.waitAnyButton`, and Python classes
  that only hold numbers.
- Claimed projects that do not pass yet:
  - `sellorm/xmas_adventure` and `jch/monkey-madness--ghouls--ghosts` wait in a
    destroyed handler, which was out of scope
  - `lhalcom2028/arkanoid` uses more than 32 tilemaps
  - `gothicghub/StatusBarTestForCodeUsage` registers handlers repeatedly in a loop
  - `Mrsiigma/benjamin-netanyahu` changes the game in a paint callback
  - `meltedelement/darts` stops at its `Dart` class, and
    `ITEC-BCN/ra1-pr01-retro-game-usman` at several other forms
  - `AlexanderEveland-DeWan/capstone-project-for-unit-6-final-project` uses
    `assets.tilemap`, which now works, and `assets.image` names from an older
    companion format, which do not
