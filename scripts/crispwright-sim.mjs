#!/usr/bin/env node
// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 CrispWright contributors
/**
 * CrispWright HIL Simulator CLI & JSON-RPC 2.0 Server (`crispwright sim`).
 *
 * Provides:
 *   - Zero-dependency firmware image parsing for Intel HEX (`.hex`),
 *     ELF32 (`PT_LOAD` segments, `.elf`), and raw binary (`.bin`) files.
 *   - `HilSimRpcSession`: `HIL-RCONTROL`-compatible JSON-RPC 2.0 controller
 *     wrapping `createSimulatedMcuTarget(arch)` with virtual GPIO pins,
 *     optional deterministic pin-mirror rules, memory/register inspection,
 *     and UART TX/RX buffers.
 *   - `startHilRpcServer`: local NDJSON over TCP server (`127.0.0.1:0` or custom port).
 *   - CLI subcommands:
 *       node scripts/crispwright-sim.mjs load <firmware> [--arch stm32|rv32|avr] [--steps N] [--set-pin P=V] [--assert-pin P=V] [--assert-uart TEXT] [--json]
 *       node scripts/crispwright-sim.mjs serve [--arch stm32|rv32|avr] [--host 127.0.0.1] [--rpc-port N] [--gdb-port N] [--uart-port N]
 */

import net from 'node:net';
import {readFileSync} from 'node:fs';
import {resolve, extname, basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {
    GDB_ARCH_SPECS,
    createSimulatedMcuTarget,
    decodeBytesHex,
    encodeBytesHex
} from '../overlay/scratch-gui/src/lib/hil-gdb-rsp.js';
import {
    startGdbRspServer,
    startUartBridgeServer
} from './hil-pty-gdb-server.mjs';

const ELF_MAGIC = [0x7f, 0x45, 0x4c, 0x46];
const PT_LOAD = 1;
const MAX_CONTIGUOUS_SPAN = 16 * 1024 * 1024; // 16 MiB safety cap for sparse images

/**
 * Convert an input buffer/Uint8Array/string into a Uint8Array.
 * @param {Buffer|Uint8Array|ArrayBuffer|string} input
 * @returns {Uint8Array}
 */
function toUint8Array (input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (typeof input === 'string') return new TextEncoder().encode(input);
    throw new Error('Firmware input must be a Buffer, Uint8Array, ArrayBuffer, or string');
}

/**
 * Check whether a byte buffer starts with the 4-byte ELF magic header.
 * @param {Uint8Array} bytes
 * @returns {boolean}
 */
function hasElfMagic (bytes) {
    return bytes.length >= 4 &&
        bytes[0] === ELF_MAGIC[0] &&
        bytes[1] === ELF_MAGIC[1] &&
        bytes[2] === ELF_MAGIC[2] &&
        bytes[3] === ELF_MAGIC[3];
}

/**
 * Check whether text looks like an Intel HEX image.
 * @param {Uint8Array} bytes
 * @returns {boolean}
 */
function looksLikeIntelHex (bytes) {
    if (bytes.length < 11) return false;
    const head = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(bytes.length, 128))).trimStart();
    return /^:[0-9a-fA-F]{10,}/.test(head);
}

/**
 * Pack sparse address segments into a contiguous byte image starting at `baseAddr`.
 * @param {Array<{addr: number, bytes: Uint8Array}>} segments
 * @returns {{ bytes: Uint8Array, baseAddr: number }}
 */
function packSegments (segments) {
    const nonEmpty = segments.filter(s => s && s.bytes && s.bytes.length > 0);
    if (nonEmpty.length === 0) {
        return {bytes: new Uint8Array(0), baseAddr: 0};
    }

    let minAddr = nonEmpty[0].addr >>> 0;
    let maxEnd = (nonEmpty[0].addr >>> 0) + nonEmpty[0].bytes.length;
    for (const seg of nonEmpty) {
        const start = seg.addr >>> 0;
        const end = start + seg.bytes.length;
        if (start < minAddr) minAddr = start;
        if (end > maxEnd) maxEnd = end;
    }

    const span = maxEnd - minAddr;
    if (span <= MAX_CONTIGUOUS_SPAN) {
        const flat = new Uint8Array(span);
        for (const seg of nonEmpty) {
            flat.set(seg.bytes, (seg.addr >>> 0) - minAddr);
        }
        return {bytes: flat, baseAddr: minAddr >>> 0};
    }

    // Extremely sparse image: return first segment as contiguous view while preserving all segments.
    const first = nonEmpty[0];
    return {bytes: new Uint8Array(first.bytes), baseAddr: first.addr >>> 0};
}

/**
 * Parse an Intel HEX (`.hex`) firmware image.
 * Supports record types 00 (data), 01 (EOF), 02 (extended segment address),
 * 03 (start segment address), 04 (extended linear address), and 05 (start linear address).
 *
 * @param {Uint8Array} rawBytes
 * @returns {{ bytes: Uint8Array, entryAddr: number, baseAddr: number, format: 'hex', segments: Array<{addr: number, bytes: Uint8Array}> }}
 */
function parseIntelHex (rawBytes) {
    const text = new TextDecoder('utf8').decode(rawBytes);
    const lines = text.split(/\r?\n/);

    let upperLinear = 0;
    let upperSegment = 0;
    let entryAddr = null;
    let sawEof = false;
    const segments = [];

    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
        const line = lines[lineIdx].trim();
        if (!line) continue;
        if (!line.startsWith(':')) {
            throw new Error(`Invalid Intel HEX record at line ${lineIdx + 1}: missing ':' prefix`);
        }
        const hexBody = line.slice(1);
        if (hexBody.length < 10 || hexBody.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(hexBody)) {
            throw new Error(`Invalid Intel HEX record at line ${lineIdx + 1}: malformed hex`);
        }

        const byteCount = parseInt(hexBody.slice(0, 2), 16);
        const expectedHexLen = (byteCount + 5) * 2;
        if (hexBody.length !== expectedHexLen) {
            throw new Error(`Invalid Intel HEX record at line ${lineIdx + 1}: length mismatch`);
        }

        let checksumSum = 0;
        const recordBytes = new Uint8Array(byteCount + 5);
        for (let i = 0; i < recordBytes.length; i++) {
            const b = parseInt(hexBody.slice(i * 2, i * 2 + 2), 16);
            recordBytes[i] = b;
            checksumSum = (checksumSum + b) & 0xff;
        }
        if (checksumSum !== 0) {
            throw new Error(`Invalid Intel HEX checksum at line ${lineIdx + 1}`);
        }

        const addr16 = (recordBytes[1] << 8) | recordBytes[2];
        const recType = recordBytes[3];
        const data = recordBytes.subarray(4, 4 + byteCount);

        if (recType === 0x00) {
            const fullAddr = (upperLinear + upperSegment + addr16) >>> 0;
            segments.push({addr: fullAddr, bytes: new Uint8Array(data)});
        } else if (recType === 0x01) {
            sawEof = true;
            break;
        } else if (recType === 0x02) {
            if (byteCount !== 2) {
                throw new Error(`Invalid Intel HEX type 02 length at line ${lineIdx + 1}`);
            }
            upperSegment = (((data[0] << 8) | data[1]) << 4) >>> 0;
            upperLinear = 0;
        } else if (recType === 0x03) {
            if (byteCount !== 4) {
                throw new Error(`Invalid Intel HEX type 03 length at line ${lineIdx + 1}`);
            }
            const cs = (data[0] << 8) | data[1];
            const ip = (data[2] << 8) | data[3];
            entryAddr = (((cs << 4) + ip) >>> 0);
        } else if (recType === 0x04) {
            if (byteCount !== 2) {
                throw new Error(`Invalid Intel HEX type 04 length at line ${lineIdx + 1}`);
            }
            upperLinear = (((data[0] << 8) | data[1]) << 16) >>> 0;
            upperSegment = 0;
        } else if (recType === 0x05) {
            if (byteCount !== 4) {
                throw new Error(`Invalid Intel HEX type 05 length at line ${lineIdx + 1}`);
            }
            entryAddr = (((data[0] << 24) | (data[1] << 16) | (data[2] << 8) | data[3]) >>> 0);
        }
    }

    if (!sawEof && segments.length === 0) {
        throw new Error('Invalid Intel HEX image: no data or EOF records found');
    }

    const {bytes, baseAddr} = packSegments(segments);
    return {
        bytes,
        entryAddr: entryAddr !== null ? (entryAddr >>> 0) : (baseAddr >>> 0),
        baseAddr: baseAddr >>> 0,
        format: 'hex',
        segments
    };
}

/**
 * Parse an ELF32 (`.elf`) firmware image by extracting all `PT_LOAD` program header segments.
 *
 * @param {Uint8Array} rawBytes
 * @returns {{ bytes: Uint8Array, entryAddr: number, baseAddr: number, format: 'elf', segments: Array<{addr: number, bytes: Uint8Array}> }}
 */
function parseElf32 (rawBytes) {
    if (rawBytes.length < 52 || !hasElfMagic(rawBytes)) {
        throw new Error('Invalid ELF32 image: missing ELF magic or header too short');
    }
    const eiClass = rawBytes[4];
    const eiData = rawBytes[5];
    if (eiClass !== 1) {
        throw new Error(`Unsupported ELF class ${eiClass}: expected ELF32 (class 1)`);
    }
    if (eiData !== 1 && eiData !== 2) {
        throw new Error(`Unsupported ELF endianness ${eiData}`);
    }
    const littleEndian = eiData === 1;
    const view = new DataView(rawBytes.buffer, rawBytes.byteOffset, rawBytes.byteLength);

    const eEntry = view.getUint32(24, littleEndian) >>> 0;
    const ePhoff = view.getUint32(28, littleEndian) >>> 0;
    const ePhentsize = view.getUint16(42, littleEndian);
    const ePhnum = view.getUint16(44, littleEndian);

    if (ePhnum > 0 && (ePhentsize < 32 || ePhoff + ePhentsize * ePhnum > rawBytes.length)) {
        throw new Error('Invalid ELF32 program header table: out of bounds');
    }

    const segments = [];
    for (let i = 0; i < ePhnum; i++) {
        const off = ePhoff + i * ePhentsize;
        const pType = view.getUint32(off, littleEndian) >>> 0;
        if (pType !== PT_LOAD) continue;

        const pOffset = view.getUint32(off + 4, littleEndian) >>> 0;
        const pVaddr = view.getUint32(off + 8, littleEndian) >>> 0;
        const pPaddr = view.getUint32(off + 12, littleEndian) >>> 0;
        const pFilesz = view.getUint32(off + 16, littleEndian) >>> 0;
        const pMemsz = view.getUint32(off + 20, littleEndian) >>> 0;

        if (pOffset + pFilesz > rawBytes.length) {
            throw new Error(`Invalid ELF32 PT_LOAD segment ${i}: file data out of bounds`);
        }
        const loadAddr = (pPaddr !== 0 ? pPaddr : pVaddr) >>> 0;
        const segLen = Math.max(pFilesz, pMemsz);
        const segBytes = new Uint8Array(segLen);
        if (pFilesz > 0) {
            segBytes.set(rawBytes.subarray(pOffset, pOffset + pFilesz), 0);
        }
        if (segLen > 0) {
            segments.push({addr: loadAddr, bytes: segBytes});
        }
    }

    const {bytes, baseAddr} = packSegments(segments);
    return {
        bytes,
        entryAddr: eEntry !== 0 ? eEntry : (baseAddr >>> 0),
        baseAddr: baseAddr >>> 0,
        format: 'elf',
        segments
    };
}

/**
 * Parse an Intel HEX (`.hex`), ELF32 (`.elf`), or raw binary (`.bin`) firmware
 * image into `{ bytes, entryAddr, baseAddr, format, segments }`.
 *
 * @param {Buffer|Uint8Array|ArrayBuffer|string} buffer
 * @param {string} [filename='']
 * @returns {{ bytes: Uint8Array, entryAddr: number, baseAddr: number, format: 'hex'|'elf'|'bin', segments: Array<{addr: number, bytes: Uint8Array}> }}
 */
export function parseFirmwareImage (buffer, filename = '') {
    const rawBytes = toUint8Array(buffer);
    const ext = extname(String(filename || '')).toLowerCase();

    if (ext === '.elf' || hasElfMagic(rawBytes)) {
        return parseElf32(rawBytes);
    }
    if (ext === '.hex' || ext === '.ihex' || (ext === '' && looksLikeIntelHex(rawBytes))) {
        return parseIntelHex(rawBytes);
    }

    const copy = new Uint8Array(rawBytes);
    return {
        bytes: copy,
        entryAddr: 0,
        baseAddr: 0,
        format: 'bin',
        segments: copy.length > 0 ? [{addr: 0, bytes: copy}] : []
    };
}

/**
 * `HIL-RCONTROL`-compatible JSON-RPC 2.0 simulator session wrapping
 * `createSimulatedMcuTarget(arch)`.
 */
export class HilSimRpcSession {
    /**
     * @param {object} [options]
     * @param {'stm32'|'rv32'|'avr'} [options.arch='stm32']
     * @param {object} [options.target] Pre-created simulated MCU target
     * @param {Array<{from: string, to: string, invert?: boolean}>} [options.pinRules] Optional GPIO loopback/pin-mirror rules for deterministic lab grading
     * @param {boolean} [options.uartEcho=true] Echo UART RX text into TX buffer when no custom `onUartRx` hook is supplied
     * @param {(text: string, emitTx: (out: string) => void) => void} [options.onUartRx] Custom UART RX handler
     * @param {(text: string) => void} [options.onUartTx] Hook invoked whenever simulated MCU emits UART TX text
     */
    constructor (options = {}) {
        const arch = options.target?.arch || options.arch || 'stm32';
        if (!GDB_ARCH_SPECS[arch]) {
            throw new Error(`Unsupported architecture: ${arch}`);
        }
        this.arch = arch;
        this.target = options.target || createSimulatedMcuTarget(arch);
        this.pins = new Map();
        this.pinRules = Array.isArray(options.pinRules) ? options.pinRules.slice() : [];
        this.uartEcho = options.uartEcho !== false;
        this.onUartRx = typeof options.onUartRx === 'function' ? options.onUartRx : null;
        this.onUartTx = typeof options.onUartTx === 'function' ? options.onUartTx : null;
        this.uartTxBuffer = '';
        this.uartRxHistory = '';
        this.firmware = null;
        this._firmwareSegments = [];
    }

    /**
     * Apply configured deterministic GPIO loopback/mirror rules.
     */
    _applyPinRules () {
        for (const rule of this.pinRules) {
            if (!rule || typeof rule.from !== 'string' || typeof rule.to !== 'string') continue;
            if (!this.pins.has(rule.from)) continue;
            const srcVal = this.pins.get(rule.from) ?? 0;
            const outVal = rule.invert ? (srcVal ? 0 : 1) : srcVal;
            this.pins.set(rule.to, outVal);
        }
    }

    /**
     * Append MCU-originated UART TX text to the readable buffer and notify listeners.
     * @param {string} text
     */
    emitUartTx (text) {
        const str = String(text ?? '');
        if (!str) return;
        this.uartTxBuffer += str;
        if (this.onUartTx) {
            this.onUartTx(str);
        }
    }

    /**
     * Return the current program counter value from the active target.
     * @returns {number}
     */
    _getPc () {
        const regs = this.target.getRegisters();
        return (regs[this.target.spec.pcRegister] ?? 0) >>> 0;
    }

    /**
     * Execute a single `sim.*` RPC method directly.
     * @param {string} method
     * @param {object} [params={}]
     */
    call (method, params = {}) {
        const p = params && typeof params === 'object' ? params : {};

        switch (method) {
        case 'sim.load': {
            const targetArch = p.arch || this.arch;
            if (!GDB_ARCH_SPECS[targetArch]) {
                const err = new Error(`Unsupported architecture: ${targetArch}`);
                err.rpcCode = -32602;
                throw err;
            }
            if (typeof p.dataBase64 !== 'string') {
                const err = new Error('sim.load requires string parameter dataBase64');
                err.rpcCode = -32602;
                throw err;
            }

            if (targetArch !== this.arch) {
                this.arch = targetArch;
                this.target = createSimulatedMcuTarget(targetArch);
            } else {
                this.target.reset();
            }

            const rawBuf = Buffer.from(p.dataBase64, 'base64');
            const hintName = p.filename || (p.format ? `firmware.${String(p.format).replace(/^\./, '')}` : '');
            const parsed = parseFirmwareImage(rawBuf, hintName);

            const loadBase = parsed.format === 'bin' && parsed.baseAddr === 0
                ? (Number.isFinite(p.baseAddr) ? (p.baseAddr >>> 0) : this.target.spec.flashBase)
                : parsed.baseAddr;

            const segmentsToLoad = parsed.format === 'bin' && parsed.baseAddr === 0
                ? (parsed.bytes.length > 0 ? [{addr: loadBase, bytes: parsed.bytes}] : [])
                : parsed.segments;

            for (const seg of segmentsToLoad) {
                this.target.writeMemory(seg.addr >>> 0, seg.bytes);
            }

            const entryAddr = parsed.format === 'bin' && parsed.entryAddr === 0
                ? loadBase
                : parsed.entryAddr;

            this.target.setRegister(this.target.spec.pcRegister, entryAddr >>> 0);

            if (Array.isArray(p.pinRules)) {
                this.pinRules = p.pinRules.slice();
            }

            this._firmwareSegments = segmentsToLoad;
            this.firmware = {
                filename: p.filename ? basename(String(p.filename)) : `firmware.${parsed.format}`,
                format: parsed.format,
                size: parsed.bytes.length,
                baseAddr: loadBase >>> 0,
                entryAddr: entryAddr >>> 0,
                arch: this.arch
            };

            return {
                ok: true,
                arch: this.arch,
                format: parsed.format,
                filename: this.firmware.filename,
                size: parsed.bytes.length,
                baseAddr: loadBase >>> 0,
                entryAddr: entryAddr >>> 0,
                pc: this._getPc()
            };
        }

        case 'sim.step': {
            const count = p.count === undefined ? 1 : Number(p.count);
            if (!Number.isInteger(count) || count < 0 || count > 1000000) {
                const err = new Error('sim.step count must be an integer between 0 and 1000000');
                err.rpcCode = -32602;
                throw err;
            }
            for (let i = 0; i < count; i++) {
                this.target.step();
            }
            this._applyPinRules();
            return {
                stepsExecuted: count,
                totalSteps: this.target.getStepCount(),
                pc: this._getPc(),
                registers: this.target.getRegisters()
            };
        }

        case 'sim.reset': {
            this.target.reset();
            this.pins.clear();
            this.uartTxBuffer = '';
            this.uartRxHistory = '';
            if (this.firmware && this._firmwareSegments.length > 0) {
                for (const seg of this._firmwareSegments) {
                    this.target.writeMemory(seg.addr >>> 0, seg.bytes);
                }
                this.target.setRegister(this.target.spec.pcRegister, this.firmware.entryAddr >>> 0);
            }
            return {
                ok: true,
                arch: this.arch,
                pc: this._getPc(),
                totalSteps: this.target.getStepCount()
            };
        }

        case 'sim.setPin': {
            if (typeof p.pin !== 'string' || !p.pin.trim()) {
                const err = new Error('sim.setPin requires non-empty string pin');
                err.rpcCode = -32602;
                throw err;
            }
            const pin = p.pin.trim();
            const numVal = Number(p.value);
            if (!Number.isFinite(numVal)) {
                const err = new Error(`sim.setPin requires finite numeric value for pin '${pin}'`);
                err.rpcCode = -32602;
                throw err;
            }
            this.pins.set(pin, numVal);
            this._applyPinRules();
            return {
                pin,
                value: numVal,
                pins: Object.fromEntries(this.pins)
            };
        }

        case 'sim.getPin': {
            if (typeof p.pin !== 'string' || !p.pin.trim()) {
                const err = new Error('sim.getPin requires non-empty string pin');
                err.rpcCode = -32602;
                throw err;
            }
            const pin = p.pin.trim();
            return {
                pin,
                value: this.pins.has(pin) ? this.pins.get(pin) : 0
            };
        }

        case 'sim.getRegisters': {
            return {
                arch: this.arch,
                pc: this._getPc(),
                registers: this.target.getRegisters()
            };
        }

        case 'sim.readMem': {
            const addr = Number(p.addr);
            const length = Number(p.length);
            if (!Number.isFinite(addr) || !Number.isInteger(length) || length < 0 || length > 65536) {
                const err = new Error('sim.readMem requires finite addr and integer length (0..65536)');
                err.rpcCode = -32602;
                throw err;
            }
            const bytes = this.target.readMemory(addr >>> 0, length);
            return {
                addr: addr >>> 0,
                length: bytes.length,
                hex: encodeBytesHex(bytes),
                bytes: Array.from(bytes)
            };
        }

        case 'sim.writeMem': {
            const addr = Number(p.addr);
            if (!Number.isFinite(addr) || typeof p.hex !== 'string') {
                const err = new Error('sim.writeMem requires finite addr and hex string');
                err.rpcCode = -32602;
                throw err;
            }
            const bytes = decodeBytesHex(p.hex);
            if (!bytes) {
                const err = new Error('sim.writeMem received malformed hex payload');
                err.rpcCode = -32602;
                throw err;
            }
            this.target.writeMemory(addr >>> 0, bytes);
            return {
                ok: true,
                addr: addr >>> 0,
                length: bytes.length
            };
        }

        case 'sim.uartSend': {
            if (typeof p.text !== 'string') {
                const err = new Error('sim.uartSend requires string parameter text');
                err.rpcCode = -32602;
                throw err;
            }
            this.uartRxHistory += p.text;
            if (this.onUartRx) {
                this.onUartRx(p.text, out => this.emitUartTx(out));
            } else if (this.uartEcho) {
                this.emitUartTx(p.text);
            }
            return {
                ok: true,
                sentBytes: Buffer.byteLength(p.text, 'utf8')
            };
        }

        case 'sim.uartRead': {
            const text = this.uartTxBuffer;
            this.uartTxBuffer = '';
            return {
                text,
                length: text.length
            };
        }

        case 'sim.status': {
            return {
                arch: this.arch,
                pc: this._getPc(),
                totalSteps: this.target.getStepCount(),
                firmware: this.firmware,
                pins: Object.fromEntries(this.pins),
                uartPendingBytes: Buffer.byteLength(this.uartTxBuffer, 'utf8'),
                breakpoints: this.target.getBreakpoints()
            };
        }

        default: {
            const err = new Error(`Method not found: ${method}`);
            err.rpcCode = -32601;
            throw err;
        }
        }
    }

    /**
     * Process a JSON-RPC 2.0 request object and return a response object
     * (or `null` for notifications without an `id`).
     * @param {object} request
     * @returns {object|null}
     */
    handleRpcRequest (request) {
        if (!request || typeof request !== 'object' || Array.isArray(request)) {
            return {
                jsonrpc: '2.0',
                id: null,
                error: {code: -32600, message: 'Invalid Request'}
            };
        }
        const hasId = Object.prototype.hasOwnProperty.call(request, 'id');
        const id = hasId ? request.id : null;

        if (request.jsonrpc !== '2.0' || typeof request.method !== 'string') {
            return {
                jsonrpc: '2.0',
                id,
                error: {code: -32600, message: 'Invalid Request: expected jsonrpc "2.0" and string method'}
            };
        }

        try {
            const result = this.call(request.method, request.params);
            if (!hasId) return null;
            return {
                jsonrpc: '2.0',
                id,
                result
            };
        } catch (err) {
            if (!hasId) return null;
            const code = Number.isInteger(err?.rpcCode) ? err.rpcCode : -32603;
            return {
                jsonrpc: '2.0',
                id,
                error: {
                    code,
                    message: err instanceof Error ? err.message : String(err)
                }
            };
        }
    }
}

/**
 * Start a local NDJSON JSON-RPC 2.0 TCP server backed by `HilSimRpcSession`.
 *
 * @param {object} [options]
 * @param {string} [options.host='127.0.0.1']
 * @param {number} [options.port=0]
 * @param {HilSimRpcSession} [options.session]
 * @param {'stm32'|'rv32'|'avr'} [options.arch='stm32']
 */
export async function startHilRpcServer (options = {}) {
    const host = options.host || '127.0.0.1';
    const port = Number.isInteger(options.port) ? options.port : 0;
    const session = options.session || new HilSimRpcSession({arch: options.arch || 'stm32'});
    const clients = new Set();

    const server = net.createServer(socket => {
        clients.add(socket);
        let rxBuffer = '';

        socket.on('data', chunk => {
            rxBuffer += chunk.toString('utf8');
            let nlIdx = rxBuffer.indexOf('\n');
            while (nlIdx !== -1) {
                const line = rxBuffer.slice(0, nlIdx).trim();
                rxBuffer = rxBuffer.slice(nlIdx + 1);
                nlIdx = rxBuffer.indexOf('\n');

                if (!line) continue;
                let response;
                try {
                    const req = JSON.parse(line);
                    response = session.handleRpcRequest(req);
                } catch {
                    response = {
                        jsonrpc: '2.0',
                        id: null,
                        error: {code: -32700, message: 'Parse error'}
                    };
                }
                if (response !== null && !socket.destroyed && socket.writable) {
                    socket.write(`${JSON.stringify(response)}\n`, 'utf8');
                }
            }
        });

        socket.on('close', () => clients.delete(socket));
        socket.on('error', () => clients.delete(socket));
    });

    await new Promise((resolveListen, rejectListen) => {
        server.once('error', rejectListen);
        server.listen(port, host, () => {
            server.off('error', rejectListen);
            resolveListen();
        });
    });

    const addr = server.address();
    const boundPort = typeof addr === 'object' && addr ? addr.port : port;

    async function close () {
        for (const sock of clients) {
            sock.destroy();
        }
        clients.clear();
        await new Promise(done => server.close(() => done()));
    }

    return {
        host,
        port: boundPort,
        session,
        server,
        getClientCount: () => clients.size,
        close
    };
}

/**
 * Parse a `PIN=VALUE` assignment string.
 * @param {string} spec
 * @returns {{ pin: string, value: number }}
 */
function parsePinAssignment (spec) {
    const eqIdx = String(spec || '').indexOf('=');
    if (eqIdx <= 0) {
        throw new Error(`Invalid pin specification '${spec}': expected PIN=VALUE (e.g. PA0=1)`);
    }
    const pin = spec.slice(0, eqIdx).trim();
    const rawVal = spec.slice(eqIdx + 1).trim();
    const value = Number(rawVal);
    if (!pin || !Number.isFinite(value)) {
        throw new Error(`Invalid pin specification '${spec}': expected numeric value`);
    }
    return {pin, value};
}

/**
 * Parse CLI arguments for `crispwright-sim.mjs`.
 * @param {string[]} argv
 */
export function parseSimCliArgs (argv) {
    const cmd = argv[0] || '';
    const args = argv.slice(1);

    if (cmd === 'load') {
        const cfg = {
            command: 'load',
            firmware: '',
            arch: 'stm32',
            steps: 0,
            setPins: [],
            assertPins: [],
            assertUart: [],
            uartSend: [],
            json: false
        };
        for (let i = 0; i < args.length; i++) {
            const arg = args[i];
            if (arg === '--arch' && i + 1 < args.length) {
                cfg.arch = args[++i];
            } else if (arg === '--steps' && i + 1 < args.length) {
                cfg.steps = parseInt(args[++i], 10);
            } else if (arg === '--set-pin' && i + 1 < args.length) {
                cfg.setPins.push(parsePinAssignment(args[++i]));
            } else if (arg === '--assert-pin' && i + 1 < args.length) {
                cfg.assertPins.push(parsePinAssignment(args[++i]));
            } else if (arg === '--assert-uart' && i + 1 < args.length) {
                cfg.assertUart.push(args[++i]);
            } else if (arg === '--uart-send' && i + 1 < args.length) {
                cfg.uartSend.push(args[++i]);
            } else if (arg === '--json') {
                cfg.json = true;
            } else if (!arg.startsWith('-') && !cfg.firmware) {
                cfg.firmware = arg;
            }
        }
        return cfg;
    }

    if (cmd === 'serve') {
        const cfg = {
            command: 'serve',
            arch: 'stm32',
            host: '127.0.0.1',
            rpcPort: 3335,
            gdbPort: 3333,
            uartPort: 3334
        };
        for (let i = 0; i < args.length; i++) {
            const arg = args[i];
            if (arg === '--arch' && i + 1 < args.length) {
                cfg.arch = args[++i];
            } else if (arg === '--host' && i + 1 < args.length) {
                cfg.host = args[++i];
            } else if (arg === '--rpc-port' && i + 1 < args.length) {
                cfg.rpcPort = parseInt(args[++i], 10);
            } else if (arg === '--gdb-port' && i + 1 < args.length) {
                cfg.gdbPort = parseInt(args[++i], 10);
            } else if (arg === '--uart-port' && i + 1 < args.length) {
                cfg.uartPort = parseInt(args[++i], 10);
            }
        }
        return cfg;
    }

    return {command: cmd || 'help'};
}

/**
 * Execute the `load` subcommand programmatically and return `{ exitCode, report }`.
 * @param {ReturnType<typeof parseSimCliArgs>} cfg
 */
export function runLoadCommand (cfg) {
    if (!cfg.firmware) {
        throw new Error('Missing firmware path. Usage: crispwright-sim.mjs load <firmware> [--arch stm32|rv32|avr]');
    }
    if (!GDB_ARCH_SPECS[cfg.arch]) {
        throw new Error(`Unsupported --arch '${cfg.arch}'. Expected one of: ${Object.keys(GDB_ARCH_SPECS).join(', ')}`);
    }

    const firmwareBuf = readFileSync(cfg.firmware);
    const session = new HilSimRpcSession({arch: cfg.arch});
    const loadResult = session.call('sim.load', {
        dataBase64: firmwareBuf.toString('base64'),
        filename: cfg.firmware,
        arch: cfg.arch
    });

    for (const {pin, value} of cfg.setPins) {
        session.call('sim.setPin', {pin, value});
    }
    for (const text of cfg.uartSend) {
        session.call('sim.uartSend', {text});
    }

    const stepCount = Number.isInteger(cfg.steps) && cfg.steps > 0 ? cfg.steps : 0;
    const stepResult = session.call('sim.step', {count: stepCount});
    const uartResult = session.call('sim.uartRead');
    const status = session.call('sim.status');

    const assertions = [];
    let allPassed = true;

    for (const {pin, value} of cfg.assertPins) {
        const actual = session.call('sim.getPin', {pin}).value;
        const passed = actual === value;
        if (!passed) allPassed = false;
        assertions.push({
            kind: 'pin',
            pin,
            expected: value,
            actual,
            passed
        });
    }

    for (const expectedText of cfg.assertUart) {
        const passed = uartResult.text.includes(expectedText);
        if (!passed) allPassed = false;
        assertions.push({
            kind: 'uart',
            expected: expectedText,
            actual: uartResult.text,
            passed
        });
    }

    const report = {
        ok: allPassed,
        arch: cfg.arch,
        firmware: {
            path: cfg.firmware,
            format: loadResult.format,
            size: loadResult.size,
            baseAddr: loadResult.baseAddr,
            entryAddr: loadResult.entryAddr
        },
        steps: stepResult.totalSteps,
        pc: stepResult.pc,
        registers: stepResult.registers,
        pins: status.pins,
        uart: uartResult.text,
        assertions
    };

    return {
        exitCode: allPassed ? 0 : 1,
        report
    };
}

function printUsage () {
    process.stdout.write([
        'CrispWright HIL Simulator CLI',
        '',
        'Usage:',
        '  node scripts/crispwright-sim.mjs load <firmware> [--arch stm32|rv32|avr] [--steps N] [--set-pin P=V] [--assert-pin P=V] [--assert-uart TEXT] [--uart-send TEXT] [--json]',
        '  node scripts/crispwright-sim.mjs serve [--arch stm32|rv32|avr] [--host 127.0.0.1] [--rpc-port N] [--gdb-port N] [--uart-port N]',
        ''
    ].join('\n'));
}

const isMain = process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
    try {
        const cfg = parseSimCliArgs(process.argv.slice(2));
        if (cfg.command === 'load') {
            const {exitCode, report} = runLoadCommand(cfg);
            if (cfg.json) {
                process.stdout.write(`${JSON.stringify(report)}\n`);
            } else {
                const statusLabel = report.ok ? 'PASS' : 'FAIL';
                process.stdout.write(
                    `[${statusLabel}] ${report.arch} ${report.firmware.format} (${report.firmware.size}B) ` +
                    `pc=0x${report.pc.toString(16)} steps=${report.steps}\n`
                );
                for (const a of report.assertions) {
                    if (a.kind === 'pin') {
                        process.stdout.write(`  ${a.passed ? 'OK' : 'FAIL'} pin ${a.pin}: expected=${a.expected} actual=${a.actual}\n`);
                    } else {
                        process.stdout.write(`  ${a.passed ? 'OK' : 'FAIL'} uart contains ${JSON.stringify(a.expected)}\n`);
                    }
                }
            }
            process.exit(exitCode);
        } else if (cfg.command === 'serve') {
            if (!GDB_ARCH_SPECS[cfg.arch]) {
                console.error(`Unsupported --arch '${cfg.arch}'. Expected one of: ${Object.keys(GDB_ARCH_SPECS).join(', ')}`);
                process.exit(1);
            }
            let uartServer = null;
            const session = new HilSimRpcSession({
                arch: cfg.arch,
                onUartTx: text => {
                    if (uartServer) uartServer.txToHost(text);
                }
            });
            const rpcServer = await startHilRpcServer({
                host: cfg.host,
                port: Number.isInteger(cfg.rpcPort) ? cfg.rpcPort : 0,
                session
            });
            const gdbServer = await startGdbRspServer({
                host: cfg.host,
                port: Number.isInteger(cfg.gdbPort) ? cfg.gdbPort : 0,
                target: session.target
            });
            uartServer = await startUartBridgeServer({
                host: cfg.host,
                port: Number.isInteger(cfg.uartPort) ? cfg.uartPort : 0,
                onTxByte: (byte, sendToHost) => {
                    // Forward host UART byte into session RX and echo back to connected serial terminals.
                    const ch = String.fromCharCode(byte & 0xff);
                    session.uartRxHistory += ch;
                    sendToHost(byte);
                }
            });

            process.stdout.write(`${JSON.stringify({
                host: cfg.host,
                arch: cfg.arch,
                rpcPort: rpcServer.port,
                gdbPort: gdbServer.port,
                uartPort: uartServer.port
            })}\n`);

            const shutdown = async () => {
                await Promise.all([rpcServer.close(), gdbServer.close(), uartServer.close()]);
                process.exit(0);
            };
            process.once('SIGINT', shutdown);
            process.once('SIGTERM', shutdown);
        } else {
            printUsage();
            process.exit(cfg.command === 'help' || cfg.command === '--help' || cfg.command === '-h' ? 0 : 1);
        }
    } catch (err) {
        console.error(err instanceof Error ? err.message : String(err));
        process.exit(1);
    }
}
