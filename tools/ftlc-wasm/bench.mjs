// SPDX-License-Identifier: BSD-3-Clause
// FTLC against a CrispLLVM pack in the same Chromium, each compiler in its own
// Worker behind its own adapter. Needs playwright(-core) and Chromium.
//   node bench.mjs <ftlc.wasm> <unpacked CrispLLVM pack> [--suite <c-testsuite>] [--project <dir of .c and .h>] [--json out.json]
import {createServer} from 'node:http';
import {readFileSync, readdirSync, statSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {dirname, join, normalize, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const [ftlcWasm, pack, ...rest] = process.argv.slice(2);
if (!pack) throw new Error('usage: bench.mjs <ftlc.wasm> <CrispLLVM pack> [--suite dir] [--json file]');
const option = name => rest.includes(name) ? rest[rest.indexOf(name) + 1] : null;
const here = dirname(fileURLToPath(import.meta.url));
const {chromium} = createRequire(import.meta.url)('playwright');
const manifestSha256 = createHash('sha256').update(readFileSync(join(pack, 'manifest.json'))).digest('hex');

const TYPES = {mjs: 'text/javascript', js: 'text/javascript', wasm: 'application/wasm', json: 'application/json'};
const roots = {'/pack/': resolve(pack), '/tool/': here,
    '/app/': resolve(here, '../../overlay/scratch-gui/src/lib/ftlc-wasm')};
const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://x').pathname;
    const type = {'content-type': TYPES[path.split('.').pop()] || 'application/octet-stream'};
    try {
        if (path === '/') return res.writeHead(200, {'content-type': 'text/html'}).end('<!doctype html><title>bench</title>');
        if (path === '/ftlc.wasm') return res.writeHead(200, type).end(readFileSync(ftlcWasm));
        const root = Object.keys(roots).find(r => path.startsWith(r));
        return res.writeHead(200, type).end(readFileSync(join(roots[root], normalize(`/${path.slice(root.length)}`))));
    } catch { return res.writeHead(404).end(); }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;

const program = name => readFileSync(join(here, 'programs', name), 'utf8');
const CASES = [
    {name: 'hello.c', cxx: false}, {name: 'kernels.c', cxx: false}, {name: 'words.cpp', cxx: true}
].map(c => ({name: c.name, cxx: c.cxx, units: [c.name], files: {[c.name]: program(c.name)}}));
if (option('--project')) {
    const names = readdirSync(option('--project')).filter(f => /\.[ch]$/.test(f));
    CASES.push({name: 'project', cxx: false, units: names.filter(f => f.endsWith('.c')),
        files: Object.fromEntries(names.map(f => [f, readFileSync(join(option('--project'), f), 'utf8')]))});
}

// Runs in the page.
async function startEngine ({engine, manifestSha256}) {
    const t0 = performance.now();
    // Programs of both compilers run on the same WASI host, in this Worker.
    const worker = new Worker('/tool/ftlc-worker.mjs', {type: 'module'});
    let next = 0;
    const waiting = new Map();
    worker.onmessage = ({data}) => {
        const {resolve: ok, reject} = waiting.get(data.id);
        waiting.delete(data.id);
        if (data.error) reject(new Error(data.error)); else ok(data.value);
    };
    const call = message => new Promise((ok, reject) => { waiting.set(++next, {resolve: ok, reject}); worker.postMessage({id: next, ...message}); });
    window.run = (bytes, options) => call({run: {bytes, options}});
    if (engine === 'ftlc') {
        await call({wasmUrl: '/ftlc.wasm'});
        window.compile = request => call({request});
        return {ready: performance.now() - t0};
    }
    const llvm = await import('/pack/crispllvm-adapter.js');
    const cacheName = llvm.cacheNameFor(manifestSha256);
    await llvm.installPackage(new URL('/pack/', location.href).href, {cacheName, manifestSha256});
    const installed = performance.now();
    const compiler = llvm.createCompiler({cacheName, manifestSha256});
    await compiler.capabilities();
    window.compile = async request => { const r = await compiler.compile(request); return {...r, memoryBytes: r.memory?.peakBytes}; };
    return {ready: performance.now() - installed, install: installed - t0};
}
async function measure ({name, units, files, cxx, opt, repeats}) {
    const request = {target: 'wasm32-wasi-console', opt, units, exports: [], files, ...(cxx ? {cxxLibrary: 'libc++'} : {})};
    const times = [];
    let built;
    for (let i = 0; i < repeats; i++) {
        const t = performance.now();
        built = await window.compile(request);
        times.push(performance.now() - t);
        if (!built.ok) return {name, opt, error: (built.log.split('\n').filter(l => /error/.test(l)).join('\n') || built.log).slice(0, 600)};
    }
    const runs = [];
    const runMs = [];
    for (let i = 0; i < 3; i++) {
        const t = performance.now();
        runs.push(await window.run(built.artifact, {}));
        runMs.push(Math.round(performance.now() - t));
    }
    const warm = times.slice(1).sort((a, b) => a - b);
    return {name, opt, first: times[0], warm: warm[warm.length >> 1], bytes: built.artifact.byteLength,
        memoryMiB: Math.round(built.memoryBytes / 1048576), exit: runs[0].exitCode, stdout: runs[0].stdout, runMs, reported: runs.map(r => r.stderr)};
}
async function suite (tests) {
    const failures = [];
    for (const {name, source, expected} of tests) {
        let why = null;
        try {
            const r = await window.compile({target: 'wasm32-wasi-console', opt: '-O2', units: ['t.c'], exports: [], files: {'t.c': source}});
            if (!r.ok) why = `compile: ${r.log.slice(0, 240)}`;
            else {
                const out = await window.run(r.artifact, {});
                if (out.exitCode !== 0) why = `exit ${out.exitCode}`;
                else if (out.stdout + out.stderr !== expected) why = 'output differs';
            }
        } catch (error) { why = `run: ${String(error.message || error).slice(0, 200)}`; }
        if (why) failures.push(`${name}: ${why}`);
    }
    return {total: tests.length, passed: tests.length - failures.length, failures};
}

const report = {ftlcBytes: statSync(ftlcWasm).size, manifestSha256, engines: {}};
const browser = await chromium.launch();
report.chromium = browser.version();
try {
    for (const engine of ['ftlc', 'crispllvm']) {
        const context = await browser.newContext();
        const page = await context.newPage();
        page.on('pageerror', error => console.error(engine, error.message));
        await page.goto(base);
        const out = report.engines[engine] = {start: await page.evaluate(startEngine, {engine, manifestSha256}), cases: []};
        for (const c of CASES) for (const opt of ['-O0', '-O2']) out.cases.push(await page.evaluate(measure, {...c, opt, repeats: 6}));
        const dir = option('--suite');
        if (dir) {
            const single = join(dir, 'tests/single-exec');
            const tests = readdirSync(single).filter(f => f.endsWith('.c')).map(f => ({name: f,
                source: readFileSync(join(single, f), 'utf8'), expected: readFileSync(join(single, `${f}.expected`), 'utf8')}));
            out.suite = await page.evaluate(suite, tests);
        }
        await context.close();
    }
} finally { await browser.close(); server.close(); }
if (option('--json')) writeFileSync(option('--json'), JSON.stringify(report, null, 2));
const ms = n => `${n.toFixed(0)} ms`;
for (const [engine, e] of Object.entries(report.engines)) {
    console.log(`\n${engine}: ready ${ms(e.start.ready)}${e.start.install ? ` after a ${ms(e.start.install)} loopback install` : ''}`);
    for (const c of e.cases) {
        console.log(c.error ? `  ${c.name} ${c.opt} FAILED ${c.error}` :
            `  ${c.name} ${c.opt}: first ${ms(c.first)}, warm ${ms(c.warm)}, ${c.bytes} bytes, ${c.memoryMiB} MiB, exit ${c.exit}, run ${c.runMs.join('/')} ms\n    ${c.stdout.trim().replaceAll('\n', '\n    ')}\n    ${c.reported.map(r => r.trim()).join(' | ')}`);
    }
    if (e.suite) console.log(`  c-testsuite ${e.suite.passed}/${e.suite.total}\n    ${e.suite.failures.join('\n    ')}`);
}
