// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join, relative} from 'node:path';
import {buildArcadeProbe, compileArcadeProbeHost} from './build.mjs';
import {readArcadeProbeInput} from './project.mjs';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';

const [output, archive] = process.argv.slice(2);
assert.ok(output && archive && process.argv.length === 4,
    'Usage: node verify-gpa-replay.mjs <output-directory> <archived files.json>');
const digest = value => createHash('sha256').update(value).digest('hex');
const bytes = await readFile(archive);
assert.equal(digest(bytes), '3be56099e09e0aefed0489847715c319ad6c1473b5f00158e65e27c522913116');
const original = JSON.parse(bytes);
const files = await readArcadeProbeInput('pxt.json', path => original[relative('.', path)]);
await mkdir(output);
const host = compileArcadeProbeHost(join(output, 'host.o'));
const built = await buildArcadeProbe(files['main.ts'], join(output, 'build'), 'gpa.ts', files, host);
const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};
const receipts = [];
for (const test of [
    {name: 'single-a', classes: '1', grades: ['A'], expected: '4.00'},
    {name: 'a-and-pass', classes: '2', grades: ['A', 'P'], expected: '4.00'}
]) {
    const directory = join(output, test.name);
    await mkdir(directory);
    const input = {240: '+a', 280: '-a', 560: 'key=' + test.classes, 640: 'key=enter'};
    for (const [index, grade] of test.grades.entries()) {
        input[960 + index * 480] = 'key=' + grade;
        input[1040 + index * 480] = 'key=enter';
    }
    const until = 2000;
    const steps = Array.from({length: until / 20}, (_, index) => input[index * 20] ?
        input[index * 20] + '@20' : 'wait=20');
    const trace = execFileSync(built.elfPath, ['--probe', directory, ...steps], {env, encoding: 'utf8'})
        .trim().split('\n').map(line => JSON.parse(line));
    assert.equal(trace[0].dialog, 'splash');
    assert.equal(trace[25].dialog, 'number');
    assert.equal(trace[47].dialog, 'string');
    assert.equal(trace.at(-1).dialog, 'splash');
    assert.notEqual(digest(await readFile(join(directory, 'frame-0.rgb'))),
        digest(await readFile(join(directory, 'frame-' + trace.at(-1).frame + '.rgb'))));
    let pinned;
    await recordOriginal(files['main.ts'], [{name: test.name, edgesAt: index => {
        const action = input[index * 20];
        if (!action) return [];
        const key = action.slice(4);
        return action.startsWith('key=') ? [{kind: 'prompt-key', key: key === 'enter' ? 'Enter' : key}] :
            [{button: 'A', down: action === '+a'}];
    }}], {fps: 50, seconds: until / 1000, files: original, globalsOf: ['gpa']}, (_name, result) => { pinned = result; });
    assert.equal(pinned.status, 'ok', JSON.stringify(pinned).slice(0, 1000));
    const last = pinned.samples.at(-1);
    assert.deepEqual(last.globals, {gpa: test.expected});
    const {pix, palette} = pinned.frames[last.frame];
    const expected = Buffer.from(pix.replace(/[0-9a-f]/g, index => palette[parseInt(index, 16)]), 'hex');
    const actual = await readFile(join(directory, 'frame-' + trace.at(-1).frame + '.rgb'));
    assert.equal(digest(actual), digest(expected), test.name + ' final splash RGB');
    receipts.push({name: test.name, result: last.globals.gpa, sha256: digest(actual), input});
    console.log(`${test.name}: ${last.globals.gpa}, exact final RGB`);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({sourceSha256: digest(bytes), receipts}, null, 2) + '\n');
