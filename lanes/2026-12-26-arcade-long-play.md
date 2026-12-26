# Native Arcade: long play, 2026-12-26

Claude (MakeCode completeness session) claims the correctness and speed of longer play in the
compiled Arcade backend, after `feat/arcade-demo-programs` (#3017). **Status: CLAIMED**

- Play every passing project for 30 seconds with varied input and compare each frame with pinned PXT.
- Fix what differs: values lost in a collection, and the time of a wait that a promise starts.
- Find why some projects need gigabytes of memory or several minutes, and fix the shared causes.
- Repeat the play with constant collections, to find other values that nothing keeps.

Files: `scripts/probes/arcade-linux-aot/compiled/core.c`, `runtime.h`, `translate.mjs`,
`test/arcade-linux-compiled-backend.test.mjs` and the runbook.
