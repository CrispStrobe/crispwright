# Native Arcade: one package in two versions, 2026-12-25

Claude (MakeCode completeness session) claims the version rule of the MakeCode importer,
after `feat/arcade-package-compiled` (#3011). **Status: DONE**

- `resolveExtensions` refuses every project that asks for one package in two versions. PXT
  refuses only some of them. Two corpus projects are affected: `sargedev/7segment` and
  `eanders-ms/microcode`.
- Take PXT's own rule and its loading order. Conflicts that PXT refuses stay refused.
- Record in the audit that the remaining failures also fail in PXT.

Files: `overlay/scratch-gui/src/lib/bw-makecode/pxt-runtime.js`,
`test/makecode-dependency-preparation-worker.test.mjs` and the audit section of the runbook.

**Result:** 7segment builds, runs and matches pinned PXT on 300 frames, the 832nd pass.
PXT itself refuses microcode for a missing name.
