/**
 * The Arcade official build (build.yml, job `arcade-numeric-authoring`) sha256-checks
 * two files of the installed pinned packages. That fingerprint and the comment naming
 * its commit went stale twice when the pin moved (fixed by hand in #2931 and #2929).
 *
 * vendor-pin-fingerprints.json records the fingerprints keyed by the pin commit; this
 * test holds vendor-pins.json, that record and build.yml to one another with no
 * network. When node_modules holds the pinned package, the recorded values are also
 * checked against the real file, so a wrong record cannot pass.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';

// git's blob id, computed here rather than by whichever git is on PATH.
const gitBlobSha = bytes => createHash('sha1')
    .update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`), bytes])).digest('hex');

const ROOT = path.resolve(import.meta.dirname, '..');
const read = f => readFileSync(path.join(ROOT, f), 'utf8');
const pins = JSON.parse(read('vendor-pins.json'));
const record = JSON.parse(read('vendor-pin-fingerprints.json'));
const yml = process.env.BW_BUILD_YML ? readFileSync(process.env.BW_BUILD_YML, 'utf8') : read('.github/workflows/build.yml');

const HOW = 'After a pin move: install the pinned packages, recompute sha256sum (and `git hash-object` for package.json) of the recorded files, update vendor-pin-fingerprints.json and the build.yml lines together.';

/** The arcade-numeric-authoring job body (until the next top-level job id). */
function jobBody (text, id) {
    const lines = text.split('\n');
    const start = lines.findIndex(l => l === `  ${id}:`);
    assert.ok(start >= 0, `build.yml has no \`${id}\` job`);
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++) if (/^ {2}[A-Za-z][\w-]*:\s*$/.test(lines[i])) { end = i; break; }
    return lines.slice(start, end).join('\n');
}
const body = jobBody(yml, 'arcade-numeric-authoring');

test('each recorded fingerprint is keyed by the commit vendor-pins.json currently pins', () => {
    for (const name of Object.keys(record).filter(k => !k.startsWith('_'))) {
        assert.equal(record[name].commit, pins[name], `vendor-pin-fingerprints.json ${name} is at ${record[name].commit} but vendor-pins.json pins ${pins[name]}. ${HOW}`);
    }
    assert.ok(record['bw-circuit-ui'] && record['bw-board'], 'both packages the Arcade build fingerprints are recorded');
});

test('build.yml names the pinned bw-circuit-ui commit and package blob in the fingerprint comment', () => {
    const m = /# CUI ([0-9a-f]{40}), package blob ([0-9a-f]{40})\./.exec(body);
    assert.ok(m, 'the `# CUI <sha>, package blob <sha>.` comment is missing from the arcade-numeric-authoring job');
    assert.equal(m[1], pins['bw-circuit-ui'], `build.yml comment names CUI ${m[1]} but vendor-pins.json pins ${pins['bw-circuit-ui']}. ${HOW}`);
    assert.equal(m[2], record['bw-circuit-ui'].files['package.json'].gitBlob, 'build.yml comment package blob differs from the record. ' + HOW);
});

test('build.yml sha256-checks exactly the recorded fingerprints', () => {
    for (const [name, {files}] of Object.entries(record).filter(([k]) => !k.startsWith('_'))) {
        for (const [file, {sha256}] of Object.entries(files)) {
            const line = new RegExp(`'([0-9a-f]{64})'\\s+packages/scratch-gui/node_modules/${name}/${file.replace(/[.]/g, '\\.')}`).exec(body);
            assert.ok(line, `build.yml has no sha256 check line for ${name}/${file}`);
            assert.equal(line[1], sha256, `build.yml fingerprint for ${name}/${file} is ${line[1]}, the record (keyed to pin ${pins[name]}) says ${sha256}. ${HOW}`);
        }
    }
});

test('when the pinned packages are installed, the record matches the real files', t => {
    let checked = 0;
    const skipped = [];
    for (const [name, {files}] of Object.entries(record).filter(([k]) => !k.startsWith('_'))) {
        for (const [file, want] of Object.entries(files)) {
            const p = path.join(ROOT, 'node_modules', name, file);
            // gate-shapes-allow: a checkout without the pinned package is reported below, not passed.
            if (!existsSync(p)) { skipped.push(`${name}/${file}: not installed`); continue; }
            const pkg = path.join(ROOT, 'node_modules', name, 'package.json');
            const resolved = JSON.parse(readFileSync(pkg, 'utf8'))._resolved;
            // gate-shapes-allow: an installed package at another commit is reported below, not passed.
            if (resolved && !String(resolved).includes(pins[name])) { skipped.push(`${name}: installed ${resolved}`); continue; }
            assert.equal(createHash('sha256').update(readFileSync(p)).digest('hex'), want.sha256, `${name}/${file} sha256 differs from the record`);
            if (want.gitBlob) assert.equal(gitBlobSha(readFileSync(p)), want.gitBlob, `${name}/${file} git blob differs from the record`);
            checked++;
        }
    }
    if (skipped.length) t.diagnostic(`not compared: ${skipped.join('; ')}`);
    if (!checked) t.skip('pinned packages not installed in this checkout');
});
