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

async function checkUnoEndpoint (page, degrees) {
    // Read the solver, label and rotation on the same animation frame. A
    // replay can hold 0° for only 200 ms, shorter than two driver round trips.
    await page.waitForFunction(target => {
        const runtime = window.__crispwrightStore?.getState().scratchGui.vm.runtime;
        const board = runtime?.bwCrispBasicSimulation?.board || runtime?.circuitBoard;
        const state = board?.getDeviceState?.('servo');
        if (state?.signal !== 'pulse' || !(Math.abs(state.actualAngle - target) < 1)) return false;
        return Array.from(document.querySelectorAll('[data-servo-mode="position"]')).some(element => {
            const box = element.getBoundingClientRect();
            if (!box.width || !box.height || getComputedStyle(element).visibility !== 'visible') return false;
            const label = element.querySelector('text')?.textContent;
            const rotation = element.querySelector('g[transform^="rotate"]')?.transform.baseVal.getItem(0).angle;
            return label === target + '°' && Math.abs(rotation - (target - 90)) < 1;
        });
    }, degrees, {timeout, polling: 'raf'});
}

async function checkServo (page, part, checkMotion) {
    const start = await waitForDevice(page, part, sample => sample.signal === 'pulse', 'The board did not drive a servo pulse.');
    if (checkMotion) {
        await waitForDevice(page, part, sample => Math.abs(sample.angle - start.angle) > 15,
            'The Pico servo did not sweep.');
    } else {
        // A stopped Uno retains its last position. Seeing 180° alone can
        // therefore pass even when the second Run did nothing.
        await checkUnoEndpoint(page, 0);
        await checkUnoEndpoint(page, 180);
    }
    assert.equal(await page.getByText(
        /Circuit power changed; BASIC stopped|Stop the circuit-CAD simulation before starting the debugger/
    ).count(), 0);
}

async function checkSumoMotion (page, lab, button) {
    await button.click();
    await lab.and(page.locator('[data-status="running"]')).waitFor();
    // Take the baseline after startup so loading or resetting the model cannot count as travel.
    const read = () => page.evaluate(() => {
        const pane = window.__bwSimLab._pane;
        const session = pane.session;
        const {bodyIds, bodies} = session.snapshot();
        const index = bodyIds.indexOf(session.bridge.hubBody);
        if (index < 0) throw new Error('Sumo Ring has no simulated hub body.');
        const [left, right] = pane.hub.data.motors;
        return {x: bodies[index * 7], z: bodies[index * 7 + 2], left: left.position, right: right.position,
            time: session.time, model: pane.state.shipped, mat: session.mat, message: pane.state.message};
    });
    const first = await read();
    assert.equal(first.model, 'sumo');
    assert.equal(first.mat, 'sumo');
    const deadline = Date.now() + timeout;
    let last = first;
    while (Date.now() < deadline) {
        await delay(120);
        last = await read();
        const travel = Math.hypot(last.x - first.x, last.z - first.z);
        if (travel > 0.02 && Math.abs(last.left - first.left) > 15 && Math.abs(last.right - first.right) > 15) return;
    }
    assert.fail('Sumo Ring failed to drive both wheels and travel 2 cm. ' + JSON.stringify({first, last}));
}

async function checkGalleryScroll (list, cards) {
    await cards.first().waitFor();
    const first = await cards.first().innerText();
    const count = await cards.count();
    await list.evaluate(area => { area.scrollTop = area.scrollHeight; });
    await cards.nth(count).waitFor();
    assert.equal(await cards.first().innerText(), first, 'Scrolling should retain the first example.');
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
            const attempts = servo.machine === 'arduino-uno' ? 2 : 1;
            for (let attempt = 0; attempt < attempts; attempt++) {
                await runCode(page).click();
                await checkServo(page, servo.part, servo.checkMotion);
                await page.getByTestId('bw-crispbasic-stop').waitFor({state: 'hidden'});
            }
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
        const buttons = page.locator('[data-testid^="bw-ctl-button-key"]');
        const faces = await buttons.evaluateAll(keys => keys.map(button => {
            const {left, top, right, bottom, width, height} = button.getBoundingClientRect();
            return {left, top, right, bottom, width, height, name: button.dataset.testid};
        }));
        assert.equal(faces.length, 17);
        for (const [index, face] of faces.entries()) {
            assert.ok(face.width > 0 && Math.abs(face.width - face.height) < 1, face.name + ' should render round.');
            for (const other of faces.slice(index + 1)) {
                assert.ok(face.right <= other.left || other.right <= face.left ||
                    face.bottom <= other.top || other.bottom <= face.top, face.name + ' overlaps ' + other.name);
            }
        }
        const target = page.getByTestId('bw-ctl-binding-keyAC');
        assert.equal(await target.count(), 0, 'Calculator should open with binding targets hidden.');
        await page.getByTestId('bw-ctl-mode-edit').click();
        const toggle = page.getByTestId('bw-ctl-hide-bindings');
        await toggle.click();
        await target.waitFor({state: 'visible'});
        assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
        await toggle.click();
        await target.waitFor({state: 'hidden'});
        assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    });

    await example('Sumo Ring drives from Code and resumes from Robots', async page => {
        await loadFromCode(page, {name: 'Sumo ring — colour-guided pushing'});
        const lab = page.locator('[data-bw-stage-dock=robots]').getByTestId('bw-sim-lab');
        await lab.waitFor();
        await page.getByTestId('bw-code-editor').waitFor();
        await page.locator('.cm-content').filter({hasText: 'wait until spike color C is black'}).waitFor();
        await checkSumoMotion(page, lab, runCode(page));
        await lab.getByTestId('bw-sim-lab-pause').click();
        await lab.and(page.locator('[data-status="paused"]')).waitFor();
        await checkSumoMotion(page, lab, lab.getByTestId('bw-sim-lab-run'));
    });

    await example('Alarm Sounder switches both breadboard layouts and renders the timer circuit', async page => {
        await page.goto(url, {waitUntil: 'domcontentloaded'});
        await page.getByRole('tab', {name: 'Circuit', exact: true}).click();
        const expand = page.getByRole('button', {name: 'Expand Examples', exact: true});
        const search = page.getByPlaceholder(/Search \d+ examples/).filter({visible: true});
        await expand.or(search).first().waitFor();
        if (await expand.isVisible()) await expand.click();
        await search.fill('Alarm Sounder');
        await page.getByRole('button', {name: 'Alarm Sounder: Button Activates Siren', exact: true}).click();
        await page.getByRole('dialog').getByRole('button', {name: 'OK', exact: true}).click();
        const timer = page.locator('[data-part-id="timer_555_3"]');
        await timer.waitFor();
        const menu = page.getByRole('button', {name: 'More circuit controls'});
        const board = page.locator('[data-breadboard]').first();
        await menu.click();
        await page.getByText('Seat on breadboards', {exact: true}).click();
        await board.waitFor();
        await timer.waitFor();
        await menu.click();
        await page.getByText('Lay out without breadboards', {exact: true}).click();
        await board.waitFor({state: 'detached'});
        await timer.waitFor();
        await page.getByLabel('Schematic view', {exact: true}).filter({visible: true}).first().click();
        const drawing = page.locator('[data-schematic]').filter({visible: true}).first();
        await drawing.waitFor();
        const labels = await drawing.locator('text').allTextContents();
        for (const label of ['555', '1kΩ', '10kΩ', '100nF', '10nF']) {
            assert.ok(labels.includes(label), 'Missing schematic label ' + label);
        }
        assert.ok(labels.some(label => /^(LS1|buzzer_8)$/.test(label)), 'Missing alarm buzzer');
    });

    await example('Robot Lab loads cover images and appends examples on scroll', async page => {
        await page.goto(url, {waitUntil: 'domcontentloaded'});
        await page.getByRole('tab', {name: 'Robots', exact: true}).click();
        await page.getByTestId('bw-sim-lab-examples').click();
        const list = page.getByTestId('bw-sim-example-scroll');
        await page.waitForFunction(() => Array.from(document.querySelectorAll('[data-testid="bw-sim-example-scroll"] img'))
            .some(img => img.complete && img.naturalWidth > 0));
        await checkGalleryScroll(list, list.locator('article'));
    });

    await example('CAD Model Library appends models on scroll', async page => {
        await page.addInitScript(() => localStorage.setItem('bw-cad-enabled', '1'));
        await page.goto(url, {waitUntil: 'domcontentloaded'});
        await page.getByRole('tab', {name: 'CAD', exact: true}).click();
        await page.getByRole('button', {name: 'Model library', exact: true}).click();
        const list = page.locator('.model-library-list');
        await checkGalleryScroll(list, list.locator('.model-library-card'));
    });
} finally {
    await browser.close();
}
