import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import test from 'node:test';
import {M6502Machine} from 'cw-board/m6502-machine.js';
import {installStageMachineBus} from '../overlay/scratch-gui/src/lib/stage-machine-bus.js';
import {bindWorkstationScreen, workstationKeys} from '../overlay/scratch-gui/src/lib/bw-debug/workstation-keys.js';

const config = {
    regions: [{kind: 'ram', start: 0, end: 0x3fff}],
    chips: [
        {kind: 'via', at: 0x7000, name: 'io'},
        {kind: 'vdp', at: 0x6000, name: 'screen'},
        {kind: 'psg8912', at: 0x4000, name: 'sound'}
    ]
};
function fixture (t) {
    const win = new EventTarget();
    const doc = Object.assign(new EventTarget(), {defaultView: win});
    const canvas = Object.assign(new EventTarget(), {
        ownerDocument: doc, focused: false,
        focus () { this.focused = true; },
        setAttribute () {},
        removeAttribute (name) { if (name === 'tabindex') delete this.tabIndex; }
    });
    const runtime = Object.assign(new EventEmitter(), {
        circuitBoard: {nets: [], readPin: () => 0},
        stc: {device: 'eater6502', machine: config}
    });
    const bus = installStageMachineBus(runtime, {M6502Machine}, {
        onStage: () => win.dispatchEvent(new Event('cw-stage-machine-changed'))
    });
    t.after(() => bus.dispose());
    const unbind = bindWorkstationScreen(canvas, runtime, 'screen');
    t.after(unbind);
    const key = (key, type = 'keydown', extra = {}) => {
        const event = Object.assign(new Event(type, {cancelable: true}), {key, ...extra});
        canvas.dispatchEvent(event);
        return event.defaultPrevented;
    };
    return {win, doc, canvas, key, runtime, bus, unbind};
}

test('green flag reads the selected VIA, mirrors sampled bits and releases on Stop and ROM takeover', t => {
    const {runtime, bus, key, canvas} = fixture(t);
    assert.equal(key('s'), false);
    const stage = bus.stage();
    assert.equal(canvas.tabIndex, 0);
    canvas.dispatchEvent(new Event('pointerdown'));
    assert.equal(canvas.focused, true);
    assert.equal(stage.read(0x7001), 15);
    assert.ok(key('W'));
    assert.equal(stage.read(0x7001), 13);
    assert.equal(stage.peripheralState('via').portA, 13);
    stage.write(0x7003, 0x80);
    stage.write(0x7001, 0x80);
    assert.equal(stage.peripheralState('via').portA, 0x8d);
    runtime.emit('PROJECT_STOP_ALL');
    assert.equal(canvas.tabIndex, undefined);
    assert.equal(key('a'), false);
    assert.equal(bus.stage().read(0x7001), 0x8f);
    assert.ok(key('d'));
    bus.hold('ROM');
    assert.equal(key('s'), false);
    assert.equal(stage.input.readPin('io.PA2'), 1);
    bus.release();
    assert.equal(bus.stage().read(0x7001), 15);
});

test('directions share keys without losing simultaneous presses, consuming shortcuts or sticking on focus loss', t => {
    const {win, doc, canvas, bus, key, unbind} = fixture(t);
    const stage = bus.stage();
    const bits = () => stage.read(0x7001);
    for (const [i, direction] of ['Down', 'Up', 'Right', 'Left'].entries()) {
        const arrow = 'Arrow' + direction;
        const alias = 'swda'[i];
        assert.ok(key(arrow));
        assert.ok(key(alias));
        assert.ok(key(arrow, 'keyup'));
        assert.equal(bits(), 15 ^ (1 << i));
        assert.ok(key(alias.toUpperCase(), 'keyup'));
        assert.equal(bits(), 15);
    }
    for (const mod of ['altKey', 'metaKey', 'ctrlKey', 'isComposing', 'repeat']) {
        assert.equal(key('w', 'keydown', {[mod]: true}), false);
    }
    assert.equal(key('Enter'), false);
    for (const [target, event] of [[win, 'blur'], [doc, 'visibilitychange'], [canvas, 'blur']]) {
        key('s');
        key('a');
        assert.equal(bits(), 6);
        target.dispatchEvent(new Event(event));
        assert.equal(bits(), 15);
    }
    key('d');
    unbind();
    assert.equal(bits(), 15);
    assert.equal(key('d'), false);
});

test('only the workstation map receives pull-ups, and a wire added or removed during play wins per bit', () => {
    const board = {nets: [], readPin: pin => Number(pin === 'io.PA0')};
    for (const removed of config.chips) {
        assert.equal(workstationKeys(board, {chips: config.chips.filter(c => c !== removed)}), null);
    }
    const input = workstationKeys(board, config);
    input.setButtons(1);
    assert.equal(input.readPin('io.PA0'), 0);
    assert.equal(input.readPin('io.PA1'), 1);
    assert.equal(input.readPin('io.PA4'), 0);
    assert.equal(input.readPin('io.PB0'), 0);
    board.nets = ['pa0', 'PA1'].map(terminal => ({terminals: [{part: 'io', terminal}, {part: 'btn', terminal}]}));
    assert.equal(input.readPin('io.PA0'), 1);
    assert.equal(input.readPin('io.PA1'), 0);
    board.nets = [];
    assert.equal(input.readPin('io.PA0'), 0);
    assert.equal(input.readPin('io.PA1'), 1);
});
