// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {crispLibCircuitExamples} from '../overlay/scratch-gui/src/lib/code-example-stage.js';
import {findCircuitGalleryExample, openNativeCrispLibExample, setCircuitGalleryMode} from './lib/circuit-gallery-example.mjs';
import {guiChromiumOptions} from './lib/gui-chromium-options.mjs';

const [url] = process.argv.slice(2);
assert.ok(url, 'Usage: node scripts/verify-extended-i2c-gallery.mjs APP_URL');
const devices = [
    ['ds1307', 'CrispBASIC', 'FNCircuitDs1307SetDateTime'],
    ['mcp23017', 'ACK EM BASIC', 'clbmcp23017configureport'],
    ['ds1621', 'CrispLogo', 'clds1621halfdegrees'],
    ['adxl345', 'Cowgol', 'ClAdxl345Axis'],
    ['sht3x', 'ACK Pascal', 'ClSht3xCentidegrees']
];
const examples = crispLibCircuitExamples();
const browser = await chromium.launch(guiChromiumOptions());
try {
    const page = await browser.newPage({locale: 'en-US', viewport: {width: 1600, height: 980}, serviceWorkers: 'block'});
    page.setDefaultTimeout(45000);
    page.on('dialog', dialog => dialog.accept());
    await page.addInitScript(() => {
        localStorage.setItem('bw-starter-v1-complete', '1');
        localStorage.setItem('bw-right-pane-hidden', '0');
    });
    await page.goto(url, {waitUntil: 'domcontentloaded'});
    // Check a chip that exercises the editable route for each language.
    const chip = 'attiny88';
    for (const [part, language, marker] of devices) {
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
        await dialog.waitFor({state: 'hidden'});
        await page.waitForFunction(expectedPart => {
            const parts = window.__circuit?.board?.getParts();
            return parts?.some(p => p.id === expectedPart) &&
                parts.some(p => p.id === 'uno' && p.kind === 'attiny88');
        }, part);

        await page.getByRole('tab', {name: 'Code', exact: true}).click();
        assert.equal(await page.getByTestId('bw-device-select').inputValue(), chip);
        await page.getByTestId('bw-code-editor').locator('.cm-content').getByText(marker).first().waitFor();
        console.log(part + ' loaded with artwork, ' + chip + ' and ' + language);
    }
    const nativeChoices = [
        ['microbit', 'microbit-v2', 'ack-basic', 'hex', 'mcu', 'microbit_breakout', ['p0', 'p1']],
        ['pico', 'pico', 'crispbasic', 'uf2', 'pico', 'pi_pico', ['gp5', 'gp4']],
        ['pico2', 'pico2', 'cowgol', 'elf', 'pico', 'pi_pico', ['gp5', 'gp4']]
    ];
    for (const [device, family, language, extension, controllerId, controllerKind, pins] of nativeChoices) {
        await openNativeCrispLibExample(page, 'crisplib-' + family + '-mcp23017-' + language, device);
        await page.waitForFunction(({device, name, controllerId, controllerKind}) => {
            const pending = window.__bwPendingMedia;
            const media = pending?.detail;
            const firmware = media?.firmware;
            const board = window.__board;
            if (!pending?.attached || !board?.getParts().some(part => part.id === controllerId && part.kind === controllerKind))
                return false;
            return device === 'pico' ? media.kind === 'rp2040js' && media.name === name && media.wiredRp2040Board === board :
                media.kind === 'labwired' && firmware?.name === name && firmware.device === device && firmware.wiredBoard === board;
        }, {device, name: language + '.' + extension, controllerId, controllerKind});
        const pane = page.getByTestId('bw-right-pane-view').filter({visible: true});
        const controllerButton = page.locator('[data-right-pane] button[title="Controller"]').filter({visible: true});
        await pane.or(controllerButton).first().waitFor();
        if (await pane.isVisible()) await pane.selectOption({label: 'Controller'});
        else await controllerButton.click();
        await setCircuitGalleryMode(page, 'sim', {noWaitAfter: true});
        const controller = page.locator('[data-bw-stage-dock="controller"]');
        // gate-shapes-allow (EVENT-AS-STATE): check the new runner’s serial result alongside its final electrical state.
        await controller.locator('[data-testid="bw-serial-console"], .xterm-rows').filter({hasText: /SENSOR[ -]OK/})
            .first().waitFor({state: 'visible', timeout: 180_000});
        await page.waitForFunction(busPins => {
            const board = window.__board;
            const registers = board?.getDeviceState('mcp23017')?.regs;
            // IODIRA configures GPA0 as output. GPPUA pulls up GPA1.
            // The last GPIOA read sees GPA0 low and GPA1 high.
            return registers?.[0x00] === 0xfe && registers[0x0c] === 0x02 && registers[0x12] === 0x02 &&
                busPins.every(pin => board.readPin(pin) === 1);
        }, pins);
        await setCircuitGalleryMode(page, 'build');
        console.log('mcp23017 ran native on ' + device + ' in ' + language);
    }
} finally {
    await browser.close();
}
