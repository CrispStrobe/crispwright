# CrispNES

A cleanroom, MIT-licensed C99 Nintendo Entertainment System (NES) emulator core built for three targets:

1. **Adafruit PyBadge M4 Express (SAMD51J19A)** — native 60 FPS hardware firmware with 12-bit DAC audio, zero-stall 160×128 SPI DMA display, 4 live scaling modes, 3 save-state slots, `CrispBoot` multi-backend launcher integration, and hybrid internal-flash + QSPI SRAM LRU bank paging (supporting 384 KB–2 MB+ ROMs).
2. **BBC micro:bit v2 (nRF52833) + ELECFREAKS EF08282 Arcade Shield** — bare-metal 64 MHz Cortex-M4F firmware with 16 MHz `SPIM3` EasyDMA strip streaming, zero-IRQ 15.6 kHz `PWM0` EasyDMA speaker audio, **400 KB multi-game ROM pack support** with an on-screen Game Picker, and **persistent internal-flash Save & Load State** that survives power-off.
3. **CrispWright / WebAssembly & Host C99** — dependency-free C99 core (~23.7 KB RAM) and Emscripten ES-module Wasm bundle (`dist/web/crispnes.{mjs,wasm}`) with a standalone browser player, CPU debugger, and portable binary save states.

No proprietary ROMs or BIOS images are needed or included (the real NES has no system BIOS). A tiny cleanroom MIT `ca65` demo/test ROM (`tests/demo_rom/`) is included for testing and built-in hardware bring-up.

---

## Architecture

```
CrispNES/
├── core/                  # Pure C99 NES core (zero external dependencies, ~23.7 KB RAM)
│   ├── crispnes.h         # Public C99 API (callbacks, paged ROM provider, debugger, save states)
│   ├── crispnes_cpu.c     # Ricoh 2A03 CPU (all 151 official + standard unofficial opcodes)
│   ├── crispnes_ppu.c     # Ricoh 2C02 scanline PPU (Loopy v/t/x/w scroll, 8x8/8x16 sprites, Sprite 0 hit)
│   ├── crispnes_apu.c     # Ricoh 2A03 APU (2x Pulse + sweep, Triangle, Noise LFSR, DMC, non-linear mixer)
│   ├── crispnes_mapper.c  # iNES 1.0 / NES 2.0 loader + 10 mappers + pluggable bank-paging hooks
│   ├── crispnes_palette.c # NTSC 2C02 & Vibrant handheld RGB888 palettes
│   └── crispnes_state.c   # Portable checksummed binary save states (23,224 bytes)
├── firmware/
│   ├── pybadge/           # Adafruit PyBadge M4 native firmware (SAMD51 @ 120 MHz)
│   └── microbit_v2/       # BBC micro:bit v2 + ELECFREAKS EF08282 bare-metal firmware + pack_hex.py
├── web/                   # CrispWright Wasm bridge, standalone browser player, debugger & Node tests
├── dist/
│   ├── pybadge/           # Prebuilt CrispNES_PyBadge.uf2
│   ├── microbit_v2/       # Prebuilt CrispNES_MicrobitV2_EF08282.{hex,bin}
│   └── web/               # Prebuilt crispnes.{mjs,wasm} + manifest.json
└── tests/                 # Host C99 unit/conformance tests + cleanroom MIT ca65 demo ROM
```

### Supported Mappers

| ID | Name | Notable Titles |
|---:|---|---|
| 0 | NROM | Super Mario Bros., Donkey Kong, Excitebike, Balloon Fight, Pac-Man |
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

## BBC micro:bit v2 + ELECFREAKS EF08282 Arcade Shield

Bare-metal nRF52833 (64 MHz Cortex-M4F, 512 KB flash, 128 KB RAM) firmware for the **ELECFREAKS MakeCode micro:bit Arcade (`EF08282`)** color TFT shield (`160×128` ST7735 / ILI9163C auto-detected via 74HC165).

### Flash Layout & Multi-Game Capacity

Unlike the PyBadge M4 (which has a 2 MB external QSPI flash chip), the micro:bit v2 stores everything in its **512 KB internal nRF52833 flash**, and its USB `MICROBIT` drive accepts `.hex` images via DAPLink:

| Address Range | Size | Purpose |
|---|---:|---|
| `0x00000–0x13FFF` | **80 KB** | CrispNES firmware, built-in MIT Demo ROM, 5×7 font & On-Screen Game Picker |
| `0x14000–0x77FFF` | **400 KB** | Single ROM or **Multi-Game ROM Pack** (`"MPAK"`, up to **32 games**, zero-copy XIP) |
| `0x78000–0x7FFFF` | **32 KB** | **Persistent Save State** (NVMC flash, bound to ROM CRC32, survives power-off) |

**How many NES games fit in the 400 KB ROM pack?**

| Typical ROM Size | Examples | Games That Fit |
|---|---|---|
| **24 KB** (NROM-128) | Donkey Kong, Pac-Man, Galaga, Balloon Fight, Excitebike, Ice Climber | **Up to 16 games** |
| **40 KB** (NROM-256) | Super Mario Bros., Battle City, Lode Runner, Tennis | **9–10 games** |
| **64 KB** (CNROM/MMC1) | Tetris (Nintendo), Arkanoid, Gradius, Solomon's Key | **6 games** |
| **128 KB** (UxROM/MMC1) | The Legend of Zelda, Metroid, Contra, Castlevania, Mega Man | **3 games** (or 2 + three 40 KB games) |
| **256 KB** (MMC1/MMC3) | Mega Man 2, Super Mario Bros. 2, Final Fantasy | **1 game + three 40 KB games** |
| **384 KB** (MMC3) | Super Mario Bros. 3 | **1 game** |

### How to Load Games onto the micro:bit v2

**Option A — Offline Browser `.hex` Builder (no Python or compiler needed):**
- Open `web/hex-builder.html` (also linked from the Browser Player info menu, **CrispEmu**, and **CrispWright**).
- Drop or select **1 to 32 `.nes` files** (live 400 KB usage meter, editable titles, reorder/remove), click **Download `.hex`**, and drag the file onto the **`MICROBIT`** USB drive.

**Option B — CLI Packer (`pack_hex.py`, byte-for-byte identical):**
1. **Pack one or more `.nes` ROMs into a `.hex` file** using `pack_hex.py` (uses the prebuilt `dist/microbit_v2/CrispNES_MicrobitV2_EF08282.bin`, no compiler needed):
   ```sh
   # Single game (boots straight into the game)
   python3 firmware/microbit_v2/pack_hex.py mygame.nes mygame_mbv2.hex

   # Multi-game pack (boots into the on-screen Game Picker!)
   python3 firmware/microbit_v2/pack_hex.py smb.nes dk.nes pacman.nes tetris.nes -o pack_mbv2.hex

   # Or pack an entire folder of .nes files
   python3 firmware/microbit_v2/pack_hex.py ./my_nes_roms/ -o pack_mbv2.hex
   ```
2. **Flash to your micro:bit v2** using either method:
   - **Drag & Drop (no tools needed):** Plug the micro:bit v2 into USB so the **`MICROBIT`** drive mounts, then drag `pack_mbv2.hex` onto `MICROBIT`. Wait a few seconds for the yellow LED to stop blinking and the micro:bit will reboot into CrispNES.
   - **Direct CLI Flash:** Add `--flash` to `pack_hex.py` to auto-copy to `/Volumes/MICROBIT` (macOS/Linux) or flash over CMSIS-DAP SWD via `pyocd`:
     ```sh
     python3 firmware/microbit_v2/pack_hex.py smb.nes dk.nes -o /tmp/pack.hex --flash
     ```
   - *(To try CrispNES without any ROMs, just drag `dist/microbit_v2/CrispNES_MicrobitV2_EF08282.hex` directly onto `MICROBIT` — it boots the built-in cleanroom MIT Demo ROM.)*

### Controls (micro:bit v2 + EF08282)

| Input | Action |
|---|---|
| **D-Pad / A / B** | NES D-Pad / A / B (In Game Picker: Up/Down scroll, `A` play, `B` built-in demo) |
| **Tap `MENU`** | NES `START` (fires cleanly on release so `MENU` combos never pause the game) |
| **Hold `MENU` + `B`** | **Save Game State** to internal flash (flashes **green** top bar; persists across power-off) |
| **Hold `MENU` + `A`** | **Load Game State** from internal flash (flashes **cyan** bar; **red** if empty or from another ROM) |
| **Hold `MENU` + micro:bit `B`** | **Open Multi-Game Picker** (when 2+ games are packed) |
| **Hold `MENU` + micro:bit `A`** | Flip screen 180° |
| **micro:bit `A`** | NES `SELECT` |
| **micro:bit `B`** | NES Reset |

### micro:bit v2 Performance Architecture
- **Zero-IRQ Audio:** `PWM0` EasyDMA continuously loops two 256-sample ping-pong buffers at exact **15,625 Hz** (`COUNTERTOP=512`, `REFRESH=1`, `SHORTS=LOOPSDONE_SEQSTART0`), eliminating all audio timer interrupts.
- **16 MHz `SPIM3` DMA Display:** 16-row ping-pong strips scale `256×240 → 160×120` asynchronously while the CPU emulates the next scanlines.
- **64 MHz CPU/PPU Optimizations:** Batched 6502 execution loop with inline RAM/PRG fast path (leaving cold I/O out-of-line so the loop stays hot in the NVMC I-Cache), exact idle-spin skipping, odd-scanline PPU skip (preserving Sprite-0 Hit), batched skipped scanlines/VBlank, and adaptive 30/20 FPS display frameskip for smooth 60 Hz gameplay and audio.

---

## Adafruit PyBadge M4 Express

> **Bootloader recommendation:** Update your PyBadge UF2 bootloader to **v4.0.0** (`adafruit/uf2-samdx1`) first. Older `v3.7.0` SAMD51 bootloaders had a power-glitch bug that could erase the first 8 KB application block at `0x04000` on brownout.

### Flashing
1. Double-click **RESET** on the back of the PyBadge so `PYBADGEBOOT` mounts (green NeoPixels).
2. Copy `dist/pybadge/CrispNES_PyBadge.uf2` onto `PYBADGEBOOT`.

Compatible with **[CrispStrobe/CrispBoot](https://github.com/CrispStrobe/CrispBoot)** — automatically detects a resident `CrispBoot` multi-backend launcher at `0x60000`, caps its internal-flash ROM cache at `0x5E000`, and adds **`[CrispBoot Launcher]`** to the ROM browser.

### Adding ROMs (Safe Opt-In USB Drive Mode)
To avoid concurrent host/MCU FAT corruption on QSPI flash, USB mass storage is **off during gameplay**. To copy `.nes` files:
- Hold **SELECT** while powering on or pressing **RESET** (or choose **`[USB Drive Mode]`** in the ROM list).
- Copy `.nes` files into `/nes/` on the mounted drive (macOS `._*` AppleDouble files are automatically ignored).
- Safely eject the drive and press **RESET**.

### PyBadge Controls & Features
- **D-Pad / A / B / Start / Select:** NES Controller 1
- **Hold START + SELECT (~0.5 s):** Open Pause Menu
  - **Scale:** `Full Smooth` (160×120), `Full Sharp` (160×120 nearest), `Fit 4:3` (128×120), `1:1 Crop` (160×128)
  - **Palette:** `NTSC` / `Vibrant`
  - **Volume (`0..10`)** & **Backlight Brightness (`1..8`)**
  - **3 Save-State Slots** (`.s1` / `.s2` / `.s3`, interchangeable with the browser player!) + automatic **`.srm` battery-backed SRAM** save/load
  - **Turbo A/B** & **FPS / Battery Voltage HUD**
  - **Low-battery protection:** Automatically skips internal flash writes below `3.45 V` and runs via QSPI bank paging instead; NeoPixel #0 gently pulses dim red below `3.50 V`.

---

## Browser Player & CrispWright WebAssembly

Serve the repository over HTTP (e.g. `python3 -m http.server 8000`) and open `web/player.html`. The player boots the original MIT-licensed cartridge in `tests/demo_rom` and also accepts local iNES / NES 2.0 cartridges, with quick `localStorage` save/load (`F5`/`F8`) and portable `.s1` save-state file import/export. Keep the `web`, `dist/web`, and `tests/demo_rom` paths when embedding the player in another app. Run `node --test web/session.test.mjs` to check the packaged runtime.

Open **Debugger** in the standalone player for CPU registers, a read-only memory window, instruction stepping and one execution breakpoint. To verify the real controls on macOS, serve the repository on loopback and run `swift web/check-webkit.swift http://127.0.0.1:8000/web/player.html`. The probe uses a non-activating WebKit view.

For a same-origin embed, open the player with the `embedded` query flag. Set `data-crispnes-view` on its document element to `controller` or `debugger` to change the view while retaining emulator state. Dispatch `crispnes-stop` on the embedded document before removing the iframe to dispose of playback and invalidate any pending cartridge load.

The browser player also offers a JavaScript engine, JSNES 3.1.0, using the same original cartridge and local file controls. Its pinned Apache-2.0 distribution and license are in `web/vendor/jsnes/`. The CPU debugger and binary save states are available in the CrispNES Wasm mode.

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
node --test web/session.test.mjs
```

### PyBadge M4 Firmware Build
```sh
bash firmware/pybadge/build_uf2.sh          # Compile -> dist/pybadge/CrispNES_PyBadge.uf2
bash firmware/pybadge/build_uf2.sh --flash  # Compile and copy directly to /Volumes/PYBADGEBOOT
```

### BBC micro:bit v2 Firmware Build
```sh
bash firmware/microbit_v2/build_hex.sh      # Compile -> dist/microbit_v2/CrispNES_MicrobitV2_EF08282.{hex,bin}
```

---

## License

MIT License — see [LICENSE](LICENSE).
