# Native Arcade: missing assets, screen drawing and SDK namespaces, 2026-12-24

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-missing-assets`, from the merge of #2997. **Status: DONE**

**What changes** Pinned PXT builds these unchanged projects and native refuses them.

- A named image, tile or song that the project does not contain, which PXT reads as
  null: `qgqqq/zhuoqiu`, `vadim-goryunov/testmakecode`,
  `AlexanderEveland-DeWan/capstone-project-for-unit-6-final-project`,
  `ITEC-BCN/ra1-pr01-retro-game-usman`
- Drawing to `screen` outside a paint callback: `Mrsiigma/benjamin-netanyahu`,
  `subforgery/pxt-snake-example-predone`
- Procedures added to an SDK namespace such as `Math`, `sprites` or `game`:
  `UnsignedArduino/SystemMenuBlocks`, `UnsignedArduino/ExtraNumberBLocks`,
  `UnsignedArduino/LogBlock`, `Quarequin/bettermath`,
  `Quarequin/math-aurism-check`, `Quarequin/arcade-sprite-more-data`,
  `WeCodeMakeCode/arcade-sprite-data-revised`,
  `Brohann3214/uniquedev-fx-brohann`. These are mostly libraries without startup
  code, which count as empty programs and not as passes.
- Single remaining gaps: `calavia-org/quail-hatching` (`followingSprites`),
  `karlronsaria/makecodeproject1` (`assets.song`),
  `jwunderl/arcade-github-pages-messages` (a text callback),
  `fstrx/codewaffles-ecoexplorer-updated` (a function stored in a constant),
  `HomeschoolCoding/FighterGame2`, `johnjuuljensen/makecode_snake`,
  `carterobviously-creator/musicgen`

Some may stop at a later blocker. The expected baseline is 654 of 1,199 from #2997.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Result** 657/1,199 native smoke passes, up from 654. No pass was lost and all 654
prior frame-hash sets are unchanged. Pinned PXT builds the three new passes, and each
matches native on 159 of 159 frames: `Mrsiigma/benjamin-netanyahu`,
`calavia-org/quail-hatching` and
`AlexanderEveland-DeWan/capstone-project-for-unit-6-final-project`.
`verify-screen-drawing.mjs` compares 10 cases with pinned PXT and
`verify-program-forms.mjs` compares 4.

- The capstone project was not missing its image. An older MakeCode version saved its
  tiles as images, and native now reads them.
- Four refused projects stop at a different blocker: `fstrx/codewaffles-ecoexplorer-updated`
  (printing a sprite), `HomeschoolCoding/FighterGame2` (a `mp.Player` parameter),
  `lithawk007/fighting-game` and `GlooowingTides/the-game---copy`.
- From the claim, not done:
  - `qgqqq/zhuoqiu`, `vadim-goryunov/testmakecode` and
    `ITEC-BCN/ra1-pr01-retro-game-usman` stop at startup in pinned PXT, because the
    image they name is missing. They stay refused.
  - `subforgery/pxt-snake-example-predone`, whose paint callback ends the game
  - `karlronsaria/makecodeproject1`, `jwunderl/arcade-github-pages-messages`,
    `johnjuuljensen/makecode_snake` and `carterobviously-creator/musicgen`
  - The eight projects that add procedures to an SDK namespace. Most are libraries
    without startup code, which would count as empty programs.
