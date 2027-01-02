// SPDX-License-Identifier: MIT
import {maxRomBytes} from './session.mjs';

/** Optional JavaScript engine. The cartridge and controls come from our player. */
export async function openJsnes(rom) {
    if (rom.length < 16 || rom.length > maxRomBytes ||
        rom[0] !== 0x4e || rom[1] !== 0x45 || rom[2] !== 0x53 || rom[3] !== 0x1a) {
        throw new Error('Choose an iNES or NES 2.0 cartridge image under 16 MiB.');
    }
    const imported = await import('./vendor/jsnes/jsnes.min.js');
    const {NES, Controller} = imported.default ?? globalThis.jsnes;
    const buttons = ['A', 'B', 'SELECT', 'START', 'UP', 'DOWN', 'LEFT', 'RIGHT']
        .map(name => Controller['BUTTON_' + name]);
    const width = 256, height = 240;
    const pixels = new Uint8Array(width * height * 4);
    const audio = new Int16Array(2048);
    let count = 0;
    let previous = 0;
    const machine = new NES({
        sampleRate: 44100,
        onFrame(frame) {
            for (let i = 0; i < frame.length; i++) {
                const pixel = frame[i], offset = i * 4;
                pixels[offset] = pixel & 0xff;
                pixels[offset + 1] = (pixel >>> 8) & 0xff;
                pixels[offset + 2] = (pixel >>> 16) & 0xff;
                pixels[offset + 3] = 0xff;
            }
        },
        onAudioSample(left, right) {
            if (count < audio.length) audio[count++] = Math.max(-32768, Math.min(32767, (left + right) * 16384));
        }
    });
    machine.loadROM(rom);
    return {
        width,
        height,
        step(mask = 0) {
            count = 0;
            buttons.forEach((button, i) => {
                const bit = 1 << i;
                if ((mask ^ previous) & bit) {
                    if (mask & bit) machine.buttonDown(1, button);
                    else machine.buttonUp(1, button);
                }
            });
            previous = mask;
            machine.frame();
        },
        pixels: () => pixels,
        audio: () => audio.subarray(0, count),
        reset() { machine.reset(); previous = 0; },
        close() {}
    };
}
