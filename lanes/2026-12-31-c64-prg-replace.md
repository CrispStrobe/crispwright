# Shared C64 program replacement

- Owner: Codex
- Worktree: `/Volumes/PortableSSD/crispwright-c64-drive8-20261230`
- Base: `6c88f21a8d122c024e486346b778cb808f1dfb09`
- Status: DONE on the adoption candidate
- Scope: Chips distribution pin, focused C64 guest SAVE/LOAD/VERIFY test and retro machine documentation.
- Qualification: execute drive-prefixed SAVE, replacement and VERIFY through the open C64 ROMs.

- Supplier distribution: `29fc167482fa175d2949f41eb42821bf92f66663`.
- Local qualification: all three focused manifest, C64 guest disk, and CPC FDC tests passed. The eight distribution files match CrispEmu 0.27.1 byte for byte.
- Hosted qualification: default PR source checks.
