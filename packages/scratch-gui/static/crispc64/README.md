# CrispC64

A cleanroom, permissively licensed (MIT + BSD-2-Clause) C99 **Commodore 64 (PAL)** emulator designed for two targets from one tiny, zero-dependency core:

1. **Adafruit PyBadge M4 Express (SAMD51J19A)** — 50 Hz PAL C64 handheld with built-in permissive open ROMs, 12-bit DAC SID audio, 160×120 SPI DMA scaling, 5 game-oriented 8-button keymap presets, a pop-up Mini On-Screen Keyboard, `.PRG`/`.CRT`/`.D64` loaders, and safe opt-in USB Drive Mode.
2. **CrispWright / WebAssembly (`dist/web/crispc64.{mjs,wasm}`)** — 43 KB standalone Wasm module with flat C inspection, full 8×8 keyboard matrix + Joy1/Joy2 input, SID PCM audio, and binary save states.

> **100% Cleanroom & Permissively Licensed:** CrispC64 contains **no** proprietary Commodore ROMs and **no** GPL/LGPL code. Out of the box it boots cleanly with MIT-licensed **Pascual's BASIC & KERNAL** and the BSD-2-Clause **Spleen 5×8** character ROM. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Architecture & Capabilities

- **Core (`core/`):** ~68.5 KB instance size (`c64_t`), strict `-std=c99 -Wall -Wextra -Werror` clean, verified under AddressSanitizer + UndefinedBehaviorSanitizer.
  - **MOS 6510 CPU (`crispc64_cpu.c`):** Official + common unofficial NMOS opcodes, authentic NMOS hardware BCD `ADC`/`SBC`, `$00`/`$01` PLA banking (`LORAM`, `HIRAM`, `CHAREN`, `EXROM`, `GAME`), single-switch batch runner.
  - **VIC-II 6569 PAL (`crispc64_vic.c`):** Scanline renderer supporting standard/multicolor/ECM text, hires/multicolor bitmap, 8 hardware sprites (X/Y expand, multicolor, background priority, sprite-sprite & sprite-data collision), smooth X/Y scroll, 38/40-col & 24/25-row borders, and 9-bit raster IRQ.
  - **Dual MOS 6526 CIA (`crispc64_cia.c`):** Timer A/B (one-shot, continuous, cascade), CIA1 IRQ & CIA2 NMI, bidirectional 8×8 keyboard matrix + Joystick ports 1 & 2, CIA2 Port A VIC bank select.
  - **MOS 6581/8580 SID (`crispc64_sid.c`):** 3 voices (Triangle, Sawtooth, Pulse, 23-bit Noise LFSR), Ring Modulation, Hard Sync, exponential ADSR envelopes, 12 dB/oct resonant state-variable filter (LP/BP/HP), DC blocker.
  - **Media (`crispc64_cart.c`):** `.PRG` quickload (auto-detects `10 SYS xxxx` stubs or injects `RUN\r`), `.CRT` cartridges (Types 0 Normal 8K/16K, 5 Ocean, 15 C64GS, 19 Magic Desk), and `.D64` 1541 Track-18 directory listing & PRG extraction.
  - **Save States (`crispc64_state.c`):** FNV-1a checksummed portable binary save states with both in-memory and zero-heap streaming APIs.

## Adafruit PyBadge M4 Controls

- **USB Drive Mode:** Hold **`SELECT`** while powering on (or pick **`[USB Drive Mode]`** from the File List), copy `.prg`, `.crt`, or `.d64` files into `/c64/`, eject safely, and press `RESET`.
- **Pause Menu:** Hold **`START + SELECT`** during gameplay to switch **Keymap Presets**, open the **Mini Keyboard**, adjust **Scale** (`2:1 Smooth`, `2:1 Sharp`, `1:1 Crop`), **Volume**, **Brightness** (defaults to `8/8` = 100% DC for silent operation), or **Save/Load State** (slots 1–3).

### Built-In 8-Button Keymap Presets

| Preset | D-Pad | A | B | START | SELECT |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Joy2+Spc/F1` *(default)* | Joy 2 | Joy 2 Fire | `SPACE` | `F1` | `RETURN` |
| `Joy1+Spc/F1` | Joy 1 | Joy 1 Fire | `SPACE` | `F1` | `RETURN` |
| `Joy2+B=Jump` | Joy 2 | Joy 2 Fire | Joy 2 Up | `SPACE` | `F1` |
| `Keys:QAOP` | `Q`/`A`/`O`/`P` | `SPACE` | `RETURN` | `F1` | `RUN/STOP` |
| `Keys:Cursor` | C64 Cursors | `SPACE` | `RETURN` | `F1` | `RUN/STOP` |

Need another key (e.g. `1`/`2` players, `Y`/`N`, `F3`/`F5`/`F7`, `RESTORE`)? Open **`START + SELECT` → `Mini Keyboard...`**.

## Building & Testing

```bash
# 1. Host C99 unit tests & ASan/UBSan suite
make test
make test-asan

# 2. Rebuild CrispWright WebAssembly bundle & run Node smoke test
./web/build.sh
node web/smoke.mjs

# 3. Build Adafruit PyBadge M4 UF2 firmware (optional --flash when in bootloader)
./firmware/pybadge/build_uf2.sh

# 4. Build BBC micro:bit v2 + ELECFREAKS EF08282 Arcade Shield .hex firmware
./firmware/microbit_v2/build_hex.sh
./firmware/microbit_v2/pack_hex.py mygame.prg mygame_mbv2.hex   # or .crt (<= 352 KB)
```

## BBC micro:bit v2 + ELECFREAKS EF08282 Controls

- **D-Pad + A:** C64 Joystick Port 2 (hold `MENU` + micro:bit `B` to swap Joy2 ↔ Joy1)
- **B:** `SPACE`, **MENU:** `F1`, **micro:bit A:** `RETURN`, **micro:bit B:** Reset C64
- **MENU + micro:bit A:** Flip screen 180°

## License

CrispC64 source code and the built-in demo (`tests/demo_prg/`) are licensed under the **MIT License** — see [LICENSE](LICENSE).
Bundled open-source C64 system ROMs carry MIT and BSD-2-Clause notices — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
