// SPDX-License-Identifier: BSD-3-Clause
// BASIC and Logo console programs through FTLC: the bundled CrispBASIC and logoc
// compilers emit C, the pinned FTLC builds it, and the console host runs it.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {gunzipSync} from 'node:zlib';
import {ftlcCompiler} from './helpers/ftlc-compiler.mjs';
import {createFtlc} from '../overlay/scratch-gui/src/lib/ftlc-wasm/ftlc-compiler.js';
import {runWasi} from '../overlay/scratch-gui/src/lib/ftlc-wasm/wasi-host.js';
import {BASIC_C_FILENAME, BASIC_FTLC_PROFILE, basicRuntimeError, exportBasicForWasi}
    from '../overlay/scratch-gui/src/lib/llvm-wasm/llvm-basic.js';
import {LOGO_FTLC_PROFILE, logoDiagnostic, prepareConsoleLogo} from '../overlay/scratch-gui/src/lib/logo-compact-compiler.js';
import {basicProfileFor, basicProfilesFor, codeLanguageRoutes} from '../overlay/scratch-gui/src/lib/bw-matrix/code-languages.js';
import {examplesForCode} from '../overlay/scratch-gui/src/lib/code-example-library.js';

const {packed, reason} = await ftlcCompiler();
const skip = packed ? false : reason;
const ftlc = packed && createFtlc(await WebAssembly.compile(gunzipSync(packed)));

const run = async (c, encoding) => {
    const built = ftlc.compile({target: 'wasm32-wasi-console', units: [BASIC_C_FILENAME], files: {[BASIC_C_FILENAME]: c}});
    assert.equal(built.ok, true, built.log);
    const text = {1: '', 2: ''};
    const {exitCode} = runWasi(await WebAssembly.compile(built.artifact), {files: new Map(), encoding,
        onOutput: (fd, part) => { text[fd] += part; }});
    return {exitCode, output: text[1].replaceAll('\r\n', '\n'), errors: text[2]};
};
const basic = async source => run((await exportBasicForWasi(source, {baseURL: 'https://app.example/static/crispbasic-compiler/',
    loadCompiler: () => import('../packages/crisp-basic/src/compiler/index.mjs')})).c, 'latin1');
const baseURL = new URL('../overlay/scratch-gui/static/crisplogo-compiler/', import.meta.url);
const logo = async source => run((await prepareConsoleLogo({source, baseURL})).c);
const lessons = filter => examplesForCode.filter(filter);

test('both profiles are offered on the Stage, and neither is the default', () => {
    assert.ok(basicProfilesFor(null).some(profile => profile.id === BASIC_FTLC_PROFILE));
    assert.notEqual(basicProfileFor(null).id, BASIC_FTLC_PROFILE);
    assert.deepEqual(codeLanguageRoutes('logo', null).map(route => route.id), ['logo-em44', 'logo-em22', LOGO_FTLC_PROFILE]);
});

test('BASIC runs with exact output, trapped errors and the line of an untrapped one', {skip}, async () => {
    assert.deepEqual(await basic('10 DIM A(5)\n20 FOR I=1 TO 5:A(I)=I*I:NEXT I\n30 PRINT "SUM=";A(1)+A(2)+A(3)+A(4)+A(5)\n40 END\n'),
        {exitCode: 0, output: 'SUM=55\n', errors: ''});
    assert.equal((await basic('10 ON ERROR PRINT "CAUGHT":END\n20 X=1/0\n')).output, 'CAUGHT\n');
    const failed = await basic('10 PRINT "A"\n20 X=1/0\n30 END\n');
    assert.deepEqual([failed.exitCode, failed.output], [1, 'A\n']);
    assert.deepEqual(basicRuntimeError(failed.errors), {line: 2, message: 'division by zero'});
    // CrispBASIC's console writes one byte per character.
    assert.equal((await basic('10 PRINT CHR$(228)\n20 END\n')).output, 'ä\n');
});

test('every BASIC lesson of the profile runs to its end', {skip}, async () => {
    const all = lessons(example => example.language === 'basic' && example.profile === BASIC_FTLC_PROFILE);
    assert.ok(all.length >= 5);
    for (const {id, source} of all) {
        const result = await basic(source);
        assert.deepEqual([result.exitCode, result.errors], [0, ''], id);
        assert.notEqual(result.output.trim(), '', id);
    }
});

test('Logo lists, decimals and large numbers run where Compact Logo refuses them', {skip}, async () => {
    assert.deepEqual(await logo('print [a [b c] 1.5]\nprint 7 / 2\nprint 100000 * 3\nprint butfirst [1 2 3]\n'),
        {exitCode: 0, output: 'a [b c] 1.5\n3.5\n300000\n2 3\n', errors: ''});
    const expected = {average: '19.5833', list: 'red\ngreen\nblue', largest: '47', powers: '131072'};
    const own = lessons(example => example.language === 'logo' && example.id.startsWith('logo-console-'));
    assert.equal(own.length, 5);
    for (const {id, source} of own) {
        const {exitCode, output, errors} = await logo(source);
        assert.deepEqual([exitCode, errors], [0, ''], id);
        const name = id.replace('logo-console-', '');
        if (name !== 'dice') assert.equal(output, `${expected[name]}\n`, id);
        else {
            const [, a, b, sum] = /^You rolled ([1-6]) ([1-6])\n(\d+)\n$/.exec(output).map(Number);
            assert.equal(a + b, sum);
        }
    }
});

test('Logo random numbers differ between runs', {skip}, async () => {
    const source = 'repeat 4 [print random 10000]\n';
    assert.notEqual((await logo(source)).output, (await logo(source)).output);
});

test('what the Logo console cannot do stops with its location, never with a wrong answer', {skip}, async () => {
    for (const [source, line, message] of [['print 1\nfd 50\n', 2, /Turtle host unavailable/],
        ['print 1\nprint readword\n', 2, /Input failed/], ['print 1\nprint 1 / 0\n', 2, /divide by zero/]]) {
        const {exitCode, output, errors} = await logo(source);
        assert.deepEqual([exitCode, output], [1, '1\n'], source);
        assert.equal(logoDiagnostic(errors).line, line);
        assert.match(errors, message);
    }
    await assert.rejects(logo('print 1\nfoo 3\n'), error => error.line === 2 && error.kind === 'logoc');
});
