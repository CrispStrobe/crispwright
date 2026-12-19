import {test} from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import {spawn} from 'node:child_process';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

import {
    GDB_ARCH_SPECS,
    GdbRspSession,
    createSimulatedMcuTarget,
    decodeBytesHex,
    decodeRegHex,
    encodeBytesHex,
    encodeRegHex,
    rspChecksum,
    rspDecodeRle,
    rspEncodePacket,
    rspEscape,
    rspParseStream,
    rspUnescape
} from '../overlay/scratch-gui/src/lib/hil-gdb-rsp.js';
import {
    startGdbRspServer,
    startUartBridgeServer
} from '../scripts/hil-pty-gdb-server.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, '..');

/**
 * Minimal live TCP GDB RSP client helper for integration tests.
 */
class LiveGdbClient {
    constructor (socket) {
        this.socket = socket;
        this.buffer = '';
        this.queue = [];
        this.waiters = [];

        socket.on('data', chunk => {
            this.buffer += chunk.toString('latin1');
            const {events, rest} = rspParseStream(this.buffer);
            this.buffer = rest;
            for (const ev of events) {
                if (ev.type === 'packet') {
                    // Acknowledge every valid packet per GDB RSP protocol.
                    if (ev.valid && !socket.destroyed && socket.writable) {
                        socket.write('+', 'latin1');
                    }
                    if (this.waiters.length > 0) {
                        const waiter = this.waiters.shift();
                        waiter.resolve(ev);
                    } else {
                        this.queue.push(ev);
                    }
                }
            }
        });
    }

    static connect (host, port) {
        return new Promise((resolveConn, rejectConn) => {
            const sock = net.createConnection({host, port}, () => {
                resolveConn(new LiveGdbClient(sock));
            });
            sock.once('error', rejectConn);
        });
    }

    nextPacket (timeoutMs = 3000) {
        if (this.queue.length > 0) {
            return Promise.resolve(this.queue.shift());
        }
        return new Promise((resolveWait, rejectWait) => {
            const timer = setTimeout(() => {
                const idx = this.waiters.indexOf(entry);
                if (idx >= 0) this.waiters.splice(idx, 1);
                rejectWait(new Error('Timed out waiting for GDB RSP packet'));
            }, timeoutMs);
            const entry = {
                resolve: ev => {
                    clearTimeout(timer);
                    resolveWait(ev);
                }
            };
            this.waiters.push(entry);
        });
    }

    async command (payload) {
        const framed = rspEncodePacket(payload);
        this.socket.write(framed, 'latin1');
        const reply = await this.nextPacket();
        assert.equal(reply.valid, true, `expected valid checksum for reply to '${payload}'`);
        return reply.payload;
    }

    close () {
        return new Promise(done => {
            if (this.socket.destroyed) return done();
            this.socket.once('close', () => done());
            this.socket.end();
            this.socket.destroy();
        });
    }
}

test('RSP framing, checksum, RLE, escape, and stream chunking round-trip', () => {
    assert.equal(rspChecksum('OK'), '9a');
    assert.equal(rspEncodePacket('OK'), '$OK#9a');
    assert.equal(rspEncodePacket('?'), '$?#3f');

    // Escape / unescape round-trip
    const rawSpecial = 'abc#def$ghi}jkl*mno';
    const escaped = rspEscape(rawSpecial);
    assert.ok(!escaped.includes('#'));
    assert.ok(!escaped.includes('$'));
    assert.ok(!escaped.includes('*'));
    assert.equal(rspUnescape(escaped), rawSpecial);

    // RLE decoding: '0' followed by '*' + ' ' (32 -> 3 repeats) => '0000'
    assert.equal(rspDecodeRle('0* 1'), '00001');

    // Stream parsing across partial chunks, ACKs, NACKs, interrupts, and bad checksums
    const stream = `+-$qSupported#37\x03$OK#00$S05`;
    const first = rspParseStream(stream);
    assert.equal(first.events.length, 5);
    assert.deepEqual(first.events[0], {type: 'ack'});
    assert.deepEqual(first.events[1], {type: 'nack'});
    assert.equal(first.events[2].type, 'packet');
    assert.equal(first.events[2].payload, 'qSupported');
    assert.equal(first.events[2].valid, true);
    assert.deepEqual(first.events[3], {type: 'interrupt'});
    assert.equal(first.events[4].type, 'packet');
    assert.equal(first.events[4].payload, 'OK');
    assert.equal(first.events[4].valid, false);
    assert.equal(first.rest, '$S05');

    // Complete the trailing fragment
    const second = rspParseStream(`${first.rest}#${rspChecksum('S05')}`);
    assert.equal(second.events.length, 1);
    assert.equal(second.events[0].type, 'packet');
    assert.equal(second.events[0].payload, 'S05');
    assert.equal(second.events[0].valid, true);
    assert.equal(second.rest, '');

    // Little-endian register & byte hex codecs
    assert.equal(encodeRegHex(0x08000004, 4), '04000008');
    assert.equal(decodeRegHex('04000008', 4), 0x08000004);
    assert.equal(encodeRegHex(0x08ff, 2), 'ff08');
    assert.equal(decodeRegHex('ff08', 2), 0x08ff);
    assert.equal(encodeRegHex(0xa5, 1), 'a5');
    assert.equal(decodeRegHex('a5', 1), 0xa5);
    assert.deepEqual(decodeBytesHex(encodeBytesHex(new Uint8Array([0xde, 0xad, 0xbe, 0xef]))), new Uint8Array([0xde, 0xad, 0xbe, 0xef]));
});

test('GdbRspSession handles NACK retransmit, Ctrl-C interrupt, and full G register write', () => {
    const target = createSimulatedMcuTarget('stm32');
    const session = new GdbRspSession(target);

    // Invalid checksum -> NACK '-'
    const bad = session.feed('$?#00');
    assert.equal(bad.out, '-');

    // Valid '?' -> ACK + $S05#b8
    const ok = session.feed(rspEncodePacket('?'));
    assert.equal(ok.out, `+${rspEncodePacket('S05')}`);

    // NACK '-' -> retransmits last packet
    const retransmit = session.feed('-');
    assert.equal(retransmit.out, rspEncodePacket('S05'));

    // Ctrl-C interrupt -> halts target and replies S02
    const intr = session.feed('\x03');
    assert.equal(intr.out, rspEncodePacket('S02'));

    // Bulk write G then read back g
    const regsHex = GDB_ARCH_SPECS.stm32.registers
        .map((r, idx) => encodeRegHex(0x1000 + idx, r.bytes))
        .join('');
    assert.equal(session.handlePacket(`G${regsHex}`), 'OK');
    assert.equal(session.handlePacket('g'), regsHex);
});

test('Live TCP UART bridge exchanges bytes bidirectionally with simulated MCU firmware', async () => {
    let lineBuf = '';
    const rxLog = [];

    const uartServer = await startUartBridgeServer({
        host: '127.0.0.1',
        port: 0,
        onTxByte: (byte, sendToHost) => {
            rxLog.push(byte);
            const ch = String.fromCharCode(byte);
            if (ch === '\n') {
                // Simulated firmware replies with transformed uppercase command
                sendToHost(`MCU:${lineBuf.toUpperCase()}\n`);
                lineBuf = '';
            } else {
                lineBuf += ch;
            }
        }
    });

    const client = await new Promise((resolveConn, rejectConn) => {
        const sock = net.createConnection({host: uartServer.host, port: uartServer.port}, () => resolveConn(sock));
        sock.once('error', rejectConn);
    });

    try {
        let received = '';
        const waitForText = expected => new Promise((resolveWait, rejectWait) => {
            const timer = setTimeout(() => rejectWait(new Error(`Timed out waiting for '${expected}', got '${received}'`)), 3000);
            const onData = chunk => {
                received += chunk.toString('utf8');
                if (received.includes(expected)) {
                    clearTimeout(timer);
                    client.off('data', onData);
                    resolveWait();
                }
            };
            client.on('data', onData);
        });

        const pReply = waitForText('MCU:PING 42\n');
        client.write('ping 42\n', 'utf8');
        await pReply;

        assert.equal(Buffer.from(rxLog).toString('utf8'), 'ping 42\n');

        // Simulated MCU initiates unsolicited TX to host
        const pBanner = waitForText('BOOT_OK\n');
        uartServer.txToHost('BOOT_OK\n');
        await pBanner;
    } finally {
        client.destroy();
        await uartServer.close();
    }
});

for (const arch of ['stm32', 'rv32', 'avr']) {
    test(`Live TCP GDB RSP full debug workflow on ${arch}`, async () => {
        const spec = GDB_ARCH_SPECS[arch];
        const initialPc = spec.defaultResetPc;
        const bpAddr = (initialPc + spec.stepSize * 3) >>> 0;
        const memAddr = spec.ramBase;
        const seedBytes = new Uint8Array([0x11, 0x22, 0x33, 0x44]);

        const target = createSimulatedMcuTarget(arch, {
            memory: [{addr: memAddr, bytes: seedBytes}]
        });

        const gdbServer = await startGdbRspServer({
            host: '127.0.0.1',
            port: 0,
            target
        });

        const client = await LiveGdbClient.connect(gdbServer.host, gdbServer.port);

        try {
            // 1. Negotiate capabilities & attach
            const supported = await client.command('qSupported:multiprocess+;swbreak+;hwbreak+');
            assert.match(supported, /PacketSize=/);
            assert.match(supported, /swbreak\+/);

            assert.equal(await client.command('Hg0'), 'OK');
            assert.equal(await client.command('Hc-1'), 'OK');
            assert.equal(await client.command('?'), 'S05');

            // 2. Set software breakpoint ahead of reset PC
            assert.equal(
                await client.command(`Z0,${bpAddr.toString(16)},${spec.stepSize.toString(16)}`),
                'OK'
            );
            assert.deepEqual(target.getBreakpoints(), [bpAddr]);

            // 3. Continue until breakpoint hits
            assert.equal(await client.command('c'), 'S05');

            // 4. Inspect all registers (`g`) and single PC register (`p<idx>`)
            const allRegsHex = await client.command('g');
            const expectedTotalHexChars = spec.registers.reduce((sum, r) => sum + r.bytes * 2, 0);
            assert.equal(allRegsHex.length, expectedTotalHexChars);

            const pcReg = spec.registers.find(r => r.name === spec.pcRegister);
            assert.ok(pcReg, `PC register spec missing for ${arch}`);
            const pcHex = await client.command(`p${pcReg.index.toString(16)}`);
            assert.equal(decodeRegHex(pcHex, pcReg.bytes), bpAddr);

            // Verify PC slice inside bulk `g` matches `p<pcIdx>`
            const pcByteOffset = spec.registers
                .slice(0, pcReg.index)
                .reduce((sum, r) => sum + r.bytes * 2, 0);
            assert.equal(
                allRegsHex.slice(pcByteOffset, pcByteOffset + pcReg.bytes * 2),
                pcHex
            );

            // 5. Write and read back a general-purpose register (`P` / `p`)
            const testRegIdx = 1; // r1 on stm32/avr, x1 on rv32
            const testReg = spec.registers[testRegIdx];
            const testVal = testReg.bytes === 1 ? 0x5a : 0x12345678;
            assert.equal(
                await client.command(`P${testRegIdx.toString(16)}=${encodeRegHex(testVal, testReg.bytes)}`),
                'OK'
            );
            const readBackRegHex = await client.command(`p${testRegIdx.toString(16)}`);
            assert.equal(decodeRegHex(readBackRegHex, testReg.bytes), testVal);

            // On RISC-V, writing x0 must keep x0 hardwired to 0
            if (arch === 'rv32') {
                assert.equal(await client.command(`P0=${encodeRegHex(0xdeadbeef, 4)}`), 'OK');
                assert.equal(decodeRegHex(await client.command('p0'), 4), 0);
            }

            // 6. Inspect initial memory (`m`), write new bytes (`M`), and read back
            const initialMemHex = await client.command(`m${memAddr.toString(16)},4`);
            assert.equal(initialMemHex, '11223344');

            assert.equal(
                await client.command(`M${memAddr.toString(16)},4:cafebabe`),
                'OK'
            );
            const updatedMemHex = await client.command(`m${memAddr.toString(16)},4`);
            assert.equal(updatedMemHex, 'cafebabe');

            // 7. Single-step (`s`) and verify PC advances by one instruction width
            assert.equal(await client.command('s'), 'S05');
            const steppedPcHex = await client.command(`p${pcReg.index.toString(16)}`);
            assert.equal(decodeRegHex(steppedPcHex, pcReg.bytes), (bpAddr + spec.stepSize) >>> 0);

            // 8. Remove software breakpoint (`z0`)
            assert.equal(
                await client.command(`z0,${bpAddr.toString(16)},${spec.stepSize.toString(16)}`),
                'OK'
            );
            assert.deepEqual(target.getBreakpoints(), []);

            // 9. Detach cleanly (`D`)
            assert.equal(await client.command('D'), 'OK');
        } finally {
            await client.close();
            await gdbServer.close();
        }
    });
}

test('CLI server starts with ephemeral ports, prints JSON connection info, and shuts down cleanly', async () => {
    const scriptPath = resolve(REPO_ROOT, 'scripts/hil-pty-gdb-server.mjs');
    const child = spawn(process.execPath, [
        scriptPath,
        '--arch', 'rv32',
        '--gdb-port', '0',
        '--uart-port', '0'
    ], {
        stdio: ['ignore', 'pipe', 'pipe']
    });

    try {
        const line = await new Promise((resolveLine, rejectLine) => {
            let stdout = '';
            let stderr = '';
            const timer = setTimeout(() => {
                rejectLine(new Error(`CLI startup timed out. stderr=${stderr}`));
            }, 5000);
            child.stdout.on('data', chunk => {
                stdout += chunk.toString('utf8');
                const nl = stdout.indexOf('\n');
                if (nl !== -1) {
                    clearTimeout(timer);
                    resolveLine(stdout.slice(0, nl));
                }
            });
            child.stderr.on('data', chunk => {
                stderr += chunk.toString('utf8');
            });
            child.once('exit', code => {
                clearTimeout(timer);
                rejectLine(new Error(`CLI exited early (${code}). stderr=${stderr}`));
            });
        });

        const info = JSON.parse(line);
        assert.equal(info.arch, 'rv32');
        assert.equal(info.host, '127.0.0.1');
        assert.ok(Number.isInteger(info.gdbPort) && info.gdbPort > 0);
        assert.ok(Number.isInteger(info.uartPort) && info.uartPort > 0);

        const exitCode = await new Promise(resolveExit => {
            child.once('exit', code => resolveExit(code));
            child.kill('SIGTERM');
        });
        assert.equal(exitCode, 0);
    } finally {
        if (child.exitCode === null) {
            child.kill('SIGKILL');
        }
    }
});
