/**
 * Removing a browser gate from build.yml must fail a test BY NAME.
 *
 * The shard partition (browser-gate-shards) and the step census see the gates that
 * are in the file; neither notices one that was deleted. test/fixtures/browser-gate-steps.json
 * is the declared list. Deleting a gate step fails "declared gate is still in build.yml"
 * naming it; adding one fails "every gate in build.yml is declared" naming it, so the list
 * cannot silently lag. Retiring a gate on purpose means editing the list in the same PR.
 * BW_BUILD_YML points the test at a mutated copy (how the deletion was proven).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {parseJobs, gateJob, isBrowserStep} from '../scripts/lib/workflow-gates.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const yml = readFileSync(process.env.BW_BUILD_YML || path.join(ROOT, '.github/workflows/build.yml'), 'utf8');
const declared = JSON.parse(readFileSync(path.join(ROOT, 'test/fixtures/browser-gate-steps.json'), 'utf8'));
const job = gateJob(parseJobs(yml));
const present = new Set(job.steps.filter(s => isBrowserStep(s.name)).map(s => s.name));

test('the declared gate list is real and lives in the gate job', () => {
    assert.equal(job.id, declared.job, `the gate job is ${job.id}, the list declares ${declared.job}`);
    assert.equal(new Set(declared.steps).size, declared.steps.length, 'declared gate names are unique');
    assert.ok(declared.steps.length >= 250, `only ${declared.steps.length} gates declared`);
    assert.ok(declared.steps.every(isBrowserStep), 'every declared name is a `Browser gate/benchmark — ` step');
});

for (const name of declared.steps) {
    test(`declared gate is still in build.yml: ${name}`, () => {
        assert.ok(present.has(name), `browser gate step "${name}" was removed from build.yml (job ${job.id}). If that is intended, delete it from test/fixtures/browser-gate-steps.json in the same PR.`);
    });
}

test('every gate in build.yml is declared', () => {
    const known = new Set(declared.steps);
    const extra = [...present].filter(n => !known.has(n));
    assert.deepEqual(extra, [], 'browser gate step(s) in build.yml missing from test/fixtures/browser-gate-steps.json:\n  ' + extra.join('\n  '));
});
