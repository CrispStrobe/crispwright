# Native Arcade: speed of the compiled backend, 2026-12-27

Claude (MakeCode completeness session) claims the speed of programs built with the compiled backend.
**Status: CLAIMED**

- Four corpus games did not finish 30 seconds of play within 10 minutes. Find the cause of each.
- Allocate small objects in blocks, and read properties without a frame where nothing can wait.
- Sort sprites by drawing order directly when the code is exactly the pinned PXT's.
- Keep the moments at which a program lets others run: a shortcut counts the steps it saves.
- Compile a very large function without optimizing it.
- No frame may change: compare every passing project with pinned PXT over 30 seconds again, also
  with frequent collections.

Files: `scripts/probes/arcade-linux-aot/compiled/{core.c,runtime.h,translate.mjs}`,
`test/arcade-linux-compiled-backend.test.mjs` and `docs/ARCADE-LINUX-AOT-PROBE.md`.
