import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

import {
    DEFAULT_ESP32SIM_WASM_URL,
    EDU_TRAINER_BOARD_PRESET,
    NEXT_WAVE_TABS,
    PRESET_CUSTOM_PART_TEMPLATES,
    buildEnclosurePreview,
    createCustomPartDraftFromTemplate,
    createEsp32SimSession,
    evaluateCustomPartDraft,
    executeEduTrainerLabCheck,
    getEduTrainerState,
    listCustomPartTemplates,
    svgToSafeDataUri
} from '../overlay/scratch-gui/src/lib/circuit-next-wave-controller.js';
import {BT_TX_TAG, encodeMouldKingAdv} from '../overlay/scratch-gui/src/lib/esp32sim-bridge.js';

const ROOT = join(import.meta.dirname, '..');

test('Tab 1: buildEnclosurePreview exports watertight tray and case STL with metrics', () => {
    const sampleCircuit = {
        board: 'esp32',
        parts: [
            {id: 'mcu1', kind: 'esp32', x: 0, y: 0},
            {id: 'oled1', kind: 'oled', x: 25, y: 12},
            {id: 'btn1', kind: 'button', x: 40, y: 20}
        ]
    };

    const tray = buildEnclosurePreview(sampleCircuit, {style: 'tray', wallMm: 2.4, floorMm: 2.0});
    assert.equal(tray.ok, true, tray.error || 'tray export should succeed');
    assert.equal(tray.summary.style, 'tray');
    assert.equal(tray.summary.valid, true);
    assert.equal(tray.summary.watertight, true);
    assert.equal(tray.summary.manifold, true);
    assert.ok(tray.summary.triangleCount > 0);
    assert.ok(tray.summary.signedVolumeMm3 > 0);
    assert.ok(tray.summary.cutoutCount >= 2);
    assert.equal(tray.summary.boardDimensionsMm.widthMm, 55);
    assert.equal(tray.summary.boardDimensionsMm.depthMm, 28);
    assert.ok(tray.binary instanceof Uint8Array);
    assert.equal(tray.binary.byteLength, 84 + 50 * tray.summary.triangleCount);
    assert.match(tray.filename, /\.stl$/);

    const closedCase = buildEnclosurePreview(sampleCircuit, {style: 'case', wallMm: 2.6, floorMm: 2.2});
    assert.equal(closedCase.ok, true);
    assert.equal(closedCase.summary.style, 'case');
    assert.equal(closedCase.summary.valid, true);
    assert.equal(closedCase.summary.watertight, true);
    assert.ok(closedCase.summary.appliedCutoutCount >= 2);
});

test('Tab 2: Custom Part Wizard templates, validation, safe SVG data URI, SPICE and .sb3 export', () => {
    const templatesDe = listCustomPartTemplates('de-DE');
    assert.equal(templatesDe.length, PRESET_CUSTOM_PART_TEMPLATES.length);
    assert.ok(templatesDe.every(t => t.id && t.name && t.description));

    // Valid template evaluation
    const draft = createCustomPartDraftFromTemplate('voltage-divider-sensor');
    draft.name = 'Lab Divider <Test>';
    const okResult = evaluateCustomPartDraft(draft);
    assert.equal(okResult.valid, true);
    assert.equal(okResult.errors.length, 0);
    assert.ok(okResult.svg && okResult.svg.startsWith('<svg '));
    assert.ok(okResult.svgDataUri.startsWith('data:image/svg+xml;charset=utf-8,'));
    assert.ok(!okResult.svg.includes('<Test>'), 'XML entities must be escaped');
    assert.match(okResult.spiceSubckt, /^\.subckt\s+/m);
    assert.equal(okResult.sb3Json.crispwrightCustomParts.schemaVersion, 1);
    assert.equal(okResult.sb3Json.crispwrightCustomParts.parts.length, 1);

    // Off-grid pin warning while still valid
    draft.pins[0].x = 5;
    const warnResult = evaluateCustomPartDraft(draft);
    assert.equal(warnResult.valid, true);
    assert.ok(warnResult.warnings.some(w => w.code === 'PIN_OFF_GRID'));

    // Invalid slug produces errors and no SVG data URI
    draft.id = 'INVALID SLUG!';
    const badResult = evaluateCustomPartDraft(draft);
    assert.equal(badResult.valid, false);
    assert.ok(badResult.errors.some(e => e.code === 'INVALID_PART_ID'));
    assert.equal(badResult.svgDataUri, '');
    assert.equal(svgToSafeDataUri(''), '');
});

test('Tab 3: University Trainer provides EN/DE localization and 5 passing deterministic lab checks', () => {
    const enState = getEduTrainerState('en-US');
    const deState = getEduTrainerState('de-DE');

    assert.equal(enState.locale, 'en');
    assert.equal(deState.locale, 'de');
    assert.equal(enState.boardPreset, EDU_TRAINER_BOARD_PRESET);
    assert.equal(enState.boardSummary.locked, true);
    assert.equal(enState.labs.length, 5);
    assert.equal(deState.labs.length, 5);
    assert.notEqual(enState.boardSummary.name, deState.boardSummary.name);
    assert.notEqual(enState.labs[0].title, deState.labs[0].title);

    for (const lab of enState.labs) {
        const resEn = executeEduTrainerLabCheck(lab.id, 'en');
        const resDe = executeEduTrainerLabCheck(lab.id, 'de');
        assert.equal(resEn.passed, true, `EN lab ${lab.id} should pass`);
        assert.equal(resDe.passed, true, `DE lab ${lab.id} should pass`);
        assert.ok(resEn.checks.length >= 4);
    }
});

test('Tab 4: ESP32 simulator session loads bundled zero-JIT Wasm and tracks firmware, UART, and BT logs', async () => {
    // 1. Verify bundled zero-JIT esp32sim.wasm loads cleanly through the session controller
    const wasmPath = join(ROOT, 'overlay/scratch-gui', DEFAULT_ESP32SIM_WASM_URL);
    const bundledSession = createEsp32SimSession({
        loadBytes: () => readFileSync(wasmPath)
    });
    const loadedState = await bundledSession.loadWasm();
    assert.equal(loadedState.wasmLoaded, true);
    assert.equal(loadedState.wasmUrl, DEFAULT_ESP32SIM_WASM_URL);
    assert.equal(loadedState.error, null);
    bundledSession.dispose();

    // 2. Verify firmware load, step, UART console capture, BLE packet log, and reset with deterministic mock exports
    const mem = new WebAssembly.Memory({initial: 2});
    const memBytes = new Uint8Array(mem.buffer);
    const view = new DataView(mem.buffer);
    let allocCursor = 1024;

    // Prepare 1 UART TX record ('O', 'K', '\n') at offset 4096 (3 * 16 = 48 bytes)
    const uartOff = 4096;
    const uartChars = [0x4f, 0x4b, 0x0a]; // "OK\n"
    for (let i = 0; i < uartChars.length; i++) {
        const base = uartOff + i * 16;
        view.setUint32(base, i + 1, true);
        view.setUint32(base + 4, 0, true);
        view.setUint32(base + 8, 115200, true);
        memBytes[base + 12] = 0; // UART0
        memBytes[base + 13] = uartChars[i];
    }

    // Prepare 1 BLE ADV frame (Mould King 4.0) at offset 8192
    const advPayload = encodeMouldKingAdv({version: '4.0', channels: {A: 0.5, B: 0, C: 0, D: 0}});
    const btFrame = new Uint8Array(3 + advPayload.length);
    btFrame[0] = BT_TX_TAG.BLE_ADV;
    btFrame[1] = advPayload.length;
    btFrame.set(advPayload, 2);
    btFrame[2 + advPayload.length] = 0; // scanResponse len
    const btOff = 8192;
    memBytes.set(btFrame, btOff);

    let stepCalls = 0;
    const mockExports = {
        memory: mem,
        esp32sim_alloc: len => {
            const p = allocCursor;
            allocCursor += len;
            return p;
        },
        esp32sim_free: () => {},
        esp32sim_new: () => 1,
        esp32sim_delete: () => {},
        esp32sim_bw_board_enable: () => 0,
        esp32sim_load: () => 0,
        esp32sim_ble_virtual: () => 0,
        esp32sim_bt_bridge_enable: () => 0,
        esp32sim_boot: () => 0,
        esp32sim_run: () => { stepCalls += 1; },
        esp32sim_bw_uart_tx_take: () => (stepCalls === 1 ? uartChars.length * 16 : 0),
        esp32sim_bw_uart_tx_ptr: () => uartOff,
        esp32sim_bt_take: () => (stepCalls === 1 ? 1 : 0),
        esp32sim_bt_ptr: () => btOff,
        esp32sim_bt_len: () => btFrame.length
    };

    const airPackets = [];
    const mockAirBus = {
        joinAir: (space, member) => ({space, member}),
        leaveAir: () => {},
        airSend: (member, pkt) => airPackets.push({space: member.space, pkt})
    };

    const session = createEsp32SimSession({airBus: mockAirBus});
    await session.loadWasm(mockExports);
    const elfBytes = new Uint8Array([0x7f, 0x45, 0x4c, 0x46, 0x01, 0x01, 0x01, 0x00]);
    const fwState = session.loadFirmware(elfBytes, 'demo.elf');
    assert.equal(fwState.firmwareLoaded, true);
    assert.equal(fwState.firmwareKind, 'elf');
    assert.equal(fwState.booted, true);
    assert.equal(fwState.btBridgeEnabled, true);

    const {state: afterStep} = session.step(240000);
    assert.equal(afterStep.totalCycles, 240000);
    assert.equal(afterStep.uartLog, 'OK\n');
    assert.equal(afterStep.btPackets.length, 1);
    assert.equal(afterStep.btPackets[0].kind, 'ble-adv');
    assert.match(afterStep.btPackets[0].summary, /Mould King 4\.0/);
    assert.equal(airPackets.length, 1);
    assert.equal(airPackets[0].space, 'ble:adv');

    const afterReset = await session.reset();
    assert.equal(afterReset.totalCycles, 0);
    assert.equal(afterReset.uartLog, '');
    assert.equal(afterReset.btPackets.length, 0);
    assert.equal(afterReset.firmwareLoaded, true);
    session.dispose();
});

test('GUI wiring: drawer uses safe <img> SVG preview (no dangerouslySetInnerHTML) and circuit-tab mounts Lab Tools lazily', () => {
    assert.deepEqual(NEXT_WAVE_TABS, ['enclosure', 'custom-part', 'edu-trainer', 'esp32sim']);

    const drawerSrc = readFileSync(
        join(ROOT, 'overlay/scratch-gui/src/components/tw-pseudocode/circuit-next-wave-drawer.jsx'),
        'utf8'
    );
    assert.ok(!drawerSrc.includes('dangerouslySetInnerHTML'), 'drawer must never use dangerouslySetInnerHTML');
    assert.match(drawerSrc, /<img[\s\S]*src=\{evaluated\.svgDataUri\}/, 'SVG preview must render via safe <img src=...>');
    assert.match(drawerSrc, /new Blob\(\[preview\.binary\],\s*\{type:\s*'model\/stl'\}\)/, 'Tab 1 must trigger binary STL Blob download');
    assert.match(drawerSrc, /onLoadCircuitPreset\?\.\(EDU_TRAINER_BOARD_PRESET\)/, 'Tab 3 must invoke onLoadCircuitPreset');
    assert.match(drawerSrc, /DEFAULT_ESP32SIM_WASM_URL/, 'Tab 4 must reference DEFAULT_ESP32SIM_WASM_URL');

    const tabSrc = readFileSync(
        join(ROOT, 'overlay/scratch-gui/src/components/tw-pseudocode/circuit-tab.jsx'),
        'utf8'
    );
    assert.match(tabSrc, /const CircuitNextWaveDrawer = React\.lazy\(/, 'drawer must be lazy-loaded to protect boot payload');
    assert.match(tabSrc, /data-testid="bw-circuit-lab-tools"/, 'circuit-tab must mount the Lab Tools button');
    assert.match(tabSrc, /<CircuitNextWaveDrawer[\s\S]*onLoadCircuitPreset=\{this\.handleLoadCircuitPreset\}/, 'circuit-tab must wire onLoadCircuitPreset');
});
