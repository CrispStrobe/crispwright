# Breadboard fixture mapping (BASE-01)

Published 2026-12-18. This maps the three P0 fixtures from example through
program/model to measured observations, plus the changed-wire failure and the
stale/unsupported guard. The machine-readable source is
[`breadboard-fixtures.json`](breadboard-fixtures.json); the app checks it in
`test/breadboard-fixture-map.test.mjs`.

| Task | Example | Program | Model | Reset state | Measured result | Changed wire → expected failure |
|---|---|---|---|---|---|---|
| TTL-01 | `pc115-the-stack` | generator `cw-circuit-ui/scripts/gen-logic-examples.mjs` (no ROM) | seated 74LS193 + 74LS189 logic bench; event-stepped switches, LED/nibble observations | all controls low, pointer 0, LEDs off; CLR clears | push 3/7/12 → pops 12/7/3, pointer 0; 16 pushes wrap to 0 (`logic-examples.test.js`) | break a 74LS193 count clock/strobe → pointer traces diverge and name the wrong pointer |
| MUSIC-01 | `w65c02-music-workstation` | executable `program.bw` → C → cc65 ROM (`build-block-roms.mjs`); source profiles `program.c`, `main.s`/`rom.cfg` and `profiles.json` | W65C02 + 74HC00 decode, AY at `$4000`, TMS9918 at `$6000`, VIA at `$7000`; 1 MHz | PC `$8000`, VIA B `$55`, text frame with 13-pixel note, AY silent until PA0 key | VIA B `$55`, 13 glyph pixels, varying PCM at declared 440 Hz; MUSIC-01/02/03 keyed variants verified | move TMS9918 MODE from A0 to A1 → extraction refuses naming `vdp1` MODE/a0 |
| Z80-01 | `pc119-nested-returns` | Pulse six clocks per instruction. PC visits 4, 8 and C, then returns to 9, 5 and 1. SP descends from 0 to D and unwinds to 0. Exercise both branches and reset during the second CALL. | Ground RAM D0 and the first RET reaches 8 instead of 9. Clear bit 6 in the high control ROM at address `$33` and that RET leaves SP at D and reads 0. Change the program to CALL F and RET at F to verify a new destination. |
| `z80-text-terminal` | executable `program.bw` → C → SDCC ROM (`build-block-roms.mjs`); source profile `main.s` | Z80 + 74HC00 decode, MC6845 ports `$00/$01` with shared RAM `$F000`, 74HC244 buffer `$40`, MC6850 `$80–$FF`, PS/2 module; 1 MHz | PC `$0000`; ROM programs 40×25×8 geometry, `A` at `$F000`, serial `K`; open-bus `$FF` ignored | 320×200 frame, FUNSCII `A` (28 lit pixels), serial `K`, PS/2 `$32` lands at `$F001` and replaces the glyph | disconnect CRTC `/CS` (`csb`) → extraction refuses `crtc1.csb is undriven` |

## App CLI replay

Run `npm run cli -- circuit test <id> --json` once per lesson below. The CLI
loads the seated `circuit.json`, powers it on and runs the lesson. Its
`functionalCoverage` reports `lesson` for these checks.

| Example | Measured result | Edited-circuit check |
|---|---|---|
| `pc115-the-stack` | Push 3, 7 and 12 and pop them in reverse order. Check wrap after sixteen pushes and clear after another push. | Open `sp.up`. The pointer stays at 0 and all three pops read 12. |
| `pc116-call-and-return` | Read the T4–T6 control LEDs and nest three CALLs, then unwind three RETs. | Open `sp.down`. CALL T6 still asserts Spd and the pointer stays at 0. |
| `z80-text-terminal` | Boot the shipped ROM at 1 MHz. At 5 ms the 320 × 200 CRTC shows the FUNSCII A and ACIA has sent K. A PS/2 `b` capture writes `$32` to `$F001` once and renders its glyph. | Open `kbd1.da` and reboot. The keyboard still captures `$32` while the first cell stays A and `$F001` stays zero. Opening CRTC `/CS` refuses extraction and names `crtc1.csb`. Reopening the connected bench restores A and accepts `b` again. |
| `w65c02-music-workstation` | Boot the shipped 1 MHz ROM. Drive active-low inputs at VIA PA0–PA3 and measure the 13-pixel note, port B, and AY PCM. Pressing key 0 produces 440 Hz, key 2 takes priority at 568 Hz, and release restores `$55` and silence. | Move VDP MODE from A0 to A1. Extraction refuses the register selection and names `vdp1.mode`. |

The CALL/RET bench exposes the clocked control store and 74LS193 pointer.
MUSIC-01 maps ↓/S, ↑/W, →/D and ←/A to active-low PA0–PA3 on the
focused TMS9918 screen. The ROM and green-flag paths share this mapping.
An electrical connection or pin drive takes priority over a virtual key.
The CLI checks both polarities and the return to idle after removal.
Headless Controller, Scratch VM and ROM tests cover the input path.
The English and German key-zero hints now match the Down and S controls.

The [nested return lesson](../overlay/scratch-gui/examples/pc119-nested-returns/intro.md)
fetches instructions from its program ROM. Each CALL saves the incremented
PC in the 74LS189. Checking both PC and SP catches corrupt data even when
the pointer counts correctly. TTL-03 still needs ALU-driven branch flags
and a free-running clock comparison.

## Installed revisions and freshness

- `docs/breadboard-fixtures.json` records the installed pinned revisions of
  `cw-board`, `cw-circuit-ui` and `sb3-creator`; the test fails if they drift
  from `vendor-pins.json` without a deliberate mapping refresh.
- MUSIC-01 and Z80-01 record the SHA-256 of their shipped ROM images. A stale
  or hand-edited ROM fails the fixture test, `build-block-roms.mjs --check`,
  and the native cc65/SDCC `machine-roms-boot` gate before it can display an
  earlier success.
- Unsupported modes/approximations are named per fixture (coarse VDP
  address-select vs phase-qualified strobes; MC6845 shared-RAM framebuffer
  approximation) and cannot count as a successful measurement.
