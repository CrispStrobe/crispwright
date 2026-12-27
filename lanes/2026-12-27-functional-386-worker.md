# Functional 386 in Machines and Controller

Codex owns this lane from `2ab98c9a85f0f1938e8d0154172ad94f92765f6a` in
`/Volumes/PortableSSD/cw-functional-worker-20261227`. **Status: DONE**

Connect the pinned cw-board PC worker to functional AT sessions. Own the i80386 path in bw-debug, worker-specific launch settings and Controller controls, mirrors, focused guest probes, tests and notes/386-machines.md. Preserve the wired path, standalone player, existing Board pin lane and LabWired exit handling.

The per-launch option reaches the functional FreeDOS VGA bench. Eighteen
worker tests passed, including delayed replies, removal of an installing
breakpoint, closed sessions and a blocked auxiliary device. The
[guest checks](../notes/386-machines.md) on the merged #984 Board pin
passed with and without native blocks. They tested the BIOS breakpoint,
real keyboard DIR, paused ATA digest, floppy copy, Stop, reset vector and
protected-mode Sieve. A targeted Webpack build emitted the module worker
and both WASM assets. Full GUI builds and rendered controls remain to qualify.


Controller now supports replacing drive A while the PC stays booted.
FreeDOS saw the new file and exported the exact replacement bytes.
A separate boot sector received PS/2 motion, release and COM1 input.
All three guests passed on both backends. Controller tests cover cancelling
a destructive change, accepting it and detaching with a prompt still open.
