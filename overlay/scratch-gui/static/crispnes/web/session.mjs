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
        reset() { wasm._cnes_web_reset(handle); },
        close() { wasm._cnes_web_destroy(handle); }
    };
}
