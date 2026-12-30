// SPDX-License-Identifier: BSD-3-Clause
import test from 'node:test';
import assert from 'node:assert/strict';
import {copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadSchematicCircuit} from '../scripts/lib/schematic-circuit.mjs';
import {isCircuitFile} from '../scripts/lib/circuit-terminal-audit.mjs';
import {fetchExampleFile} from '../overlay/scratch-gui/src/lib/example-files.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const gallery = 'overlay/scratch-gui/examples';

test('--all-variants renders distinct seated and flat SVGs for default and device files', t => {
    const cwd = mkdtempSync(join(tmpdir(), 'schematic-variants-'));
    t.after(() => rmSync(cwd, {recursive: true, force: true}));
    mkdirSync(join(cwd, 'scripts/lib'), {recursive: true});
    for (const script of ['scripts/render-schematic.mjs', 'scripts/lib/circuit-terminal-audit.mjs',
        'scripts/lib/schematic-circuit.mjs']) {
        copyFileSync(join(root, script), join(cwd, script));
    }
    symlinkSync(join(root, 'node_modules'), join(cwd, 'node_modules'), 'junction');
    const dir = join(cwd, gallery, 'blink');
    mkdirSync(dir, {recursive: true});
    writeFileSync(join(cwd, gallery, 'index.json'), '[]');
    const names = ['circuit.json', 'circuit.pico.json', 'circuit-flat.json', 'circuit-flat.pico.json'];
    for (const name of names) copyFileSync(join(root, gallery, 'arduino-01-blink/circuit.json'), join(dir, name));
    for (const name of ['circuits.json', 'circuit-flat-extra.json', 'circuit-flat.pico.json.bak']) {
        writeFileSync(join(dir, name), 'not a circuit');
    }
    execFileSync(process.execPath, ['scripts/render-schematic.mjs', '--all-variants', '--check', '--out', 'out'], {cwd});
    const rows = JSON.parse(readFileSync(join(cwd, 'out/report.json')));
    assert.deepEqual(rows.map(row => row.source).sort(), names.map(name => join('blink', name)).sort());
    assert.equal(new Set(rows.map(row => row.id)).size, names.length);
    for (const row of rows) assert.match(readFileSync(join(cwd, 'out', row.id + '.svg'), 'utf8'), /<svg/);
});

test('Pocket Calculator exports the same Pico pins with and without a breadboard', t => {
    const out = mkdtempSync(join(tmpdir(), 'calculator-schematic-'));
    t.after(() => rmSync(out, {recursive: true, force: true}));
    const render = suffix => {
        const name = 'circuit' + suffix;
        execFileSync(process.execPath, [
            'scripts/render-schematic.mjs', '--circuit', join(gallery, '70-calculator', name + '.json'),
            '--check', '--out', out
        ], {cwd: root});
        return readFileSync(join(out, '70-calculator-' + name + '.svg'), 'utf8');
    };
    // Only the flat file has explicit Pico terminals. Both must use the
    // board model's order so changing the layout keeps the Pico pins in place.
    const seated = render('');
    const flat = render('-flat');
    assert.match(flat, />gp0<\/text>/);
    assert.match(flat, />gp1<\/text>/);
    assert.ok(seated === flat, 'seating the calculator changed its exported schematic');
});

test('packed Serial Pot keeps the selected MCU when switching breadboard layouts', async () => {
    const id = 'arduino-sk-p14-serial-pot';
    const pack = {};
    const expected = new Map();
    let calls = 0;
    const fetchPack = async url => {
        assert.equal(url, 'examples/' + id + '/circuits.json');
        calls++;
        return Response.json(pack);
    };
    for (const [suffix, board] of [['', 'arduino_uno'], ['.arduino-mega', 'arduino_mega']]) {
        for (const layout of ['', '-flat']) {
            const file = 'circuit' + layout + suffix + '.json';
            pack[file] = JSON.parse(readFileSync(join(root, gallery, id, file)));
            expected.set(file, board);
        }
    }
    for (const [name, board] of expected) {
        const response = await fetchExampleFile(id + '/' + name, {}, fetchPack);
        const {parts} = await response.json();
        assert.equal(parts.find(part => part.id === 'MCU')?.kind, board, name);
    }
    assert.equal(calls, 1);
});

test('all Pocket Calculator layouts preserve the same 17 program keys', () => {
    const keys = (id, file) => {
        const {parts} = JSON.parse(readFileSync(join(root, gallery, id, file)));
        return new Map(parts.filter(part => part.kind === 'button').map(part => [part.id, part.declName]));
    };
    for (const id of ['70-calculator', '70-calculator-simple']) {
        const seated = keys(id, 'circuit.json');
        assert.equal(seated.size, 17);
        assert.equal(seated.get('k_bac'), 'bac');
        assert.equal(seated.get('k_b9'), 'b9');
        const files = readdirSync(join(root, gallery, id)).filter(file => /^circuit(-flat)?(\.[\w-]+)?\.json$/.test(file));
        assert.ok(files.length >= 12, id);
        for (const file of files) assert.deepEqual(keys(id, file), seated, id + '/' + file);
    }
});

const circuitPins = (id, file) => {
    const data = JSON.parse(readFileSync(join(root, gallery, id, file)));
    const pins = new Map();
    for (const net of loadSchematicCircuit(data).resolvedNets) {
        for (const {part, terminal} of net.terminals) pins.set(part + '.' + terminal, net.id);
    }
    return name => {
        assert.ok(pins.has(name), id + '/' + file + ' missing ' + name);
        return pins.get(name);
    };
};

test('IR Beam Alarm shares the source rails across the transmitter, receiver and amplifier', () => {
    const net = circuitPins('lab-ir-beam-alarm', 'circuit.json');
    const supply = net('vsource_2.pos');
    const ground = net('vsource_2.neg');
    assert.notEqual(supply, ground);
    for (const pin of ['phototransistor_5.collector', 'resistor_3.a', 'lm386_7.vs']) {
        assert.equal(net(pin), supply, pin);
    }
    for (const pin of ['ir_transmitter_4.cathode', 'lm386_7.gnd', 'speaker_11.b']) {
        assert.equal(net(pin), ground, pin);
    }
});

test('each Pocket Calculator powers its OLED through the switch', () => {
    for (const id of ['70-calculator', '70-calculator-simple']) {
        for (const file of readdirSync(join(root, gallery, id)).filter(isCircuitFile)) {
            const net = circuitPins(id, file);
            assert.notEqual(net('pwr.a'), net('pwr.com'), id + '/' + file);
            assert.equal(net('pwr.com'), net('oled1.vcc'), id + '/' + file);
        }
    }
});
