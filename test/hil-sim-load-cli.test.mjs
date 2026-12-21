import {test} from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import {mkdtempSync, writeFileSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, dirname} from 'node:path';
import {spawn, execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

import {
    HilSimRpcSession,
    parseFirmwareImage,
    startHilRpcServer
} from '../scripts/crispwright-sim.mjs';
import {
    HIL_ARCH_OPTIONS,
    HIL_CONNECT_DEFAULTS,
    buildHilConnectCommands,
    getHilConnectLabels
} from '../overlay/scratch-gui/src/lib/hil-debug-connect.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, '..');
const SIM_CLI_PATH = resolve(REPO_ROOT, 'scripts/crispwright-sim.mjs');

/**
 * Encode a single Intel HEX record with valid two's-complement checksum.
 */
function makeIntelHexRecord (addr16, recType, dataBytes) {
    const byteCount = dataBytes.length;
    const raw = [
        byteCount & 0xff,
        (addr16 >>> 8) & 0xff,
        addr16 & 0xff,
        recType & 0xff,
        ...dataBytes.map(b => b & 0xff)
    ];
    const sum = raw.reduce((acc, b) => (acc + b) & 0xff, 0);
    const checksum = ((~sum + 1) & 0xff);
    raw.push(checksum);
    return `:${raw.map(b => b.toString(16).padStart(2, '0').toUpperCase()).join('')}`;
}

/**
 * Build a minimal valid little-endian ELF32 binary with one PT_LOAD segment.
 */
function makeMinimalElf32 ({entryAddr, loadAddr, payload}) {
    const ehdrSize = 52;
    const phdrSize = 32;
    const payloadOffset = ehdrSize + phdrSize;
    const buf = new Uint8Array(payloadOffset + payload.length);
    const view = new DataView(buf.buffer);

    // ELF Magic + ELF32 + Little Endian + Version 1
    buf[0] = 0x7f;
    buf[1] = 0x45;
    buf[2] = 0x4c;
    buf[3] = 0x46;
    buf[4] = 1; // ELFCLASS32
    buf[5] = 1; // ELFDATA2LSB
    buf[6] = 1; // EV_CURRENT

    view.setUint16(16, 2, true); // ET_EXEC
    view.setUint16(18, 40, true); // EM_ARM
    view.setUint32(20, 1, true); // EV_CURRENT
    view.setUint32(24, entryAddr >>> 0, true); // e_entry
    view.setUint32(28, ehdrSize, true); // e_phoff
    view.setUint16(40, ehdrSize, true); // e_ehsize
    view.setUint16(42, phdrSize, true); // e_phentsize
    view.setUint16(44, 1, true); // e_phnum

    // Program header 0: PT_LOAD
    view.setUint32(ehdrSize + 0, 1, true); // p_type = PT_LOAD
    view.setUint32(ehdrSize + 4, payloadOffset, true); // p_offset
    view.setUint32(ehdrSize + 8, loadAddr >>> 0, true); // p_vaddr
    view.setUint32(ehdrSize + 12, loadAddr >>> 0, true); // p_paddr
    view.setUint32(ehdrSize + 16, payload.length, true); // p_filesz
    view.setUint32(ehdrSize + 20, payload.length, true); // p_memsz
    view.setUint32(ehdrSize + 24, 5, true); // PF_R | PF_X
    view.setUint32(ehdrSize + 28, 4, true); // p_align

    buf.set(payload, payloadOffset);
    return buf;
}

/**
 * Minimal NDJSON JSON-RPC 2.0 TCP client helper for tests.
 */
class LiveRpcClient {
    constructor (socket) {
        this.socket = socket;
        this.buffer = '';
        this.pending = new Map();
        this.nextId = 1;

        socket.on('data', chunk => {
            this.buffer += chunk.toString('utf8');
            let nl = this.buffer.indexOf('\n');
            while (nl !== -1) {
                const line = this.buffer.slice(0, nl).trim();
                this.buffer = this.buffer.slice(nl + 1);
                nl = this.buffer.indexOf('\n');
                if (!line) continue;
                const msg = JSON.parse(line);
                const waiter = this.pending.get(msg.id);
                if (waiter) {
                    this.pending.delete(msg.id);
                    waiter.resolve(msg);
                }
            }
        });
    }

    static connect (host, port) {
        return new Promise((resolveConn, rejectConn) => {
            const sock = net.createConnection({host, port}, () => resolveConn(new LiveRpcClient(sock)));
            sock.once('error', rejectConn);
        });
    }

    request (method, params = {}) {
        const id = this.nextId++;
        return new Promise((resolveReq, rejectReq) => {
            const timer = setTimeout(() => {
                this.pending.delete(id);
                rejectReq(new Error(`RPC timeout for ${method}`));
            }, 3000);
            this.pending.set(id, {
                resolve: msg => {
                    clearTimeout(timer);
                    resolveReq(msg);
                }
            });
            this.socket.write(`${JSON.stringify({jsonrpc: '2.0', id, method, params})}\n`, 'utf8');
        });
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

test('parseFirmwareImage parses Intel HEX (.hex), ELF32 (.elf), and raw binary (.bin)', () => {
    // 1. Intel HEX with extended linear address 0x0800_0000 and start linear address 0x0800_0004
    const hexText = [
        makeIntelHexRecord(0x0000, 0x04, [0x08, 0x00]),
        makeIntelHexRecord(0x0000, 0x00, [0x00, 0x50, 0x00, 0x20, 0x05, 0x00, 0x00, 0x08]),
        makeIntelHexRecord(0x0000, 0x05, [0x08, 0x00, 0x00, 0x04]),
        makeIntelHexRecord(0x0000, 0x01, [])
    ].join('\n');

    const parsedHex = parseFirmwareImage(Buffer.from(hexText, 'utf8'), 'blink.hex');
    assert.equal(parsedHex.format, 'hex');
    assert.equal(parsedHex.baseAddr, 0x08000000);
    assert.equal(parsedHex.entryAddr, 0x08000004);
    assert.deepEqual(
        Array.from(parsedHex.bytes),
        [0x00, 0x50, 0x00, 0x20, 0x05, 0x00, 0x00, 0x08]
    );

    // Invalid Intel HEX checksum throws
    assert.throws(() => parseFirmwareImage(Buffer.from(':020000001122FF\n:00000001FF\n', 'utf8'), 'bad.hex'), /checksum/i);

    // 2. ELF32 with PT_LOAD segment
    const elfPayload = new Uint8Array([0x13, 0x00, 0x00, 0x00, 0x93, 0x00, 0x10, 0x00]);
    const elfBuf = makeMinimalElf32({
        entryAddr: 0x80000004,
        loadAddr: 0x80000000,
        payload: elfPayload
    });
    const parsedElf = parseFirmwareImage(elfBuf, 'lab1.elf');
    assert.equal(parsedElf.format, 'elf');
    assert.equal(parsedElf.baseAddr, 0x80000000);
    assert.equal(parsedElf.entryAddr, 0x80000004);
    assert.deepEqual(Array.from(parsedElf.bytes), Array.from(elfPayload));

    // 3. Raw binary (.bin)
    const rawBin = new Uint8Array([0xde, 0xad, 0xbe, 0xef]);
    const parsedBin = parseFirmwareImage(rawBin, 'app.bin');
    assert.equal(parsedBin.format, 'bin');
    assert.equal(parsedBin.baseAddr, 0);
    assert.equal(parsedBin.entryAddr, 0);
    assert.deepEqual(Array.from(parsedBin.bytes), [0xde, 0xad, 0xbe, 0xef]);
});

test('Live TCP NDJSON JSON-RPC 2.0 session end-to-end (load, pins, step, regs, mem, uart, reset)', async () => {
    const session = new HilSimRpcSession({
        arch: 'stm32',
        pinRules: [{from: 'PA0', to: 'PA1'}]
    });
    const rpcServer = await startHilRpcServer({host: '127.0.0.1', port: 0, session});
    const client = await LiveRpcClient.connect(rpcServer.host, rpcServer.port);

    try {
        // 1. Load ELF32 firmware over JSON-RPC
        const fwPayload = new Uint8Array([0xaa, 0xbb, 0xcc, 0xdd]);
        const elfBuf = makeMinimalElf32({
            entryAddr: 0x08000100,
            loadAddr: 0x08000100,
            payload: fwPayload
        });
        const loadRes = await client.request('sim.load', {
            dataBase64: Buffer.from(elfBuf).toString('base64'),
            filename: 'demo.elf',
            arch: 'stm32'
        });
        assert.equal(loadRes.error, undefined);
        assert.equal(loadRes.result.ok, true);
        assert.equal(loadRes.result.format, 'elf');
        assert.equal(loadRes.result.entryAddr, 0x08000100);
        assert.equal(loadRes.result.pc, 0x08000100);

        // 2. Set GPIO pin PA0 -> triggers deterministic mirror rule to PA1
        const setPinRes = await client.request('sim.setPin', {pin: 'PA0', value: 1});
        assert.equal(setPinRes.result.value, 1);

        // 3. Step 4 instructions (STM32 stepSize = 2 -> +8 bytes)
        const stepRes = await client.request('sim.step', {count: 4});
        assert.equal(stepRes.result.stepsExecuted, 4);
        assert.equal(stepRes.result.totalSteps, 4);
        assert.equal(stepRes.result.pc, 0x08000108);

        // 4. Verify pins (PA0 and mirrored PA1)
        const pa0 = await client.request('sim.getPin', {pin: 'PA0'});
        const pa1 = await client.request('sim.getPin', {pin: 'PA1'});
        assert.equal(pa0.result.value, 1);
        assert.equal(pa1.result.value, 1);

        // 5. Inspect registers
        const regsRes = await client.request('sim.getRegisters');
        assert.equal(regsRes.result.arch, 'stm32');
        assert.equal(regsRes.result.pc, 0x08000108);
        assert.equal(regsRes.result.registers.pc, 0x08000108);

        // 6. Read loaded firmware memory, write RAM, and read back
        const flashMem = await client.request('sim.readMem', {addr: 0x08000100, length: 4});
        assert.equal(flashMem.result.hex, 'aabbccdd');

        const writeRam = await client.request('sim.writeMem', {addr: 0x20000000, hex: 'cafebabe'});
        assert.equal(writeRam.result.ok, true);
        const readRam = await client.request('sim.readMem', {addr: 0x20000000, length: 4});
        assert.equal(readRam.result.hex, 'cafebabe');

        // 7. UART send and read
        const uartSend = await client.request('sim.uartSend', {text: 'LAB_OK\n'});
        assert.equal(uartSend.result.ok, true);
        const uartRead = await client.request('sim.uartRead');
        assert.equal(uartRead.result.text, 'LAB_OK\n');
        const uartDrained = await client.request('sim.uartRead');
        assert.equal(uartDrained.result.text, '');

        // 8. Status & Reset
        const statusRes = await client.request('sim.status');
        assert.equal(statusRes.result.totalSteps, 4);
        assert.equal(statusRes.result.firmware.format, 'elf');

        const resetRes = await client.request('sim.reset');
        assert.equal(resetRes.result.ok, true);
        assert.equal(resetRes.result.pc, 0x08000100);
        assert.equal(resetRes.result.totalSteps, 0);
        const pa0AfterReset = await client.request('sim.getPin', {pin: 'PA0'});
        assert.equal(pa0AfterReset.result.value, 0);

        // 9. Unknown method returns JSON-RPC -32601
        const badMethod = await client.request('sim.nonexistent');
        assert.equal(badMethod.error.code, -32601);
    } finally {
        await client.close();
        await rpcServer.close();
    }
});

test('CLI `crispwright-sim.mjs load` exits 0 on passing assertions and non-zero on mismatched pin assertion', () => {
    const tmpDir = mkdtempSync(join(tmpdir(), 'crispwright-sim-test-'));
    const hexPath = join(tmpDir, 'grade.hex');
    const hexContent = [
        makeIntelHexRecord(0x0000, 0x04, [0x08, 0x00]),
        makeIntelHexRecord(0x0000, 0x00, [0x01, 0x02, 0x03, 0x04]),
        makeIntelHexRecord(0x0000, 0x01, [])
    ].join('\n');
    writeFileSync(hexPath, hexContent, 'utf8');

    try {
        // Passing run
        const stdout = execFileSync(process.execPath, [
            SIM_CLI_PATH,
            'load',
            hexPath,
            '--arch', 'stm32',
            '--steps', '5',
            '--set-pin', 'PA0=1',
            '--assert-pin', 'PA0=1',
            '--uart-send', 'HELLO_LAB\n',
            '--assert-uart', 'HELLO_LAB',
            '--json'
        ], {encoding: 'utf8'});

        const report = JSON.parse(stdout);
        assert.equal(report.ok, true);
        assert.equal(report.arch, 'stm32');
        assert.equal(report.firmware.format, 'hex');
        assert.equal(report.steps, 5);
        assert.equal(report.pc, 0x08000000 + 5 * 2);
        assert.equal(report.pins.PA0, 1);
        assert.equal(report.assertions.length, 2);
        assert.ok(report.assertions.every(a => a.passed));

        // Failing run (mismatched --assert-pin)
        let failedCode = 0;
        let failedStdout = '';
        try {
            execFileSync(process.execPath, [
                SIM_CLI_PATH,
                'load',
                hexPath,
                '--arch', 'stm32',
                '--steps', '5',
                '--set-pin', 'PA0=1',
                '--assert-pin', 'PA0=0',
                '--json'
            ], {encoding: 'utf8'});
        } catch (err) {
            failedCode = err.status;
            failedStdout = err.stdout || '';
        }
        assert.notEqual(failedCode, 0, 'mismatched --assert-pin must exit with non-zero code');
        const failReport = JSON.parse(failedStdout);
        assert.equal(failReport.ok, false);
        assert.equal(failReport.assertions[0].passed, false);
        assert.equal(failReport.assertions[0].expected, 0);
        assert.equal(failReport.assertions[0].actual, 1);
    } finally {
        rmSync(tmpDir, {recursive: true, force: true});
    }
});

test('CLI `crispwright-sim.mjs serve` starts RPC + GDB + UART servers and shuts down cleanly', async () => {
    const child = spawn(process.execPath, [
        SIM_CLI_PATH,
        'serve',
        '--arch', 'rv32',
        '--rpc-port', '0',
        '--gdb-port', '0',
        '--uart-port', '0'
    ], {
        stdio: ['ignore', 'pipe', 'pipe']
    });

    try {
        const line = await new Promise((resolveLine, rejectLine) => {
            let stdout = '';
            let stderr = '';
            const timer = setTimeout(() => rejectLine(new Error(`serve timed out. stderr=${stderr}`)), 5000);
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
                rejectLine(new Error(`serve exited early (${code}). stderr=${stderr}`));
            });
        });

        const info = JSON.parse(line);
        assert.equal(info.arch, 'rv32');
        assert.equal(info.host, '127.0.0.1');
        assert.ok(Number.isInteger(info.rpcPort) && info.rpcPort > 0);
        assert.ok(Number.isInteger(info.gdbPort) && info.gdbPort > 0);
        assert.ok(Number.isInteger(info.uartPort) && info.uartPort > 0);

        // Quick live RPC status probe against the spawned serve process
        const rpcClient = await LiveRpcClient.connect(info.host, info.rpcPort);
        try {
            const st = await rpcClient.request('sim.status');
            assert.equal(st.result.arch, 'rv32');
        } finally {
            await rpcClient.close();
        }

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

test('buildHilConnectCommands generates exact commands for stm32, rv32, avr + bilingual labels + drawer JSX wiring', () => {
    assert.equal(HIL_ARCH_OPTIONS.length, 3);
    assert.equal(HIL_CONNECT_DEFAULTS.host, '127.0.0.1');

    const stm = buildHilConnectCommands({arch: 'stm32', gdbPort: 3333, uartPort: 3334, rpcPort: 3335, firmwarePath: 'build/app.elf'});
    assert.equal(stm.gdbBinary, 'arm-none-eabi-gdb');
    assert.equal(stm.gdbCommand, 'arm-none-eabi-gdb build/app.elf -ex "target remote 127.0.0.1:3333"');
    assert.match(stm.gdbMultiarchCommand, /^gdb-multiarch build\/app\.elf -ex "set architecture arm" -ex "target remote 127\.0\.0\.1:3333"$/);
    assert.equal(stm.uartNcCommand, 'nc 127.0.0.1 3334');
    assert.equal(stm.uartSocatCommand, 'socat pty,link=/tmp/crispwright-uart,raw tcp:127.0.0.1:3334');
    assert.equal(stm.serveCommand, 'node scripts/crispwright-sim.mjs serve --arch stm32 --gdb-port 3333 --uart-port 3334 --rpc-port 3335');
    assert.equal(stm.loadCommand, 'node scripts/crispwright-sim.mjs load build/app.elf --arch stm32 --json');

    const rv = buildHilConnectCommands({arch: 'rv32', gdbPort: 4444, uartPort: 4445, rpcPort: 4446, firmwarePath: 'rv.elf'});
    assert.equal(rv.gdbBinary, 'riscv32-unknown-elf-gdb');
    assert.equal(rv.gdbCommand, 'riscv32-unknown-elf-gdb rv.elf -ex "target remote 127.0.0.1:4444"');
    assert.match(rv.gdbMultiarchCommand, /set architecture riscv:rv32/);

    const avr = buildHilConnectCommands({arch: 'avr', gdbPort: 5555, uartPort: 5556, rpcPort: 5557, firmwarePath: 'uno.hex'});
    assert.equal(avr.gdbBinary, 'avr-gdb');
    assert.equal(avr.gdbCommand, 'avr-gdb uno.hex -ex "target remote 127.0.0.1:5555"');
    assert.match(avr.gdbMultiarchCommand, /set architecture avr/);

    // Bilingual EN/DE labels
    const enLabels = getHilConnectLabels('en-US');
    const deLabels = getHilConnectLabels('de-DE');
    assert.notEqual(enLabels.heading, deLabels.heading);
    assert.notEqual(enLabels.copy, deLabels.copy);

    // Static JSX wiring check in circuit-next-wave-drawer.jsx
    const drawerSrc = readFileSync(
        resolve(REPO_ROOT, 'overlay/scratch-gui/src/components/tw-pseudocode/circuit-next-wave-drawer.jsx'),
        'utf8'
    );
    assert.match(drawerSrc, /from ['"]\.\.\/\.\.\/lib\/hil-debug-connect\.js['"]/);
    assert.match(drawerSrc, /buildHilConnectCommands/);
    assert.match(drawerSrc, /id:\s*'hil-gdb'/);
    assert.match(drawerSrc, /tabHilGdb:\s*'HIL \/ GDB'/);
});
