# Native Arcade: life-zero and countdown handlers that wait, 2026-12-22

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-info-wait`, from base `845908dd`. **Status: CLAIMED**

**What changes** `info.onLifeZero`, `info.playerN.onLifeZero` and
`info.onCountdownEnd` handlers may wait: `pause`, `game.splash`,
`game.showLongText`, `game.ask`, and calls to procedures that wait. Pinned PXT
runs these handlers inside the HUD draw, so a wait holds that scene's frame while
independent scripts continue. Today the lowerer refuses them. Nine unchanged
corpus projects stop there: `Seif2008/space-game`,
`DainialPadraig/cardiotachometer`, `juliahooper/final-project`,
`githubberx/Arcade-game`, `khushilad/jassi_bday`, `wannesdr/food-fight`,
`BenMarcelSaar/toon-strae-version-16-`, `crazyboy1243/block-craft` and
`BayneIsCoder/fart-holding-simulator`. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (`lower.mjs`, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** `info.onScore` handlers that wait (they suspend the script that
changed the score), waiting `game.onUpdate` and key handlers, MC-WALL, MC-GAME,
package support, the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers the wait and the first
resumed frame. The Crossy Road, Geometry Dash, wall velocity, image argument,
Vaisseau and More Math regressions pass. The full native corpus is compared with
the 521/1,199 baseline, every new pass compiles with pinned PXT, and the PR gets
one hosted qualification set.
