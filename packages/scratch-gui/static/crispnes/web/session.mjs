// SPDX-License-Identifier: MIT
import createCrispNES from '../dist/web/crispnes.mjs';

export const maxRomBytes = 16 * 1024 * 1024;

export async function openCartridge(rom) {
    if (rom.length < 16 || rom.length > maxRomBytes ||
        rom[0] !== 0x4e || rom[1] !== 0x45 || rom[2] !== 0x53 || rom[3] !== 0x1a) {
        throw new Error('Choose an iNES or NES 2.0 cartridge image under 16 MiB.');
    }
    const wasm = await createCrispNES();
    const handle = wasm._cnes_web_create(44100);
    if (!handle) throw new Error('Could not start CrispNES.');
    try {
        const ptr = wasm._malloc(rom.length);
        if (!ptr) throw new Error('Could not allocate cartridge memory.');
        try {
            wasm.HEAPU8.set(rom, ptr);
            if (wasm._cnes_web_load_rom(handle, ptr, rom.length) !== 0) {
                throw new Error('CrispNES could not load this cartridge. Check its mapper and file integrity.');
            }
        } finally {
            wasm._free(ptr);
        }
    } catch (error) {
        wasm._cnes_web_destroy(handle);
        throw error;
    }
    const width = wasm._cnes_web_fb_width();
    const height = wasm._cnes_web_fb_height();
    const address = value => {
        if (!Number.isInteger(value) || value < 0 || value > 0xffff) {
            throw new RangeError('CPU address must be between $0000 and $FFFF.');
        }
        return value;
    };
    return {
        width,
        height,
        step(buttons = 0) {
            wasm._cnes_web_audio_clear(handle);
            wasm._cnes_web_set_input(handle, 0, buttons);
            wasm._cnes_web_step_frame(handle);
        },
        pixels() {
            const ptr = wasm._cnes_web_fb_rgba_ptr(handle);
            return wasm.HEAPU8.subarray(ptr, ptr + width * height * 4);
        },
        audio() {
            const ptr = wasm._cnes_web_audio_ptr(handle) >>> 1;
            return wasm.HEAP16.subarray(ptr, ptr + wasm._cnes_web_audio_count(handle));
        },
        registers() {
            return Object.fromEntries(['PC', 'A', 'X', 'Y', 'SP', 'P'].map((name, id) =>
                [name, wasm._cnes_web_cpu_reg(handle, id)]));
        },
        peek(cpuAddress) { return wasm._cnes_web_mem_read(handle, address(cpuAddress)); },
        stepInstruction() { return wasm._cnes_web_step_instruction(handle); },
        setBreakpoint(cpuAddress) {
            if (cpuAddress == null) wasm._cnes_web_clear_breakpoint(handle);
            else wasm._cnes_web_set_breakpoint(handle, address(cpuAddress));
        },
        breakpointHit() { return Boolean(wasm._cnes_web_stopped(handle)); },
        saveState() {
            const size = wasm._cnes_web_state_size();
            const ptr = wasm._malloc(size);
            if (!ptr) throw new Error('Could not allocate save-state buffer.');
            try {
                const written = wasm._cnes_web_save_state(handle, ptr, size);
                if (written <= 0) throw new Error('Could not save game state.');
                return wasm.HEAPU8.slice(ptr, ptr + written);
            } finally {
                wasm._free(ptr);
            }
        },
        loadState(bytes) {
            if (!(bytes instanceof Uint8Array) || bytes.length === 0) {
                throw new Error('Choose a valid CrispNES save state.');
            }
            const ptr = wasm._malloc(bytes.length);
            if (!ptr) throw new Error('Could not allocate save-state buffer.');
            try {
                wasm.HEAPU8.set(bytes, ptr);
                if (wasm._cnes_web_load_state(handle, ptr, bytes.length) !== 0) {
                    throw new Error('Could not load save state (corrupted or incompatible).');
                }
            } finally {
                wasm._free(ptr);
            }
        },
        reset() { wasm._cnes_web_reset(handle); },
        close() { wasm._cnes_web_destroy(handle); }
    };
}
