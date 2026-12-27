# Linux Arcade runnable corpus

Codex claims the MC-AUDIT runnable cohort and MC-LOWER dependency gaps
in the isolated `codex/arcade-runnable-corpus` worktree from `0f350d79e6bc`.
**Status: ACTIVE**

Derive a reproducible manifest without changing the original projects.
Separate templates and libraries, confirmed MakeCode errors, and unresolved
inputs from runnable programs. Keep genuine native failures in scope.
Qualify missing dependencies where possible with the locked offline resolver.

Scope covers corpus tools, extension resolution and locks under
`scripts/probes/arcade-linux-aot/`, focused corpus tests and
`notes/makecode-linux-audit.md`. The app provider work in #3033 is separate.
Verify file hashes and disjoint membership, check exclusions against pinned
PXT, and compare any newly runnable projects with the original simulator.
