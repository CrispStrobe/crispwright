// SPDX-License-Identifier: BSD-3-Clause

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {findCircuitGalleryExample} from './lib/circuit-gallery-example.mjs';
import {bindReadyRenderingCircuitHost} from './lib/rendering-circuit-host.mjs';

const url = process.env.PROOF_URL;
assert.ok(url, 'Set PROOF_URL to a running CrispWright build');
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
try {
    const page = await browser.newPage({viewport: {width: 1600, height: 1000}, serviceWorkers: 'block'});
    const errors = [];
    page.setDefaultTimeout(30000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('dialog', dialog => dialog.accept());
    await page.addInitScript(() => localStorage.setItem('bw-starter-v1-complete', '1'));
    await page.goto(url, {waitUntil: 'domcontentloaded'});
    await (await findCircuitGalleryExample(page, 'pc75-alarmgeber', 'Alarm Sounder: Button Activates Siren')).click();
    const dialog = page.getByRole('dialog', {name: 'Open “Alarm Sounder: Button Activates Siren”?'});
    if (await dialog.isVisible()) await dialog.getByRole('button', {name: 'OK', exact: true}).click();
    await page.waitForFunction(() => window.__bwActiveExample?.id === 'pc75-alarmgeber' &&
        window.__board?.parts.some(p => p.id === 'timer_555_3'));
    const designer = page.locator('.bw-circuit-designer:visible').last();
    const schematic = designer.getByLabel('Schematic view', {exact: true}).first();
    const realistic = designer.getByLabel('Realistic view', {exact: true}).first();
    const drawing = designer.locator('[data-schematic]');
    await schematic.click();
    await drawing.waitFor();
    const alarmLabels = await drawing.locator('text').allTextContents();
    assert.ok(alarmLabels.some(label => label.includes('555')), 'Expected a 555 timer in the rendered schematic');
    await realistic.click();

    const nets = () => page.evaluate(() => window.__board.nets.map(net => net.terminals
        .filter(pin => !String(pin.part).startsWith('bb')).map(pin => `${pin.part}:${pin.terminal}`)
        .sort().join(',')).filter(s => s.includes(',')).sort());
    const before = await nets();
    assert.ok(before.length > 0);
    const menu = designer.getByRole('button', {name: 'More circuit controls', exact: true}).first();
    await menu.click();
    await page.getByRole('menuitem', {name: 'Seat on breadboards', exact: true}).click();
    await designer.locator('[data-breadboard]:visible').first().waitFor();
    assert.deepEqual(await nets(), before);
    await menu.click();
    await page.getByRole('menuitem', {name: 'Lay out without breadboards', exact: true}).click();
    await designer.locator('[data-breadboard]:visible').first().waitFor({state: 'hidden'});
    assert.deepEqual(await nets(), before);

    assert.ok(await bindReadyRenderingCircuitHost(designer));
    await page.evaluate(() => new Promise(resolve => {
        window.__bwRenderingCircuitTab.setState({circuitData: {vcc: 5, fileOnly: true, holeWires: [],
            parts: [
                {id: 'J1', kind: 'header', params: {pins: 12}, x: 100, y: 100},
                {id: 'U1', kind: 'generic_ic', params: {symbol: 'Test:Sensor', pins: ['vdd', 'rst', 'sda'].map(t => ({t}))}, x: 300, y: 100}
            ],
            wires: [{from: {part: 'U1', terminal: 'sda'}, to: {part: 'J1', terminal: 'p12'}}]
        }}, resolve);
    }));
    await page.waitForFunction(() => window.__circuit?.resolvedNets?.some(n =>
        n.terminals.some(t => t.part === 'U1' && t.terminal === 'sda') &&
        n.terminals.some(t => t.part === 'J1' && t.terminal === 'p12')));
    await schematic.click();
    await drawing.getByText('p12', {exact: true}).waitFor();
    await drawing.getByText('sda', {exact: true}).waitFor();
    const [download] = await Promise.all([page.waitForEvent('download'),
        designer.getByTestId('bw-schematic-save-svg').click()]);
    const svg = await readFile(await download.path(), 'utf8');
    assert.match(svg, />p12<\/text>/);
    assert.match(svg, />sda<\/text>/);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({alarmSchematic: true, alarmRoundTripNets: before.length, exportedHighPin: 'J1:p12', signal: 'U1:sda'}));
} finally {
    await browser.close();
}
