// RENAME-CW: the applied rename phases must stay applied. `--check` names every
// file:line a rule would still rewrite, so a regression (an old repository URL or
// the old product name in Markdown prose) fails here by name.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {readFileSync, existsSync} from 'node:fs';
import {APPLIED, EXCLUDED, KEPT, RULES, isExcluded, rewrite, run} from '../scripts/rename-cw.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');

test('rename-cw --check: no old name left for an applied rule', () => {
    const lines = [];
    const {changed} = run({root: ROOT, mode: 'check', log: line => lines.push(line)});
    assert.equal(changed.length, 0, `run node scripts/rename-cw.mjs\n${lines.slice(0, 60).join('\n')}`);
});

test('rename-cw rules rewrite the old names and keep the kept identifiers', () => {
    assert.ok(APPLIED.length > 0);
    const input = [
        'See [CrispStrobe/brickwright-lite](https://github.com/CrispStrobe/brickwright-lite/pull/12).',
        'API: https://api.github.com/repos/CrispStrobe/brickwright/actions.',
        'Engine: CrispStrobe/bw-board, designer CrispStrobe/bw-circuit-ui, bridges CrispStrobe/brickwright-bridges.',
        "Brickwright's editor and BrickWright Lite.",
        'Kept: `Brickwright`, https://brickwright.vercel.app/brickwright-version.json, Brickwright Legacy,',
        'https://github.com/CrispStrobe/brickwright-cad, https://github.com/CrispStrobe/brickwright-legacy,',
        '`window.__brickwrightStore`, scripts/lib/brickwright-repository.mjs, Brickwright-Monitor, wasm32-brickwright.'
    ].join('\n');
    const {text} = rewrite('docs/EXAMPLE.md', input);
    assert.equal(text, [
        'See [CrispStrobe/brickwright-lite](https://github.com/CrispStrobe/crispwright/pull/12).',
        'API: https://api.github.com/repos/CrispStrobe/crispwright/actions.',
        'Engine: CrispStrobe/cw-board, designer CrispStrobe/cw-circuit-ui, bridges CrispStrobe/crispwright-bridges.',
        "CrispWright's editor and CrispWright Lite.",
        'Kept: `Brickwright`, https://brickwright.vercel.app/brickwright-version.json, Brickwright Legacy,',
        'https://github.com/CrispStrobe/brickwright-cad, https://github.com/CrispStrobe/brickwright-legacy,',
        '`window.__brickwrightStore`, scripts/lib/brickwright-repository.mjs, Brickwright-Monitor, wasm32-brickwright.'
    ].join('\n'));
    assert.equal(rewrite('docs/EXAMPLE.md', text).hits.length, 0, 'idempotent');
    const code = rewrite('scripts/example.mjs', input).text;
    assert.match(code, /github\.com\/CrispStrobe\/crispwright\/pull\/12/, 'phase B: repository URLs in code');
    assert.match(code, /CrispStrobe\/cw-board, designer CrispStrobe\/cw-circuit-ui, bridges CrispStrobe\/crispwright-bridges/);
    assert.match(code, /Brickwright's editor/, 'UI strings and identifiers are phase D');
    assert.equal(rewrite('overlay/x.js', "import {setEngine} from 'bw-circuit-ui/engine.js'; import 'bw-board/board.js'; // bw-board-ready, bw-boards stay").text,
        "import {setEngine} from 'cw-circuit-ui/engine.js'; import 'cw-board/board.js'; // bw-board-ready, bw-boards stay", 'phases B/C: the package keys');
    assert.equal(rewrite('scripts/x.mjs', "'src/assembler/bw-board/z80.js'").text, "'src/assembler/bw-board/z80.js'", 'crispbasic keeps its own directory');
    for (const kept of ['// Copyright (c) 2026 Brickwright contributors', 'BSD-3-Clause, copyright 2026 Brickwright\ncontributors.',
        "const slug = 'CrispStrobe/brickwright-lite';"]) {
        assert.equal(rewrite('docs/EXAMPLE.md', kept).text, kept, kept);
        assert.equal(rewrite('scripts/example.mjs', kept).text, kept, kept);
    }
});

test('rename-cw never rewrites historical records, vendored trees or data', () => {
    for (const file of ['HISTORY.md', 'lanes/2026-12-22-x.md', 'docs/receipts/a/b.md', 'docs/validation/x/README.md',
        'packages/crisp-basic/README.md', 'docs/app-store-metadata.md', 'package-lock.json', 'vendor-pins.json',
        'docs/EXAMPLE-2026-09-29.md', 'LICENSE', 'THIRD-PARTY-NOTICES.md']) {
        assert.ok(isExcluded(file), file);
    }
    for (const file of ['README.md', 'PLAN.md', 'docs/EXAMPLE.md', 'notes/circuits.md']) assert.ok(!isExcluded(file), file);
    assert.ok(EXCLUDED.length && KEPT.length && RULES.length);
});

// --check judges text the rename may touch; the build judges what code imports. They must
// agree: no tracked source may import a package by a key this tree no longer installs, even
// where the rename is excluded (sealed or synced bytes). #2960 first slipped past local proof
// that way: a hash-approved file kept importing the old engine key and webpack could not resolve it.
test('no tracked source imports a renamed package key; the current keys resolve from both install roots', () => {
    const OLD = ['bw', 'board'].join('-') + '|' + ['bw', 'circuit', 'ui'].join('-');
    const importOf = new RegExp(`(?:\\bfrom\\s*|\\bimport\\s*\\(\\s*(?:/\\*[^*]*\\*/\\s*)?|\\bimport\\s+|\\brequire(?:\\.resolve)?\\(\\s*)['"\`](${OLD})(?:/[^'"\`]*)?['"\`]`, 'g');
    // gate-shapes-allow: lists this checkout's tracked files, the same git the rename script reads.
    const files = execFileSync('git', ['ls-files', '-z', '--', '*.js', '*.jsx', '*.mjs', '*.cjs'], {cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28})
        .split('\0').filter(Boolean)
        .filter(file => !/^(lanes|docs\/receipts|docs\/validation|docs\/evidence|test\/fixtures\/(?!cardiac-lab|cp1-panel))\//.test(file))
        .filter(file => !['scripts/rename-cw.mjs', 'test/rename-cw.test.mjs'].includes(file));
    const offenders = [];
    for (const file of files) {
        let text;
        try { text = readFileSync(path.join(ROOT, file), 'utf8'); } catch { continue; }
        for (const m of text.matchAll(importOf)) offenders.push(`${file}:${text.slice(0, m.index).split('\n').length}: ${m[0]}`);
    }
    assert.deepEqual(offenders, [], 'these import a package key that is no longer installed');
    for (const root of ['', 'packages/scratch-gui/']) {
        if (!existsSync(path.join(ROOT, root, 'node_modules'))) continue;
        for (const name of ['cw-board', 'cw-circuit-ui']) {
            assert.ok(existsSync(path.join(ROOT, root, 'node_modules', name, 'package.json')), `${root}node_modules/${name} is installed`);
        }
        for (const name of OLD.split('|')) {
            assert.ok(!existsSync(path.join(ROOT, root, 'node_modules', name)), `${root}node_modules/${name} is not a second engine copy`);
        }
    }
});
