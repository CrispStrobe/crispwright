// SPDX-License-Identifier: BSD-3-Clause
// Vercel production stopped moving on 2026-11-14 partly because the site grew past Vercel's
// 15,000-file cap, which Vercel reports only after the build. The deploy job now counts first.
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {countFiles, budgetReport, VERCEL_FILE_LIMIT} from '../scripts/check-vercel-file-budget.mjs';

const root = new URL('..', import.meta.url).pathname;

test('the budget counts every file and names the largest folders', () => {
    const dir = mkdtempSync(join(tmpdir(), 'vercel-budget-'));
    try {
        mkdirSync(join(dir, 'examples', 'a'), {recursive: true});
        mkdirSync(join(dir, 'static', 'ldraw', 'parts'), {recursive: true});
        writeFileSync(join(dir, 'index.html'), '');
        for (let i = 0; i < 3; i++) writeFileSync(join(dir, 'examples', 'a', `f${i}`), '');
        for (let i = 0; i < 5; i++) writeFileSync(join(dir, 'static', 'ldraw', 'parts', `p${i}`), '');
        const counted = countFiles(dir);
        assert.equal(counted.total, 9);
        assert.equal(counted.byFolder.get('static/ldraw'), 5);
        const under = budgetReport(counted, 9);
        assert.equal(under.ok, true);
        assert.match(under.message, /^9 files of Vercel's 9 \(largest: static\/ldraw 5, examples\/a 3/);
        assert.equal(budgetReport(counted, 8).ok, false);
        const cli = spawnSync(process.execPath, ['scripts/check-vercel-file-budget.mjs', dir, '--limit', '8'],
            {cwd: root, encoding: 'utf8'});
        assert.equal(cli.status, 1);
        assert.match(cli.stderr, /more files than Vercel accepts: 9 files/);
        const missing = spawnSync(process.execPath, ['scripts/check-vercel-file-budget.mjs', join(dir, 'nope')],
            {cwd: root, encoding: 'utf8'});
        assert.equal(missing.status, 1, 'a missing output directory must not pass as an empty one');
    } finally {
        rmSync(dir, {recursive: true, force: true});
    }
    assert.equal(VERCEL_FILE_LIMIT, 15000);
});

test('the deploy job checks the budget after building and before publishing', () => {
    const workflow = readFileSync(join(root, '.github/workflows/deploy-daily.yml'), 'utf8');
    const build = workflow.indexOf('vercel build --prod');
    const check = workflow.indexOf('node scripts/check-vercel-file-budget.mjs .vercel/output/static');
    const publish = workflow.indexOf('vercel deploy --prebuilt --archive=tgz --prod');
    assert.ok(build > 0 && check > build && publish > check, 'build, then budget, then publish');
});

test('test-only example files stay out of the built site', () => {
    // EXPECTED.md (839 copies) is read by tests from the source tree and never fetched by the app.
    const config = readFileSync(join(root, 'overlay/scratch-gui/webpack.config.js'), 'utf8');
    const examples = config.slice(config.indexOf("from: 'examples'"), config.indexOf("from: 'native-examples'"));
    assert.match(examples, /globOptions: \{ignore: \['\*\*\/EXPECTED\.md'\]\}/);
});
