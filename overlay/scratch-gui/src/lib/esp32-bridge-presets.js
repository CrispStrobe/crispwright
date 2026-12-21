// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 CrispWright contributors
/**
 * Pure, DOM-free catalog and Web Serial SLIP flash planner for the 8 official
 * `CrispStrobe/crispwright-bridges` ESP32 bridge firmware targets.
 *
 * Responsibilities:
 *   1. Built-in preset metadata (`ESP32_BRIDGE_PRESETS`) aligned with
 *      `esp32-bridges/firmware/platformio.ini` and `generate_firmware_manifest.py`.
 *   2. Schema v1 `firmware-manifest.json` validator & normalizer
 *      (`parseBridgeFirmwareManifest`).
 *   3. Deterministic ESP32 ROM bootloader SLIP flash plan builder
 *      (`buildWebSerialFlashPlan`) delegating framing to
 *      `./webserial-flasher-protocols.js`.
 *   4. Distribution-policy gate (`canDownloadRemoteBridgeFirmware`) enforcing
 *      `BW_REMOTE_CODE_POLICY` / `BW_DISTRIBUTION_CHANNEL` so Apple App Store
 *      builds allow local user-selected `.bin`/`.elf` files only.
 */

import {
    isAppleAppStoreBuild,
    remoteToolchainsAllowed
} from './distribution-policy.js';
import {
    espBuildFlashBegin,
    espBuildFlashData,
    espBuildFlashEnd,
    espBuildSync,
    espChecksum
} from './webserial-flasher-protocols.js';

export const BRIDGE_MANIFEST_SCHEMA_VERSION = 1;
export const DEFAULT_FLASH_BLOCK_SIZE = 1024;
export const DEFAULT_FLASH_BAUD = 460800;
export const BRIDGE_RELEASES_BASE_URL =
    'https://github.com/CrispStrobe/crispwright-bridges/releases/latest/download';
export const DEFAULT_BRIDGE_MANIFEST_URL =
    `${BRIDGE_RELEASES_BASE_URL}/firmware-manifest.json`;

export const VALID_BRIDGE_CHIPS = Object.freeze([
    'esp32',
    'esp32c3',
    'esp32s3',
    'esp32s2',
    'esp32c6'
]);

export const SIM_COMPATIBLE_CHIPS = Object.freeze([
    'esp32',
    'esp32s3'
]);

const CHIP_BOOTLOADER_OFFSETS = Object.freeze({
    esp32: 0x1000,
    esp32c3: 0x0,
    esp32s3: 0x0,
    esp32s2: 0x1000,
    esp32c6: 0x0
});

function freezePreset (preset) {
    return Object.freeze({
        ...preset,
        protocols: Object.freeze(preset.protocols.slice()),
        title: Object.freeze({...preset.title}),
        summary: Object.freeze({...preset.summary})
    });
}

/**
 * The 8 official `CrispStrobe/crispwright-bridges` PlatformIO firmware targets.
 */
export const ESP32_BRIDGE_PRESETS = Object.freeze([
    freezePreset({
        id: 'esp32-ev3-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['ev3-bt', 'ble-gatt'],
        title: {
            en: 'ESP32 EV3 Classic-BT Bridge',
            de: 'ESP32 EV3 Classic-BT-Brücke'
        },
        summary: {
            en: 'Dual-mode Classic Bluetooth SPP/RFCOMM to BLE GATT bridge for EV3 hubs.',
            de: 'Dual-Mode Classic-Bluetooth-SPP/RFCOMM-zu-BLE-GATT-Brücke für EV3-Hubs.'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x1000,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: true
    }),
    freezePreset({
        id: 'esp32-nxt-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['nxt-bt', 'ble-gatt'],
        title: {
            en: 'ESP32 NXT Classic-BT Bridge',
            de: 'ESP32 NXT Classic-BT-Brücke'
        },
        summary: {
            en: 'Classic Bluetooth SPP/RFCOMM (PIN 1234) to BLE GATT bridge for NXT bricks.',
            de: 'Classic-Bluetooth-SPP/RFCOMM-Brücke (PIN 1234) zu BLE GATT für NXT-Steine.'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x1000,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: true
    }),
    freezePreset({
        id: 'esp32-rcx-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['rcx-ir', 'pf-ir', 'ble-gatt'],
        title: {
            en: 'ESP32 Dual 38 kHz IR Bridge (RCX + PF)',
            de: 'ESP32 Dual-38-kHz-IR-Brücke (RCX + PF)'
        },
        summary: {
            en: '38 kHz infrared transceiver bridge for RCX and Power Functions IR over BLE GATT (GPIO17/16/18).',
            de: '38-kHz-Infrarot-Transceiver-Brücke für RCX und Power-Functions-IR über BLE GATT (GPIO17/16/18).'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x1000,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: true
    }),
    freezePreset({
        id: 'esp32c3-rcx-bridge',
        chip: 'esp32c3',
        board: 'esp32-c3-devkitm-1',
        protocols: ['rcx-ir', 'pf-ir', 'ble-gatt'],
        title: {
            en: 'ESP32-C3 Dual 38 kHz IR Bridge (RCX + PF)',
            de: 'ESP32-C3 Dual-38-kHz-IR-Brücke (RCX + PF)'
        },
        summary: {
            en: 'Compact ESP32-C3 38 kHz IR bridge for RCX and Power Functions over BLE GATT (GPIO4/5/6).',
            de: 'Kompakte ESP32-C3 38-kHz-IR-Brücke für RCX und Power Functions über BLE GATT (GPIO4/5/6).'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x0,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: false
    }),
    freezePreset({
        id: 'esp32s3-rcx-bridge',
        chip: 'esp32s3',
        board: 'esp32-s3-devkitc-1',
        protocols: ['rcx-ir', 'pf-ir', 'ble-gatt'],
        title: {
            en: 'ESP32-S3 Dual 38 kHz IR Bridge (RCX + PF)',
            de: 'ESP32-S3 Dual-38-kHz-IR-Brücke (RCX + PF)'
        },
        summary: {
            en: 'ESP32-S3 38 kHz IR bridge for RCX and Power Functions over BLE GATT (GPIO17/18/19).',
            de: 'ESP32-S3 38-kHz-IR-Brücke für RCX und Power Functions über BLE GATT (GPIO17/18/19).'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x0,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: true
    }),
    freezePreset({
        id: 'esp32-mk-adv-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['mk-ble-adv', 'ble-gatt'],
        title: {
            en: 'ESP32 Mould King 4.0/6.0 BLE-Adv Bridge',
            de: 'ESP32 Mould King 4.0/6.0 BLE-Adv-Brücke'
        },
        summary: {
            en: 'Zero-extra-hardware BLE advertising 2.4 GHz bridge for Mould King 4.0 and 6.0 hubs.',
            de: 'BLE-Advertising-2,4-GHz-Brücke ohne Zusatzhardware für Mould-King-4.0- und 6.0-Hubs.'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x1000,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: true
    }),
    freezePreset({
        id: 'esp32c3-mk-adv-bridge',
        chip: 'esp32c3',
        board: 'esp32-c3-devkitm-1',
        protocols: ['mk-ble-adv', 'ble-gatt'],
        title: {
            en: 'ESP32-C3 Mould King 4.0/6.0 BLE-Adv Bridge',
            de: 'ESP32-C3 Mould King 4.0/6.0 BLE-Adv-Brücke'
        },
        summary: {
            en: 'Compact ESP32-C3 BLE advertising bridge for Mould King 4.0 and 6.0 hubs.',
            de: 'Kompakte ESP32-C3 BLE-Advertising-Brücke für Mould-King-4.0- und 6.0-Hubs.'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x0,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: false
    }),
    freezePreset({
        id: 'esp32-nrf24-bridge',
        chip: 'esp32',
        board: 'esp32dev',
        protocols: ['nrf24', 'xn297', 'ble-gatt'],
        title: {
            en: 'ESP32 nRF24L01+ 2.4 GHz GFSK Bridge',
            de: 'ESP32 nRF24L01+ 2,4-GHz-GFSK-Brücke'
        },
        summary: {
            en: 'Proprietary 2.4 GHz GFSK / XN297 / BK2425 bridge using an SPI nRF24L01+ module (CE=4, CSN=5).',
            de: 'Proprietäre 2,4-GHz-GFSK-/XN297-/BK2425-Brücke mit SPI-nRF24L01+-Modul (CE=4, CSN=5).'
        },
        mergedFlashOffset: 0x0,
        appFlashOffset: 0x10000,
        bootloaderFlashOffset: 0x1000,
        partitionsFlashOffset: 0x8000,
        defaultBaud: DEFAULT_FLASH_BAUD,
        simCompatible: true
    })
]);

const PRESETS_BY_ID = new Map(ESP32_BRIDGE_PRESETS.map(p => [p.id, p]));

/**
 * Look up an official bridge preset by target ID.
 *
 * @param {string} id Target ID (e.g. `'esp32-ev3-bridge'`).
 * @returns {object|null} Matching frozen preset object, or `null`.
 */
export function getEsp32BridgePresetById (id) {
    if (typeof id !== 'string') return null;
    return PRESETS_BY_ID.get(id.trim()) || null;
}

/**
 * Format an integer flash offset as lowercase `0x...` hex.
 *
 * @param {number} offset Non-negative integer byte offset.
 * @returns {string} Hexadecimal representation (e.g. `'0x0'`, `'0x10000'`).
 */
export function formatFlashOffset (offset) {
    const n = Number(offset);
    if (!Number.isInteger(n) || n < 0) return '0x0';
    return `0x${n.toString(16)}`;
}

/**
 * Parse a hex string (`'0x10000'`) or non-negative integer flash offset.
 * Returns `null` when invalid.
 *
 * @param {number|string|null|undefined} raw Offset value.
 * @returns {number|null} Parsed non-negative integer offset, or `null`.
 */
export function parseFlashOffset (raw) {
    if (typeof raw === 'number') {
        return Number.isInteger(raw) && raw >= 0 && raw <= 0xffffffff ? raw : null;
    }
    if (typeof raw === 'string') {
        const trimmed = raw.trim();
        if (/^0x[0-9a-fA-F]+$/.test(trimmed)) {
            const parsed = Number.parseInt(trimmed, 16);
            return Number.isSafeInteger(parsed) && parsed >= 0 && parsed <= 0xffffffff ? parsed : null;
        }
        if (/^[0-9]+$/.test(trimmed)) {
            const parsed = Number.parseInt(trimmed, 10);
            return Number.isSafeInteger(parsed) && parsed >= 0 && parsed <= 0xffffffff ? parsed : null;
        }
    }
    return null;
}

/**
 * Return localized bridge presets ready for dropdown/detail rendering.
 *
 * @param {string} [locale='en'] UI locale tag (`'en'` or `'de'`).
 * @param {Array<object>} [targets=ESP32_BRIDGE_PRESETS] Preset or manifest target list.
 */
export function listLocalizedBridgePresets (locale = 'en', targets = ESP32_BRIDGE_PRESETS) {
    const loc = String(locale || 'en').toLowerCase().startsWith('de') ? 'de' : 'en';
    const list = Array.isArray(targets) && targets.length > 0 ? targets : ESP32_BRIDGE_PRESETS;
    return list.map(item => ({
        ...item,
        localizedTitle: (item.title && (item.title[loc] || item.title.en)) || item.name || item.id,
        localizedSummary: (item.summary && (item.summary[loc] || item.summary.en)) || '',
        mergedFlashOffsetHex: formatFlashOffset(item.mergedFlashOffset ?? 0x0),
        appFlashOffsetHex: formatFlashOffset(item.appFlashOffset ?? 0x10000)
    }));
}

const SHA256_RE = /^[0-9a-f]{64}$/i;

/**
 * Validate and normalize a `firmware-manifest.json` (schemaVersion 1) generated
 * by `crispwright-bridges/esp32-bridges/scripts/generate_firmware_manifest.py`.
 *
 * @param {string|object} json Raw JSON text or parsed manifest object.
 * @returns {{ok: boolean, version: string|null, targets: Array<object>, errors: Array<string>}}
 */
export function parseBridgeFirmwareManifest (json) {
    const errors = [];
    let raw = json;

    if (typeof json === 'string') {
        try {
            raw = JSON.parse(json);
        } catch (err) {
            return {
                ok: false,
                version: null,
                targets: [],
                errors: [`Invalid JSON: ${err instanceof Error ? err.message : String(err)}`]
            };
        }
    }

    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return {
            ok: false,
            version: null,
            targets: [],
            errors: ['Manifest root must be a JSON object']
        };
    }

    if (raw.schemaVersion !== BRIDGE_MANIFEST_SCHEMA_VERSION) {
        errors.push(`Unsupported schemaVersion: expected ${BRIDGE_MANIFEST_SCHEMA_VERSION}, got ${String(raw.schemaVersion)}`);
    }

    const version = typeof raw.version === 'string' && raw.version.trim()
        ? raw.version.trim()
        : null;
    if (!version) {
        errors.push('Manifest "version" must be a non-empty string');
    }

    if (!Array.isArray(raw.targets) || raw.targets.length === 0) {
        errors.push('Manifest "targets" must be a non-empty array');
    }

    const normalizedTargets = [];
    const seenIds = new Set();

    if (Array.isArray(raw.targets)) {
        raw.targets.forEach((entry, idx) => {
            const prefix = `targets[${idx}]`;
            if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
                errors.push(`${prefix} must be an object`);
                return;
            }

            const id = typeof entry.id === 'string' ? entry.id.trim() : '';
            if (!id) {
                errors.push(`${prefix}.id must be a non-empty string`);
            } else if (seenIds.has(id)) {
                errors.push(`Duplicate target id "${id}"`);
            } else {
                seenIds.add(id);
            }

            const chip = typeof entry.chip === 'string' ? entry.chip.trim().toLowerCase() : '';
            if (!VALID_BRIDGE_CHIPS.includes(chip)) {
                errors.push(`${prefix}.chip "${String(entry.chip)}" is not a supported ESP32 chip`);
            }

            const board = typeof entry.board === 'string' ? entry.board.trim() : '';
            if (!board) {
                errors.push(`${prefix}.board must be a non-empty string`);
            }

            if (!Array.isArray(entry.protocols) || entry.protocols.length === 0 ||
                !entry.protocols.every(p => typeof p === 'string' && p.trim().length > 0)) {
                errors.push(`${prefix}.protocols must be a non-empty array of strings`);
            }

            const mergedRaw = entry.mergedFlashOffset ?? 0x0;
            const mergedFlashOffset = parseFlashOffset(mergedRaw);
            if (mergedFlashOffset === null) {
                errors.push(`${prefix}.mergedFlashOffset "${String(mergedRaw)}" is invalid`);
            }

            const appRaw = entry.appFlashOffset ?? entry.defaultFlashOffset ?? 0x10000;
            const appFlashOffset = parseFlashOffset(appRaw);
            if (appFlashOffset === null) {
                errors.push(`${prefix}.defaultFlashOffset "${String(appRaw)}" is invalid`);
            }

            const bootRaw = entry.bootloaderFlashOffset ?? CHIP_BOOTLOADER_OFFSETS[chip] ?? 0x1000;
            const bootloaderFlashOffset = parseFlashOffset(bootRaw);
            if (bootloaderFlashOffset === null) {
                errors.push(`${prefix}.bootloaderFlashOffset "${String(bootRaw)}" is invalid`);
            }

            const partRaw = entry.partitionsFlashOffset ?? 0x8000;
            const partitionsFlashOffset = parseFlashOffset(partRaw);
            if (partitionsFlashOffset === null) {
                errors.push(`${prefix}.partitionsFlashOffset "${String(partRaw)}" is invalid`);
            }

            const normalizedFiles = [];
            if (entry.files !== undefined) {
                if (!Array.isArray(entry.files)) {
                    errors.push(`${prefix}.files must be an array when provided`);
                } else {
                    entry.files.forEach((f, fileIdx) => {
                        const fPrefix = `${prefix}.files[${fileIdx}]`;
                        if (!f || typeof f !== 'object' || Array.isArray(f)) {
                            errors.push(`${fPrefix} must be an object`);
                            return;
                        }
                        if (typeof f.role !== 'string' || !f.role.trim()) {
                            errors.push(`${fPrefix}.role must be a non-empty string`);
                        }
                        if (typeof f.path !== 'string' || !f.path.trim()) {
                            errors.push(`${fPrefix}.path must be a non-empty string`);
                        }
                        if (f.sha256 !== undefined && (typeof f.sha256 !== 'string' || !SHA256_RE.test(f.sha256))) {
                            errors.push(`${fPrefix}.sha256 must be a 64-character hex digest`);
                        }
                        if (f.sizeBytes !== undefined && (!Number.isInteger(f.sizeBytes) || f.sizeBytes < 0)) {
                            errors.push(`${fPrefix}.sizeBytes must be a non-negative integer`);
                        }
                        let fileOffset = null;
                        if (f.flashOffset !== null && f.flashOffset !== undefined) {
                            fileOffset = parseFlashOffset(f.flashOffset);
                            if (fileOffset === null) {
                                errors.push(`${fPrefix}.flashOffset "${String(f.flashOffset)}" is invalid`);
                            }
                        }
                        normalizedFiles.push({
                            role: typeof f.role === 'string' ? f.role.trim() : '',
                            path: typeof f.path === 'string' ? f.path.trim() : '',
                            sha256: typeof f.sha256 === 'string' ? f.sha256.toLowerCase() : null,
                            sizeBytes: Number.isInteger(f.sizeBytes) ? f.sizeBytes : null,
                            flashOffset: fileOffset
                        });
                    });
                }
            }

            const builtin = id ? getEsp32BridgePresetById(id) : null;
            const displayName = (typeof entry.name === 'string' && entry.name.trim())
                ? entry.name.trim()
                : (builtin ? builtin.title.en : id);

            normalizedTargets.push({
                id,
                name: displayName,
                chip,
                board,
                protocols: Array.isArray(entry.protocols) ? entry.protocols.map(p => String(p).trim()) : [],
                title: builtin ? {...builtin.title} : {en: displayName, de: displayName},
                summary: builtin ? {...builtin.summary} : {en: '', de: ''},
                mergedFlashOffset: mergedFlashOffset ?? 0x0,
                appFlashOffset: appFlashOffset ?? 0x10000,
                bootloaderFlashOffset: bootloaderFlashOffset ?? (CHIP_BOOTLOADER_OFFSETS[chip] ?? 0x1000),
                partitionsFlashOffset: partitionsFlashOffset ?? 0x8000,
                defaultBaud: Number.isInteger(entry.defaultBaud) && entry.defaultBaud > 0
                    ? entry.defaultBaud
                    : DEFAULT_FLASH_BAUD,
                simCompatible: SIM_COMPATIBLE_CHIPS.includes(chip),
                files: normalizedFiles
            });
        });
    }

    const ok = errors.length === 0;
    return {
        ok,
        version: ok ? version : null,
        targets: ok ? normalizedTargets : [],
        errors
    };
}

function resolveTarget (presetOrTarget) {
    if (typeof presetOrTarget === 'string') {
        const found = getEsp32BridgePresetById(presetOrTarget);
        if (!found) {
            throw new Error(`Unknown ESP32 bridge preset: "${presetOrTarget}"`);
        }
        return found;
    }
    if (presetOrTarget && typeof presetOrTarget === 'object' && typeof presetOrTarget.id === 'string') {
        return presetOrTarget;
    }
    throw new Error('Expected an ESP32 bridge preset object or valid preset ID');
}

function toUint8Array (binaryBytes) {
    if (binaryBytes instanceof Uint8Array) return binaryBytes;
    if (binaryBytes instanceof ArrayBuffer) return new Uint8Array(binaryBytes);
    if (ArrayBuffer.isView(binaryBytes)) {
        return new Uint8Array(binaryBytes.buffer, binaryBytes.byteOffset, binaryBytes.byteLength);
    }
    if (Array.isArray(binaryBytes)) return Uint8Array.from(binaryBytes);
    throw new Error('Firmware binary must be a Uint8Array, ArrayBuffer, or byte array');
}

/**
 * Build a deterministic Web Serial SLIP flash plan for an ESP32 bridge target
 * using `espBuildSync`, `espBuildFlashBegin`, `espBuildFlashData`, and
 * `espBuildFlashEnd` from `./webserial-flasher-protocols.js`.
 *
 * @param {string|object} presetOrTarget Preset ID, preset object, or manifest target.
 * @param {Uint8Array|ArrayBuffer|Array<number>} binaryBytes Raw firmware `.bin` bytes.
 * @param {object} [options] Flash options.
 * @param {'merged'|'app'} [options.imageType='merged'] Selects `0x0` (merged) vs `0x10000` (app) offset.
 * @param {number|string} [options.offset] Explicit flash offset override.
 * @param {number} [options.blockSize=1024] Block size in bytes for `FLASH_DATA` chunks.
 * @param {number} [options.baudRate] Serial baud rate (defaults to preset `defaultBaud`, 460800).
 * @param {boolean} [options.reboot=true] Whether `FLASH_END` reboots into the flashed app.
 * @param {number} [options.padByte=0xff] Padding byte for the final partial block.
 */
export function buildWebSerialFlashPlan (presetOrTarget, binaryBytes, options = {}) {
    const target = resolveTarget(presetOrTarget);
    const src = toUint8Array(binaryBytes);
    if (src.byteLength === 0) {
        throw new Error('Firmware binary cannot be empty');
    }

    const imageType = (options.imageType === 'app' || options.mode === 'app') ? 'app' : 'merged';
    const defaultOffset = imageType === 'app'
        ? (target.appFlashOffset ?? 0x10000)
        : (target.mergedFlashOffset ?? 0x0);

    const flashOffset = options.offset !== undefined && options.offset !== null
        ? parseFlashOffset(options.offset)
        : parseFlashOffset(defaultOffset);
    if (flashOffset === null) {
        throw new Error(`Invalid flash offset: ${String(options.offset ?? defaultOffset)}`);
    }

    const blockSize = Number.isInteger(options.blockSize) && options.blockSize > 0
        ? options.blockSize
        : DEFAULT_FLASH_BLOCK_SIZE;
    const baudRate = Number.isInteger(options.baudRate) && options.baudRate > 0
        ? options.baudRate
        : (target.defaultBaud || DEFAULT_FLASH_BAUD);
    const reboot = options.reboot !== false;
    const padByte = Number.isInteger(options.padByte) ? (options.padByte & 0xff) : 0xff;

    const byteLength = src.byteLength;
    const numBlocks = Math.ceil(byteLength / blockSize);
    const paddedByteLength = numBlocks * blockSize;

    const syncFrame = espBuildSync();
    const beginFrame = espBuildFlashBegin(byteLength, numBlocks, blockSize, flashOffset);
    const dataFrames = [];
    const checksums = [];

    for (let seq = 0; seq < numBlocks; seq++) {
        const start = seq * blockSize;
        const end = Math.min(start + blockSize, byteLength);
        const block = new Uint8Array(blockSize);
        block.fill(padByte);
        block.set(src.subarray(start, end), 0);
        checksums.push(espChecksum(block));
        dataFrames.push(espBuildFlashData(block, seq));
    }

    const endFrame = espBuildFlashEnd(reboot);
    const frames = [syncFrame, beginFrame, ...dataFrames, endFrame];
    const totalWireBytes = frames.reduce((acc, frame) => acc + frame.byteLength, 0);

    return {
        targetId: target.id,
        chip: target.chip || 'esp32',
        board: target.board || 'esp32dev',
        imageType,
        flashOffset,
        flashOffsetHex: formatFlashOffset(flashOffset),
        baudRate,
        byteLength,
        paddedByteLength,
        blockSize,
        numBlocks,
        reboot,
        checksums,
        syncFrame,
        beginFrame,
        dataFrames,
        endFrame,
        frames,
        totalWireBytes
    };
}

const DENY_POLICY_VALUES = new Set(['deny', 'block', 'blocked', 'false', 'apple-app-store', 'google-play']);
const ALLOW_POLICY_VALUES = new Set(['allow', 'direct', 'microsoft-store']);

/**
 * Enforce `BW_REMOTE_CODE_POLICY` / distribution policy for downloading remote
 * ESP32 bridge firmware releases.
 *
 * - Returns `false` on `apple-app-store` (or whenever `executableToolchains !== 'allow'`),
 *   limiting App Store builds to local user-selected `.bin`/`.elf` files only.
 * - Returns `true` on `direct` builds where remote executable toolchains/firmware
 *   downloads are allowed.
 *
 * @param {object|string|null|undefined} [buildPolicy] Optional explicit policy descriptor;
 *   when omitted, reads the compile-time build policy from `./distribution-policy.js`.
 * @returns {boolean}
 */
export function canDownloadRemoteBridgeFirmware (buildPolicy) {
    if (buildPolicy === undefined || buildPolicy === null) {
        return !isAppleAppStoreBuild() && remoteToolchainsAllowed();
    }

    if (typeof buildPolicy === 'string') {
        const normalized = buildPolicy.trim().toLowerCase();
        if (DENY_POLICY_VALUES.has(normalized)) return false;
        if (ALLOW_POLICY_VALUES.has(normalized)) return true;
        return false;
    }

    if (typeof buildPolicy !== 'object') {
        return false;
    }

    const nested = buildPolicy.distributionPolicy && typeof buildPolicy.distributionPolicy === 'object'
        ? buildPolicy.distributionPolicy
        : null;

    const channel = String(
        buildPolicy.channel || buildPolicy.distributionChannel || nested?.channel || ''
    ).trim().toLowerCase();

    if (channel === 'apple-app-store' || channel === 'google-play') {
        return false;
    }

    const toolchainsPolicy = buildPolicy.executableToolchains ??
        buildPolicy.remoteToolchains ??
        nested?.executableToolchains;
    if (toolchainsPolicy !== undefined) {
        return String(toolchainsPolicy).trim().toLowerCase() === 'allow';
    }

    const umbrellaPolicy = buildPolicy.remoteCodePolicy ??
        buildPolicy.remoteCode ??
        buildPolicy.policy ??
        nested?.remoteCodePolicy;
    if (umbrellaPolicy !== undefined) {
        return String(umbrellaPolicy).trim().toLowerCase() === 'allow';
    }

    if (channel === 'direct' || channel === 'microsoft-store') {
        return true;
    }

    return false;
}

/**
 * Resolve the remote GitHub Releases download URL for a bridge target when the
 * active distribution policy permits remote downloads; returns `null` otherwise.
 *
 * @param {string|object} presetOrTarget Preset ID or target object.
 * @param {object} [options] Options.
 * @param {'merged'|'app'|'elf'} [options.role='merged'] Artifact role.
 * @param {object|string} [options.buildPolicy] Optional build policy override.
 * @param {string} [options.baseUrl=BRIDGE_RELEASES_BASE_URL] Release download base URL.
 * @returns {string|null}
 */
export function getRemoteBridgeFirmwareUrl (presetOrTarget, options = {}) {
    if (!canDownloadRemoteBridgeFirmware(options.buildPolicy)) {
        return null;
    }
    const target = resolveTarget(presetOrTarget);
    const base = String(options.baseUrl || BRIDGE_RELEASES_BASE_URL).replace(/\/+$/, '');
    const role = options.role || 'merged';
    if (role === 'elf') return `${base}/${target.id}.elf`;
    if (role === 'app') return `${base}/${target.id}.bin`;
    return `${base}/${target.id}-merged.bin`;
}

/**
 * Stream a prepared Web Serial SLIP flash plan over a Web Serial `SerialPort`.
 *
 * @param {object} port Web Serial `SerialPort`-compatible object.
 * @param {object} flashPlan Output of `buildWebSerialFlashPlan`.
 * @param {object} [options] Options.
 * @param {Function} [options.onProgress] Optional progress callback `({step, total, stage})`.
 * @returns {Promise<{ok: boolean, framesWritten: number, totalWireBytes: number}>}
 */
export async function flashPlanOverWebSerial (port, flashPlan, options = {}) {
    if (!port || typeof port.open !== 'function') {
        throw new Error('A valid Web Serial port is required');
    }
    if (!flashPlan || !Array.isArray(flashPlan.frames) || flashPlan.frames.length === 0) {
        throw new Error('A valid Web Serial flash plan with frames is required');
    }

    const onProgress = typeof options.onProgress === 'function' ? options.onProgress : null;
    const total = flashPlan.frames.length;
    let openedHere = false;
    let writer = null;

    try {
        if (!port.writable) {
            await port.open({baudRate: flashPlan.baudRate || DEFAULT_FLASH_BAUD});
            openedHere = true;
        }
        if (!port.writable || typeof port.writable.getWriter !== 'function') {
            throw new Error('Web Serial port is not writable');
        }
        writer = port.writable.getWriter();
        for (let i = 0; i < total; i++) {
            const stage = i === 0
                ? 'sync'
                : (i === 1 ? 'flash-begin' : (i === total - 1 ? 'flash-end' : 'flash-data'));
            await writer.write(flashPlan.frames[i]);
            if (onProgress) {
                onProgress({step: i + 1, total, stage});
            }
        }
        return {
            ok: true,
            framesWritten: total,
            totalWireBytes: flashPlan.totalWireBytes
        };
    } finally {
        if (writer) {
            try {
                writer.releaseLock();
            } catch {
                // ignore unlock errors during cleanup
            }
        }
        if (openedHere && typeof port.close === 'function') {
            try {
                await port.close();
            } catch {
                // ignore close errors during cleanup
            }
        }
    }
}
