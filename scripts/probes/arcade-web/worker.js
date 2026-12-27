// SPDX-License-Identifier: BSD-3-Clause
// This source is appended to the Emscripten factory inside a dedicated worker.
let game;
const held = new Map();

function edge ({source, down, code, button}) {
    if (held.has(source) === down) return;
    const mapped = code ? game._key(code, down) : button;
    const id = down ? mapped : held.get(source);
    if (!down) held.delete(source);
    if (id > 0 && !Array.from(held.values()).includes(id)) game._button(id, down);
    if (down) held.set(source, id);
}

function snapshot () {
    const path = '/settings';
    if (!game._save()) throw new Error('Could not write settings');
    if (!game.FS.analyzePath(path).exists) return;
    const bytes = game.FS.readFile(path);
    game.FS.unlink(path);
    postMessage({type: 'save', bytes}, [bytes.buffer]);
}

function advance (blocks) {
    const reset = game._tick();
    snapshot();
    if (reset) {
        postMessage({type: 'reset'});
        return;
    }
    const width = game._width();
    const height = game._height();
    const start = game._frame() >>> 2;
    const pixels = start ? game.HEAPU32.slice(start, start + width * height) : null;
    const samples = new Int16Array(441 * blocks);
    for (let i = 0; i < blocks; i++) {
        const offset = game._audio() >>> 1;
        samples.set(game.HEAP16.subarray(offset, offset + 441), 441 * i);
    }
    postMessage({type: 'frame', width, height, pixels, samples},
        pixels ? [samples.buffer, pixels.buffer] : [samples.buffer]);
}

self.onmessage = async ({data}) => {
    try {
        switch (data.type) {
        case 'load':
            game = await createGame({wasmBinary: data.wasm});
            postMessage({type: 'loaded', id: game.UTF8ToString(game._project_id())});
            break;
        case 'begin':
            if (data.bytes) game.FS.writeFile('/settings', data.bytes);
            game._begin(crypto.getRandomValues(new Uint32Array(1))[0]);
            // The import belongs to rt_start. Leave the path free for the
            // next atomic rename so MEMFS never hands us the old bytes.
            if (data.bytes) game.FS.unlink('/settings');
            advance(0);
            break;
        case 'input':
            edge(data);
            snapshot();
            break;
        case 'tick':
            advance(data.blocks);
            break;
        case 'pause':
            game._pause_clock(data.paused);
            break;
        }
    } catch (error) {
        postMessage({type: 'error', message: String(error)});
    }
};
