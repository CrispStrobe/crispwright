// SPDX-License-Identifier: BSD-3-Clause
// ACK kept for offline use, in the assembled app with its own service worker: the
// Assets Manager fetches it, a paused download resumes, then the server goes away
// and a program that was never compiled before still builds and runs.
//
//   node scripts/verify-ack-offline.mjs            (packages/scratch-gui/build)
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, isAbsolute, relative, resolve, sep} from 'node:path';
import {chromium} from 'playwright';
import {selectCodeLanguage} from './lib-code-actions.mjs';

const mediaTypes = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm',
    '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png'};
const build = resolve('packages/scratch-gui/build');
const large = 'static/ack-wasm-cpm/filesystem.json';
let largeRequests = 0;
const server = createServer(async (request, response) => {
    const asset = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).slice(1) || 'index.html';
    const filename = resolve(build, asset);
    const path = relative(build, filename);
    const data = path === '..' || path.startsWith(`..${sep}`) || isAbsolute(path) ? null : await readFile(filename).catch(() => null);
    if (!data) { response.writeHead(404).end(); return; }
    response.writeHead(200, {'Content-Type': mediaTypes[extname(filename)] || 'application/octet-stream'});
    if (asset !== large) { response.end(data); return; }
    largeRequests++;
    for (let at = 0; at < data.length && !response.destroyed; at += 1e6) { // about 20 MB/s, to have time for Pause
        response.write(data.subarray(at, at + 1e6));
        await new Promise(next => { setTimeout(next, 50); });
    }
    response.end();
});
await new Promise((ready, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', ready); });
const url = `http://127.0.0.1:${server.address().port}/`;

let browser, page;
try {
    browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
    const context = await browser.newContext({locale: 'en-US', viewport: {width: 2000, height: 1100}});
    page = await context.newPage();
    page.setDefaultTimeout(30000);
    await page.addInitScript(() => localStorage.setItem('bw-starter-v1-complete', '1'));
    await page.goto(url);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    const openCode = async () => {
        await page.goto(url, {waitUntil: 'domcontentloaded'});
        await page.getByRole('tab', {name: 'Code', exact: true}).click();
        await selectCodeLanguage(page, '🔧 C');
    };
    await openCode(); // an app that was opened before; ACK itself has not been used
    assert.equal(largeRequests, 0);

    await page.evaluate(() => window.dispatchEvent(new CustomEvent('bw-open-asset-manager')));
    const row = kind => page.getByTestId(`bw-asset-${kind}-ack-offline`);
    const state = value => page.locator(`[data-testid="bw-asset-pack-ack-offline"][data-state="${value}"]`).waitFor();
    await state('missing');
    // A copy from an older deployment must be replaced, not checked and refused.
    await page.evaluate(async () => {
        const name = (await caches.keys()).find(key => /^brickwright-v\d+$/.test(key));
        await (await caches.open(name)).put(new URL('static/ack-wasm-cpm/ack.mjs', document.baseURI), new Response('older'));
    });
    await row('add').click();
    await page.waitForFunction(() => document.querySelector('[data-testid="bw-asset-download-ack-offline"] progress')?.value > 30);
    await row('pause').click();
    await page.locator('[data-testid="bw-asset-download-ack-offline"][data-status="paused"]').waitFor();
    await state('missing');
    await row('resume').click();
    await state('ready');
    if (process.env.ACK_OFFLINE_SCREENSHOT) await page.screenshot({path: process.env.ACK_OFFLINE_SCREENSHOT});
    console.log('Download, pause and resume in the Assets Manager: PASS');

    server.close();
    server.closeAllConnections();
    await openCode();
    // Two languages and two consoles. CP/M, DOS and the boards also need the simulator,
    // which the service worker keeps after its first use.
    const run = async (platform, source, expected) => {
        await page.locator('.cm-content').first().click();
        await page.keyboard.press('ControlOrMeta+A');
        await page.keyboard.insertText(source);
        await page.getByTestId(`bw-ack-in-app-${platform}-run`).click();
        await page.waitForFunction(text => document.body.textContent.includes(text),
            expected, {timeout: 45000});
    };
    for (const [platform, answer] of [['em44', 42], ['emvm', 43]]) {
        await page.getByTestId('bw-c-profile').selectOption(`bw-ack-in-app-${platform}-run`);
        await run(platform, `#include <stdio.h>\nint main(void) { printf("offline %d\\n", ${answer}); return 0; }\n`, `offline ${answer}`);
    }
    console.log('Reloaded without a server, then compiled and ran C with ACK on EM44 and EMVM: PASS');
} catch (error) {
    if (page) {
        console.error(await page.evaluate(() => document.querySelector('[data-testid="bw-code-editor"]')?.dataset.codeOperationStatus).catch(() => ''));
        if (process.env.ACK_OFFLINE_SCREENSHOT) await page.screenshot({path: process.env.ACK_OFFLINE_SCREENSHOT}).catch(() => {});
    }
    throw error;
} finally {
    await browser?.close();
    server.close();
}
