# Reduce Build queue use

Codex owns the Build scope and supersession jobs from `249cfbc2cad9929fc778da292c6c675db7907eb3`
in `/private/tmp/cw-scope-guard.qHTIsW1S`. **Status: DONE**

Fold the main supersession check into the existing scope job and remove the
extra runner and checkout. Keep the requested PR tiers, draft exclusions,
source and publication checks. Cover the workflow, its scope and publication
tests, and the exact historical workflow projections. No browser shard or
application pin changes.

The scope job now runs the main check with its existing read-only checkout.
The required verdict checks its step outcome. The browser classifier reuses
file lookups and import edges within a single invocation. Its ordered graph
matched the previous implementation across 920 files and 8,523 assignments.
A local comparison counted 1,885 filesystem checks, down from 96,385.

Four verifier inputs selected only robotbench2 in the classifier, but the
workflow ignored it. A scoped browser PR with one of these changes now runs
that job alone and keeps it alongside other selected families on mixed PRs.
Shared Robot Lab inputs keep all 31 robot jobs. Main, manual and full runs
keep all 41 browser jobs. The matrix membership and browser steps are intact.

Local verification passed 156 checks across 19 workflow and scope suites,
including the exact installed vendor fingerprints, plus three focused HDD
workflow controls. The historical workflow projection matched byte for byte.
Hosted qualification remains with the automatic PR checks.
