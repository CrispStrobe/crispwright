# Qualify the December 29 ACK compiler

Status DONE. Codex in the isolated ack-consumer-1229 worktree from
8d85433ea0d9b111c415c4ab715d72317ac38382. Scope covers the packaged ACK
WASM compiler, generated language profiles, the compiler revision field in
both Circuit manifests, the ACK qualification notes and this claim.
The standalone EM runners and Board revision stay unchanged by this update.

[ACK run 52486438521](https://github.com/CrispStrobe/ack/actions/runs/52486438521)
produced artifact 18131965177 at `9c01dce597540f859ee290086f797a1bc15a7244`.
The importer checked all 168 files. Both Circuit manifests name that compiler.
The inner ZIP SHA-256 is
`f3d0ba33ef353b86cfbd0b88dfc71d17c16b7c5ced3e09b89ff329d935290868`.

All 145 candidate checks passed with the Board and servo changes, including
the FreeDOS control returning exit status 1. Both Algol 68 models passed at
both optimization levels. The five Eater ROMs agreed with the previous
compiler in Node and Chromium, including browser output, RAM and cycle
counts. The Eater debugger test passed. The installed package reproduced
the EM22 and EM44 candidate replay results, including the cancelled read
and the rejected stale stop.
