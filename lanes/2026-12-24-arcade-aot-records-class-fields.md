# Native Arcade: records and unset class fields, 2026-12-24

Claude (MakeCode completeness session) claims one MC-AUDIT/MC-LOWER batch on
`feat/arcade-aot-records`, from base `365d7ea8`. **Status: DONE**

**What changes** Pinned PXT builds these unchanged projects and native refuses them.

- Object literals with a fixed set of fields, typed by an interface, a type alias or
  an inline type, and lists of them: `alex-kulcsar/football-launcher-demo`,
  `alex-kulcsar/algorithm-demo`, `MrRogersOG/bathroom-trainer`,
  `Yu-Hayate/hitbox-extension`, `ivawzh/rgb-stop`,
  `Quarequin/arcade-datetime-object`
- Class fields that are `readonly`, have an enum type, or start unset:
  `pelikhan/pxt-sockets`, `Brohann3214/arcade-firebase-rtdb`,
  `DeveloperTryingToCodeLikeOtherOfThem/edge-connector`,
  `Spageetus/arcade-moving-platforms`, `riknoll/pxt-lantern`,
  `felixtsu/pxt-arcade-attack-effect`, `qgqqq/zhuoqiu`, `Evbomb19/cursor-menu`
- Single remaining gaps: `calavia-org/quail-hatching` (`followingSprites`),
  `calavia-org/feed-the-panda`, `forten-asa/test-luciano` (a saved tilemap scale),
  `NeverStopTheCoder/image-letter-extension`, `kojima/pxt-2d-action-pack`

Some may stop at a later blocker. The baseline is 648 of 1,199 at `365d7ea8`.

**Owned paths** `scripts/probes/arcade-linux-aot/` (the lowerer modules, `host.c`,
`host.h`, their includes and new focused verifiers), the matching Arcade AOT
tests under `test/`, `docs/ARCADE-LINUX-AOT-PROBE.md`,
`notes/makecode-linux-audit.md`, and the MakeCode lanes in `PLAN.md`.

**Result** 654/1,199 native smoke passes, up from 648. No pass was lost and all 648
prior frame-hash sets are unchanged. Pinned PXT builds the six new passes:
`NeverStopTheCoder/image-letter-extension`, `Spageetus/arcade-moving-platforms`,
`MrRogersOG/bathroom-trainer`, `alex-kulcsar/algorithm-demo`,
`alex-kulcsar/football-launcher-demo` and `mooman/snake`.
`verify-records.mjs` compares 19 cases of 24 frames with pinned PXT.

- 26 refused projects now stop at a later blocker, or are empty programs.
- From the claim, not done:
  - `Yu-Hayate/hitbox-extension`, `ivawzh/rgb-stop`, `qgqqq/zhuoqiu`,
    `Quarequin/arcade-datetime-object` and `DeveloperTryingToCodeLikeOtherOfThem/edge-connector`,
    which stop later than before
  - `riknoll/pxt-lantern`, `felixtsu/pxt-arcade-attack-effect`, `Evbomb19/cursor-menu`,
    `pelikhan/pxt-sockets` and `Brohann3214/arcade-firebase-rtdb`
  - `calavia-org/quail-hatching` (`followingSprites`), `calavia-org/feed-the-panda`,
    `forten-asa/test-luciano` and `kojima/pxt-2d-action-pack`
- Fractions in a list of number lists stay refused.
