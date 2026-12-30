// SPDX-License-Identifier: BSD-3-Clause
// The FTLC console routes: the pinned compiler itself, its WASI host, the
// page-side client and the places that have to know about a run profile.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {FTLC_PIN, FTLC_PRODUCER, FTLC_PROFILES, ftlcProblemValue, ftlcProfile, ftlcProfileForAction, ftlcSupported}
    from '../overlay/scratch-gui/src/lib/ftlc-wasm/ftlc-route.js';
import {createFtlc, parseDiagnostics} from '../overlay/scratch-gui/src/lib/ftlc-wasm/ftlc-compiler.js';
import {createFtlcClient, runFtlcProgram} from '../overlay/scratch-gui/src/lib/ftlc-wasm/ftlc-client.js';
import {FTLC_COMPILER, ftlcPackRecord, inspectFtlcPack, installFtlcPack} from '../overlay/scratch-gui/src/lib/ftlc-wasm/ftlc-pack.js';
import {ftlcCompiler} from './helpers/ftlc-compiler.mjs';
import {memoryPackStore} from './helpers/pack-store-memory.mjs';
import {runWasi} from '../overlay/scratch-gui/src/lib/ftlc-wasm/wasi-host.js';
import {normalizeCodeProblems} from '../overlay/scratch-gui/src/lib/code-problems.js';
import {createCodeDocument, editCodeDocument, restoreCodeDocumentState, selectFtlcProfile, selectLlvmBuild, serializeCodeDocument}
    from '../overlay/scratch-gui/src/lib/code-source-document.js';
import {codeLanguageRoutes} from '../overlay/scratch-gui/src/lib/bw-matrix/code-languages.js';
import {examplesForCode, matchesCodeExampleScope} from '../overlay/scratch-gui/src/lib/code-example-library.js';

const gui = new URL('../overlay/scratch-gui/', import.meta.url);
const {packed, reason} = await ftlcCompiler();
const wasm = packed && gunzipSync(packed);
// Tests that run the compiler; without a network or a cached copy they are skipped.
const compilerTest = (name, body) => test(name, {skip: reason}, body);
let compiler;
const build = async (filename, source, extra = {}) => {
    compiler ||= createFtlc(await WebAssembly.compile(wasm));
    return compiler.compile({target: 'wasm32-wasi-console', opt: '-O2', units: [filename], files: {[filename]: source}, ...extra});
};
const run = async (artifact, options = {}) => {
    const chunks = [];
    const result = runWasi(await WebAssembly.compile(artifact), {files: new Map(),
        onOutput: (fd, text) => chunks.push([fd, text]), ...options});
    return {...result, chunks, text: chunks.map(([, text]) => text).join('')};
};

compilerTest('the downloaded compiler unpacks to the pinned build', () => {
    assert.equal(packed.length, ftlcPackRecord().integrity.artifacts[FTLC_COMPILER].bytes);
    assert.equal(wasm.length, FTLC_PIN.bytes);
    assert.equal(createHash('sha256').update(wasm).digest('hex'), FTLC_PIN.sha256);
});

test('the pack, the build script and the notices name the same version', () => {
    const {version, compilerLicense} = ftlcPackRecord();
    assert.equal(version, FTLC_PIN.version);
    assert.ok(compilerLicense.sourceUrl.includes(FTLC_PIN.commit));
    const script = readFileSync(new URL('../tools/ftlc-wasm/build.sh', import.meta.url), 'utf8');
    assert.ok(script.includes(`commit=${FTLC_PIN.commit}`));
    assert.ok(script.includes(`expected=${FTLC_PIN.sha256}`));
    const notices = readFileSync(new URL('../THIRD-PARTY-NOTICES.md', import.meta.url), 'utf8');
    for (const fact of [FTLC_PIN.version, FTLC_PIN.commit, FTLC_PIN.sha256]) assert.ok(notices.includes(fact), fact);
});

test('the engine probe refuses missing WebAssembly and validates where the compiler does', () => {
    assert.equal(ftlcSupported(), WebAssembly.validate(wasm));
    assert.equal(ftlcSupported({validate: () => false}), false);
    assert.equal(ftlcSupported({validate: () => { throw new Error('blocked'); }}), false);
    assert.equal(ftlcSupported(null), false);
});

compilerTest('C streams line by line, sleeps, uses files and returns its exit code', async () => {
    const built = await build('editor.c', `#include <stdio.h>
#include <unistd.h>
int main(void) {
    puts("before");
    usleep(50000);
    char text[8] = "";
    printf("%s\\n", fgets(text, 8, stdin) ? text : "end of input");
    FILE *file = fopen("note.txt", "w");
    fputs("kept", file);
    fclose(file);
    file = fopen("note.txt", "r");
    puts(fgets(text, 8, file));
    fprintf(stderr, "to stderr\\n");
    return 3;
}
`);
    assert.ok(built.ok, built.log);
    const started = performance.now();
    const result = await run(built.artifact);
    assert.ok(performance.now() - started >= 50, 'usleep waits');
    assert.equal(result.exitCode, 3);
    assert.deepEqual(result.chunks, [[1, 'before\n'], [1, 'end of input\n'], [1, 'kept\n'], [2, 'to stderr\n']]);
});

compilerTest('C++ has streams, containers, exceptions and RTTI; an uncaught exception fails the run', async () => {
    const built = await build('editor.cpp', `#include <iostream>
#include <map>
#include <string>
#include <typeinfo>
struct Base { virtual ~Base() = default; };
struct Part : Base {};
int main() {
    std::map<std::string, int> stock{{"wheels", 4}};
    Part part;
    Base &base = part;
    try { stock.at("wings"); } catch (const std::exception &) {
        std::cout << stock.at("wheels") << (typeid(base) == typeid(Part)) << std::endl;
    }
}
`);
    assert.ok(built.ok, built.log);
    assert.equal((await run(built.artifact)).text, '41\n');
    const thrown = await build('editor.cpp', 'int main() { throw 3; }');
    assert.ok(thrown.ok, thrown.log);
    let text = '';
    await assert.rejects(run(thrown.artifact, {onOutput: (_fd, part) => { text += part; }}), WebAssembly.RuntimeError);
    assert.match(text, /terminate called/);
});

compilerTest('output is bounded, and split UTF-8 is joined', async () => {
    const flood = await build('editor.c', '#include <stdio.h>\nint main(void) { for (int i = 0; i < 1000; i++) puts("0123456789"); }');
    const result = await run(flood.artifact, {maxOutputBytes: 100});
    assert.equal(result.truncated, true);
    assert.equal(result.text.length, 100);
    const split = await build('editor.c', '#include <unistd.h>\nint main(void) { write(1, "\\xc3", 1); write(1, "\\xa9", 1); }');
    assert.deepEqual((await run(split.artifact)).chunks, [[1, 'é']]);
});

compilerTest('diagnostics become located Problems and a readable log', async () => {
    const source = '/* é😀 */ int main(void) { return 42 }\n';
    const built = await build('editor.c', source);
    assert.equal(built.ok, false);
    assert.equal(built.artifact, null, 'a failed build has nothing to run');
    assert.match(built.log, /^editor\.c:1:41: error: expected ';'/);
    const context = {sourceIdentity: 'ed', source, language: 'c', filename: 'editor.c', revision: 1};
    const options = {producer: FTLC_PRODUCER, sourceKind: 'authored'};
    const [row] = normalizeCodeProblems(ftlcProblemValue(built, 'editor.c'), context, options);
    assert.deepEqual([row.severity, row.from], ['error', source.indexOf('}')], 'UTF-8 byte columns map to the editor');

    const link = await build('editor.c', 'int helper(void);\nint main(void) { return helper(); }\n');
    assert.deepEqual(link.diagnostics.map(d => [d.code, d.symbol, d.line]), [['undefined-symbol', 'helper', 1]]);
    const warned = await build('editor.c', 'int main(void) { int x; return x; }\n');
    assert.equal(warned.ok, true);
    assert.ok(warned.diagnostics.length && warned.diagnostics.every(d => d.severity === 'warning'));

    // An internal compiler error is plain text; the user still sees one Problem.
    const internal = {ok: false, exitCode: 4, ...parseDiagnostics('ftlc: internal compiler error: oops\n')};
    const rows = normalizeCodeProblems(ftlcProblemValue(internal, 'editor.c'), context, options);
    assert.equal(rows.length, 1);
    assert.match(rows[0].message, /internal compiler error: oops/);
});

const workers = () => {
    const made = [];
    const spawn = () => {
        const worker = {sent: [], terminated: false, terminate () { this.terminated = true; },
            postMessage (data) { this.sent.push(data); }, reply (data) { this.onmessage?.({data}); }};
        made.push(worker);
        return worker;
    };
    return {made, spawn};
};

test('the client loads the installed compiler once, keeps its Worker and hands the module to the next', async () => {
    const {made, spawn} = workers();
    const client = createFtlcClient({spawn});
    const submit = () => client.submit({units: []});
    const first = submit();
    assert.deepEqual(made[0].sent[0].load, {name: 'bw-ftlc-wasm-v1', path: 'ftlc.wasm.gz',
        sha256: FTLC_PIN.sha256, bytes: FTLC_PIN.bytes});
    assert.throws(submit, /already compiling/);
    made[0].reply({module: 'compiled'});
    made[0].reply({result: {ok: true}});
    assert.deepEqual(await first.result, {ok: true});

    const second = submit();
    assert.deepEqual([made.length, made[0].sent[1]], [1, {request: {units: []}}]);
    second.cancel();
    await assert.rejects(second.result, error => error.code === 'cancelled');
    assert.equal(made[0].terminated, true);

    const third = submit();
    assert.deepEqual(made[1].sent[0], {request: {units: []}, module: 'compiled'});
    second.cancel(); // a finished job must not stop a newer one
    assert.equal(made[1].terminated, false);
    made[1].onerror({message: 'out of memory'});
    await assert.rejects(third.result, /out of memory/);

    const failed = submit();
    made[2].reply({error: 'FTLC is not installed.', code: 'not-installed'});
    await assert.rejects(failed.result, error => error.code === 'not-installed');
    const last = submit();
    client.dispose();
    await assert.rejects(last.result, error => error.code === 'cancelled');
    assert.equal(made[2].terminated, true);
});

test('a program run streams, exits, stops, times out and fails, always ending its Worker', async () => {
    const start = options => {
        const {made, spawn} = workers();
        const output = [];
        const job = runFtlcProgram(Uint8Array.of(1), {spawn, onOutput: (fd, text) => output.push([fd, text]), ...options});
        return {job, worker: made[0], output};
    };
    const ok = start();
    ok.worker.reply({fd: 1, output: 'hi'});
    ok.worker.reply({exit: {exitCode: 0, truncated: false}});
    assert.deepEqual(await ok.job.result, {exitCode: 0, truncated: false});
    assert.deepEqual(ok.output, [[1, 'hi']]);
    const stopped = start();
    stopped.job.stop();
    await assert.rejects(stopped.job.result, error => error.code === 'stopped');
    const slow = start({timeoutMs: 10});
    await assert.rejects(slow.job.result, error => error.code === 'timeout');
    const failed = start();
    failed.worker.reply({error: 'unreachable'});
    await assert.rejects(failed.job.result, error => error.code === 'failed' && /unreachable/.test(error.message));
    for (const {worker} of [ok, stopped, slow, failed]) assert.equal(worker.terminated, true);
    assert.throws(() => runFtlcProgram(null), /refusing to run/);
});

test('both profiles are in-app C routes after Clang, with a Run button and a German label', () => {
    const importer = readFileSync(new URL('src/components/tw-pseudocode/pseudocode-importer.jsx', gui), 'utf8');
    const routes = codeLanguageRoutes('c', null).map(route => route.id);
    for (const profile of Object.values(FTLC_PROFILES)) {
        assert.equal(ftlcProfile(profile.id), profile);
        assert.equal(ftlcProfileForAction(profile.action), profile);
        assert.ok(routes.indexOf(profile.route) > routes.indexOf('llvm-wasi'), profile.route);
        assert.ok(!codeLanguageRoutes('c', 'arduino-uno').some(route => route.id === profile.route));
        assert.ok(importer.includes(`data-testid={menu ? '${profile.action}-menu' : '${profile.action}'}`), profile.action);
        assert.ok(importer.includes(`this.runCWithFtlc('${profile.id}')`), profile.id);
    }
    assert.equal(ftlcProfile('toString'), null);
});

test('a saved project keeps C or C++ and never names two compilers', () => {
    const plain = createCodeDocument({lang: 'c', code: 'int main() {}'});
    const chosen = selectFtlcProfile(plain, 'ftlc-cxx');
    assert.equal(chosen.revision, plain.revision, 'the source is untouched');
    assert.equal(restoreCodeDocumentState(JSON.parse(serializeCodeDocument(chosen))).codeDocument.ftlcProfile, 'ftlc-cxx');
    assert.equal(editCodeDocument(chosen, {lang: 'c', code: 'int main() { return 1; }'}).ftlcProfile, 'ftlc-cxx');
    const clang = selectLlvmBuild(chosen, {packageId: 'crispllvm-wasm', version: '1.0.0', manifestSha256: 'a'.repeat(64)},
        'wasm32-wasi-cxx');
    assert.deepEqual([clang.llvm.profile, Object.hasOwn(clang, 'ftlcProfile')], ['wasm32-wasi-cxx', false]);
    assert.equal(Object.hasOwn(selectFtlcProfile(clang, 'ftlc-c'), 'llvm'), false);
    assert.deepEqual(selectFtlcProfile(chosen, undefined), plain);
    assert.equal(selectFtlcProfile(null, 'ftlc-c'), null);
    assert.throws(() => selectFtlcProfile(plain, 'not/an id'), /invalid FTLC profile/);
});

compilerTest('every example for these routes compiles and prints a result', async () => {
    for (const profile of Object.values(FTLC_PROFILES)) {
        const lessons = examplesForCode.filter(example => example.runProfile === profile.action &&
            matchesCodeExampleScope(example, {machine: 'stage', language: 'c', runProfile: profile.action}));
        assert.equal(new Set(lessons.map(lesson => lesson.title.en)).size, 12, profile.id);
        for (const lesson of lessons) {
            const built = await build(profile.filename, lesson.source);
            assert.ok(built.ok, `${lesson.id}: ${built.log}`);
            assert.match((await run(built.artifact)).text, /^Result: \d+\n$/, lesson.id);
        }
    }
});

test('installing FTLC fetches its three files and records the pinned version', async () => {
    const small = ftlcPackRecord();
    const bodies = Object.fromEntries(small.files.map(path => [path, Buffer.from(`content of ${path}`)]));
    const record = {...small, integrity: {...small.integrity, artifacts: Object.fromEntries(small.files.map(path =>
        [path, {bytes: bodies[path].length, sha256: createHash('sha256').update(bodies[path]).digest('hex')}]))}};
    const store = memoryPackStore();
    const asked = [];
    const openStore = () => store.installation();
    assert.deepEqual(await inspectFtlcPack({record, openStore}), {installed: false, complete: false});
    await installFtlcPack({record, openDb: store.open, fetchImpl: async url => {
        asked.push(url);
        return new Response(bodies[url.slice(small.origin.length)]);
    }});
    assert.deepEqual(asked, small.files.map(path => small.origin + path));
    const state = await inspectFtlcPack({record, openStore});
    assert.deepEqual([state.installed, state.stale, state.complete], [true, false, true]);
    assert.deepEqual([(await inspectFtlcPack({openStore})).stale, (await inspectFtlcPack({openStore})).complete], [true, false],
        'another pin is a different version');
});
