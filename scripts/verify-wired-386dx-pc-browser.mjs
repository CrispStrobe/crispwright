// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {typingDiskette} from '../overlay/scratch-gui/src/lib/bw-machines/wired-386dx.js';
export {typingDiskette};

async function verify (url) {
    const {chromium} = await import('playwright');
    const browser = await chromium.launch({
        headless: true,
        ...(process.platform === 'linux' ? {args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']} : {}),
        executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    });
    const errors = [];
    try {
        const page = await browser.newPage({viewport: {width: 1600, height: 1000}, locale: 'en-US', serviceWorkers: 'block'});
        page.setDefaultTimeout(60000);
        page.on('pageerror', error => errors.push(error.message));
        await page.addInitScript(() => localStorage.setItem('bw-starter-v1-complete', '1'));
        await page.goto(url, {waitUntil: 'domcontentloaded'});
        const library = page.getByTestId('bw-machine-manager');
        const status = page.locator('[data-wired-386dx-status]:visible');
        const run = status.getByRole('button', {name: 'Run', exact: true});
        const stop = status.getByRole('button', {name: 'Stop', exact: true});
        const screen = page.locator('[data-wired-386dx-picture]:visible');
        const openLesson = async (id, adapter) => {
            await page.getByTestId('bw-file-menu-trigger').click();
            await page.getByRole('menuitem', {name: 'Machines…', exact: true}).click();
            await library.getByRole('combobox', {name: 'Machine type'}).selectOption('i80386');
            await library.getByTestId('bw-mm-path-i80386').selectOption('circuit');
            if (adapter) await library.getByTestId('bw-mm-wired-386dx-card').selectOption({label: adapter});
            await library.getByTestId(id).click();
            await library.waitFor({state: 'hidden'});
            await screen.waitFor();
            assert.equal(await page.locator('[data-bw-stage-dock="controller"] [data-wired-386dx-picture]:visible').count(), 1);
            assert.equal(await screen.count(), 1, 'The same display must not also render over the drawing.');
        };

        await openLesson('bw-mm-wired-386dx-cga-open');
        await run.click();
        await status.getByRole('status').filter({hasText: 'POST 0xC6'}).waitFor({timeout: 120000});
        const colors = await screen.evaluate(canvas => new Set(new Uint32Array(
            canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data.buffer)).size);
        assert.equal(colors, 4, 'The rings use the four colors of the graphics mode.');
        console.log('The wired graphics card draws its rings in four colors.');

        // VGA is the default and needs no external disk.
        await openLesson('bw-mm-wired-386dx-pc-open');
        await run.click();
        await status.getByRole('status').filter({hasText: 'POST 0x01'}).waitFor({timeout: 180000});
        const bands = () => screen.evaluate(canvas => {
            const context = canvas.getContext('2d');
            return Array.from({length: 8}, (_, i) => Array.from(context.getImageData(160, 12 + i * 25, 1, 1).data).join(','));
        });
        const before = await bands();
        assert.equal(new Set(before).size, 8);
        await screen.click();
        await page.keyboard.press('a');
        await status.getByRole('status').filter({hasText: 'POST 0x02'}).waitFor();
        assert.equal((await bands())[0], before[1]);
        await page.keyboard.press('Escape');
        await status.getByRole('status').filter({hasText: 'Halted'}).waitFor();
        console.log('The wired VGA guest draws eight bands and responds to Controller input.');

        await openLesson('bw-mm-wired-386dx-pc-open', 'CGA');
        await page.getByRole('combobox', {name: 'Diskette in the drive'}).selectOption('Keyboard demo.img');
        // Without the bottom two lines of a character, where the cursor blinks.
        const waitForCharacter = (column, timeout = 60000) => page.waitForFunction(at => {
            const canvas = [...document.querySelectorAll('[data-wired-386dx-picture]')].find(item => item.offsetParent);
            if (canvas?.width !== 640) return false;
            const {data} = canvas.getContext('2d').getImageData(8 * at, 0, 8, 6);
            return data.some((value, index) => index % 4 < 3 && value > 0);
        }, column, {timeout});
        await run.click();
        await stop.waitFor();
        await waitForCharacter(4, 180000);
        console.log('The wired PC boots the diskette and prints its text.');
        await screen.click();
        await page.keyboard.press('x');
        await waitForCharacter(5);
        await page.keyboard.press('Shift+K');
        await waitForCharacter(6);
        console.log('Keys typed on its screen reach the program.');
        await stop.click();
        await run.waitFor();
        // Keep the local-file path under test alongside the bundled disk.
        await page.getByLabel('Diskette image').setInputFiles({
            name: 'typing.img', mimeType: 'application/octet-stream', buffer: Buffer.from(typingDiskette())
        });
        await page.getByRole('option', {name: 'typing.img', exact: true}).waitFor({state: 'attached'});
        assert.equal(await page.getByRole('combobox', {name: 'Diskette in the drive'}).inputValue(), 'typing.img');
        assert.deepEqual(errors, [], 'Unexpected browser errors');
    } finally {
        if (errors.length) console.error(errors.join('\n'));
        await browser.close();
    }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    assert.ok(process.argv[2], 'Pass the URL of the built CrispWright application.');
    await verify(process.argv[2]);
}
