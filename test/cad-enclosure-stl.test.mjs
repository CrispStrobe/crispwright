// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {
    BOARD_PRESETS,
    extractBoardFootprint,
    generateEnclosureMesh,
    validateManifoldMesh,
    serializeAsciiStl,
    serializeBinaryStl,
    exportCircuitEnclosureStl
} from '../overlay/scratch-gui/src/lib/cad-enclosure-stl.js';
import {handleMcpRequest} from '../scripts/crispwright-mcp.mjs';

const SAMPLE_MCU_CIRCUIT = {
    units: 'mm',
    parts: [
        {id: 'mcu1', kind: 'arduino_uno', xMm: 34.3, yMm: 26.7},
        {id: 'usb1', kind: 'usb_b', wall: 'left', xMm: 0, yMm: 38.0, widthMm: 12.5, heightMm: 11.5, zOffsetMm: 0.5},
        {id: 'oled1', kind: 'ssd1306', xMm: 36.0, yMm: 28.0, widthMm: 27.0, depthMm: 15.0},
        {id: 'btn1', kind: 'pushbutton', xMm: 56.0, yMm: 14.0, widthMm: 7.0, depthMm: 7.0},
        {id: 'led1', kind: 'led', xMm: 18.0, yMm: 12.0, widthMm: 5.5, depthMm: 5.5}
    ]
};

test('extractBoardFootprint derives MCU board dimensions, mounting holes, and USB/display/button/LED cutouts', () => {
    const fp = extractBoardFootprint(SAMPLE_MCU_CIRCUIT);
    assert.equal(fp.preset, 'arduino_uno');
    assert.equal(fp.widthMm, BOARD_PRESETS.arduino_uno.widthMm);
    assert.equal(fp.depthMm, BOARD_PRESETS.arduino_uno.depthMm);
    assert.equal(fp.thicknessMm, BOARD_PRESETS.arduino_uno.thicknessMm);
    assert.equal(fp.mountingHoles.length, 4);

    // Explicit USB part suppresses duplicate preset default USB
    const usbCutouts = fp.cutouts.filter(c => c.kind === 'usb');
    assert.equal(usbCutouts.length, 1);
    assert.equal(usbCutouts[0].id, 'usb1');
    assert.equal(usbCutouts[0].face, 'left');
    assert.equal(usbCutouts[0].offsetMm, 38.0);
    assert.equal(usbCutouts[0].widthMm, 12.5);
    assert.equal(usbCutouts[0].heightMm, 11.5);

    const display = fp.cutouts.find(c => c.kind === 'display');
    assert.ok(display);
    assert.equal(display.id, 'oled1');
    assert.equal(display.face, 'top');
    assert.equal(display.xMm, 36.0);
    assert.equal(display.yMm, 28.0);
    assert.equal(display.widthMm, 27.0);
    assert.equal(display.depthMm, 15.0);

    const button = fp.cutouts.find(c => c.kind === 'button');
    assert.ok(button);
    assert.equal(button.id, 'btn1');
    assert.equal(button.face, 'top');
    assert.equal(button.xMm, 56.0);
    assert.equal(button.yMm, 14.0);
    assert.equal(button.widthMm, 7.0);
    assert.equal(button.depthMm, 7.0);

    const led = fp.cutouts.find(c => c.kind === 'led');
    assert.ok(led);
    assert.equal(led.id, 'led1');
});

test('extractBoardFootprint supports Nano, Pico, ESP32, Breadboard, and custom schematic layouts', () => {
    for (const [kind, expectedPreset] of [
        ['arduino_nano', 'arduino_nano'],
        ['pi_pico', 'pi_pico'],
        ['esp32_s3', 'esp32'],
        ['breadboard', 'breadboard']
    ]) {
        const fp = extractBoardFootprint({parts: [{id: 'u1', kind, x: 100, y: 100}]});
        assert.equal(fp.preset, expectedPreset);
        assert.equal(fp.widthMm, BOARD_PRESETS[expectedPreset].widthMm);
        assert.equal(fp.depthMm, BOARD_PRESETS[expectedPreset].depthMm);
        assert.ok(fp.mountingHoles.length >= 4);
    }

    const custom = extractBoardFootprint({
        board: {widthMm: 90, depthMm: 60, thicknessMm: 2.0},
        parts: [
            {id: 'hdr1', kind: 'pin_header', wall: 'right', x: 300, y: 150},
            {id: 'btnA', kind: 'button', x: 150, y: 100}
        ]
    });
    assert.equal(custom.preset, 'custom');
    assert.equal(custom.widthMm, 90);
    assert.equal(custom.depthMm, 60);
    assert.equal(custom.thicknessMm, 2.0);
    assert.equal(custom.cutouts.length, 2);
});

test('generateEnclosureMesh produces strictly watertight 2-manifold mesh for tray and case styles', () => {
    const footprint = extractBoardFootprint(SAMPLE_MCU_CIRCUIT);

    for (const style of ['tray', 'case']) {
        const mesh = generateEnclosureMesh({
            footprint,
            style,
            wallMm: 2.4,
            floorMm: 2.0,
            clearanceMm: 0.6,
            lipHeightMm: 8.0,
            standoffHeightMm: 3.0
        });
        const v = validateManifoldMesh(mesh);

        assert.equal(v.valid, true, `${style} validation failed: ${v.errors.join('; ')}`);
        assert.equal(v.watertight, true);
        assert.equal(v.manifold, true);
        assert.equal(v.openEdges, 0);
        assert.equal(v.nonManifoldEdges, 0);
        assert.equal(v.degenerateTriangles, 0);
        assert.ok(v.signedVolume > 0, `${style} signedVolume must be positive`);
        assert.ok(v.surfaceArea > 0);
        assert.equal(v.boundsMatch, true);
        assert.equal(Math.abs(v.eulerCharacteristic) % 2, 0, 'Closed orientable 2-manifold has even Euler characteristic');

        // Exact outer bounding box check
        const expectedW = footprint.widthMm + 2 * (2.4 + 0.6);
        const expectedD = footprint.depthMm + 2 * (2.4 + 0.6);
        assert.ok(Math.abs(v.bounds.size[0] - expectedW) < 1e-3);
        assert.ok(Math.abs(v.bounds.size[1] - expectedD) < 1e-3);
    }
});

test('cutout boxes in generated mesh match board USB, display, and button coordinates', () => {
    const footprint = extractBoardFootprint(SAMPLE_MCU_CIRCUIT);
    const mesh = generateEnclosureMesh({
        footprint,
        style: 'case',
        wallMm: 2.4,
        floorMm: 2.0,
        clearanceMm: 0.6,
        lipHeightMm: 12.0,
        standoffHeightMm: 3.0
    });

    const {xMm: ox, yMm: oy} = mesh.boardOriginMm;

    const usbApplied = mesh.appliedCutouts.find(c => c.id === 'usb1');
    assert.ok(usbApplied);
    assert.equal(usbApplied.face, 'left');
    assert.equal(usbApplied.box.x0, 0);
    assert.equal(usbApplied.box.x1, 2.4);
    assert.ok(Math.abs((usbApplied.box.y0 + usbApplied.box.y1) / 2 - (oy + 38.0)) < 0.01);
    assert.ok(Math.abs((usbApplied.box.y1 - usbApplied.box.y0) - 12.5) < 0.01);

    const oledApplied = mesh.appliedCutouts.find(c => c.id === 'oled1');
    assert.ok(oledApplied);
    assert.equal(oledApplied.face, 'top');
    assert.ok(Math.abs((oledApplied.box.x0 + oledApplied.box.x1) / 2 - (ox + 36.0)) < 0.01);
    assert.ok(Math.abs((oledApplied.box.y0 + oledApplied.box.y1) / 2 - (oy + 28.0)) < 0.01);
    assert.ok(Math.abs((oledApplied.box.x1 - oledApplied.box.x0) - 27.0) < 0.01);
    assert.ok(Math.abs((oledApplied.box.y1 - oledApplied.box.y0) - 15.0) < 0.01);

    const btnApplied = mesh.appliedCutouts.find(c => c.id === 'btn1');
    assert.ok(btnApplied);
    assert.equal(btnApplied.face, 'top');
    assert.ok(Math.abs((btnApplied.box.x0 + btnApplied.box.x1) / 2 - (ox + 56.0)) < 0.01);
    assert.ok(Math.abs((btnApplied.box.y0 + btnApplied.box.y1) / 2 - (oy + 14.0)) < 0.01);
    assert.ok(Math.abs((btnApplied.box.x1 - btnApplied.box.x0) - 7.0) < 0.01);
    assert.ok(Math.abs((btnApplied.box.y1 - btnApplied.box.y0) - 7.0) < 0.01);
});

test('validateManifoldMesh detects open edges and inverted normals on corrupted meshes', () => {
    const mesh = generateEnclosureMesh({
        footprint: extractBoardFootprint({board: 'pi_pico'}),
        style: 'tray'
    });

    // Drop one triangle -> 3 open boundary edges
    const withHole = {
        ...mesh,
        triangles: mesh.triangles.slice(1)
    };
    const holeReport = validateManifoldMesh(withHole);
    assert.equal(holeReport.valid, false);
    assert.equal(holeReport.watertight, false);
    assert.equal(holeReport.openEdges, 3);

    // Flip all triangle windings -> negative signed volume
    const inverted = {
        ...mesh,
        triangles: mesh.triangles.map(([a, b, c]) => [a, c, b])
    };
    const invReport = validateManifoldMesh(inverted);
    assert.equal(invReport.valid, false);
    assert.ok(invReport.signedVolume < 0);
});

test('Binary STL byte length equals 84 + 50 * triangleCount and ASCII STL parses back with matching facet count', () => {
    const exported = exportCircuitEnclosureStl(SAMPLE_MCU_CIRCUIT, {
        style: 'case',
        name: 'uno_oled_case'
    });

    const triCount = exported.mesh.triangles.length;
    assert.ok(triCount >= 100);
    assert.equal(exported.validation.valid, true);
    assert.equal(exported.summary.triangleCount, triCount);
    assert.equal(exported.summary.watertight, true);
    assert.equal(exported.summary.manifold, true);

    // Binary STL checks
    assert.ok(exported.binary instanceof Uint8Array);
    assert.equal(exported.binary.byteLength, 84 + 50 * triCount);
    const dv = new DataView(exported.binary.buffer, exported.binary.byteOffset, exported.binary.byteLength);
    assert.equal(dv.getUint32(80, true), triCount);
    const headerPrefix = new TextDecoder().decode(exported.binary.subarray(0, 6));
    assert.notEqual(headerPrefix.toLowerCase(), 'solid ');

    // ASCII STL checks
    const lines = exported.ascii.trim().split('\n');
    assert.equal(lines[0], 'solid uno_oled_case');
    assert.equal(lines[lines.length - 1], 'endsolid uno_oled_case');

    const facetStarts = lines.filter(l => l.trim().startsWith('facet normal '));
    const vertices = lines.filter(l => l.trim().startsWith('vertex '));
    assert.equal(facetStarts.length, triCount);
    assert.equal(vertices.length, triCount * 3);

    // Also verify standalone serializers work identically
    assert.equal(serializeBinaryStl(exported.mesh, 'solid tricky header').byteLength, 84 + 50 * triCount);
    assert.ok(serializeAsciiStl(exported.mesh, 'custom name!').startsWith('solid custom_name\n'));
});

test('MCP export_enclosure_stl tool returns structured footprint, manifold validation, and ASCII STL', () => {
    const listResp = handleMcpRequest({jsonrpc: '2.0', id: 10, method: 'tools/list'});
    const toolNames = listResp.result.tools.map(t => t.name);
    assert.ok(toolNames.includes('export_enclosure_stl'));

    const callResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 11,
        method: 'tools/call',
        params: {
            name: 'export_enclosure_stl',
            arguments: {
                circuit: SAMPLE_MCU_CIRCUIT,
                options: {style: 'case', wallMm: 2.2},
                includeAscii: true
            }
        }
    });
    const payload = JSON.parse(callResp.result.content[0].text);
    assert.equal(payload.ok, true);
    assert.equal(payload.footprint.preset, 'arduino_uno');
    assert.equal(payload.validation.valid, true);
    assert.equal(payload.validation.openEdges, 0);
    assert.equal(payload.validation.nonManifoldEdges, 0);
    assert.equal(payload.summary.style, 'case');
    assert.ok(typeof payload.asciiStl === 'string' && payload.asciiStl.startsWith('solid '));

    // Summary-only mode omits asciiStl
    const summaryResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 12,
        method: 'tools/call',
        params: {
            name: 'export_enclosure_stl',
            arguments: {
                circuit: {board: 'esp32'},
                options: {style: 'tray'},
                includeAscii: false
            }
        }
    });
    const summaryPayload = JSON.parse(summaryResp.result.content[0].text);
    assert.equal(summaryPayload.ok, true);
    assert.equal(summaryPayload.asciiStl, undefined);
    assert.equal(summaryPayload.footprint.preset, 'esp32');

    // Missing circuit argument returns JSON-RPC invalid params (-32602)
    const badResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 13,
        method: 'tools/call',
        params: {
            name: 'export_enclosure_stl',
            arguments: {}
        }
    });
    assert.equal(badResp.error.code, -32602);
});
