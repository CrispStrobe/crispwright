// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {sha256Hex} from '../overlay/scratch-gui/src/lib/bw-machines/activate.js';
import {libraryMedia, loadLibraryFloppy} from '../overlay/scratch-gui/src/lib/bw-machines/library-media.js';
import {runMachineConfig} from '../overlay/scratch-gui/src/lib/bw-machines/run-machine.js';

const entry = libraryMedia.find(item => item.id === 'pdos86-mit-at');
const rtcEntry = libraryMedia.find(item => item.id === 'pdos86-at');

test('PDOS MIT AT/CGA downloads the reviewed BIOS and disk into the Controller route', async t => {
    const {atCgaBios, sha256} = entry.localFloppy;
    assert.equal(rtcEntry.localFloppy.atCgaBios, undefined);
    assert.equal(sha256, rtcEntry.localFloppy.sha256);
    assert.match(entry.revision, /^[a-f0-9]{40}$/);
    assert.match(atCgaBios.sha256, /^[a-f0-9]{64}$/);
    assert.ok(atCgaBios.url.endsWith('/' + entry.revision + '/projects/pdos86/at-bios.rom'));

    const floppy = new Uint8Array(360 * 1024);
    const bios = new Uint8Array(65536);
    const item = {...entry, localFloppy: {...entry.localFloppy, sha256: await sha256Hex(floppy),
        atCgaBios: {...atCgaBios, sha256: await sha256Hex(bios)}}};
    const downloads = [];
    let firmware = bios;
    t.mock.method(globalThis, 'fetch', async url => {
        downloads.push(String(url));
        return new Response(String(url).endsWith('/at-bios.rom') ? firmware : floppy);
    });
    const media = await loadLibraryFloppy(item);
    const opts = {fetcher: media.fetcher, controllerConsole: true, dispatch: t.mock.fn(detail => {
        assert.equal(detail.machinePreset, 'at-cga');
        assert.equal(detail.kind, 'i80386');
        assert.equal(detail.slotId, 'floppy');
        assert.deepEqual(detail.bytes, floppy);
        assert.deepEqual(detail.i80386Media, {bios});
        assert.equal(detail.machineView, 'controller');
    })};
    await runMachineConfig(media.config, opts);
    assert.equal(opts.dispatch.mock.callCount(), 1);
    assert.deepEqual(downloads, [new URL('flop360.img', atCgaBios.url).href, atCgaBios.url]);

    firmware = Uint8Array.from(bios);
    firmware[0] = 1;
    await assert.rejects(runMachineConfig(media.config, opts), /sha256 mismatch/i);
    assert.equal(opts.dispatch.mock.callCount(), 1);
});
