# Native Arcade: image sizes and number literals MakeCode accepts, 2026-12-22

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-literal-bounds`, from base `ceb418b3`. **Status: DONE**

**What changes** The lowerer refuses literals that pinned PXT compiles and runs:

- `img` literals with rows of different lengths, blank lines between rows, or the
  older palette characters. PXT pads short rows with transparent pixels, skips
  blank lines and maps both character sets.
- Animation frames over 64 x 64, dialog frames over 36 x 36 and sprites over
  200 x 200 pixels.
- `scene.setBackgroundColor` above 15, melody tempos above 500 BPM, camera shake
  and animation interval literals beyond 32 bits, and a fractional
  `sprite.destroy` duration.

Twenty unchanged corpus projects stop there: `mrlilholt/capturethememes`,
`mrlilholt/lilholtisinvincible-invincibility-explained`,
`mrlilholt/lilholtsavestheday`, `giulia1709/progettovideo`,
`gongitygongitygong/digital-escape`, `infinite-stupidity/meteor-mayhem`,
`YoeDiaz90/delivery`, `billybobpm/deliverypt2`, `vicstup/randomfall`,
`Retnuhnerek/circuit-clash`, `fstrx/codewaffles-ecoexplorer-updated`,
`thorpej-utel/catman`, `ZmeiGorynych/gitas-games`, `subforgery/pxt-arcade-menu`,
`shasso/hasssar-makecode-arcade`, `minango/sensou`, `minango/kusoge-`,
`TrevorMcGarrah/galga-tutorial-python`, `marcus-for-KCHS/snake---copy` and
`ggoodwin1-droid/look-for-the-button`. Some may stop at a later blocker.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Out of scope** Fractional life values, images built at run time beyond the new
limits, general floating-point expressions, MC-WALL, MC-GAME, package support,
the corpus and the PXT pin.

**Qualification** A pinned offline PXT differential covers each literal form. The
Crossy Road, Geometry Dash, wall velocity, image argument, Vaisseau and More Math
regressions pass. The full native corpus is compared with the 528/1,199 baseline,
every new pass compiles with pinned PXT, and the PR gets one hosted qualification
set.

**Result** 539/1,199 native smoke passes, up from 528, with no pass lost. Eleven
of the twenty projects pass and the other nine stop at later blockers. One prior
frame-hash set changed: `adrianaches-svg/jumpy-platformer-prova` now draws its
custom dialog as pinned PXT does. `verify-literal-bounds.mjs` matches 1,360 PXT
frames in 31 cases, and 294 focused unit tests pass.

**Known failures** `verify-modal-camera-shake.mjs` and the last check of
`verify-mutable-images.mjs` fail the same way on the base commit `dbb5430e`, so
this batch did not cause them. They still need a separate fix.
