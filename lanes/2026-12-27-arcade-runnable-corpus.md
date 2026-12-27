# Linux Arcade runnable corpus

Codex claims the MC-AUDIT runnable cohort and MC-LOWER dependency gaps
in the isolated `codex/arcade-runnable-corpus` worktree from `0f350d79e6bc`.
**Status: DONE**

Derive a reproducible manifest without changing the original projects.
Separate templates and libraries, confirmed MakeCode errors, and unresolved
inputs from runnable programs. Keep genuine native failures in scope.
Qualify missing dependencies where possible with the locked offline resolver.

Scope covers corpus tools, extension resolution and locks under
`scripts/probes/arcade-linux-aot/`, focused corpus tests and
`notes/makecode-linux-audit.md`. The app provider work in #3033 is separate.
Verify file hashes and disjoint membership, check exclusions against pinned
PXT, and compare any newly runnable projects with the original simulator.

The reviewed set keeps 758 programs with compiled smoke passes across
three audits. All 1,202 file maps matched the original manifest. Three
previously unclassified games linked with locked dependencies. Two
matched all 300 simulator frames each and the third stopped on the same
null sprite in both engines. One additional extension demo also matched
all 300 frames. Four retained games still have incomplete long runs.
See the audit notes for the review rules, counts and hashes.
