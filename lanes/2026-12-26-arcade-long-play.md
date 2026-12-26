# Native Arcade: long play, 2026-12-26

Claude (MakeCode completeness session) claims the correctness and speed of longer play in the
compiled Arcade backend, after `feat/arcade-demo-programs` (#3017). **Status: DONE**

- Play every passing project for 30 seconds with varied input and compare each frame with pinned PXT.
- Fix what differs: values lost in a collection, and the time of a wait that a promise starts.
- Find why some projects need gigabytes of memory or several minutes, and fix the shared causes.
- Repeat the play with constant collections, to find other values that nothing keeps.

Files: `scripts/probes/arcade-linux-aot/compiled/core.c`, `runtime.h`, `translate.mjs`,
`test/arcade-linux-compiled-backend.test.mjs` and the runbook.

**Result:** 854 projects played for 30 seconds: all 1,058,260 compared frames equal pinned PXT, with
and without constant collections. 230 of them restart: all 335,591 compared frames match, 206,905 of
them after a restart. The corpus stays at 854 of 1,199 with no changed frame. Some games still run
slower than real time; the runbook's "Long play" section has the limits.
