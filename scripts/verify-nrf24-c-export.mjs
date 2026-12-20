#!/usr/bin/env node
// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import SB3Creator from '../overlay/scratch-gui/src/lib/sb3-creator.js';
import {avrWiredReplayFactory} from './lib/crisplib-avr-wired-replay.mjs';
import {linkNrf24CircuitC, nrf24AvrDevices, nrf24BenchPseudocode,
    requestNrf24CircuitBuild} from '../overlay/scratch-gui/src/lib/crisplib-radio-avr.js';
import {reseatCrispLibCircuit} from '../overlay/scratch-gui/src/lib/code-example-crisplib-board.js';

const hosted = process.argv.includes('--hosted');
const baseURL = new URL('../overlay/scratch-gui/', import.meta.url);
const fetchAsset = async url => new Response(await readFile(url));
const sdk = await fetchAsset(new URL('static/ack-circuit/basic-firmware.json', baseURL)).then(response => response.json());
assert.equal(sdk.schemaVersion, 1);
const dir = await mkdtemp(join(tmpdir(), 'nrf24-export-'));
const source = join(dir, 'radio.c');
const elf = join(dir, 'radio.elf');
const hex = join(dir, 'radio.hex');
const bench = JSON.parse(await readFile(new URL(
    '../overlay/scratch-gui/static/code-examples/crisplib-nrf24-bench.json', import.meta.url), 'utf8'));

async function compile (code, target, format, language, options) {
    assert.equal(target, 'atmega328p');
    assert.equal(language, 'c');
    const linked = await linkNrf24CircuitC(code, target, {baseURL, fetchAsset});
    assert.match(linked, /#line 1 "main.c"/);
    assert.doesNotMatch(linked, /#include <crisp\//);
    if (hosted) {
        const response = await fetch('https://stc-compiler.vercel.app/compile', {
            method: 'POST', headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({code: linked, language, target, format, ...options}),
            signal: AbortSignal.timeout(60000)
        });
        const result = await response.json();
        assert.equal(result.success, true, result.error || result.log || 'Hosted AVR compiler');
        return result;
    }
    await writeFile(source, linked);
    execFileSync('avr-gcc', ['-mmcu=atmega328p', '-std=c99', '-Os', '-Wall', '-Wextra',
        source, '-o', elf], {stdio: 'inherit'});
    execFileSync('avr-objcopy', ['-O', 'ihex', '-R', '.eeprom', elf, hex]);
    return {base64: (await readFile(hex)).toString('base64')};
}

try {
    for (const device of nrf24AvrDevices) {
        const creator = new SB3Creator();
        creator.parse(nrf24BenchPseudocode(device));
        assert.deepEqual(creator.warnings, []);
        const code = creator.generateC();
        await assert.rejects(linkNrf24CircuitC(code, 'atmega2560', {baseURL, fetchAsset}), /requires Arduino Uno/);
        await assert.rejects(linkNrf24CircuitC(code, 'atmega328p', {baseURL,
            fetchAsset: async () => Response.json({...sdk, common: {}})}), /missing the nRF24 source files/);
        const built = await requestNrf24CircuitBuild({source: code, device, compile});
        const fixture = reseatCrispLibCircuit(structuredClone(bench), 'nrf24', device);
        assert.equal(fixture.parts.find(({id}) => id === 'uno').kind, device.replace('-', '_'));
        const replay = avrWiredReplayFactory(built.firmware.text);
        const options = {
            complete: /RADIO DONE/,
            wiredPins: ['D2', 'D4', 'D9', 'D10', 'D11', 'D12', 'D13'],
            observe: () => () => {}
        };
        const {output} = await replay(fixture, options);
        assert.match(output.replaceAll('\r', ''), /^0\n255\n104\n-1\nRADIO DONE/m, device);

        // A missing receiver clock must stop delivery without involving an app-side radio shortcut.
        const wireCount = fixture.wires.length;
        fixture.wires = fixture.wires.filter(({id}) => id !== 'w6');
        assert.equal(fixture.wires.length, wireCount - 1);
        assert.equal((await replay(fixture, options)).output.trim(), 'RADIO DONE');
        console.log(device + (hosted ? ' hosted' : ' local') + ' AVR compile and wired nRF24 replay passed');
    }
} finally {
    await rm(dir, {recursive: true, force: true});
}
