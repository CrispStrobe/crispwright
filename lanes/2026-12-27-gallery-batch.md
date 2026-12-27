# Batch gallery source verification

Codex owns the gallery fetch work from `27097fc39e6c2c982c41c5b7b269d6cf94ef3824`
in `/Volumes/PortableSSD/agent-work/cw-gallery-batch-20261227`. **Status: DONE**

Replace per-file raw source requests in scripts/sync-gallery-pins.mjs with
a single immutable deployment fetch. Cover source identity and failure cases
in the gallery and fetch pinning tests and document the change in
docs/EXTENSION-SECURITY.md. Preserve the live Pages comparison and both
deployment checks. No change to gallery pins, Board pins or workflow gates.

The local deployment, capability, integrity and worker suites passed 94 checks.
The fetch census now includes Git argument-array fetches. The live comparison
checked all 135 extensions against deployment 7516873061, including both files
that returned HTTP 503 in [the Board adoption run](https://github.com/CrispStrobe/crispwright/actions/runs/52091639662).
Both methods found one changed extension, CrispStrobe/microbitplus. Its
reviewed pin remains unchanged. Share hosted qualification with pc119.
