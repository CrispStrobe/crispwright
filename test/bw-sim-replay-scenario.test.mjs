// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {reviewReplay} from '../scripts/review-robot-replay.mjs';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {validateScenario} from '../scripts/lib/robot-replay-scenario.mjs';

const root = new URL('../', import.meta.url);
test('replay rejects misspelled commands, invalid limits and partial controller ticks', () => {
    const input = {model: 'crane.ldr', phases: [{ms: 5}]};
    for (const phase of [{ms: 0}, {ms: 34}, {ms: 20005}, {ms: 5, motor: {C: 100}},
        {ms: 5, motors: {C: 'stop'}}, {ms: 5, motors: {C: Infinity}}, {ms: 5, expect: null},
        {ms: 5, expect: {freeMm: {line: [5, 2]}}}, {ms: 5, expect: {speed: {A: [1, 2]}}}]) {
        assert.throws(() => validateScenario({...input, phases: [phase]}));
    }
    assert.throws(() => validateScenario({...input, phases: [{ms: 20000}, {ms: 5}]}), /20 s/);
    assert.throws(() => validateScenario({...input, hoistStopsMm: {line: '32'}}), /stop/);
    assert.throws(() => validateScenario({...input, phases: []}), /phases/);
    for (const mat of ['Plain','__proto__',null,42]) assert.throws(() => validateScenario({...input, mat}), /mat/);
    for (const sampleHz of [0, -1, 29.5, '30', null, 201]) {
        assert.throws(() => validateScenario({...input, sampleHz}), /sampleHz/);
    }
});

test('the replay CLI drives the edited crane through both phases and checks the whole recording', async () => {
    const file = fileURLToPath(new URL('test/fixtures/bw-sim/crane-reverse.json', root));
    const {results: [r], exitCode} = await reviewReplay(['--scenario', file, '--trace']);
    assert.equal(exitCode, 0);
    assert.equal(r.durationMs, 6700);
    assert.equal(r.mat, 'plain');
    assert.equal(r.checked, r.total);
    assert.equal(r.exhausted, false);
    assert.equal(r.unresolved, 0);
    assert.equal(r.findings.length, 1);
    const [{second, hit}] = r.findings;
    assert.equal(second, 'ground');
    assert.deepEqual(hit.parts, ['outriggerRF']);
    assert.ok(hit.earliestPossibleTime > 343.47 && hit.time < 343.51, JSON.stringify(hit));
    assert.ok(hit.time >= hit.earliestPossibleTime && hit.time - hit.earliestPossibleTime < 0.05);
    assert.deepEqual(r.failures, []);
    assert.ok(Math.abs(r.hoistStopsMm.hoistCord - 36) < 1e-8);
    assert.deepEqual(r.phases.map(p => p.ms), [5200, 6700]);
    assert.ok(r.phases[1].freeMm.hoistCord - r.phases[0].freeMm.hoistCord > 19);
    assert.ok(r.phases[1].speedDps.C > 295);
    assert.ok(r.phases[1].tensionN.hoistCord > 0);
    assert.equal(r.samples.length, r.frames);
    assert.deepEqual(r.samples[0], r.initial);
    assert.deepEqual(r.samples.filter(s => s.ms >= 5180 && s.ms <= 5215).map(s => s.ms), [5180, 5200, 5215]);
    assert.equal(r.samples.at(-1).ms, 6700);
});

test('30 Hz replay samples completed controller steps and keeps the grid across phase boundaries', async t => {
    const folder = mkdtempSync(join(tmpdir(), 'robot-lab-clock-'));
    t.after(() => rmSync(folder, {recursive: true, force: true}));
    const file = join(folder, 'replay.json');
    writeFileSync(file, JSON.stringify({model: 'crane.ldr', mat: 'plain', sampleHz: 30,
        hoistStopsMm: {hoistCord: 36}, phases: [{ms: 405, motors: {C: -300}}, {ms: 60}, {ms: 40}]}));
    const {results: [r], exitCode} = await reviewReplay(['--scenario', file, '--trace']);
    assert.equal(exitCode, 0);
    assert.equal(r.sampleHz, 30);
    assert.deepEqual(r.samples.map(s => s.ms),
        [0, 30, 65, 100, 130, 165, 200, 230, 265, 300, 330, 365, 400, 405, 430, 465, 500, 505]);
    assert.equal(r.frames, r.samples.length);
    assert.equal(r.samples[10].freeMm.hoistCord.toFixed(2), '85.41');
    const {hit} = r.findings.find(f => f.second === 'ground');
    assert.deepEqual(hit.parts, ['outriggerRF']);
    assert.equal(hit.index, 10);
    assert.ok(hit.earliestPossibleTime > 341.65 && hit.time < 341.72, JSON.stringify(hit));
    assert.equal(r.unresolved, 0);
    t.diagnostic(JSON.stringify(hit));
});

test('sampling each 5 ms pose brackets the slow outrigger crossing against the fixed floor', async t => {
    const folder = mkdtempSync(join(tmpdir(), 'robot-lab-every-step-'));
    t.after(() => rmSync(folder, {recursive: true, force: true}));
    const file = join(folder, 'replay.json');
    writeFileSync(file, JSON.stringify({model: 'crane.ldr', mat: 'plain', sampleHz: 200,
        hoistStopsMm: {hoistCord: 36}, phases: [{ms: 360, motors: {C: -300}}]}));
    const {results: [r], exitCode} = await reviewReplay(['--scenario', file]);
    assert.equal(exitCode, 0);
    assert.equal(r.frames, 73);
    assert.equal(r.unresolved, 0);
    const {hit} = r.findings.find(f => f.second === 'ground');
    assert.equal(hit.index, 68);
    assert.deepEqual(hit.parts, ['outriggerRF']);
    assert.ok(hit.earliestPossibleTime > 341.96 && hit.time < 341.98, JSON.stringify(hit));
});

test('a local hubless model runs from the script directory and reports failed checks without losing later phases', async t => {
    const folder = mkdtempSync(join(tmpdir(), 'robot-lab-script-'));
    t.after(() => rmSync(folder, {recursive: true, force: true}));
    const original = readFileSync(new URL('overlay/scratch-gui/static/sim-lab/models/motor-bench.ldr', root));
    const local = join(folder, 'my motor.ldr'), file = join(folder, 'replay.json');
    writeFileSync(local, original);
    writeFileSync(file, JSON.stringify({model: './my motor.ldr', phases: [
        {ms: 250, motors: {A: 150}, expect: {angleDeg: {A: [10000, 10001]}, speedDps: {A: [145, 155]}}},
        {ms: 80, motors: {A: 'hold'}}, {ms: 100, motors: {A: 'coast'}}, {ms: 175, motors: {A: 'brake'}}
    ]}));
    const {results: [r], exitCode} = await reviewReplay(['--scenario', file]);
    assert.equal(exitCode, 3);
    assert.equal(r.samples, undefined);
    assert.equal(r.mat, undefined);
    assert.equal(r.durationMs, 605);
    assert.deepEqual(r.failures, [{phase: 1, ms: 250, metric: 'angleDeg', key: 'A', min: 10000, max: 10001,
        value: r.phases[0].angleDeg.A}]);
    assert.deepEqual(readFileSync(local), original);
});

test('invalid CLI switches fail before launching an unrelated default run', async () => {
    await assert.rejects(reviewReplay(['--hoist', '--scenario', 'missing.json']), /--scenario FILE/);
    await assert.rejects(reviewReplay(['--trace']), /--scenario FILE/);
    await assert.rejects(reviewReplay(['--scenaro', 'missing.json']), /scenaro/);
    assert.match((await reviewReplay(['--help'])).help, /--scenario FILE/);
});
