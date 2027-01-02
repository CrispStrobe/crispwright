#!/usr/bin/env python3
"""
Pack 1 to 32 .nes ROMs (up to 400 KB total) into a single drag-and-drop
BBC micro:bit v2 + ELECFREAKS EF08282 .hex file with on-screen Game Picker!

Usage:
  Single game:
    ./firmware/microbit_v2/pack_hex.py game.nes out.hex
  Multi-game pack:
    ./firmware/microbit_v2/pack_hex.py smb.nes dk.nes pacman.nes -o multigame.hex
    ./firmware/microbit_v2/pack_hex.py smb.nes dk.nes pacman.nes multigame.hex
  Pack a folder of .nes files:
    ./firmware/microbit_v2/pack_hex.py ./roms_folder/ -o multigame.hex
  Auto-flash to attached micro:bit v2 (USB MICROBIT drive or pyocd):
    ./firmware/microbit_v2/pack_hex.py smb.nes dk.nes -o /tmp/pack.hex --flash

Flash Map (nRF52833 512 KB):
  0x00000 - 0x13FFF ( 80 KB): CrispNES firmware + built-in MIT demo + Game Picker
  0x14000 - 0x77FFF (400 KB): Packed .nes ROM(s) ("MPAK" multi-game table or "MNES")
  0x78000 - 0x7FFFF ( 32 KB): Persistent internal-flash Save State (survives power-off)

SPDX-License-Identifier: MIT
"""
import argparse
import os
import re
import shutil
import struct
import subprocess
import sys
import zlib

SLOT_ADDR  = 0x00014000
SAVE_ADDR  = 0x00078000  # Top 32 KB reserved for persistent save state
MAX_SLOT   = SAVE_ADDR - SLOT_ADDR  # 409,600 bytes (400 KB)
MAGIC_PACK = 0x4B41504D  # "MPAK"
MAX_GAMES  = 32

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

def clean_display_name(path):
    base = os.path.splitext(os.path.basename(path))[0]
    # Strip common GoodNES/No-Intro region & revision tags like "(Japan, USA)" or "[!]"
    base = re.sub(r"\s*[\(\[][^\)\]]*[\)\]]", "", base).strip()
    base = re.sub(r"\s+", " ", base).upper()
    cleaned = "".join(c if 0x20 <= ord(c) <= 0x5F else " " for c in base).strip()
    if not cleaned:
        cleaned = "NES GAME"
    return cleaned[:18]

def expand_inputs(paths):
    roms = []
    for p in paths:
        if os.path.isdir(p):
            for fn in sorted(os.listdir(p)):
                if fn.lower().endswith(".nes") and not fn.startswith("._"):
                    roms.append(os.path.join(p, fn))
        else:
            roms.append(p)
    return roms

def flash_hex(out_hex):
    # 1. Check mounted MICROBIT USB drive (macOS / Linux)
    for mount in ("/Volumes/MICROBIT", f"/media/{os.environ.get('USER', '')}/MICROBIT", "/mnt/MICROBIT"):
        if os.path.isdir(mount):
            dst = os.path.join(mount, os.path.basename(out_hex))
            print(f"Copying {out_hex} -> {dst} ...")
            shutil.copyfile(out_hex, dst)
            print("Flashed via MICROBIT USB drive!")
            return
    # 2. Fall back to pyocd over CMSIS-DAP SWD
    pyocd = shutil.which("pyocd")
    if pyocd:
        cmd = [pyocd, "flash", "-t", "nrf52833", out_hex]
    elif shutil.which("uvx"):
        cmd = ["uvx", "--from", "pyocd", "pyocd", "flash", "-t", "nrf52833", out_hex]
    else:
        sys.exit("Could not find mounted MICROBIT drive or pyocd/uvx. Drag the .hex onto MICROBIT manually.")
    print("Flashing via pyocd:", " ".join(cmd))
    subprocess.run(cmd, check=True)

def main():
    parser = argparse.ArgumentParser(
        description="Pack 1..32 .nes ROMs (up to 400 KB) into a BBC micro:bit v2 + EF08282 .hex file."
    )
    parser.add_argument("inputs", nargs="+", help=".nes file(s) or folder(s), optionally followed by output .hex")
    parser.add_argument("-o", "--output", help="Output .hex file path")
    parser.add_argument("--flash", action="store_true", help="Copy to mounted MICROBIT drive or flash via pyocd")
    args = parser.parse_args()

    out_hex = args.output
    raw_inputs = list(args.inputs)
    if out_hex is None:
        if len(raw_inputs) >= 2 and raw_inputs[-1].lower().endswith(".hex"):
            out_hex = raw_inputs.pop()
        else:
            sys.exit("Please specify an output .hex file (either as last argument or via -o out.hex).")

    rom_paths = expand_inputs(raw_inputs)
    if not rom_paths:
        sys.exit("No .nes ROM files found.")
    if len(rom_paths) > MAX_GAMES:
        sys.exit(f"Too many ROMs ({len(rom_paths)} > {MAX_GAMES} max).")

    root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    fw_bin = os.path.join(root, "dist", "microbit_v2", "CrispNES_MicrobitV2_EF08282.bin")
    if not os.path.exists(fw_bin):
        sys.exit(f"Missing {fw_bin} — run ./firmware/microbit_v2/build_hex.sh first.")

    fw = open(fw_bin, "rb").read()
    if len(fw) > SLOT_ADDR:
        sys.exit(f"Firmware binary ({len(fw)} B) exceeds firmware slot ({SLOT_ADDR} B)!")

    # Load and validate every ROM
    roms = []
    for rp in rom_paths:
        data = open(rp, "rb").read()
        if len(data) < 16 or data[:4] != b"NES\x1a":
            sys.exit(f"Not a valid iNES .nes file: {rp}")
        roms.append((clean_display_name(rp), data, zlib.crc32(data) & 0xFFFFFFFF))

    # Build MPAK table: 16-byte header + N * 32-byte entries + 4-byte-aligned ROM payloads
    header_size = 16
    table_size = len(roms) * 32
    cur_off = (header_size + table_size + 15) & ~15
    entry_bytes = bytearray()
    payload = bytearray(b"\xFF" * cur_off)

    for name, data, crc in roms:
        aligned_off = (len(payload) + 3) & ~3
        if aligned_off > len(payload):
            payload.extend(b"\xFF" * (aligned_off - len(payload)))
        rom_off = len(payload)
        payload.extend(data)
        name_b = name.encode("ascii")[:19].ljust(20, b"\x00")
        entry_bytes.extend(struct.pack("<III20s", rom_off, len(data), crc, name_b))

    if len(payload) > MAX_SLOT:
        over = len(payload) - MAX_SLOT
        sys.exit(
            f"ROM pack too large: {len(payload):,} B ({len(payload)/1024:.1f} KB) "
            f"> {MAX_SLOT:,} B (400.0 KB) max (+{over:,} B over limit)."
        )

    payload[header_size:header_size + table_size] = entry_bytes
    pack_crc = zlib.crc32(payload[header_size:]) & 0xFFFFFFFF
    hdr = struct.pack("<IIII", MAGIC_PACK, len(roms), len(payload), pack_crc)
    payload[0:header_size] = hdr

    hex_str = bin_to_ihex([(0x00000000, fw), (SLOT_ADDR, bytes(payload))])
    with open(out_hex, "w") as f:
        f.write(hex_str)

    free_kb = (MAX_SLOT - len(payload)) / 1024.0
    print(f"Packed {len(roms)} game(s) into {out_hex} (fw={len(fw)/1024:.1f} KB, pack={len(payload)/1024:.1f}/400.0 KB, free={free_kb:.1f} KB):")
    for idx, (name, data, crc) in enumerate(roms, 1):
        print(f"  {idx:2d}. {name:<18s}  {len(data)/1024:5.1f} KB  (CRC32 {crc:08X})")
    if len(roms) >= 2:
        print("-> Boots into the on-screen Game Picker! Press MENU + micro:bit B anytime in-game to switch games.")
    print("-> Drag onto the MICROBIT USB drive (or pass --flash) to play!")

    if args.flash:
        flash_hex(out_hex)

if __name__ == "__main__":
    main()
