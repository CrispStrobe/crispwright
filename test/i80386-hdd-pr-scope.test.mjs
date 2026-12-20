// The 386 HDD workflow runs its PR-time `controls` job only when a file that job reads
// changes (test/helpers/reviewed-pr-path-scope.mjs). A scope that names a moved or
// misspelled file would skip the job silently, so every entry must still match.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {HDD_PR_PATH_SCOPE, PATH_SCOPED_HDD_WORKFLOW, hddWorkflowBeforePathScope} from './helpers/reviewed-pr-path-scope.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const entries = [...HDD_PR_PATH_SCOPE.matchAll(/^      - '([^']+)'$/gm)].map(m => m[1]);
const listed = dir => fs.readdirSync(path.join(root, dir), {recursive: true}).map(f => path.posix.join(dir, String(f).split(path.sep).join('/')));

test('every PR path-scope entry names something that exists', () => {
    assert.ok(entries.length >= 20, 'the scope was read');
    for (const entry of entries) {
        if (!entry.includes('*')) {
            assert.ok(fs.existsSync(path.join(root, entry)), `${entry} no longer exists`);
            continue;
        }
        const dir = entry.slice(0, entry.indexOf('*')).replace(/\/[^/]*$/, '');
        const re = new RegExp('^' + entry.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '.+').replace(/(?<!\.\+)\*/g, '[^/]*') + '$');
        assert.ok(listed(dir).some(f => re.test(f)), `${entry} matches nothing`);
    }
});

test('the scope covers the files the controls tests import and read', () => {
    const covered = f => entries.some(entry => entry.includes('*')
        ? new RegExp('^' + entry.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '.+').replace(/(?<!\.\+)\*/g, '[^/]*') + '$').test(f)
        : entry === f);
    for (const f of ['test/i80386-hdd-gui-actual.test.mjs', 'test/i80386-hdd-download.test.mjs',
        'overlay/scratch-gui/src/lib/bw-machines/local-dosbox.js', 'overlay/scratch-gui/src/lib/bw-debug/memory-view.js',
        'overlay/scratch-gui/src/lib/bw-debug/runner-ownership.js', 'scripts/package-provenance.mjs',
        PATH_SCOPED_HDD_WORKFLOW, '.github/workflows/build.yml', 'test/helpers/reviewed-repository-identity.mjs']) {
        assert.ok(covered(f), `${f} is read by the controls job but outside the PR path scope`);
    }
});

test('the projection removes exactly the reviewed scope and refuses an altered one', () => {
    const live = fs.readFileSync(path.join(root, PATH_SCOPED_HDD_WORKFLOW), 'utf8');
    const held = hddWorkflowBeforePathScope(PATH_SCOPED_HDD_WORKFLOW, live);
    assert.ok(!held.includes(HDD_PR_PATH_SCOPE) && held.length === live.length - HDD_PR_PATH_SCOPE.length);
    assert.throws(() => hddWorkflowBeforePathScope(PATH_SCOPED_HDD_WORKFLOW, live.replace("      - 'vendor-pins.json'\n", '')));
    assert.throws(() => hddWorkflowBeforePathScope(PATH_SCOPED_HDD_WORKFLOW, live + '\n    paths:\n'));
    assert.equal(hddWorkflowBeforePathScope('.github/workflows/build.yml', 'x'), 'x');
});
