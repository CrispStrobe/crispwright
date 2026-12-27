# Refuse to generate a Board census with missing tracked inputs

Codex claims `scripts/gen-cw-board-census.mjs`,
`scripts/lib/census-clean-read.mjs` and `test/cw-board-census.test.mjs` in
`/Volumes/PortableSSD/crispwright-census-guard.We2p4Z`, from
`7296b323c67b9a018d10eb259b79e86d30f4fb22`. **Status: ACTIVE**

The cw-board #984 census accepted a sparse source checkout missing two
tracked capture fixtures. It wrote absent results that the full checkout
rejected in the app job of #3040. Stop at generation if a probe asks for a
tracked input that is missing on disk. Name that input so callers can
materialize it. Keep the existing rules for host files and ignored oracles.
Use a tracked-input omission to verify the refusal and exercise a sparse
checkout containing the relevant inputs to verify the allowed case.
