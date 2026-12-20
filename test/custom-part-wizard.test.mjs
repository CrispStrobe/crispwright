// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import test from 'node:test';
import {
    CUSTOM_PARTS_SCHEMA_VERSION,
    CUSTOM_PARTS_SB3_KEY,
    PIN_ROLE_COLORS,
    PRESET_CUSTOM_PART_TEMPLATES,
    validateCustomPartDef,
    generatePartFootprintSvg,
    evaluateBehavioralModel,
    buildSpiceSubcktFromPart,
    serializeCustomPartsForSb3,
    deserializeCustomPartsFromSb3
} from '../overlay/scratch-gui/src/lib/custom-part-wizard.js';
import {handleMcpRequest} from '../scripts/crispwright-mcp.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

test('PRESET_CUSTOM_PART_TEMPLATES provides 3 valid bilingual EN/DE templates', () => {
    assert.equal(PRESET_CUSTOM_PART_TEMPLATES.length, 3);
    const ids = PRESET_CUSTOM_PART_TEMPLATES.map(t => t.id);
    assert.deepEqual(ids, [
        'voltage-divider-sensor',
        'inverting-opamp-stage',
        'window-comparator-module'
    ]);

    for (const tpl of PRESET_CUSTOM_PART_TEMPLATES) {
        assert.equal(typeof tpl.description?.en, 'string');
        assert.ok(tpl.description.en.length > 10);
        assert.equal(typeof tpl.description?.de, 'string');
        assert.ok(tpl.description.de.length > 10);

        const res = validateCustomPartDef(tpl);
        assert.equal(res.valid, true, `Template ${tpl.id} should be valid: ${JSON.stringify(res.errors)}`);
        assert.equal(res.errors.length, 0);
    }
});

test('validateCustomPartDef rejects duplicate pins, invalid roles, mismatched .subckt pin counts, and unsafe model kinds', () => {
    const base = structuredClone(PRESET_CUSTOM_PART_TEMPLATES[0]);

    // Invalid slug id
    const badId = {...base, id: 'Bad Part ID!'};
    const rId = validateCustomPartDef(badId);
    assert.equal(rId.valid, false);
    assert.ok(rId.errors.some(e => e.code === 'INVALID_PART_ID'));

    // Invalid packageType
    const badPkg = {...base, packageType: 'bga-999'};
    const rPkg = validateCustomPartDef(badPkg);
    assert.equal(rPkg.valid, false);
    assert.ok(rPkg.errors.some(e => e.code === 'INVALID_PACKAGE_TYPE'));

    // Duplicate pin ids
    const dupPins = {
        ...base,
        pins: [
            {id: 'VCC', label: 'VCC', role: 'power', x: 0, y: 0},
            {id: 'VCC', label: 'VCC2', role: 'analog', x: 0, y: 10},
            {id: 'GND', label: 'GND', role: 'gnd', x: 0, y: 20}
        ]
    };
    const rDup = validateCustomPartDef(dupPins);
    assert.equal(rDup.valid, false);
    assert.ok(rDup.errors.some(e => e.code === 'DUPLICATE_PIN_ID'));

    // Invalid pin role
    const badRole = {
        ...base,
        pins: [
            {id: 'VCC', label: 'VCC', role: 'power', x: 0, y: 0},
            {id: 'OUT', label: 'OUT', role: 'quantum', x: 0, y: 10},
            {id: 'GND', label: 'GND', role: 'gnd', x: 0, y: 20}
        ]
    };
    const rRole = validateCustomPartDef(badRole);
    assert.equal(rRole.valid, false);
    assert.ok(rRole.errors.some(e => e.code === 'INVALID_PIN_ROLE'));

    // Mismatched .subckt pin count (2 pins in .subckt vs 3 pins in part)
    const badPinCount = {
        ...base,
        model: {
            kind: 'spice-subckt',
            subckt: '.subckt ONLY_TWO A B\nR1 A B 10k\n.ends ONLY_TWO'
        }
    };
    const rCount = validateCustomPartDef(badPinCount);
    assert.equal(rCount.valid, false);
    assert.ok(rCount.errors.some(e => e.code === 'SUBCKT_PIN_COUNT_MISMATCH'));

    // Unclosed .subckt
    const unclosed = {
        ...base,
        model: {
            kind: 'spice-subckt',
            subckt: '.subckt OPEN_ONE VCC OUT GND\nR1 VCC OUT 10k'
        }
    };
    const rUnclosed = validateCustomPartDef(unclosed);
    assert.equal(rUnclosed.valid, false);
    assert.ok(rUnclosed.errors.some(e => e.code === 'UNCLOSED_SUBCKT'));

    // Unsafe model kind
    const unsafeKind = {
        ...base,
        model: {
            kind: 'js-eval',
            code: 'return 5;'
        }
    };
    const rUnsafe = validateCustomPartDef(unsafeKind);
    assert.equal(rUnsafe.valid, false);
    assert.ok(rUnsafe.errors.some(e => e.code === 'UNSAFE_OR_INVALID_MODEL_KIND'));

    // Behavioral model smuggling a script field
    const smuggledScript = {
        ...base,
        model: {
            kind: 'behavioral',
            mode: 'linear',
            inputPin: 'VCC',
            outputPin: 'OUT',
            script: 'process.exit(1)'
        }
    };
    const rSmuggled = validateCustomPartDef(smuggledScript);
    assert.equal(rSmuggled.valid, false);
    assert.ok(rSmuggled.errors.some(e => e.code === 'UNSAFE_BEHAVIORAL_SCRIPT'));
});

test('generatePartFootprintSvg produces deterministic valid SVG with pin-1 marker, role colors, and all pin ids/labels', () => {
    for (const tpl of PRESET_CUSTOM_PART_TEMPLATES) {
        const svg1 = generatePartFootprintSvg(tpl);
        const svg2 = generatePartFootprintSvg(tpl);
        assert.equal(svg1, svg2, 'SVG output must be deterministic');
        assert.ok(svg1.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
        assert.ok(svg1.trim().endsWith('</svg>'));
        assert.ok(svg1.includes('class="cw-pin1-dot"'));
        assert.ok(svg1.includes(`data-part-id="${tpl.id}"`));

        if (tpl.packageType === 'dip') {
            assert.ok(svg1.includes('class="cw-part-notch"'), 'DIP package should include pin-1 notch');
        }

        for (const pin of tpl.pins) {
            assert.ok(svg1.includes(`data-pin-id="${pin.id}"`), `Missing pin id ${pin.id}`);
            assert.ok(svg1.includes(`>${pin.label}<`), `Missing pin label ${pin.label}`);
            assert.ok(svg1.includes(PIN_ROLE_COLORS[pin.role]), `Missing role color for ${pin.role}`);
        }
    }

    // XSS escaping check
    const xssPart = {
        ...structuredClone(PRESET_CUSTOM_PART_TEMPLATES[0]),
        name: '<script>alert(1)</script>',
        pins: [
            {id: 'VCC', label: 'V<CC>', role: 'power', x: 0, y: 0},
            {id: 'OUT', label: 'OUT&1', role: 'analog', x: 0, y: 10},
            {id: 'GND', label: 'GND', role: 'gnd', x: 0, y: 20}
        ]
    };
    const safeSvg = generatePartFootprintSvg(xssPart);
    assert.ok(!safeSvg.includes('<script>'));
    assert.ok(safeSvg.includes('&lt;script&gt;'));
    assert.ok(safeSvg.includes('V&lt;CC&gt;'));
    assert.ok(safeSvg.includes('OUT&amp;1'));
});

test('evaluateBehavioralModel evaluates window-comparator, hysteresis comparator, PWL, linear, pull, and expr-ast deterministically without dynamic code execution', () => {
    // Verify custom-part-wizard.js has no eval() or new Function()
    const src = readFileSync(resolve(ROOT, 'overlay/scratch-gui/src/lib/custom-part-wizard.js'), 'utf8');
    assert.equal(/\beval\s*\(/.test(src), false, 'custom-part-wizard.js must not call eval()');
    assert.equal(/\bnew\s+Function\b/.test(src), false, 'custom-part-wizard.js must not call new Function()');

    // 1. Window comparator template
    const winComp = PRESET_CUSTOM_PART_TEMPLATES[2];
    assert.equal(evaluateBehavioralModel(winComp, {VCC: 5, GND: 0, IN: 1.0}).pinVoltages.OUT, 0);
    assert.equal(evaluateBehavioralModel(winComp, {VCC: 5, GND: 0, IN: 2.5}).pinVoltages.OUT, 5);
    assert.equal(evaluateBehavioralModel(winComp, {VCC: 5, GND: 0, IN: 4.2}).pinVoltages.OUT, 0);

    // 2. Hysteresis comparator (Schmitt trigger)
    const schmitt = {
        id: 'schmitt-trigger',
        name: 'Schmitt Trigger',
        category: 'logic',
        packageType: 'smd',
        pins: [
            {id: 'IN', label: 'IN', role: 'analog', x: 0, y: 0},
            {id: 'OUT', label: 'OUT', role: 'gpio', x: 40, y: 0},
            {id: 'GND', label: 'GND', role: 'gnd', x: 0, y: 10}
        ],
        model: {
            kind: 'behavioral',
            mode: 'comparator',
            inputPin: 'IN',
            outputPin: 'OUT',
            threshold: 2.5,
            hysteresis: 1.0,
            highVoltage: 3.3,
            lowVoltage: 0
        }
    };
    const s1 = evaluateBehavioralModel(schmitt, {IN: 3.1}, {});
    assert.equal(s1.pinVoltages.OUT, 3.3);
    // Inside hysteresis band (2.0..3.0), retains HIGH state
    const s2 = evaluateBehavioralModel(schmitt, {IN: 2.2}, s1.state);
    assert.equal(s2.pinVoltages.OUT, 3.3);
    // Drops below 2.0 -> flips LOW
    const s3 = evaluateBehavioralModel(schmitt, {IN: 1.9}, s2.state);
    assert.equal(s3.pinVoltages.OUT, 0);

    // 3. Piecewise-linear transfer table
    const pwlSensor = {
        id: 'ntc-linearizer',
        name: 'NTC Linearizer',
        category: 'sensor',
        packageType: 'sensor',
        pins: [
            {id: 'IN', label: 'IN', role: 'analog', x: 0, y: 0},
            {id: 'OUT', label: 'OUT', role: 'analog', x: 40, y: 0}
        ],
        model: {
            kind: 'behavioral',
            mode: 'piecewise-linear',
            inputPin: 'IN',
            outputPin: 'OUT',
            points: [[0, 0.5], [2, 2.5], [5, 4.0]]
        }
    };
    assert.equal(evaluateBehavioralModel(pwlSensor, {IN: -1}).pinVoltages.OUT, 0.5);
    assert.equal(evaluateBehavioralModel(pwlSensor, {IN: 1}).pinVoltages.OUT, 1.5);
    assert.equal(evaluateBehavioralModel(pwlSensor, {IN: 3.5}).pinVoltages.OUT, 3.25);
    assert.equal(evaluateBehavioralModel(pwlSensor, {IN: 6}).pinVoltages.OUT, 4.0);

    // 4. Linear gain + offset with rail clamping
    const amp = {
        id: 'amp-2x',
        name: '2x Buffer Amp',
        category: 'analog',
        packageType: 'custom',
        pins: [
            {id: 'IN', label: 'IN', role: 'analog', x: 0, y: 0},
            {id: 'OUT', label: 'OUT', role: 'analog', x: 40, y: 0}
        ],
        model: {
            kind: 'behavioral',
            mode: 'linear',
            inputPin: 'IN',
            outputPin: 'OUT',
            gain: 2,
            offset: 0.5,
            vMin: 0,
            vMax: 3.3
        }
    };
    assert.equal(evaluateBehavioralModel(amp, {IN: 1.0}).pinVoltages.OUT, 2.5);
    assert.equal(evaluateBehavioralModel(amp, {IN: 2.0}).pinVoltages.OUT, 3.3);

    // 5. Pull-up resistor
    const pullUp = {
        id: 'pullup-10k',
        name: '10k Pull-Up',
        category: 'passive',
        packageType: 'smd',
        pins: [
            {id: 'VCC', label: 'VCC', role: 'power', x: 0, y: 0},
            {id: 'SIG', label: 'SIG', role: 'gpio', x: 20, y: 0}
        ],
        model: {
            kind: 'behavioral',
            mode: 'pull',
            outputPin: 'SIG',
            vccPin: 'VCC',
            direction: 'up',
            resistance: 10000
        }
    };
    assert.equal(evaluateBehavioralModel(pullUp, {VCC: 3.3}).pinVoltages.SIG, 3.3);
    assert.equal(evaluateBehavioralModel(pullUp, {VCC: 3.3, SIG: 0}).pinVoltages.SIG, 0);

    // 6. Safe expr-ast
    const astPart = {
        id: 'diff-clamp',
        name: 'Differential Clamp',
        category: 'analog',
        packageType: 'custom',
        pins: [
            {id: 'A', label: 'A', role: 'analog', x: 0, y: 0},
            {id: 'B', label: 'B', role: 'analog', x: 0, y: 10},
            {id: 'OUT', label: 'OUT', role: 'analog', x: 40, y: 0}
        ],
        model: {
            kind: 'behavioral',
            mode: 'expr-ast',
            outputs: {
                OUT: {
                    op: 'clamp',
                    min: 0,
                    max: 5,
                    arg: {
                        op: 'mul',
                        args: [
                            {op: 'sub', args: [{op: 'pin', id: 'A'}, {op: 'pin', id: 'B'}]},
                            {op: 'const', value: 2}
                        ]
                    }
                }
            }
        }
    };
    assert.equal(evaluateBehavioralModel(astPart, {A: 3.0, B: 1.5}).pinVoltages.OUT, 3.0);
    assert.equal(evaluateBehavioralModel(astPart, {A: 1.0, B: 2.0}).pinVoltages.OUT, 0);
});

test('buildSpiceSubcktFromPart normalizes pin order for spice-subckt and emits valid .subckt for behavioral models', () => {
    const remapped = {
        id: 'custom-divider',
        name: 'Custom Divider',
        category: 'sensor',
        packageType: 'sensor',
        pins: [
            {id: 'VIN', label: 'VIN', role: 'power', x: 0, y: 0},
            {id: 'VMID', label: 'VMID', role: 'analog', x: 0, y: 10},
            {id: 'VGND', label: 'VGND', role: 'gnd', x: 0, y: 20}
        ],
        model: {
            kind: 'spice-subckt',
            subckt: '.subckt DIV_STAGE P1 P2 P3\nR1 P1 P2 10k\nR2 P2 P3 10k\n.ends DIV_STAGE'
        }
    };
    const spice = buildSpiceSubcktFromPart(remapped);
    const lines = spice.split('\n');
    assert.equal(lines[0], '.subckt DIV_STAGE VIN VMID VGND');
    assert.ok(lines.includes('R1 VIN VMID 10k'));
    assert.ok(lines.includes('R2 VMID VGND 10k'));
    assert.equal(lines[lines.length - 1], '.ends DIV_STAGE');

    const behavioralSpice = buildSpiceSubcktFromPart(PRESET_CUSTOM_PART_TEMPLATES[2]);
    assert.ok(behavioralSpice.startsWith('.subckt window_comparator_module VCC IN OUT GND'));
    assert.ok(behavioralSpice.endsWith('.ends window_comparator_module'));
});

test('.sb3 project.json serialization round-trips pins, SVG footprint, and SPICE/behavioral models losslessly', () => {
    const baseProject = {
        targets: [{isStage: true, name: 'Stage', variables: {}, blocks: {}}],
        monitors: [],
        extensions: [],
        meta: {semver: '3.0.0'}
    };

    const embedded = serializeCustomPartsForSb3(PRESET_CUSTOM_PART_TEMPLATES, baseProject);
    assert.equal(embedded[CUSTOM_PARTS_SB3_KEY].schemaVersion, CUSTOM_PARTS_SCHEMA_VERSION);
    assert.equal(embedded.targets.length, 1);

    const jsonText = JSON.stringify(embedded);
    const reparsed = JSON.parse(jsonText);
    const restored = deserializeCustomPartsFromSb3(reparsed);

    assert.equal(restored.valid, true);
    assert.equal(restored.schemaVersion, CUSTOM_PARTS_SCHEMA_VERSION);
    assert.equal(restored.errors.length, 0);
    assert.equal(restored.parts.length, 3);

    for (let i = 0; i < PRESET_CUSTOM_PART_TEMPLATES.length; i++) {
        const orig = PRESET_CUSTOM_PART_TEMPLATES[i];
        const back = restored.parts[i];
        assert.equal(back.id, orig.id);
        assert.deepEqual(back.pins, orig.pins);
        assert.deepEqual(back.model, orig.model);
        assert.equal(back.svgFootprint, generatePartFootprintSvg(orig));
    }

    // Unsupported schema version is rejected cleanly
    const badVersion = deserializeCustomPartsFromSb3({
        [CUSTOM_PARTS_SB3_KEY]: {schemaVersion: 99, parts: []}
    });
    assert.equal(badVersion.valid, false);
    assert.ok(badVersion.errors.some(e => e.code === 'UNSUPPORTED_SCHEMA_VERSION'));
});

test('MCP validate_custom_part tool works end-to-end', () => {
    const list = handleMcpRequest({jsonrpc: '2.0', id: 10, method: 'tools/list'});
    const names = list.result.tools.map(t => t.name);
    assert.ok(names.includes('validate_custom_part'));

    // List templates
    const tplResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 11,
        method: 'tools/call',
        params: {name: 'validate_custom_part', arguments: {listTemplates: true}}
    });
    const tplPayload = JSON.parse(tplResp.result.content[0].text);
    assert.equal(tplPayload.ok, true);
    assert.equal(tplPayload.templates.length, 3);

    // Valid part with SVG + SPICE .subckt
    const validResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 12,
        method: 'tools/call',
        params: {
            name: 'validate_custom_part',
            arguments: {
                part: PRESET_CUSTOM_PART_TEMPLATES[1],
                includeSvg: true,
                includeSubckt: true
            }
        }
    });
    const validPayload = JSON.parse(validResp.result.content[0].text);
    assert.equal(validPayload.ok, true);
    assert.equal(validPayload.valid, true);
    assert.equal(validPayload.svgMimeType, 'image/svg+xml');
    assert.ok(validPayload.svgFootprint.includes('<svg'));
    assert.ok(validPayload.spiceSubckt.includes('.subckt INVERTING_OPAMP_STAGE IN GND OUT VCC'));

    // Invalid part returns structured validation errors
    const invalidResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 13,
        method: 'tools/call',
        params: {
            name: 'validate_custom_part',
            arguments: {
                part: {id: 'bad', name: 'Bad', category: 'custom', packageType: 'dip', pins: [], model: {kind: 'eval'}}
            }
        }
    });
    const invalidPayload = JSON.parse(invalidResp.result.content[0].text);
    assert.equal(invalidPayload.ok, false);
    assert.equal(invalidPayload.valid, false);
    assert.ok(invalidPayload.errors.length >= 2);

    // Missing part argument returns JSON-RPC -32602
    const missingArg = handleMcpRequest({
        jsonrpc: '2.0',
        id: 14,
        method: 'tools/call',
        params: {name: 'validate_custom_part', arguments: {}}
    });
    assert.equal(missingArg.error.code, -32602);
});
