# Third-Party Notices & ROM Provenance

CrispC64 is 100% cleanroom and ships only permissively licensed system ROMs (no proprietary Commodore ROMs, no GPL/LGPL assets).

## 1. BASIC & KERNAL ROMs (`roms/basic.bin`, `roms/kernal.bin`)

- **Upstream:** `CrispStrobe/Pascuals-BASIC` (`bin/basic_c64.bin`, `bin/kernal_c64.bin`)
- **License:** MIT License (full text in `roms/LICENSE-Pascuals-BASIC` and `roms/NOTICE-Pascuals-BASIC`)
- **Size:** 8,192 bytes each

## 2. Character Generator ROM (`roms/chargen.bin`)

- **Upstream:** `CrispStrobe/CrispEmu` (`firmware/c64/chargen.bin`), derived from the **Spleen 5×8** bitmap font by Frederic Cambus
- **License:** BSD-2-Clause License (full text in `roms/LICENSE-Spleen`)
- **Size:** 4,096 bytes
- **Note:** Specifically chosen in place of LGPL-licensed font alternatives to preserve strict permissive licensing across all binaries.

## 3. PyBadge M4 Firmware Dependencies (Build-Time Only)

When compiling `firmware/pybadge/CrispC64_PyBadge.ino` with `arduino-cli`, standard permissively licensed Adafruit SAMD / Arcada / TinyUSB / SdFat board libraries are linked at build time.
