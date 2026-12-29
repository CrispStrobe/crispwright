# Qualify the December 29 ACK compiler

Status DONE. Codex in the isolated ack-consumer-1229 worktree from
8d85433ea0d9b111c415c4ab715d72317ac38382. Scope covers the packaged ACK
WASM compiler, generated language profiles, the compiler revision field in
both Circuit manifests, the ACK qualification notes and this claim.
The standalone EM runners and Board revision stay unchanged by this update.

[ACK run 52527398464](https://github.com/CrispStrobe/ack/actions/runs/52527398464)
produced artifact 18154426292 at `8538738ff7c5fdc323810e5985a8f3db395321f7`.
The importer checked all 168 files. Both Circuit manifests name that compiler.
The inner ZIP SHA-256 is
`d44c6415e3b0194dbd6065f9b6bb9b8effd868339c3c0789e94223df5569a17b`.

All 27 staging, compilation request and profile tests passed. The installed
EM22 and EM44 Pascal replays matched the candidate in Chromium. The packaged
Fortran frontend passed the upstream signed folding and five error cases.
Five Eater ROMs and their browser results matched 1077fe44. Both Circuit
manifests agreed and the 24 bundled Circuit assets verified.
All 145 candidate checks and the Eater ROM debugger test passed without skips.
