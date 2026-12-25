# PLAN delegation, 2026-12-22

Claude (CI repair session) claims four PLAN bundles, each worked by a subagent on
its own branch and PR. Each is tested locally with `node --test`, and its PR gets
`ci:build` once, when it is ready.

1. `chore/ci-guard-tests` — Main green, CI and deploy: a test that ties the Arcade
   official build's cw-circuit-ui fingerprint in `build.yml` to the pin;
   `pin:packages --check` also covers `packages/scratch-gui/package-lock.json`; a
   declared browser-gate list that fails by name when a `build.yml` step is
   removed; and the Pages deploy guard checks deployment success
   (`test/pages-deploy-ordering.test.mjs`).
2. `docs/plan-hygiene` — PLAN.md and HISTORY.md only: check the Next-wave items
   marked implemented against their *Done when* and move or shorten them, shrink
   the Next-wave block, and settle the verify-whether-done items (5 December
   Pascal PRs, #2647/#2639, closed PRs #1515–#1538).
3. `feat/robot-lab-transports` — Standing debt and Next wave: wire the Robot Lab
   virtual transports into `sim-lab-pane.jsx` (the six KNOWN_DEAD files), then
   ROBOT-MATS live telemetry, with a test that drives the pane.
4. `feat/small-plan-items` — the 8086 disassembler shows assembler labels by
   name; one test covers every lesson the UI loads; German Code-route labels
   (§4.13). Upstream in sb3-creator first: `generateNQC(project)` with refusal by
   name.

Out of scope: the four lanes already claimed on 2026-12-17 to 2026-12-19
(portable-386, crisplib-ssd1306, riscv-compiler-route, stage-machine-bus).

**Qualification** Each bundle's own tests pass locally and in one `ci:build` run
on its PR; product changes also pass their browser check where one exists.
