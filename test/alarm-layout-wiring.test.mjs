import assert from 'node:assert/strict';
import test from 'node:test';
import {projectSchematic} from 'cw-circuit-ui/model/schematic-projection.js';
import {boot, load} from '../scripts/lesson-bench.mjs';

const {Circuit} = await boot();
const {autoSeatCircuit, floatCircuit} = await import('../node_modules/cw-circuit-ui/src/model/seat-circuit.js');

// Breadboard strips replace authored net IDs. Compare the connected device
// terminals so a redraw cannot conceal a short or an open connection.
const connections = nets => nets.map(net => net.terminals
    .map(pin => `${pin.part}.${pin.terminal}`).sort().join(' ')).sort();

const expected = [
    'vcc_1.vcc button_4.a',
    'button_4.b timer_555_3.vcc timer_555_3.reset resistor_5.a',
    'resistor_5.b timer_555_3.discharge resistor_6.a',
    'resistor_6.b timer_555_3.threshold timer_555_3.trigger capacitor_7.a',
    'timer_555_3.control cv_bypass.a',
    'timer_555_3.output buzzer_8.a',
    'gnd_2.gnd timer_555_3.gnd capacitor_7.b cv_bypass.b buzzer_8.b'
].map(group => group.split(' ').sort().join(' ')).sort();

function checkLayout (circuit, layout) {
    assert.deepEqual(connections(circuit.board.nets), expected, layout + ' simulation');
    const nets = circuit.resolvedNets;
    assert.deepEqual(connections(nets), expected, layout + ' schematic');
    const {wires, netLabels} = projectSchematic(circuit.parts, nets);
    const drawn = new Set([...wires, ...netLabels].map(item => item.netId));
    assert.deepEqual(drawn, new Set(nets.map(net => net.id)), layout + ' visible nets');

    // A repeated port name implies continuity, including across an open switch.
    const ports = new Map();
    for (const {text, netId} of netLabels) {
        if (ports.has(text)) assert.equal(ports.get(text), netId, layout + ' ambiguous port ' + text);
        ports.set(text, netId);
    }
}

test('Alarm Sounder preserves the switched 555 supply, timing network and buzzer through both layouts', async () => {
    const {circuit} = await load('pc75-alarmgeber');
    checkLayout(circuit, 'gallery');
    const seated = Circuit.fromJSON(autoSeatCircuit(circuit.toJSON()).circuit);
    assert.ok(seated.parts.some(part => part.kind === 'breadboard'));
    checkLayout(seated, 'seated');
    const floating = Circuit.fromJSON(floatCircuit(seated.toJSON(), seated.board.nets));
    assert.ok(!floating.parts.some(part => part.kind === 'breadboard'));
    checkLayout(floating, 'floating');
});
