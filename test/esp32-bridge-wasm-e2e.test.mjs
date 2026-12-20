// SPDX-License-Identifier: BSD-3-Clause
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

import {
    DEFAULT_ESP32SIM_WASM_URL,
    MOULD_KING_COMPANY_ID,
    decodeMouldKingAdv,
    parseBleAdStructures
} from '../overlay/scratch-gui/src/lib/esp32sim-bridge.js';

import {
    ELF32_EM_XTENSA,
    ESP32_ROM_RESET_VECTOR,
    BW_PF_BLE_MAGIC,
    BW_PF_MODE,
    BW_RF24_BLE_MAGIC,
    BW_RF24_SUBCMD,
    EV3_CMD_TYPE,
    LWP3_MSG,
    buildMinimalXtensaElfFixture,
    createVirtualAirBus,
    encodeLwp3HubPropertyRequest,
    encodeLwp3PortOutputCommand,
    encodeEv3DirectCommand,
    decodeEv3Frame,
    decodeNrf24Frame,
    decodePfIrFrame,
    VirtualLegoHubPeer,
    VirtualNrf24ReceiverPeer,
    VirtualPfIrReceiverPeer,
    Esp32BridgeSimHarness
} from '../overlay/scratch-gui/src/lib/esp32-bridge-sim-harness.js';

const ROOT = resolve(import.meta.dirname, '..');
const WASM_PATH = join(ROOT, 'overlay/scratch-gui', DEFAULT_ESP32SIM_WASM_URL);
const WASM_BYTES = readFileSync(WASM_PATH);

// ---------------------------------------------------------------------------
// 1. Minimal Xtensa ELF32 fixture validation & real esp32sim.wasm CPU boot
// ---------------------------------------------------------------------------

test('buildMinimalXtensaElfFixture emits valid little-endian EM_XTENSA ELF32 with PT_LOAD', () => {
    const elf = buildMinimalXtensaElfFixture({banner: 'BW-BRIDGE\n'});
    assert.ok(elf instanceof Uint8Array);
    assert.ok(elf.length > 84, 'ELF must contain 52B header + 32B phdr + Xtensa instructions');

    // ELF magic + 32-bit little-endian
    assert.deepEqual(Array.from(elf.slice(0, 6)), [0x7f, 0x45, 0x4c, 0x46, 1, 1]);

    const dv = new DataView(elf.buffer, elf.byteOffset, elf.byteLength);
    assert.equal(dv.getUint16(16, true), 2, 'e_type must be ET_EXEC');
    assert.equal(dv.getUint16(18, true), ELF32_EM_XTENSA, 'e_machine must be EM_XTENSA (94)');
    assert.equal(dv.getUint32(24, true), ESP32_ROM_RESET_VECTOR, 'e_entry must be ESP32 ROM reset vector');
    assert.equal(dv.getUint32(28, true), 52, 'e_phoff must be 52');
    assert.equal(dv.getUint16(44, true), 1, 'e_phnum must be 1');

    // PT_LOAD program header
    assert.equal(dv.getUint32(52, true), 1, 'p_type must be PT_LOAD');
    assert.equal(dv.getUint32(60, true), ESP32_ROM_RESET_VECTOR, 'p_vaddr must match entry');
    assert.equal(dv.getUint32(76, true), 5, 'p_flags must be PF_R | PF_X');
});

test('real bundled zero-JIT esp32sim.wasm boots Xtensa ELF32 and steps CPU cleanly', async () => {
    const harness = new Esp32BridgeSimHarness({band: 'boot-check'});
    try {
        await harness.init({wasmBytes: WASM_BYTES, banner: 'BW-BRIDGE-READY\n'});

        // Strictly verify sole Wasm import is env.host_log (zero JIT, App-Store safe)
        const diag0 = harness.getDiagnostics();
        assert.deepEqual(diag0.wasmImports, [{module: 'env', name: 'host_log', kind: 'function'}]);
        assert.equal(harness.bridge.booted, true);
        assert.equal(harness.bridge.boardEnabled, true);

        // Execute real Xtensa CPU steps inside esp32sim.wasm without trapping
        harness.run(3, 2000, 1700000000000);
        const diag = harness.getDiagnostics();

        assert.equal(diag.stepsExecuted, 3);
        assert.ok(diag.totalCycles >= 6000, `expected >= 6000 cycles, got ${diag.totalCycles}`);
        assert.ok(diag.instructionsExecuted > 0, `expected > 0 Xtensa instructions, got ${diag.instructionsExecuted}`);
        assert.deepEqual(diag.uartLines, ['BW-BRIDGE-READY']);
    } finally {
        harness.dispose();
        harness.dispose(); // idempotent
    }
});

// ---------------------------------------------------------------------------
// 2. End-to-end offline virtual bridge exchange over virtual air.js medium
// ---------------------------------------------------------------------------

test('end-to-end offline ESP32 bridge: BLE adv + LWP3 GATT + EV3 RFCOMM + nRF24L01 + PF-IR', async () => {
    const airBus = createVirtualAirBus();
    const band = 'e2e-suite';
    const harness = new Esp32BridgeSimHarness({
        addr: '02:53:49:00:00:01',
        band,
        airBus
    });

    const legoHub = new VirtualLegoHubPeer({
        addr: '00:16:53:40:10:01',
        band,
        batteryPercent: 92,
        airBus
    });

    const nrf24Pipe = Uint8Array.from([0xe7, 0xe7, 0xe7, 0xe7, 0xe7]);
    const nrf24Rx = new VirtualNrf24ReceiverPeer({
        addr: 'NRF24-RX-42',
        band,
        rfChannel: 42,
        pipeAddress: nrf24Pipe,
        airBus
    });
    const nrf24OtherChRx = new VirtualNrf24ReceiverPeer({
        addr: 'NRF24-RX-76',
        band,
        rfChannel: 76,
        pipeAddress: nrf24Pipe,
        airBus
    });

    const pfIrRx = new VirtualPfIrReceiverPeer({
        addr: 'PF-IR-RX-1',
        band,
        airBus
    });

    try {
        await harness.init({wasmBytes: WASM_BYTES, banner: 'BW-BRIDGE\n'});
        harness.step(2000, 1700000000000);

        // (a1) Virtual ESP32 bridge advertises local name & Mould King 0xFFF0 on ble:adv
        const adv1 = harness.advertiseBle({localName: 'BW-EV3-0001'});
        assert.equal(adv1.delivered, 1);
        const adv2 = harness.advertiseBle({
            mouldKing: {version: '4.0', channels: {A: 1, B: -1, C: 0, D: 0.5}}
        });
        assert.equal(adv2.delivered, 1);

        assert.equal(legoHub.advertisements.length, 2);
        const adStructures = parseBleAdStructures(legoHub.advertisements[0].pkt.adv);
        const nameEntry = adStructures.find(s => s.type === 0x09);
        assert.equal(new TextDecoder().decode(nameEntry.data), 'BW-EV3-0001');

        const mkDecoded = decodeMouldKingAdv(legoHub.advertisements[1].pkt.adv);
        assert.equal(mkDecoded.companyId, MOULD_KING_COMPANY_ID);
        assert.equal(mkDecoded.version, '4.0');
        assert.equal(mkDecoded.channels.A, 1);
        assert.equal(mkDecoded.channels.B, -1);

        // (a2) LEGO LWP3 Hub Property Request (Battery Voltage 0x06) + Port Output Command over ble:gatt
        const lwpBattReq = encodeLwp3HubPropertyRequest(0x06, 0x05);
        const gatt1 = harness.sendBleGattPdu({
            peerAddr: legoHub.addr,
            attOpcode: 0x52,
            attrHandle: 0x0002,
            payload: lwpBattReq
        });
        assert.equal(gatt1.delivered, 1);

        const lwpMotorCmd = encodeLwp3PortOutputCommand(0x00, 75);
        const gatt2 = harness.sendBleGattPdu({
            peerAddr: legoHub.addr,
            attOpcode: 0x52,
            attrHandle: 0x0002,
            payload: lwpMotorCmd
        });
        assert.equal(gatt2.delivered, 1);

        assert.equal(legoHub.gattCommands.length, 2);
        assert.deepEqual(legoHub.gattCommands[0].value, lwpBattReq);
        assert.deepEqual(legoHub.gattCommands[1].value, lwpMotorCmd);

        // (a3) Classic BT RFCOMM EV3 direct command + DIRECT_REPLY_OK over btc:rfcomm
        const ev3Cmd = encodeEv3DirectCommand(0x002a, [0x00, 0x00, 0x94, 0x01]);
        const rfcommRes = harness.sendBredrRfcomm({
            peerAddr: legoHub.addr,
            payload: ev3Cmd
        });
        assert.equal(rfcommRes.delivered, 1);
        assert.equal(legoHub.rfcommCommands.length, 1);
        assert.equal(legoHub.rfcommCommands[0].decoded.counter, 0x002a);

        // Verify all 3 hub replies arrived back at the ESP32 bridge harness
        const replies = harness.getDiagnostics().hubReplies;
        assert.equal(replies.length, 3);
        assert.equal(replies[0].transport, 'ble:gatt');
        assert.deepEqual(Array.from(replies[0].payload), [0x06, 0x00, LWP3_MSG.HUB_PROPERTIES, 0x06, 0x06, 92]);
        assert.equal(replies[1].transport, 'ble:gatt');
        assert.deepEqual(Array.from(replies[1].payload), [0x05, 0x00, LWP3_MSG.PORT_OUTPUT_FEEDBACK, 0x00, 0x0a]);
        assert.equal(replies[2].transport, 'btc:rfcomm');
        assert.equal(replies[2].decoded.valid, true);
        assert.equal(replies[2].decoded.counter, 0x002a);
        assert.equal(replies[2].decoded.type, EV3_CMD_TYPE.DIRECT_REPLY_OK);

        // (b) nRF24L01+ 2.4 GHz payload + auto-ACK + channel isolation + NOACK suppression
        const nrfPayload = Uint8Array.from([0x11, 0x22, 0x33, 0x44]);
        const nrfTx = harness.sendNrf24Packet({
            rfChannel: 42,
            address: nrf24Pipe,
            payload: nrfPayload,
            noAck: false
        });
        assert.equal(nrfTx.frame[0], BW_RF24_BLE_MAGIC);
        assert.equal(nrfTx.frame[1], BW_RF24_SUBCMD.XN297_TX);
        assert.equal(nrf24Rx.received.length, 1);
        assert.deepEqual(nrf24Rx.received[0].payload, nrfPayload);
        assert.equal(nrf24OtherChRx.received.length, 0, 'channel 76 receiver must not hear channel 42');

        // Send NOACK frame -> receiver hears it, does NOT send ACK
        harness.sendNrf24Packet({
            rfChannel: 42,
            address: nrf24Pipe,
            payload: Uint8Array.from([0x99, 0x88]),
            noAck: true
        });
        assert.equal(nrf24Rx.received.length, 2);
        assert.equal(nrf24Rx.acksSent.length, 1);

        const nrfDiag = harness.getDiagnostics().nrf24Frames;
        assert.equal(nrfDiag.length, 3); // TX + RX-ACK + TX(NOACK)
        assert.equal(nrfDiag[0].direction, 'tx');
        assert.equal(nrfDiag[1].direction, 'rx-ack');
        assert.equal(nrfDiag[1].isAck, true);
        assert.equal(nrfDiag[1].rfChannel, 42);
        assert.deepEqual(Array.from(nrfDiag[1].payload), [0xac, 0x11, 0x22, 0x33, 0x44]);
        assert.equal(nrfDiag[2].noAck, true);

        // (c) Power Functions RC v1.20 38 kHz IR Combo PWM + Single Output PWM
        const ir1 = harness.sendIrPfCommand({
            channel: 2,
            mode: 'combo-pwm',
            pwmA: 0x7, // Forward step 7 (full)
            pwmB: 0x9, // Reverse step 7 (full)
            repeats: 5
        });
        assert.equal(ir1.delivered, 1);
        assert.equal(ir1.frame[0], BW_PF_BLE_MAGIC);

        const ir2 = harness.sendIrPfCommand({
            channel: 1,
            mode: 'single-pwm',
            output: 1, // Output B (blue)
            pwm: 0x4,  // Forward step 4
            toggle: true,
            repeats: 3
        });
        assert.equal(ir2.delivered, 1);

        assert.equal(pfIrRx.received.length, 2);
        assert.equal(pfIrRx.received[0].valid, true);
        assert.equal(pfIrRx.received[0].channel, 2);
        assert.equal(pfIrRx.received[0].escape, true);
        assert.equal(pfIrRx.received[0].pwmA, 0x7);
        assert.equal(pfIrRx.received[0].pwmB, 0x9);
        assert.equal(pfIrRx.received[0].repeats, 5);

        assert.equal(pfIrRx.received[1].valid, true);
        assert.equal(pfIrRx.received[1].channel, 1);
        assert.equal(pfIrRx.received[1].escape, false);
        assert.equal(pfIrRx.received[1].mode, BW_PF_MODE.SINGLE_PWM_B);
        assert.equal(pfIrRx.received[1].pwmB, 0x4);
        assert.equal(pfIrRx.received[1].toggle, true);
        assert.equal(pfIrRx.received[1].repeats, 3);

        // Verify diagnostics summary shape
        const diag = harness.getDiagnostics();
        assert.deepEqual(diag.wasmImports, [{module: 'env', name: 'host_log', kind: 'function'}]);
        assert.equal(diag.stepsExecuted, 1);
        assert.deepEqual(diag.uartLines, ['BW-BRIDGE']);
        assert.ok(diag.airPackets.length >= 10);
        assert.equal(diag.hubReplies.length, 3);
        assert.equal(diag.nrf24Frames.length, 3);
        assert.equal(diag.irFrames.length, 2);
    } finally {
        legoHub.detach();
        nrf24Rx.detach();
        nrf24OtherChRx.detach();
        pfIrRx.detach();
        harness.dispose();
    }
});

// ---------------------------------------------------------------------------
// 3. Codec edge-case & determinism + zero-network isolation audit
// ---------------------------------------------------------------------------

test('protocol decoders reject corrupted LRC / truncated frames and harness runs deterministically', async () => {
    // Corrupted PF IR LRC nibble must fail validation
    const badPf = decodePfIrFrame(Uint8Array.from([BW_PF_BLE_MAGIC, 5, 0x47, 0x90]));
    assert.equal(badPf.valid, false);

    // Truncated nRF24 & EV3 frames must fail validation
    assert.equal(decodeNrf24Frame(Uint8Array.from([BW_RF24_BLE_MAGIC, 0x20, 4])).valid, false);
    assert.equal(decodeEv3Frame(Uint8Array.from([0x10, 0x00, 0x01, 0x00, 0x00])).valid, false);

    // Two independent runs must yield identical CPU cycle, instruction, and UART outputs
    async function runOnce (band) {
        const h = new Esp32BridgeSimHarness({band});
        try {
            await h.init({wasmBytes: WASM_BYTES, banner: 'DETERMINISTIC\n'});
            h.run(2, 1500, 1700000000000);
            const d = h.getDiagnostics();
            return {
                wasmImports: d.wasmImports,
                stepsExecuted: d.stepsExecuted,
                totalCycles: d.totalCycles,
                instructionsExecuted: d.instructionsExecuted,
                uartLines: d.uartLines
            };
        } finally {
            h.dispose();
        }
    }

    const r1 = await runOnce('det-1');
    const r2 = await runOnce('det-2');
    assert.deepEqual(r1, r2);
});

test('esp32-bridge-sim-harness contains zero external network calls', () => {
    const file = join(ROOT, 'overlay/scratch-gui/src/lib/esp32-bridge-sim-harness.js');
    const src = readFileSync(file, 'utf8');
    const forbidden = [
        /\bfetch\s*\(/,
        /node:https?/,
        /node:net\b/,
        /node:dgram\b/,
        /\bnew\s+WebSocket\b/,
        /https?:\/\//
    ];
    for (const pat of forbidden) {
        assert.equal(pat.test(src), false, `Forbidden network pattern ${pat} found in ${file}`);
    }
});
