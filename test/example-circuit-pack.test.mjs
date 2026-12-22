// SPDX-License-Identifier: BSD-3-Clause
// Example circuits ship packed, one circuits.json per example folder, to keep the site under
// Vercel's 15,000-file cap (owner decision 2026-12-22). The build folds them; the app reads
// a member through lib/example-files.js. Both halves are exercised here.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {CIRCUIT_PACK, packedCircuitMember, fetchExampleFile, forgetCircuitPacks}
    from '../overlay/scratch-gui/src/lib/example-files.js';

const root = fileURLToPath(new URL('..', import.meta.url));

test('only circuit*.json directly inside an example folder is a pack member', () => {
    assert.deepEqual(packedCircuitMember('01-blink/circuit.pico.json'), {dir: '01-blink', name: 'circuit.pico.json'});
    assert.deepEqual(packedCircuitMember('examples/01-blink/circuit.json'), {dir: '01-blink', name: 'circuit.json'});
    assert.deepEqual(packedCircuitMember('03-x/circuit-flat.arduino-uno.json'), {dir: '03-x', name: 'circuit-flat.arduino-uno.json'});
    for (const path of ['01-blink/program.bw', '01-blink/controller.json', '01-blink/intro.md',
        `01-blink/${CIRCUIT_PACK}`, 'a/b/circuit.json', 'static/code-examples/x.json']) {
        assert.equal(packedCircuitMember(path), null, path);
    }
});

const fakeSite = files => {
    const calls = [];
    const fetchImpl = async url => {
        calls.push(url);
        return url in files ? new Response(files[url], {status: 200}) : new Response('', {status: 404});
    };
    return {calls, fetchImpl};
};

test('a packed circuit is read from its folder pack, once per folder', async () => {
    forgetCircuitPacks();
    const site = fakeSite({
        'examples/01-blink/circuits.json': JSON.stringify({'circuit.json': {parts: [1]}, 'circuit.pico.json': {parts: [2]}}),
        'examples/01-blink/program.bw': 'DEVICE PICO'
    });
    const pico = await fetchExampleFile('01-blink/circuit.pico.json', {}, site.fetchImpl);
    assert.equal(pico.ok, true);
    assert.deepEqual(await pico.json(), {parts: [2]});
    const base = await fetchExampleFile('examples/01-blink/circuit.json', {}, site.fetchImpl);
    assert.deepEqual(await base.json(), {parts: [1]});
    const missing = await fetchExampleFile('01-blink/circuit.uno.json', {}, site.fetchImpl);
    assert.equal(missing.status, 404, 'an absent member is a 404, so callers keep their own error path');
    const program = await fetchExampleFile('01-blink/program.bw', {}, site.fetchImpl);
    assert.equal(await program.text(), 'DEVICE PICO');
    assert.deepEqual(site.calls, ['examples/01-blink/circuits.json', 'examples/01-blink/program.bw'],
        'one pack request for the folder; other files fetched directly');
});

test('a failed pack is retried, and an aborted request stays aborted', async () => {
    forgetCircuitPacks();
    let up = false;
    const calls = [];
    const fetchImpl = async url => {
        calls.push(url);
        return up ? new Response(JSON.stringify({'circuit.json': {}}), {status: 200}) : new Response('', {status: 503});
    };
    assert.equal((await fetchExampleFile('02-x/circuit.json', {}, fetchImpl)).status, 503,
        'a failed pack keeps its status for the caller');
    up = true;
    assert.equal((await fetchExampleFile('02-x/circuit.json', {}, fetchImpl)).ok, true);
    assert.equal(calls.length, 2);
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(fetchExampleFile('02-x/circuit.json', {signal: controller.signal}, fetchImpl),
        error => error.name === 'AbortError');
});

test('the build packs example circuits and the app reads them only through the helper', () => {
    const config = readFileSync(`${root}overlay/scratch-gui/webpack.config.js`, 'utf8');
    assert.match(config, /class ExampleCircuitPackPlugin/);
    assert.match(config, /\.addPlugin\(new ExampleCircuitPackPlugin\(\)\)/);
    assert.match(config, /PROCESS_ASSETS_STAGE_PRE_PROCESS/, 'it must run after the examples copy');
    // No app code may fetch an example circuit file directly: it no longer exists on the site.
    const sources = [
        'components/tw-pseudocode/circuit-tab.jsx',
        'components/tw-pseudocode/pseudocode-importer-actions.jsx',
        'lib/bw-debug/resolve-netlist.js',
        'lib/example-bench.js',
        'lib/crisplib-basic-firmware.js'
    ].map(rel => readFileSync(`${root}overlay/scratch-gui/src/${rel}`, 'utf8'));
    for (const source of sources) assert.match(source, /fetchExampleFile\(/);
    const all = sources.join('\n');
    assert.doesNotMatch(all, /fetch\(`examples\/\$\{(?:circuitPath|stash\.benchPath)\}`/);
    // Blink benches outside examples/ (static/code-examples/asm-blink/*.json) are plain files;
    // routing them through the pack helper fetched examples/static/... (CI: STC15W408AS).
    assert.match(all, /machine\.circuit\.startsWith\('examples\/'\) \?\s*await fetchExampleFile\(machine\.circuit/);
});

test('no app source fetches an example circuit, bench or fixture by its own file name', () => {
    // fetchExampleBench and the CrispLib firmware export once did (CI: stm32f030 "Circuit HTTP 404").
    const files = readdirSync(`${root}overlay/scratch-gui/src`, {recursive: true})
        .map(file => `overlay/scratch-gui/src/${file}`)
        .filter(file => /\.(?:js|jsx|mjs)$/.test(file) && !file.endsWith('lib/example-files.js'));
    assert.ok(files.length > 500, `walked only ${files.length} app sources`);
    const direct = /\b(?:fetch|fetcher|fetchAsset|fetchImpl|load)\(\s*`examples\/\$\{[^}`]*(?:circuit|bench|fixture)[^}`]*\}/i;
    const offenders = files.filter(file => direct.test(readFileSync(`${root}${file}`, 'utf8')));
    assert.deepEqual(offenders, []);
});
