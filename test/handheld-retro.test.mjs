// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {saveHandheldRetro} from '../overlay/scratch-gui/src/lib/bw-machines/handheld-retro.js';

test('firmware saves use the intended local asset and preserve native file bytes', async t => {
    const originalWindow = globalThis.window;
    const originalFetch = globalThis.fetch;
    t.after(() => {
        if (originalWindow) globalThis.window = originalWindow;
        else delete globalThis.window;
        globalThis.fetch = originalFetch;
    });
    let requests = 0;
    let written;
    globalThis.fetch = async (path, {signal}) => {
        signal?.throwIfAborted();
        requests++;
        assert.match(path, /^\.\/static\/crisp(nes|c64)\/dist\/(microbit_v2|pybadge)\//);
        return new Response(await readFile(new URL('../overlay/scratch-gui/' + path, import.meta.url)));
    };
    globalThis.window = {__TAURI__: {core: {invoke: async (command, args) => {
        if (command === 'is_mobile') return false;
        if (command === 'write_temp_project') {
            written = {...args, bytes: Uint8Array.from(args.bytes)};
            return '/tmp/test-firmware';
        }
        if (command === 'share_file_native') return true;
        assert.fail('Unexpected command ' + command);
    }}}};
    await saveHandheldRetro('nes', 'microbit');
    assert.equal(written.filename, 'CrispNES_MicrobitV2_EF08282.hex');
    assert.equal(written.bytes[0], 0x3a);
    await saveHandheldRetro('c64', 'pybadge');
    assert.equal(written.filename, 'CrispC64_PyBadge.uf2');
    assert.deepEqual(Array.from(written.bytes.subarray(0, 4)), [0x55, 0x46, 0x32, 0x0a]);
    await assert.rejects(saveHandheldRetro('nes', 'v1'), /supported handheld/);
    const aborted = AbortSignal.abort();
    await assert.rejects(saveHandheldRetro('c64', 'microbit', aborted), {name: 'AbortError'});
    assert.equal(requests, 2);

    globalThis.fetch = async () => new Response('<!doctype html>');
    await assert.rejects(saveHandheldRetro('nes', 'microbit'), /Unexpected firmware format/);
    globalThis.fetch = async () => new Response(null, {status: 404});
    await assert.rejects(saveHandheldRetro('c64', 'pybadge'), /HTTP 404/);
});
