// SPDX-License-Identifier: BSD-3-Clause
// The FTLC console routes in the assembled app: choosing or running one downloads
// nothing until the user installs the pack, output streams, errors are Problems
// on the edited line, Stop works, C++ files pick the C++ profile, a reload keeps
// the source and the choice, and the installed pack compiles without a server.
// The pack comes from its pinned origin (network required).
//
//   node scripts/verify-ftlc-route.mjs --built            (packages/scratch-gui/build)
//   node scripts/verify-ftlc-route.mjs http://host/path/
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, isAbsolute, relative, resolve, sep} from 'node:path';
import {chromium} from 'playwright';
import {openCodeActions, selectCodeLanguage} from './lib-code-actions.mjs';
import inventory from '../overlay/scratch-gui/src/lib/runtime-package-inventory.json' with {type: 'json'};

const mediaTypes = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm',
    '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.gz': 'application/gzip'};
const pack = inventory.packages.find(item => item.id === 'ftlc-wasm');
const C = 'bw-run-c-ftlc';
const CXX = 'bw-run-c-ftlc-cxx';

let browser, server;
try {
    let url = process.argv[2];
    assert.ok(url, 'Pass --built or a CrispWright URL.');
    if (url === '--built') {
        const build = resolve('packages/scratch-gui/build');
        server = createServer(async (request, response) => {
            try {
                const asset = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).slice(1);
                const filename = resolve(build, asset || 'index.html');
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
    const view = {locale: 'en-US', viewport: {width: 2000, height: 1100}};
    const openPage = async context => {
        const page = await context.newPage();
        page.setDefaultTimeout(30000);
        await page.addInitScript(() => localStorage.setItem('bw-starter-v1-complete', '1'));
        return page;
    };
    const status = (page, pattern) => page.waitForFunction(source => new RegExp(source).test(
        document.querySelector('[data-testid="bw-code-editor"]')?.dataset.codeOperationStatus || ''), pattern.source);
    const context = await browser.newContext({...view, serviceWorkers: 'block'});
    const page = await openPage(context);
    const downloads = [];
    context.on('request', request => { if (request.url().startsWith(pack.origin)) downloads.push(request.url()); });
    await page.goto(url, {waitUntil: 'domcontentloaded'});
    await page.getByRole('tab', {name: 'Code', exact: true}).click();
    await selectCodeLanguage(page, '🔧 C');
    const choice = page.getByTestId('bw-c-profile');
    assert.ok(!(await choice.inputValue()).startsWith(C), 'FTLC is a choice, not the default');
    await choice.selectOption(C);
    assert.match(await page.getByTestId('bw-ftlc-limits').innerText(), /64-bit/);
    // The ↓ split button: choose the install, then press it.
    const install = async target => {
        await target.getByTestId(C).click();
        await status(target, /not installed/);
        await target.getByTestId('bw-code-primary-download-options').selectOption('bw-install-ftlc-pack');
        await target.getByTestId('bw-code-primary-download').click();
        await status(target, /FTLC installed and verified/);
    };

    const editor = page.locator('.cm-content').first();
    const setSource = async text => {
        await editor.click();
        await page.keyboard.press('ControlOrMeta+A');
        await page.keyboard.insertText(text);
    };
    const output = () => page.getByTestId('bw-code-output').innerText();
    const showsOutput = text => page.waitForFunction(expected =>
        document.querySelector('[data-testid="bw-code-output"]')?.textContent.includes(expected), text);

    await setSource('#include <stdio.h>\nint main(void) { for (int i = 0; i < 4; i++) printf("sq %d=%d\\n", i, i * i); return 3; }\n');
    await page.getByTestId(C).click();
    await status(page, /not installed/);
    assert.deepEqual(downloads, [], 'neither choosing the route nor Run may download');
    await install(page);
    await page.getByTestId(C).click();
    await status(page, /exited with code 3/);
    assert.match(await output(), /sq 0=0\s+sq 1=1\s+sq 2=4\s+sq 3=9[\s\S]*FTLC 0\.4\.28 -O2/);
    assert.deepEqual(downloads, pack.files.map(name => pack.origin + name));
    console.log('Install from the Code tab, then C console: PASS');

    await setSource('/* é 😀 */ int main(void) { return 42 }\n');
    await page.getByTestId(C).click();
    const problem = page.getByTestId('bw-code-problem-link').first();
    await problem.waitFor();
    assert.match(await problem.innerText(), /expected ';'/);
    await problem.click();
    await page.keyboard.insertText(';');
    assert.match(await editor.innerText(), /return 42 ;\}/, 'the Problem places the caret at the reported column');
    await page.getByTestId(C).click();
    await status(page, /exited with code 42/);
    assert.equal(await page.getByTestId('bw-code-problem-link').count(), 0);
    console.log('Problem at its UTF-8 column, corrected and rerun: PASS');

    await setSource('#include <stdio.h>\nint main(void) { puts("looping"); for (volatile int i = 1; i;) {} }\n');
    await page.getByTestId(C).click();
    await showsOutput('looping');
    await page.getByTestId('bw-code-stop').click();
    await status(page, /Stopped/);
    console.log('Streamed output and Stop: PASS');

    const words = '#include <iostream>\n#include <map>\n#include <string>\nint main() {\n' +
        '    std::map<std::string, int> stock{{"wheels", 4}};\n    try { stock.at("wings"); }\n' +
        '    catch (const std::exception&) { std::cout << "wheels " << stock.at("wheels") << std::endl; }\n}\n';
    await openCodeActions(page);
    await page.getByTestId('bw-open-file').locator('input[type=file]')
        .setInputFiles({name: 'stock.cpp', mimeType: 'text/x-c++src', buffer: Buffer.from(words)});
    await page.waitForFunction(id => document.querySelector('[data-testid="bw-c-profile"]')?.value === id, CXX);
    await page.getByTestId(CXX).click();
    await status(page, /exited with code 0/);
    assert.match(await output(), /wheels 4/);
    console.log('C++ file, streams and exceptions: PASS');

    await page.waitForFunction(() => JSON.parse(localStorage.getItem('bw-code-autosave') || 'null')?.ftlcProfile === 'ftlc-cxx');
    // Another browser has no remembered choice: the project alone must say C++.
    await page.evaluate(() => localStorage.removeItem('bw-run:c:'));
    await page.reload({waitUntil: 'domcontentloaded'});
    await page.getByRole('tab', {name: 'Code', exact: true}).click();
    assert.equal(await choice.inputValue(), CXX);
    assert.match(await editor.innerText(), /stock\.at/);
    await page.getByTestId(CXX).click();
    await status(page, /exited with code 0/);
    if (process.env.FTLC_ROUTE_SCREENSHOT) await page.screenshot({path: process.env.FTLC_ROUTE_SCREENSHOT});
    console.log('Reload keeps source and choice: PASS');

    await choice.selectOption('bw-run-c-llvm-wasi');
    await page.waitForFunction(() => {
        const saved = JSON.parse(localStorage.getItem('bw-code-autosave') || 'null');
        return saved && !('ftlcProfile' in saved);
    });
    assert.equal(await page.getByTestId('bw-ftlc-limits').count(), 0);
    console.log('Choosing Clang again drops the FTLC choice: PASS');

    // With the app's own service worker: install FTLC, take the server away, reload.
    assert.equal(downloads.length, pack.files.length, 'one installation serves every build');
    if (server) {
        const offline = await openPage(await browser.newContext(view));
        const openC = async () => {
            await offline.goto(url, {waitUntil: 'domcontentloaded'});
            await offline.getByRole('tab', {name: 'Code', exact: true}).click();
            await selectCodeLanguage(offline, '🔧 C');
        };
        await offline.goto(url);
        await offline.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
        await openC();
        await offline.getByTestId('bw-c-profile').selectOption(C);
        const write = async code => {
            await offline.locator('.cm-content').first().click();
            await offline.keyboard.press('ControlOrMeta+A');
            await offline.keyboard.insertText(`int main(void) { return ${code}; }`);
        };
        const run = async code => {
            await write(code);
            await offline.getByTestId(C).click();
            await status(offline, new RegExp(`exited with code ${code}`));
        };
        await write(5);
        await install(offline);
        await run(5);
        server.close();
        server.closeAllConnections();
        await openC();
        await run(6);
        console.log('Reloaded and compiled without a server: PASS');
    }
} catch (error) {
    const page = browser?.contexts().at(-1)?.pages()[0];
    if (page) {
        console.error(await page.evaluate(() => ['bw-code-editor', 'bw-code-output'].map(id => {
            const node = document.querySelector(`[data-testid="${id}"]`);
            return node?.dataset.codeOperationStatus || node?.textContent.slice(0, 2000);
        }).join('\n')).catch(() => ''));
        if (process.env.FTLC_ROUTE_SCREENSHOT) await page.screenshot({path: process.env.FTLC_ROUTE_SCREENSHOT}).catch(() => {});
    }
    throw error;
} finally {
    await browser?.close();
    server?.close();
}
