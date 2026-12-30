// SPDX-License-Identifier: BSD-3-Clause
// The Assets Manager in the assembled app. The packs are the real ones, sent
// through a local server that limits the speed, so that a download can be
// paused, overtaken and resumed: one download at a time, order by keyboard,
// pause, stop, remove, a reload in between, favourites, and an installed
// compiler that the Code tab uses and loses again.
//
//   node scripts/verify-asset-manager.mjs --built            (packages/scratch-gui/build)
//   node scripts/verify-asset-manager.mjs http://host/path/
// ASSET_MANAGER_SCREENSHOTS=<dir> saves pictures. Network required.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, isAbsolute, join, relative, resolve, sep} from 'node:path';
import {chromium} from 'playwright';
import {selectCodeLanguage} from './lib-code-actions.mjs';
import inventory from '../overlay/scratch-gui/src/lib/runtime-package-inventory.json' with {type: 'json'};

const mediaTypes = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm',
    '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip'};
const FTLC = 'ftlc-wasm';
const MOS = 'crispllvm-mos-eater';
const SDCC = 'sdcc-wasm';
const packs = Object.fromEntries(inventory.packages.filter(({id}) => [FTLC, MOS, SDCC, 'crispllvm-wasm'].includes(id))
    .map(({id, origin}) => [id, origin]));

const listen = async handler => {
    const server = createServer((request, response) => handler(request, response).catch(() => response.destroy()));
    await new Promise((ready, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', ready); });
    return {server, url: `http://127.0.0.1:${server.address().port}/`};
};

let slow = true; // about 2 MB/s
const requests = [];
const files = new Map();
const depot = await listen(async (request, response) => {
    const [, id, path] = /^\/([\w-]+)\/(.+)$/.exec(new URL(request.url, 'http://localhost').pathname);
    const from = Number(/^bytes=(\d+)-$/.exec(request.headers.range || '')?.[1] || 0);
    requests.push({id, path, from});
    const key = `${id}/${path}`;
    if (!files.has(key)) files.set(key, fetch(new URL(path, packs[id])).then(async origin => {
        assert.ok(origin.ok, `${key}: HTTP ${origin.status}`);
        return Buffer.from(await origin.arrayBuffer());
    }));
    const body = await files.get(key);
    response.writeHead(from ? 206 : 200, {'access-control-allow-origin': '*'});
    for (let at = from; at < body.length && !response.destroyed;) {
        const next = slow ? at + 100000 : body.length;
        response.write(body.subarray(at, next));
        at = next;
        if (slow) await new Promise(resolve => { setTimeout(resolve, 50); });
    }
    response.end();
});

let browser, app;
try {
    let url = process.argv[2];
    assert.ok(url, 'Pass --built or a CrispWright URL.');
    if (url === '--built') {
        const build = resolve('packages/scratch-gui/build');
        app = await listen(async (request, response) => {
            const asset = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).slice(1);
            const filename = resolve(build, asset || 'index.html');
            const path = relative(build, filename);
            if (path === '..' || path.startsWith(`..${sep}`) || isAbsolute(path)) { response.writeHead(403).end(); return; }
            const data = await readFile(filename).catch(() => null);
            if (data) response.writeHead(200, {'Content-Type': mediaTypes[extname(filename)] || 'application/octet-stream'}).end(data);
            else response.writeHead(404).end();
        });
        ({url} = app);
    }
    browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
    const context = await browser.newContext({locale: 'en-US', viewport: {width: 1400, height: 900},
        deviceScaleFactor: 2, serviceWorkers: 'block'});
    await context.addInitScript(([origins, local]) => {
        localStorage.setItem('bw-starter-v1-complete', '1');
        const original = window.fetch.bind(window);
        window.fetch = (input, options) => {
            const [id, origin] = Object.entries(origins).find(([, base]) => String(input).startsWith(base)) || [];
            return original(id ? `${local}${id}/${String(input).slice(origin.length)}` : input, options);
        };
    }, [packs, depot.url]);
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    const problems = [];
    page.on('pageerror', error => problems.push(error.message));
    const picture = async name => process.env.ASSET_MANAGER_SCREENSHOTS &&
        page.screenshot({path: join(process.env.ASSET_MANAGER_SCREENSHOTS, `${name}.png`)});

    const manager = page.getByTestId('bw-asset-manager');
    const at = name => manager.getByTestId(`bw-asset-${name}`);
    const open = async () => {
        const settings = page.getByTestId('bw-settings-menu-trigger');
        if (!await settings.isVisible()) await page.getByTestId('bw-chrome-toggle').click();
        await settings.click();
        await page.getByText('Assets Manager…', {exact: true}).click();
        await manager.waitFor();
    };
    const queue = () => manager.locator('[data-testid^="bw-asset-download-"]').evaluateAll(rows =>
        rows.map(row => `${row.dataset.testid.slice('bw-asset-download-'.length)}:${row.dataset.status}`));
    const rowIs = (kind, id, state) => manager.locator(`[data-testid="bw-asset-${kind}-${id}"][data-${
        kind === 'pack' ? 'state' : 'status'}="${state}"]`).waitFor();
    const percent = id => at(`download-${id}`).locator('progress').evaluate(bar => bar.value);
    const percentAbove = (id, least) => page.waitForFunction(([testId, value]) =>
        document.querySelector(`[data-testid="${testId}"] progress`)?.value > value, [`bw-asset-download-${id}`, least]);
    const packOrder = () => manager.locator('[data-testid^="bw-asset-pack-"]').evaluateAll(rows =>
        rows.map(row => row.dataset.testid.slice('bw-asset-pack-'.length)));

    await page.goto(url, {waitUntil: 'domcontentloaded'});
    await open();
    for (const id of Object.keys(packs)) await rowIs('pack', id, 'missing');
    assert.deepEqual([await queue(), requests], [[], []], 'opening the window downloads nothing');

    await at(`favourite-${SDCC}`).click();
    assert.equal((await packOrder())[0], SDCC, 'favourites come first');
    await at('filter-favourites').click();
    assert.deepEqual(await packOrder(), [SDCC]);
    await at('filter-all').click();
    console.log('Packs, favourites and filters: PASS');

    for (const id of [FTLC, MOS, SDCC]) await at(`add-${id}`).click();
    assert.deepEqual(await queue(), [`${FTLC}:downloading`, `${MOS}:queued`, `${SDCC}:queued`]);
    await at(`up-${SDCC}`).focus();
    await page.keyboard.press('Enter');
    assert.deepEqual(await queue(), [`${FTLC}:downloading`, `${SDCC}:queued`, `${MOS}:queued`]);
    assert.equal(await page.evaluate(() => document.activeElement.dataset.testid), `bw-asset-up-${SDCC}`,
        'focus stays with the row that moved');
    await percentAbove(FTLC, 30);
    await picture('queue');
    assert.ok(requests.every(({id}) => id === FTLC), 'one download at a time');
    await at(`pause-${FTLC}`).click();
    await rowIs('pack', SDCC, 'ready');
    await percentAbove(MOS, 1);
    assert.deepEqual(await queue(), [`${FTLC}:paused`, `${MOS}:downloading`]);
    const paused = await percent(FTLC);
    assert.ok(paused >= 30 && paused < 100, `paused at ${paused} %`);
    console.log('Order by keyboard, pause, and the next pack in turn: PASS');

    await at(`stop-${MOS}`).click();
    await rowIs('download', MOS, 'stopped');
    assert.equal(await percent(MOS), 0);
    await at(`dequeue-${MOS}`).click();
    assert.deepEqual(await queue(), [`${FTLC}:paused`]);
    await page.waitForFunction(async () => !(await indexedDB.databases()).some(({name}) => name === 'bw-llvm-mos-eater-v1'));
    console.log('Stop and remove leave nothing behind: PASS');

    requests.length = 0;
    await page.reload({waitUntil: 'domcontentloaded'});
    await open();
    await rowIs('pack', SDCC, 'ready');
    assert.deepEqual([await queue(), await percent(FTLC), (await packOrder())[0]], [[`${FTLC}:paused`], paused, SDCC]);
    assert.deepEqual(requests, [], 'a reload does not resume by itself');
    slow = false;
    await at(`resume-${FTLC}`).click();
    await rowIs('pack', FTLC, 'ready');
    assert.deepEqual(await queue(), []);
    const [first] = requests;
    assert.ok(first.path === 'ftlc.wasm.gz' && first.from > 1e6, `continued at byte ${first.from}`);
    await at('filter-installed').click();
    assert.deepEqual(await packOrder(), [SDCC, FTLC]);
    await picture('installed');
    console.log(`Reload, then resume at byte ${first.from}: PASS`);

    await page.keyboard.press('Escape');
    assert.equal(await manager.count(), 0);
    await page.getByRole('tab', {name: 'Code', exact: true}).click();
    await selectCodeLanguage(page, '🔧 C');
    await page.getByTestId('bw-c-profile').selectOption('bw-run-c-ftlc');
    await page.locator('.cm-content').first().click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.insertText('int main(void) { return 42; }');
    const run = async pattern => {
        await page.getByTestId('bw-run-c-ftlc').click();
        await page.waitForFunction(source => new RegExp(source).test(
            document.querySelector('[data-testid="bw-code-editor"]')?.dataset.codeOperationStatus || ''), pattern);
    };
    const served = requests.length;
    await run('exited with code 42');
    await open();
    await at(`remove-${FTLC}`).click();
    await page.waitForFunction(() => !document.querySelector('[data-testid="bw-asset-pack-ftlc-wasm"]'));
    await at('filter-all').click();
    await rowIs('pack', FTLC, 'missing');
    await rowIs('pack', SDCC, 'ready');
    await page.keyboard.press('Escape');
    await run('not installed');
    assert.equal(requests.length, served, 'compiling and removing stay local');
    console.log('The Code tab uses the pack, and removal takes effect at once: PASS');

    const status = () => page.evaluate(() => document.querySelector('[data-testid="bw-code-editor"]').dataset.codeOperationStatus);
    slow = true;
    await page.getByTestId('bw-code-primary-download-options').selectOption('bw-install-ftlc-pack');
    await page.getByTestId('bw-code-primary-download').click();
    await page.waitForFunction(() => /^FTLC: [1-9]\d* %$/.test(
        document.querySelector('[data-testid="bw-code-editor"]').dataset.codeOperationStatus));
    await open();
    await rowIs('download', FTLC, 'downloading');
    await at(`dequeue-${FTLC}`).click();
    await page.waitForFunction(() => !document.querySelector('[data-testid^="bw-asset-download-"]'));
    assert.doesNotMatch(await status() || '', /%/, 'the Code tab does not keep an old percentage');
    console.log('A download from the Code tab shows in the manager, and can be dropped there: PASS');
    assert.deepEqual(problems, []);
} catch (error) {
    const page = browser?.contexts().at(-1)?.pages()[0];
    if (page && process.env.ASSET_MANAGER_SCREENSHOTS) {
        await page.screenshot({path: join(process.env.ASSET_MANAGER_SCREENSHOTS, 'failure.png')}).catch(() => {});
    }
    throw error;
} finally {
    await browser?.close();
    for (const running of [app, depot]) {
        running?.server.close();
        running?.server.closeAllConnections();
    }
}
