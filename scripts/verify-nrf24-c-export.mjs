#!/usr/bin/env node
// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import SB3Creator from '../overlay/scratch-gui/src/lib/sb3-creator.js';
import {avrWiredReplayFactory} from './lib/crisplib-avr-wired-replay.mjs';
import {stm32WiredReplayFactory} from './lib/crisplib-stm32-wired-replay.mjs';
import {picoSramWiredReplayFactory, picoWiredReplayFactory} from './lib/crisplib-pico-wired-replay.mjs';
import {buildPicoCImage} from './build-pico-c-image.mjs';
import {linkNrf24CircuitC, nrf24NativeDevices, nrf24CircuitKind, nrf24BenchPseudocode,
    requestNrf24CircuitBuild} from '../overlay/scratch-gui/src/lib/crisplib-radio-native.js';
import {crispLibCircuitPinName, reseatCrispLibCircuit} from '../overlay/scratch-gui/src/lib/code-example-crisplib-board.js';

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
        assert.equal(result.success, true, result.error || result.log || 'Hosted compiler');
        return result;
    }
    await writeFile(source, linked);
    if (target === 'stm32f030' || target === 'stm32g030') {
        const compiler = process.env.STC_COMPILER_DIR;
        assert.ok(compiler, 'Set STC_COMPILER_DIR to an stc-compiler checkout for the STM32 startup and linker.');
        const binary = join(dir, 'radio.bin');
        const gcc = process.env.ARM_GCC || 'arm-none-eabi-gcc';
        const cpu = target === 'stm32g030' ? 'cortex-m0plus' : 'cortex-m0';
        execFileSync(gcc, ['-mcpu=' + cpu, '-mthumb', '-std=c99', '-Os', '-ffreestanding', '-nostdlib',
            '-ffunction-sections', '-DBW_VECTOR_COUNT=48', '-T', join(compiler, target + '-flash.ld'),
            '-Wl,--entry=Reset_Handler', source, join(compiler, 'stm32-startup.S'), '-lgcc', '-o', elf], {stdio: 'inherit'});
        execFileSync(gcc.replace(/gcc$/, 'objcopy'), ['-O', 'binary', elf, binary]);
        return {base64: (await readFile(binary)).toString('base64')};
    }
    execFileSync('avr-gcc', ['-mmcu=' + target, '-std=c99', '-Os', '-Wall', '-Wextra',
        source, '-o', elf], {stdio: 'inherit'});
    execFileSync('avr-objcopy', ['-O', 'ihex', '-R', '.eeprom', elf, hex]);
    return {base64: (await readFile(hex)).toString('base64')};
}

try {
    const selected = process.env.NRF24_DEVICE;
    const devices = nrf24NativeDevices.filter(device => selected ? selected === device :
        hosted || !device.startsWith('stm32') || process.env.STC_COMPILER_DIR);
    if (!selected && !hosted && !process.env.STC_COMPILER_DIR) {
        console.log('Set STC_COMPILER_DIR to include the STM32 local builds.');
    }
    assert.ok(devices.length, 'Unknown NRF24_DEVICE');
    for (const device of devices) {
        const creator = new SB3Creator();
        creator.parse(nrf24BenchPseudocode(device));
        assert.deepEqual(creator.warnings, []);
        const code = creator.generateC();
        await assert.rejects(linkNrf24CircuitC(code, 'stm32f103', {baseURL, fetchAsset}), /nRF24 native C supports/);
        await assert.rejects(linkNrf24CircuitC(code, 'atmega328p', {baseURL,
            fetchAsset: async () => Response.json({...sdk, common: {}})}), /missing the nRF24 source files/);
        const fixture = reseatCrispLibCircuit(structuredClone(bench), 'nrf24', device, {nativeFirmware: true});
        const controller = fixture.parts.find(({id}) => id === 'uno');
        assert.equal(controller.kind === 'mcu' ? controller.params.device : controller.kind, nrf24CircuitKind(device));
        let replay;
        if (device === 'pico' && !hosted) {
            const linked = await linkNrf24CircuitC(code, 'rp2040', {baseURL, fetchAsset});
            const image = buildPicoCImage(linked, {gcc: process.env.ARM_GCC || 'arm-none-eabi-gcc'});
            replay = await picoWiredReplayFactory(image.uf2, 'pico');
        } else {
            const built = await requestNrf24CircuitBuild({source: code, device, compile});
            if (device === 'pico') replay = picoSramWiredReplayFactory(built.firmware.bytes);
            else if (device.startsWith('stm32')) replay = stm32WiredReplayFactory(device, built.firmware.bytes);
            else replay = avrWiredReplayFactory(built.firmware.text, built.target);
        }
        const options = {
            complete: /RADIO DONE/,
            deadlineMs: 500,
            wiredPins: [2, 4, 9, 10, 11, 12, 13].map(pin => crispLibCircuitPinName(device, pin, 'nrf24')),
            observe: () => () => {}
        };
        const {output} = await replay(fixture, options);
        assert.match(output.replaceAll('\r', ''), /^0\n255\n104\n-1\nRADIO DONE/m, device);

        // A missing receiver clock must stop delivery without involving an app-side radio shortcut.
        const wireCount = fixture.wires.length;
        fixture.wires = fixture.wires.filter(({id}) => id !== 'w6');
        assert.equal(fixture.wires.length, wireCount - 1);
        assert.equal((await replay(fixture, options)).output.trim(), 'RADIO DONE');
        console.log(device + (hosted ? ' hosted' : ' local') + ' compile and wired nRF24 replay passed');
    }
} finally {
    await rm(dir, {recursive: true, force: true});
}
