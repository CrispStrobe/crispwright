// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 CrispWright contributors
/**
 * Pure, DOM-free controller powering the Circuit Lab "Lab Tools" drawer
 * (`circuit-next-wave-drawer.jsx`) across four workflows:
 *
 *  1. 3D Enclosure (.stl) generation & manifold verification (`cad-enclosure-stl.js`)
 *  2. Custom Part Wizard validation, SVG data-URI preview, SPICE `.subckt`, and `.sb3` export (`custom-part-wizard.js`)
 *  3. University Trainer bilingual EN/DE board preset & 5 guided lab checks (`edu-trainer-labs.js`)
 *  4. Bundled zero-JIT ESP32 simulator (`esp32sim-bridge.js` + `static/esp32sim/esp32sim.wasm`)
 *     & 8 official ESP32 bridge firmware presets + Web Serial SLIP flash planner (`esp32-bridge-presets.js`)
 */

import {exportCircuitEnclosureStl} from './cad-enclosure-stl.js';
import {
    PRESET_CUSTOM_PART_TEMPLATES,
    VALID_PACKAGE_TYPES,
    VALID_PIN_ROLES,
    buildSpiceSubcktFromPart,
    generatePartFootprintSvg,
    serializeCustomPartsForSb3,
    validateCustomPartDef
} from './custom-part-wizard.js';
import {
    EDU_TRAINER_BOARD_PRESET,
    listLocalizedEduTrainerLabs,
    normalizeEduTrainerLocale,
    runEduTrainerLabCheck
} from './edu-trainer-labs.js';
import {
    DEFAULT_ESP32SIM_WASM_URL,
    Esp32SimBridge,
    loadDefaultEsp32SimWasm
} from './esp32sim-bridge.js';
import {
    BRIDGE_RELEASES_BASE_URL,
    DEFAULT_BRIDGE_MANIFEST_URL,
    ESP32_BRIDGE_PRESETS,
    buildWebSerialFlashPlan,
    canDownloadRemoteBridgeFirmware,
    flashPlanOverWebSerial,
    getEsp32BridgePresetById,
    getRemoteBridgeFirmwareUrl,
    listLocalizedBridgePresets,
    parseBridgeFirmwareManifest
} from './esp32-bridge-presets.js';

export const NEXT_WAVE_TABS = Object.freeze([
    'enclosure',
    'custom-part',
    'edu-trainer',
    'esp32sim'
]);

export const DEFAULT_ENCLOSURE_OPTIONS = Object.freeze({
    style: 'tray',
    wallMm: 2.4,
    floorMm: 2.0
});

export {
    BRIDGE_RELEASES_BASE_URL,
    DEFAULT_BRIDGE_MANIFEST_URL,
    DEFAULT_ESP32SIM_WASM_URL,
    EDU_TRAINER_BOARD_PRESET,
    ESP32_BRIDGE_PRESETS,
    PRESET_CUSTOM_PART_TEMPLATES,
    VALID_PACKAGE_TYPES,
    VALID_PIN_ROLES,
    buildWebSerialFlashPlan,
    canDownloadRemoteBridgeFirmware,
    flashPlanOverWebSerial,
    getEsp32BridgePresetById,
    getRemoteBridgeFirmwareUrl,
    listLocalizedBridgePresets,
    parseBridgeFirmwareManifest
};

/**
 * Normalize a UI locale tag to `'de'` or `'en'`.
 */
export function normalizeNextWaveLocale (locale = 'en') {
    return normalizeEduTrainerLocale(locale);
}

// ---------------------------------------------------------------------------
// Tab 1 — 3D Enclosure (.stl)
// ---------------------------------------------------------------------------

/**
 * Generate a 3D-printable enclosure STL preview and binary payload from the
 * active Circuit JSON and parametric wall/floor/style options.
 *
 * @param {object} circuitJson Active circuit JSON snapshot.
 * @param {object} [options] Parametric enclosure options.
 * @param {'tray'|'case'} [options.style='tray'] Enclosure style.
 * @param {number} [options.wallMm=2.4] Wall thickness in mm.
 * @param {number} [options.floorMm=2.0] Floor thickness in mm.
 */
export function buildEnclosurePreview (circuitJson = {}, options = {}) {
    const style = options.style === 'case' ? 'case' : 'tray';
    const rawWall = Number(options.wallMm);
    const rawFloor = Number(options.floorMm);
    const wallMm = Number.isFinite(rawWall) && rawWall > 0 ? rawWall : DEFAULT_ENCLOSURE_OPTIONS.wallMm;
    const floorMm = Number.isFinite(rawFloor) && rawFloor > 0 ? rawFloor : DEFAULT_ENCLOSURE_OPTIONS.floorMm;

    try {
        const result = exportCircuitEnclosureStl(circuitJson || {}, {
            style,
            wallMm,
            floorMm
        });
        const presetSlug = String(result.footprint?.preset || 'board').replace(/[^a-z0-9_-]+/gi, '_');
        return {
            ok: true,
            options: {style, wallMm, floorMm},
            filename: `crispwright-${presetSlug}-${style}.stl`,
            summary: result.summary,
            validation: result.validation,
            footprint: result.footprint,
            binary: result.binary,
            ascii: result.ascii,
            error: null
        };
    } catch (err) {
        return {
            ok: false,
            options: {style, wallMm, floorMm},
            filename: `crispwright-enclosure-${style}.stl`,
            summary: null,
            validation: null,
            footprint: null,
            binary: null,
            ascii: null,
            error: err instanceof Error ? err.message : String(err)
        };
    }
}

// ---------------------------------------------------------------------------
// Tab 2 — Custom Part Wizard
// ---------------------------------------------------------------------------

function clonePlain (value) {
    return JSON.parse(JSON.stringify(value));
}

/**
 * Return the preset custom-part templates with localized descriptions.
 */
export function listCustomPartTemplates (locale = 'en') {
    const loc = normalizeNextWaveLocale(locale);
    return PRESET_CUSTOM_PART_TEMPLATES.map(tpl => ({
        id: tpl.id,
        name: tpl.name,
        category: tpl.category,
        packageType: tpl.packageType,
        description: (tpl.description && (tpl.description[loc] || tpl.description.en)) || '',
        pinCount: Array.isArray(tpl.pins) ? tpl.pins.length : 0,
        modelKind: tpl.model?.kind || 'behavioral'
    }));
}

/**
 * Clone a preset custom-part template into a mutable draft definition.
 */
export function createCustomPartDraftFromTemplate (templateId) {
    const found = PRESET_CUSTOM_PART_TEMPLATES.find(t => t.id === templateId) || PRESET_CUSTOM_PART_TEMPLATES[0];
    return clonePlain(found);
}

/**
 * Encode an SVG string into an XSS-safe `data:image/svg+xml;charset=utf-8,...`
 * URI suitable for `<img src=...>` without `dangerouslySetInnerHTML`.
 */
export function svgToSafeDataUri (svgMarkup) {
    if (typeof svgMarkup !== 'string' || !svgMarkup.trim()) return '';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
}

/**
 * Validate a custom-part draft and, when valid, produce its SVG footprint,
 * safe data URI, SPICE `.subckt`, and `.sb3` custom-part JSON payload.
 */
export function evaluateCustomPartDraft (draft) {
    const validation = validateCustomPartDef(draft);
    if (!validation.valid) {
        return {
            valid: false,
            errors: validation.errors,
            warnings: validation.warnings,
            svg: null,
            svgDataUri: '',
            spiceSubckt: null,
            sb3Json: null,
            sb3JsonText: ''
        };
    }

    const svg = generatePartFootprintSvg(draft);
    const svgDataUri = svgToSafeDataUri(svg);
    const spiceSubckt = buildSpiceSubcktFromPart(draft);
    const sb3Json = serializeCustomPartsForSb3([draft]);
    const sb3JsonText = JSON.stringify(sb3Json, null, 2);

    return {
        valid: true,
        errors: validation.errors,
        warnings: validation.warnings,
        svg,
        svgDataUri,
        spiceSubckt,
        sb3Json,
        sb3JsonText
    };
}

// ---------------------------------------------------------------------------
// Tab 3 — University Trainer (5 EN/DE Labs)
// ---------------------------------------------------------------------------

/**
 * Return localized University Trainer board summary and all 5 guided labs.
 */
export function getEduTrainerState (locale = 'en') {
    const loc = normalizeNextWaveLocale(locale);
    const labs = listLocalizedEduTrainerLabs(loc);
    const board = EDU_TRAINER_BOARD_PRESET;
    return {
        locale: loc,
        boardPreset: board,
        boardSummary: {
            id: board.id,
            locked: board.locked === true,
            name: (board.name && (board.name[loc] || board.name.en)) || board.id,
            description: (board.description && (board.description[loc] || board.description.en)) || '',
            widthMm: board.board?.widthMm || 0,
            heightMm: board.board?.heightMm || 0,
            partCount: Array.isArray(board.parts) ? board.parts.length : 0,
            netCount: Array.isArray(board.nets) ? board.nets.length : 0
        },
        labs
    };
}

/**
 * Execute the deterministic functional verification harness for a single lab.
 */
export function executeEduTrainerLabCheck (labId, locale = 'en') {
    return runEduTrainerLabCheck(labId, normalizeNextWaveLocale(locale));
}

// ---------------------------------------------------------------------------
// Tab 4 — ESP32 Simulator (esp32sim.wasm)
// ---------------------------------------------------------------------------

const ELF_MAGIC = [0x7f, 0x45, 0x4c, 0x46];
const MAX_UART_LOG_CHARS = 16384;
const MAX_BT_PACKETS = 200;

function isElfBinary (bytes, filename = '') {
    if (String(filename || '').toLowerCase().endsWith('.elf')) return true;
    return bytes && bytes.length >= 4 &&
        bytes[0] === ELF_MAGIC[0] &&
        bytes[1] === ELF_MAGIC[1] &&
        bytes[2] === ELF_MAGIC[2] &&
        bytes[3] === ELF_MAGIC[3];
}

function summarizeBtFrame (decoded) {
    if (!decoded || typeof decoded !== 'object') return 'bt-frame';
    switch (decoded.kind) {
    case 'ble-adv':
        return decoded.mouldKing
            ? `BLE ADV (Mould King ${decoded.mouldKing.version}, ${decoded.adv?.length || 0}B)`
            : `BLE ADV (${decoded.adv?.length || 0}B)`;
    case 'ble-connected':
        return `BLE CONNECTED handle=0x${Number(decoded.handle || 0).toString(16)} peer=${decoded.peerAddr || ''}`;
    case 'ble-disconnected':
        return `BLE DISCONNECTED handle=0x${Number(decoded.handle || 0).toString(16)} reason=0x${Number(decoded.reason || 0).toString(16)}`;
    case 'ble-data':
        return `BLE GATT handle=0x${Number(decoded.handle || 0).toString(16)} cid=0x${Number(decoded.cid || 0).toString(16)} (${decoded.pdu?.length || 0}B)`;
    case 'bredr-inquiry-start':
        return 'BT Classic INQUIRY START';
    case 'bredr-connected':
        return `BT Classic CONNECTED handle=0x${Number(decoded.handle || 0).toString(16)} peer=${decoded.peerAddr || ''}`;
    case 'bredr-disconnected':
        return `BT Classic DISCONNECTED handle=0x${Number(decoded.handle || 0).toString(16)}`;
    case 'bredr-acl':
        return `BT Classic ACL handle=0x${Number(decoded.handle || 0).toString(16)} cid=0x${Number(decoded.cid || 0).toString(16)} (${decoded.pdu?.length || 0}B)`;
    default:
        return `${decoded.kind || 'unknown'} (tag=0x${Number(decoded.tag || 0).toString(16)})`;
    }
}

/**
 * Create a pure, DOM-free ESP32 simulator session wrapping `Esp32SimBridge`
 * and tracking bundled Wasm load status, firmware upload, stepping, UART
 * console output, and virtual `air.js` BLE / Classic-BT packet logs.
 */
export function createEsp32SimSession ({
    wasmUrl = DEFAULT_ESP32SIM_WASM_URL,
    loadBytes = null,
    airBus = null,
    onUpdate = null
} = {}) {
    let bridge = null;
    let cachedWasmSource = null;
    let cachedFirmware = null;
    let packetSeq = 0;

    const state = {
        wasmUrl,
        wasmLoaded: false,
        loading: false,
        firmwareLoaded: false,
        firmwareName: '',
        firmwareKind: '',
        booted: false,
        btBridgeEnabled: false,
        boardEnabled: false,
        totalCycles: 0,
        uartLog: '',
        btPackets: [],
        error: null
    };

    const getState = () => ({
        ...state,
        btPackets: state.btPackets.slice()
    });

    const emit = () => {
        if (typeof onUpdate === 'function') onUpdate(getState());
    };

    const appendUartText = text => {
        if (!text) return;
        state.uartLog += text;
        if (state.uartLog.length > MAX_UART_LOG_CHARS) {
            state.uartLog = state.uartLog.slice(state.uartLog.length - MAX_UART_LOG_CHARS);
        }
    };

    const pushBtPacket = (direction, decoded) => {
        packetSeq += 1;
        state.btPackets.push({
            id: packetSeq,
            direction,
            kind: decoded?.kind || 'unknown',
            handle: decoded?.handle ?? null,
            peerAddr: decoded?.peerAddr ?? null,
            summary: summarizeBtFrame(decoded)
        });
        if (state.btPackets.length > MAX_BT_PACKETS) {
            state.btPackets.splice(0, state.btPackets.length - MAX_BT_PACKETS);
        }
    };

    const createBridgeInstance = () => new Esp32SimBridge({
        airBus,
        onLog: msg => {
            appendUartText(msg.endsWith('\n') ? msg : `${msg}\n`);
            emit();
        },
        onBtTxFrame: decoded => {
            pushBtPacket('tx', decoded);
        }
    });

    const loadWasm = async (sourceOverride = null, wasmOptions = {}) => {
        state.loading = true;
        state.error = null;
        emit();
        try {
            if (bridge) {
                bridge.dispose();
                bridge = null;
            }
            const nextBridge = createBridgeInstance();
            if (sourceOverride !== null && sourceOverride !== undefined) {
                cachedWasmSource = sourceOverride;
                await nextBridge.loadWasm(sourceOverride, wasmOptions);
            } else {
                await loadDefaultEsp32SimWasm({
                    url: state.wasmUrl,
                    loadBytes,
                    bridge: nextBridge,
                    wasmOptions
                });
            }
            bridge = nextBridge;
            state.wasmLoaded = true;
            state.boardEnabled = Boolean(bridge.boardEnabled);
            state.btBridgeEnabled = Boolean(bridge.btBridgeEnabled);
            state.booted = Boolean(bridge.booted);
            state.loading = false;
            emit();
            return getState();
        } catch (err) {
            state.loading = false;
            state.wasmLoaded = false;
            state.error = err instanceof Error ? err.message : String(err);
            emit();
            throw err;
        }
    };

    const loadFirmware = (bytes, filename = 'firmware.bin') => {
        if (!bridge || !state.wasmLoaded) {
            const err = new Error('Load esp32sim.wasm before loading firmware');
            state.error = err.message;
            emit();
            throw err;
        }
        const data = bytes instanceof Uint8Array
            ? bytes
            : (bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : Uint8Array.from(bytes || []));
        const elf = isElfBinary(data, filename);
        const payload = elf ? {elf: data, app: data} : {app: data};
        cachedFirmware = {bytes: data, filename, elf};

        state.error = null;
        bridge.loadFirmware(payload, {enableBt: true, autoBoot: true});
        state.firmwareLoaded = true;
        state.firmwareName = String(filename || (elf ? 'firmware.elf' : 'firmware.bin'));
        state.firmwareKind = elf ? 'elf' : 'bin';
        state.booted = Boolean(bridge.booted);
        state.btBridgeEnabled = Boolean(bridge.btBridgeEnabled);
        emit();
        return getState();
    };

    const step = (cycles = 240000, unixMs = Date.now()) => {
        if (!bridge || !state.wasmLoaded) {
            const err = new Error('Load esp32sim.wasm before stepping');
            state.error = err.message;
            emit();
            throw err;
        }
        state.error = null;
        const result = bridge.step(cycles, unixMs);
        state.totalCycles = bridge.totalCycles;
        if (Array.isArray(result.uartTx) && result.uartTx.length > 0) {
            const chars = result.uartTx.map(rec => String.fromCharCode(rec.byte & 0xff)).join('');
            appendUartText(chars);
        }
        emit();
        return {step: result, state: getState()};
    };

    const reset = async () => {
        state.uartLog = '';
        state.btPackets = [];
        state.totalCycles = 0;
        state.error = null;
        if (cachedWasmSource !== null) {
            await loadWasm(cachedWasmSource);
            if (cachedFirmware) {
                loadFirmware(cachedFirmware.bytes, cachedFirmware.filename);
            }
        } else if (state.wasmLoaded) {
            await loadWasm();
            if (cachedFirmware) {
                loadFirmware(cachedFirmware.bytes, cachedFirmware.filename);
            }
        } else {
            emit();
        }
        return getState();
    };

    const dispose = () => {
        if (bridge) {
            bridge.dispose();
            bridge = null;
        }
        state.wasmLoaded = false;
        state.booted = false;
        state.btBridgeEnabled = false;
        state.boardEnabled = false;
        emit();
    };

    return {
        getState,
        loadWasm,
        loadFirmware,
        step,
        reset,
        dispose
    };
}
