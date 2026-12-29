// SPDX-License-Identifier: BSD-3-Clause
// Only expose EV3 frames. The native command owns the TCP stream and unlock.
const checkedFrame = bytes => {
    if (!(bytes instanceof Uint8Array || Array.isArray(bytes)) ||
        bytes.length < 5 || bytes.length > 1024 ||
        (bytes[0] | (bytes[1] << 8)) !== bytes.length - 2 ||
        bytes.some(byte => !Number.isInteger(byte) || byte < 0 || byte > 255)) {
        throw new Error('Invalid EV3 Wi-Fi frame');
    }
    return bytes;
};

const disconnected = () => new Error('EV3 Wi-Fi connection closed');

const installEv3Wifi = (vm, hostWindow = typeof window === 'undefined' ? null : window) => {
    const runtime = vm && vm.runtime;
    const core = hostWindow?.__TAURI__?.core;
    if (!runtime || runtime.openEv3Wifi || typeof core?.invoke !== 'function') return () => {};

    let current = null;
    const reset = () => {
        if (current) current.close();
    };
    const open = ({host, port = 5555, serial = '001653000000', onClose}) => {
        if (typeof host !== 'string' || host.length > 253 ||
            !/^(?:[\w.-]+|[a-f0-9.]*:[a-f0-9:.]+)$/i.test(host) ||
            !Number.isInteger(port) || port < 1 || port > 65535 ||
            typeof serial !== 'string' || !/^[a-z0-9]{1,32}$/i.test(serial)) {
            throw new Error('Invalid EV3 Wi-Fi address or serial number');
        }
        reset();
        let id;
        let closed = false;
        const pending = new Set();
        const release = async sessionId => {
            try {
                await core.invoke('ev3_wifi_disconnect', {sessionId});
            } catch {
                // Already retired locally. Never reuse this ID after a native error.
            }
        };
        const close = () => {
            if (closed) return;
            closed = true;
            current = null;
            for (const reject of pending) reject(disconnected());
            pending.clear();
            if (onClose) onClose();
            if (id) return release(id);
        };
        current = {close};
        const ensureOpen = () => {
            if (closed) throw disconnected();
        };
        // Remove each waiter on completion, including for continuous sensor polling.
        const untilClosed = operation => new Promise((resolve, reject) => {
            pending.add(reject);
            operation.then(resolve, reject).finally(() => pending.delete(reject));
            if (closed) reject(disconnected());
        });
        const connect = async () => {
            const address = host.includes(':') ? `[${host}]:${port}` : `${host}:${port}`;
            if (await runtime.confirmAsync(`Allow this project to control the EV3 at ${address} over Wi-Fi?`) !== true) {
                throw new Error('EV3 Wi-Fi connection declined');
            }
            ensureOpen();
            id = await core.invoke('ev3_wifi_connect', {host, port, serial});
            if (closed) await release(id);
            if (!id) throw disconnected();
        };
        const ready = untilClosed(connect()).catch(error => {
            close();
            throw error;
        });
        // Capture the bytes now. Serialise before crossing IPC so parallel
        // Scratch scripts cannot reorder commands or consume each other's reply.
        let tail = ready;
        const exchange = async data => {
            ensureOpen();
            if (pending.size >= 64) {
                close();
                throw new Error('EV3 Wi-Fi command queue full');
            }
            const frame = Array.from(checkedFrame(data));
            const expectReply = !(frame[4] & 0x80);
            const run = async () => {
                ensureOpen();
                const reply = await core.invoke('ev3_wifi_exchange', {sessionId: id, frame, expectReply});
                ensureOpen();
                if (!expectReply && !reply.length) return new Uint8Array(0);
                checkedFrame(reply);
                if (!expectReply || reply[2] !== frame[2] || reply[3] !== frame[3] ||
                    (reply[4] !== 2 && reply[4] !== 4)) {
                    throw new Error('Unexpected EV3 Wi-Fi reply');
                }
                return Uint8Array.from(reply);
            };
            tail = untilClosed(tail.then(run)).catch(error => {
                close();
                throw error;
            });
            return tail;
        };
        return {ready, exchange, close};
    };

    runtime.openEv3Wifi = open;
    runtime.on('PROJECT_LOADED', reset);
    runtime.on('RUNTIME_DISPOSED', reset);
    hostWindow.addEventListener('pagehide', reset);
    return () => {
        if (runtime.openEv3Wifi === open) delete runtime.openEv3Wifi;
        runtime.removeListener('PROJECT_LOADED', reset);
        runtime.removeListener('RUNTIME_DISPOSED', reset);
        hostWindow.removeEventListener('pagehide', reset);
        reset();
    };
};

export default installEv3Wifi;
