// SPDX-License-Identifier: BSD-3-Clause
// Exercise the Machines handoff and Circuit's real scheduled runners without a browser.
// Run from the app root with Node 22.15+ and both pinned packages installed.
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {readFileSync} from 'node:fs';
import {
    createWired386DXCOM1Terminal, loadWired386DXBoardModule, loadWired386DXLessons, openWired386DXBench, withWired386DXTypingDisk,
    wired386DXCircuitBoard, wired386DXEchoROM, wired386DXInterruptROM, wired386DXCGAROM,
    WIRED_386DX_LESSON, WIRED_386DX_IRQ_LESSON, WIRED_386DX_COM1_LESSON,
    WIRED_386DX_CGA_LESSON, WIRED_386DX_PC_LESSON, WIRED_386DX_VGA_LESSON, WIRED_386DX_NETWORK_LESSON
} from '../overlay/scratch-gui/src/lib/bw-machines/wired-386dx.js';
import {startI80386DXLessonExecution} from 'cw-circuit-ui/model/i80386dx-lesson-execution.js';
import {Wired386DXATA} from 'cw-board/experimental/i80386dx-ata.js';
import {createWired386DXSession} from 'cw-circuit-ui/model/i80386dx-session.js';
import {createDisketteBox} from 'cw-circuit-ui/model/diskette-box.js';
import {WIRED_386DX_VGA_PC} from 'cw-circuit-ui/model/i80386dx-wired-lesson.js';

// Exercise the installed packages through the same display wrapper as the
// Controller. Only the stop callback and the first failed snapshot are simulated.
function checkDriveRecovery () {
    const box = createDisketteBox();
    const drive = {current: {image: null, name: null}};
    const wire = () => createWired386DXSession(WIRED_386DX_VGA_PC, box, drive);
    const session = wire();
    const display = withWired386DXTypingDisk(session.display, 'en');
    const original = new Uint8Array(16 * 63 * 512);
    assert.ok(display.installHardDisk(original, 'lesson.img'));
    const ata = new Wired386DXATA({image: original.slice(), cylinders: 1, heads: 16, sectors: 63});
    let copies = 0;
    session.stop = Object.assign(() => {}, {
        hardDiskRevision: () => ata.mediaRevision(),
        exportHardDisk: () => ++copies === 1 ? null : ata.exportImage()
    });
    ata.write(6, 0xa0);
    ata.write(3, 1);
    ata.write(2, 1);
    ata.write(7, 0x30);
    ata.sync(10000);
    for (let word = 0; word < 255; word++) ata.write(0, 0x1234);
    assert.ok(display.exportHardDisk() === original);
    assert.equal(copies, 0);
    ata.write(0, 0xaa55);
    assert.equal(ata.mediaRevision(), 1);
    assert.equal(session.finishRun(), false);
    const next = wire();
    assert.ok(next.finishRun());
    const controller = withWired386DXTypingDisk(next.display, 'en');
    assert.ok(controller.ejectHardDisk());
    assert.equal(controller.disks().demo, true);
    assert.ok(controller.reinsertDiskette('Keyboard demo.img'));
    assert.equal(controller.disks().demo, false);
    assert.ok(controller.ejectDiskette());
    assert.ok(controller.restoreHardDisk());
    assert.equal(controller.disks().hardDisk, 'lesson.img');
    assert.deepEqual([...controller.exportHardDisk().slice(508, 512)], [0x34, 0x12, 0x55, 0xaa]);
    const recovered = controller.exportHardDisk();
    const replacement = new Uint8Array(original.length);
    assert.ok(controller.installHardDisk(replacement, 'second.img'));
    assert.equal(controller.installHardDisk(original, 'third.img'), false);
    assert.ok(controller.exportHardDisk() === replacement);
    assert.ok(controller.exportPreviousHardDisk() === recovered);
    assert.ok(controller.restoreHardDisk());
    assert.ok(controller.exportHardDisk() === recovered);
    assert.ok(controller.exportPreviousHardDisk() === replacement);
    assert.ok(controller.forgetPreviousHardDisk());
    assert.equal(controller.restoreHardDisk(), false);
    assert.equal(copies, 2);
    console.log('Wired 386DX ATA commit, retry, rewire and Controller media recovery passed');
}

checkDriveRecovery();
if (process.argv.length === 3 && process.argv[2] === '--media-only') process.exit(0);

// Circuit UI's generated sidecar index uses bundler JSON imports.
const sidecars = new URL('../parts-data/', import.meta.resolve('cw-circuit-ui/model/sidecar-loader.js'));
registerHooks({
    load (url, context, next) {
        if (url.startsWith(sidecars.href) && url.endsWith('.json')) {
            return {format: 'json', source: readFileSync(new URL(url)), shortCircuit: true};
        }
        return next(url, context);
    }
});
const {setEngine} = await import('cw-circuit-ui/engine.js');
const board = await import('cw-board');
board.registerAllDevices();
setEngine(board);
const {Circuit} = await import('cw-circuit-ui/model/circuit.js');
const {createPCKeyboard} = await import('cw-circuit-ui/model/pc-keyboard.js');
const {wired386DXProfile, hasWired386DXNetwork} = await import('cw-circuit-ui/model/i80386dx-wired-lesson.js');
const engine = await loadWired386DXBoardModule();
// Fail before a guest boot if the packaged engine lost the cheap scheduler
// reads or can no longer distinguish a clean IDE drive from a missing one.
function checkBoardPolling (engine) {
    const image = new Uint8Array(512);
    image[511] = 0xa5;
    const pc = engine.createI80386DXMemoryBoard({
        enabled: true, pic: true, interrupts: true, atPIC: true, com1: true,
        hardDisk: {image, cylinders: 1, heads: 1, sectors: 1}
    });
    assert.equal(pc.phases, 0);
    assert.equal(pc.serialPending, false);
    assert.equal(pc.hardDiskRevision(), 0);
    assert.equal(pc.hardDiskRevision(1), null);
    pc.stepPhase({reset: true});
    const before = pc.phases;
    assert.equal(pc.advancePhases(1), 1);
    assert.equal(pc.phases, before + 1);
    assert.equal(pc.phases, pc.snapshot().phases);
    assert.equal(pc.hardDiskRevision(), 0);
    assert.deepEqual(pc.exportHardDiskImage(), image);
}
checkBoardPolling(engine);
const lessons = [WIRED_386DX_LESSON, WIRED_386DX_IRQ_LESSON, WIRED_386DX_COM1_LESSON,
    WIRED_386DX_CGA_LESSON, WIRED_386DX_PC_LESSON, WIRED_386DX_VGA_LESSON];
if (hasWired386DXNetwork && engine.createI80386DXMemoryBoard({enabled: true, network: true}).networkCard) {
    lessons.push(WIRED_386DX_NETWORK_LESSON);
}
assert.deepEqual(new Set(await loadWired386DXLessons()), new Set(lessons.slice(1)));

async function open (lesson) {
    const host = new EventTarget();
    let request;
    host.addEventListener('bw-example-bench', event => {
        event.preventDefault();
        request = event.detail;
        request.onResult({ok: true});
    });
    assert.equal(await openWired386DXBench(host, {lesson}), true);
    assert.equal(request.device, 'i80386');
    assert.equal(request.exampleId, lesson);
    const doc = Circuit.fromJSON(JSON.parse(JSON.stringify(request.data))).toJSON();
    assert.equal(doc.wires.length, request.data.wires.length, 'Lost wiring on circuit reload');
    return doc;
}

function start (doc, options = {}) {
    const queue = new Set();
    let now = 0;
    const run = {serial: [], picture: null, ticks: 0};
    run.stop = startI80386DXLessonExecution(doc, engine.createI80386DXMemoryBoard, receipt => {
        run.state = receipt;
    }, {
        createCircuitBoard: wired386DXCircuitBoard(engine),
        createEchoROM: wired386DXEchoROM(engine),
        createInterruptROM: wired386DXInterruptROM(engine),
        createCGAROM: wired386DXCGAROM(engine),
        onPicture: picture => { run.picture = picture; },
        onSerial: byte => run.serial.push(byte),
        schedule: fn => { queue.add(fn); return fn; },
        cancel: fn => queue.delete(fn),
        now: () => now,
        ...options
    });
    run.tick = () => {
        assert.ok(queue.size, 'Expected another scheduled callback');
        const fn = queue.values().next().value;
        queue.delete(fn);
        run.ticks++;
        now += 16;
        fn();
    };
    run.until = (done = () => !queue.size) => {
        const maxTicks = run.stop.sendKey ? 40 : 2000;
        for (let i = 0; i < maxTicks && !done() && queue.size; i++) {
            run.tick();
        }
        assert.ok(done(), JSON.stringify(run.state));
        return run.state;
    };
    return run;
}

function bands ({width, height, rgba}) {
    assert.deepEqual([width, height], [320, 200]);
    const pixels = new Uint32Array(rgba.buffer, rgba.byteOffset, width * height);
    // The guest writes 4,000 words per band. Check the edges and all
    // intervening rows too, including after a detached screen reconnects.
    const size = width * 25;
    return Array.from({length: 8}, (_, row) => {
        const start = row * size;
        const color = pixels[start];
        for (let i = start; i < start + size; i++) {
            if (pixels[i] !== color) assert.fail(`VGA band ${row} differs at pixel ${i % width},${Math.floor(i / width)}`);
        }
        return color;
    });
}

function ink (picture, column) {
    if (picture?.width !== 640) return false;
    // Ignore the bottom two rows where the cursor blinks.
    for (let y = 0; y < 6; y++) {
        const offset = (640 * y + column * 8) * 4;
        if (picture.rgba.subarray(offset, offset + 32).some((v, i) => i % 4 !== 3 && v)) return true;
    }
    return false;
}

// A short diagnostic for the real CGA drawing. Put a loop in the unused
// second text page. Pass one patches MOV AL,11h to MOV AL,5Ah. Pass two
// writes Z to the second screen cell and to POST, then halts.
function textProbeROM () {
    const rom = engine.createI80386DXBootROM();
    const loop = [
        0xb0, 0x11,                      // mov al,11h
        0xc6, 0x06, 1, 0x10, 0x5a,      // mov byte [1001h],5Ah
        0xe2, 0xf7,                      // loop back to mov al
        0xa2, 2, 0, 0xe6, 0x80, 0xf4    // mov [2],al / out 80h,al / hlt
    ];
    rom.set([
        0xfa, 0xba, 0xd8, 3, 0xb0, 0x29, 0xee, // cli / CGA 80-column text
        0xb8, 0, 0xb8, 0x8e, 0xd8,             // DS = B800h
        ...loop.flatMap((byte, i) => [0xc6, 6, i, 0x10, byte]),
        0xb9, 2, 0,                             // cx = 2
        0x2e, 0x0f, 1, 0x16, 0x10, 2,           // lgdt cs:[210h]
        0x66, 0xb8, 1, 0, 0, 0, 0x0f, 0x22, 0xc0, // CR0.PE = 1
        0xea, 0, 0x10, 8, 0                     // jmp 8:1000h
    ], 0x100);
    rom.fill(0, 0x200, 0x208);
    rom.set([0xff, 0xff, 0, 0x80, 0x0b, 0x9b, 0, 0], 0x208); // code at B8000h
    rom.set([15, 0, 0, 2, 0x0f, 0], 0x210);
    return rom;
}

function checkCGAText (doc) {
    const session = createWired386DXSession(wired386DXProfile(doc.parts), createDisketteBox(), null);
    let frame;
    const detach = session.display.onPicture(picture => { frame = picture; });
    const run = start(doc, {createCGAROM: textProbeROM, onPicture: session.publishPicture});
    session.stop = run.stop;
    try {
        const state = run.until();
        assert.equal(state.status, 'halted', state.error);
        assert.equal(state.postByte, 0x5a, 'CGA code fetch missed a guest write');
        assert.ok(ink(frame, 1), 'Controller missed the second character');
        assert.ok(!ink(frame, 2));
        // The slow bus path gives an independent check on the cached frame.
        const clocked = start(doc, {createCGAROM: textProbeROM, clocked: true});
        try {
            assert.deepEqual(clocked.until(), state);
            assert.deepEqual(clocked.picture, frame);
        } finally {
            clocked.stop();
        }
        let replay;
        session.display.onPicture(picture => { replay = picture; })();
        assert.ok(replay === frame, 'Controller lost the halted frame on remount');
        console.log('CGA text, POST and Controller replay passed in', state.phases, 'phases');
    } finally {
        detach();
        run.stop();
    }
}

function checkPC (doc, vga) {
    const disks = createDisketteBox();
    const session = createWired386DXSession(wired386DXProfile(doc.parts), disks, {current: {}});
    const display = withWired386DXTypingDisk(session.display, 'en');
    if (!vga) {
        assert.ok(display.reinsertDiskette('Keyboard demo.img'));
        assert.equal(disks.inserted, 'Keyboard demo.img');
    }
    const initialImage = disks.image?.slice();
    let picture;
    let detach = display.onPicture(frame => { picture = frame; });
    let pc;
    const run = start(doc, {
        diskette: disks.image,
        createCircuitBoard (...args) {
            const built = wired386DXCircuitBoard(engine)(...args);
            pc = built.board;
            return built;
        },
        ...(session.pictureOptions?.() ?? {onPicture: session.publishPicture})
    });
    session.stop = run.stop;
    const keyboard = createPCKeyboard(display.sendKey);
    const press = code => {
        for (const type of ['keydown', 'keyup']) assert.ok(keyboard.onKey({type, code}));
    };
    try {
        if (vga) {
            run.until(() => run.state.postByte === 1);
            const first = bands(picture);
            assert.equal(new Set(first).size, 8);
            let restored;
            display.onPicture(frame => { restored = frame; })();
            assert.deepEqual(bands(restored), first);
            detach();
            press('KeyA');
            run.until(() => run.state.postByte === 2);
            assert.deepEqual(bands(picture), first);
            detach = display.onPicture(frame => { picture = frame; });
            assert.deepEqual(bands(picture).slice(0, 7), first.slice(1));
            press('Escape');
            assert.equal(run.until().status, 'halted');
            assert.equal(run.state.postByte, 2);
        } else {
            run.until(() => ink(picture, 4));
            assert.ok(!ink(picture, 5));
            press('Backspace');
            press('KeyX');
            run.until(() => pc.readTextScreen()[0].includes('x'));
            assert.equal(pc.readTextScreen()[0], 'TYPE:x');
            assert.ok(ink(picture, 5));
            assert.ok(display.moveMouse({dx: 3, dy: -1}));
            press('KeyK');
            run.until(() => ink(picture, 6));
            const lines = () => pc.readTextScreen().slice(0, 2);
            assert.deepEqual(lines(), ['TYPE:xk', '']);
            press('Home');
            press('ArrowLeft');
            press('Backspace');
            press('KeyY');
            run.until(() => lines()[0] === 'TYPE:yk');
            press('Enter');
            press('KeyA');
            run.until(() => lines()[1] === 'a');
            press('Backspace');
            run.until(() => lines()[1] === '');
            press('Backspace');
            press('KeyB');
            press('Tab');
            press('KeyC');
            run.until(() => lines()[1] === 'b       c');
            assert.equal(lines()[0], 'TYPE:yk');
            press('Home');
            press('ArrowLeft');
            press('KeyD');
            run.until(() => lines()[1] === 'd       c');
            press('ArrowRight');
            press('KeyE');
            run.until(() => lines()[1] === 'd e     c');
            press('End');
            press('ArrowRight');
            press('KeyF');
            run.until(() => lines()[1] === 'd e     cf');
            press('ArrowLeft');
            press('ArrowLeft');
            press('Delete');
            run.until(() => lines()[1] === 'd e      f');
            press('KeyG');
            run.until(() => lines()[1] === 'd e     gf');
            // From column nine, nine tabs reach column zero of the next row.
            for (let i = 0; i < 9; i++) press('Tab');
            press('Backspace');
            press('KeyZ');
            run.until(() => pc.readTextScreen()[2] === 'z');
            assert.deepEqual(lines(), ['TYPE:yk', 'd e     g']);
            press('Escape');
            assert.equal(run.until().status, 'halted');
            assert.deepEqual(display.exportDiskette(), initialImage);
            assert.equal(display.sendKey([0x1e]), false);
        }
        return run.state;
    } finally {
        detach();
        run.stop();
    }
}

function checkNetwork (doc) {
    assert.ok(hasWired386DXNetwork(doc.parts));
    assert.ok(doc.wires.some(({from, to}) => from.part === 'lan' && from.terminal === 'lan_irq' &&
        to.part === 'pic' && to.terminal === 'ir3'), 'Ethernet IRQ3 was lost on reload');
    const disks = createDisketteBox();
    const session = createWired386DXSession(wired386DXProfile(doc.parts), disks, null, false, true);
    const display = withWired386DXTypingDisk(session.display, 'en');
    assert.ok(display.insertNetworkDemo());
    assert.equal(disks.inserted, 'NE2000.img');
    let network;
    const detach = display.onNetwork(snapshot => { network = snapshot; });
    try {
        const run = start(doc, {diskette: disks.image, onNetwork: session.publishNetwork});
        session.stop = run.stop;
        const state = run.until();
        assert.equal(state.status, 'halted', state.error);
        assert.equal(state.postByte, 0x6e);
        assert.deepEqual([network.sent, network.received, network.active], [1, 1, false]);
        assert.deepEqual(network.packets.map(({direction, type}) => [direction, type]),
            [['tx', '88b5'], ['rx', '88b5']]);
        assert.equal(display.sendNetworkTestFrame(), false);
        return state;
    } finally {
        detach();
        session.stop?.();
    }
}

async function checkSerial (doc) {
    const session = createWired386DXSession(wired386DXProfile(doc.parts), createDisketteBox(), null);
    const bytes = [];
    // Freeze the work timer to measure the byte budget independently of host load.
    const run = start(doc, {workNow: () => 0, onSerial: byte => {
        bytes.push(byte);
        session.publishSerial(byte);
    }});
    session.stop = run.stop;
    const terminal = createWired386DXCOM1Terminal(session.terminal, {batchOutput: true});
    const updates = [];
    terminal.subscribe(text => updates.push(text));
    const line = 'Grüße, wired DX';
    const input = new TextEncoder().encode(line + '\n');
    const fullLine = '🚀'.repeat(63) + 'abc';
    assert.equal(new TextEncoder().encode(fullLine).length, terminal.maxInputBytes);
    assert.equal(terminal.send(fullLine + '!'), false);
    assert.ok(terminal.send(line));
    run.tick();
    await Promise.resolve();
    assert.deepEqual(updates, ['', 'Grüße, wired D']);
    run.tick();
    await Promise.resolve();
    assert.deepEqual(updates, ['', 'Grüße, wired D', line + '\n']);
    assert.deepEqual(bytes, Array.from(input));
    run.stop();
    assert.equal(run.state.status, 'stopped');
    assert.equal(run.state.phases, 1457);
    assert.equal(terminal.send('Stopped'), false);
    // Verify the exact queue boundary without executing the entire paste.
    const paused = start(doc, {startPaused: true});
    session.stop = paused.stop;
    assert.equal(terminal.send(fullLine), true);
    assert.equal(terminal.send(''), false);
    paused.stop();
    terminal.dispose();

    // Compare the same circuit in clock-stepped mode, including UART waits.
    const reference = start(doc, {clocked: true});
    assert.ok(reference.stop.sendSerialBytes(input));
    reference.until();
    reference.stop();
    assert.deepEqual(reference.serial, bytes);
    assert.deepEqual(reference.state, run.state);
    assert.ok(run.ticks < reference.ticks);
    console.log('COM1 callbacks (clocked / batched)', reference.ticks, '/', run.ticks,
        'Controller text updates', updates.length - 1);
    return run.state;
}

function checkLesson (doc, lesson) {
    if (lesson === WIRED_386DX_COM1_LESSON) return checkSerial(doc);
    if (lesson === WIRED_386DX_NETWORK_LESSON) return checkNetwork(doc);
    if (lesson === WIRED_386DX_PC_LESSON || lesson === WIRED_386DX_VGA_LESSON) {
        const vga = lesson === WIRED_386DX_VGA_LESSON;
        if (vga) {
            const wires = doc.wires.filter(({from, to}) => ![from, to].some(pin =>
                pin.part === 'vga' && pin.terminal === 'w_r'));
            assert.equal(doc.wires.length - wires.length, 1);
            const broken = start({...doc, wires}).until();
            assert.equal(broken.status, 'faulted');
            assert.match(broken.error, /vga/i);
        }
        return checkPC(doc, vga);
    }
    const run = start(doc);
    const state = run.until();
    assert.equal(state.status, 'halted', state.error);
    if (lesson === WIRED_386DX_IRQ_LESSON) {
        assert.equal(state.postByte, 0x86);
        assert.equal(state.irq.vector, 8);
        assert.equal(state.irq.count, 1);
        assert.deepEqual(start(doc, {createCircuitBoard: null}).until(), state);
        const wires = doc.wires.filter(w => w.to.part !== 'pic' || w.to.terminal !== 'ir0');
        assert.equal(doc.wires.length - wires.length, 1);
        const broken = start({...doc, wires}).until();
        assert.equal(broken.status, 'faulted');
        assert.match(broken.error, /pic\.ir0/);
    } else if (lesson === WIRED_386DX_CGA_LESSON) {
        assert.equal(state.postByte, 0xc6);
        assert.deepEqual([run.picture.width, run.picture.height], [320, 200]);
        assert.ok(new Set(new Uint32Array(run.picture.rgba.buffer)).size > 1);
    } else {
        assert.equal(state.postByte, 0x5a);
    }
    return state;
}

const requested = process.argv.slice(2);
if (requested.length === 1 && requested[0] === '--cga-text') {
    checkCGAText(await open(WIRED_386DX_CGA_LESSON));
    process.exit(0);
}
for (const name of requested) assert.ok(lessons.includes(name), 'Unknown lesson ' + name);
for (const lesson of requested.length ? requested : lessons) {
    const doc = await open(lesson);
    if (lesson === WIRED_386DX_CGA_LESSON) checkCGAText(doc);
    const state = await checkLesson(doc, lesson);
    console.log(lesson, doc.parts.length, 'parts,', doc.wires.length, 'wires,', state.phases, 'phases,', state.status);
}
