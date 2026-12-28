// SPDX-License-Identifier: MPL-2.0
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {githubIdentityMatches} from '../scripts/package-provenance.mjs';
import {buildAndroid} from '../scripts/probes/arcade-android/build.mjs';

const read = async file => JSON.parse(await readFile(new URL('../' + file, import.meta.url), 'utf8'));

test('Arcade exporters use the same immutable supplier revision in the manifest and lock', async () => {
    const name = 'crisp-arcade';
    const sha = (await read('vendor-pins.json'))[name];
    assert.match(sha, /^[0-9a-f]{40}$/);
    const expected = 'github:CrispStrobe/' + name + '#' + sha;
    const {packages} = await read('package-lock.json');
    assert.equal((await read('package.json')).devDependencies[name], expected);
    assert.equal(packages[''].devDependencies[name], expected);
    const entry = packages['node_modules/' + name];
    assert.ok(!entry.link && githubIdentityMatches(entry.resolved, 'CrispStrobe', name, sha));
    assert.equal(entry.license, 'MPL-2.0');
    assert.match(entry.integrity, /^sha512-[A-Za-z0-9+/]{86}==$/);
    assert.equal(packages['node_modules/typescript'].version, entry.dependencies.typescript);
});

test('Android refuses non-APK output before accessing a project or the SDK', async () => {
    await assert.rejects(buildAndroid('game.ts', 'index.html'),
        process.platform === 'linux' && process.arch === 'x64' ? /new .apk path/ : /Linux build host/);
});
