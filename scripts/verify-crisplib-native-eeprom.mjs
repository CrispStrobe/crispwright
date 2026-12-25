// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {stm32WiredReplayFactory} from './lib/crisplib-stm32-wired-replay.mjs';
import {clockFrames} from './lib/crisplib-i2c-trace.mjs';

const root = new URL('../overlay/scratch-gui/native-examples/', import.meta.url);
const cards = JSON.parse(readFileSync(new URL('index.json', root), 'utf8'));
const profiles = ['stm32f030', 'stm32g030'];
const languages = process.env.CRISPLIB_STM32_LANGUAGES?.split(',') ??
    ['ack-basic', 'crispbasic', 'logo', 'cowgol', 'pascal'];
const outputDir = process.env.CRISPLIB_STM32_EEPROM_BUILD_DIR;
const contents = [91, 166, 0, 1, 2, 3, 4, 5, 6, 195];

for (const profile of profiles) {
    for (const language of languages) {
        const card = cards.find(entry => entry.authored === profile && entry.id.endsWith('-at24c02-block-' + language));
        const fixture = profile === 'stm32f030' ? 'crisplib-stm32-i2c-peripherals' : 'crisplib-stm32g030-i2c-peripherals';
        assert.ok(outputDir || card, profile + ' ' + language);
        const data = JSON.parse(readFileSync(new URL(card?.files.circuit ?? fixture + '/circuit.json', root), 'utf8'));
        const firmware = readFileSync(outputDir ? join(outputDir, profile, language + '.bin') : new URL(card.files.rom, root));
        const trace = [];
        const {board, output} = stm32WiredReplayFactory(profile, firmware)(data, {
            complete: /I2C[- ](?:OK|ERROR)\r?\n/,
            wiredPins: ['PA0', 'PA1'],
            observe: board => (_pin, mode, high) => {
                assert.ok(mode !== 'pushpull' || !high, 'Firmware drove an I²C line high');
                const scl = board.readPin('PA0'), sda = board.readPin('PA1');
                if (trace.at(-1)?.scl !== scl || trace.at(-1)?.sda !== sda)
                    trace.push({scl, sda, time: Number(board.getTime()) / 1000});
            }
        });
        assert.match(output, /I2C[- ]OK/, profile + ' ' + language + ' ' + JSON.stringify(output));
        const frames = clockFrames(trace, true);
        assert.deepEqual(frames.map(frame => frame.values), [
            [0xa0, 7, 91], [0xa0],
            [0xa0, 8, 166, 0, 1, 2, 3, 4, 5, 6], [0xa0],
            [0xa0, 16, 195], [0xa0],
            [0xa0, 7], [0xa1, 91, 166, 0, 1, 2, 3, 4, 5],
            [0xa0, 15], [0xa1, 6, 195], [0xa4]
        ]);
        assert.equal(frames[7].repeated, true);
        assert.equal(frames[9].repeated, true);
        assert.deepEqual(frames.at(-1).ack, [1]);
        assert.equal(board.getDeviceState('protected').mem[8], 255);
        board.setPower(false);
        board.setPower(true);
        assert.deepEqual(Array.from(board.getDeviceState('eeprom').mem.slice(6, 18)), [255, ...contents, 255]);
        console.log(profile, language, firmware.length, 'bytes passed');
    }
}
