# CrispNES

A cleanroom, MIT-licensed C99 Nintendo Entertainment System (NES) emulator core built for two targets:

1. **Adafruit PyBadge M4 Express (SAMD51J19A)** — native hardware firmware with direct 12-bit DAC audio, zero-stall 160×128 SPI DMA display, 4 live scaling modes, and hybrid internal-flash + QSPI SRAM LRU bank paging (supporting 384 KB–2 MB+ ROMs).
2. **CrispWright / CrispEmu (WebAssembly + Host C99)** — dependency-free C99 core and Emscripten ES-module Wasm bundle (`dist/web/crispnes.{mjs,wasm}`) following the `bw-chips` flat C API style.

No proprietary ROMs or BIOS images are needed or included (the real NES has no system BIOS). A tiny cleanroom MIT `ca65` demo/test ROM (`tests/demo_rom/`) is included for testing and built-in PyBadge bring-up.

---

## Architecture

```
CrispNES/
├── core/                  # Pure C99 NES core (zero external dependencies, ~23 KB RAM)
│   ├── crispnes.h         # Public C99 API (callbacks, paged ROM provider, debugger, save states)
│   ├── crispnes_cpu.c     # Ricoh 2A03 CPU (all 151 official + standard unofficial opcodes)
│   ├── crispnes_ppu.c     # Ricoh 2C02 scanline PPU (Loopy v/t/x/w scroll, 8x8/8x16 sprites, Sprite 0 hit)
│   ├── crispnes_apu.c     # Ricoh 2A03 APU (2x Pulse + sweep, Triangle, Noise LFSR, DMC, non-linear mixer)
│   ├── crispnes_mapper.c  # iNES 1.0 / NES 2.0 loader + 10 mappers + pluggable bank-paging hooks
│   ├── crispnes_palette.c # NTSC 2C02 & Vibrant handheld RGB888 palettes
│   └── crispnes_state.c   # Portable checksummed binary save states
├── web/                   # CrispWright / CrispEmu WebAssembly bridge & Node smoke test
├── dist/web/              # Prebuilt crispnes.{mjs,wasm} + manifest.json
├── dist/pybadge/          # Prebuilt CrispNES_PyBadge.uf2
├── firmware/pybadge/      # Adafruit PyBadge M4 native firmware (SAMD51)
└── tests/                 # Host C99 unit/conformance tests + cleanroom MIT ca65 demo ROM
```

### Supported Mappers
| ID | Name | Notable Titles |
|---|---|---|
| 0 | NROM | Super Mario Bros., Donkey Kong, Excitebike, Balloon Fight |
| 1 | MMC1 (SxROM / SUROM) | The Legend of Zelda, Metroid, Mega Man 2, Final Fantasy, Tetris |
| 2 | UxROM | Mega Man, Castlevania, Contra, DuckTales, Metal Gear |
| 3 | CNROM | Gradius, Arkanoid, Solomon's Key, Paperboy |
| 4 | MMC3 (TxROM, Rev B IRQ) | Super Mario Bros. 2/3, Mega Man 3–6, Kirby's Adventure, Crystalis |
| 7 | AxROM | Battletoads, Marble Madness, Wizards & Warriors |
| 9 | MMC2 (PxROM) | Mike Tyson's Punch-Out!! |
| 11 | Color Dreams | Classic unlicensed / homebrew titles |
| 66 | GxROM | Super Mario Bros. + Duck Hunt, Doraemon |
| 71 | Camerica | Micro Machines, Dizzy |

---

## PyBadge M4 Features & Controls

> **Bootloader recommendation:** Update your PyBadge UF2 bootloader to **v4.0.0** (`adafruit/uf2-samdx1`) first. Older `v3.7.0` SAMD51 bootloaders had a power-glitch bug that could erase the first 8 KB application block at `0x04000` on brownout.

### Flashing
1. Double-click **RESET** on the back of the PyBadge so `PYBADGEBOOT` mounts (green NeoPixels).
2. Copy `dist/pybadge/CrispNES_PyBadge.uf2` onto `PYBADGEBOOT`.

### Adding ROMs (Safe Opt-In USB Drive Mode)
To avoid concurrent host/MCU FAT corruption on QSPI flash, USB mass storage is **off during gameplay**. To copy `.nes` files:
- Hold **SELECT** while powering on or pressing **RESET** (or choose **`[USB Drive Mode]`** in the ROM list).
- Copy `.nes` files into `/nes/` on the mounted drive (macOS `._*` AppleDouble files are automatically ignored).
- Safely eject the drive and press **RESET**.

### Controls
- **D-Pad / A / B / Start / Select:** NES Controller 1
- **Hold START + SELECT (~0.5 s):** Open Pause Menu
  - **Scale:** `Full Smooth` (160×120), `Full Sharp` (160×120 nearest), `Fit 4:3` (128×120), `1:1 Crop` (160×128)
  - **Palette:** `NTSC` / `Vibrant`
  - **Volume (`0..10`)** & **Backlight Brightness (`1..8`)**
  - **3 Save-State Slots** (`.s1` / `.s2` / `.s3`) + automatic **`.srm` battery-backed SRAM** save/load
  - **Turbo A/B** & **FPS / Battery Voltage HUD**
  - **Low-battery protection:** Automatically skips internal flash writes below `3.45 V` and runs via QSPI bank paging instead; NeoPixel #0 gently pulses dim red below `3.50 V`.

---

## Building & Testing

### Host C99 Tests & `nestest` Conformance
```sh
make test          # Fast host tests (CPU, PPU/Sprite-0, APU, MMC3 IRQ, 768KB paged ROM, save states)
make test-asan     # Same with AddressSanitizer + UndefinedBehaviorSanitizer
make demo          # Assemble cleanroom MIT demo ROM (requires ca65/ld65)
```

Verified **8,991 / 8,991** instructions (0 mismatches, exact cycle counts, official + unofficial opcodes) against the golden `nestest.nes` log.

### CrispWright / WebAssembly Build
```sh
make wasm          # Builds dist/web/crispnes.{mjs,wasm} + runs Node.js smoke test
```

### PyBadge M4 Firmware Build
```sh
bash firmware/pybadge/build_uf2.sh          # Compile -> dist/pybadge/CrispNES_PyBadge.uf2
bash firmware/pybadge/build_uf2.sh --flash  # Compile and copy directly to /Volumes/PYBADGEBOOT
```
Compatible with **`CrispStrobe/CrispBoot`** (auto-detects resident `CrispBoot` at `0x60000` and adds `[CrispBoot Launcher]` to the ROM browser).

### BBC micro:bit v2 + ELECFREAKS EF08282 Arcade Shield Build
```sh
bash firmware/microbit_v2/build_hex.sh                                # -> dist/microbit_v2/CrispNES_MicrobitV2_EF08282.hex
python3 firmware/microbit_v2/pack_hex.py mygame.nes mygame_mbv2.hex   # Pack any .nes ROM (<= 352 KB) into drag-and-drop .hex
```
- **Controls:** D-Pad + A/B = NES D-Pad + A/B, `MENU` = START, micro:bit `A` = SELECT, micro:bit `B` = Reset, `MENU` + micro:bit `A` = flip screen 180°.

---

## License

MIT License — see [LICENSE](LICENSE).

## Browser player

Serve the repository over HTTP and open `web/player.html`. The player boots
the original MIT-licensed cartridge in `tests/demo_rom` and also accepts local
iNES / NES 2.0 cartridges. Keep the `web`, `dist/web`, and `tests/demo_rom`
paths when embedding the player in another app. Run
`node --test web/session.test.mjs` to check the packaged runtime.

Open **Debugger** in the standalone player for CPU registers, a read-only
memory window, instruction stepping and one execution breakpoint.
To verify the real controls on macOS, serve the repository on loopback and
run `swift web/check-webkit.swift http://127.0.0.1:8000/web/player.html`.
The probe uses a non-activating WebKit view.

For a same-origin embed, open the player with the `embedded` query flag.
Set `data-crispnes-view` on its document element to `controller` or
`debugger` to change the view while retaining emulator state. Dispatch
`crispnes-stop` on the embedded document before removing the iframe
to dispose of playback and invalidate any pending cartridge load.

The browser player also offers a JavaScript engine, JSNES 3.1.0, using the
same original cartridge and local file controls. Its pinned Apache-2.0
distribution and license are in `web/vendor/jsnes/`. The CPU debugger and
binary save states are available in the CrispNES Wasm mode.
