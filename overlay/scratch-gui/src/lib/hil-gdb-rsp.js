/**
 * DOM-free GDB Remote Serial Protocol (RSP) codec, session handler, and
 * deterministic simulated MCU debug targets for STM32 (ARM Cortex-M),
 * RV32 (RISC-V RV32I), and AVR (ATmega).
 *
 * Used by `scripts/hil-pty-gdb-server.mjs` and desktop/CLI HIL bridges so
 * external GDB clients (`arm-none-eabi-gdb`, `riscv32-unknown-elf-gdb`,
 * `avr-gdb`, `gdb-multiarch`) can attach over TCP `target remote`.
 */

const textDecoder = new TextDecoder('latin1');

/**
 * Normalize a string or Uint8Array to a latin1 string for RSP byte framing.
 * @param {string|Uint8Array} input
 * @returns {string}
 */
function toLatin1 (input) {
    if (typeof input === 'string') return input;
    if (input instanceof Uint8Array) return textDecoder.decode(input);
    return String(input ?? '');
}

/**
 * Compute the 8-bit modulo-256 GDB RSP checksum as a 2-character lowercase hex string.
 * @param {string|Uint8Array} payload
 * @returns {string}
 */
export function rspChecksum (payload) {
    let sum = 0;
    if (payload instanceof Uint8Array) {
        for (let i = 0; i < payload.length; i++) {
            sum = (sum + payload[i]) & 0xff;
        }
    } else {
        const str = String(payload ?? '');
        for (let i = 0; i < str.length; i++) {
            sum = (sum + (str.charCodeAt(i) & 0xff)) & 0xff;
        }
    }
    return sum.toString(16).padStart(2, '0');
}

/**
 * Escape reserved GDB RSP framing characters (`#`, `$`, `}`, `*`) in a payload.
 * @param {string} payload
 * @returns {string}
 */
export function rspEscape (payload) {
    let out = '';
    for (let i = 0; i < payload.length; i++) {
        const ch = payload[i];
        if (ch === '#' || ch === '$' || ch === '}' || ch === '*') {
            out += '}' + String.fromCharCode((ch.charCodeAt(0) ^ 0x20) & 0xff);
        } else {
            out += ch;
        }
    }
    return out;
}

/**
 * Unescape `}`-prefixed bytes in a GDB RSP payload.
 * @param {string} payload
 * @returns {string}
 */
export function rspUnescape (payload) {
    let out = '';
    for (let i = 0; i < payload.length; i++) {
        if (payload[i] === '}' && i + 1 < payload.length) {
            out += String.fromCharCode((payload.charCodeAt(i + 1) ^ 0x20) & 0xff);
            i += 1;
        } else {
            out += payload[i];
        }
    }
    return out;
}

/**
 * Expand GDB RSP run-length encoding (`<char>*<repeatChar>`).
 * Per the GDB RSP specification, `<repeatChar>` is in ASCII 32..126 and
 * represents `repeatChar.charCodeAt(0) - 29` additional copies of `<char>`.
 * @param {string} payload
 * @returns {string}
 */
export function rspDecodeRle (payload) {
    let out = '';
    for (let i = 0; i < payload.length; i++) {
        if (
            payload[i] === '*' &&
            out.length > 0 &&
            i + 1 < payload.length
        ) {
            const countCode = payload.charCodeAt(i + 1);
            if (countCode >= 32 && countCode <= 126) {
                const repeat = countCode - 29;
                const prev = out[out.length - 1];
                out += prev.repeat(repeat);
                i += 1;
                continue;
            }
        }
        out += payload[i];
    }
    return out;
}

/**
 * Encode a payload into a framed GDB RSP packet `$<payload>#<checksum>`.
 * @param {string} payload
 * @returns {string}
 */
export function rspEncodePacket (payload) {
    const body = String(payload ?? '');
    return `$${body}#${rspChecksum(body)}`;
}

/**
 * Parse a stream buffer of GDB RSP bytes into structured events plus any trailing
 * incomplete packet fragment.
 *
 * Emits events:
 * - `{ type: 'ack' }` for `+`
 * - `{ type: 'nack' }` for `-`
 * - `{ type: 'interrupt' }` for `0x03` (Ctrl-C)
 * - `{ type: 'packet', payload, rawPayload, checksum, expectedChecksum, valid }`
 *
 * @param {string|Uint8Array} buffer
 * @returns {{ events: Array<object>, rest: string }}
 */
export function rspParseStream (buffer) {
    const str = toLatin1(buffer);
    const events = [];
    let i = 0;

    while (i < str.length) {
        const ch = str[i];
        if (ch === '+') {
            events.push({type: 'ack'});
            i += 1;
            continue;
        }
        if (ch === '-') {
            events.push({type: 'nack'});
            i += 1;
            continue;
        }
        if (ch === '\x03') {
            events.push({type: 'interrupt'});
            i += 1;
            continue;
        }
        if (ch === '$') {
            const hashIdx = str.indexOf('#', i + 1);
            if (hashIdx === -1 || hashIdx + 2 >= str.length) {
                // Incomplete packet: preserve from '$' to end of buffer.
                return {events, rest: str.slice(i)};
            }
            const rawPayload = str.slice(i + 1, hashIdx);
            const checksum = str.slice(hashIdx + 1, hashIdx + 3).toLowerCase();
            const expectedChecksum = rspChecksum(rawPayload);
            const valid = checksum === expectedChecksum;
            const payload = rspUnescape(rspDecodeRle(rawPayload));
            events.push({
                type: 'packet',
                payload,
                rawPayload,
                checksum,
                expectedChecksum,
                valid
            });
            i = hashIdx + 3;
            continue;
        }
        // Skip stray transport noise between frames.
        i += 1;
    }

    return {events, rest: ''};
}

/**
 * Encode an unsigned integer as little-endian lowercase hex of `byteWidth` bytes.
 * @param {number} value
 * @param {number} byteWidth
 * @returns {string}
 */
export function encodeRegHex (value, byteWidth) {
    let v = (Number(value) || 0) >>> 0;
    let hex = '';
    for (let b = 0; b < byteWidth; b++) {
        hex += (v & 0xff).toString(16).padStart(2, '0');
        v >>>= 8;
    }
    return hex;
}

/**
 * Decode a little-endian hex string of `byteWidth` bytes into an unsigned integer.
 * @param {string} hex
 * @param {number} byteWidth
 * @returns {number}
 */
export function decodeRegHex (hex, byteWidth) {
    const clean = String(hex ?? '').trim();
    if (clean.length < byteWidth * 2 || !/^[0-9a-fA-F]+$/.test(clean)) {
        return NaN;
    }
    let v = 0;
    for (let b = 0; b < byteWidth; b++) {
        const byteVal = parseInt(clean.slice(b * 2, b * 2 + 2), 16);
        v |= (byteVal << (b * 8));
    }
    return v >>> 0;
}

/**
 * Encode a byte array / Uint8Array to a lowercase hex string.
 * @param {Uint8Array|number[]} bytes
 * @returns {string}
 */
export function encodeBytesHex (bytes) {
    let hex = '';
    for (let i = 0; i < bytes.length; i++) {
        hex += (bytes[i] & 0xff).toString(16).padStart(2, '0');
    }
    return hex;
}

/**
 * Decode a hex string into a Uint8Array. Returns null if malformed.
 * @param {string} hex
 * @returns {Uint8Array|null}
 */
export function decodeBytesHex (hex) {
    const clean = String(hex ?? '');
    if (clean.length % 2 !== 0 || (clean.length > 0 && !/^[0-9a-fA-F]+$/.test(clean))) {
        return null;
    }
    const out = new Uint8Array(clean.length / 2);
    for (let i = 0; i < out.length; i++) {
        out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    }
    return out;
}

/**
 * Build an ordered register list from names and uniform byte widths.
 * @param {Array<string|{name: string, bytes: number}>} defs
 */
function buildRegisterList (defs) {
    return defs.map((entry, index) => {
        if (typeof entry === 'string') {
            return {name: entry, index, bytes: 4, bits: 32, endian: 'le'};
        }
        return {
            name: entry.name,
            index,
            bytes: entry.bytes,
            bits: entry.bytes * 8,
            endian: 'le'
        };
    });
}

/**
 * Architecture register maps and default memory/stepping geometry for GDB RSP.
 */
export const GDB_ARCH_SPECS = Object.freeze({
    stm32: Object.freeze({
        arch: 'stm32',
        gdbArch: 'arm',
        pcRegister: 'pc',
        spRegister: 'sp',
        stepSize: 2,
        defaultResetPc: 0x08000000,
        defaultSp: 0x20005000,
        ramBase: 0x20000000,
        flashBase: 0x08000000,
        registers: Object.freeze(buildRegisterList([
            'r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7',
            'r8', 'r9', 'r10', 'r11', 'r12', 'sp', 'lr', 'pc', 'xpsr'
        ]))
    }),
    rv32: Object.freeze({
        arch: 'rv32',
        gdbArch: 'riscv:rv32',
        pcRegister: 'pc',
        spRegister: 'x2',
        stepSize: 4,
        defaultResetPc: 0x80000000,
        defaultSp: 0x80010000,
        ramBase: 0x80000000,
        flashBase: 0x80000000,
        registers: Object.freeze(buildRegisterList([
            'x0', 'x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7',
            'x8', 'x9', 'x10', 'x11', 'x12', 'x13', 'x14', 'x15',
            'x16', 'x17', 'x18', 'x19', 'x20', 'x21', 'x22', 'x23',
            'x24', 'x25', 'x26', 'x27', 'x28', 'x29', 'x30', 'x31',
            'pc'
        ]))
    }),
    avr: Object.freeze({
        arch: 'avr',
        gdbArch: 'avr',
        pcRegister: 'PC',
        spRegister: 'SP',
        stepSize: 2,
        defaultResetPc: 0x00000000,
        defaultSp: 0x08ff,
        ramBase: 0x00800100,
        flashBase: 0x00000000,
        registers: Object.freeze(buildRegisterList([
            ...Array.from({length: 32}, (_, idx) => ({name: `r${idx}`, bytes: 1})),
            {name: 'SREG', bytes: 1},
            {name: 'SP', bytes: 2},
            {name: 'PC', bytes: 4}
        ]))
    })
});

/**
 * Create a deterministic simulated MCU debug target compatible with `GdbRspSession`.
 *
 * @param {'stm32'|'rv32'|'avr'} arch
 * @param {object} [options]
 * @param {Record<string, number>} [options.registers] Initial register overrides
 * @param {Array<{addr: number, bytes: Uint8Array|number[]}>} [options.memory] Initial memory segments
 * @param {number} [options.maxContinueSteps=10000] Safety cap for `continueUntilBreak()`
 */
export function createSimulatedMcuTarget (arch, options = {}) {
    const spec = GDB_ARCH_SPECS[arch];
    if (!spec) {
        throw new Error(`Unsupported GDB architecture: ${arch}`);
    }

    const maxContinueSteps = Number.isInteger(options.maxContinueSteps) && options.maxContinueSteps > 0
        ? options.maxContinueSteps
        : 10000;

    const regs = new Map();
    const memory = new Map();
    const breakpoints = new Set();
    let halted = true;
    let stepCount = 0;

    function initState () {
        regs.clear();
        for (const r of spec.registers) {
            regs.set(r.name, 0);
        }
        regs.set(spec.pcRegister, spec.defaultResetPc >>> 0);
        regs.set(spec.spRegister, spec.defaultSp >>> 0);
        if (arch === 'stm32') {
            regs.set('lr', 0xffffffff);
            regs.set('xpsr', 0x01000000);
        }
        if (options.registers && typeof options.registers === 'object') {
            for (const [name, val] of Object.entries(options.registers)) {
                setRegister(name, val);
            }
        }
        memory.clear();
        if (Array.isArray(options.memory)) {
            for (const seg of options.memory) {
                if (seg && Number.isFinite(seg.addr) && seg.bytes) {
                    writeMemory(seg.addr >>> 0, seg.bytes);
                }
            }
        }
        halted = true;
        stepCount = 0;
    }

    function getRegisters () {
        const snapshot = {};
        for (const r of spec.registers) {
            snapshot[r.name] = regs.get(r.name) ?? 0;
        }
        return snapshot;
    }

    function setRegister (name, value) {
        const regSpec = spec.registers.find(r => r.name === name);
        if (!regSpec) {
            throw new Error(`Unknown register '${name}' for arch '${arch}'`);
        }
        // RISC-V x0 is hardwired to zero.
        if (arch === 'rv32' && name === 'x0') {
            regs.set('x0', 0);
            return;
        }
        const mask = regSpec.bytes >= 4 ? 0xffffffff : ((1 << (regSpec.bytes * 8)) - 1);
        regs.set(name, ((Number(value) || 0) & mask) >>> 0);
    }

    function readMemory (addr, len) {
        const start = (Number(addr) || 0) >>> 0;
        const count = Math.max(0, Number(len) || 0);
        const out = new Uint8Array(count);
        for (let i = 0; i < count; i++) {
            out[i] = memory.get((start + i) >>> 0) ?? 0;
        }
        return out;
    }

    function writeMemory (addr, bytes) {
        const start = (Number(addr) || 0) >>> 0;
        for (let i = 0; i < bytes.length; i++) {
            memory.set((start + i) >>> 0, bytes[i] & 0xff);
        }
    }

    function addBreakpoint (addr) {
        breakpoints.add((Number(addr) || 0) >>> 0);
    }

    function removeBreakpoint (addr) {
        breakpoints.delete((Number(addr) || 0) >>> 0);
    }

    function step () {
        const nextPc = ((regs.get(spec.pcRegister) ?? 0) + spec.stepSize) >>> 0;
        regs.set(spec.pcRegister, nextPc);
        stepCount += 1;
        halted = true;
        return {reason: 'step', pc: nextPc, steps: 1};
    }

    function continueUntilBreak () {
        halted = false;
        let steps = 0;
        while (!halted && steps < maxContinueSteps) {
            const nextPc = ((regs.get(spec.pcRegister) ?? 0) + spec.stepSize) >>> 0;
            regs.set(spec.pcRegister, nextPc);
            stepCount += 1;
            steps += 1;
            if (breakpoints.has(nextPc)) {
                halted = true;
                return {reason: 'breakpoint', pc: nextPc, steps};
            }
        }
        const pc = regs.get(spec.pcRegister) ?? 0;
        const reason = halted ? 'halted' : 'limit';
        halted = true;
        return {reason, pc, steps};
    }

    function halt () {
        halted = true;
        return {pc: regs.get(spec.pcRegister) ?? 0};
    }

    initState();

    return {
        arch,
        spec,
        getRegisters,
        setRegister,
        readMemory,
        writeMemory,
        addBreakpoint,
        removeBreakpoint,
        step,
        continueUntilBreak,
        halt,
        reset: initState,
        getBreakpoints: () => Array.from(breakpoints),
        getStepCount: () => stepCount
    };
}

/**
 * GDB Remote Serial Protocol session wrapping a debug target adapter.
 */
export class GdbRspSession {
    /**
     * @param {object} target Debug target adapter (`{ arch, getRegisters, setRegister, readMemory, writeMemory, addBreakpoint, removeBreakpoint, step, continueUntilBreak, halt }`)
     */
    constructor (target) {
        if (!target || typeof target !== 'object') {
            throw new Error('GdbRspSession requires a debug target adapter');
        }
        const spec = GDB_ARCH_SPECS[target.arch];
        if (!spec) {
            throw new Error(`Unsupported target arch: ${target.arch}`);
        }
        this.target = target;
        this.spec = spec;
        this.noAckMode = false;
        this.detached = false;
        this.killed = false;
        this.stopSignal = 'S05';
        this.lastPacket = '';
        this._rxBuffer = '';
    }

    /**
     * Handle a single decoded GDB RSP packet payload and return the response
     * payload string (or `null` when no response packet should be sent, e.g. `k`).
     * @param {string} payload
     * @returns {string|null}
     */
    handlePacket (payload) {
        const cmd = String(payload ?? '');
        if (!cmd) return '';

        // Query packets
        if (cmd === 'qSupported' || cmd.startsWith('qSupported:')) {
            return 'PacketSize=4096;swbreak+;hwbreak-;QStartNoAckMode+';
        }
        if (cmd === 'QStartNoAckMode') {
            this.noAckMode = true;
            return 'OK';
        }
        if (cmd === 'qAttached' || cmd.startsWith('qAttached:')) {
            return '1';
        }
        if (cmd === 'qC') {
            return 'QC1';
        }
        if (cmd === 'qfThreadInfo') {
            return 'm1';
        }
        if (cmd === 'qsThreadInfo') {
            return 'l';
        }

        // Thread selection
        if (cmd.startsWith('Hg') || cmd.startsWith('Hc')) {
            return 'OK';
        }

        // Stop reason
        if (cmd === '?') {
            return this.stopSignal;
        }

        // Read all registers
        if (cmd === 'g') {
            const regValues = this.target.getRegisters();
            let hex = '';
            for (const reg of this.spec.registers) {
                hex += encodeRegHex(regValues[reg.name] ?? 0, reg.bytes);
            }
            return hex;
        }

        // Write all registers
        if (cmd.startsWith('G')) {
            const hex = cmd.slice(1);
            const expectedLen = this.spec.registers.reduce((sum, r) => sum + r.bytes * 2, 0);
            if (hex.length < expectedLen) {
                return 'E01';
            }
            let offset = 0;
            for (const reg of this.spec.registers) {
                const width = reg.bytes * 2;
                const val = decodeRegHex(hex.slice(offset, offset + width), reg.bytes);
                if (Number.isNaN(val)) return 'E01';
                this.target.setRegister(reg.name, val);
                offset += width;
            }
            return 'OK';
        }

        // Read single register: p<hexIdx>
        if (cmd.startsWith('p')) {
            const idx = parseInt(cmd.slice(1), 16);
            if (!Number.isInteger(idx) || idx < 0 || idx >= this.spec.registers.length) {
                return 'E01';
            }
            const reg = this.spec.registers[idx];
            const regValues = this.target.getRegisters();
            return encodeRegHex(regValues[reg.name] ?? 0, reg.bytes);
        }

        // Write single register: P<hexIdx>=<hexVal>
        if (cmd.startsWith('P')) {
            const eqIdx = cmd.indexOf('=');
            if (eqIdx === -1) return 'E01';
            const idx = parseInt(cmd.slice(1, eqIdx), 16);
            if (!Number.isInteger(idx) || idx < 0 || idx >= this.spec.registers.length) {
                return 'E01';
            }
            const reg = this.spec.registers[idx];
            const valHex = cmd.slice(eqIdx + 1);
            const val = decodeRegHex(valHex, reg.bytes);
            if (Number.isNaN(val)) return 'E01';
            this.target.setRegister(reg.name, val);
            return 'OK';
        }

        // Read memory: m<addr>,<len>
        if (cmd.startsWith('m')) {
            const commaIdx = cmd.indexOf(',');
            if (commaIdx === -1) return 'E01';
            const addr = parseInt(cmd.slice(1, commaIdx), 16);
            const len = parseInt(cmd.slice(commaIdx + 1), 16);
            if (!Number.isFinite(addr) || !Number.isFinite(len) || len < 0) {
                return 'E01';
            }
            const bytes = this.target.readMemory(addr >>> 0, len);
            return encodeBytesHex(bytes);
        }

        // Write memory: M<addr>,<len>:<hex>
        if (cmd.startsWith('M')) {
            const commaIdx = cmd.indexOf(',');
            const colonIdx = cmd.indexOf(':');
            if (commaIdx === -1 || colonIdx === -1 || colonIdx < commaIdx) {
                return 'E01';
            }
            const addr = parseInt(cmd.slice(1, commaIdx), 16);
            const len = parseInt(cmd.slice(commaIdx + 1, colonIdx), 16);
            const bytes = decodeBytesHex(cmd.slice(colonIdx + 1));
            if (!Number.isFinite(addr) || !Number.isFinite(len) || !bytes || bytes.length !== len) {
                return 'E01';
            }
            this.target.writeMemory(addr >>> 0, bytes);
            return 'OK';
        }

        // Insert software breakpoint: Z0,<addr>,<kind>
        if (cmd.startsWith('Z0,')) {
            const parts = cmd.slice(3).split(',');
            const addr = parseInt(parts[0], 16);
            const kind = parts.length > 1 ? parseInt(parts[1], 16) : this.spec.stepSize;
            if (!Number.isFinite(addr)) return 'E01';
            this.target.addBreakpoint(addr >>> 0, kind);
            return 'OK';
        }

        // Remove software breakpoint: z0,<addr>,<kind>
        if (cmd.startsWith('z0,')) {
            const parts = cmd.slice(3).split(',');
            const addr = parseInt(parts[0], 16);
            const kind = parts.length > 1 ? parseInt(parts[1], 16) : this.spec.stepSize;
            if (!Number.isFinite(addr)) return 'E01';
            this.target.removeBreakpoint(addr >>> 0, kind);
            return 'OK';
        }

        // Single step: s or s<addr>
        if (cmd === 's' || /^s[0-9a-fA-F]+$/.test(cmd)) {
            if (cmd.length > 1) {
                const addr = parseInt(cmd.slice(1), 16);
                if (Number.isFinite(addr)) {
                    this.target.setRegister(this.spec.pcRegister, addr >>> 0);
                }
            }
            this.target.step();
            this.stopSignal = 'S05';
            return this.stopSignal;
        }

        // Continue: c or c<addr>
        if (cmd === 'c' || /^c[0-9a-fA-F]+$/.test(cmd)) {
            if (cmd.length > 1) {
                const addr = parseInt(cmd.slice(1), 16);
                if (Number.isFinite(addr)) {
                    this.target.setRegister(this.spec.pcRegister, addr >>> 0);
                }
            }
            const result = this.target.continueUntilBreak();
            this.stopSignal = (result && typeof result.stopReply === 'string') ? result.stopReply : 'S05';
            return this.stopSignal;
        }

        // Detach: D or D;<pid>
        if (cmd === 'D' || cmd.startsWith('D;')) {
            this.detached = true;
            return 'OK';
        }

        // Kill: k
        if (cmd === 'k') {
            if (typeof this.target.halt === 'function') {
                this.target.halt();
            }
            this.killed = true;
            return null;
        }

        // Unsupported command -> empty response packet ($#00)
        return '';
    }

    /**
     * Feed raw incoming stream bytes/string into the RSP session.
     * @param {string|Uint8Array} chunk
     * @returns {{ out: string, responses: string[], detached: boolean, killed: boolean }}
     */
    feed (chunk) {
        this._rxBuffer += toLatin1(chunk);
        const {events, rest} = rspParseStream(this._rxBuffer);
        this._rxBuffer = rest;

        let out = '';
        const responses = [];

        for (const ev of events) {
            if (ev.type === 'ack') {
                continue;
            }
            if (ev.type === 'nack') {
                if (this.lastPacket) {
                    out += this.lastPacket;
                }
                continue;
            }
            if (ev.type === 'interrupt') {
                if (typeof this.target.halt === 'function') {
                    this.target.halt();
                }
                this.stopSignal = 'S02';
                const pkt = rspEncodePacket(this.stopSignal);
                this.lastPacket = pkt;
                out += pkt;
                responses.push(this.stopSignal);
                continue;
            }
            if (ev.type === 'packet') {
                if (!ev.valid) {
                    if (!this.noAckMode) {
                        out += '-';
                    }
                    continue;
                }
                const ackBefore = !this.noAckMode;
                if (ackBefore) {
                    out += '+';
                }
                const reply = this.handlePacket(ev.payload);
                if (reply !== null) {
                    const pkt = rspEncodePacket(reply);
                    this.lastPacket = pkt;
                    out += pkt;
                    responses.push(reply);
                }
            }
        }

        return {
            out,
            responses,
            detached: this.detached,
            killed: this.killed
        };
    }
}
