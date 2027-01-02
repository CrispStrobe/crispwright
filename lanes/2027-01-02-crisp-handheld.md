# CrispNES and CrispC64 handheld firmware

- Status: DONE
- Owner: Codex
- Base: ea572e367052e53edf7e640e33fc7c813815a550
- Worktree: /Volumes/PortableSSD/crisp-handheld-intake.SF2mUl/wright
- Scope: exact CrispNES and CrispC64 pins, micro:bit v2 EF08282 and PyBadge firmware downloads in Machines, portable exports, and firmware format and delivery checks.
- Pins: CrispNES d24c2ecad9e8e1dcb0f640d7515c22c4270130f9 and CrispC64 6265452aebd68b95238f75f0c4927803e412e508, including the latest EF08282 SPI fix.
- Both micro:bit HEX and BIN files rebuilt byte for byte with GNU Arm Embedded 9.2.1 (9-2019-q4). The shipped packers reproduced the original media bytes and CRCs in the reserved slot. The UF2 files passed SAMD51 block, target range and family checks.
- Checks: 14 focused CrispWright tests, 19 CrispEmu tests, and all four browser downloads through non-activating WebKit. Each downloaded file matched its pinned bytes.
- Physical display, input and sound have not been tested on an attached shield in this lane.
