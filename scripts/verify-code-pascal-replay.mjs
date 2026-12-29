// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve, sep} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {chromium} from 'playwright';

const [candidate, fixture, mode] = process.argv.slice(2);
assert.ok(candidate && fixture && (!mode || mode === '--legacy'),
    'Usage: node scripts/verify-code-pascal-replay.mjs PACKAGE PASCAL_SOURCE [--legacy]');
const source = await readFile(fixture, 'utf8');
const gui = new URL('../overlay/scratch-gui/', import.meta.url);
const bundle = pathToFileURL(resolve(candidate) + sep);
const manifest = JSON.parse(await readFile(new URL('manifest.json', bundle)));
const origin = 'http://127.0.0.1';
const prefix = '/static/ack-wasm-cpm/';
const files = new Set(['manifest.json', ...manifest.files.map(file => file.path)]);
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    args: ['--disable-background-networking', '--disable-gpu', '--renderer-process-limit=1']});
try {
    const context = await browser.newContext({serviceWorkers: 'block'});
    const blocked = [];
    await context.route('**/*', async route => {
        const {origin: host, pathname} = new URL(route.request().url());
        if (host === origin && pathname === '/') {
            return route.fulfill({contentType: 'text/html', body: '<!doctype html><link rel="icon" href="data:,">'});
        }
        let url;
        if (host === origin && pathname.startsWith(prefix) && files.has(pathname.slice(prefix.length))) {
            url = new URL(pathname.slice(prefix.length), bundle);
        } else if (host === origin && /^\/(?:src\/|static\/ack-em(?:22|vm)\/)/.test(pathname) &&
            pathname.split('/').every(part => /^[\w.-]*$/.test(part) && part !== '..')) {
            url = new URL('.' + pathname, gui);
        }
        if (!url) {
            blocked.push(route.request().url());
            return route.abort();
        }
        const contentType = pathname.endsWith('.wasm') ? 'application/wasm' :
            pathname.endsWith('.json') ? 'application/json' : 'text/javascript';
        return route.fulfill({path: fileURLToPath(url), contentType});
    });
    const page = await context.newPage();
    await page.addInitScript(() => { globalThis.process = {env: {BW_REMOTE_CODE_POLICY: 'deny'}}; });
    await page.goto(origin);
    const results = await page.evaluate(async ({source, legacy}) => {
        const {ackEntryFile, compileAckPascalDebug} = await import('/src/lib/bw-lang/ack.js');
        const {createAckEmDebugSession} = await import('/src/lib/bw-lang/ack-em-console.js');
        const {createEmRunner} = await import('/static/ack-wasm-cpm/em.mjs');
        const file = ackEntryFile('pascal');
        const report = {};
        for (const platform of legacy ? ['em44'] : ['em22', 'em44']) {
            const {artifact, pascalDebug} = await compileAckPascalDebug(source, {platform});
            let handle, cancelRead = false;
            const loadRunner = async () => ({createEmRunner(options) {
                const runner = createEmRunner(options);
                return {...runner, run(request, options) {
                    if (!cancelRead) return runner.run(request, options);
                    return runner.run(request, {...options, onProgress() {
                        cancelRead = false;
                        handle.release();
                    }});
                }};
            }});
            const open = async () => {
                const next = await createAckEmDebugSession(artifact, {file, pascalDebug, loadRunner});
                next.session.setBreakpoints([10]);
                const stop = await next.session.start();
                if (stop?.location?.line !== 10 || !stop.location.exact) throw new Error('Code missed the Pascal breakpoint');
                return next;
            };
            handle = await open();
            try {
                const session = handle.session;
                const first = session.stop;
                const number = await session.readParameter(first, 'number');
                if (number.value !== -7 || number.type !== (platform === 'em22' ? 'int16' : 'int32')) {
                    throw new Error('Code read the wrong Pascal parameter');
                }
                cancelRead = true;
                try {
                    await session.readParameter(first, 'number');
                    throw new Error('Code let a released parameter read finish');
                } catch (error) {
                    if (error.code !== 'ABORTED') throw error;
                }
                handle = await open();
                try {
                    await handle.session.readParameter(first, 'number');
                    throw new Error('Code accepted a stop from the previous session');
                } catch (error) {
                    if (error.code !== 'INVALID_DEBUG_STOP') throw error;
                }
                const restarted = handle.session.stop;
                if (restarted.nextPC !== first.nextPC) throw new Error('Code restarted at a different instruction');
                const stepped = await handle.session.step('statement');
                if (stepped?.events !== restarted.events + 1) throw new Error('Code missed the next execution event');
                handle.session.setBreakpoints([]);
                const result = await handle.session.continue();
                const stdout = new TextDecoder().decode(handle.session.output.stdout);
                if (result?.exitCode !== 0 || stdout !== '323\n323\n') throw new Error('Code replay output changed');
                const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', artifact));
                report[platform] = {imageSha256: Array.from(hash, b => b.toString(16).padStart(2, '0')).join(''),
                    number, cancelledRead: 'ABORTED', staleStop: 'INVALID_DEBUG_STOP',
                    event: restarted.events, nextEvent: stepped.events, stdout};
            } finally {
                handle.release();
            }
        }
        return report;
    }, {source, legacy: mode === '--legacy'});
    assert.deepEqual(blocked, []);
    console.log(JSON.stringify({revision: manifest.source.revision, chromium: browser.version(), results}, null, 2));
} finally {
    await browser.close();
}
