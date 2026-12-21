#!/usr/bin/env node
/**
 * Host PTY/TCP UART bridge & local GDB Remote Serial Protocol (RSP) server
 * for simulated STM32, RV32, and AVR targets (HIL-PTY-GDB).
 *
 * Zero external npm dependencies: uses Node built-in `node:net`, `node:fs`,
 * and `overlay/scratch-gui/src/lib/hil-gdb-rsp.js`.
 *
 * CLI usage:
 *   node scripts/hil-pty-gdb-server.mjs --arch stm32 --gdb-port 3333 --uart-port 3334
 *   node scripts/hil-pty-gdb-server.mjs --arch rv32 --gdb-port 0 --uart-port 0
 */

import net from 'node:net';
import {unlinkSync, existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {
    GDB_ARCH_SPECS,
    GdbRspSession,
    createSimulatedMcuTarget
} from '../overlay/scratch-gui/src/lib/hil-gdb-rsp.js';

/**
 * Normalize a byte, string, or Uint8Array/Buffer into a Node Buffer.
 * @param {number|string|Uint8Array|Buffer} data
 * @returns {Buffer}
 */
function toBuffer (data) {
    if (Buffer.isBuffer(data)) return data;
    if (typeof data === 'number') return Buffer.from([data & 0xff]);
    if (typeof data === 'string') return Buffer.from(data, 'utf8');
    if (data instanceof Uint8Array) return Buffer.from(data);
    return Buffer.alloc(0);
}

/**
 * Start a bidirectional host TCP (and optional POSIX Unix socket) UART bridge
 * server connected to a simulated MCU UART adapter or byte callback.
 *
 * - Host serial client (`nc`, `pyserial` `socket://`, `socat` PTY, Node `net.Socket`)
 *   writes bytes -> delivered to `uartAdapter` / `onTxByte` (`host -> MCU RX`).
 * - Simulated MCU UART transmits bytes via `txToHost(data)` or `uartAdapter.onTx`
 *   -> delivered to all connected host clients (`MCU TX -> host`).
 *
 * @param {object} [options]
 * @param {string} [options.host='127.0.0.1']
 * @param {number} [options.port=0]
 * @param {(byte: number, sendToHost: (data: number|string|Uint8Array) => void) => void} [options.onTxByte]
 * @param {object} [options.uartAdapter]
 * @param {string} [options.unixSocketPath] Optional POSIX Unix socket path for `socat` PTY bridging
 */
export async function startUartBridgeServer (options = {}) {
    const host = options.host || '127.0.0.1';
    const port = Number.isInteger(options.port) ? options.port : 0;
    const onTxByte = typeof options.onTxByte === 'function' ? options.onTxByte : null;
    const uartAdapter = options.uartAdapter || null;
    const unixSocketPath = typeof options.unixSocketPath === 'string' && options.unixSocketPath.length > 0
        ? options.unixSocketPath
        : null;

    const clients = new Set();

    /**
     * Push bytes from simulated MCU TX to every connected host client.
     * @param {number|string|Uint8Array|Buffer} data
     */
    function txToHost (data) {
        const buf = toBuffer(data);
        if (buf.length === 0) return;
        for (const sock of clients) {
            if (!sock.destroyed && sock.writable) {
                sock.write(buf);
            }
        }
    }

    let unsubscribeAdapter = null;
    if (uartAdapter) {
        if (typeof uartAdapter.onTx === 'function') {
            unsubscribeAdapter = uartAdapter.onTx(data => txToHost(data));
        } else if (typeof uartAdapter.onData === 'function') {
            unsubscribeAdapter = uartAdapter.onData(data => txToHost(data));
        }
    }

    function attachClient (socket) {
        clients.add(socket);
        socket.on('data', chunk => {
            if (uartAdapter && typeof uartAdapter.write === 'function') {
                uartAdapter.write(chunk);
            }
            for (let i = 0; i < chunk.length; i++) {
                const byte = chunk[i];
                if (uartAdapter && typeof uartAdapter.receiveByte === 'function') {
                    uartAdapter.receiveByte(byte);
                }
                if (onTxByte) {
                    onTxByte(byte, txToHost);
                }
            }
        });
        socket.on('close', () => {
            clients.delete(socket);
        });
        socket.on('error', () => {
            clients.delete(socket);
        });
    }

    const server = net.createServer(attachClient);
    await new Promise((resolveListen, rejectListen) => {
        server.once('error', rejectListen);
        server.listen(port, host, () => {
            server.off('error', rejectListen);
            resolveListen();
        });
    });

    let unixServer = null;
    if (unixSocketPath && process.platform !== 'win32') {
        if (existsSync(unixSocketPath)) {
            try {
                unlinkSync(unixSocketPath);
            } catch {
                // Ignore stale socket unlink errors
            }
        }
        unixServer = net.createServer(attachClient);
        await new Promise((resolveListen, rejectListen) => {
            unixServer.once('error', rejectListen);
            unixServer.listen(unixSocketPath, () => {
                unixServer.off('error', rejectListen);
                resolveListen();
            });
        });
    }

    const addr = server.address();
    const boundPort = typeof addr === 'object' && addr ? addr.port : port;

    async function close () {
        if (typeof unsubscribeAdapter === 'function') {
            unsubscribeAdapter();
        }
        for (const sock of clients) {
            sock.destroy();
        }
        clients.clear();
        await new Promise(done => server.close(() => done()));
        if (unixServer) {
            await new Promise(done => unixServer.close(() => done()));
            if (unixSocketPath && existsSync(unixSocketPath)) {
                try {
                    unlinkSync(unixSocketPath);
                } catch {
                    // Ignore cleanup errors
                }
            }
        }
    }

    return {
        host,
        port: boundPort,
        unixSocketPath,
        server,
        txToHost,
        getClientCount: () => clients.size,
        close
    };
}

/**
 * Start a local TCP GDB Remote Serial Protocol (RSP) server backed by
 * `GdbRspSession`. Compatible with `target remote 127.0.0.1:<port>` from
 * `arm-none-eabi-gdb`, `riscv32-unknown-elf-gdb`, `avr-gdb`, or `gdb-multiarch`.
 *
 * @param {object} [options]
 * @param {string} [options.host='127.0.0.1']
 * @param {number} [options.port=0]
 * @param {'stm32'|'rv32'|'avr'} [options.arch='stm32']
 * @param {object} [options.target] Debug target adapter (defaults to `createSimulatedMcuTarget(arch)`)
 */
export async function startGdbRspServer (options = {}) {
    const host = options.host || '127.0.0.1';
    const port = Number.isInteger(options.port) ? options.port : 0;
    const target = options.target || createSimulatedMcuTarget(options.arch || 'stm32');
    const arch = target.arch;
    if (!GDB_ARCH_SPECS[arch]) {
        throw new Error(`Unsupported GDB architecture: ${arch}`);
    }

    const clients = new Set();

    const server = net.createServer(socket => {
        clients.add(socket);
        const session = new GdbRspSession(target);

        socket.on('data', chunk => {
            const res = session.feed(chunk);
            if (res.out && !socket.destroyed && socket.writable) {
                socket.write(res.out, 'latin1');
            }
            if (res.detached || res.killed) {
                socket.end();
            }
        });

        socket.on('close', () => {
            clients.delete(socket);
        });
        socket.on('error', () => {
            clients.delete(socket);
        });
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
        arch,
        target,
        server,
        getClientCount: () => clients.size,
        close
    };
}

/**
 * Parse CLI flags for direct execution.
 * @param {string[]} argv
 */
export function parseCliArgs (argv) {
    const cfg = {
        arch: 'stm32',
        host: '127.0.0.1',
        gdbPort: 0,
        uartPort: 0,
        unixSocketPath: null
    };
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--arch' && i + 1 < argv.length) {
            cfg.arch = argv[++i];
        } else if (arg === '--host' && i + 1 < argv.length) {
            cfg.host = argv[++i];
        } else if (arg === '--gdb-port' && i + 1 < argv.length) {
            cfg.gdbPort = parseInt(argv[++i], 10);
        } else if (arg === '--uart-port' && i + 1 < argv.length) {
            cfg.uartPort = parseInt(argv[++i], 10);
        } else if (arg === '--unix-socket' && i + 1 < argv.length) {
            cfg.unixSocketPath = argv[++i];
        }
    }
    return cfg;
}

const isMain = process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
    const cfg = parseCliArgs(process.argv.slice(2));
    if (!GDB_ARCH_SPECS[cfg.arch]) {
        console.error(`Unsupported --arch '${cfg.arch}'. Expected one of: ${Object.keys(GDB_ARCH_SPECS).join(', ')}`);
        process.exit(1);
    }

    const target = createSimulatedMcuTarget(cfg.arch);
    const gdbServer = await startGdbRspServer({
        host: cfg.host,
        port: Number.isInteger(cfg.gdbPort) ? cfg.gdbPort : 0,
        target
    });
    const uartServer = await startUartBridgeServer({
        host: cfg.host,
        port: Number.isInteger(cfg.uartPort) ? cfg.uartPort : 0,
        unixSocketPath: cfg.unixSocketPath,
        onTxByte: (byte, sendToHost) => {
            // Default loopback echo when launched standalone via CLI.
            sendToHost(byte);
        }
    });

    // Handlers first: the connection line is the caller's signal that the server is ready,
    // and a caller may stop it the moment that line arrives.
    const shutdown = async () => {
        await Promise.all([gdbServer.close(), uartServer.close()]);
        process.exit(0);
    };
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);

    process.stdout.write(`${JSON.stringify({
        host: cfg.host,
        arch: cfg.arch,
        gdbPort: gdbServer.port,
        uartPort: uartServer.port,
        ...(uartServer.unixSocketPath ? {unixSocketPath: uartServer.unixSocketPath} : {})
    })}\n`);
}
