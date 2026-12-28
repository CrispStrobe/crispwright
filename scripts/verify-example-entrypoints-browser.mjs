// SPDX-License-Identifier: BSD-3-Clause
// Run against an already-built CrispWright editor served at the supplied URL.
import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {chromium} from 'playwright';

const url = process.argv[2];
assert.ok(url, 'Pass the URL of the built CrispWright editor.');
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
const timeout = 30000;

const runCode = page => page.getByTestId('bw-code-editor').locator('[data-code-split-action]')
    .filter({hasNot: page.locator('[data-testid="bw-code-primary-download"], [data-testid="bw-download-8086"]')})
    .first().locator('button').first();

const sampleDevice = (page, part) => page.evaluate(id => {
    const runtime = window.__crispwrightStore?.getState().scratchGui.vm.runtime;
    const board = runtime?.bwCrispBasicSimulation?.board || runtime?.circuitBoard;
    const state = board?.getDeviceState?.(id);
    return {signal: state?.signal, angle: state?.actualAngle, displayOn: state?.displayOn,
        frame: Array.from(state?.fb || [])};
}, part);

async function waitForDevice (page, part, predicate, failure) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
        const sample = await sampleDevice(page, part);
        if (predicate(sample)) return sample;
        await delay(120);
    }
    assert.fail(failure);
}

async function loadFromCode (page, {name, machine, language, source}) {
    const get = id => page.getByTestId(id);
    await page.goto(url, {waitUntil: 'domcontentloaded'});
    await page.getByRole('tab', {name: 'Code', exact: true}).click();
    await get('bw-code-examples-trigger').click();
    await get('bw-open-full-example-library').click();
    await get('bw-catalog-search').fill(name);
    const card = get('bw-catalog-card').filter({has: get('bw-catalog-item').getByText(name, {exact: true})});
    const item = card.getByTestId('bw-catalog-item');
    const expanded = await item.getAttribute('aria-expanded');
    await item.click();
    if (expanded === 'false') {
        const picker = card.getByTestId('bw-catalog-variant-machine');
        if (machine && await picker.count()) await picker.selectOption(machine);
        await card.getByTestId('bw-catalog-variant').filter({hasText: language, hasNotText: 'Firmware'}).click();
    }
    await get('bw-catalog-search').waitFor({state: 'hidden'});
    if (machine) assert.equal(await get('bw-device-select').inputValue(), machine);
    if (source) assert.match(await page.locator('.cm-content').first().innerText(), source);
}

async function example (name, check) {
    const page = await browser.newPage({viewport: {width: 1280, height: 800}, locale: 'en-US', serviceWorkers: 'block'});
    page.setDefaultTimeout(timeout);
    page.on('dialog', dialog => dialog.accept());
    await page.addInitScript(() => localStorage.setItem('bw-starter-v1-complete', '1'));
    try {
        await check(page);
        console.log('PASS', name);
    } catch (error) {
        process.exitCode = 1;
        console.error('FAIL', name, error);
    } finally {
        await page.close();
    }
}

async function startCircuitFromFlag (page) {
    await page.getByRole('tab', {name: 'Circuit', exact: true}).click();
    await page.getByTitle('Go', {exact: true}).click();
    await page.getByRole('radio', {name: 'Sim mode', exact: true}).filter({visible: true}).first().click();
}

async function checkServo (page, part, checkMotion) {
    const start = await waitForDevice(page, part, sample => sample.signal === 'pulse', 'The board did not drive a servo pulse.');
    await waitForDevice(page, part, sample => checkMotion ?
        Math.abs(sample.angle - start.angle) > 15 : sample.angle >= 175, 'The servo did not reach the expected position.');
    assert.equal(await page.getByText(
        /Circuit power changed; BASIC stopped|Stop the circuit-CAD simulation before starting the debugger/
    ).count(), 0);
}

try {
    const servoCases = [
        {name: 'Servo sweep 0°–180°', machine: 'pico', language: 'Pseudocode', source: /DEVICE PICO/,
            part: 'SERVO_servo', checkMotion: true},
        {name: 'CrispLib RC servo', machine: 'arduino-uno', language: 'simulated board', source: /REM RC servo/,
            part: 'servo', checkMotion: false}
    ];
    for (const servo of servoCases) {
        await example(servo.name + ' runs from Code', async page => {
            await loadFromCode(page, servo);
            await runCode(page).click();
            await checkServo(page, servo.part, servo.checkMotion);
        });
        await example(servo.name + ' runs from Circuit after the green flag', async page => {
            await loadFromCode(page, servo);
            await startCircuitFromFlag(page);
            await checkServo(page, servo.part, servo.checkMotion);
        });
    }

    await example('Pocket Calculator displays 12, clears, and keeps AC round', async page => {
        await loadFromCode(page, {name: 'Pocket Calculator', machine: 'pico', language: 'Pseudocode', source: /The REAL calculator/});
        await runCode(page).click();
        const part = 'oled1';
        const sample = () => sampleDevice(page, part);
        const initial = await waitForDevice(page, part, state => state.displayOn && state.frame.some(Boolean), 'The OLED stayed blank.');
        const key = name => page.getByTestId('bw-ctl-button-' + name);
        const press = async name => {
            const previous = (await sample()).frame;
            await key(name).click({delay: 130});
            await waitForDevice(page, part, state => state.frame.some((byte, i) => byte !== previous[i]),
                `The OLED did not change after pressing ${name}.`);
            await delay(300);
        };
        for (const name of ['key7', 'keyAdd', 'key5', 'keyExe']) await press(name);
        const result = (await sample()).frame;
        await press('keyAC');
        assert.deepEqual((await sample()).frame, initial.frame, 'AC should restore the original zero display.');
        await press('key1');
        await press('key2');
        assert.deepEqual((await sample()).frame, result, '7 + 5 should display exactly the same frame as entering 12.');
        const ac = await key('keyAC').boundingBox();
        assert.ok(ac && Math.abs(ac.width - ac.height) < 1, 'The AC button should render round.');
        await page.getByTestId('bw-ctl-mode-edit').click();
        const toggle = page.getByTestId('bw-ctl-hide-bindings');
        const hidden = await toggle.getAttribute('aria-pressed');
        await toggle.click();
        assert.notEqual(await toggle.getAttribute('aria-pressed'), hidden);
        await toggle.click();
        assert.equal(await toggle.getAttribute('aria-pressed'), hidden);
    });

    await example('Sumo Ring opens alongside Code and starts from Code and Robots', async page => {
        await loadFromCode(page, {name: 'Sumo ring — colour-guided pushing'});
        const lab = page.getByTestId('bw-sim-lab').filter({visible: true});
        await lab.waitFor();
        await page.getByTestId('bw-code-editor').waitFor();
        const waitForRunning = () => lab.and(page.locator('[data-status="running"]')).waitFor();
        await runCode(page).click();
        await waitForRunning();
        await lab.getByTestId('bw-sim-lab-pause').click();
        await lab.getByTestId('bw-sim-lab-run').click();
        await waitForRunning();
    });
} finally {
    await browser.close();
}
