# Native Arcade: demo programs of extensions, 2026-12-25

Claude (MakeCode completeness session) claims the test files of an opened Arcade project,
after `feat/arcade-package-compiled` (#3011). **Status: DONE**

- MakeCode compiles the `testFiles` of the project it opens along with the rest. Extensions
  keep their demo there. The audit looked at `files` only and called 24 such projects empty.
- Count a project as a program when its test files start something, and compare those projects
  with pinned PXT.
- The source lowerer reads production files only. Let it refuse such a project instead of
  building a different program.

Files: `scripts/probes/arcade-linux-aot/project.mjs`, `audit-corpus.mjs`,
`compiled/build.mjs`, `test/arcade-linux-compiled-backend.test.mjs` and the runbook.

**Result:** 854 of 1,199, up from 832. No pass was lost and no earlier frame hash changed. All 22
new passes match pinned PXT on 300 frames. One of the other two demos stops with the same error in
PXT, and one needs an extension that is not locked.
