// SPDX-License-Identifier: BSD-3-Clause
import {normalizeDeviceId} from './example-bench.js';
import {crispLibCircuitPinName} from './code-example-crisplib-board.js';
import {hexImageBytes, sketchFirmware} from './bw-debug/arduino-sketch.js';

const atmega328p = {target: 'atmega328p', kind: 'avr8js', format: 'hex', clockHz: 16000000, maxBytes: 32768};
const boards = {
    'arduino-uno': {...atmega328p, circuitKind: 'arduino_uno'},
    'arduino-nano': {...atmega328p, circuitKind: 'arduino_nano'},
    'arduino-mega': {target: 'atmega2560', kind: 'atmega2560', format: 'hex', clockHz: 16000000,
        maxBytes: 262144, circuitKind: 'arduino_mega'},
    pico: {target: 'rp2040', kind: 'rp2040js', format: 'bin', clockHz: 125000000,
        maxBytes: 264 * 1024, circuitKind: 'pi_pico'},
    stm32f030: {target: 'stm32f030', kind: 'stm32f0', format: 'bin', clockHz: 48000000,
        maxBytes: 16 * 1024, stackTop: 0x20001000, circuitKind: 'stm32f030'},
    stm32g030: {target: 'stm32g030', kind: 'stm32g0', format: 'bin', clockHz: 64000000,
        maxBytes: 64 * 1024, stackTop: 0x20002000, circuitKind: 'stm32g030'},
    attiny88: {target: 'attiny88', kind: 'attiny88', format: 'hex', clockHz: 8000000,
        maxBytes: 8 * 1024, circuitKind: 'attiny88'}
};
export const nrf24NativeDevices = Object.freeze(Object.keys(boards));
export const nrf24CircuitKind = device => boards[device]?.circuitKind;
const targetSupported = target => Object.values(boards).some(board => board.target === target);
const unsupported = 'nRF24 native C supports Uno R3, classic Nano, Mega 2560, Pico, STM32F030, STM32G030, and ATtiny88.';

const includeRadio = /^[ \t]*#[ \t]*include[ \t]*<crisp\/nrf24\.h>[ \t]*$/m;
const includeSpi = /^[ \t]*#[ \t]*include[ \t]*<crisp\/spi_peripherals\.h>[ \t]*$/m;

function radioIncludes (source) {
    if (!source.includes('crisp/nrf24.h')) return [];
    const masked = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g, match => match.replace(/[^\r\n]/g, ' '));
    return [...masked.matchAll(new RegExp(includeRadio.source, 'gm'))];
}

export function isNrf24NativeSource (source, language) {
    if (typeof source !== 'string') return false;
    if (language === 'c') return radioIncludes(source).length > 0;
    return language === 'pseudocode' &&
        /^[ \t]*PART[ \t]+\w+[ \t]*=[ \t]*NRF24L01\b/im.test(source);
}

export function nrf24BenchPseudocode (device = 'arduino-uno') {
    const pin = number => crispLibCircuitPinName(device, number, 'nrf24');
    const spi = ' SCK ' + pin(13) + ' MOSI ' + pin(11) + ' MISO ' + pin(12);
    return [
        'DEVICE ' + device,
        'PART receiver = NRF24L01 CE ' + pin(4) + ' CSN ' + pin(2) + spi + ' IRQ ' + pin(3),
        'PART transmitter = NRF24L01 CE ' + pin(9) + ' CSN ' + pin(10) + spi + ' IRQ ' + pin(5),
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
    ].join('\n');
}

// The hosted compiler takes one C translation unit. Use the same files
// as the firmware-export SDK and preserve the generated program's line numbers.
export async function linkNrf24CircuitC (source, target, {signal, fetchAsset = globalThis.fetch,
    baseURL = globalThis.document?.baseURI} = {}) {
    const includes = radioIncludes(source);
    if (!includes.length) return source;
    if (!targetSupported(target)) throw new Error(unsupported);
    signal?.throwIfAborted();
    const response = await fetchAsset(new URL('static/ack-circuit/basic-firmware.json', baseURL), {signal});
    if (!response.ok) throw new Error('Could not load the bundled CrispLib radio driver (HTTP ' + response.status + ').');
    const {schemaVersion, common} = await response.json();
    signal?.throwIfAborted();
    const spi = common?.['include/crisp/spi_peripherals.h'];
    const radio = common?.['include/crisp/nrf24.h'];
    const driver = common?.['c/core/nrf24.c'];
    if (schemaVersion !== 1 || typeof spi !== 'string' || typeof radio !== 'string' || typeof driver !== 'string' ||
        !includeSpi.test(radio) || !includeRadio.test(driver)) {
        throw new Error('The bundled CrispLib SDK is missing the nRF24 source files.');
    }
    let program = source;
    for (const match of includes.reverse()) {
        program = program.slice(0, match.index) + program.slice(match.index + match[0].length);
    }
    return [
        '#line 1 "crisp/spi_peripherals.h"', spi,
        '#line 1 "crisp/nrf24.h"', radio.replace(includeSpi, ''),
        '#line 1 "crisplib-nrf24.c"', driver.replace(includeRadio, ''),
        '#line 1 "main.c"', program
    ].join('\n');
}

export async function requestNrf24CircuitBuild ({source, device, compile}) {
    const board = boards[normalizeDeviceId(device)];
    if (!board || !isNrf24NativeSource(source, 'c')) throw new Error(unsupported);
    const {target, kind, format, clockHz, maxBytes, stackTop} = board;
    const out = await compile(source, target, format, 'c', {symbols: format === 'hex', fosc: clockHz});
    const image = atob(String(out.base64 || ''));
    if (out.f_cpu && Number(out.f_cpu) !== clockHz) {
        throw new Error('The compiler returned a radio image for the wrong clock.');
    }
    if (format === 'bin') {
        if (!image.length || image.length > maxBytes) throw new Error('Invalid ' + target + ' firmware size.');
        const bytes = Uint8Array.from(image, char => char.charCodeAt(0));
        if (stackTop) {
            const view = new DataView(bytes.buffer);
            const stack = bytes.length >= 8 ? view.getUint32(0, true) : 0;
            const reset = bytes.length >= 8 ? view.getUint32(4, true) : 0;
            if (stack <= 0x20000000 || stack > stackTop || stack % 4 ||
                !(reset & 1) || reset < 0x08000001 || reset >= 0x08000000 + bytes.length) {
                throw new Error('Invalid ' + target.toUpperCase() + ' flash vectors.');
            }
        }
        return {format: 'firmware', kind, target, keepCircuitView: true,
            firmware: {name: 'nrf24.bin', bytes, device: target}};
    }
    const bytes = hexImageBytes(image);
    if (!bytes || bytes > maxBytes || !/^\s*:/.test(image) || !/:00000001FF\s*$/i.test(image)) {
        throw new Error('The compiler did not return a complete AVR Intel HEX image.');
    }
    return {format: 'avr-sketch', kind, target, keepCircuitView: true,
        firmware: sketchFirmware({hex: image, clockHz, target, symbols: out.symbols}, 'nrf24.hex')};
}
