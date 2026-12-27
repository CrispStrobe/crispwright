# Reduce Build queue use

Codex owns the Build scope and supersession jobs from `249cfbc2cad9929fc778da292c6c675db7907eb3`
in `/private/tmp/cw-scope-guard.qHTIsW1S`. **Status: ACTIVE**

Fold the main supersession check into the existing scope job and remove the
extra runner and checkout. Keep the requested PR tiers, draft exclusions,
source and publication checks. Cover the workflow, its scope and publication
tests, and the exact historical workflow projections. No browser shard or
application pin changes.
