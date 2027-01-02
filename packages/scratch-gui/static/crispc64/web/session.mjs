// SPDX-License-Identifier: MIT
import createCrispC64 from '../dist/web/crispc64.mjs';

export async function openC64({basic, kernal, chargen, sampleRate = 44100}) {
    if (!basic || basic.length !== 8192 || !kernal || kernal.length !== 8192 || !chargen || chargen.length !== 4096) {
        throw new Error('CrispC64 requires 8 KiB BASIC, 8 KiB KERNAL, and 4 KiB CHARGEN ROMs.');
    }
    const wasm = await createCrispC64();
    const handle = wasm._c64_web_create(sampleRate);
    if (!handle) throw new Error('Could not start CrispC64.');
    try {
        const pB = wasm._malloc(8192), pK = wasm._malloc(8192), pC = wasm._malloc(4096);
        if (!pB || !pK || !pC) {
            if (pB) wasm._free(pB);
            if (pK) wasm._free(pK);
            if (pC) wasm._free(pC);
            throw new Error('Could not allocate ROM memory.');
        }
        try {
            wasm.HEAPU8.set(basic, pB);
            wasm.HEAPU8.set(kernal, pK);
            wasm.HEAPU8.set(chargen, pC);
            if (wasm._c64_web_set_roms(handle, pB, pK, pC) !== 0) {
                throw new Error('Could not attach C64 system ROMs.');
            }
        } finally {
            wasm._free(pB);
            wasm._free(pK);
            wasm._free(pC);
        }
    } catch (error) {
        wasm._c64_web_destroy(handle);
        throw error;
    }
    const width = wasm._c64_web_fb_width();
    const height = wasm._c64_web_fb_height();
    return {
        width,
        height,
        boot(frames = 135) {
            for (let i = 0; i < frames; i++) wasm._c64_web_step_frame(handle);
            wasm._c64_web_audio_clear(handle);
        },
        loadPrg(prg, autoRun = true) {
            if (!(prg instanceof Uint8Array) || prg.length < 3 || prg.length > 65538) {
                throw new Error('Choose a valid C64 .PRG file.');
            }
            const ptr = wasm._malloc(prg.length);
            if (!ptr) throw new Error('Could not allocate PRG buffer.');
            try {
                wasm.HEAPU8.set(prg, ptr);
                if (wasm._c64_web_load_prg(handle, ptr, prg.length, autoRun ? 1 : 0) !== 0) {
                    throw new Error('CrispC64 could not load this .PRG file.');
                }
            } finally {
                wasm._free(ptr);
            }
        },
        loadCrt(crt) {
            if (!(crt instanceof Uint8Array) || crt.length < 64) {
                throw new Error('Choose a valid C64 .CRT cartridge.');
            }
            const ptr = wasm._malloc(crt.length);
            if (!ptr) throw new Error('Could not allocate CRT buffer.');
            try {
                wasm.HEAPU8.set(crt, ptr);
                if (wasm._c64_web_load_crt(handle, ptr, crt.length) !== 0) {
                    throw new Error('Unsupported or invalid .CRT cartridge (supports Types 0, 5, 15, 19).');
                }
            } finally {
                wasm._free(ptr);
            }
        },
        setJoystick(port, mask) { wasm._c64_web_set_joystick(handle, port, mask); },
        keyDown(code) { wasm._c64_web_key_down(handle, code); },
        keyUp(code) { wasm._c64_web_key_up(handle, code); },
        clearKeys() { wasm._c64_web_keys_clear(handle); },
        restore() { wasm._c64_web_restore(handle); },
        step(joy2 = 0) {
            wasm._c64_web_audio_clear(handle);
            wasm._c64_web_set_joystick(handle, 2, joy2);
            wasm._c64_web_step_frame(handle);
        },
        pixels() {
            const ptr = wasm._c64_web_fb_rgba_ptr(handle);
            return wasm.HEAPU8.subarray(ptr, ptr + width * height * 4);
        },
        audio() {
            const ptr = wasm._c64_web_audio_ptr(handle) >>> 1;
            return wasm.HEAP16.subarray(ptr, ptr + wasm._c64_web_audio_count(handle));
        },
        saveState() {
            const size = wasm._c64_web_state_size();
            const ptr = wasm._malloc(size);
            if (!ptr) throw new Error('Could not allocate save-state buffer.');
            try {
                const written = wasm._c64_web_save_state(handle, ptr, size);
                if (written <= 0) throw new Error('Could not save C64 state.');
                return wasm.HEAPU8.slice(ptr, ptr + written);
            } finally {
                wasm._free(ptr);
            }
        },
        loadState(bytes) {
            if (!(bytes instanceof Uint8Array) || bytes.length === 0) {
                throw new Error('Choose a valid CrispC64 save state.');
            }
            const ptr = wasm._malloc(bytes.length);
            if (!ptr) throw new Error('Could not allocate save-state buffer.');
            try {
                wasm.HEAPU8.set(bytes, ptr);
                if (wasm._c64_web_load_state(handle, ptr, bytes.length) !== 0) {
                    throw new Error('Could not load C64 save state (corrupted or incompatible).');
                }
            } finally {
                wasm._free(ptr);
            }
        },
        reset() { wasm._c64_web_reset(handle); },
        close() { wasm._c64_web_destroy(handle); }
    };
}
