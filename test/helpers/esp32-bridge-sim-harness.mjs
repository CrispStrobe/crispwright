// SPDX-License-Identifier: BSD-3-Clause
/**
 * Offline ESP32 bridge simulation harness (`Esp32BridgeSimHarness`) and
 * minimal Xtensa ELF32 firmware fixture builder (`buildMinimalXtensaElfFixture`).
 *
 * Boots a real minimal Xtensa ELF32 image inside the bundled zero-JIT
 * `overlay/scratch-gui/static/esp32sim/esp32sim.wasm` (verifying `env.host_log`
 * is the sole Wasm import), executes real CPU step cycles, and bridges
 * `Esp32SimBridge` radio events (`ble:adv`, `ble:gatt`, `btc:rfcomm`,
 * `nrf24:tx`, `ir:tx`) over an `air.js`-compatible virtual RF medium so
 * virtual LEGO LWP3/EV3 hubs, nRF24L01+/XN297 receivers, and Power Functions
 * 38 kHz IR receivers can exchange protocol-accurate packets offline in CI.
 *
 * DOM-free ESM, zero external dependencies, strictly zero network calls.
 */

import {
    Esp32SimBridge,
    DEFAULT_ESP32SIM_WASM_URL,
    BRICKWRIGHT_NUS,
    BT_RX_TAG,
    LE_HANDLE_MIN,
    BREDR_HANDLE_MIN,
    L2CAP_CID_ATT,
    buildBleAdStructures,
    encodeMouldKingAdv,
    parseBtAddr,
    formatBtAddr
} from '../../overlay/scratch-gui/src/lib/esp32sim-bridge.js';

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

// ---------------------------------------------------------------------------
// Wire-format constants matching CrispWright ESP32 bridge C11 core
// (`bw_bridge_ev3.h`, `bw_bridge_pf.h`, `bw_bridge_rf24.h`)
// ---------------------------------------------------------------------------

/** ELF32 constants for Xtensa LX6 (classic ESP32). */
export const ELF32_EM_XTENSA = 94;
export const ESP32_ROM_RESET_VECTOR = 0x40000400;
export const ESP32_UART0_FIFO_REG = 0x3ff40000;

/** BLE GATT envelope magic bytes for PF-IR and 2.4 GHz RF bridge packets. */
export const BW_PF_BLE_MAGIC = 0xa5;
export const BW_RF24_BLE_MAGIC = 0xb5;

/** 2.4 GHz RF sub-commands (`bw_rf24_subcmd_t`). */
export const BW_RF24_SUBCMD = Object.freeze({
    MK4_CONNECT: 0x01,
    MK4_CHANNELS: 0x02,
    MK6_CONNECT: 0x03,
    MK6_CHANNELS: 0x04,
    RAW_BLE_ADV: 0x10,
    XN297_TX: 0x20,
    XN297_RX: 0x21,
    XN297_TX_NOACK: 0x22
});

/** LEGO Power Functions RC v1.20 Escape=0 modes (`bw_pf_mode_t`). */
export const BW_PF_MODE = Object.freeze({
    EXTENDED: 0x0,
    COMBO_DIRECT: 0x1,
    SINGLE_PWM_A: 0x4,
    SINGLE_PWM_B: 0x5,
    SINGLE_CST_A: 0x6,
    SINGLE_CST_B: 0x7
});

/** LEGO Wireless Protocol 3.0 (LWP3) message types used in bridge tests. */
export const LWP3_MSG = Object.freeze({
    HUB_PROPERTIES: 0x01,
    PORT_OUTPUT_COMMAND: 0x81,
    PORT_OUTPUT_FEEDBACK: 0x82
});

/** EV3 direct command / reply type bytes (`bw_bridge_ev3`). */
export const EV3_CMD_TYPE = Object.freeze({
    DIRECT_COMMAND_REPLY: 0x00,
    DIRECT_REPLY_OK: 0x02,
    DIRECT_REPLY_ERROR: 0x04
});

// ---------------------------------------------------------------------------
// Byte helpers
// ---------------------------------------------------------------------------

function toBytes (input) {
    if (input == null) return new Uint8Array(0);
    if (input instanceof Uint8Array) return input;
    if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    return Uint8Array.from(input);
}

function bytesEqual (a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// ---------------------------------------------------------------------------
// 1. Minimal Xtensa ELF32 firmware fixture builder
// ---------------------------------------------------------------------------

/**
 * Build a deterministic, valid Xtensa ELF32 (`EM_XTENSA = 94`, little-endian)
 * with a `PT_LOAD` program header at `entry` (default `0x40000400`, classic
 * ESP32 reset vector) and a minimal Xtensa LX6 instruction stream:
 *
 *   - `j +4` over an aligned 32-bit literal (`0x3FF40000`, UART0 FIFO)
 *   - `l32r a2, literal`
 *   - For each byte in `banner`: `movi a3, byte` + `s32i.n a3, a2, 0`
 *   - Idle loop: `nop.n` + `j -6`
 *
 * `esp32sim.wasm` parses, loads, and executes this ELF32 cleanly with zero
 * traps and emits the banner over UART0 (`esp32sim_bw_uart_tx_take`).
 *
 * @param {object} [options]
 * @param {string} [options.banner='BW-BRIDGE\n'] ASCII boot banner written to UART0
 * @param {number} [options.entry=ESP32_ROM_RESET_VECTOR] Entry/load virtual address
 * @returns {Uint8Array}
 */
export function buildMinimalXtensaElfFixture ({
    banner = 'BW-BRIDGE\n',
    entry = ESP32_ROM_RESET_VECTOR
} = {}) {
    const bannerBytes = textEncoder.encode(banner);

    // Emit Xtensa little-endian machine code:
    //   +0x00: j +4            -> 0x06 0x01 0x00 (jumps to +0x08)
    //   +0x03: pad             -> 0x00
    //   +0x04: .word UART0_REG -> 0x00 0x00 0xF4 0x3F
    //   +0x08: l32r a2, -4     -> 0x21 0xFF 0xFF
    //   for each byte b:
    //          movi a3, b      -> 0x32 0xA0 b
    //          s32i.n a3,a2,0  -> 0x39 0x02
    //   loop:  nop.n           -> 0x3D 0xF0
    //          j -6            -> 0x86 0xFE 0xFF (PC + 4 - 6 = PC - 2 -> nop.n)
    const code = [
        0x06, 0x01, 0x00,
        0x00,
        ESP32_UART0_FIFO_REG & 0xff,
        (ESP32_UART0_FIFO_REG >>> 8) & 0xff,
        (ESP32_UART0_FIFO_REG >>> 16) & 0xff,
        (ESP32_UART0_FIFO_REG >>> 24) & 0xff,
        0x21, 0xff, 0xff
    ];

    for (const b of bannerBytes) {
        code.push(0x32, 0xa0, b & 0xff); // movi a3, imm8
        code.push(0x39, 0x02);           // s32i.n a3, a2, 0
    }

    code.push(0x3d, 0xf0);       // nop.n
    code.push(0x86, 0xfe, 0xff); // j -6 -> loops back to nop.n

    while (code.length % 4 !== 0) code.push(0x00);

    const ehdrSize = 52;
    const phdrSize = 32;
    const codeOffset = ehdrSize + phdrSize; // 84
    const elf = new Uint8Array(codeOffset + code.length);
    const dv = new DataView(elf.buffer);

    // ELF32 header (little-endian, EM_XTENSA = 94)
    elf.set([0x7f, 0x45, 0x4c, 0x46, 1, 1, 1, 0], 0);
    dv.setUint16(16, 2, true);               // e_type = ET_EXEC
    dv.setUint16(18, ELF32_EM_XTENSA, true); // e_machine = EM_XTENSA (94)
    dv.setUint32(20, 1, true);               // e_version = EV_CURRENT
    dv.setUint32(24, entry >>> 0, true);     // e_entry
    dv.setUint32(28, ehdrSize, true);        // e_phoff
    dv.setUint32(32, 0, true);               // e_shoff
    dv.setUint32(36, 0, true);               // e_flags
    dv.setUint16(40, ehdrSize, true);        // e_ehsize
    dv.setUint16(42, phdrSize, true);        // e_phentsize
    dv.setUint16(44, 1, true);               // e_phnum

    // Single PT_LOAD program header
    dv.setUint32(ehdrSize + 0, 1, true);            // p_type = PT_LOAD
    dv.setUint32(ehdrSize + 4, codeOffset, true);   // p_offset
    dv.setUint32(ehdrSize + 8, entry >>> 0, true);  // p_vaddr
    dv.setUint32(ehdrSize + 12, entry >>> 0, true); // p_paddr
    dv.setUint32(ehdrSize + 16, code.length, true); // p_filesz
    dv.setUint32(ehdrSize + 20, code.length, true); // p_memsz
    dv.setUint32(ehdrSize + 24, 5, true);           // p_flags = PF_R | PF_X
    dv.setUint32(ehdrSize + 28, 4, true);           // p_align

    elf.set(code, codeOffset);
    return elf;
}

// ---------------------------------------------------------------------------
// 2. Scoped `air.js`-compatible virtual RF medium
// ---------------------------------------------------------------------------

/**
 * Create an isolated, `bw-board/src/air.js`-compatible shared-medium bus.
 * Implements `{ joinAir, leaveAir, airOthers, airFind, airSend, resetAir }`
 * with identical membership & delivery semantics so tests remain 100%
 * deterministic and isolated without cross-test contamination.
 */
export function createVirtualAirBus () {
    const spaces = new Map();

    function joinAir (space, member) {
        if (!spaces.has(space)) spaces.set(space, new Set());
        spaces.get(space).add(member);
        member._space = space;
        return member;
    }

    function leaveAir (member) {
        const set = spaces.get(member._space);
        if (set) set.delete(member);
    }

    function airOthers (member) {
        const set = spaces.get(member._space);
        if (!set) return [];
        return [...set].filter(m => m !== member);
    }

    function airFind (member, addr) {
        return airOthers(member).find(m => m.addr() === addr) || null;
    }

    function airSend (member, payload, toAddr = null) {
        let count = 0;
        for (const other of airOthers(member)) {
            if (toAddr !== null && other.addr() !== toAddr) continue;
            other.deliver(payload, member.addr());
            count++;
        }
        return count;
    }

    function resetAir (space) {
        if (space === undefined) spaces.clear();
        else spaces.delete(space);
    }

    return {joinAir, leaveAir, airOthers, airFind, airSend, resetAir};
}

// ---------------------------------------------------------------------------
// 3. Bridge protocol codecs (LWP3, EV3, nRF24L01+/XN297, Power Functions IR)
// ---------------------------------------------------------------------------

/** Build an LWP3 Hub Properties request (`[0x05, 0x00, 0x01, propertyId, operation]`). */
export function encodeLwp3HubPropertyRequest (propertyId = 0x06, operation = 0x05) {
    return new Uint8Array([0x05, 0x00, LWP3_MSG.HUB_PROPERTIES, propertyId & 0xff, operation & 0xff]);
}

/** Build an LWP3 Port Output StartPower command (`[0x08, 0x00, 0x81, port, 0x11, 0x51, 0x00, power]`). */
export function encodeLwp3PortOutputCommand (port = 0x00, power = 50) {
    return new Uint8Array([
        0x08, 0x00, LWP3_MSG.PORT_OUTPUT_COMMAND,
        port & 0xff, 0x11, 0x51, 0x00, power & 0xff
    ]);
}

/** Build a length-prefixed EV3 direct command (`uint16le len + cnt + 0x00 + payload`). */
export function encodeEv3DirectCommand (counter = 1, payload = [0x00, 0x00, 0x94, 0x01]) {
    const body = toBytes(payload);
    const frameLen = 3 + body.length;
    const out = new Uint8Array(2 + frameLen);
    out[0] = frameLen & 0xff;
    out[1] = (frameLen >> 8) & 0xff;
    out[2] = counter & 0xff;
    out[3] = (counter >> 8) & 0xff;
    out[4] = EV3_CMD_TYPE.DIRECT_COMMAND_REPLY;
    out.set(body, 5);
    return out;
}

/** Decode a length-prefixed EV3 direct command or reply frame. */
export function decodeEv3Frame (raw) {
    const b = toBytes(raw);
    if (b.length < 5) return {valid: false, raw: b};
    const length = b[0] | (b[1] << 8);
    if (b.length !== length + 2) return {valid: false, length, raw: b};
    return {
        valid: true,
        length,
        counter: b[2] | (b[3] << 8),
        type: b[4],
        payload: b.slice(5)
    };
}

/** Build a 2.4 GHz nRF24L01+/XN297 bridge TX envelope (`[0xB5, subcmd, bodyLen, rfCh, addr(5B), payload...]`). */
export function encodeNrf24TxFrame ({rfChannel, address, payload, noAck = false}) {
    const addr = toBytes(address);
    if (addr.length !== 5) throw new RangeError(`nRF24 address must be 5 bytes, got ${addr.length}`);
    const data = toBytes(payload);
    const bodyLen = 1 + 5 + data.length;
    const out = new Uint8Array(3 + bodyLen);
    out[0] = BW_RF24_BLE_MAGIC;
    out[1] = noAck ? BW_RF24_SUBCMD.XN297_TX_NOACK : BW_RF24_SUBCMD.XN297_TX;
    out[2] = bodyLen & 0xff;
    out[3] = rfChannel & 0x7f;
    out.set(addr, 4);
    out.set(data, 9);
    return out;
}

/** Build a 2.4 GHz nRF24L01+/XN297 RX / auto-ACK envelope (`[0xB5, 0x21, bodyLen, rfCh, addr(5B), payload...]`). */
export function encodeNrf24AckFrame ({rfChannel, address, payload}) {
    const addr = toBytes(address);
    if (addr.length !== 5) throw new RangeError(`nRF24 address must be 5 bytes, got ${addr.length}`);
    const data = toBytes(payload);
    const bodyLen = 1 + 5 + data.length;
    const out = new Uint8Array(3 + bodyLen);
    out[0] = BW_RF24_BLE_MAGIC;
    out[1] = BW_RF24_SUBCMD.XN297_RX;
    out[2] = bodyLen & 0xff;
    out[3] = rfChannel & 0x7f;
    out.set(addr, 4);
    out.set(data, 9);
    return out;
}

/** Decode a 2.4 GHz nRF24L01+/XN297 bridge envelope (`0xB5`). */
export function decodeNrf24Frame (raw) {
    const b = toBytes(raw);
    if (b.length < 9 || b[0] !== BW_RF24_BLE_MAGIC) {
        return {valid: false, raw: b};
    }
    const subcmd = b[1];
    const bodyLen = b[2];
    if (bodyLen < 6 || b.length < 3 + bodyLen) {
        return {valid: false, subcmd, raw: b};
    }
    const rfChannel = b[3] & 0x7f;
    const address = b.slice(4, 9);
    const payload = b.slice(9, 3 + bodyLen);
    return {
        valid: true,
        subcmd,
        isAck: subcmd === BW_RF24_SUBCMD.XN297_RX,
        noAck: subcmd === BW_RF24_SUBCMD.XN297_TX_NOACK,
        rfChannel,
        address,
        payload
    };
}

/** Pack a LEGO Power Functions RC v1.20 Combo PWM 16-bit word (Escape=1) into a 4-byte `0xA5` bridge frame. */
export function encodePfComboPwm (channel, pwmA, pwmB, {repeats = 5, address = false} = {}) {
    const n1 = (address ? 0x08 : 0x00) | 0x04 | (channel & 0x03);
    const n2 = pwmB & 0x0f;
    const n3 = pwmA & 0x0f;
    const lrc = (0x0f ^ n1 ^ n2 ^ n3) & 0x0f;
    const word = (n1 << 12) | (n2 << 8) | (n3 << 4) | lrc;
    return new Uint8Array([BW_PF_BLE_MAGIC, repeats & 0xff, (word >> 8) & 0xff, word & 0xff]);
}

/** Pack a LEGO Power Functions RC v1.20 Single Output PWM 16-bit word (Escape=0) into a 4-byte `0xA5` bridge frame. */
export function encodePfSinglePwm (channel, output, pwm, {repeats = 5, toggle = false, address = false} = {}) {
    const n1 = (toggle ? 0x08 : 0x00) | (channel & 0x03);
    const mode = output ? BW_PF_MODE.SINGLE_PWM_B : BW_PF_MODE.SINGLE_PWM_A;
    const n2 = (address ? 0x08 : 0x00) | (mode & 0x07);
    const n3 = pwm & 0x0f;
    const lrc = (0x0f ^ n1 ^ n2 ^ n3) & 0x0f;
    const word = (n1 << 12) | (n2 << 8) | (n3 << 4) | lrc;
    return new Uint8Array([BW_PF_BLE_MAGIC, repeats & 0xff, (word >> 8) & 0xff, word & 0xff]);
}

/** Decode and LRC-verify a 4-byte Power Functions RC v1.20 bridge frame (`[0xA5, repeats, word_hi, word_lo]`). */
export function decodePfIrFrame (raw) {
    const b = toBytes(raw);
    if (b.length !== 4 || b[0] !== BW_PF_BLE_MAGIC) {
        return {valid: false, raw: b};
    }
    const repeats = b[1];
    const word = (b[2] << 8) | b[3];
    const n1 = (word >> 12) & 0x0f;
    const n2 = (word >> 8) & 0x0f;
    const n3 = (word >> 4) & 0x0f;
    const lrc = word & 0x0f;
    const expectedLrc = (0x0f ^ n1 ^ n2 ^ n3) & 0x0f;
    if (lrc !== expectedLrc) {
        return {valid: false, word, lrc, expectedLrc, raw: b};
    }
    const escape = Boolean(n1 & 0x04);
    return {
        valid: true,
        repeats,
        word,
        channel: n1 & 0x03,
        escape,
        toggle: escape ? false : Boolean(n1 & 0x08),
        address: escape ? Boolean(n1 & 0x08) : Boolean(n2 & 0x08),
        mode: escape ? null : (n2 & 0x07),
        data: escape ? null : n3,
        pwmA: escape ? n3 : ((n2 & 0x07) === BW_PF_MODE.SINGLE_PWM_A ? n3 : null),
        pwmB: escape ? n2 : ((n2 & 0x07) === BW_PF_MODE.SINGLE_PWM_B ? n3 : null),
        lrc
    };
}

// ---------------------------------------------------------------------------
// 4. Virtual RF peers (LEGO LWP3/EV3 Hub, nRF24L01+ Receiver, PF IR Receiver)
// ---------------------------------------------------------------------------

/**
 * Virtual LEGO hub attached to `ble:adv`, `ble:gatt`, and `btc:rfcomm` on the
 * virtual `air.js` medium. Responds to LWP3 commands over BLE GATT ATT PDUs
 * and EV3 direct commands over Classic BT RFCOMM.
 */
export class VirtualLegoHubPeer {
    constructor ({addr = '00:16:53:40:10:01', band = '', batteryPercent = 95, airBus = null} = {}) {
        this.addr = formatBtAddr(parseBtAddr(addr));
        this.band = band;
        this.batteryPercent = batteryPercent;
        this.advertisements = [];
        this.gattCommands = [];
        this.rfcommCommands = [];
        this.repliesSent = [];
        this._airBus = null;
        this._members = [];
        if (airBus) this.attach(airBus);
    }

    _space (base) {
        return this.band ? `${base}:${this.band}` : base;
    }

    attach (airBus) {
        this.detach();
        this._airBus = airBus;
        const advMember = airBus.joinAir(this._space('ble:adv'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => {
                this.advertisements.push({fromAddr, pkt});
            }
        });
        const gattMember = airBus.joinAir(this._space('ble:gatt'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => this._onGatt(pkt, fromAddr, gattMember)
        });
        const rfcommMember = airBus.joinAir(this._space('btc:rfcomm'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => this._onRfcomm(pkt, fromAddr, rfcommMember)
        });
        this._members = [advMember, gattMember, rfcommMember];
        return this;
    }

    detach () {
        if (this._airBus && typeof this._airBus.leaveAir === 'function') {
            for (const m of this._members) this._airBus.leaveAir(m);
        }
        this._members = [];
        this._airBus = null;
    }

    _onGatt (pkt, fromAddr, member) {
        if (!pkt || pkt.type !== 'gatt-att') return;
        const pdu = toBytes(pkt.pdu);
        if (pdu.length < 4) return;
        const attOpcode = pdu[0];
        const attrHandle = pdu[1] | (pdu[2] << 8);
        const value = pdu.slice(3);
        this.gattCommands.push({fromAddr, handle: pkt.handle, attOpcode, attrHandle, value});

        // Handle LWP3 messages inside ATT Write Command (0x52) or Write Request (0x12)
        if ((attOpcode === 0x52 || attOpcode === 0x12) && value.length >= 3 && value[1] === 0x00) {
            const msgType = value[2];
            let lwpReply = null;
            if (msgType === LWP3_MSG.HUB_PROPERTIES && value.length >= 5 && value[4] === 0x05) {
                const propId = value[3];
                const propVal = propId === 0x06 ? this.batteryPercent : 0x01;
                lwpReply = new Uint8Array([0x06, 0x00, LWP3_MSG.HUB_PROPERTIES, propId, 0x06, propVal & 0xff]);
            } else if (msgType === LWP3_MSG.PORT_OUTPUT_COMMAND && value.length >= 4) {
                const port = value[3];
                lwpReply = new Uint8Array([0x05, 0x00, LWP3_MSG.PORT_OUTPUT_FEEDBACK, port, 0x0a]);
            }
            if (lwpReply && this._airBus) {
                // ATT Handle Value Notification (0x1b) on handle + 1 (TX characteristic)
                const notifyHandle = attrHandle + 1;
                const notifyPdu = new Uint8Array(3 + lwpReply.length);
                notifyPdu[0] = 0x1b;
                notifyPdu[1] = notifyHandle & 0xff;
                notifyPdu[2] = (notifyHandle >> 8) & 0xff;
                notifyPdu.set(lwpReply, 3);
                const replyPkt = {
                    type: 'gatt-att',
                    handle: pkt.handle ?? LE_HANDLE_MIN,
                    cid: pkt.cid ?? L2CAP_CID_ATT,
                    pdu: notifyPdu,
                    lwp3: lwpReply
                };
                this.repliesSent.push({transport: 'ble:gatt', toAddr: fromAddr, payload: lwpReply});
                this._airBus.airSend(member, replyPkt, fromAddr);
            }
        }
    }

    _onRfcomm (pkt, fromAddr, member) {
        if (!pkt || pkt.type !== 'bredr-l2cap') return;
        const frame = toBytes(pkt.pdu);
        const decoded = decodeEv3Frame(frame);
        this.rfcommCommands.push({fromAddr, handle: pkt.handle, cid: pkt.cid, frame, decoded});

        if (decoded.valid && decoded.type === EV3_CMD_TYPE.DIRECT_COMMAND_REPLY && this._airBus) {
            // Reply with EV3 DIRECT_REPLY_OK (0x02) + echoed counter + 4 sensor bytes
            const replyBody = new Uint8Array([
                decoded.counter & 0xff,
                (decoded.counter >> 8) & 0xff,
                EV3_CMD_TYPE.DIRECT_REPLY_OK,
                0x41, 0x42, 0x43, 0x44
            ]);
            const out = new Uint8Array(2 + replyBody.length);
            out[0] = replyBody.length & 0xff;
            out[1] = (replyBody.length >> 8) & 0xff;
            out.set(replyBody, 2);
            this.repliesSent.push({transport: 'btc:rfcomm', toAddr: fromAddr, payload: out});
            this._airBus.airSend(member, {
                type: 'bredr-l2cap',
                handle: pkt.handle ?? BREDR_HANDLE_MIN,
                cid: pkt.cid ?? 0x40,
                pdu: out
            }, fromAddr);
        }
    }
}

/**
 * Virtual nRF24L01+ / XN297 2.4 GHz receiver attached to `nrf24:tx` on the
 * virtual `air.js` medium. Filters by RF channel and 5-byte pipe address and
 * transmits an auto-ACK frame (`0xB5 0x21 ...`) unless `noAck` is set.
 */
export class VirtualNrf24ReceiverPeer {
    constructor ({
        addr = 'NRF24-RX-1',
        band = '',
        rfChannel = 42,
        pipeAddress = [0xe7, 0xe7, 0xe7, 0xe7, 0xe7],
        onPacket = null,
        airBus = null
    } = {}) {
        this.addr = addr;
        this.band = band;
        this.rfChannel = rfChannel & 0x7f;
        this.pipeAddress = toBytes(pipeAddress);
        if (this.pipeAddress.length !== 5) {
            throw new RangeError(`nRF24 pipeAddress must be 5 bytes, got ${this.pipeAddress.length}`);
        }
        this.onPacket = onPacket;
        this.received = [];
        this.acksSent = [];
        this._airBus = null;
        this._member = null;
        if (airBus) this.attach(airBus);
    }

    _space (base) {
        return this.band ? `${base}:${this.band}` : base;
    }

    attach (airBus) {
        this.detach();
        this._airBus = airBus;
        this._member = airBus.joinAir(this._space('nrf24:tx'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => this._onPacket(pkt, fromAddr)
        });
        return this;
    }

    detach () {
        if (this._airBus && this._member && typeof this._airBus.leaveAir === 'function') {
            this._airBus.leaveAir(this._member);
        }
        this._member = null;
        this._airBus = null;
    }

    _onPacket (pkt, fromAddr) {
        if (!pkt || pkt.type !== 'nrf24-tx') return;
        const decoded = decodeNrf24Frame(pkt.frame);
        if (!decoded.valid || decoded.isAck) return;
        if (decoded.rfChannel !== this.rfChannel) return;
        if (!bytesEqual(decoded.address, this.pipeAddress)) return;

        this.received.push({fromAddr, ...decoded});
        if (decoded.noAck || !this._airBus) return;

        const ackPayload = typeof this.onPacket === 'function'
            ? toBytes(this.onPacket(decoded.payload, decoded))
            : new Uint8Array([0xac, ...decoded.payload]);
        const ackFrame = encodeNrf24AckFrame({
            rfChannel: this.rfChannel,
            address: this.pipeAddress,
            payload: ackPayload
        });
        this.acksSent.push({toAddr: fromAddr, rfChannel: this.rfChannel, payload: ackPayload, frame: ackFrame});
        this._airBus.airSend(this._member, {
            type: 'nrf24-ack',
            rfChannel: this.rfChannel,
            address: this.pipeAddress,
            payload: ackPayload,
            frame: ackFrame
        }, fromAddr);
    }
}

/**
 * Virtual LEGO Power Functions RC v1.20 38 kHz IR receiver attached to `ir:tx`
 * on the virtual `air.js` medium. Decodes and LRC-verifies `[0xA5, repeats, hi, lo]`
 * frames and records decoded channel + motor commands.
 */
export class VirtualPfIrReceiverPeer {
    constructor ({addr = 'PF-IR-RX-1', band = '', channelFilter = null, airBus = null} = {}) {
        this.addr = addr;
        this.band = band;
        this.channelFilter = channelFilter;
        this.received = [];
        this._airBus = null;
        this._member = null;
        if (airBus) this.attach(airBus);
    }

    _space (base) {
        return this.band ? `${base}:${this.band}` : base;
    }

    attach (airBus) {
        this.detach();
        this._airBus = airBus;
        this._member = airBus.joinAir(this._space('ir:tx'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => this._onIrFrame(pkt, fromAddr)
        });
        return this;
    }

    detach () {
        if (this._airBus && this._member && typeof this._airBus.leaveAir === 'function') {
            this._airBus.leaveAir(this._member);
        }
        this._member = null;
        this._airBus = null;
    }

    _onIrFrame (pkt, fromAddr) {
        if (!pkt || pkt.type !== 'ir-tx') return;
        const decoded = decodePfIrFrame(pkt.frame);
        if (!decoded.valid) return;
        if (this.channelFilter !== null && decoded.channel !== this.channelFilter) return;
        this.received.push({fromAddr, ...decoded});
    }
}

// ---------------------------------------------------------------------------
// 5. Esp32BridgeSimHarness
// ---------------------------------------------------------------------------

/**
 * End-to-end offline ESP32 bridge simulation harness.
 *
 * Instantiates the real bundled zero-JIT `esp32sim.wasm` via `Esp32SimBridge`,
 * loads and steps a real Xtensa ELF32 firmware image, bridges `ble:adv`,
 * `ble:gatt`, `btc:rfcomm`, `nrf24:tx`, and `ir:tx` packets onto an
 * `air.js`-compatible virtual RF medium, and exposes clean CI diagnostics.
 */
export class Esp32BridgeSimHarness {
    /**
     * @param {object} [options]
     * @param {string|Uint8Array} [options.addr='02:53:49:00:00:01'] Bridge BT MAC address
     * @param {string} [options.band=''] Optional air-bus band suffix for isolation
     * @param {object} [options.airBus] Optional `air.js`-compatible bus (defaults to a fresh scoped bus)
     * @param {function} [options.onLog] Optional `env.host_log` listener
     * @param {boolean} [options.requireNonJit=true] Enforce sole `env.host_log` import
     */
    constructor ({
        addr = '02:53:49:00:00:01',
        band = '',
        airBus = null,
        onLog = null,
        requireNonJit = true
    } = {}) {
        this.addr = formatBtAddr(parseBtAddr(addr));
        this.band = band;
        this.airBus = airBus || createVirtualAirBus();
        this.onLog = onLog;
        this.requireNonJit = requireNonJit;

        this.bridge = null;
        this.wasmImports = [];
        this.stepsExecuted = 0;
        this.totalCycles = 0;
        this.instructionsExecuted = 0;
        this.uartLines = [];
        this.airPackets = [];
        this.hubReplies = [];
        this.nrf24Frames = [];
        this.irFrames = [];

        this._uartPartial = '';
        this._extraAirMembers = [];
        this._disposed = false;
    }

    _space (base) {
        return this.band ? `${base}:${this.band}` : base;
    }

    /**
     * Compile & verify `esp32sim.wasm` (zero JIT imports — only `env.host_log`),
     * instantiate `Esp32SimBridge`, load the Xtensa ELF32 fixture, and attach
     * all five virtual radio spaces (`ble:adv`, `ble:gatt`, `btc:rfcomm`,
     * `nrf24:tx`, `ir:tx`).
     */
    async init ({
        wasmBytes = null,
        wasmUrl = DEFAULT_ESP32SIM_WASM_URL,
        loadBytes = null,
        firmware = null,
        banner = 'BW-BRIDGE\n',
        board = 'esp32',
        flashMb = 4,
        psramMb = 0
    } = {}) {
        let bytes = wasmBytes ? toBytes(wasmBytes) : null;
        if (!bytes) {
            if (typeof loadBytes !== 'function') {
                throw new Error('Esp32BridgeSimHarness.init() requires wasmBytes or a loadBytes(url) loader');
            }
            bytes = toBytes(await loadBytes(wasmUrl));
        }

        const mod = await WebAssembly.compile(bytes);
        this.wasmImports = WebAssembly.Module.imports(mod).map(imp => ({
            module: imp.module,
            name: imp.name,
            kind: imp.kind
        }));
        if (this.requireNonJit) {
            const isOnlyHostLog = this.wasmImports.length === 1 &&
                this.wasmImports[0].module === 'env' &&
                this.wasmImports[0].name === 'host_log' &&
                this.wasmImports[0].kind === 'function';
            if (!isOnlyHostLog) {
                throw new Error(
                    `Expected sole Wasm import env.host_log (zero-JIT), got: ${JSON.stringify(this.wasmImports)}`
                );
            }
        }

        this.bridge = new Esp32SimBridge({
            addr: this.addr,
            band: this.band,
            airBus: this.airBus,
            onLog: this.onLog,
            requireNonJit: this.requireNonJit
        });
        await this.bridge.loadWasm(mod, {board, flashMb, psramMb, enableBoard: true});

        const elf = firmware ? toBytes(firmware) : buildMinimalXtensaElfFixture({banner});
        this.bridge.loadFirmware({rom: elf}, {enableBt: false, autoBoot: true, appDirect: false});

        // Join additional bridge air spaces (nrf24:tx, ir:tx) and listen for hub replies
        this._attachHarnessAirMembers();
        return this;
    }

    _attachHarnessAirMembers () {
        this._detachHarnessAirMembers();
        const gattReplyMember = this.airBus.joinAir(this._space('ble:gatt'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => {
                if (!pkt || pkt.type !== 'gatt-att') return;
                const pdu = toBytes(pkt.pdu);
                const payload = pdu.length > 3 ? pdu.slice(3) : pdu;
                this.hubReplies.push({
                    transport: 'ble:gatt',
                    fromAddr,
                    handle: pkt.handle,
                    pdu,
                    payload
                });
                this.airPackets.push({direction: 'rx', space: 'ble:gatt', fromAddr, pkt});
                // Mirror inbound GATT PDU into Esp32SimBridge if BT bridge is active
                if (this.bridge && this.bridge.btBridgeEnabled) {
                    this.bridge.injectBtFrame({
                        tag: BT_RX_TAG.BLE_DATA,
                        handle: pkt.handle ?? LE_HANDLE_MIN,
                        cid: pkt.cid ?? L2CAP_CID_ATT,
                        pdu
                    });
                }
            }
        });

        const rfcommReplyMember = this.airBus.joinAir(this._space('btc:rfcomm'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => {
                if (!pkt || pkt.type !== 'bredr-l2cap') return;
                const pdu = toBytes(pkt.pdu);
                this.hubReplies.push({
                    transport: 'btc:rfcomm',
                    fromAddr,
                    handle: pkt.handle,
                    pdu,
                    decoded: decodeEv3Frame(pdu)
                });
                this.airPackets.push({direction: 'rx', space: 'btc:rfcomm', fromAddr, pkt});
                if (this.bridge && this.bridge.btBridgeEnabled) {
                    this.bridge.injectBtFrame({
                        tag: BT_RX_TAG.BREDR_ACL,
                        handle: pkt.handle ?? BREDR_HANDLE_MIN,
                        cid: pkt.cid ?? 0x40,
                        pdu
                    });
                }
            }
        });

        const nrf24Member = this.airBus.joinAir(this._space('nrf24:tx'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => {
                if (!pkt || pkt.type !== 'nrf24-ack') return;
                const decoded = decodeNrf24Frame(pkt.frame);
                this.nrf24Frames.push({direction: 'rx-ack', fromAddr, ...decoded});
                this.airPackets.push({direction: 'rx', space: 'nrf24:tx', fromAddr, pkt});
            }
        });

        const irMember = this.airBus.joinAir(this._space('ir:tx'), {
            addr: () => this.addr,
            state: this,
            deliver: (pkt, fromAddr) => {
                this.airPackets.push({direction: 'rx', space: 'ir:tx', fromAddr, pkt});
            }
        });

        this._extraAirMembers = [gattReplyMember, rfcommReplyMember, nrf24Member, irMember];
    }

    _detachHarnessAirMembers () {
        if (this.airBus && typeof this.airBus.leaveAir === 'function') {
            for (const m of this._extraAirMembers) this.airBus.leaveAir(m);
        }
        this._extraAirMembers = [];
    }

    /** Execute one real Xtensa CPU slice inside `esp32sim.wasm` and collect UART/IO diagnostics. */
    step (cycles = 10000, unixMs = 1700000000000) {
        if (!this.bridge) throw new Error('Esp32BridgeSimHarness: call init() first');
        const slice = this.bridge.step(cycles, unixMs);
        this.stepsExecuted++;
        this.totalCycles = typeof this.bridge.wasm.esp32sim_cycles === 'function'
            ? Number(this.bridge.wasm.esp32sim_cycles(this.bridge.emuPtr))
            : this.bridge.totalCycles;
        this.instructionsExecuted = typeof this.bridge.wasm.esp32sim_insns === 'function'
            ? Number(this.bridge.wasm.esp32sim_insns(this.bridge.emuPtr))
            : this.instructionsExecuted;

        if (slice.uartTx.length > 0) {
            const bytes = Uint8Array.from(slice.uartTx.map(r => r.byte));
            this._uartPartial += textDecoder.decode(bytes);
            const parts = this._uartPartial.split(/\r?\n/);
            this._uartPartial = parts.pop() ?? '';
            for (const line of parts) {
                this.uartLines.push(line);
            }
        }
        return slice;
    }

    /** Execute multiple consecutive CPU slices inside `esp32sim.wasm`. */
    run (slices = 1, cyclesPerSlice = 10000, unixMs = 1700000000000) {
        let last = null;
        for (let i = 0; i < slices; i++) {
            last = this.step(cyclesPerSlice, unixMs + i);
        }
        return last;
    }

    /** Broadcast a BLE advertising frame (`ble:adv`) from the virtual ESP32 bridge. */
    advertiseBle ({localName = 'BW-EV3-0001', adv = null, scanResponse = null, mouldKing = null} = {}) {
        if (!this.bridge) throw new Error('Esp32BridgeSimHarness: call init() first');
        let advBytes;
        if (adv) {
            advBytes = toBytes(adv);
        } else if (mouldKing) {
            advBytes = encodeMouldKingAdv(mouldKing);
        } else {
            advBytes = buildBleAdStructures([
                {type: 0x01, data: [0x06]},
                {type: 0x09, data: textEncoder.encode(localName)}
            ], 31);
        }
        const rspBytes = scanResponse ? toBytes(scanResponse) : new Uint8Array(0);
        const [advMember] = this.bridge._airMembers;
        const pkt = {
            type: 'ble-adv',
            eventType: 0x00,
            addrType: 0,
            addr: this.bridge.localAddrBytes,
            rssi: -45,
            adv: advBytes,
            scanResponse: rspBytes,
            serviceUuid: BRICKWRIGHT_NUS.SERVICE_UUID
        };
        this.bridge.advertising = true;
        this.airPackets.push({direction: 'tx', space: 'ble:adv', toAddr: null, pkt});
        const delivered = this.airBus.airSend(advMember, pkt, null);
        return {delivered, pkt};
    }

    /** Send a BLE GATT ATT PDU (`ble:gatt`) to a virtual hub peer. */
    sendBleGattPdu ({
        peerAddr,
        handle = LE_HANDLE_MIN,
        cid = L2CAP_CID_ATT,
        attOpcode = 0x52,
        attrHandle = 0x0002,
        payload = null,
        pdu = null
    }) {
        if (!this.bridge) throw new Error('Esp32BridgeSimHarness: call init() first');
        const target = formatBtAddr(parseBtAddr(peerAddr));
        let attPdu;
        if (pdu) {
            attPdu = toBytes(pdu);
        } else {
            const val = toBytes(payload);
            attPdu = new Uint8Array(3 + val.length);
            attPdu[0] = attOpcode & 0xff;
            attPdu[1] = attrHandle & 0xff;
            attPdu[2] = (attrHandle >> 8) & 0xff;
            attPdu.set(val, 3);
        }
        const [, gattMember] = this.bridge._airMembers;
        const pkt = {type: 'gatt-att', handle, cid, pdu: attPdu};
        this.airPackets.push({direction: 'tx', space: 'ble:gatt', toAddr: target, pkt});
        const delivered = this.airBus.airSend(gattMember, pkt, target);
        return {delivered, pkt};
    }

    /** Send a Classic BT RFCOMM / L2CAP frame (`btc:rfcomm`) to a virtual EV3/NXT hub peer. */
    sendBredrRfcomm ({peerAddr, handle = BREDR_HANDLE_MIN, cid = 0x40, payload}) {
        if (!this.bridge) throw new Error('Esp32BridgeSimHarness: call init() first');
        const target = formatBtAddr(parseBtAddr(peerAddr));
        const pdu = toBytes(payload);
        const [, , rfcommMember] = this.bridge._airMembers;
        const pkt = {type: 'bredr-l2cap', handle, cid, pdu};
        this.airPackets.push({direction: 'tx', space: 'btc:rfcomm', toAddr: target, pkt});
        const delivered = this.airBus.airSend(rfcommMember, pkt, target);
        return {delivered, pkt};
    }

    /** Transmit an nRF24L01+ / XN297 2.4 GHz payload (`nrf24:tx`) onto the virtual air bus. */
    sendNrf24Packet ({rfChannel, address, payload, noAck = false}) {
        if (!this.bridge) throw new Error('Esp32BridgeSimHarness: call init() first');
        const frame = encodeNrf24TxFrame({rfChannel, address, payload, noAck});
        const decoded = decodeNrf24Frame(frame);
        const nrf24Member = this._extraAirMembers[2];
        const pkt = {type: 'nrf24-tx', rfChannel: decoded.rfChannel, address: decoded.address, frame};
        this.nrf24Frames.push({direction: 'tx', ...decoded});
        this.airPackets.push({direction: 'tx', space: 'nrf24:tx', toAddr: null, pkt});
        const delivered = this.airBus.airSend(nrf24Member, pkt, null);
        return {delivered, frame, decoded};
    }

    /** Transmit a LEGO Power Functions RC v1.20 38 kHz IR frame (`ir:tx`) onto the virtual air bus. */
    sendIrPfCommand ({
        channel = 0,
        mode = 'combo-pwm',
        pwmA = 0,
        pwmB = 0,
        output = 0,
        pwm = 0,
        repeats = 5,
        toggle = false,
        address = false
    } = {}) {
        if (!this.bridge) throw new Error('Esp32BridgeSimHarness: call init() first');
        const frame = mode === 'single-pwm'
            ? encodePfSinglePwm(channel, output, pwm, {repeats, toggle, address})
            : encodePfComboPwm(channel, pwmA, pwmB, {repeats, address});
        const decoded = decodePfIrFrame(frame);
        const irMember = this._extraAirMembers[3];
        const pkt = {type: 'ir-tx', frame, decoded};
        this.irFrames.push({direction: 'tx', ...decoded});
        this.airPackets.push({direction: 'tx', space: 'ir:tx', toAddr: null, pkt});
        const delivered = this.airBus.airSend(irMember, pkt, null);
        return {delivered, frame, decoded};
    }

    /** Return structured diagnostics snapshot for CI assertions and debugging. */
    getDiagnostics () {
        return {
            wasmImports: this.wasmImports.slice(),
            stepsExecuted: this.stepsExecuted,
            totalCycles: this.totalCycles,
            instructionsExecuted: this.instructionsExecuted,
            uartLines: this.uartLines.slice(),
            airPackets: this.airPackets.slice(),
            hubReplies: this.hubReplies.slice(),
            nrf24Frames: this.nrf24Frames.slice(),
            irFrames: this.irFrames.slice()
        };
    }

    /** Cleanly release Wasm emulator resources and leave all virtual air spaces (idempotent). */
    dispose () {
        if (this._disposed) return;
        this._detachHarnessAirMembers();
        if (this.bridge) {
            this.bridge.dispose();
            this.bridge = null;
        }
        this._disposed = true;
    }
}

export default Esp32BridgeSimHarness;
