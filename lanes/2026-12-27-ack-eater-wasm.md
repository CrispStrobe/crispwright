# Eater 65C02 compiler update

Codex owns the isolated `chore/ack-eater-wasm` worktree from
`2384a0538255bdb0aba7c2eedd773ac7b4cb9ace`. Status is DONE.

Staged the [ACK Wasm prerelease](https://github.com/CrispStrobe/ack/releases/tag/brickwright-wasm-dca0891d101e7bb0589fc38d6d3f12b7b28d75c5)
from [run 52077247510](https://github.com/CrispStrobe/ack/actions/runs/52077247510).
The release ZIP SHA-256 is
`72310ca3616390ed39de275847e6692d3445324aa9744ff39a09220ee4133719`.
All 168 payloads verified. Updated the profiles and mirrored circuit
references. The separate EM22 and EMVM console packages keep their
own revisions.

The new exit-handler test left the debugger running on rc.9. It paused
after printing on the new compiler. With cw-board `50cba17b`, the
candidate and installed compiler produced identical ROMs in Node and
Chromium 151 for both C and Pascal edits and the C exit handler.
Serial output, RAM and cycles matched the cw-board replay. The 58
focused checks covered release staging, compiler requests, circuit
pins, Eater examples, EM22, Pascal/C89 and lane records. The importer
rejected a checksummed test-only runtime and kept the installed files.
