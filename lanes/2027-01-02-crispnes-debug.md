# CrispNES debugger and delivery plan

- Status: DONE
- Owner: Codex
- Base: 234ba3d78a10b312e801abbce29e44c0da9140ca
- Worktree: /Volumes/PortableSSD/crispnes-debug.8s4EYh/wright
- Scope: NES additions to PLAN.md, debugger ABI and CrispEmu player, exact CrispNES bundle refresh in CrispWright, unit and live evidence.

- Pin: CrispNES a8f0540251867666b735130aa02e7ed80fc5776e, including the latest upstream audio build through 37c8b6c.
- Local proof: CrispNES three Wasm tests and smoke passed. ca65 and ld65 rebuilt the ROM byte for byte. CrispEmu passed ten focused tests, including a complete portable export and the NES HTTP route. CrispWright passed 25 focused tests on Node 22. Checksums and both staged mirrors matched across consumers.
- Live proof: non-activating WebKit passed the upstream and CrispEmu launcher probes against real local HTTP and Wasm. They boot the original cartridge, inspect end-of-memory, pause, step, reject an invalid breakpoint, hit a valid one and resume to a rendered frame. The CrispWright static embed rendered in WebKit with standalone debugger controls hidden. The full CrispWright desktop application was not rebuilt in this lane.
