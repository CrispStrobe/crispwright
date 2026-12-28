# Adopt Circuit UI #334 for wired 386DX disk recovery

Status DONE. Codex in /private/tmp/cw-adopt-drive-1228 on chore/adopt-drive-1228
from 3d8d926ee5. Own Circuit UI pin fields in vendor pins and fingerprints,
package specs and locks, workflow and fixture references, mirrored package
sources, pin and FreeDOS contract tests, and wired 386DX media qualification.

[Supplier PR #334](https://github.com/CrispStrobe/cw-circuit-ui/pull/334)
merged at 4209c38d after test and CARDIAC passed. The host check
`node scripts/verify-wired-386dx.mjs --media-only` passed against source
extracted from the exact pins. It exercises sector commit, failure and retry,
rewiring, keyboard demo selection, recovery, swap and refusal of a third
disk. Also passed 12 fingerprint and FreeDOS checks, two focused historical
pin controls, package metadata and mirror comparisons.
