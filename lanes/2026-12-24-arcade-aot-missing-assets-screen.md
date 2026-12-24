# Native Arcade: missing assets, screen drawing and SDK namespaces, 2026-12-24

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-missing-assets`, from the merge of #2997. **Status: CLAIMED**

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
