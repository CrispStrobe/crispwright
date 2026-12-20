// SPDX-License-Identifier: BSD-3-Clause
import {normalizeDeviceId} from './example-bench.js';
import {hexImageBytes, sketchFirmware} from './bw-debug/arduino-sketch.js';

export const nrf24AvrDevices = Object.freeze(['arduino-uno', 'arduino-nano']);
const includeRadio = /^[ \t]*#[ \t]*include[ \t]*<crisp\/nrf24\.h>[ \t]*$/m;
const includeSpi = /^[ \t]*#[ \t]*include[ \t]*<crisp\/spi_peripherals\.h>[ \t]*$/m;

function radioIncludes (source) {
    if (!source.includes('crisp/nrf24.h')) return [];
    const masked = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g, match => match.replace(/[^\r\n]/g, ' '));
    return [...masked.matchAll(new RegExp(includeRadio.source, 'gm'))];
}

export function isNrf24AvrSource (source, language) {
    if (typeof source !== 'string') return false;
    if (language === 'c') return radioIncludes(source).length > 0;
    return language === 'pseudocode' &&
        /^[ \t]*PART[ \t]+\w+[ \t]*=[ \t]*NRF24L01\b/im.test(source);
}

export function nrf24BenchPseudocode (device = 'arduino-uno') {
    return [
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
    ].join('\n');
}

// The hosted AVR endpoint takes one C translation unit. Use the same files
// as the firmware-export SDK and preserve the generated program's line numbers.
export async function linkNrf24CircuitC (source, target, {signal, fetchAsset = globalThis.fetch,
    baseURL = globalThis.document?.baseURI} = {}) {
    const includes = radioIncludes(source);
    if (!includes.length) return source;
    if (target !== 'atmega328p') {
        throw new Error('The CrispLib nRF24 C build requires Arduino Uno or classic Nano.');
    }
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
    const selected = normalizeDeviceId(device);
    if (!nrf24AvrDevices.includes(selected) || !isNrf24AvrSource(source, 'c')) {
        throw new Error('The CrispLib nRF24 C build requires Arduino Uno or classic Nano.');
    }
    const target = 'atmega328p';
    const clockHz = 16000000;
    const out = await compile(source, target, 'hex', 'c', {symbols: true, fosc: clockHz});
    const hex = atob(String(out.base64 || ''));
    const bytes = hexImageBytes(hex);
    if (!bytes || bytes > 32768 || !/^\s*:/.test(hex) || !/:00000001FF\s*$/i.test(hex)) {
        throw new Error('The compiler did not return a complete ATmega328P Intel HEX image.');
    }
    if (out.f_cpu && Number(out.f_cpu) !== clockHz) {
        throw new Error('The compiler returned a radio image for the wrong clock.');
    }
    return {format: 'avr-sketch', kind: 'avr8js', target, keepCircuitView: true,
        firmware: sketchFirmware({hex, clockHz, target, symbols: out.symbols}, 'nrf24.hex')};
}
