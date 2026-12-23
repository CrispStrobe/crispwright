# Native Arcade: tilemap lists and Sprite variables in any scope, 2026-12-22

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-map-sprite-state`, from base `2e45c87b`. **Status: DONE**

**What changes** The lowerer refuses variable declarations that pinned PXT
compiles and runs:

- `tiles.TileMapData[]` lists, typed or inferred from `tilemap` templates, with
  indexing, `length` and `_pickRandom` passed to `tiles.setCurrentTilemap`.
- `tiles.TileMapData` variables that start as `null` or are reassigned.
- `let sprite: Sprite = null` (or without an initializer) inside a handler or
  procedure, and `Sprite` and `Image` state inside a namespace.
- Tilemaps above 16,384 cells, up to the existing 256 tiles per axis. The cell cap
  stops six unchanged projects: `allegrabosio/dungeon1`,
  `Luciano0921/dungeon-proyect`, `Luciano0921/dungeon-proyect-reloaded`,
  `j-tech2011/stpaddddddy`, `j-tech2011/red-dead-redemption-iid` and
  `chujiamo/realmap-space`.

Eleven unchanged corpus projects stop at the declarations: `jeremy-hunt/multi-platformer`,
`bman-prog/akanoid-project`, `DaneMaldonado/arkanoid`,
`tohohogis/speed-run-makecode`, `chujiamo/realmap-space`, `King-Yakin/Game`,
`jimenadg09-prog/videoxogo-game-ja_catalinajimena`, `Lumosity51/god-of-war`,
`NeverStopTheCoder/toggle`, `NeverStopTheCoder/buttons` and
`NeverStopTheCoder/enchating-table-extension`. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** Tilemaps built or edited through a `TileMapData` value, nested
tilemap lists, class fields, MC-WALL, MC-GAME, package support, the corpus and
the PXT pin.

**Qualification** A pinned offline PXT differential covers each declaration form
and its null behavior. The Crossy Road, Geometry Dash, wall velocity, image
argument, Vaisseau and More Math regressions pass. The full native corpus is
compared with the 539/1,199 baseline, every new pass compiles with pinned PXT,
and the PR gets one hosted qualification set.

**Result** 546/1,199 native smoke passes, up from 539, with no pass lost and all
539 prior frame-hash sets unchanged. Seven projects are new passes and nine more
reach a later blocker. `verify-map-sprite-state.mjs` matches 396 PXT frames in 11
cases.
