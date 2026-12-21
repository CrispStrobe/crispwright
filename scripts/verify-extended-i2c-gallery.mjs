// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {crispLibCircuitExamples} from '../overlay/scratch-gui/src/lib/code-example-stage.js';
import {findCircuitGalleryExample} from './lib/circuit-gallery-example.mjs';
import {guiChromiumOptions} from './lib/gui-chromium-options.mjs';

const [url] = process.argv.slice(2);
assert.ok(url, 'Usage: node scripts/verify-extended-i2c-gallery.mjs APP_URL');
const devices = [
    ['ds1307', 'pico', 'pi_pico', 'CrispBASIC', 'FNCircuitDs1307SetDateTime'],
    ['mcp23017', 'arduino-nano', 'arduino_nano', 'ACK EM BASIC', 'clbmcp23017configureport'],
    ['ds1621', 'microbit', 'microbit_breakout', 'CrispLogo', 'clds1621halfdegrees'],
    ['adxl345', 'stm32f030', 'stm32f030', 'Cowgol', 'ClAdxl345Axis'],
    ['sht3x', 'arduino-uno', 'arduino_uno', 'ACK Pascal', 'ClSht3xCentidegrees']
];
const examples = crispLibCircuitExamples();
const browser = await chromium.launch(guiChromiumOptions());
try {
    const page = await browser.newPage({locale: 'en-US', viewport: {width: 1600, height: 980}, serviceWorkers: 'block'});
    page.setDefaultTimeout(45000);
    page.on('dialog', dialog => dialog.accept());
    await page.addInitScript(() => localStorage.setItem('bw-starter-v1-complete', '1'));
    await page.goto(url, {waitUntil: 'domcontentloaded'});
    for (const [part, chip, controller, language, marker] of devices) {
        const id = 'crisplib-' + part;
        const {title, variants} = examples.find(example => example.id === id);
        const cardTitle = await findCircuitGalleryExample(page, id, title.en);
        const artwork = page.locator('[data-example-id="' + id + '"]:visible [data-example-artwork]');
        await artwork.scrollIntoViewIfNeeded();
        await page.waitForFunction(exampleId => {
            const img = document.querySelector('[data-example-id="' + exampleId + '"] [data-example-artwork]');
            return img?.complete && img.naturalWidth > 0;
        }, id);

        await cardTitle.click();
        const dialog = page.getByRole('dialog', {name: 'Open “' + title.en + '”?'});
        await dialog.getByLabel('Chip', {exact: true}).selectOption(chip);
        const picker = dialog.getByLabel('Language');
        assert.deepEqual((await picker.locator('option').allTextContents()).sort(), variants.map(v => v.label).sort());
        await picker.selectOption({label: language});
        await dialog.getByRole('button', {name: 'OK', exact: true}).click();
        await page.waitForFunction(([expectedPart, expectedController]) => {
            const parts = window.__circuit?.board?.getParts();
            return parts?.some(p => p.id === expectedPart) &&
                parts.some(p => p.id === 'uno' && p.kind === expectedController);
        }, [part, controller]);

        await page.getByRole('tab', {name: 'Code', exact: true}).click();
        assert.equal(await page.getByTestId('bw-device-select').inputValue(), chip);
        await page.getByTestId('bw-code-editor').locator('.cm-content').getByText(marker).first().waitFor();
        console.log(part + ' loaded with artwork, ' + chip + ' and ' + language);
    }
} finally {
    await browser.close();
}
