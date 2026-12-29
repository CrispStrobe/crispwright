// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import artifacts from '../overlay/scratch-gui/src/lib/bw-machines/guest-downloads.json' with {type: 'json'};
import {canDownloadGuest, canDownloadGuestOnWeb, guestWebMedia, resolveGuestDownloads} from '../overlay/scratch-gui/src/lib/bw-machines/guest-downloads.js';
import {libraryLicenseUrl, libraryMedia} from '../overlay/scratch-gui/src/lib/bw-machines/library-media.js';
import {createRelayRoomAtMachine, createRelayRoomMachine, frotzDosZip, relayRoomZip} from '../overlay/scratch-gui/src/lib/bw-machines/relay-room.js';

test('Relay Room is a functional XT guest with a pinned lesson and the original DOS interpreter download', () => {
    const row = libraryMedia.find(item => item.id === 'relay-room-dos');
    assert.equal(row.machine, 'i8086');
    assert.equal(row.freedosGuest, createRelayRoomMachine);
    assert.equal(row.guestPackage.localOnly, true);
    assert.equal(row.guestPackage.url, frotzDosZip);
    assert.equal(canDownloadGuest(row.id), true);
    assert.equal(canDownloadGuestOnWeb(row.id), true);
    assert.equal(row.guestFile.required, true);
    assert.equal(row.guestFile.optionalWithDownloads, true);
    assert.equal(row.guestFile.url, relayRoomZip);
    assert.match(relayRoomZip, /[a-f0-9]{40}\/projects\/punyinform-zmachine\/relay-room\.zip$/);
    assert.match(libraryLicenseUrl(row), /[a-f0-9]{40}\/projects\/punyinform-zmachine\/README\.md$/);
});

test('Relay Room refuses an invalid boot disk or a cancelled build before fetching the lesson', async () => {
    await assert.rejects(createRelayRoomMachine(new Blob(), undefined, new Blob()), /720k\/x86BOOT\.img/);
    await assert.rejects(createRelayRoomAtMachine(new Blob(), undefined, new Blob()), /120m\/x86BOOT\.img/);
    const signal = AbortSignal.abort();
    await assert.rejects(createRelayRoomMachine(new Blob(), signal, new Blob()), {name: 'AbortError'});
});

test('Relay Room on AT uses the same licensed story and interpreter with the 1.2 MB FreeDOS disk', async t => {
    const at = libraryMedia.find(item => item.id === 'relay-room-dos-at');
    const xt = libraryMedia.find(item => item.id === 'relay-room-dos');
    assert.equal(at.machine, 'i80386');
    assert.equal(at.freedosGuest, createRelayRoomAtMachine);
    assert.equal(at.guestFile, xt.guestFile);
    assert.equal(at.guestPackage, xt.guestPackage);
    assert.equal(canDownloadGuest(at.id), true);
    assert.equal(canDownloadGuestOnWeb(at.id), true);

    const local = new Blob(['local override']);
    const stop = new Error('test reached the requested download');
    const fetch = t.mock.method(globalThis, 'fetch', async url => {
        const artifact = [artifacts.frotz255, artifacts.freedos1200].find(spec => spec.url === url);
        assert.ok(artifact, `Unexpected guest download: ${url}`);
        return new Response(new Uint8Array(artifact.size));
    });
    await assert.rejects(resolveGuestDownloads(at.id, [null, local, local], {web: true}), /sha256 mismatch/);
    await assert.rejects(resolveGuestDownloads(at.id, [local, null, local], {web: true}), /sha256 mismatch/);
    assert.deepEqual(fetch.mock.calls.map(call => call.arguments[0]), [artifacts.freedos1200.url, frotzDosZip]);
    await assert.rejects(resolveGuestDownloads(at.id, [], {artifacts, invoke (command, args) {
        assert.equal(command, 'download_machine_media');
        assert.deepEqual(args, {artifactId: 'freedos1200'});
        throw stop;
    }}), stop);
    assert.deepEqual(await resolveGuestDownloads(at.id, [local, local, local], {web: true}), [local, local, local]);
    assert.equal(fetch.mock.callCount(), 2);
});

test('Relay Room downloads the exact original interpreter and preserves explicit local overrides', async t => {
    assert.deepEqual(guestWebMedia.frotz255, artifacts.frotz255);
    const {file, ...freedos720} = guestWebMedia.freedos720;
    assert.equal(file, 'freedos-720.img');
    assert.deepEqual(freedos720, artifacts.freedos720);
    assert.equal(new URL(frotzDosZip).host, 'www.ifarchive.org');
    const local = new Blob(['local override']);
    const requests = [];
    t.mock.method(globalThis, 'fetch', async url => {
        requests.push(url);
        const artifact = [artifacts.frotz255, artifacts.freedos720].find(item => item.url === url);
        assert.ok(artifact, `Unexpected guest download: ${url}`);
        return new Response(new Uint8Array(artifact.size));
    });
    await assert.rejects(resolveGuestDownloads('relay-room-dos', [local], {web: true}), /sha256 mismatch/);
    await assert.rejects(resolveGuestDownloads('relay-room-dos', [null, local], {web: true}), /sha256 mismatch/);
    assert.deepEqual(requests, [frotzDosZip, artifacts.freedos720.url]);
    const allLocal = [local, local, local];
    assert.deepEqual(await resolveGuestDownloads('relay-room-dos', allLocal, {web: true}), allLocal);
    assert.equal(requests.length, 2);
    await assert.rejects(resolveGuestDownloads('relay-room-dos', [local], {artifacts, invoke (command, args) {
        assert.equal(command, 'download_machine_media');
        assert.equal(args.artifactId, 'frotz255');
        return new Uint8Array(artifacts.frotz255.size);
    }}), /Download checksum differs for frotz255/);
});
