# CrispEmu and CrispWright shared engine verification

Status DONE. Codex in /Volumes/PortableSSD/cw-one-engine-1229, following
the original claim on 61f78b75a9ae18f3bbfcdd41350b5dc307c1f519.
PR #3088 covers the Machines controls, portable packaging, their tests
and docs/REUSABLE-EMULATORS.md. Preserve the wired keyboard lane.

The original separate session proposal is superseded. Standalone tools
stay in CrispEmu. CrispWright runs its existing machine sessions without
installing or opening another emulator. The app and preview-0.2.0 share
82 byte-identical engine files. All 89 focused tests passed, including
an altered WASM rejection. The three CPU countdowns and both 386 modes
agreed between CLI and worker. The local native build was deferred by
the load guard. Hosted qualification is pending.
