// SPDX-License-Identifier: BSD-3-Clause
// BASIC and Logo console programs through FTLC in the assembled app: the profile
// offers the pack instead of downloading it, output and errors reach the editor,
// what the Logo console cannot do is explained at its line, and Stop works.
// The pack comes from its pinned origin (network required).
//
//   node scripts/verify-ftlc-languages.mjs --built            (packages/scratch-gui/build)
//   node scripts/verify-ftlc-languages.mjs http://host/path/
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, isAbsolute, relative, resolve, sep} from 'node:path';
import {chromium} from 'playwright';
import {selectCodeLanguage} from './lib-code-actions.mjs';
import inventory from '../overlay/scratch-gui/src/lib/runtime-package-inventory.json' with {type: 'json'};

const mediaTypes = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm',
    '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png'};
const pack = inventory.packages.find(item => item.id === 'ftlc-wasm');

let browser, server, page;
try {
    let url = process.argv[2];
    assert.ok(url, 'Pass --built or a CrispWright URL.');
    if (url === '--built') {
        const build = resolve('packages/scratch-gui/build');
        server = createServer(async (request, response) => {
            try {
                const filename = resolve(build, decodeURIComponent(new URL(request.url, 'http://localhost').pathname).slice(1) || 'index.html');
                const path = relative(build, filename);
                if (path === '..' || path.startsWith(`..${sep}`) || isAbsolute(path)) { response.writeHead(403).end(); return; }
                const data = await readFile(filename);
                response.writeHead(200, {'Content-Type': mediaTypes[extname(filename)] || 'application/octet-stream'}).end(data);
            } catch { response.writeHead(404).end(); }
        });
        await new Promise((ready, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', ready); });
        url = `http://127.0.0.1:${server.address().port}/`;
    }
    browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
    const context = await browser.newContext({locale: 'en-US', viewport: {width: 2000, height: 1100}, serviceWorkers: 'block'});
    page = await context.newPage();
    page.setDefaultTimeout(30000);
    await page.addInitScript(() => localStorage.setItem('bw-starter-v1-complete', '1'));
    const downloads = [];
    context.on('request', request => { if (request.url().startsWith(pack.origin)) downloads.push(request.url()); });
    const status = pattern => page.waitForFunction(source => new RegExp(source).test(
        document.querySelector('[data-testid="bw-code-editor"]')?.dataset.codeOperationStatus || ''), pattern.source);
    const setSource = async text => {
        await page.locator('.cm-content').first().click();
        await page.keyboard.press('ControlOrMeta+A');
        await page.keyboard.insertText(text);
    };
    const run = async (id, source, expected) => {
        await setSource(source);
        await page.getByTestId(id).click();
        await status(expected);
    };
    const output = id => page.getByTestId(id).innerText();

    await page.goto(url, {waitUntil: 'domcontentloaded'});
    await page.getByRole('tab', {name: 'Code', exact: true}).click();
    await selectCodeLanguage(page, '📺 BAS');
    const basic = page.getByTestId('bw-basic-profile');
    assert.notEqual(await basic.inputValue(), 'crispbasic-ftlc', 'FTLC is a choice, not the default');
    await basic.selectOption('crispbasic-ftlc');
    const squares = '10 DIM A(5)\n20 FOR I = 1 TO 5 : A(I) = I * I : NEXT I\n30 S = 0\n' +
        '40 FOR I = 1 TO 5 : S = S + A(I) : NEXT I\n50 PRINT "SUM="; S\n60 END\n';
    await run('bw-basic-run', squares, /FTLC pack is not installed/);
    assert.deepEqual(downloads, [], 'neither choosing the profile nor Run may download');
    await page.getByTestId('bw-code-primary-download-options').selectOption('bw-install-ftlc-pack');
    await page.getByTestId('bw-code-primary-download').click();
    await status(/FTLC installed and verified/);
    await run('bw-basic-run', squares, /finished \(code 0\)/);
    assert.match(await output('bw-basic-output'), /SUM=55/);
    await run('bw-basic-run', '10 PRINT "A"\n20 X = 1 / 0\n30 END\n', /Line 2: division by zero/);
    assert.match(await output('bw-basic-output'), /^A\s*$/m);
    console.log('BASIC: install, run, and the line of an error: PASS');

    await setSource('10 PRINT "LOOPING"\n20 GOTO 20\n');
    await page.getByTestId('bw-basic-run').click();
    await page.waitForFunction(() => document.querySelector('[data-testid="bw-basic-output"]')?.textContent.includes('LOOPING'));
    await page.getByTestId('bw-code-stop').click();
    await page.waitForFunction(() => !document.querySelector('[data-testid="bw-basic-run"]')?.disabled);
    await run('bw-basic-run', squares, /finished \(code 0\)/);
    console.log('BASIC: Stop, then run again: PASS');

    // An empty BASIC buffer: switching languages then has nothing to convert.
    await page.locator('.cm-content').first().click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.press('Delete');
    await selectCodeLanguage(page, 'Logo');
    await page.getByTestId('bw-logo-profile').selectOption('logo-ftlc');
    const LOGO = 'bw-code-logo-ftlc-run';
    await run(LOGO, 'print [Hello from Logo]\nprint 7 / 2\nprint butfirst [1 2 3]\n', /finished \(code 0\)/);
    assert.match(await output('bw-code-output'), /Hello from Logo\s+3\.5\s+2 3/);
    if (process.env.FTLC_LANGUAGES_SCREENSHOT) await page.screenshot({path: process.env.FTLC_LANGUAGES_SCREENSHOT});
    await run(LOGO, 'print 1\nforward 50\n', /editor\.lgo:2:1: Turtle graphics need the Berkeley Logo profile/);
    await run(LOGO, 'print 1\nprint readword\n', /editor\.lgo:2:7: Keyboard input needs the Berkeley Logo profile/);
    await run(LOGO, 'print 1\nfoo 3\n', /editor\.lgo:2:1: unsupported or unknown procedure/);
    console.log('Logo: lists and decimals, and what it cannot do at its line: PASS');
    assert.deepEqual(downloads, pack.files.map(name => pack.origin + name), 'one installation serves both languages');
} catch (error) {
    if (page) {
        console.error(await page.evaluate(() => ['bw-code-editor', 'bw-basic-output', 'bw-code-output'].map(id => {
            const node = document.querySelector(`[data-testid="${id}"]`);
            return node?.dataset.codeOperationStatus || node?.textContent.slice(0, 2000);
        }).join('\n')).catch(() => ''));
        if (process.env.FTLC_LANGUAGES_SCREENSHOT) await page.screenshot({path: process.env.FTLC_LANGUAGES_SCREENSHOT}).catch(() => {});
    }
    throw error;
} finally {
    await browser?.close();
    server?.close();
}
