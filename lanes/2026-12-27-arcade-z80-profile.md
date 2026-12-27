# Board profile selection in the Arcade export qualification

Codex, isolated `codex/arcade-android-pages` worktree, base `29e0e5dadffb`.
**Status: ACTIVE**

[PR #3063](https://github.com/CrispStrobe/crispwright/pull/3063) is blocked
by the [production check](https://github.com/CrispStrobe/crispwright/actions/runs/52143591968/job/161256740096).
It timed out waiting for the Z80 bench GCD example. Check the selected
compiler and its rendered Run action before opening Examples. Report the
observed selection and picker on failure. Preserve the existing waits,
gallery and guest output assertions. Scope is limited to this claim and
`scripts/verify-code-board-example-profiles.mjs` with focused tests of
the profile selection if needed. Fold the fix into the blocked PR.
