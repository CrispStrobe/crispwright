// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import test from 'node:test';

import {
    ESP32_BRIDGE_PRESETS,
    buildWebSerialFlashPlan,
    canDownloadRemoteBridgeFirmware,
    flashPlanOverWebSerial,
    getEsp32BridgePresetById,
    getRemoteBridgeFirmwareUrl,
    listLocalizedBridgePresets,
    parseBridgeFirmwareManifest
} from '../overlay/scratch-gui/src/lib/esp32-bridge-presets.js';
import {
    ESP_CMD,
    SLIP_END,
    espChecksum,
    slipDecode
} from '../overlay/scratch-gui/src/lib/webserial-flasher-protocols.js';

const ROOT = join(import.meta.dirname, '..');

const EXPECTED_TARGETS = [
    {
        id: 'esp32-ev3-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['ev3-bt', 'ble-gatt'],
        simCompatible: true
    },
    {
        id: 'esp32-nxt-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['nxt-bt', 'ble-gatt'],
        simCompatible: true
    },
    {
        id: 'esp32-rcx-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['rcx-ir', 'pf-ir', 'ble-gatt'],
        simCompatible: true
    },
    {
        id: 'esp32c3-rcx-bridge',
        chip: 'esp32c3',
        board: 'esp32-c3-devkitm-1',
        protocols: ['rcx-ir', 'pf-ir', 'ble-gatt'],
        simCompatible: false
    },
    {
        id: 'esp32s3-rcx-bridge',
        chip: 'esp32s3',
        board: 'esp32-s3-devkitc-1',
        protocols: ['rcx-ir', 'pf-ir', 'ble-gatt'],
        simCompatible: true
    },
    {
        id: 'esp32-mk-adv-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['mk-ble-adv', 'ble-gatt'],
        simCompatible: true
    },
    {
        id: 'esp32c3-mk-adv-bridge',
        chip: 'esp32c3',
        board: 'esp32-c3-devkitm-1',
        protocols: ['mk-ble-adv', 'ble-gatt'],
        simCompatible: false
    },
    {
        id: 'esp32-nrf24-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['nrf24', 'xn297', 'ble-gatt'],
        simCompatible: true
    }
];

function withEnv (vars, fn) {
    const previous = {};
    for (const key of Object.keys(vars)) {
        previous[key] = process.env[key];
        if (vars[key] === undefined) delete process.env[key];
        else process.env[key] = vars[key];
    }
    try {
        return fn();
    } finally {
        for (const key of Object.keys(vars)) {
            if (previous[key] === undefined) delete process.env[key];
            else process.env[key] = previous[key];
        }
    }
}

test('ESP32_BRIDGE_PRESETS exposes all 8 crispwright-bridges targets with valid chips, protocols, EN/DE labels, and flash offsets', () => {
    assert.equal(ESP32_BRIDGE_PRESETS.length, 8);
    assert.deepEqual(
        ESP32_BRIDGE_PRESETS.map(p => p.id),
        EXPECTED_TARGETS.map(t => t.id)
    );

    for (const expected of EXPECTED_TARGETS) {
        const preset = getEsp32BridgePresetById(expected.id);
        assert.ok(preset, `preset ${expected.id} must exist`);
        assert.equal(preset.chip, expected.chip);
        assert.equal(preset.board, expected.board);
        assert.deepEqual([...preset.protocols], expected.protocols);
        assert.equal(preset.mergedFlashOffset, 0x0);
        assert.equal(preset.appFlashOffset, 0x10000);
        assert.equal(preset.defaultBaud, 460800);
        assert.equal(preset.simCompatible, expected.simCompatible);

        assert.equal(typeof preset.title.en, 'string');
        assert.equal(typeof preset.title.de, 'string');
        assert.ok(preset.title.en.length > 0);
        assert.ok(preset.title.de.length > 0);
        assert.notEqual(preset.title.en, preset.title.de, `${preset.id} title must have distinct EN/DE text`);

        assert.equal(typeof preset.summary.en, 'string');
        assert.equal(typeof preset.summary.de, 'string');
        assert.ok(preset.summary.en.length > 0);
        assert.ok(preset.summary.de.length > 0);
        assert.notEqual(preset.summary.en, preset.summary.de, `${preset.id} summary must have distinct EN/DE text`);
    }

    const enList = listLocalizedBridgePresets('en-US');
    const deList = listLocalizedBridgePresets('de-DE');
    assert.equal(enList.length, 8);
    assert.equal(deList.length, 8);
    assert.notEqual(enList[0].localizedTitle, deList[0].localizedTitle);
    assert.equal(enList[0].mergedFlashOffsetHex, '0x0');
    assert.equal(enList[0].appFlashOffsetHex, '0x10000');
});

test('parseBridgeFirmwareManifest validates schema v1 manifests and rejects invalid inputs', () => {
    const validManifest = {
        schemaVersion: 1,
        generator: 'esp32-bridges/scripts/generate_firmware_manifest.py',
        generatedAt: '2026-12-21T00:00:00Z',
        version: 'v1.2.3',
        targets: EXPECTED_TARGETS.map(t => ({
            id: t.id,
            name: `${t.chip.toUpperCase()} Bridge`,
            chip: t.chip,
            board: t.board,
            protocols: t.protocols,
            defaultFlashOffset: '0x10000',
            mergedFlashOffset: '0x0',
            bootloaderFlashOffset: t.chip === 'esp32' ? '0x1000' : '0x0',
            partitionsFlashOffset: '0x8000',
            files: [
                {
                    role: 'merged',
                    path: `${t.id}-merged.bin`,
                    sha256: 'a'.repeat(64),
                    sizeBytes: 65536,
                    flashOffset: '0x0'
                },
                {
                    role: 'elf',
                    path: `${t.id}.elf`,
                    sha256: 'b'.repeat(64),
                    sizeBytes: 131072,
                    flashOffset: null
                }
            ]
        }))
    };

    const parsedObj = parseBridgeFirmwareManifest(validManifest);
    assert.equal(parsedObj.ok, true, parsedObj.errors.join('; '));
    assert.equal(parsedObj.version, 'v1.2.3');
    assert.equal(parsedObj.targets.length, 8);
    assert.deepEqual(parsedObj.errors, []);
    assert.equal(parsedObj.targets[0].mergedFlashOffset, 0x0);
    assert.equal(parsedObj.targets[0].appFlashOffset, 0x10000);
    assert.equal(parsedObj.targets[0].simCompatible, true);
    assert.equal(parsedObj.targets[3].simCompatible, false); // esp32c3-rcx-bridge
    assert.equal(parsedObj.targets[0].files[0].flashOffset, 0x0);
    assert.equal(parsedObj.targets[0].files[1].flashOffset, null);

    // JSON string input works identically
    const parsedStr = parseBridgeFirmwareManifest(JSON.stringify(validManifest));
    assert.equal(parsedStr.ok, true);
    assert.equal(parsedStr.targets.length, 8);

    // Invalid JSON string
    const badJson = parseBridgeFirmwareManifest('{not valid json');
    assert.equal(badJson.ok, false);
    assert.ok(badJson.errors.length > 0);
    assert.deepEqual(badJson.targets, []);

    // Wrong schemaVersion & missing version
    const badSchema = parseBridgeFirmwareManifest({
        schemaVersion: 2,
        version: '',
        targets: []
    });
    assert.equal(badSchema.ok, false);
    assert.ok(badSchema.errors.some(e => /schemaVersion/.test(e)));
    assert.ok(badSchema.errors.some(e => /version/.test(e)));
    assert.ok(badSchema.errors.some(e => /targets/.test(e)));

    // Duplicate IDs, invalid chip, invalid offset, bad sha256
    const badTargets = parseBridgeFirmwareManifest({
        schemaVersion: 1,
        version: 'v0.1.0',
        targets: [
            {
                id: 'esp32-ev3-bridge',
                chip: 'avr',
                board: 'esp32dev',
                protocols: ['ev3-bt'],
                mergedFlashOffset: 'not-hex',
                files: [{role: 'merged', path: 'x.bin', sha256: 'short'}]
            },
            {
                id: 'esp32-ev3-bridge',
                chip: 'esp32',
                board: '',
                protocols: []
            }
        ]
    });
    assert.equal(badTargets.ok, false);
    assert.ok(badTargets.errors.some(e => /chip/.test(e)));
    assert.ok(badTargets.errors.some(e => /mergedFlashOffset/.test(e)));
    assert.ok(badTargets.errors.some(e => /sha256/.test(e)));
    assert.ok(badTargets.errors.some(e => /Duplicate target id/.test(e)));
});

test('buildWebSerialFlashPlan verifies exact SLIP framing, offsets (0x0 & 0x10000), block checksums, and Web Serial streaming', async () => {
    const firmware = new Uint8Array(2500);
    for (let i = 0; i < firmware.length; i++) {
        firmware[i] = (i * 37 + 13) & 0xff;
    }

    const mergedPlan = buildWebSerialFlashPlan('esp32-ev3-bridge', firmware, {imageType: 'merged'});
    assert.equal(mergedPlan.flashOffset, 0x0);
    assert.equal(mergedPlan.numBlocks, 3);
    assert.equal(mergedPlan.frames.length, 6); // SYNC + FLASH_BEGIN + 3 FLASH_DATA + FLASH_END

    // Every frame must be SLIP-delimited
    for (const frame of mergedPlan.frames) {
        assert.equal(frame[0], SLIP_END);
        assert.equal(frame[frame.length - 1], SLIP_END);
    }

    // Decode SYNC
    const syncRaw = slipDecode(mergedPlan.syncFrame);
    assert.equal(syncRaw[0], 0x00);
    assert.equal(syncRaw[1], ESP_CMD.SYNC);
    assert.equal(syncRaw.length, 44);

    // Decode FLASH_BEGIN (merged 0x0)
    const beginMergedRaw = slipDecode(mergedPlan.beginFrame);
    const beginMergedView = new DataView(beginMergedRaw.buffer, beginMergedRaw.byteOffset, beginMergedRaw.byteLength);
    assert.equal(beginMergedRaw[1], ESP_CMD.FLASH_BEGIN);
    assert.equal(beginMergedView.getUint32(8, true), 2500); // eraseSize
    assert.equal(beginMergedView.getUint32(12, true), 3); // numBlocks
    assert.equal(beginMergedView.getUint32(16, true), 1024); // blockSize
    assert.equal(beginMergedView.getUint32(20, true), 0x0); // offset

    // Decode each FLASH_DATA block and verify sequence number, padded payload, and XOR checksum
    for (let seq = 0; seq < 3; seq++) {
        const dataRaw = slipDecode(mergedPlan.dataFrames[seq]);
        const dv = new DataView(dataRaw.buffer, dataRaw.byteOffset, dataRaw.byteLength);
        assert.equal(dataRaw[1], ESP_CMD.FLASH_DATA);
        assert.equal(dv.getUint32(8, true), 1024); // payload data size
        assert.equal(dv.getUint32(12, true), seq); // sequence number
        const blockPayload = dataRaw.slice(24);
        assert.equal(blockPayload.length, 1024);
        assert.equal(dv.getUint32(4, true), espChecksum(blockPayload));
        assert.equal(mergedPlan.checksums[seq], espChecksum(blockPayload));
        if (seq === 2) {
            // Tail beyond 2500 - 2048 = 452 bytes must be padded with 0xFF
            for (let j = 452; j < 1024; j++) {
                assert.equal(blockPayload[j], 0xff);
            }
        }
    }

    // Decode FLASH_END
    const endRaw = slipDecode(mergedPlan.endFrame);
    const endView = new DataView(endRaw.buffer, endRaw.byteOffset, endRaw.byteLength);
    assert.equal(endRaw[1], ESP_CMD.FLASH_END);
    assert.equal(endView.getUint32(8, true), 0); // reboot = true -> 0

    // 2. App image at 0x10000
    const appPreset = getEsp32BridgePresetById('esp32c3-rcx-bridge');
    const appPlan = buildWebSerialFlashPlan(appPreset, firmware.slice(0, 1024), {
        imageType: 'app',
        reboot: false
    });
    assert.equal(appPlan.flashOffset, 0x10000);
    assert.equal(appPlan.flashOffsetHex, '0x10000');
    assert.equal(appPlan.numBlocks, 1);
    assert.equal(appPlan.frames.length, 4);

    const beginAppRaw = slipDecode(appPlan.beginFrame);
    const beginAppView = new DataView(beginAppRaw.buffer, beginAppRaw.byteOffset, beginAppRaw.byteLength);
    assert.equal(beginAppView.getUint32(20, true), 0x10000);

    const endNoRebootRaw = slipDecode(appPlan.endFrame);
    assert.equal(new DataView(endNoRebootRaw.buffer, endNoRebootRaw.byteOffset, endNoRebootRaw.byteLength).getUint32(8, true), 1);

    // 3. Stream over mock Web Serial port
    const written = [];
    let openedBaud = null;
    let closed = false;
    let released = false;
    const mockPort = {
        writable: null,
        async open ({baudRate}) {
            openedBaud = baudRate;
            this.writable = {
                getWriter: () => ({
                    write: async chunk => { written.push(chunk); },
                    releaseLock: () => { released = true; }
                })
            };
        },
        async close () {
            closed = true;
        }
    };
    const progress = [];
    const flashRes = await flashPlanOverWebSerial(mockPort, appPlan, {
        onProgress: evt => progress.push(evt)
    });
    assert.equal(flashRes.ok, true);
    assert.equal(flashRes.framesWritten, 4);
    assert.equal(openedBaud, 460800);
    assert.equal(written.length, 4);
    assert.deepEqual(progress.map(p => p.stage), ['sync', 'flash-begin', 'flash-data', 'flash-end']);
    assert.equal(released, true);
    assert.equal(closed, true);

    // Error handling
    assert.throws(() => buildWebSerialFlashPlan('unknown-target', firmware), /Unknown ESP32 bridge preset/);
    assert.throws(() => buildWebSerialFlashPlan('esp32-ev3-bridge', new Uint8Array(0)), /cannot be empty/);
});

test('canDownloadRemoteBridgeFirmware enforces App Store / block vs direct / allow policy', () => {
    // Blocked / App Store policies
    assert.equal(canDownloadRemoteBridgeFirmware('apple-app-store'), false);
    assert.equal(canDownloadRemoteBridgeFirmware('google-play'), false);
    assert.equal(canDownloadRemoteBridgeFirmware('block'), false);
    assert.equal(canDownloadRemoteBridgeFirmware('deny'), false);
    assert.equal(canDownloadRemoteBridgeFirmware({channel: 'apple-app-store'}), false);
    assert.equal(canDownloadRemoteBridgeFirmware({channel: 'apple-app-store', executableToolchains: 'allow'}), false);
    assert.equal(canDownloadRemoteBridgeFirmware({channel: 'direct', executableToolchains: 'deny'}), false);
    assert.equal(canDownloadRemoteBridgeFirmware({executableToolchains: 'block'}), false);
    assert.equal(canDownloadRemoteBridgeFirmware({remoteCodePolicy: 'deny'}), false);
    assert.equal(canDownloadRemoteBridgeFirmware({remoteCodePolicy: 'block'}), false);

    // Direct / allow policies
    assert.equal(canDownloadRemoteBridgeFirmware('direct'), true);
    assert.equal(canDownloadRemoteBridgeFirmware('allow'), true);
    assert.equal(canDownloadRemoteBridgeFirmware({channel: 'direct'}), true);
    assert.equal(canDownloadRemoteBridgeFirmware({channel: 'direct', executableToolchains: 'allow'}), true);
    assert.equal(canDownloadRemoteBridgeFirmware({executableToolchains: 'allow'}), true);
    assert.equal(canDownloadRemoteBridgeFirmware({remoteCodePolicy: 'allow'}), true);

    // Remote release URL helper enforces policy
    assert.equal(
        getRemoteBridgeFirmwareUrl('esp32-ev3-bridge', {buildPolicy: {channel: 'apple-app-store'}}),
        null
    );
    assert.equal(
        getRemoteBridgeFirmwareUrl('esp32-ev3-bridge', {buildPolicy: {channel: 'direct', executableToolchains: 'allow'}}),
        'https://github.com/CrispStrobe/crispwright-bridges/releases/latest/download/esp32-ev3-bridge-merged.bin'
    );
    assert.equal(
        getRemoteBridgeFirmwareUrl('esp32-ev3-bridge', {role: 'app', buildPolicy: 'direct'}),
        'https://github.com/CrispStrobe/crispwright-bridges/releases/latest/download/esp32-ev3-bridge.bin'
    );

    // Default (omitted buildPolicy) respects BW_DISTRIBUTION_CHANNEL and BW_REMOTE_CODE_POLICY env vars
    withEnv({
        BW_DISTRIBUTION_CHANNEL: 'apple-app-store',
        BW_REMOTE_CODE_POLICY: undefined,
        BW_REMOTE_TOOLCHAINS_POLICY: undefined
    }, () => {
        assert.equal(canDownloadRemoteBridgeFirmware(), false);
    });
    withEnv({
        BW_DISTRIBUTION_CHANNEL: 'direct',
        BW_REMOTE_CODE_POLICY: 'deny',
        BW_REMOTE_TOOLCHAINS_POLICY: undefined
    }, () => {
        assert.equal(canDownloadRemoteBridgeFirmware(), false);
    });
    withEnv({
        BW_DISTRIBUTION_CHANNEL: 'direct',
        BW_REMOTE_CODE_POLICY: 'allow',
        BW_REMOTE_TOOLCHAINS_POLICY: undefined
    }, () => {
        assert.equal(canDownloadRemoteBridgeFirmware(), true);
    });
});

test('GUI wiring: controller imports esp32-bridge-presets and drawer renders bridge preset selector and policy-aware flash/sim controls', () => {
    const controllerSrc = readFileSync(
        join(ROOT, 'overlay/scratch-gui/src/lib/circuit-next-wave-controller.js'),
        'utf8'
    );
    assert.match(
        controllerSrc,
        /from ['"]\.\/esp32-bridge-presets\.js['"]/,
        'circuit-next-wave-controller.js must import esp32-bridge-presets.js'
    );

    const drawerSrc = readFileSync(
        join(ROOT, 'overlay/scratch-gui/src/components/tw-pseudocode/circuit-next-wave-drawer.jsx'),
        'utf8'
    );
    assert.ok(!drawerSrc.includes('dangerouslySetInnerHTML'), 'drawer must never use dangerouslySetInnerHTML');
    assert.match(drawerSrc, /data-testid="bw-esp32-bridge-preset"/, 'drawer must render the bridge preset dropdown');
    assert.match(drawerSrc, /data-testid="bw-esp32-bridge-offset"/, 'drawer must render the SLIP flash offset selector');
    assert.match(drawerSrc, /data-testid="bw-esp32-bridge-file"/, 'drawer must allow selecting local .bin/.elf files');
    assert.match(drawerSrc, /data-testid="bw-esp32-bridge-flash"/, 'drawer must render the Web Serial SLIP flash button');
    assert.match(drawerSrc, /data-testid="bw-esp32-bridge-load-sim"/, 'drawer must render the esp32sim.wasm quick-load button');
    assert.match(drawerSrc, /data-testid="bw-esp32-bridge-policy-notice"/, 'drawer must render the distribution-policy notice');
    assert.match(drawerSrc, /buildWebSerialFlashPlan\(/, 'drawer must invoke buildWebSerialFlashPlan');
    assert.match(drawerSrc, /canDownloadRemoteBridgeFirmware\(/, 'drawer must check canDownloadRemoteBridgeFirmware');
    assert.match(drawerSrc, /navigator\.serial/, 'drawer must integrate with navigator.serial');
});
