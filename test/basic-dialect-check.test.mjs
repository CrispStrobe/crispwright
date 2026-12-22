// SPDX-License-Identifier: BSD-3-Clause
// BBC BASIC on a Microsoft, Commodore or Locomotive profile is refused before
// the run, naming the line, the construct and the profiles that run it
// (re-landed from the closed #2639; see notes/retro-machines.md).
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {basicDialectChecked, basicDialectRefusal, bbcOnlyFeature} from '../overlay/scratch-gui/src/lib/basic-dialect-check.js';
import {codeExampleStage} from '../overlay/scratch-gui/src/lib/code-example-stage.js';
import retroBasicExamples from '../overlay/scratch-gui/src/lib/code-example-retro-basic.js';
import {basicProfileFor} from '../overlay/scratch-gui/src/lib/bw-matrix/code-languages.js';
import {codeDocumentEditorClass, codeEditorMethod} from './helpers/code-document-editor.mjs';
import {readPseudocodeImporterSource} from '../scripts/lib/pseudocode-importer-source.mjs';

const DEVICE = {'c64-basic': 'c64', cpcbasic: 'cpc6128', 'crispbasic-cpc': 'cpc6128'};
const profileOf = (device, id) => {
    const profile = basicProfileFor(device, id);
    return profile?.id === id ? profile : null;
};
const starterDir = new URL('../packages/crisp-basic/examples/electron-starter/', import.meta.url);
const starters = async () => {
    const {programs} = JSON.parse(await readFile(new URL('manifest.json', starterDir), 'utf8'));
    return Promise.all(programs.map(async ({id, file}) => ({id, source: await readFile(new URL(file, starterDir), 'utf8')})));
};

test('every Electron Starter listing is refused on Microsoft, Commodore, Locomotive and Compact dialects', async () => {
    const programs = await starters();
    assert.equal(programs.length, 19);
    for (const {id, source} of programs) {
        for (const dialect of ['ms', 'cbm', 'locomotive', 'compact']) {
            const refusal = basicDialectRefusal(source, {dialect, label: 'Test BASIC', runners: ['A', 'B', 'C']});
            assert.ok(refusal, `${id} on ${dialect}`);
            assert.equal(refusal.feature, 'PROC call', id);
            assert.match(refusal.message, new RegExp(`^Line ${refusal.line} uses PROC call, which is BBC BASIC\\. Test BASIC `));
            assert.match(refusal.message, /Run this program with A, B or C\.$/);
        }
        for (const dialect of ['bbc', 'sinclair', 'tiny-basic', 'elks', undefined]) {
            assert.equal(basicDialectRefusal(source, {dialect, label: 'x'}), null, `${id} on ${dialect}`);
        }
    }
});

test('constructs are found per statement, outside strings and comments, and not as variable names', () => {
    const cases = [
        ['10 PRINT "REPEAT":REM ENDPROC\n20 PROCESS=1\n30 LOCALE=2\n40 REPEAT=3\n50 PROCX', null],
        ['10 X=1:REPEAT\n20 UNTIL X', {line: 1, feature: 'REPEAT'}],
        ['PROCdraw\nEND\nDEF PROCdraw\nENDPROC', {line: 1, feature: 'PROC call'}],
        ['10 DEF FNsq(x)\n20 =x*x', {line: 1, feature: 'multi-line DEF FN'}],
        ['10 DEF FNsq(x)=x*x\n20 CASE a OF', {line: 2, feature: 'CASE … OF'}],
        ["10 ' REPEAT\n20 IF A THEN\n30 ENDIF", {line: 3, feature: 'ENDIF'}]
    ];
    for (const [source, expected] of cases) {
        const found = bbcOnlyFeature(source);
        assert.deepEqual(found && {line: found.line, feature: found.feature}, expected, source);
    }
    const de = basicDialectRefusal('10 REPEAT\n20 UNTIL TRUE', {dialect: 'cbm', label: 'C64', runners: ['A', 'B'], german: true});
    assert.equal(de.message, 'Zeile 1 verwendet REPEAT: Das ist BBC BASIC. C64 versteht diesen Dialekt nicht und ' +
        'bricht mit einem Syntaxfehler ab. Führe das Programm mit A oder B aus.');
});

test('no shipped example for a guarded profile is refused', () => {
    const corpus = [...codeExampleStage, ...retroBasicExamples].filter(example => example.language === 'basic' &&
        typeof example.source === 'string' && basicDialectChecked(profileOf(example.machine, example.profile)?.dialect));
    assert.ok(corpus.length >= 100, `only ${corpus.length} examples`);
    assert.deepEqual(corpus.filter(example => bbcOnlyFeature(example.source)).map(example => example.id), []);
});

test('Run refuses BBC BASIC on a guarded profile before starting it and names the runnable profiles', async () => {
    const source = readPseudocodeImporterSource();
    const methods = ['async runBasic () {', 'setHighlightedLine (n) {'].map(signature => codeEditorMethod(source, signature)).join('\n');
    const Editor = codeDocumentEditorClass(source, methods, {pickLocale: () => 'en'});
    const labels = {crispbasic: 'CrispBASIC (in app)', 'crispbasic-sdl': 'CrispBASIC · SDL (Controller)', bbc: 'BBC BASIC (Z80)',
        'crispbasic-cpc': 'CrispBASIC CPC (open ROMs)', 'c64-basic': 'Commodore 64 BASIC', cpcbasic: 'CPCBasic'};
    const run = async (profile, code) => {
        const editor = new Editor();
        const started = [];
        editor.props = {vm: {runtime: {}}, locale: 'en'};
        editor.state = {lang: 'basic', buffers: {basic: code}};
        editor.L = {};
        editor.setState = update => Object.assign(editor.state, typeof update === 'function' ? update(editor.state) : update);
        editor.activeCode = () => code;
        editor.selectedBasicProfile = () => profileOf(DEVICE[profile], profile);
        editor.basicProfileLabel = id => labels[id];
        editor.ideEditorIdentity = () => 'doc';
        editor.closeCrispBasicScreen = () => {};
        editor.runRetroMachine = id => started.push(id);
        editor.runCpcBasicSession = () => started.push('cpcbasic');
        editor.beginCodeConsoleRun = () => { started.push('cpcbasic'); return null; };
        await editor.runBasic();
        return {state: editor.state, started};
    };
    const [{source: bugzap}] = (await starters()).filter(({id}) => id === 'bugzap');

    const c64 = await run('c64-basic', bugzap);
    assert.deepEqual(c64.started, []);
    assert.equal(c64.state.ideHighlightedLine, 4);
    assert.equal(c64.state.basicDiagnostic.line, 4);
    assert.equal(c64.state.basicDiagnostic.message, 'Line 4 uses PROC call, which is BBC BASIC. Commodore 64 BASIC speaks a ' +
        'different dialect and would stop there with a syntax error. Run this program with CrispBASIC (in app), ' +
        'CrispBASIC · SDL (Controller) or BBC BASIC (Z80).');

    const cpc = await run('cpcbasic', bugzap);
    assert.deepEqual(cpc.started, []);
    assert.match(cpc.state.basicDiagnostic.message, /CPCBasic speaks a different dialect.*Run this program with CrispBASIC CPC \(open ROMs\)\.$/);

    // A program in the machine's own dialect still runs; BBC profiles are never checked.
    assert.deepEqual((await run('c64-basic', '10 PRINT "HELLO"\n20 GOTO 10')).started, ['c64-basic']);
    assert.deepEqual((await run('crispbasic-cpc', bugzap)).started, ['crispbasic-cpc']);
});
