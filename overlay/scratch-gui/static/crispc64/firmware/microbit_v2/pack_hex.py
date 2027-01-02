#!/usr/bin/env python3
"""
Pack any C64 .PRG or .CRT (up to 352 KB) into a drag-and-drop BBC micro:bit v2 + EF08282 .hex!

Usage:
  ./firmware/microbit_v2/pack_hex.py path/to/game.prg out_game.hex
  ./firmware/microbit_v2/pack_hex.py path/to/cart.crt out_cart.hex

SPDX-License-Identifier: MIT
"""
import os, struct, sys, zlib

SLOT_ADDR = 0x00028000
MAX_SLOT  = 0x00080000 - SLOT_ADDR
MAGIC_PRG = 0x4752504D  # "MPRG"
MAGIC_CRT = 0x5452434D  # "MCRT"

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
        sys.exit(f"Usage: {sys.argv[0]} <game.prg|cart.crt> <output.hex>")
    media_path, out_hex = sys.argv[1], sys.argv[2]
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    fw_bin = os.path.join(root, "dist", "microbit_v2", "CrispC64_MicrobitV2_EF08282.bin")
    if not os.path.exists(fw_bin):
        sys.exit(f"Missing {fw_bin} — run ./firmware/microbit_v2/build_hex.sh first.")

    fw = open(fw_bin, "rb").read()
    media = open(media_path, "rb").read()
    low = media_path.lower()
    if low.endswith(".crt") or media[:16] == b"C64 CARTRIDGE   ":
        magic = MAGIC_CRT
    else:
        magic = MAGIC_PRG
    if len(media) < 3 or len(media) + 16 > MAX_SLOT:
        sys.exit(f"Media size invalid ({len(media)} B; max {MAX_SLOT - 16} B).")

    hdr = struct.pack("<IIII", magic, len(media), 0, zlib.crc32(media) & 0xFFFFFFFF)
    hex_str = bin_to_ihex([(0x00000000, fw), (SLOT_ADDR, hdr + media)])
    open(out_hex, "w").write(hex_str)
    print(f"Wrote {out_hex} (firmware={len(fw)} B + media={len(media)} B -> drag onto MICROBIT drive!)")

if __name__ == "__main__":
    main()
