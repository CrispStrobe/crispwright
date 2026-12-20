// SPDX-License-Identifier: BSD-3-Clause
/**
 * Custom simulatable component wizard (`PART-WIZARD`).
 *
 * DOM-free ESM module providing:
 *   - Schema validation for user-authored component definitions (`validateCustomPartDef`)
 *   - Deterministic, breadboard-grid-aligned SVG footprint generation (`generatePartFootprintSvg`)
 *   - App-Store / CSP-safe declarative behavioral model evaluator (`evaluateBehavioralModel`)
 *   - SPICE3 `.subckt` builder and normalizer (`buildSpiceSubcktFromPart`)
 *   - Versioned `.sb3` `project.json` serialization & round-trip (`serializeCustomPartsForSb3`,
 *     `deserializeCustomPartsFromSb3`)
 *   - Bilingual EN/DE starter templates (`PRESET_CUSTOM_PART_TEMPLATES`)
 */

export const CUSTOM_PARTS_SCHEMA_VERSION = 1;
export const CUSTOM_PARTS_SB3_KEY = 'crispwrightCustomParts';

export const VALID_PACKAGE_TYPES = Object.freeze([
    'dip',
    'smd',
    'module',
    'sensor',
    'custom'
]);

export const VALID_PIN_ROLES = Object.freeze([
    'power',
    'gnd',
    'gpio',
    'analog',
    'i2c',
    'spi',
    'uart',
    'pwm',
    'passive'
]);

export const VALID_MODEL_KINDS = Object.freeze([
    'spice-subckt',
    'behavioral'
]);

export const VALID_BEHAVIORAL_MODES = Object.freeze([
    'linear',
    'piecewise-linear',
    'comparator',
    'window-comparator',
    'pull',
    'expr-ast'
]);

export const PIN_ROLE_COLORS = Object.freeze({
    power: '#e53935',
    gnd: '#263238',
    gpio: '#1e88e5',
    analog: '#fb8c00',
    i2c: '#8e24aa',
    spi: '#00897b',
    uart: '#3949ab',
    pwm: '#d81b60',
    passive: '#607d8b'
});

const PACKAGE_BODY_STYLES = Object.freeze({
    dip: {fill: '#263238', stroke: '#11171a', text: '#eceff1', cornerRadius: 3},
    smd: {fill: '#37474f', stroke: '#1c262b', text: '#eceff1', cornerRadius: 2},
    module: {fill: '#1b5e20', stroke: '#0d3b12', text: '#e8f5e9', cornerRadius: 5},
    sensor: {fill: '#006064', stroke: '#00363a', text: '#e0f7fa', cornerRadius: 6},
    custom: {fill: '#455a64', stroke: '#263238', text: '#f5f7f8', cornerRadius: 4}
});

const SAFE_SLUG_RE = /^[a-z0-9](?:[a-z0-9_-]{0,62}[a-z0-9])?$/;
const SAFE_PIN_ID_RE = /^[A-Za-z0-9_][A-Za-z0-9_.-]{0,31}$/;
const BREADBOARD_PITCH_PX = 10;

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function escapeXml (value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function isPlainObject (value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function snapToGrid (value, pitch = BREADBOARD_PITCH_PX) {
    return Math.round(Number(value) / pitch) * pitch;
}

function sanitizeSubcktName (raw) {
    const cleaned = String(raw || 'CUSTOM_PART')
        .trim()
        .replace(/[^A-Za-z0-9_]/g, '_')
        .replace(/^[^A-Za-z_]/, 'P_$&');
    return cleaned || 'CUSTOM_PART';
}

function stripSpiceInlineComment (line) {
    let inQuote = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"' || ch === '\'') inQuote = !inQuote;
        if (!inQuote && (ch === ';' || (ch === '$' && (i === 0 || /\s/.test(line[i - 1]))))) {
            return line.slice(0, i);
        }
    }
    return line;
}

/**
 * Parse a SPICE `.subckt ... .ends` block and extract header name, formal pins,
 * and body lines.
 */
function parseSpiceSubcktBlock (source) {
    if (typeof source !== 'string' || !source.trim()) {
        return {ok: false, code: 'EMPTY_SUBCKT', message: 'SPICE subcircuit source must be a non-empty string.'};
    }

    const rawLines = source.split(/\r?\n/);
    let headerIndex = -1;
    let endsIndex = -1;
    let subcktName = '';
    let formalPins = [];
    const bodyLines = [];
    let depth = 0;

    for (let i = 0; i < rawLines.length; i++) {
        const trimmed = rawLines[i].trim();
        if (!trimmed) continue;
        if (trimmed.startsWith('*')) {
            if (headerIndex >= 0 && endsIndex < 0) bodyLines.push(trimmed);
            continue;
        }
        const cleaned = stripSpiceInlineComment(trimmed).trim();
        if (!cleaned) continue;
        const tokens = cleaned.split(/\s+/);
        const headLower = tokens[0].toLowerCase();

        if (headLower === '.subckt') {
            depth++;
            if (headerIndex < 0) {
                headerIndex = i;
                if (tokens.length < 3) {
                    return {
                        ok: false,
                        code: 'SUBCKT_HEADER_INVALID',
                        message: '.subckt header must declare a subcircuit name and at least one pin.'
                    };
                }
                subcktName = tokens[1];
                // Formal pins appear before optional PARAMS: or key=val parameters.
                const rawPinTokens = [];
                for (let t = 2; t < tokens.length; t++) {
                    if (/^params:?$/i.test(tokens[t]) || tokens[t].includes('=')) break;
                    rawPinTokens.push(tokens[t]);
                }
                formalPins = rawPinTokens;
            } else {
                bodyLines.push(trimmed);
            }
            continue;
        }

        if (headLower === '.ends') {
            if (depth === 0) {
                return {
                    ok: false,
                    code: 'UNMATCHED_ENDS',
                    message: 'Unexpected .ends without a matching .subckt.'
                };
            }
            depth--;
            if (depth === 0 && endsIndex < 0) {
                endsIndex = i;
            } else {
                bodyLines.push(trimmed);
            }
            continue;
        }

        if (headerIndex >= 0 && endsIndex < 0) {
            bodyLines.push(trimmed);
        }
    }

    if (headerIndex < 0) {
        return {ok: false, code: 'MISSING_SUBCKT', message: 'SPICE model must contain a .subckt directive.'};
    }
    if (endsIndex < 0 || depth !== 0) {
        return {ok: false, code: 'UNCLOSED_SUBCKT', message: 'SPICE .subckt block is missing a matching .ends directive.'};
    }
    const activeBodyLines = bodyLines.filter(l => !l.startsWith('*'));
    if (activeBodyLines.length === 0) {
        return {ok: false, code: 'EMPTY_SUBCKT_BODY', message: 'SPICE .subckt body must contain at least one element or directive.'};
    }

    return {
        ok: true,
        name: subcktName,
        pins: formalPins,
        bodyLines
    };
}

const VALID_AST_BINARY_OPS = new Set(['add', 'sub', 'mul', 'div', 'min', 'max']);
const VALID_AST_UNARY_OPS = new Set(['neg', 'abs']);
const VALID_AST_CMP_OPS = new Set(['lt', 'lte', 'gt', 'gte', 'eq']);

function validateExprAstNode (node, pinSet, errors, fieldPath, depth = 0) {
    if (depth > 32) {
        errors.push({code: 'AST_DEPTH_EXCEEDED', field: fieldPath, message: 'Expression AST exceeds maximum nesting depth (32).'});
        return;
    }
    if (!isPlainObject(node) || typeof node.op !== 'string') {
        errors.push({code: 'INVALID_AST_NODE', field: fieldPath, message: 'AST node must be an object with a string "op".'});
        return;
    }
    switch (node.op) {
    case 'const':
        if (typeof node.value !== 'number' || !Number.isFinite(node.value)) {
            errors.push({code: 'INVALID_AST_CONST', field: `${fieldPath}.value`, message: 'AST const node requires a finite numeric value.'});
        }
        return;
    case 'pin':
        if (typeof node.id !== 'string' || !pinSet.has(node.id)) {
            errors.push({code: 'UNKNOWN_AST_PIN', field: `${fieldPath}.id`, message: `AST pin node references unknown pin "${node.id}".`});
        }
        return;
    case 'state':
        if (typeof node.key !== 'string' || !node.key.trim()) {
            errors.push({code: 'INVALID_AST_STATE', field: `${fieldPath}.key`, message: 'AST state node requires a non-empty string key.'});
        }
        return;
    case 'clamp':
        validateExprAstNode(node.arg, pinSet, errors, `${fieldPath}.arg`, depth + 1);
        if (typeof node.min !== 'number' || !Number.isFinite(node.min) ||
            typeof node.max !== 'number' || !Number.isFinite(node.max) || node.min > node.max) {
            errors.push({code: 'INVALID_AST_CLAMP', field: fieldPath, message: 'AST clamp node requires finite min <= max.'});
        }
        return;
    case 'if':
        if (!isPlainObject(node.cond) || !VALID_AST_CMP_OPS.has(node.cond.op)) {
            errors.push({code: 'INVALID_AST_COND', field: `${fieldPath}.cond`, message: 'AST if node requires a valid comparison condition (lt, lte, gt, gte, eq).'});
        } else {
            validateExprAstNode(node.cond.left, pinSet, errors, `${fieldPath}.cond.left`, depth + 1);
            validateExprAstNode(node.cond.right, pinSet, errors, `${fieldPath}.cond.right`, depth + 1);
        }
        validateExprAstNode(node.then, pinSet, errors, `${fieldPath}.then`, depth + 1);
        validateExprAstNode(node.else, pinSet, errors, `${fieldPath}.else`, depth + 1);
        return;
    default:
        if (VALID_AST_UNARY_OPS.has(node.op)) {
            validateExprAstNode(node.arg, pinSet, errors, `${fieldPath}.arg`, depth + 1);
            return;
        }
        if (VALID_AST_BINARY_OPS.has(node.op)) {
            if (!Array.isArray(node.args) || node.args.length < 2) {
                errors.push({code: 'INVALID_AST_ARGS', field: `${fieldPath}.args`, message: `AST "${node.op}" node requires at least 2 operand nodes.`});
                return;
            }
            for (let i = 0; i < node.args.length; i++) {
                validateExprAstNode(node.args[i], pinSet, errors, `${fieldPath}.args[${i}]`, depth + 1);
            }
            return;
        }
        errors.push({code: 'UNSUPPORTED_AST_OP', field: `${fieldPath}.op`, message: `Unsupported AST operator "${node.op}".`});
    }
}

function validateBehavioralModel (model, pinSet, errors) {
    const mode = model.mode;
    if (typeof mode !== 'string' || !VALID_BEHAVIORAL_MODES.includes(mode)) {
        errors.push({
            code: 'INVALID_BEHAVIORAL_MODE',
            field: 'model.mode',
            message: `Behavioral model mode must be one of: ${VALID_BEHAVIORAL_MODES.join(', ')}.`
        });
        return;
    }

    if (mode === 'linear') {
        if (!pinSet.has(model.inputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.inputPin', message: `inputPin "${model.inputPin}" does not match any declared pin.`});
        }
        if (!pinSet.has(model.outputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.outputPin', message: `outputPin "${model.outputPin}" does not match any declared pin.`});
        }
        if (model.gain !== undefined && (typeof model.gain !== 'number' || !Number.isFinite(model.gain))) {
            errors.push({code: 'INVALID_MODEL_PARAM', field: 'model.gain', message: 'gain must be a finite number.'});
        }
        if (model.offset !== undefined && (typeof model.offset !== 'number' || !Number.isFinite(model.offset))) {
            errors.push({code: 'INVALID_MODEL_PARAM', field: 'model.offset', message: 'offset must be a finite number.'});
        }
        return;
    }

    if (mode === 'piecewise-linear') {
        if (!pinSet.has(model.inputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.inputPin', message: `inputPin "${model.inputPin}" does not match any declared pin.`});
        }
        if (!pinSet.has(model.outputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.outputPin', message: `outputPin "${model.outputPin}" does not match any declared pin.`});
        }
        if (!Array.isArray(model.points) || model.points.length < 2) {
            errors.push({code: 'INVALID_PWL_TABLE', field: 'model.points', message: 'piecewise-linear model requires at least 2 [x, y] points.'});
            return;
        }
        let prevX = -Infinity;
        for (let i = 0; i < model.points.length; i++) {
            const pt = model.points[i];
            if (!Array.isArray(pt) || pt.length !== 2 ||
                typeof pt[0] !== 'number' || !Number.isFinite(pt[0]) ||
                typeof pt[1] !== 'number' || !Number.isFinite(pt[1])) {
                errors.push({code: 'INVALID_PWL_POINT', field: `model.points[${i}]`, message: 'Each piecewise-linear point must be a [number, number] pair.'});
                continue;
            }
            if (pt[0] < prevX) {
                errors.push({code: 'UNSORTED_PWL_TABLE', field: `model.points[${i}]`, message: 'piecewise-linear points must be ordered with non-decreasing input voltages.'});
            }
            prevX = pt[0];
        }
        return;
    }

    if (mode === 'comparator') {
        if (!pinSet.has(model.inputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.inputPin', message: `inputPin "${model.inputPin}" does not match any declared pin.`});
        }
        if (!pinSet.has(model.outputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.outputPin', message: `outputPin "${model.outputPin}" does not match any declared pin.`});
        }
        if (typeof model.threshold !== 'number' || !Number.isFinite(model.threshold)) {
            errors.push({code: 'INVALID_MODEL_PARAM', field: 'model.threshold', message: 'comparator requires a finite numeric threshold.'});
        }
        if (model.hysteresis !== undefined && (typeof model.hysteresis !== 'number' || !Number.isFinite(model.hysteresis) || model.hysteresis < 0)) {
            errors.push({code: 'INVALID_MODEL_PARAM', field: 'model.hysteresis', message: 'hysteresis must be a non-negative finite number.'});
        }
        return;
    }

    if (mode === 'window-comparator') {
        if (!pinSet.has(model.inputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.inputPin', message: `inputPin "${model.inputPin}" does not match any declared pin.`});
        }
        if (!pinSet.has(model.outputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.outputPin', message: `outputPin "${model.outputPin}" does not match any declared pin.`});
        }
        if (typeof model.lowThreshold !== 'number' || !Number.isFinite(model.lowThreshold) ||
            typeof model.highThreshold !== 'number' || !Number.isFinite(model.highThreshold) ||
            model.lowThreshold >= model.highThreshold) {
            errors.push({
                code: 'INVALID_WINDOW_THRESHOLDS',
                field: 'model.lowThreshold',
                message: 'window-comparator requires finite lowThreshold < highThreshold.'
            });
        }
        return;
    }

    if (mode === 'pull') {
        if (!pinSet.has(model.outputPin)) {
            errors.push({code: 'UNKNOWN_MODEL_PIN', field: 'model.outputPin', message: `outputPin "${model.outputPin}" does not match any declared pin.`});
        }
        if (model.direction !== 'up' && model.direction !== 'down') {
            errors.push({code: 'INVALID_PULL_DIRECTION', field: 'model.direction', message: 'pull model direction must be "up" or "down".'});
        }
        return;
    }

    if (mode === 'expr-ast') {
        if (!isPlainObject(model.outputs) || Object.keys(model.outputs).length === 0) {
            errors.push({code: 'MISSING_AST_OUTPUTS', field: 'model.outputs', message: 'expr-ast model requires a non-empty outputs map.'});
            return;
        }
        for (const [pinId, astNode] of Object.entries(model.outputs)) {
            if (!pinSet.has(pinId)) {
                errors.push({code: 'UNKNOWN_MODEL_PIN', field: `model.outputs.${pinId}`, message: `Output pin "${pinId}" does not match any declared pin.`});
            }
            validateExprAstNode(astNode, pinSet, errors, `model.outputs.${pinId}`);
        }
    }
}

// ---------------------------------------------------------------------------
// 1. Schema Validation
// ---------------------------------------------------------------------------

/**
 * Validate a custom component definition object.
 *
 * @param {object} def Custom part definition.
 * @returns {{valid: boolean, errors: Array<{code: string, field: string, message: string}>, warnings: Array<{code: string, field: string, message: string}>}}
 */
export function validateCustomPartDef (def) {
    const errors = [];
    const warnings = [];

    if (!isPlainObject(def)) {
        return {
            valid: false,
            errors: [{code: 'INVALID_DEF', field: '', message: 'Custom part definition must be a plain object.'}],
            warnings
        };
    }

    // id
    if (typeof def.id !== 'string' || !SAFE_SLUG_RE.test(def.id)) {
        errors.push({
            code: 'INVALID_PART_ID',
            field: 'id',
            message: 'Part id must be a safe lowercase slug (a-z, 0-9, -, _), 1-64 chars.'
        });
    }

    // name
    if (typeof def.name !== 'string' || !def.name.trim()) {
        errors.push({
            code: 'INVALID_PART_NAME',
            field: 'name',
            message: 'Part name must be a non-empty string.'
        });
    }

    // category
    if (typeof def.category !== 'string' || !def.category.trim()) {
        errors.push({
            code: 'INVALID_CATEGORY',
            field: 'category',
            message: 'Part category must be a non-empty string.'
        });
    }

    // packageType
    if (typeof def.packageType !== 'string' || !VALID_PACKAGE_TYPES.includes(def.packageType)) {
        errors.push({
            code: 'INVALID_PACKAGE_TYPE',
            field: 'packageType',
            message: `packageType must be one of: ${VALID_PACKAGE_TYPES.join(', ')}.`
        });
    }

    // pins
    const pinSet = new Set();
    if (!Array.isArray(def.pins) || def.pins.length === 0) {
        errors.push({
            code: 'MISSING_PINS',
            field: 'pins',
            message: 'Part must declare at least one pin.'
        });
    } else {
        for (let i = 0; i < def.pins.length; i++) {
            const pin = def.pins[i];
            const path = `pins[${i}]`;
            if (!isPlainObject(pin)) {
                errors.push({code: 'INVALID_PIN', field: path, message: 'Each pin must be an object.'});
                continue;
            }
            if (typeof pin.id !== 'string' || !SAFE_PIN_ID_RE.test(pin.id)) {
                errors.push({
                    code: 'INVALID_PIN_ID',
                    field: `${path}.id`,
                    message: 'Pin id must be a safe identifier (alphanumeric, _, ., -).'
                });
            } else if (pinSet.has(pin.id)) {
                errors.push({
                    code: 'DUPLICATE_PIN_ID',
                    field: `${path}.id`,
                    message: `Duplicate pin id "${pin.id}".`
                });
            } else {
                pinSet.add(pin.id);
            }

            if (typeof pin.role !== 'string' || !VALID_PIN_ROLES.includes(pin.role)) {
                errors.push({
                    code: 'INVALID_PIN_ROLE',
                    field: `${path}.role`,
                    message: `Pin "${pin.id || i}" has invalid role "${pin.role}". Valid roles: ${VALID_PIN_ROLES.join(', ')}.`
                });
            }

            if (typeof pin.x !== 'number' || !Number.isFinite(pin.x)) {
                errors.push({
                    code: 'INVALID_PIN_COORD',
                    field: `${path}.x`,
                    message: `Pin "${pin.id || i}" requires a finite numeric x coordinate.`
                });
            }
            if (typeof pin.y !== 'number' || !Number.isFinite(pin.y)) {
                errors.push({
                    code: 'INVALID_PIN_COORD',
                    field: `${path}.y`,
                    message: `Pin "${pin.id || i}" requires a finite numeric y coordinate.`
                });
            }
        }
    }

    // model
    if (!isPlainObject(def.model)) {
        errors.push({
            code: 'MISSING_MODEL',
            field: 'model',
            message: 'Part must define a simulation model ("spice-subckt" or "behavioral").'
        });
    } else if (!VALID_MODEL_KINDS.includes(def.model.kind)) {
        errors.push({
            code: 'UNSAFE_OR_INVALID_MODEL_KIND',
            field: 'model.kind',
            message: `Unsupported or unsafe model kind "${def.model.kind}". Allowed kinds: ${VALID_MODEL_KINDS.join(', ')}.`
        });
    } else if (def.model.kind === 'spice-subckt') {
        const parsed = parseSpiceSubcktBlock(def.model.subckt);
        if (!parsed.ok) {
            errors.push({
                code: parsed.code,
                field: 'model.subckt',
                message: parsed.message
            });
        } else if (Array.isArray(def.pins) && parsed.pins.length !== def.pins.length) {
            errors.push({
                code: 'SUBCKT_PIN_COUNT_MISMATCH',
                field: 'model.subckt',
                message: `.subckt "${parsed.name}" declares ${parsed.pins.length} pin(s) (${parsed.pins.join(', ')}), expected ${def.pins.length} to match part pins.`
            });
        }
    } else if (def.model.kind === 'behavioral') {
        // Reject any legacy/unsafe executable string fields explicitly.
        if ('code' in def.model || 'script' in def.model || 'fn' in def.model) {
            errors.push({
                code: 'UNSAFE_BEHAVIORAL_SCRIPT',
                field: 'model',
                message: 'Arbitrary script/code fields are forbidden in behavioral models; use declarative modes or expr-ast.'
            });
        } else {
            validateBehavioralModel(def.model, pinSet, errors);
        }
    }

    // Advisory warning if pins are not on the 10px breadboard pitch.
    if (Array.isArray(def.pins)) {
        for (const pin of def.pins) {
            if (isPlainObject(pin) && Number.isFinite(pin.x) && Number.isFinite(pin.y)) {
                if (pin.x % BREADBOARD_PITCH_PX !== 0 || pin.y % BREADBOARD_PITCH_PX !== 0) {
                    warnings.push({
                        code: 'PIN_OFF_GRID',
                        field: `pins.${pin.id}`,
                        message: `Pin "${pin.id}" at (${pin.x}, ${pin.y}) is off the ${BREADBOARD_PITCH_PX}px breadboard pitch and will be snapped in SVG.`
                    });
                }
            }
        }
    }

    return {
        valid: errors.length === 0,
        errors,
        warnings
    };
}

// ---------------------------------------------------------------------------
// 2. Deterministic SVG Footprint Generator
// ---------------------------------------------------------------------------

/**
 * Generate a clean, deterministic, XSS-safe SVG footprint for a custom part.
 *
 * @param {object} def Validated custom part definition.
 * @param {object} [options] Optional rendering parameters.
 * @param {number} [options.pitch=10] Breadboard grid pitch in px.
 * @returns {string} Complete `<svg ...>...</svg>` markup.
 */
export function generatePartFootprintSvg (def, options = {}) {
    const check = validateCustomPartDef(def);
    if (!check.valid) {
        throw new Error(`Cannot generate SVG for invalid custom part: ${check.errors.map(e => e.message).join('; ')}`);
    }

    const pitch = Number.isFinite(Number(options.pitch)) && Number(options.pitch) > 0
        ? Number(options.pitch)
        : BREADBOARD_PITCH_PX;

    const style = PACKAGE_BODY_STYLES[def.packageType] || PACKAGE_BODY_STYLES.custom;
    const snappedPins = def.pins.map((pin, index) => ({
        index,
        id: pin.id,
        label: pin.label || pin.id,
        role: pin.role,
        x: snapToGrid(pin.x, pitch),
        y: snapToGrid(pin.y, pitch),
        color: PIN_ROLE_COLORS[pin.role] || PIN_ROLE_COLORS.passive
    }));

    const xs = snappedPins.map(p => p.x);
    const ys = snappedPins.map(p => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const padX = Math.max(24, pitch * 2);
    const padY = Math.max(20, pitch * 2);
    const bodyX = minX - padX;
    const bodyY = minY - padY;
    const bodyW = Math.max(60, (maxX - minX) + padX * 2);
    const bodyH = Math.max(40, (maxY - minY) + padY * 2);

    const margin = 16;
    const vbX = bodyX - margin;
    const vbY = bodyY - margin;
    const vbW = bodyW + margin * 2;
    const vbH = bodyH + margin * 2;

    const firstPin = snappedPins[0];
    const centerX = bodyX + bodyW / 2;
    const centerY = bodyY + bodyH / 2;

    // Pin-1 orientation marker: DIP uses a top notch + dot; other packages use a pin-1 dot.
    const pin1Markers = [];
    if (def.packageType === 'dip') {
        const notchR = 5;
        pin1Markers.push(
            `<path class="cw-part-notch" d="M ${centerX - notchR} ${bodyY} A ${notchR} ${notchR} 0 0 0 ${centerX + notchR} ${bodyY}" fill="none" stroke="${style.text}" stroke-width="1.5" />`
        );
    }
    const dotX = bodyX + 8;
    const dotY = firstPin.y <= centerY ? bodyY + 8 : bodyY + bodyH - 8;
    pin1Markers.push(
        `<circle class="cw-pin1-dot" cx="${dotX}" cy="${dotY}" r="2.5" fill="${style.text}" />`
    );

    const pinElements = snappedPins.map(pin => {
        const isLeft = pin.x <= centerX;
        const labelOffsetX = isLeft ? 8 : -8;
        const textAnchor = isLeft ? 'start' : 'end';
        const leadShape = def.packageType === 'smd'
            ? `<rect x="${pin.x - 4}" y="${pin.y - 2}" width="8" height="4" rx="1" fill="${pin.color}" stroke="#ffffff" stroke-width="0.75" />`
            : `<circle cx="${pin.x}" cy="${pin.y}" r="3.5" fill="${pin.color}" stroke="#ffffff" stroke-width="1" />`;

        return [
            `  <g class="cw-pin" data-pin-id="${escapeXml(pin.id)}" data-pin-role="${escapeXml(pin.role)}">`,
            `    ${leadShape}`,
            `    <text x="${pin.x + labelOffsetX}" y="${pin.y + 3}" font-family="monospace" font-size="8" fill="${style.text}" text-anchor="${textAnchor}">${escapeXml(pin.label)}</text>`,
            '  </g>'
        ].join('\n');
    });

    return [
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" width="${vbW}" height="${vbH}" data-part-id="${escapeXml(def.id)}" data-package-type="${escapeXml(def.packageType)}" data-grid-pitch="${pitch}">`,
        `  <title>${escapeXml(def.name)}</title>`,
        `  <rect class="cw-part-body" x="${bodyX}" y="${bodyY}" width="${bodyW}" height="${bodyH}" rx="${style.cornerRadius}" fill="${style.fill}" stroke="${style.stroke}" stroke-width="1.5" />`,
        ...pin1Markers.map(m => `  ${m}`),
        `  <text class="cw-part-title" x="${centerX}" y="${bodyY + 12}" font-family="sans-serif" font-size="9" font-weight="bold" fill="${style.text}" text-anchor="middle">${escapeXml(def.name)}</text>`,
        ...pinElements,
        '</svg>'
    ].join('\n');
}

// ---------------------------------------------------------------------------
// 3. CSP-Safe Declarative Behavioral Evaluator (Zero dynamic code execution)
// ---------------------------------------------------------------------------

function clampVoltage (value, minV, maxV) {
    let out = Number(value);
    if (!Number.isFinite(out)) out = 0;
    if (typeof minV === 'number' && Number.isFinite(minV)) out = Math.max(minV, out);
    if (typeof maxV === 'number' && Number.isFinite(maxV)) out = Math.min(maxV, out);
    return out;
}

function evalExprAstNode (node, pinVoltages, state) {
    switch (node.op) {
    case 'const':
        return node.value;
    case 'pin': {
        const v = pinVoltages[node.id];
        return typeof v === 'number' && Number.isFinite(v) ? v : (Number(node.default) || 0);
    }
    case 'state': {
        const v = state[node.key];
        return typeof v === 'number' && Number.isFinite(v) ? v : (Number(node.default) || 0);
    }
    case 'neg':
        return -evalExprAstNode(node.arg, pinVoltages, state);
    case 'abs':
        return Math.abs(evalExprAstNode(node.arg, pinVoltages, state));
    case 'clamp':
        return clampVoltage(evalExprAstNode(node.arg, pinVoltages, state), node.min, node.max);
    case 'add':
        return node.args.reduce((acc, a) => acc + evalExprAstNode(a, pinVoltages, state), 0);
    case 'sub': {
        let acc = evalExprAstNode(node.args[0], pinVoltages, state);
        for (let i = 1; i < node.args.length; i++) acc -= evalExprAstNode(node.args[i], pinVoltages, state);
        return acc;
    }
    case 'mul':
        return node.args.reduce((acc, a) => acc * evalExprAstNode(a, pinVoltages, state), 1);
    case 'div': {
        let acc = evalExprAstNode(node.args[0], pinVoltages, state);
        for (let i = 1; i < node.args.length; i++) {
            const denom = evalExprAstNode(node.args[i], pinVoltages, state);
            acc = denom === 0 ? 0 : acc / denom;
        }
        return acc;
    }
    case 'min':
        return Math.min(...node.args.map(a => evalExprAstNode(a, pinVoltages, state)));
    case 'max':
        return Math.max(...node.args.map(a => evalExprAstNode(a, pinVoltages, state)));
    case 'if': {
        const left = evalExprAstNode(node.cond.left, pinVoltages, state);
        const right = evalExprAstNode(node.cond.right, pinVoltages, state);
        let condResult = false;
        if (node.cond.op === 'lt') condResult = left < right;
        else if (node.cond.op === 'lte') condResult = left <= right;
        else if (node.cond.op === 'gt') condResult = left > right;
        else if (node.cond.op === 'gte') condResult = left >= right;
        else if (node.cond.op === 'eq') condResult = left === right;
        return condResult
            ? evalExprAstNode(node.then, pinVoltages, state)
            : evalExprAstNode(node.else, pinVoltages, state);
    }
    default:
        throw new Error(`Unsupported AST op: ${node.op}`);
    }
}

function resolveRail (model, pinVoltages, pinKey, valueKey, fallback) {
    if (typeof model[pinKey] === 'string' && typeof pinVoltages[model[pinKey]] === 'number' && Number.isFinite(pinVoltages[model[pinKey]])) {
        return pinVoltages[model[pinKey]];
    }
    if (typeof model[valueKey] === 'number' && Number.isFinite(model[valueKey])) {
        return model[valueKey];
    }
    return fallback;
}

/**
 * Deterministically evaluate a custom part's declarative behavioral model.
 *
 * @param {object} def Custom part definition with `model.kind === 'behavioral'`.
 * @param {Record<string, number>} pinVoltages Input pin voltage map (not mutated).
 * @param {Record<string, any>} [state={}] Optional prior state for stateful modes (e.g. hysteresis).
 * @returns {{pinVoltages: Record<string, number>, state: Record<string, any>}}
 */
export function evaluateBehavioralModel (def, pinVoltages = {}, state = {}) {
    const check = validateCustomPartDef(def);
    if (!check.valid) {
        throw new Error(`Cannot evaluate invalid custom part: ${check.errors.map(e => e.message).join('; ')}`);
    }
    if (def.model.kind !== 'behavioral') {
        throw new Error(`evaluateBehavioralModel requires model.kind === "behavioral", got "${def.model.kind}".`);
    }

    const model = def.model;
    const inV = isPlainObject(pinVoltages) ? {...pinVoltages} : {};
    const nextV = {...inV};
    const nextState = isPlainObject(state) ? {...state} : {};

    if (model.mode === 'linear') {
        const x = Number(inV[model.inputPin]) || 0;
        const gain = typeof model.gain === 'number' ? model.gain : 1;
        const offset = typeof model.offset === 'number' ? model.offset : 0;
        const minV = resolveRail(model, inV, 'gndPin', 'vMin', undefined);
        const maxV = resolveRail(model, inV, 'vccPin', 'vMax', undefined);
        nextV[model.outputPin] = clampVoltage(x * gain + offset, minV, maxV);
        return {pinVoltages: nextV, state: nextState};
    }

    if (model.mode === 'piecewise-linear') {
        const x = Number(inV[model.inputPin]) || 0;
        const pts = model.points;
        let y;
        if (x <= pts[0][0]) {
            y = pts[0][1];
        } else if (x >= pts[pts.length - 1][0]) {
            y = pts[pts.length - 1][1];
        } else {
            for (let i = 0; i < pts.length - 1; i++) {
                const [x0, y0] = pts[i];
                const [x1, y1] = pts[i + 1];
                if (x >= x0 && x <= x1) {
                    const span = x1 - x0;
                    const t = span === 0 ? 0 : (x - x0) / span;
                    y = y0 + t * (y1 - y0);
                    break;
                }
            }
        }
        nextV[model.outputPin] = y;
        return {pinVoltages: nextV, state: nextState};
    }

    if (model.mode === 'comparator') {
        const x = Number(inV[model.inputPin]) || 0;
        const highV = resolveRail(model, inV, 'vccPin', 'highVoltage', 5);
        const lowV = resolveRail(model, inV, 'gndPin', 'lowVoltage', 0);
        const halfHyst = (Number(model.hysteresis) || 0) / 2;
        const prevHigh = Boolean(nextState.comparatorHigh);
        let isHigh = prevHigh;
        if (x >= model.threshold + halfHyst) isHigh = true;
        else if (x <= model.threshold - halfHyst) isHigh = false;
        nextState.comparatorHigh = isHigh;
        const active = model.invert ? !isHigh : isHigh;
        nextV[model.outputPin] = active ? highV : lowV;
        return {pinVoltages: nextV, state: nextState};
    }

    if (model.mode === 'window-comparator') {
        const x = Number(inV[model.inputPin]) || 0;
        const highV = resolveRail(model, inV, 'vccPin', 'highVoltage', 5);
        const lowV = resolveRail(model, inV, 'gndPin', 'lowVoltage', 0);
        const inWindow = x >= model.lowThreshold && x <= model.highThreshold;
        const active = model.invert ? !inWindow : inWindow;
        nextState.inWindow = inWindow;
        nextV[model.outputPin] = active ? highV : lowV;
        return {pinVoltages: nextV, state: nextState};
    }

    if (model.mode === 'pull') {
        const existing = inV[model.outputPin];
        if (typeof existing === 'number' && Number.isFinite(existing)) {
            nextV[model.outputPin] = existing;
        } else {
            const rail = model.direction === 'up'
                ? resolveRail(model, inV, 'vccPin', 'railVoltage', 5)
                : resolveRail(model, inV, 'gndPin', 'railVoltage', 0);
            nextV[model.outputPin] = rail;
        }
        return {pinVoltages: nextV, state: nextState};
    }

    if (model.mode === 'expr-ast') {
        for (const [pinId, astNode] of Object.entries(model.outputs)) {
            nextV[pinId] = evalExprAstNode(astNode, inV, nextState);
        }
        return {pinVoltages: nextV, state: nextState};
    }

    throw new Error(`Unsupported behavioral model mode: ${model.mode}`);
}

// ---------------------------------------------------------------------------
// 4. SPICE `.subckt` Builder & Normalizer
// ---------------------------------------------------------------------------

/**
 * Emit or normalize a valid SPICE3 `.subckt` block whose pin ordering matches
 * `def.pins`.
 *
 * @param {object} def Validated custom part definition.
 * @returns {string} SPICE3 `.subckt ... .ends` netlist block.
 */
export function buildSpiceSubcktFromPart (def) {
    const check = validateCustomPartDef(def);
    if (!check.valid) {
        throw new Error(`Cannot build SPICE .subckt for invalid custom part: ${check.errors.map(e => e.message).join('; ')}`);
    }

    const pinIds = def.pins.map(p => p.id);

    if (def.model.kind === 'spice-subckt') {
        const parsed = parseSpiceSubcktBlock(def.model.subckt);
        const subcktName = sanitizeSubcktName(parsed.name || def.id);
        // Remap formal pin tokens if they differ in casing/naming while preserving order.
        const pinMap = new Map();
        for (let i = 0; i < parsed.pins.length; i++) {
            if (parsed.pins[i] !== pinIds[i]) {
                pinMap.set(parsed.pins[i], pinIds[i]);
            }
        }
        const normalizedBody = parsed.bodyLines.map(line => {
            if (pinMap.size === 0 || line.startsWith('*') || line.startsWith('.')) {
                return line.trim();
            }
            const tokens = line.trim().split(/\s+/);
            return tokens.map((tok, idx) => (idx === 0 ? tok : (pinMap.get(tok) || tok))).join(' ');
        });

        return [
            `.subckt ${subcktName} ${pinIds.join(' ')}`,
            ...normalizedBody,
            `.ends ${subcktName}`
        ].join('\n');
    }

    // Behavioral model -> emit an equivalent SPICE3 behavioral subcircuit wrapper.
    const subcktName = sanitizeSubcktName(def.id);
    const model = def.model;
    const refGnd = def.pins.find(p => p.role === 'gnd')?.id || '0';
    const body = [`* Auto-generated SPICE wrapper for behavioral model (${model.mode})`];

    if (model.mode === 'linear') {
        const gain = typeof model.gain === 'number' ? model.gain : 1;
        const offset = typeof model.offset === 'number' ? model.offset : 0;
        body.push(`B_OUT ${model.outputPin} ${refGnd} V = (${gain}) * V(${model.inputPin}, ${refGnd}) + (${offset})`);
    } else if (model.mode === 'piecewise-linear') {
        const tablePairs = model.points.map(([x, y]) => `${x},${y}`).join(' ');
        body.push(`B_OUT ${model.outputPin} ${refGnd} V = table(V(${model.inputPin}, ${refGnd}), ${tablePairs})`);
    } else if (model.mode === 'comparator') {
        const highV = typeof model.highVoltage === 'number' ? model.highVoltage : 5;
        const lowV = typeof model.lowVoltage === 'number' ? model.lowVoltage : 0;
        const outHi = model.invert ? lowV : highV;
        const outLo = model.invert ? highV : lowV;
        body.push(`B_OUT ${model.outputPin} ${refGnd} V = V(${model.inputPin}, ${refGnd}) >= ${model.threshold} ? ${outHi} : ${outLo}`);
    } else if (model.mode === 'window-comparator') {
        const highV = typeof model.highVoltage === 'number' ? model.highVoltage : 5;
        const lowV = typeof model.lowVoltage === 'number' ? model.lowVoltage : 0;
        const outHi = model.invert ? lowV : highV;
        const outLo = model.invert ? highV : lowV;
        body.push(`B_OUT ${model.outputPin} ${refGnd} V = (V(${model.inputPin}, ${refGnd}) >= ${model.lowThreshold} && V(${model.inputPin}, ${refGnd}) <= ${model.highThreshold}) ? ${outHi} : ${outLo}`);
    } else if (model.mode === 'pull') {
        const rVal = Number(model.resistance) || 10000;
        const railPin = model.direction === 'up'
            ? (def.pins.find(p => p.role === 'power')?.id || 'VCC')
            : refGnd;
        body.push(`R_PULL ${model.outputPin} ${railPin} ${rVal}`);
    } else {
        body.push(`* Behavioral expr-ast outputs: ${Object.keys(model.outputs || {}).join(', ')}`);
        for (const pinId of Object.keys(model.outputs || {})) {
            body.push(`R_HOLD_${sanitizeSubcktName(pinId)} ${pinId} ${refGnd} 1e6`);
        }
    }

    return [
        `.subckt ${subcktName} ${pinIds.join(' ')}`,
        ...body,
        `.ends ${subcktName}`
    ].join('\n');
}

// ---------------------------------------------------------------------------
// 5. `.sb3` `project.json` Serialization & Round-Trip
// ---------------------------------------------------------------------------

function cloneJsonSafe (value) {
    return JSON.parse(JSON.stringify(value));
}

/**
 * Serialize validated custom part definitions into a versioned
 * `crispwrightCustomParts` extension block inside a `.sb3` `project.json` object.
 *
 * @param {Array<object>} parts Array of custom part definitions.
 * @param {object} [baseProjectJson=null] Optional existing `.sb3` `project.json` to extend without mutating.
 * @returns {object} `.sb3` `project.json` object with `crispwrightCustomParts` embedded.
 */
export function serializeCustomPartsForSb3 (parts, baseProjectJson = null) {
    if (!Array.isArray(parts)) {
        throw new Error('serializeCustomPartsForSb3 expects an array of custom part definitions.');
    }

    const seenIds = new Set();
    const serializedParts = parts.map((part, idx) => {
        const check = validateCustomPartDef(part);
        if (!check.valid) {
            throw new Error(`Custom part at index ${idx} failed validation: ${check.errors.map(e => e.message).join('; ')}`);
        }
        if (seenIds.has(part.id)) {
            throw new Error(`Duplicate custom part id "${part.id}" in .sb3 export.`);
        }
        seenIds.add(part.id);

        const copy = cloneJsonSafe(part);
        if (typeof copy.svgFootprint !== 'string' || !copy.svgFootprint.trim()) {
            copy.svgFootprint = generatePartFootprintSvg(copy);
        }
        return copy;
    });

    const base = isPlainObject(baseProjectJson) ? cloneJsonSafe(baseProjectJson) : {};
    base[CUSTOM_PARTS_SB3_KEY] = {
        schemaVersion: CUSTOM_PARTS_SCHEMA_VERSION,
        parts: serializedParts
    };
    return base;
}

/**
 * Deserialize and validate custom part definitions from a `.sb3` `project.json`
 * object (or JSON string).
 *
 * @param {object|string} sb3Json Parsed `project.json` object or JSON text.
 * @returns {{valid: boolean, schemaVersion: number, parts: Array<object>, errors: Array<{code: string, field: string, message: string}>}}
 */
export function deserializeCustomPartsFromSb3 (sb3Json) {
    let parsed = sb3Json;
    if (typeof sb3Json === 'string') {
        try {
            parsed = JSON.parse(sb3Json);
        } catch (err) {
            return {
                valid: false,
                schemaVersion: CUSTOM_PARTS_SCHEMA_VERSION,
                parts: [],
                errors: [{code: 'INVALID_JSON', field: '', message: `Failed to parse .sb3 project.json: ${err.message}`}]
            };
        }
    }

    if (!isPlainObject(parsed)) {
        return {
            valid: false,
            schemaVersion: CUSTOM_PARTS_SCHEMA_VERSION,
            parts: [],
            errors: [{code: 'INVALID_SB3_OBJECT', field: '', message: 'Expected a .sb3 project.json object.'}]
        };
    }

    const block = parsed[CUSTOM_PARTS_SB3_KEY];
    if (block === undefined || block === null) {
        return {
            valid: true,
            schemaVersion: CUSTOM_PARTS_SCHEMA_VERSION,
            parts: [],
            errors: []
        };
    }

    if (!isPlainObject(block)) {
        return {
            valid: false,
            schemaVersion: CUSTOM_PARTS_SCHEMA_VERSION,
            parts: [],
            errors: [{code: 'INVALID_EXTENSION_BLOCK', field: CUSTOM_PARTS_SB3_KEY, message: `${CUSTOM_PARTS_SB3_KEY} must be an object.`}]
        };
    }

    if (block.schemaVersion !== CUSTOM_PARTS_SCHEMA_VERSION) {
        return {
            valid: false,
            schemaVersion: Number(block.schemaVersion) || 0,
            parts: [],
            errors: [{
                code: 'UNSUPPORTED_SCHEMA_VERSION',
                field: `${CUSTOM_PARTS_SB3_KEY}.schemaVersion`,
                message: `Unsupported ${CUSTOM_PARTS_SB3_KEY} schemaVersion "${block.schemaVersion}" (expected ${CUSTOM_PARTS_SCHEMA_VERSION}).`
            }]
        };
    }

    if (!Array.isArray(block.parts)) {
        return {
            valid: false,
            schemaVersion: block.schemaVersion,
            parts: [],
            errors: [{code: 'INVALID_PARTS_LIST', field: `${CUSTOM_PARTS_SB3_KEY}.parts`, message: 'parts must be an array.'}]
        };
    }

    const errors = [];
    const parts = [];
    const seenIds = new Set();

    for (let i = 0; i < block.parts.length; i++) {
        const rawPart = block.parts[i];
        const check = validateCustomPartDef(rawPart);
        if (!check.valid) {
            for (const err of check.errors) {
                errors.push({
                    code: err.code,
                    field: `${CUSTOM_PARTS_SB3_KEY}.parts[${i}].${err.field}`,
                    message: err.message
                });
            }
            continue;
        }
        if (seenIds.has(rawPart.id)) {
            errors.push({
                code: 'DUPLICATE_PART_ID',
                field: `${CUSTOM_PARTS_SB3_KEY}.parts[${i}].id`,
                message: `Duplicate custom part id "${rawPart.id}".`
            });
            continue;
        }
        seenIds.add(rawPart.id);
        parts.push(cloneJsonSafe(rawPart));
    }

    return {
        valid: errors.length === 0,
        schemaVersion: block.schemaVersion,
        parts,
        errors
    };
}

// ---------------------------------------------------------------------------
// 6. Bilingual EN/DE Preset Templates
// ---------------------------------------------------------------------------

export const PRESET_CUSTOM_PART_TEMPLATES = Object.freeze([
    Object.freeze({
        id: 'voltage-divider-sensor',
        name: 'Voltage Divider Sensor',
        category: 'sensor',
        packageType: 'sensor',
        description: Object.freeze({
            en: 'Resistive 10k/10k voltage divider sensor module with analog output scaled to half the supply rail.',
            de: 'Resistives 10k/10k-Spannungsteiler-Sensormodul mit Analogausgang auf halber Versorgungsspannung.'
        }),
        pins: Object.freeze([
            Object.freeze({id: 'VCC', label: 'VCC', role: 'power', x: 0, y: 0}),
            Object.freeze({id: 'OUT', label: 'OUT', role: 'analog', x: 0, y: 10}),
            Object.freeze({id: 'GND', label: 'GND', role: 'gnd', x: 0, y: 20})
        ]),
        model: Object.freeze({
            kind: 'spice-subckt',
            subckt: [
                '.subckt VOLTAGE_DIVIDER_SENSOR VCC OUT GND',
                'R_TOP VCC OUT 10k',
                'R_BOT OUT GND 10k',
                '.ends VOLTAGE_DIVIDER_SENSOR'
            ].join('\n')
        })
    }),
    Object.freeze({
        id: 'inverting-opamp-stage',
        name: 'Inverting Op-Amp Stage',
        category: 'analog',
        packageType: 'dip',
        description: Object.freeze({
            en: 'Inverting operational amplifier gain stage (.subckt) with 10k input resistor and 100k feedback resistor (gain -10).',
            de: 'Invertierende Operationsverstärker-Stufe (.subckt) mit 10k-Eingangs- und 100k-Rückkopplungswiderstand (Verstärkung -10).'
        }),
        pins: Object.freeze([
            Object.freeze({id: 'IN', label: 'IN', role: 'analog', x: 0, y: 0}),
            Object.freeze({id: 'GND', label: 'GND', role: 'gnd', x: 0, y: 20}),
            Object.freeze({id: 'OUT', label: 'OUT', role: 'analog', x: 60, y: 0}),
            Object.freeze({id: 'VCC', label: 'VCC', role: 'power', x: 60, y: 20})
        ]),
        model: Object.freeze({
            kind: 'spice-subckt',
            subckt: [
                '.subckt INVERTING_OPAMP_STAGE IN GND OUT VCC',
                'R_IN IN SUM 10k',
                'R_FB SUM OUT 100k',
                'E_AMP OUT GND GND SUM 1e5',
                'R_SUP VCC GND 100k',
                '.ends INVERTING_OPAMP_STAGE'
            ].join('\n')
        })
    }),
    Object.freeze({
        id: 'window-comparator-module',
        name: 'Window Comparator Module',
        category: 'module',
        packageType: 'module',
        description: Object.freeze({
            en: 'Declarative behavioral window comparator outputting logic HIGH when IN stays between 1.5V and 3.5V.',
            de: 'Deklarativer Verhaltens-Fensterkomparator mit HIGH-Pegel, solange IN zwischen 1,5 V und 3,5 V liegt.'
        }),
        pins: Object.freeze([
            Object.freeze({id: 'VCC', label: 'VCC', role: 'power', x: 0, y: 0}),
            Object.freeze({id: 'IN', label: 'IN', role: 'analog', x: 0, y: 10}),
            Object.freeze({id: 'OUT', label: 'OUT', role: 'gpio', x: 60, y: 10}),
            Object.freeze({id: 'GND', label: 'GND', role: 'gnd', x: 0, y: 20})
        ]),
        model: Object.freeze({
            kind: 'behavioral',
            mode: 'window-comparator',
            inputPin: 'IN',
            outputPin: 'OUT',
            vccPin: 'VCC',
            gndPin: 'GND',
            lowThreshold: 1.5,
            highThreshold: 3.5,
            highVoltage: 5,
            lowVoltage: 0
        })
    })
]);
