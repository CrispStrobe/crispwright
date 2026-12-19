// SPDX-License-Identifier: BSD-3-Clause
/**
 * Board-aware parametric 3D enclosure / mount STL generator (`CAD-ENCLOSURE-STL`).
 *
 * Pure, DOM-free ES module (zero external dependencies) that:
 *   1. Extracts board footprint, mounting holes, and port/display/button/header/LED
 *      cutout descriptors from a CrispWright Circuit JSON.
 *   2. Generates an exact, closed, watertight, strictly 2-manifold 3D triangle mesh
 *      for 3D-printable `tray` or `case` enclosures using a non-uniform rectilinear
 *      exact CSG grid with pinch-edge elimination.
 *   3. Validates topological manifoldness, Euler characteristic, outward normals,
 *      positive signed volume, non-degenerate faces, and bounding-box accuracy.
 *   4. Serializes standards-compliant ASCII STL strings and Binary STL `Uint8Array`s.
 */

const EPS = 1e-4;
const COORD_PRECISION = 10000; // 0.0001 mm snapping

function roundCoord (value) {
    const rounded = Math.round(Number(value) * COORD_PRECISION) / COORD_PRECISION;
    return Object.is(rounded, -0) ? 0 : rounded;
}

function clamp (value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function normalizeKind (kind) {
    return String(kind ?? '').trim().toLowerCase().replace(/[\s-]+/g, '_');
}

// ---------------------------------------------------------------------------
// 1. Standard board footprint presets (dimensions in mm)
// ---------------------------------------------------------------------------

export const BOARD_PRESETS = Object.freeze({
    arduino_uno: Object.freeze({
        id: 'arduino_uno',
        widthMm: 68.6,
        depthMm: 53.4,
        thicknessMm: 1.6,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 14.0, yMm: 2.5, diameterMm: 3.2}),
            Object.freeze({xMm: 15.3, yMm: 50.8, diameterMm: 3.2}),
            Object.freeze({xMm: 66.1, yMm: 7.6, diameterMm: 3.2}),
            Object.freeze({xMm: 66.1, yMm: 35.6, diameterMm: 3.2})
        ]),
        defaultCutouts: Object.freeze([
            Object.freeze({
                id: 'board-usb',
                kind: 'usb',
                face: 'left',
                xMm: 0,
                yMm: 38.0,
                offsetMm: 38.0,
                widthMm: 12.5,
                heightMm: 11.5,
                zOffsetMm: 0
            })
        ])
    }),
    arduino_nano: Object.freeze({
        id: 'arduino_nano',
        widthMm: 45.0,
        depthMm: 18.0,
        thicknessMm: 1.6,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 2.5, yMm: 2.5, diameterMm: 2.0}),
            Object.freeze({xMm: 42.5, yMm: 2.5, diameterMm: 2.0}),
            Object.freeze({xMm: 2.5, yMm: 15.5, diameterMm: 2.0}),
            Object.freeze({xMm: 42.5, yMm: 15.5, diameterMm: 2.0})
        ]),
        defaultCutouts: Object.freeze([
            Object.freeze({
                id: 'board-usb',
                kind: 'usb',
                face: 'left',
                xMm: 0,
                yMm: 9.0,
                offsetMm: 9.0,
                widthMm: 9.5,
                heightMm: 5.5,
                zOffsetMm: 0
            })
        ])
    }),
    arduino_mega: Object.freeze({
        id: 'arduino_mega',
        widthMm: 101.6,
        depthMm: 53.3,
        thicknessMm: 1.6,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 14.0, yMm: 2.5, diameterMm: 3.2}),
            Object.freeze({xMm: 15.3, yMm: 50.8, diameterMm: 3.2}),
            Object.freeze({xMm: 96.5, yMm: 2.5, diameterMm: 3.2}),
            Object.freeze({xMm: 96.5, yMm: 50.8, diameterMm: 3.2})
        ]),
        defaultCutouts: Object.freeze([
            Object.freeze({
                id: 'board-usb',
                kind: 'usb',
                face: 'left',
                xMm: 0,
                yMm: 38.0,
                offsetMm: 38.0,
                widthMm: 12.5,
                heightMm: 11.5,
                zOffsetMm: 0
            })
        ])
    }),
    pi_pico: Object.freeze({
        id: 'pi_pico',
        widthMm: 51.0,
        depthMm: 21.0,
        thicknessMm: 1.0,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 2.0, yMm: 4.8, diameterMm: 2.1}),
            Object.freeze({xMm: 2.0, yMm: 16.2, diameterMm: 2.1}),
            Object.freeze({xMm: 49.0, yMm: 4.8, diameterMm: 2.1}),
            Object.freeze({xMm: 49.0, yMm: 16.2, diameterMm: 2.1})
        ]),
        defaultCutouts: Object.freeze([
            Object.freeze({
                id: 'board-usb',
                kind: 'usb',
                face: 'left',
                xMm: 0,
                yMm: 10.5,
                offsetMm: 10.5,
                widthMm: 9.0,
                heightMm: 4.5,
                zOffsetMm: 0
            })
        ])
    }),
    esp32: Object.freeze({
        id: 'esp32',
        widthMm: 55.0,
        depthMm: 28.0,
        thicknessMm: 1.6,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 3.0, yMm: 3.0, diameterMm: 2.5}),
            Object.freeze({xMm: 52.0, yMm: 3.0, diameterMm: 2.5}),
            Object.freeze({xMm: 3.0, yMm: 25.0, diameterMm: 2.5}),
            Object.freeze({xMm: 52.0, yMm: 25.0, diameterMm: 2.5})
        ]),
        defaultCutouts: Object.freeze([
            Object.freeze({
                id: 'board-usb',
                kind: 'usb',
                face: 'left',
                xMm: 0,
                yMm: 14.0,
                offsetMm: 14.0,
                widthMm: 10.0,
                heightMm: 5.5,
                zOffsetMm: 0
            })
        ])
    }),
    microbit: Object.freeze({
        id: 'microbit',
        widthMm: 52.0,
        depthMm: 42.0,
        thicknessMm: 1.6,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 4.0, yMm: 4.0, diameterMm: 3.0}),
            Object.freeze({xMm: 48.0, yMm: 4.0, diameterMm: 3.0}),
            Object.freeze({xMm: 4.0, yMm: 38.0, diameterMm: 3.0}),
            Object.freeze({xMm: 48.0, yMm: 38.0, diameterMm: 3.0})
        ]),
        defaultCutouts: Object.freeze([
            Object.freeze({
                id: 'board-usb',
                kind: 'usb',
                face: 'back',
                xMm: 26.0,
                yMm: 42.0,
                offsetMm: 26.0,
                widthMm: 9.5,
                heightMm: 5.0,
                zOffsetMm: 0
            })
        ])
    }),
    breadboard: Object.freeze({
        id: 'breadboard',
        widthMm: 82.0,
        depthMm: 55.0,
        thicknessMm: 8.5,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 4.5, yMm: 4.5, diameterMm: 3.0}),
            Object.freeze({xMm: 77.5, yMm: 4.5, diameterMm: 3.0}),
            Object.freeze({xMm: 4.5, yMm: 50.5, diameterMm: 3.0}),
            Object.freeze({xMm: 77.5, yMm: 50.5, diameterMm: 3.0})
        ]),
        defaultCutouts: Object.freeze([])
    }),
    breadboard_full: Object.freeze({
        id: 'breadboard_full',
        widthMm: 165.0,
        depthMm: 55.0,
        thicknessMm: 8.5,
        mountingHoles: Object.freeze([
            Object.freeze({xMm: 5.0, yMm: 4.5, diameterMm: 3.0}),
            Object.freeze({xMm: 160.0, yMm: 4.5, diameterMm: 3.0}),
            Object.freeze({xMm: 5.0, yMm: 50.5, diameterMm: 3.0}),
            Object.freeze({xMm: 160.0, yMm: 50.5, diameterMm: 3.0})
        ]),
        defaultCutouts: Object.freeze([])
    })
});

const PRESET_ALIASES = Object.freeze({
    uno: 'arduino_uno',
    arduino: 'arduino_uno',
    arduino_uno: 'arduino_uno',
    atmega328p: 'arduino_uno',
    nano: 'arduino_nano',
    arduino_nano: 'arduino_nano',
    mega: 'arduino_mega',
    arduino_mega: 'arduino_mega',
    pico: 'pi_pico',
    pi_pico: 'pi_pico',
    pico2: 'pi_pico',
    rp2040: 'pi_pico',
    rp2350: 'pi_pico',
    esp32: 'esp32',
    esp32_s3: 'esp32',
    esp32_c3: 'esp32',
    esp8266: 'esp32',
    microbit: 'microbit',
    microbit_v2: 'microbit',
    breadboard: 'breadboard',
    breadboard_half: 'breadboard',
    breadboard_full: 'breadboard_full'
});

const USB_PART_KINDS = new Set([
    'usb', 'usb_c', 'usb_b', 'micro_usb', 'mini_usb', 'usb_port', 'barrel_jack', 'power_jack'
]);
const DISPLAY_PART_KINDS = new Set([
    'oled', 'ssd1306', 'sh1106', 'lcd', 'lcd1602', 'lcd2004', 'tft',
    'seven_segment', '7seg', 'led_matrix', 'display', 'screen'
]);
const BUTTON_PART_KINDS = new Set([
    'button', 'pushbutton', 'tact_switch', 'switch', 'spst', 'spdt', 'rotary_encoder', 'keypad'
]);
const HEADER_PART_KINDS = new Set([
    'header', 'pin_header', 'connector', 'terminal_block', 'uart', 'i2c', 'spi', 'sd_card'
]);
const LED_PART_KINDS = new Set([
    'led', 'rgb_led', 'neopixel', 'ws2812'
]);

const VALID_FACES = new Set(['left', 'right', 'front', 'back', 'top']);

function resolvePresetName (raw) {
    const norm = normalizeKind(raw);
    if (!norm) return null;
    if (PRESET_ALIASES[norm]) return PRESET_ALIASES[norm];
    if (norm.startsWith('esp32')) return 'esp32';
    if (norm.startsWith('pico') || norm.startsWith('rp2040') || norm.startsWith('rp2350')) return 'pi_pico';
    if (norm.includes('uno')) return 'arduino_uno';
    if (norm.includes('nano')) return 'arduino_nano';
    if (norm.includes('mega')) return 'arduino_mega';
    if (norm.includes('breadboard')) return 'breadboard';
    return null;
}

function classifyPartCutout (part) {
    if (!part || typeof part !== 'object') return null;
    if (part.cutout === false) return null;
    const explicitKind = part.cutout && typeof part.cutout === 'object' ? normalizeKind(part.cutout.kind) : '';
    const norm = normalizeKind(part.kind || part.type);

    if (explicitKind === 'usb' || USB_PART_KINDS.has(norm)) {
        return {
            kind: 'usb',
            defaultFace: 'left',
            widthMm: norm === 'usb_b' ? 12.5 : (norm === 'barrel_jack' ? 10.0 : 11.0),
            depthMm: 6.5,
            heightMm: norm === 'usb_b' ? 11.5 : 6.5
        };
    }
    if (explicitKind === 'display' || DISPLAY_PART_KINDS.has(norm)) {
        if (norm === 'lcd1602' || norm === 'lcd') {
            return {kind: 'display', defaultFace: 'top', widthMm: 72.0, depthMm: 25.0, heightMm: 8.0};
        }
        if (norm === 'lcd2004') {
            return {kind: 'display', defaultFace: 'top', widthMm: 98.0, depthMm: 40.0, heightMm: 8.0};
        }
        if (norm === 'seven_segment' || norm === '7seg') {
            return {kind: 'display', defaultFace: 'top', widthMm: 14.0, depthMm: 20.0, heightMm: 6.0};
        }
        if (norm === 'led_matrix') {
            return {kind: 'display', defaultFace: 'top', widthMm: 32.0, depthMm: 32.0, heightMm: 6.0};
        }
        return {kind: 'display', defaultFace: 'top', widthMm: 27.0, depthMm: 15.0, heightMm: 6.0};
    }
    if (explicitKind === 'button' || BUTTON_PART_KINDS.has(norm)) {
        if (norm === 'keypad') {
            return {kind: 'button', defaultFace: 'top', widthMm: 40.0, depthMm: 40.0, heightMm: 6.0};
        }
        if (norm === 'rotary_encoder') {
            return {kind: 'button', defaultFace: 'top', widthMm: 8.0, depthMm: 8.0, heightMm: 8.0};
        }
        return {kind: 'button', defaultFace: 'top', widthMm: 7.0, depthMm: 7.0, heightMm: 6.0};
    }
    if (explicitKind === 'header' || HEADER_PART_KINDS.has(norm)) {
        return {
            kind: 'header',
            defaultFace: norm === 'sd_card' ? 'right' : 'top',
            widthMm: norm === 'sd_card' ? 15.0 : 16.0,
            depthMm: 4.5,
            heightMm: norm === 'sd_card' ? 3.5 : 6.0
        };
    }
    if (explicitKind === 'led' || LED_PART_KINDS.has(norm)) {
        return {kind: 'led', defaultFace: 'top', widthMm: 5.5, depthMm: 5.5, heightMm: 5.0};
    }
    return null;
}

function defaultCornerHoles (widthMm, depthMm) {
    const inset = Math.min(4.0, Math.max(2.0, Math.min(widthMm, depthMm) * 0.12));
    return [
        {xMm: roundCoord(inset), yMm: roundCoord(inset), diameterMm: 3.0},
        {xMm: roundCoord(widthMm - inset), yMm: roundCoord(inset), diameterMm: 3.0},
        {xMm: roundCoord(inset), yMm: roundCoord(depthMm - inset), diameterMm: 3.0},
        {xMm: roundCoord(widthMm - inset), yMm: roundCoord(depthMm - inset), diameterMm: 3.0}
    ];
}

function nearestWallFace (xMm, yMm, widthMm, depthMm) {
    const distances = [
        {face: 'left', d: Math.abs(xMm)},
        {face: 'right', d: Math.abs(widthMm - xMm)},
        {face: 'front', d: Math.abs(yMm)},
        {face: 'back', d: Math.abs(depthMm - yMm)}
    ];
    distances.sort((a, b) => a.d - b.d);
    return distances[0].face;
}

/**
 * Derive board bounding box (`widthMm`, `depthMm`, `thicknessMm`), mounting-hole
 * coordinates, and cutout descriptors (`usb`, `display`, `button`, `header`, `led`)
 * from an active Circuit JSON (`parts`, `board`, or explicit dimensions).
 */
export function extractBoardFootprint (circuitJson = {}, options = {}) {
    const circuit = circuitJson && typeof circuitJson === 'object' ? circuitJson : {};
    const parts = Array.isArray(circuit.parts) ? circuit.parts : [];
    const boardObj = circuit.board && typeof circuit.board === 'object' ? circuit.board : null;

    // Resolve board preset from explicit board field or MCU/breadboard part
    let presetId = null;
    if (typeof circuit.board === 'string') {
        presetId = resolvePresetName(circuit.board);
    } else if (boardObj) {
        presetId = resolvePresetName(boardObj.preset || boardObj.type || boardObj.kind || boardObj.id);
    }
    if (!presetId) {
        for (const part of parts) {
            const candidate = resolvePresetName(part?.kind || part?.type);
            if (candidate) {
                presetId = candidate;
                break;
            }
        }
    }
    const preset = presetId ? BOARD_PRESETS[presetId] : null;

    // Collect part coordinate spans in circuit space
    const positionedParts = parts.filter(
        p => p && (
            (Number.isFinite(Number(p.xMm)) && Number.isFinite(Number(p.yMm))) ||
            (Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y)))
        )
    );
    const hasExplicitMmCoords = positionedParts.some(
        p => Number.isFinite(Number(p.xMm)) && Number.isFinite(Number(p.yMm))
    );
    const unitsAreMm = circuit.units === 'mm' || options.units === 'mm' || hasExplicitMmCoords;

    let rawMinX = Infinity;
    let rawMaxX = -Infinity;
    let rawMinY = Infinity;
    let rawMaxY = -Infinity;
    for (const p of positionedParts) {
        const px = Number.isFinite(Number(p.xMm)) ? Number(p.xMm) : Number(p.x);
        const py = Number.isFinite(Number(p.yMm)) ? Number(p.yMm) : Number(p.y);
        if (px < rawMinX) rawMinX = px;
        if (px > rawMaxX) rawMaxX = px;
        if (py < rawMinY) rawMinY = py;
        if (py > rawMaxY) rawMaxY = py;
    }

    const explicitW = Number(boardObj?.widthMm ?? circuit.widthMm ?? options.widthMm);
    const explicitD = Number(boardObj?.depthMm ?? circuit.depthMm ?? options.depthMm);
    const explicitT = Number(boardObj?.thicknessMm ?? circuit.thicknessMm ?? options.thicknessMm);

    let widthMm;
    let depthMm;
    let thicknessMm;

    if (Number.isFinite(explicitW) && explicitW > 0) {
        widthMm = explicitW;
    } else if (preset) {
        widthMm = preset.widthMm;
    } else if (positionedParts.length > 0 && Number.isFinite(rawMinX)) {
        const spanX = Math.max(0, rawMaxX - rawMinX);
        const scale = unitsAreMm ? 1 : (Number(options.coordScaleMm) || 0.25);
        widthMm = clamp(spanX * scale + 20, 40, 260);
    } else {
        widthMm = BOARD_PRESETS.breadboard.widthMm;
    }

    if (Number.isFinite(explicitD) && explicitD > 0) {
        depthMm = explicitD;
    } else if (preset) {
        depthMm = preset.depthMm;
    } else if (positionedParts.length > 0 && Number.isFinite(rawMinY)) {
        const spanY = Math.max(0, rawMaxY - rawMinY);
        const scale = unitsAreMm ? 1 : (Number(options.coordScaleMm) || 0.25);
        depthMm = clamp(spanY * scale + 20, 30, 220);
    } else {
        depthMm = BOARD_PRESETS.breadboard.depthMm;
    }

    if (Number.isFinite(explicitT) && explicitT > 0) {
        thicknessMm = explicitT;
    } else if (preset) {
        thicknessMm = preset.thicknessMm;
    } else {
        thicknessMm = 1.6;
    }

    widthMm = roundCoord(widthMm);
    depthMm = roundCoord(depthMm);
    thicknessMm = roundCoord(thicknessMm);

    // Mounting holes
    const rawHoles = Array.isArray(boardObj?.mountingHoles)
        ? boardObj.mountingHoles
        : (Array.isArray(circuit.mountingHoles) ? circuit.mountingHoles : null);

    let mountingHoles;
    if (rawHoles) {
        mountingHoles = rawHoles
            .filter(h => h && Number.isFinite(Number(h.xMm ?? h.x)) && Number.isFinite(Number(h.yMm ?? h.y)))
            .map(h => ({
                xMm: roundCoord(clamp(Number(h.xMm ?? h.x), 1.5, widthMm - 1.5)),
                yMm: roundCoord(clamp(Number(h.yMm ?? h.y), 1.5, depthMm - 1.5)),
                diameterMm: roundCoord(Number(h.diameterMm) > 0 ? Number(h.diameterMm) : 3.0)
            }));
    } else if (preset && Math.abs(widthMm - preset.widthMm) < 1 && Math.abs(depthMm - preset.depthMm) < 1) {
        mountingHoles = preset.mountingHoles.map(h => ({...h}));
    } else {
        mountingHoles = defaultCornerHoles(widthMm, depthMm);
    }

    // Helper to map a part's (x, y) into board mm coordinates [0..widthMm] x [0..depthMm]
    const mapPartPosition = part => {
        if (Number.isFinite(Number(part.xMm)) && Number.isFinite(Number(part.yMm))) {
            return {
                xMm: roundCoord(clamp(Number(part.xMm), 0, widthMm)),
                yMm: roundCoord(clamp(Number(part.yMm), 0, depthMm))
            };
        }
        const px = Number(part.x);
        const py = Number(part.y);
        if (!Number.isFinite(px) || !Number.isFinite(py)) {
            return {xMm: roundCoord(widthMm / 2), yMm: roundCoord(depthMm / 2)};
        }
        if (unitsAreMm && px >= 0 && px <= widthMm && py >= 0 && py <= depthMm) {
            return {xMm: roundCoord(px), yMm: roundCoord(py)};
        }
        const spanX = rawMaxX - rawMinX;
        const spanY = rawMaxY - rawMinY;
        const marginX = Math.min(8, widthMm * 0.15);
        const marginY = Math.min(8, depthMm * 0.15);
        const mappedX = spanX > EPS
            ? marginX + ((px - rawMinX) / spanX) * (widthMm - 2 * marginX)
            : widthMm / 2;
        const mappedY = spanY > EPS
            ? marginY + ((py - rawMinY) / spanY) * (depthMm - 2 * marginY)
            : depthMm / 2;
        return {
            xMm: roundCoord(clamp(mappedX, 0, widthMm)),
            yMm: roundCoord(clamp(mappedY, 0, depthMm))
        };
    };

    const cutouts = [];
    let hasExplicitUsb = false;

    // Extract cutouts from parts
    for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        const cls = classifyPartCutout(part);
        if (!cls) continue;

        const pos = mapPartPosition(part);
        const override = part.cutout && typeof part.cutout === 'object' ? part.cutout : {};
        const rawFace = normalizeKind(override.face || part.face || part.wall || part.edge || '');
        let face = VALID_FACES.has(rawFace) ? rawFace : cls.defaultFace;

        // If a USB/side-port part didn't specify a face, snap to its nearest wall
        if (!VALID_FACES.has(rawFace) && cls.kind === 'usb') {
            face = nearestWallFace(pos.xMm, pos.yMm, widthMm, depthMm);
        }

        const cWidth = roundCoord(
            Number(override.widthMm ?? part.widthMm) > 0
                ? Number(override.widthMm ?? part.widthMm)
                : cls.widthMm
        );
        const cDepth = roundCoord(
            Number(override.depthMm ?? part.depthMm) > 0
                ? Number(override.depthMm ?? part.depthMm)
                : cls.depthMm
        );
        const cHeight = roundCoord(
            Number(override.heightMm ?? part.heightMm) > 0
                ? Number(override.heightMm ?? part.heightMm)
                : cls.heightMm
        );
        const zOffsetMm = roundCoord(Number.isFinite(Number(override.zOffsetMm ?? part.zOffsetMm))
            ? Number(override.zOffsetMm ?? part.zOffsetMm)
            : 0);

        const offsetMm = (face === 'left' || face === 'right') ? pos.yMm : pos.xMm;

        if (cls.kind === 'usb') hasExplicitUsb = true;

        cutouts.push({
            id: String(part.id || `${cls.kind}-${i + 1}`),
            kind: cls.kind,
            partKind: normalizeKind(part.kind || part.type) || cls.kind,
            face,
            xMm: pos.xMm,
            yMm: pos.yMm,
            offsetMm: roundCoord(offsetMm),
            widthMm: cWidth,
            depthMm: cDepth,
            heightMm: cHeight,
            zOffsetMm
        });
    }

    // Add explicit board/circuit cutouts if provided
    const explicitCutouts = [
        ...(Array.isArray(boardObj?.cutouts) ? boardObj.cutouts : []),
        ...(Array.isArray(circuit.cutouts) ? circuit.cutouts : [])
    ];
    for (let i = 0; i < explicitCutouts.length; i++) {
        const c = explicitCutouts[i];
        if (!c || typeof c !== 'object') continue;
        const face = VALID_FACES.has(normalizeKind(c.face || c.wall))
            ? normalizeKind(c.face || c.wall)
            : 'top';
        const kind = normalizeKind(c.kind) || 'header';
        if (kind === 'usb') hasExplicitUsb = true;
        const xMm = roundCoord(clamp(Number(c.xMm ?? c.offsetMm ?? widthMm / 2), 0, widthMm));
        const yMm = roundCoord(clamp(Number(c.yMm ?? c.offsetMm ?? depthMm / 2), 0, depthMm));
        const offsetMm = Number.isFinite(Number(c.offsetMm))
            ? roundCoord(Number(c.offsetMm))
            : ((face === 'left' || face === 'right') ? yMm : xMm);
        cutouts.push({
            id: String(c.id || `cutout-${i + 1}`),
            kind,
            partKind: kind,
            face,
            xMm,
            yMm,
            offsetMm,
            widthMm: roundCoord(Number(c.widthMm) > 0 ? Number(c.widthMm) : 10),
            depthMm: roundCoord(Number(c.depthMm) > 0 ? Number(c.depthMm) : 6),
            heightMm: roundCoord(Number(c.heightMm) > 0 ? Number(c.heightMm) : 6),
            zOffsetMm: roundCoord(Number.isFinite(Number(c.zOffsetMm)) ? Number(c.zOffsetMm) : 0)
        });
    }

    // Fall back to preset's default USB cutout if no explicit USB part/cutout was defined
    if (preset && !hasExplicitUsb && options.includeDefaultCutouts !== false) {
        for (const dc of preset.defaultCutouts) {
            cutouts.push({...dc, partKind: dc.kind});
        }
    }

    return {
        preset: preset ? preset.id : 'custom',
        widthMm,
        depthMm,
        thicknessMm,
        mountingHoles,
        cutouts
    };
}

// ---------------------------------------------------------------------------
// 2. Exact non-uniform rectilinear 3D CSG grid mesh generator
// ---------------------------------------------------------------------------

function dedupSortedCoords (values) {
    const sorted = values
        .filter(v => Number.isFinite(v))
        .map(roundCoord)
        .sort((a, b) => a - b);
    const out = [];
    for (const v of sorted) {
        if (out.length === 0 || Math.abs(v - out[out.length - 1]) > EPS) {
            out.push(v);
        }
    }
    return out;
}

function pointInBox (mx, my, mz, box) {
    return (
        mx > box.x0 && mx < box.x1 &&
        my > box.y0 && my < box.y1 &&
        mz > box.z0 && mz < box.z1
    );
}

/**
 * Resolve any diagonal checkerboard pinch edges in the 3D occupancy grid so
 * every extracted boundary edge is guaranteed strictly 2-manifold (shared by
 * exactly 2 triangles with opposite half-edge orientations).
 */
function eliminatePinchEdges (solid, nx, ny, nz) {
    const idx = (ix, iy, iz) => (ix * ny + iy) * nz + iz;
    let changed = true;
    let passes = 0;
    while (changed && passes < 8) {
        changed = false;
        passes++;

        // Edges parallel to Z: at grid line (ix, iy) between cells (ix-1..ix, iy-1..iy)
        for (let iz = 0; iz < nz; iz++) {
            for (let ix = 1; ix < nx; ix++) {
                for (let iy = 1; iy < ny; iy++) {
                    const a = solid[idx(ix - 1, iy - 1, iz)];
                    const b = solid[idx(ix, iy - 1, iz)];
                    const c = solid[idx(ix, iy, iz)];
                    const d = solid[idx(ix - 1, iy, iz)];
                    if ((a && c && !b && !d) || (!a && !c && b && d)) {
                        if (!b) solid[idx(ix, iy - 1, iz)] = 1;
                        else solid[idx(ix - 1, iy - 1, iz)] = 1;
                        changed = true;
                    }
                }
            }
        }

        // Edges parallel to Y: at grid line (ix, iz)
        for (let iy = 0; iy < ny; iy++) {
            for (let ix = 1; ix < nx; ix++) {
                for (let iz = 1; iz < nz; iz++) {
                    const a = solid[idx(ix - 1, iy, iz - 1)];
                    const b = solid[idx(ix, iy, iz - 1)];
                    const c = solid[idx(ix, iy, iz)];
                    const d = solid[idx(ix - 1, iy, iz)];
                    if ((a && c && !b && !d) || (!a && !c && b && d)) {
                        if (!b) solid[idx(ix, iy, iz - 1)] = 1;
                        else solid[idx(ix - 1, iy, iz - 1)] = 1;
                        changed = true;
                    }
                }
            }
        }

        // Edges parallel to X: at grid line (iy, iz)
        for (let ix = 0; ix < nx; ix++) {
            for (let iy = 1; iy < ny; iy++) {
                for (let iz = 1; iz < nz; iz++) {
                    const a = solid[idx(ix, iy - 1, iz - 1)];
                    const b = solid[idx(ix, iy, iz - 1)];
                    const c = solid[idx(ix, iy, iz)];
                    const d = solid[idx(ix, iy - 1, iz)];
                    if ((a && c && !b && !d) || (!a && !c && b && d)) {
                        if (!b) solid[idx(ix, iy, iz - 1)] = 1;
                        else solid[idx(ix, iy - 1, iz - 1)] = 1;
                        changed = true;
                    }
                }
            }
        }
    }
}

/**
 * Generate a closed, watertight, strictly 2-manifold 3D triangle mesh for a
 * parametric 3D-printable tray or case enclosure.
 */
export function generateEnclosureMesh (spec = {}) {
    const footprint = spec.footprint && typeof spec.footprint === 'object' ? spec.footprint : spec;
    const style = spec.style === 'case' ? 'case' : 'tray';

    const boardW = Number(footprint.widthMm) > 0 ? Number(footprint.widthMm) : 68.6;
    const boardD = Number(footprint.depthMm) > 0 ? Number(footprint.depthMm) : 53.4;
    const boardT = Number(footprint.thicknessMm) > 0 ? Number(footprint.thicknessMm) : 1.6;

    const wallMm = Number(spec.wallMm) > 0 ? Number(spec.wallMm) : 2.4;
    const floorMm = Number(spec.floorMm) > 0 ? Number(spec.floorMm) : 2.0;
    const lidMm = style === 'case'
        ? (Number(spec.lidMm) > 0 ? Number(spec.lidMm) : wallMm)
        : 0;
    const clearanceMm = Number.isFinite(Number(spec.clearanceMm)) && Number(spec.clearanceMm) >= 0
        ? Number(spec.clearanceMm)
        : 0.6;
    const lipHeightMm = Number(spec.lipHeightMm) > 0 ? Number(spec.lipHeightMm) : 6.0;
    const standoffHeightMm = spec.standoffs === false
        ? 0
        : (Number(spec.standoffHeightMm) >= 0 ? Number(spec.standoffHeightMm) : 3.0);
    const standoffWidthMm = Number(spec.standoffWidthMm) > 0 ? Number(spec.standoffWidthMm) : 4.4;

    const outerW = roundCoord(boardW + 2 * (wallMm + clearanceMm));
    const outerD = roundCoord(boardD + 2 * (wallMm + clearanceMm));
    const cavityHeightMm = style === 'case'
        ? roundCoord(standoffHeightMm + boardT + Math.max(lipHeightMm, 10.0))
        : roundCoord(standoffHeightMm + boardT + lipHeightMm);
    const outerH = roundCoord(floorMm + cavityHeightMm + lidMm);

    const boardOriginX = roundCoord(wallMm + clearanceMm);
    const boardOriginY = roundCoord(wallMm + clearanceMm);
    const boardOriginZ = roundCoord(floorMm + standoffHeightMm);

    // Inner cavity box
    const cavityBox = {
        x0: roundCoord(wallMm),
        x1: roundCoord(outerW - wallMm),
        y0: roundCoord(wallMm),
        y1: roundCoord(outerD - wallMm),
        z0: roundCoord(floorMm),
        z1: roundCoord(style === 'case' ? outerH - lidMm : outerH)
    };

    // Standoff boxes inside cavity
    const standoffBoxes = [];
    const holes = spec.standoffs === false
        ? []
        : (Array.isArray(spec.standoffs)
            ? spec.standoffs
            : (Array.isArray(footprint.mountingHoles) ? footprint.mountingHoles : []));

    if (standoffHeightMm > EPS) {
        const halfS = standoffWidthMm / 2;
        const innerMargin = 0.5;
        for (const h of holes) {
            if (!h || !Number.isFinite(Number(h.xMm ?? h.x)) || !Number.isFinite(Number(h.yMm ?? h.y))) {
                continue;
            }
            const cx = boardOriginX + Number(h.xMm ?? h.x);
            const cy = boardOriginY + Number(h.yMm ?? h.y);
            const x0 = roundCoord(clamp(cx - halfS, cavityBox.x0 + innerMargin, cavityBox.x1 - innerMargin - 1.0));
            const x1 = roundCoord(clamp(cx + halfS, x0 + 1.0, cavityBox.x1 - innerMargin));
            const y0 = roundCoord(clamp(cy - halfS, cavityBox.y0 + innerMargin, cavityBox.y1 - innerMargin - 1.0));
            const y1 = roundCoord(clamp(cy + halfS, y0 + 1.0, cavityBox.y1 - innerMargin));
            if (x1 - x0 >= 1.0 && y1 - y0 >= 1.0) {
                standoffBoxes.push({
                    x0,
                    x1,
                    y0,
                    y1,
                    z0: cavityBox.z0,
                    z1: roundCoord(floorMm + standoffHeightMm)
                });
            }
        }
    }

    // Cutout subtraction boxes
    const rawCutouts = Array.isArray(spec.cutouts)
        ? spec.cutouts
        : (Array.isArray(footprint.cutouts) ? footprint.cutouts : []);

    const cutoutBoxes = [];
    const appliedCutouts = [];
    const wallCornerKeepout = 0.8;

    for (const c of rawCutouts) {
        if (!c || typeof c !== 'object') continue;
        const face = normalizeKind(c.face || c.wall);
        if (!VALID_FACES.has(face)) continue;

        if (face === 'top') {
            if (style !== 'case') continue; // Tray top is already completely open
            const cx = boardOriginX + Number(c.xMm ?? boardW / 2);
            const cy = boardOriginY + Number(c.yMm ?? boardD / 2);
            const cw = Math.max(2.0, Number(c.widthMm) || 10.0);
            const cd = Math.max(2.0, Number(c.depthMm) || 6.0);
            const minX = cavityBox.x0 + wallCornerKeepout;
            const maxX = cavityBox.x1 - wallCornerKeepout;
            const minY = cavityBox.y0 + wallCornerKeepout;
            const maxY = cavityBox.y1 - wallCornerKeepout;
            const x0 = roundCoord(clamp(cx - cw / 2, minX, maxX - 1.5));
            const x1 = roundCoord(clamp(cx + cw / 2, x0 + 1.5, maxX));
            const y0 = roundCoord(clamp(cy - cd / 2, minY, maxY - 1.5));
            const y1 = roundCoord(clamp(cy + cd / 2, y0 + 1.5, maxY));
            const box = {x0, x1, y0, y1, z0: roundCoord(outerH - lidMm), z1: outerH};
            cutoutBoxes.push(box);
            appliedCutouts.push({
                id: c.id || `top-${appliedCutouts.length + 1}`,
                kind: c.kind || 'display',
                face: 'top',
                box
            });
            continue;
        }

        // Side wall cutout ('left' | 'right' | 'front' | 'back')
        const cWidth = Math.max(2.0, Number(c.widthMm) || 10.0);
        const cHeight = Math.max(2.0, Number(c.heightMm) || 6.0);
        const zBottomRaw = boardOriginZ + (Number.isFinite(Number(c.zOffsetMm)) ? Number(c.zOffsetMm) : 0);
        const zLimitTop = style === 'case' ? roundCoord(outerH - lidMm) : outerH;
        const z0 = roundCoord(clamp(zBottomRaw, floorMm + 0.4, zLimitTop - 1.5));
        const z1 = roundCoord(clamp(z0 + cHeight, z0 + 1.5, zLimitTop));

        let box = null;
        if (face === 'left' || face === 'right') {
            const cy = boardOriginY + Number(c.offsetMm ?? c.yMm ?? boardD / 2);
            const minY = cavityBox.y0 + wallCornerKeepout;
            const maxY = cavityBox.y1 - wallCornerKeepout;
            const y0 = roundCoord(clamp(cy - cWidth / 2, minY, maxY - 1.5));
            const y1 = roundCoord(clamp(cy + cWidth / 2, y0 + 1.5, maxY));
            box = face === 'left'
                ? {x0: 0, x1: roundCoord(wallMm), y0, y1, z0, z1}
                : {x0: roundCoord(outerW - wallMm), x1: outerW, y0, y1, z0, z1};
        } else {
            const cx = boardOriginX + Number(c.offsetMm ?? c.xMm ?? boardW / 2);
            const minX = cavityBox.x0 + wallCornerKeepout;
            const maxX = cavityBox.x1 - wallCornerKeepout;
            const x0 = roundCoord(clamp(cx - cWidth / 2, minX, maxX - 1.5));
            const x1 = roundCoord(clamp(cx + cWidth / 2, x0 + 1.5, maxX));
            box = face === 'front'
                ? {x0, x1, y0: 0, y1: roundCoord(wallMm), z0, z1}
                : {x0, x1, y0: roundCoord(outerD - wallMm), y1: outerD, z0, z1};
        }

        cutoutBoxes.push(box);
        appliedCutouts.push({
            id: c.id || `${face}-${appliedCutouts.length + 1}`,
            kind: c.kind || 'usb',
            face,
            box
        });
    }

    // Build exact non-uniform grid coordinate planes
    const xCoords = [0, outerW, cavityBox.x0, cavityBox.x1];
    const yCoords = [0, outerD, cavityBox.y0, cavityBox.y1];
    const zCoords = [0, outerH, cavityBox.z0, cavityBox.z1];

    for (const b of standoffBoxes) {
        xCoords.push(b.x0, b.x1);
        yCoords.push(b.y0, b.y1);
        zCoords.push(b.z0, b.z1);
    }
    for (const b of cutoutBoxes) {
        xCoords.push(b.x0, b.x1);
        yCoords.push(b.y0, b.y1);
        zCoords.push(b.z0, b.z1);
    }

    const xs = dedupSortedCoords(xCoords);
    const ys = dedupSortedCoords(yCoords);
    const zs = dedupSortedCoords(zCoords);

    const nx = xs.length - 1;
    const ny = ys.length - 1;
    const nz = zs.length - 1;
    const solid = new Uint8Array(nx * ny * nz);
    const cellIdx = (ix, iy, iz) => (ix * ny + iy) * nz + iz;

    for (let ix = 0; ix < nx; ix++) {
        const mx = (xs[ix] + xs[ix + 1]) * 0.5;
        for (let iy = 0; iy < ny; iy++) {
            const my = (ys[iy] + ys[iy + 1]) * 0.5;
            for (let iz = 0; iz < nz; iz++) {
                const mz = (zs[iz] + zs[iz + 1]) * 0.5;
                let filled = true;

                if (pointInBox(mx, my, mz, cavityBox)) {
                    filled = false;
                }
                if (!filled) {
                    for (let s = 0; s < standoffBoxes.length; s++) {
                        if (pointInBox(mx, my, mz, standoffBoxes[s])) {
                            filled = true;
                            break;
                        }
                    }
                }
                if (filled) {
                    for (let c = 0; c < cutoutBoxes.length; c++) {
                        if (pointInBox(mx, my, mz, cutoutBoxes[c])) {
                            filled = false;
                            break;
                        }
                    }
                }
                if (filled) solid[cellIdx(ix, iy, iz)] = 1;
            }
        }
    }

    // Guarantee zero non-manifold pinch edges
    eliminatePinchEdges(solid, nx, ny, nz);

    // Extract outward-oriented boundary triangles sharing exact grid-node vertices
    const vertices = [];
    const vertexIndexMap = new Map();
    const strideY = zs.length;
    const strideX = ys.length * zs.length;

    const getVertexIndex = (ix, iy, iz) => {
        const key = ix * strideX + iy * strideY + iz;
        let idx = vertexIndexMap.get(key);
        if (idx === undefined) {
            idx = vertices.length;
            vertices.push([xs[ix], ys[iy], zs[iz]]);
            vertexIndexMap.set(key, idx);
        }
        return idx;
    };

    const triangles = [];
    const emitQuad = (a, b, c, d, normal) => {
        triangles.push([a, b, c, normal]);
        triangles.push([a, c, d, normal]);
    };

    const isSolid = (ix, iy, iz) => {
        if (ix < 0 || ix >= nx || iy < 0 || iy >= ny || iz < 0 || iz >= nz) return false;
        return solid[cellIdx(ix, iy, iz)] === 1;
    };

    const N_NEG_X = [-1, 0, 0];
    const N_POS_X = [1, 0, 0];
    const N_NEG_Y = [0, -1, 0];
    const N_POS_Y = [0, 1, 0];
    const N_NEG_Z = [0, 0, -1];
    const N_POS_Z = [0, 0, 1];

    for (let ix = 0; ix < nx; ix++) {
        for (let iy = 0; iy < ny; iy++) {
            for (let iz = 0; iz < nz; iz++) {
                if (!isSolid(ix, iy, iz)) continue;

                // -X face
                if (!isSolid(ix - 1, iy, iz)) {
                    emitQuad(
                        getVertexIndex(ix, iy, iz),
                        getVertexIndex(ix, iy, iz + 1),
                        getVertexIndex(ix, iy + 1, iz + 1),
                        getVertexIndex(ix, iy + 1, iz),
                        N_NEG_X
                    );
                }
                // +X face
                if (!isSolid(ix + 1, iy, iz)) {
                    emitQuad(
                        getVertexIndex(ix + 1, iy, iz),
                        getVertexIndex(ix + 1, iy + 1, iz),
                        getVertexIndex(ix + 1, iy + 1, iz + 1),
                        getVertexIndex(ix + 1, iy, iz + 1),
                        N_POS_X
                    );
                }
                // -Y face
                if (!isSolid(ix, iy - 1, iz)) {
                    emitQuad(
                        getVertexIndex(ix, iy, iz),
                        getVertexIndex(ix + 1, iy, iz),
                        getVertexIndex(ix + 1, iy, iz + 1),
                        getVertexIndex(ix, iy, iz + 1),
                        N_NEG_Y
                    );
                }
                // +Y face
                if (!isSolid(ix, iy + 1, iz)) {
                    emitQuad(
                        getVertexIndex(ix, iy + 1, iz),
                        getVertexIndex(ix, iy + 1, iz + 1),
                        getVertexIndex(ix + 1, iy + 1, iz + 1),
                        getVertexIndex(ix + 1, iy + 1, iz),
                        N_POS_Y
                    );
                }
                // -Z face
                if (!isSolid(ix, iy, iz - 1)) {
                    emitQuad(
                        getVertexIndex(ix, iy, iz),
                        getVertexIndex(ix, iy + 1, iz),
                        getVertexIndex(ix + 1, iy + 1, iz),
                        getVertexIndex(ix + 1, iy, iz),
                        N_NEG_Z
                    );
                }
                // +Z face
                if (!isSolid(ix, iy, iz + 1)) {
                    emitQuad(
                        getVertexIndex(ix, iy, iz + 1),
                        getVertexIndex(ix + 1, iy, iz + 1),
                        getVertexIndex(ix + 1, iy + 1, iz + 1),
                        getVertexIndex(ix, iy + 1, iz + 1),
                        N_POS_Z
                    );
                }
            }
        }
    }

    return {
        style,
        vertices,
        triangles: triangles.map(([a, b, c]) => [a, b, c]),
        normals: triangles.map(([, , , n]) => n),
        expectedDimensionsMm: {widthMm: outerW, depthMm: outerD, heightMm: outerH},
        boardOriginMm: {xMm: boardOriginX, yMm: boardOriginY, zMm: boardOriginZ},
        parameters: {
            wallMm,
            floorMm,
            lidMm,
            clearanceMm,
            lipHeightMm,
            standoffHeightMm,
            standoffWidthMm
        },
        standoffs: standoffBoxes,
        appliedCutouts
    };
}

// ---------------------------------------------------------------------------
// 3. Watertight / 2-manifold mesh validator
// ---------------------------------------------------------------------------

function triangleNormalAndArea (v0, v1, v2) {
    const ux = v1[0] - v0[0];
    const uy = v1[1] - v0[1];
    const uz = v1[2] - v0[2];
    const vx = v2[0] - v0[0];
    const vy = v2[1] - v0[1];
    const vz = v2[2] - v0[2];
    const cx = uy * vz - uz * vy;
    const cy = uz * vx - ux * vz;
    const cz = ux * vy - uy * vx;
    const mag = Math.hypot(cx, cy, cz);
    return {
        area: 0.5 * mag,
        normal: mag > 0 ? [cx / mag, cy / mag, cz / mag] : [0, 0, 0]
    };
}

/**
 * Validate a triangle mesh for watertightness, strict 2-manifold edge pairing,
 * Euler characteristic, non-degenerate triangles, positive signed volume
 * (outward normals), and bounding-box match to requested dimensions.
 */
export function validateManifoldMesh (mesh, options = {}) {
    const errors = [];
    const vertices = Array.isArray(mesh?.vertices) ? mesh.vertices : [];
    const triangles = Array.isArray(mesh?.triangles) ? mesh.triangles : [];
    const toleranceMm = Number(options.toleranceMm) > 0 ? Number(options.toleranceMm) : 0.05;

    const directedEdges = new Map();
    const undirectedEdges = new Map();
    const usedVertices = new Set();

    let degenerateTriangles = 0;
    let signedVolume6 = 0;
    let surfaceArea = 0;

    let minX = Infinity;
    let minY = Infinity;
    let minZ = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let maxZ = -Infinity;

    const edgeKey = (u, v) => `${u},${v}`;
    const uEdgeKey = (u, v) => (u < v ? `${u},${v}` : `${v},${u}`);

    for (let i = 0; i < triangles.length; i++) {
        const tri = triangles[i];
        const [a, b, c] = tri;
        const v0 = vertices[a];
        const v1 = vertices[b];
        const v2 = vertices[c];
        if (!v0 || !v1 || !v2) {
            errors.push(`Triangle ${i} references out-of-bounds vertex index`);
            degenerateTriangles++;
            continue;
        }
        if (a === b || b === c || c === a) {
            degenerateTriangles++;
            continue;
        }

        usedVertices.add(a);
        usedVertices.add(b);
        usedVertices.add(c);

        for (const v of [v0, v1, v2]) {
            if (v[0] < minX) minX = v[0];
            if (v[1] < minY) minY = v[1];
            if (v[2] < minZ) minZ = v[2];
            if (v[0] > maxX) maxX = v[0];
            if (v[1] > maxY) maxY = v[1];
            if (v[2] > maxZ) maxZ = v[2];
        }

        const {area} = triangleNormalAndArea(v0, v1, v2);
        if (!Number.isFinite(area) || area <= 1e-9) {
            degenerateTriangles++;
        } else {
            surfaceArea += area;
        }

        // Signed volume contribution: v0 . (v1 x v2)
        signedVolume6 +=
            v0[0] * (v1[1] * v2[2] - v1[2] * v2[1]) +
            v0[1] * (v1[2] * v2[0] - v1[0] * v2[2]) +
            v0[2] * (v1[0] * v2[1] - v1[1] * v2[0]);

        const pairs = [[a, b], [b, c], [c, a]];
        for (const [u, v] of pairs) {
            const dk = edgeKey(u, v);
            directedEdges.set(dk, (directedEdges.get(dk) || 0) + 1);
            const uk = uEdgeKey(u, v);
            undirectedEdges.set(uk, (undirectedEdges.get(uk) || 0) + 1);
        }
    }

    let openEdges = 0;
    let nonManifoldEdges = 0;

    for (const [uk, count] of undirectedEdges.entries()) {
        if (count === 1) {
            openEdges++;
        } else if (count !== 2) {
            nonManifoldEdges++;
        } else {
            const [uStr, vStr] = uk.split(',');
            const fwd = directedEdges.get(`${uStr},${vStr}`) || 0;
            const rev = directedEdges.get(`${vStr},${uStr}`) || 0;
            if (fwd !== 1 || rev !== 1) {
                nonManifoldEdges++;
            }
        }
    }

    const signedVolume = signedVolume6 / 6;
    const vertexCount = usedVertices.size;
    const edgeCount = undirectedEdges.size;
    const triangleCount = triangles.length;
    const eulerCharacteristic = vertexCount - edgeCount + triangleCount;

    const bounds = triangleCount > 0
        ? {
            min: [roundCoord(minX), roundCoord(minY), roundCoord(minZ)],
            max: [roundCoord(maxX), roundCoord(maxY), roundCoord(maxZ)],
            size: [
                roundCoord(maxX - minX),
                roundCoord(maxY - minY),
                roundCoord(maxZ - minZ)
            ]
        }
        : {min: [0, 0, 0], max: [0, 0, 0], size: [0, 0, 0]};

    const expected = options.expectedDimensionsMm || mesh?.expectedDimensionsMm || null;
    let boundsMatch = true;
    if (expected) {
        const dx = Math.abs(bounds.size[0] - Number(expected.widthMm));
        const dy = Math.abs(bounds.size[1] - Number(expected.depthMm));
        const dz = Math.abs(bounds.size[2] - Number(expected.heightMm));
        if (dx > toleranceMm || dy > toleranceMm || dz > toleranceMm) {
            boundsMatch = false;
            errors.push(
                `Bounding box [${bounds.size.join(', ')}] does not match expected [${expected.widthMm}, ${expected.depthMm}, ${expected.heightMm}] within ${toleranceMm}mm`
            );
        }
    }

    if (triangleCount < 4) errors.push('Mesh has fewer than 4 triangles');
    if (openEdges > 0) errors.push(`Mesh has ${openEdges} open boundary edge(s)`);
    if (nonManifoldEdges > 0) errors.push(`Mesh has ${nonManifoldEdges} non-manifold edge(s)`);
    if (degenerateTriangles > 0) errors.push(`Mesh has ${degenerateTriangles} degenerate triangle(s)`);
    if (!(signedVolume > 0)) errors.push(`Mesh signed volume must be positive (got ${signedVolume})`);

    const watertight = triangleCount >= 4 && openEdges === 0;
    const manifold = watertight && nonManifoldEdges === 0 && degenerateTriangles === 0;
    const valid = manifold && signedVolume > 0 && boundsMatch && errors.length === 0;

    return {
        valid,
        watertight,
        manifold,
        vertexCount,
        edgeCount,
        triangleCount,
        eulerCharacteristic,
        openEdges,
        nonManifoldEdges,
        degenerateTriangles,
        signedVolume: roundCoord(signedVolume),
        surfaceArea: roundCoord(surfaceArea),
        bounds,
        boundsMatch,
        errors
    };
}

// ---------------------------------------------------------------------------
// 4. ASCII & Binary STL serializers
// ---------------------------------------------------------------------------

function fmtStlNumber (n) {
    const cleaned = Math.abs(n) < 1e-9 ? 0 : n;
    return Number(cleaned.toFixed(6)).toString();
}

function getTriangleNormal (mesh, i, v0, v1, v2) {
    if (Array.isArray(mesh?.normals) && Array.isArray(mesh.normals[i])) {
        return mesh.normals[i];
    }
    return triangleNormalAndArea(v0, v1, v2).normal;
}

/**
 * Serialize a triangle mesh to a standards-compliant ASCII STL string.
 */
export function serializeAsciiStl (mesh, name = 'crispwright_enclosure') {
    const safeName = String(name || 'crispwright_enclosure')
        .replace(/[^A-Za-z0-9_-]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'crispwright_enclosure';

    const vertices = Array.isArray(mesh?.vertices) ? mesh.vertices : [];
    const triangles = Array.isArray(mesh?.triangles) ? mesh.triangles : [];
    const lines = [`solid ${safeName}`];

    for (let i = 0; i < triangles.length; i++) {
        const [a, b, c] = triangles[i];
        const v0 = vertices[a];
        const v1 = vertices[b];
        const v2 = vertices[c];
        const n = getTriangleNormal(mesh, i, v0, v1, v2);
        lines.push(`  facet normal ${fmtStlNumber(n[0])} ${fmtStlNumber(n[1])} ${fmtStlNumber(n[2])}`);
        lines.push('    outer loop');
        lines.push(`      vertex ${fmtStlNumber(v0[0])} ${fmtStlNumber(v0[1])} ${fmtStlNumber(v0[2])}`);
        lines.push(`      vertex ${fmtStlNumber(v1[0])} ${fmtStlNumber(v1[1])} ${fmtStlNumber(v1[2])}`);
        lines.push(`      vertex ${fmtStlNumber(v2[0])} ${fmtStlNumber(v2[1])} ${fmtStlNumber(v2[2])}`);
        lines.push('    endloop');
        lines.push('  endfacet');
    }

    lines.push(`endsolid ${safeName}`);
    return `${lines.join('\n')}\n`;
}

/**
 * Serialize a triangle mesh to a standards-compliant Binary STL `Uint8Array`
 * (80-byte header + uint32 triangle count + 50 bytes per triangle).
 */
export function serializeBinaryStl (mesh, header = 'CrispWright CAD Enclosure STL') {
    const vertices = Array.isArray(mesh?.vertices) ? mesh.vertices : [];
    const triangles = Array.isArray(mesh?.triangles) ? mesh.triangles : [];
    const count = triangles.length;
    const buffer = new ArrayBuffer(84 + 50 * count);
    const bytes = new Uint8Array(buffer);
    const view = new DataView(buffer);

    // Avoid starting a binary STL header with "solid " so strict STL sniffers
    // never misclassify the binary buffer as ASCII STL.
    let headerStr = String(header || 'CrispWright CAD Enclosure STL');
    if (/^solid\s/i.test(headerStr)) {
        headerStr = `CrispWright ${headerStr}`;
    }
    for (let i = 0; i < Math.min(80, headerStr.length); i++) {
        bytes[i] = headerStr.charCodeAt(i) & 0x7f;
    }

    view.setUint32(80, count, true);

    let offset = 84;
    for (let i = 0; i < count; i++) {
        const [a, b, c] = triangles[i];
        const v0 = vertices[a];
        const v1 = vertices[b];
        const v2 = vertices[c];
        const n = getTriangleNormal(mesh, i, v0, v1, v2);

        view.setFloat32(offset, n[0], true);
        view.setFloat32(offset + 4, n[1], true);
        view.setFloat32(offset + 8, n[2], true);

        view.setFloat32(offset + 12, v0[0], true);
        view.setFloat32(offset + 16, v0[1], true);
        view.setFloat32(offset + 20, v0[2], true);

        view.setFloat32(offset + 24, v1[0], true);
        view.setFloat32(offset + 28, v1[1], true);
        view.setFloat32(offset + 32, v1[2], true);

        view.setFloat32(offset + 36, v2[0], true);
        view.setFloat32(offset + 40, v2[1], true);
        view.setFloat32(offset + 44, v2[2], true);

        view.setUint16(offset + 48, 0, true);
        offset += 50;
    }

    return bytes;
}

// ---------------------------------------------------------------------------
// 5. End-to-end convenience export
// ---------------------------------------------------------------------------

/**
 * End-to-end circuit-to-STL enclosure export returning
 * `{ascii, binary, mesh, footprint, validation, summary}`.
 */
export function exportCircuitEnclosureStl (circuitJson, options = {}) {
    const footprint = extractBoardFootprint(circuitJson, options);
    const mesh = generateEnclosureMesh({
        ...options,
        footprint
    });
    const validation = validateManifoldMesh(mesh);
    const name = options.name || `crispwright_${footprint.preset}_${mesh.style}`;
    const ascii = serializeAsciiStl(mesh, name);
    const binary = serializeBinaryStl(mesh, options.header || `CrispWright ${footprint.preset} ${mesh.style} STL`);

    const summary = {
        style: mesh.style,
        preset: footprint.preset,
        boardDimensionsMm: {
            widthMm: footprint.widthMm,
            depthMm: footprint.depthMm,
            thicknessMm: footprint.thicknessMm
        },
        outerDimensionsMm: mesh.expectedDimensionsMm,
        standoffCount: mesh.standoffs.length,
        cutoutCount: footprint.cutouts.length,
        appliedCutoutCount: mesh.appliedCutouts.length,
        vertexCount: validation.vertexCount,
        triangleCount: validation.triangleCount,
        binaryByteLength: binary.byteLength,
        watertight: validation.watertight,
        manifold: validation.manifold,
        valid: validation.valid,
        signedVolumeMm3: validation.signedVolume,
        surfaceAreaMm2: validation.surfaceArea
    };

    return {
        ascii,
        binary,
        mesh,
        footprint,
        validation,
        summary
    };
}
