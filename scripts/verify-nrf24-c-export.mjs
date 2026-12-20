#!/usr/bin/env node
// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import SB3Creator from '../overlay/scratch-gui/src/lib/sb3-creator.js';
import {avrWiredReplayFactory} from './lib/crisplib-avr-wired-replay.mjs';

assert.ok(process.argv[2], 'Usage: node scripts/verify-nrf24-c-export.mjs /path/to/CrispLib');
const sdk = resolve(process.argv[2]);
const dir = await mkdtemp(join(tmpdir(), 'nrf24-export-'));
const source = join(dir, 'radio.c');
const elf = join(dir, 'radio.elf');
const hex = join(dir, 'radio.hex');
const bench = JSON.parse(await readFile(new URL(
    '../overlay/scratch-gui/static/code-examples/crisplib-nrf24-bench.json', import.meta.url), 'utf8'));

try {
    for (const [device, kind] of [['arduino-uno', 'arduino_uno'], ['arduino-nano', 'arduino_nano']]) {
        const creator = new SB3Creator();
        creator.parse([
            'DEVICE ' + device,
            'PART receiver = NRF24L01 CE D4 CSN D2 SCK D13 MOSI D11 MISO D12 IRQ D3',
            'PART transmitter = NRF24L01 CE D9 CSN D10 SCK D13 MOSI D11 MISO D12 IRQ D5',
            '',
            'WHEN flag clicked:',
            '    set channel 41 on receiver',
            '    set channel 41 on transmitter',
            '    start listening on receiver',
            '    set amount to 255',
            '    send 0 on transmitter',
            '    send amount without ack on transmitter',
            '    send "hello" on transmitter',
            '    IF packet available on receiver THEN:',
            '        set first to packet from receiver',
            '        set second to packet from receiver',
            '        set textByte to packet from receiver',
            '        set empty to packet from receiver',
            '        print first',
            '        print second',
            '        print textByte',
            '        print empty',
            '    stop listening on receiver',
            '    print "RADIO DONE"'
        ].join('\n'));
        assert.deepEqual(creator.warnings, []);
        await writeFile(source, creator.generateC());
        execFileSync('avr-gcc', ['-mmcu=atmega328p', '-std=gnu99', '-Os', '-Wall', '-Wextra',
            '-I', join(sdk, 'include'), source, join(sdk, 'c/core/nrf24.c'), '-o', elf], {stdio: 'inherit'});
        execFileSync('avr-objcopy', ['-O', 'ihex', '-R', '.eeprom', elf, hex]);

        const fixture = structuredClone(bench);
        fixture.parts.find(({id}) => id === 'uno').kind = kind;
        const replay = avrWiredReplayFactory(await readFile(hex, 'utf8'));
        const options = {
            complete: /RADIO DONE/,
            wiredPins: ['D2', 'D4', 'D9', 'D10', 'D11', 'D12', 'D13'],
            observe: () => () => {}
        };
        const {output} = await replay(fixture, options);
        assert.match(output.replaceAll('\r', ''), /^0\n255\n104\n-1\nRADIO DONE/m, device);

        // A missing receiver clock must stop delivery without involving an app-side radio shortcut.
        fixture.wires = fixture.wires.filter(({id}) => id !== 'w6');
        assert.equal(fixture.wires.length, bench.wires.length - 1);
        assert.equal((await replay(fixture, options)).output.trim(), 'RADIO DONE');
        console.log(device + ' native radio C passed with connected and open receiver SCK');
    }
} finally {
    await rm(dir, {recursive: true, force: true});
}
