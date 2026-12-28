// SPDX-License-Identifier: BSD-3-Clause
// The FTLC pack, client and Worker in a real browser, without a GUI build: install
// the pack (with one pause), then compile and run from the installation. The page tests itself and posts the result, so any browser that can be
// started with a URL works, whether or not Playwright drives it.
//
//   node scripts/verify-ftlc-engine.mjs                            Playwright's Chromium
//   node scripts/verify-ftlc-engine.mjs firefox --headless --no-remote --profile <new dir>
//   node scripts/verify-ftlc-engine.mjs /usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser   (needs a display)
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {ftlcCompiler} from '../test/helpers/ftlc-compiler.mjs';

const [command, ...args] = process.argv.slice(2);
const library = new URL('../overlay/scratch-gui/src/lib/', import.meta.url);
const {packed, reason} = await ftlcCompiler();
if (!packed) throw new Error(reason);

// Runs in the page.
async function check () {
    const {createFtlcClient, runFtlcProgram} = await import('/lib/ftlc-wasm/ftlc-client.js');
    const {FTLC_PIN, ftlcSupported} = await import('/lib/ftlc-wasm/ftlc-route.js');
    const report = {agent: navigator.userAgent, supported: ftlcSupported(), steps: {}};
    if (!report.supported) return report;
    const time = async (name, work) => {
        const start = performance.now();
        const value = await work();
        report.steps[name] = Math.round(performance.now() - start);
        return value;
    };
    const {ftlcPackRecord, inspectFtlcPack, installFtlcPack} = await import('/lib/ftlc-wasm/ftlc-pack.js');
    const {deletePack} = await import('/lib/asset-packs/pack-store.js');
    const client = createFtlcClient();
    const pack = ftlcPackRecord();
    await deletePack(pack.cacheName);
    report.absent = await client.submit({units: []}).result.then(() => 'accepted', error => error.code);
    // The compiler alone, from this server.
    const record = {...pack, origin: new URL('/pack/', location.href).href, files: ['ftlc.wasm.gz']};
    const pause = new AbortController();
    report.paused = await installFtlcPack({record, signal: pause.signal,
        onProgress: ({bytes}) => { if (bytes > 3e6) pause.abort(); }}).then(() => 'finished', error => error.name);
    report.partial = await inspectFtlcPack();
    let resumedAt = null;
    await time('rest of the download', () => installFtlcPack({record, onProgress: ({bytes}) => { resumedAt ??= bytes; }}));
    report.resumedAt = resumedAt;
    report.installed = (await inspectFtlcPack()).complete;
    const compile = (filename, source, options) => client.submit({target: 'wasm32-wasi-console', opt: '-O2',
        units: [filename], files: {[filename]: source}}, options);
    const built = async (filename, source) => {
        const result = await compile(filename, source).result;
        if (!result.ok) throw new Error(result.log);
        return result.artifact;
    };
    const run = async (artifact, options) => {
        const chunks = [];
        const start = performance.now();
        const outcome = await runFtlcProgram(artifact, {onOutput: (fd, text) =>
            chunks.push([text, Math.round(performance.now() - start)]), ...options}).result;
        return {...outcome, text: chunks.map(([text]) => text).join(''), chunks};
    };
    const hello = '#include <stdio.h>\nint main(void) { puts("hello"); return 7; }\n';
    const first = await time('load and first build', () => built('editor.c', hello));
    report.hello = await run(first);
    await time('second build', () => built('editor.c', hello));
    const cxx = await time('C++ build', () => built('editor.cpp', '#include <iostream>\n#include <map>\n#include <string>\n' +
        'int main() { std::map<std::string, int> m{{"a", 1}}; try { m.at("b"); } catch (const std::exception &) { std::cout << m.at("a") << std::endl; } }\n'));
    report.cxx = await run(cxx);
    report.jump = await run(await built('editor.c', '#include <setjmp.h>\n#include <stdio.h>\nstatic jmp_buf at;\n' +
        'int main(void) { int n = setjmp(at); printf("%d\\n", n); if (n < 2) longjmp(at, n + 1); }\n'));
    report.simd = await run(await built('editor.c', '#include <stdio.h>\nstatic float a[4096], b[4096];\n' +
        'int main(void) { for (int i = 0; i < 4096; i++) { a[i] = i; b[i] = 2; } for (int i = 0; i < 4096; i++) a[i] *= b[i];\n' +
        ' double sum = 0; for (int i = 0; i < 4096; i++) sum += a[i]; printf("%.0f\\n", sum); }\n'));
    report.stream = await run(await built('editor.c',
        '#include <stdio.h>\n#include <unistd.h>\nint main(void) { puts("one"); usleep(400000); puts("two"); }\n'));
    const flood = await built('editor.c', '#include <stdio.h>\nint main(void) { for (int i = 0; i < 700000; i++) puts("1"); }\n');
    const flooded = await time('1 MiB in two-byte lines', () => run(flood));
    report.flood = {truncated: flooded.truncated, length: flooded.text.length};
    report.broken = (await compile('editor.c', 'int main(void) { return 42 }\n').result).diagnostics
        .map(d => [d.severity, d.line, d.column]);
    const loop = await built('editor.c', '#include <stdio.h>\nint main(void) { puts("in"); for (;;) putchar(0), fflush(stdout); }\n');
    report.loop = await run(loop, {timeoutMs: 1000}).then(() => 'returned', error => error.code);
    // Stop a build, then build again: a new Worker, the same compiled module.
    const cancelled = compile('editor.c', hello);
    cancelled.cancel();
    report.cancelled = await cancelled.result.then(() => 'finished', error => error.code);
    report.afterStop = (await time('build after Stop', () => compile('editor.c', hello).result)).ok;
    client.dispose();
    const wrong = createFtlcClient({pin: {...FTLC_PIN, sha256: '0'.repeat(64)}});
    report.tampered = await wrong.submit({units: []}).result.then(() => 'accepted', error => error.code);
    wrong.dispose();
    await deletePack(pack.cacheName);
    report.removed = await inspectFtlcPack();
    return report;
}

let finish;
const posted = new Promise((resolve, reject) => { finish = {resolve, reject}; });
const downloads = [];
const server = createServer(async (request, response) => {
    const {pathname} = new URL(request.url, 'http://localhost');
    const send = (type, body) => response.writeHead(200, {'content-type': type, 'cache-control': 'no-store'}).end(body);
    try {
        if (request.method === 'POST') {
            let body = '';
            for await (const chunk of request) body += chunk;
            send('text/plain', 'ok');
            finish.resolve(JSON.parse(body));
        } else if (pathname === '/') {
            send('text/html', `<!doctype html><meta charset="utf-8"><title>FTLC</title><script type="module">
(${check})().catch(error => ({error: String(error?.stack || error)}))
    .then(report => fetch('/report', {method: 'POST', body: JSON.stringify(report)}));</script>`);
        } else if (/^\/lib\/([\w-]+\/)?[\w-]+\.m?js$/.test(pathname)) {
            send('text/javascript', await readFile(new URL(pathname.slice(5), library)));
        } else if (pathname === '/pack/ftlc.wasm.gz') {
            const from = Number(/^bytes=(\d+)-$/.exec(request.headers.range || '')?.[1] || 0);
            downloads.push(from);
            response.writeHead(from ? 206 : 200, {'content-type': 'application/gzip', 'content-length': packed.length - from});
            // In pieces, so that the page can pause in the middle.
            for (let at = from; at < packed.length && !response.destroyed; at += 262144) {
                response.write(packed.subarray(at, at + 262144));
                await new Promise(resolve => { setTimeout(resolve, 5); });
            }
            response.end();
        } else response.writeHead(404).end();
    } catch (error) { response.writeHead(500).end(); finish.reject(error); }
});
await new Promise((ready, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', ready); });
const url = `http://127.0.0.1:${server.address().port}/`;
const timer = setTimeout(() => finish.reject(new Error('No report after 120 s.')), 120000);
let stop = () => {};
try {
    if (command) {
        const child = spawn(command, [...args, url], {stdio: 'ignore'});
        child.once('error', finish.reject);
        stop = () => child.kill();
    } else {
        const {chromium} = await import('playwright');
        const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
        stop = () => browser.close();
        await (await browser.newPage()).goto(url);
    }
    const report = await posted;
    console.log(JSON.stringify(report, (key, value) => key === 'chunks' ? undefined : value, 2));
    assert.equal(report.error, undefined);
    assert.equal(report.supported, true, 'this browser lacks a WebAssembly feature FTLC needs');
    assert.deepEqual([report.hello.text, report.hello.exitCode], ['hello\n', 7]);
    assert.equal(report.cxx.text, '1\n');
    assert.equal(report.jump.text, '0\n1\n2\n');
    assert.equal(report.simd.text, '16773120\n');
    assert.equal(report.stream.chunks.length, 2);
    assert.ok(report.stream.chunks[1][1] - report.stream.chunks[0][1] > 200, 'output must arrive while the program runs');
    assert.deepEqual(report.flood, {truncated: true, length: 1 << 20});
    assert.deepEqual(report.broken, [['error', 1, 28]]);
    assert.equal(report.loop, 'timeout');
    assert.equal(report.cancelled, 'cancelled');
    assert.equal(report.afterStop, true);
    assert.equal(report.tampered, 'unavailable');
    assert.equal(report.absent, 'not-installed');
    assert.deepEqual([report.paused, report.partial.complete, report.installed], ['AbortError', false, true]);
    assert.equal(downloads.length, 2, 'the pause, the rest, and nothing for compiling');
    assert.ok(downloads[1] > 2e6 && report.resumedAt === downloads[1], `resumed at ${downloads[1]}`);
    assert.equal(report.removed.installed, false);
    console.log(`FTLC engine check: PASS`);
} finally {
    clearTimeout(timer);
    await stop();
    server.close();
    server.closeAllConnections();
}
