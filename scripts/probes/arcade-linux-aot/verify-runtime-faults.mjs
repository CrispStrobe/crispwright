// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join, relative, resolve} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildArcadeProbe, compileArcadeProbeHost} from './build.mjs';
import {readArcadeProbeProject} from './project.mjs';

const [destination, corpusPath] = process.argv.slice(2);
assert.ok(destination && corpusPath, 'Usage: node verify-runtime-faults.mjs output-directory corpus-directory');
const output = resolve(destination);
const corpus = resolve(corpusPath);
const cases = [
    {id: '36d600f3caf82807a9ea34ac', repo: 'MiroTotev/demo_arcade', line: 26, operation: 'animation.stopAnimation',
        expected: "Cannot read properties of null (reading 'fields')"},
    {id: 'c9249754cd88bab3894ebad9', repo: 'issue4th/untitled', line: 216, operation: 'statusbar.value',
        expected: 'Expected type StatusBarSprite but received type null'},
    {id: 'f78c69c5bb01a9642261f203', repo: 'PomPomMom/base-code-conditionals', line: 33, operation: 'mySprite3.vy',
        expected: 'Expected type Sprite but received type null', button: 'A'},
    {id: 'b0663216c88e0e21952fd81e', repo: 'GustavLK/sep1-spil', line: 80, operation: 'Spiller.setVelocity',
        expected: 'Expected type Sprite but received type null', button: 'right'}
];
const index = (await readFile(join(corpus, 'corpus.jsonl'), 'utf8')).trim().split('\n').map(line => JSON.parse(line));
const rows = new Map(index.map(row => [row.id, row]));
const sha256 = value => createHash('sha256').update(value).digest('hex');
const commands = ['right', 'a', 'left', 'b', 'wait=200'];
const taps = ['right', 'A', 'left', 'B'];
const edges = buttons => sample => sample === 2 ?
    buttons.flatMap(button => [{button, down: true}, {button, down: false}]) : [];
const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};

await mkdir(output, {recursive: true});
const host = compileArcadeProbeHost(join(output, 'host.o'));
const receipts = [];
for (const test of cases) {
    const row = rows.get(test.id);
    assert.ok(row, 'Missing the Cycle 112 project ' + test.id);
    const file = 'projects/' + test.id + '/files.json';
    const original = JSON.parse(await readFile(join(corpus, file), 'utf8'));
    const digest = sha256(JSON.stringify(Object.fromEntries(
        Object.keys(original).sort().map(key => [key, original[key]])
    )));
    assert.equal(digest, row.filesSha256);
    assert.ok(original['main.ts'].split('\n')[test.line - 1].includes(test.operation));
    const project = await readArcadeProbeProject('pxt.json', path => original[relative('.', path)]);
    const filename = file + '/main.ts';
    const build = await buildArcadeProbe(project['main.ts'], join(output, test.id), filename, project, host);
    const native = {};
    const schedule = [{name: 'audit', edgesAt: edges(taps)}];
    const nativeSchedule = [['audit', commands]];
    if (test.button) {
        schedule.push({name: 'idle', edgesAt: edges([])}, {name: 'trigger', edgesAt: edges([test.button])});
        nativeSchedule.push(['idle', ['wait=200']], ['trigger', [test.button.toLowerCase(), 'wait=200']]);
    }
    for (const [phase, args] of nativeSchedule) {
        const run = spawnSync(build.elfPath, ['--probe', build.work, ...args], {env, encoding: 'utf8', timeout: 5000});
        assert.equal(run.status, phase === 'idle' ? 0 : 1, test.repo);
        if (phase !== 'idle') {
            assert.ok(run.stderr.includes(filename + ':' + test.line + ': Arcade sprite reference is null'), run.stderr);
        }
        native[phase] = {status: run.status, diagnostic: run.stderr.trim()};
    }

    const pxt = {};
    await recordOriginal(original['main.ts'], schedule, {files: original, seconds: 0.3, fps: 100}, (phase, result) => {
        assert.equal(result.status, phase === 'idle' ? 'ok' : 'error', JSON.stringify(result).slice(0, 1000));
        if (phase !== 'idle') assert.ok(result.error.includes(test.expected), result.error);
        assert.equal(result.samples.length === 0, !test.button, test.repo);
        pxt[phase] = {status: result.status, error: result.error, lastSampleMs: result.samples.at(-1)?.t ?? null};
    });
    receipts.push({repo: test.repo, digest, filename, line: test.line, button: test.button ?? null, native, pxt});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({commands, receipts}, null, 2) + '\n');
console.log('Pinned MakeCode reproduced all four native null-sprite faults.');
