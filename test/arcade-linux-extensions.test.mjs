// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import test from 'node:test';
import {extensionFile, isArcadeSourceExtension, lockedExtensionOptions, resolveArcadeExtensions} from '../scripts/probes/arcade-linux-aot/extensions.mjs';

const {extensions} = JSON.parse(await readFile(
    new URL('../scripts/probes/arcade-linux-aot/extension-lock.json', import.meta.url), 'utf8'));
const [key, entry] = Object.entries(extensions)[0];
const resolve = dependencies => resolveArcadeExtensions(dependencies, () => false);

test('Every locked extension names a commit, its licence or none, and a hash for each file', () => {
    for (const [name, {commit, licence, files}] of Object.entries(extensions)) {
        assert.match(commit, /^[a-f0-9]{40}$/, name);
        assert.ok(licence === null || /^[\w.-]+$/.test(licence), name);
        assert.ok(Object.hasOwn(files, 'pxt.json'), name);
        for (const hash of Object.values(files)) assert.match(hash, /^[a-f0-9]{64}$/, name);
    }
});

test('Extension sources come only from the lock and must match it', async t => {
    const cache = await mkdtemp(join(tmpdir(), 'bw-arcade-extensions-'));
    const previous = process.env.BW_ARCADE_EXTENSION_CACHE;
    process.env.BW_ARCADE_EXTENSION_CACHE = cache;
    t.after(async () => {
        if (previous === undefined) delete process.env.BW_ARCADE_EXTENSION_CACHE;
        else process.env.BW_ARCADE_EXTENSION_CACHE = previous;
        await rm(cache, {recursive: true, force: true});
    });
    assert.deepEqual(resolve({other: 'github:someone/example#v1.0.0'}).unsupported,
        [['other', 'github:someone/example#v1.0.0', null]]);
    assert.throws(() => resolve({locked: 'github:' + key}), /is not in the local cache\. Run update-extensions\.mjs --fetch/);
    const path = extensionFile(entry, 'pxt.json');
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, '{"files": []}');
    assert.throws(() => resolve({locked: 'github:' + key}), /pxt\.json differs from extension-lock\.json|is not in the local cache/);
    const refused = await lockedExtensionOptions.fetch('https://raw.githubusercontent.com/someone/example/0000000000000000000000000000000000000000/pxt.json');
    assert.equal(refused.status, 404);
});

test('Additional standalone Arcade games resolve their exact extension releases offline', () => {
    const releases = [
        'dumb-dumb1/arcade-encryption#v4.2.1',
        'microsoft/arcade-background-scroll#v0.1.4',
        'riknoll/overworld#v1.1.7',
        'shakao/pxt-countup#v0.0.2',
        'shakao/pxt-gamejam-timer#v0.0.22',
        'theodorthg/pxt-pixelquest#v0.2.0'
    ];
    for (const release of releases) {
        const [repo] = release.split('#');
        const name = repo.split('/')[1];
        assert.equal(isArcadeSourceExtension(name, 'github:' + release), true, release);
        assert.equal(isArcadeSourceExtension(name, 'github:' + repo + '#v999.0.0'), false, repo);
    }
});
