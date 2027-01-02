#!/usr/bin/env python3
"""
Pack any .nes ROM (up to 352 KB) into a drag-and-drop BBC micro:bit v2 + EF08282 .hex file!

Usage:
  ./firmware/microbit_v2/pack_hex.py path/to/game.nes out_game.hex

SPDX-License-Identifier: MIT
"""
import os, struct, sys, zlib

SLOT_ADDR = 0x00028000
MAX_SLOT  = 0x00080000 - SLOT_ADDR
MAGIC_NES = 0x53454E4D  # "MNES"

def ihex_line(rec_type, addr16, data):
    raw = bytes([len(data), (addr16 >> 8) & 0xFF, addr16 & 0xFF, rec_type]) + data
    chk = (-sum(raw)) & 0xFF
    return ":" + raw.hex().upper() + f"{chk:02X}\n"

def bin_to_ihex(segments):
    lines = []
    cur_hi = -1
    for base_addr, payload in segments:
        for off in range(0, len(payload), 16):
            addr = base_addr + off
            hi = (addr >> 16) & 0xFFFF
            if hi != cur_hi:
                lines.append(ihex_line(0x04, 0, struct.pack(">H", hi)))
                cur_hi = hi
            lines.append(ihex_line(0x00, addr & 0xFFFF, payload[off:off+16]))
    lines.append(":00000001FF\n")
    return "".join(lines)

def main():
    if len(sys.argv) < 3:
        sys.exit(f"Usage: {sys.argv[0]} <game.nes> <output.hex>")
    rom_path, out_hex = sys.argv[1], sys.argv[2]
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    fw_bin = os.path.join(root, "dist", "microbit_v2", "CrispNES_MicrobitV2_EF08282.bin")
    if not os.path.exists(fw_bin):
        sys.exit(f"Missing {fw_bin} — run ./firmware/microbit_v2/build_hex.sh first.")

    fw = open(fw_bin, "rb").read()
    rom = open(rom_path, "rb").read()
    if len(rom) < 16 or rom[:4] != b"NES\x1a":
        sys.exit("Not a valid iNES .nes file.")
    if len(rom) + 16 > MAX_SLOT:
        sys.exit(f"ROM too large ({len(rom)} B > {MAX_SLOT - 16} B max for micro:bit v2 512 KB flash).")

    hdr = struct.pack("<IIII", MAGIC_NES, len(rom), 0, zlib.crc32(rom) & 0xFFFFFFFF)
    hex_str = bin_to_ihex([(0x00000000, fw), (SLOT_ADDR, hdr + rom)])
    open(out_hex, "w").write(hex_str)
    print(f"Wrote {out_hex} (firmware={len(fw)} B + ROM={len(rom)} B -> drag onto MICROBIT drive!)")

if __name__ == "__main__":
    main()
