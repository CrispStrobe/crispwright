# Native Arcade: speed of the compiled backend, 2026-12-27

Claude (MakeCode completeness session) claims the speed of programs built with the compiled backend.
**Status: DONE**

- Four corpus games did not finish 30 seconds of play within 10 minutes. Find the cause of each.
- Allocate small objects in blocks, and read properties without a frame where nothing can wait.
- Sort sprites by drawing order directly when the code is exactly the pinned PXT's.
- Keep the moments at which a program lets others run: a shortcut counts the steps it saves.
- Compile a very large function without optimizing it.
- No frame may change: compare every passing project with pinned PXT over 30 seconds again, also
  with frequent collections.

Files: `scripts/probes/arcade-linux-aot/compiled/{core.c,runtime.h,translate.mjs}`,
`test/arcade-linux-compiled-backend.test.mjs` and `docs/ARCADE-LINUX-AOT-PROBE.md`.

**Result.** The probe sources of this branch gave, on the unchanged corpus of 1,199 projects:

- 856 smoke passes, up from 854. New: `EzequielGaribotto/zomb` and `ARandomJuyOnGitHub/PHANTOMS-Personal`.
  No pass was lost, and no frame of an earlier pass changed.
- 30 seconds of play for all 856: 1,060,166 of 1,060,166 compared frames equal pinned PXT. A second
  run with a collection for every 256 KB gave the same frames as far as it got.
- Three of the four slow games now finish: `DannyPyPy/the-game`, `Mr-R-Smith/github-sample` and
  `Foxy9898/assets_ed_steve` in 21 to 33 seconds, compiled without optimization.
- All programs together took 2,862 seconds instead of 4,837. The runs were on shared machines, so
  this is a rough comparison.

Four programs stop with the same error in pinned PXT. Two do not finish within 10 minutes:

- `UnsignedArduino/3d-Test` reached 688 frames, all equal.
- `amathew4538/carnivalavinrac-carnival-2` stalls after about 480 frames. Pinned PXT's page crashes on it,
  so its frames could not be compared.

The first version of this work changed 221 frames of `clampert/time-flies`, because its shortcuts did
not count PXT's steps. A test now compares the step counts with pinned PXT.
