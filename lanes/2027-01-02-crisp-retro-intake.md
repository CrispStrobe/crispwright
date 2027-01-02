# CrispNES and CrispC64 intake

- Status: DONE
- Owner: Codex
- Base: 89414829c37e5d6eed60dca8cdd85ab828c36d73
- Worktree: /Volumes/PortableSSD/crisp-retro-intake.KrnKl6/wright
- Scope: CrispNES state controls and runtime pin, CrispC64 player and engine choices in Machines and Controller, preserve existing C64 Code routes, and test the shared packages.

- Pins: CrispNES d002a82 (including upstream 6cbcf73 state support and the Apache-2.0 JSNES JavaScript option), CrispC64 92bc0a0 (clean-room C Wasm and permissive open ROMs).
- Local proof: 29 CrispWright checks, 14 CrispEmu package and route checks, 6 existing C64 BASIC and Drive 8 regressions. Independent Node boot of the exact CrispWright floooh/chips C64 profile without a Code listing passed and stopped cleanly.
- Live proof: background WebKit booted and saved/restored CrispNES, rendered and reset the original cartridge in JSNES, and rendered, saved/restored and typed PRINT 42 in CrispC64. The CrispWright dock host was also probed with the revised assets.
- Scope boundary: both C64 engines currently shipped are C compiled to Wasm. An independent pure-JavaScript C64 and a CrispC64 Code profile have separate gates in PLAN.md. Full desktop Machines verification remains open.
