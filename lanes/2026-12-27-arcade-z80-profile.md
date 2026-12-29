# Board profile selection in the Arcade export qualification

Codex, isolated `codex/arcade-android-pages` worktree, base `29e0e5dadffb`.
**Status: DONE**

[PR #3063](https://github.com/CrispStrobe/crispwright/pull/3063) is blocked
by the [production check](https://github.com/CrispStrobe/crispwright/actions/runs/52143591968/job/161256740096).
It timed out waiting for the Z80 bench GCD example. Check the selected
compiler and its rendered Run action before opening Examples. Report the
observed selection and picker on failure. Preserve the existing waits,
gallery and guest output assertions. Scope is limited to this claim and
`scripts/verify-code-board-example-profiles.mjs` with focused tests of
the profile selection if needed. Fold the fix into the blocked PR.

[Claim #3064](https://github.com/CrispStrobe/crispwright/pull/3064)
merged at `47e0e5dadffb`. Wait for the opening project and the machine
switch completion through the existing Code helpers. Require the selected
Run button and the ready catalog. On a missing GCD lesson, report the
board, profile and lesson list. Keep the original guest checks.

136 machine selection and profile handoff tests plus 36 example picker
tests passed. A delayed Chromium fixture reproduced the original early
language click. The new sequence waited for the board and action, and
rejected a cancelled switch and a stale button. The original hosted log
does not identify which transition was incomplete.
