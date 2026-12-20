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
// GitHub globs: `**/` also matches the root, `**` any depth, `*` one segment.
const globRe = entry => new RegExp('^' + entry.replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*\//g, '\0').replace(/\*\*/g, '.+').replace(/\*/g, '[^/]*').replace(/\0/g, '(?:.+/)?') + '$');
const SKIP = new Set(['node_modules', '.git', 'build', 'dist']);
const walk = (dir, out = []) => {
    for (const e of fs.readdirSync(path.join(root, dir), {withFileTypes: true})) {
        if (SKIP.has(e.name)) continue;
        const rel = dir ? `${dir}/${e.name}` : e.name;
        if (e.isDirectory()) walk(rel, out); else out.push(rel);
    }
    return out;
};
const ROOTS = ['.github', 'test', 'scripts', 'overlay/scratch-gui/src', 'packages/scratch-gui/src'];
const files = [...fs.readdirSync(root).filter(f => fs.statSync(path.join(root, f)).isFile()),
    'packages/scratch-gui/package.json', ...ROOTS.flatMap(r => walk(r))];

test('every PR path-scope entry names something that exists', () => {
    assert.ok(entries.length >= 12, 'the scope was read');
    for (const entry of entries) assert.ok(files.some(f => globRe(entry).test(f)), `${entry} matches nothing`);
});

test('the scope covers the files the controls tests import and read', () => {
    const covered = f => entries.some(entry => globRe(entry).test(f));
    for (const f of ['test/i80386-hdd-gui-actual.test.mjs', 'test/i80386-hdd-download.test.mjs',
        'overlay/scratch-gui/src/lib/bw-machines/local-dosbox.js', 'overlay/scratch-gui/src/lib/bw-debug/memory-view.js',
        'overlay/scratch-gui/src/lib/bw-debug/runner-ownership.js', 'scripts/package-provenance.mjs',
        'scripts/run-i80386-hdd-gui-actual.py', 'scripts/read-i80386-hdd-gui-originals.py',
        'scripts/verify-i80386-local-hdd-gui.mjs', 'overlay/scratch-gui/src/lib/distribution-policy.js',
        'overlay/scratch-gui/src/components/tw-pseudocode/debug-drawer.jsx',
        'packages/scratch-gui/src/components/tw-pseudocode/debug-panel.jsx',
        'overlay/scratch-gui/src/components/tw-pseudocode/machine-manager.jsx',
        'package.json', 'package-lock.json', 'packages/scratch-gui/package-lock.json', 'vendor-pins.json',
        PATH_SCOPED_HDD_WORKFLOW, '.github/workflows/build.yml', 'test/helpers/reviewed-repository-identity.mjs']) {
        assert.ok(covered(f), `${f} is read by the controls job but outside the PR path scope`);
    }
    assert.ok(!covered('docs/README.md') && !covered('overlay/scratch-gui/src/lib/robot-mats-ui-state.js'), 'the scope is narrow');
});

test('the workflow stays inside the 64 KiB the originals reader accepts', () => {
    // read-i80386-hdd-gui-originals.py binds workflow byteLength to 1..65536.
    assert.ok(fs.statSync(path.join(root, PATH_SCOPED_HDD_WORKFLOW)).size <= 65536);
});

test('the projection removes exactly the reviewed scope and refuses an altered one', () => {
    const live = fs.readFileSync(path.join(root, PATH_SCOPED_HDD_WORKFLOW), 'utf8');
    const held = hddWorkflowBeforePathScope(PATH_SCOPED_HDD_WORKFLOW, live);
    assert.ok(!held.includes(HDD_PR_PATH_SCOPE) && held.length === live.length - HDD_PR_PATH_SCOPE.length);
    assert.throws(() => hddWorkflowBeforePathScope(PATH_SCOPED_HDD_WORKFLOW, live.replace("      - 'vendor-pins.json'\n", '')));
    assert.throws(() => hddWorkflowBeforePathScope(PATH_SCOPED_HDD_WORKFLOW, live + '\n    paths:\n'));
    assert.equal(hddWorkflowBeforePathScope('.github/workflows/build.yml', 'x'), 'x');
});
