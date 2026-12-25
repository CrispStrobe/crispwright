# Native Arcade: event handlers that wait or name fewer parameters, 2026-12-23

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-waiting-handlers`, from base `1221ae32`. **Status: DONE**

**What changes** The lowerer refuses handlers that pinned PXT compiles and runs:

- `pause` in a `game.onUpdate` or `game.onUpdateInterval` handler, directly or
  through a procedure. PXT holds the whole frame loop until the pause ends, while
  controller and background scripts continue.
- a pause, dialog, blocking sound or suspending procedure in a keyboard or pointer
  handler of the bundled browser-events package
- a dialog or blocking sound in a `statusbars.onZero` handler
- a sprite overlap, tile overlap or wall handler that names fewer parameters than
  the event provides

These unchanged corpus projects stop there, and pinned PXT builds each of them:
`adamwolf/makecode-arcade-bouncing-dvd`, `otajisan/kusoge`,
`Devon-Grder/arkanoid-project`, `cpagan4/microman-testcristina`,
`mrklingon/spacestation`, `zabrodsk/cs`, `notme-makerofpoop/fnf`,
`Bandit8238/Zeralyth`, `vicstup/tank-game-take-2---copy`,
`chowa18-star/flappybird`, `kcoster14-tech/nothing` and
`muhammad-roman/motor-dash-arcade`. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** Waits in `info.onScore`, `sprites.onCreated` and
`sprites.onDestroyed`, which run inside the statement that triggers them, and in
wall handlers. Recursion, class fields, MC-WALL, MC-GAME, package support, the
corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each form, or an exact
diagnostic where the form stays refused. The Crossy Road, Geometry Dash, wall
velocity, image argument, Vaisseau and More Math regressions pass. The full
native corpus is compared with the previous batch, every new pass compiles with
pinned PXT, and the PR gets one hosted qualification set.

**Result** 586/1,199 native smoke passes, up from 575, with no pass lost and all
575 prior frame-hash sets unchanged. Ten of the twelve listed projects newly pass,
and so does `JamesPBurke/sinistar_arcade`. `verify-waiting-handlers.mjs` matches
pinned PXT in twenty-three cases of 36 frames.

- `Devon-Grder/arkanoid-project` lowers and then stops at run time: it reads the
  image and kind of a destroyed sprite, which PXT allows and native does not.
- `muhammad-roman/motor-dash-arcade` passes a declared function by name as its
  handler. The handler effects claim covers that.
- Status bar updates are throttled on the scene clock, which stops during a
  dialog, as in PXT.
- `forever` handlers restart on the phase of PXT's worker. The Vaisseau game over
  moves 20 ms earlier and now matches PXT, so its verifier no longer expects the
  old delay.
- A waiting procedure called with a default argument omitted no longer crashes the
  lowerer. This repairs `verify-text-procedures.mjs`.
- Still open: `browserEvents.MouseAny` is a wildcard in the PXT simulator and also
  receives events raised for other mouse buttons. Native raises one event per
  edge. No corpus project uses it.
- Still refused: a wall handler that moves a sprite through its own parameter.
