# Asset download retries, gate shapes on every PR, and a smaller Arcade lowerer, 2026-12-24

Claude (MakeCode completeness session) claims two small batches from `b0e6b2d9`.
**Status: DONE**

**1. `fix/ci-retry-gate-shapes`**

- `scripts/lib/stage-pinned-browser-assets.mjs` retries HTTP 408, 429 and 5xx answers
  and dropped connections with a growing delay. A missing file or a wrong hash still
  fails at once. `scripts/package-crispbasic-compiler.mjs` does the same for its Git
  fetch. Four shards on `main` failed on such answers on 23 and 24 December.
- `test/gate-shapes.test.mjs` joins `test/source-suite.json`, so every code PR runs it.
  Until now only the full build did, and `main` went red three times.
- **Result:** done in #3001. In its first `main` build 12 files in one job
  arrived on a later attempt, and one file failed four times in a row. Two longer waits
  (30 s and 60 s) follow in `fix/ci-retry-longer`. A Git fetch that stalls until its
  two-minute limit reported no reason and was not repeated; it is since the compiled-first PR.

**2. `refactor/arcade-aot-lower-split`**

- Move self-contained parts of `scripts/probes/arcade-linux-aot/lower.mjs` into modules
  beside it. Generated C stays byte-identical over the whole corpus.
- **Result:** the dialog fonts, SDK tables, source edits before lowering and unused-code
  checks are four modules now, and `lower.mjs` is 900 lines shorter. Old and new lowerer
  gave the same output for all 1,183 corpus projects that reach it: 902 programs and 281
  refusals. The rest of `lower.mjs` is one closure of about 8,200 lines, which needs a
  different kind of change.
