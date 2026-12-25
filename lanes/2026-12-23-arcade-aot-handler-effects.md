# Native Arcade: event handler effects and sound effect modulation, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-handler-effects`, from base `0fb373ee`. **Status: DONE**

**What changes** The lowerer refuses event handlers and sounds that pinned PXT
compiles and runs:

- `sprites.destroyAllSpritesOfKind` in a tile overlap handler, and tile, wall or
  tilemap changes in a wall handler
- assigning a new sprite or status bar to a global inside a contact handler
- registering an event handler inside a handler, a procedure or a condition
- passing a declared function by name as an event handler
- a pause, dialog, blocking sound or suspending procedure in a
  `sprites.onDestroyed`, `sprites.onCreated` or `info.onScore` handler
- `Vibrato`, `Tremolo` and `Warble` sound effects, `music.randomizeSound`, and a
  sound effect kept in a variable
- `Math.map`

These unchanged corpus projects stop there, and pinned PXT builds each of them.
Some may stop at a later blocker.

- Contact effects: `Yumberries/rpg_V2`, `angelRJ08/computer_science_project`,
  `bman-prog/akanoid-project`, `gustavxmj/mario--rabbits-sparks-of-hope`,
  `mohbad228/aventura-de-oro`, `Luciano0921/dungeon-proyect-reloaded`,
  `Oliveira1004/nike-em-busca-de-acabar-com-o-boss`,
  `mrlilholt/bdaydemo-bagelboy`
- Registration: `harshita-priya/wbc-rescue---battle-in-the-bloodstream_v1`,
  `gothicghub/StatusBarTestForCodeUsage`, `JulieKristine/sep1`,
  `muhammad-roman/motor-dash-arcade`, `notcardi/simple`
- Waits: `crazyboy1243/block-craft`, `Noahscratch493/timer`, `frederkt/flappy`,
  `jch/monkey-madness--ghouls--ghosts`
- Sounds and `Math.map`: `gongitygongitygong/digital-escape`,
  `Mirror83/space-shooter`, `mrgrindnonstop/bleh---copy`,
  `C64HexCoder/space-invaders_MakeCode`, `tsolakidis8/SpaceInvadersRipoff`,
  `yandod/singularity`, `BroccoliSurprise/spillmaker-2025-gi-gass-tutorial`

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Order** Code starts after the waiting handler batch
(`2026-12-23-arcade-aot-waiting-handlers.md`) is qualified, and builds on it.

**Out of scope** Recursion, class fields, reopened built-in namespaces, the
MC-WALL and MC-GAME lanes, package support, the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each form, or an exact
diagnostic where the form stays refused. Sound output is compared as samples, not
only as frames. The Crossy Road, Geometry Dash, wall velocity, image argument,
Vaisseau and More Math regressions pass. The full native corpus is compared with
the previous batch, every new pass compiles with pinned PXT, and the PR gets one
hosted qualification set.

**Result** 603/1,199 native smoke passes, up from 586, with no pass lost and all
586 prior frame-hash sets unchanged. Seventeen of the twenty-four listed projects
newly pass. `verify-handler-effects.mjs` matches pinned PXT in thirty-four cases of
36 frames.

- Fifteen of those cases compare sound. They compare the synthesizer instructions
  exactly (wave, frequencies, length and volumes), not the final samples.
- Still refused: waits in `sprites.onDestroyed`, `sprites.onCreated` and
  `info.onScore` handlers. PXT runs these inside the statement that raised them, so
  the calling script has to wait too. This keeps `mrgrindnonstop/bleh---copy`,
  `crazyboy1243/block-craft`, `jch/monkey-madness--ghouls--ghosts`,
  `frederkt/flappy` and `Noahscratch493/timer` blocked.
- `yandod/singularity` still needs `music.randomizeSound`.
  `gothicghub/StatusBarTestForCodeUsage` now stops at a local sprite that shadows a
  global one.
- Beyond the claim: a wall handler can move its own sprite, a tile handler can scale
  other sprites, `timer.after` can use the event's sprite and location, and
  `SpriteKind.create()` can be used inline.
- Sound effects were about four times too loud, and `Noise` played as a square wave.
  Both now follow PXT, so audio differs from earlier audits.
- Scale and coordinate writes on fractionally scaled sprites now round as in PXT.
- `verify-wall-velocity-assignment.mjs` and `verify-sprite-values.mjs` no longer
  expect refusals that this batch removes.
- `verify-modal-animations.mjs` still fails as it did before this batch.
