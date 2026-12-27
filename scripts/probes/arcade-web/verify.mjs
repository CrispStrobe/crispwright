// SPDX-License-Identifier: BSD-3-Clause
// Run against the actual exported check.ts. No compiler or game internals on the server.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {chromium, firefox, webkit} from 'playwright';
import {observeOfflineDocument} from '../../../packages/crisp-basic/scripts/sdl-offline-document.mjs';

const html = await readFile(process.argv[2]);
const engines = {chromium, firefox, webkit};
const [white, red, pink, orange, green, blue] = [0xffffff, 0xff2121, 0xff93c4, 0xff8135, 0x78dc52, 0x003fad];

async function exercise (browser, engine) {
    const page = await browser.newPage({hasTouch: true, viewport: {width: 390, height: 844}});
    const errors = [];
    const record = {};
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
        if (message.type() === 'error') console.error(engine, message.text().slice(0, 300));
    });
    page.setDefaultTimeout(15000);
    try {
        await page.addInitScript(() => {
            window.peak = 0;
            const start = AudioBufferSourceNode.prototype.start;
            AudioBufferSourceNode.prototype.start = function (...args) {
                for (const sample of this.buffer.getChannelData(0)) window.peak = Math.max(window.peak, Math.abs(sample));
                return start.apply(this, args);
            };
        });
        const network = observeOfflineDocument(page, {url, port}, record);
        await network.load();
        const offline = page.context();
        // Match CrispBASIC's test-sdl-web-browser. WebKit's offline emulation
        // also blocks local blob workers. Block both network transports there.
        const http = /^https?:\/\//;
        if (engine === 'webkit') {
            await offline.route(http, route => route.abort('internetdisconnected'));
            await offline.routeWebSocket(/^wss?:\/\//, socket => socket.close({code: 1001}));
        } else await offline.setOffline(true);
        const color = rgb => page.waitForFunction(value => {
            const canvas = document.querySelector('canvas');
            const [r, g, b] = canvas.getContext('2d').getImageData(80, 60, 1, 1).data;
            return canvas.width === 160 && canvas.height === 120 && (r << 16 | g << 8 | b) === value;
        }, rgb);
        await page.click('#start');
        await color(white);
        await page.keyboard.down('ArrowLeft');
        await color(blue);
        await page.keyboard.down('z');
        await color(green);
        await page.waitForFunction(() => window.peak > 0);
        await page.keyboard.up('z');
        await color(blue);
        await page.evaluate(() => window.dispatchEvent(new Event('blur')));
        await color(white);
        await page.keyboard.up('ArrowLeft');
        const a = await page.locator('[data-button="5"]').boundingBox();
        await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
        await page.mouse.down();
        await color(green);
        await page.mouse.move(1, 1);
        await page.mouse.up();
        await color(white);
        await page.tap('[data-button="6"]');
        await color(red);
        await page.click('#stop');
        assert.equal(await page.textContent('#status'), 'Stopped');
        assert.equal(await page.isDisabled('#stop'), true);
        await page.click('#start');
        await color(pink);
        await page.click('#start');
        await color(orange);
        assert.equal(await page.textContent('#warning'), '');
        const peak = await page.evaluate(() => window.peak);
        network.verify(engine);
        if (engine === 'webkit') await offline.unroute(http);
        else await offline.setOffline(false);
        await page.reload();
        await page.click('#start');
        await color(0xfff609);
        await page.click('#stop');
        assert.deepEqual(errors, []);
        console.log(JSON.stringify({engine, version: browser.version(), peak,
            offline: true, launches: 5}));
    } catch (error) {
        console.error(engine, errors, await page.locator('#status').textContent(), await page.locator('#warning').textContent());
        throw error;
    } finally {
        await page.close();
    }
}

const server = createServer((req, res) => {
    res.writeHead(req.url === '/' ? 200 : 404, {'Content-Type': 'text/html', 'Cache-Control': 'no-store'});
    res.end(req.url === '/' ? html : '');
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const {port} = server.address();
const url = `http://127.0.0.1:${port}/`;
try {
    for (const engine of process.argv.length > 3 ? process.argv.slice(3) : Object.keys(engines)) {
        const browser = await engines[engine].launch();
        try { await exercise(browser, engine); } finally { await browser.close(); }
    }
} finally {
    server.close();
}
