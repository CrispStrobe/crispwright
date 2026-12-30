import {test} from 'node:test';
import {useProduction} from './helpers/controller-gui-effect.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {
    WIRED_386DX_NETWORK_LESSON, hasWired386DXNetwork,
    WIRED_386DX_IRQ_LESSON, hasWired386DXIRQ, wired386DXInterruptROM,
    buildWired386DXDocument, hasWired386DXVGA, isWired386DXVideoLesson, WIRED_386DX_VGA_LESSON,
    typingDiskette, withWired386DXTypingDisk, createWired386DXCOM1Terminal, hasWired386DXCOM1, openWired386DXBench, wired386DXCircuitBoard, wired386DXLessons,
    WIRED_386DX_CGA_LESSON, WIRED_386DX_COM1_LESSON, WIRED_386DX_LESSON, WIRED_386DX_PC_LESSON
} from '../overlay/scratch-gui/src/lib/bw-machines/wired-386dx.js';

const fixture = {vcc: 5, parts: [{id: 'cpu', kind: 'i80386dx_pga'}], wires: []};
const loadDocument = async () => fixture;
const benchEvent = 'bw-example-bench';

test('the 386DX Machines launcher hands the generated circuit to the bench and waits for acceptance', async () => {
    const host = new EventTarget();
    let finish;
    const controller = new AbortController();
    host.addEventListener(benchEvent, event => {
        event.preventDefault();
        const {data, exampleId, device, signal, onResult} = event.detail;
        assert.equal(data, fixture);
        assert.equal(exampleId, WIRED_386DX_LESSON);
        assert.equal(device, 'i80386');
        assert.equal(signal, controller.signal);
        assert.equal(event.detail.benchPath, undefined);
        assert.equal(event.detail.openInstruments, undefined);
        finish = onResult;
    });
    let accepted = false;
    const opening = openWired386DXBench(host, {signal: controller.signal, loadDocument});
    opening.then(result => { accepted = result; });
    await Promise.resolve();
    assert.equal(typeof finish, 'function');
    assert.equal(accepted, false);
    finish({ok: true});
    assert.equal(await opening, true);
    assert.equal(accepted, true);
});

test('superseding a lazy launch prevents bench publication', async () => {
    const host = new EventTarget();
    let received = false;
    host.addEventListener(benchEvent, () => { received = true; });
    let ready;
    const waiting = new Promise(resolve => { ready = resolve; });
    const controller = new AbortController();
    const opening = openWired386DXBench(host, {signal: controller.signal, loadDocument: () => waiting});
    controller.abort();
    ready(fixture);
    assert.equal(await opening, false);
    assert.equal(received, false);
});

test('closing Machines cancels an outstanding bench request and later replies cannot focus the bench', async () => {
    const host = new EventTarget();
    const controller = new AbortController();
    let request;
    host.addEventListener(benchEvent, event => {
        event.preventDefault();
        request = event.detail;
    });
    const opening = openWired386DXBench(host, {signal: controller.signal, loadDocument});
    await Promise.resolve();
    assert.equal(request.isCurrent(), true);
    controller.abort();
    assert.equal(await opening, false);
    assert.equal(request.isCurrent(), false);
    request.onResult({ok: true});
});

test('a replaced project and a refused circuit do not launch the 386DX lesson', async () => {
    const ignored = new EventTarget();
    assert.equal(await openWired386DXBench(ignored, {loadDocument, isCurrent: () => false}), false);
    await assert.rejects(openWired386DXBench(ignored, {loadDocument}), /Circuit example loader is unavailable/);
    const rejected = new EventTarget();
    rejected.addEventListener(benchEvent, event => {
        event.preventDefault();
        event.detail.onResult({ok: false, error: 'invalid 386DX wire'});
    });
    await assert.rejects(openWired386DXBench(rejected, {loadDocument}), /invalid 386DX wire/);
});

const overlay = path => readFileSync(new URL(`../overlay/scratch-gui/src/${path}`, import.meta.url), 'utf8');

test('the host takes Circuit ownership only after the bench acknowledges the wired lesson', () => {
    const gui = overlay('components/gui/gui.jsx');
    assert.match(gui, /openWired386DX = lesson => async signal => \{[\s\S]*?await openWired386DXBench[\s\S]*?return false;\s+vm\.stopAll\(\);[\s\S]*?props\.onActivateTab\(CIRCUIT_TAB_INDEX\);/);
    assert.match(gui, /onOpenWired386DX=\{openWired386DX\(WIRED_386DX_LESSON\)\}/);
    const circuit = overlay('components/tw-pseudocode/circuit-tab.jsx');
    assert.match(circuit, /if \(!benchPath && !providedData\) return;/);
    assert.match(circuit, /this\.retireCircuitDebugger\(wired386DX\);/);
    assert.match(circuit, /createWired386DXBoard=\{this\.state\.createWired386DXBoard\}/);
    assert.match(circuit, /createWired386DXCGAROM=\{this\.state\.createWired386DXCGAROM\}/);
    assert.match(circuit, /createWired386DXCircuitBoard=\{this\.state\.createWired386DXCircuitBoard\}/);
});


test('the drawn-circuit builder is optional in the pinned engine', () => {
    const createI80386DXCircuitBoard = () => {};
    assert.equal(wired386DXCircuitBoard({createI80386DXCircuitBoard}), createI80386DXCircuitBoard);
    assert.equal(wired386DXCircuitBoard({}), undefined);
});

test('the COM1 lesson requires both supplier capabilities and uses its own bench identity', async () => {
    const board = {createI80386DXMemoryBoard () {}, createI80386DXCOM1EchoROM: () => new Uint8Array()};
    const editor = {createI80386DXLesson () {}, WIRED_386DX_COM1: 'com1-echo-v1'};
    assert.equal(hasWired386DXCOM1(board, editor), true);
    assert.equal(hasWired386DXCOM1({}, editor), false);
    assert.equal(hasWired386DXCOM1(board, {}), false);
    const host = new EventTarget();
    host.addEventListener(benchEvent, event => {
        event.preventDefault();
        assert.equal(event.detail.exampleId, WIRED_386DX_COM1_LESSON);
        assert.equal(event.detail.device, 'i80386');
        event.detail.onResult({ok: true});
    });
    assert.equal(await openWired386DXBench(host, {
        lesson: WIRED_386DX_COM1_LESSON,
        loadDocument(lesson) {
            assert.equal(lesson, WIRED_386DX_COM1_LESSON);
            return fixture;
        }
    }), true);
});

test('NE2000 requires both packages and does not change the default VGA lesson', async () => {
    let probes = 0;
    const board = {
        createI80386DXCircuitBoard() {},
        createI80386DXMemoryBoard(options) {
            probes++;
            return {networkCard: options.network};
        }
    };
    const editor = {
        WIRED_386DX_VGA_PC: 'vga',
        createVGAColorDiskette() {},
        createI80386DXLesson: (factory, options) => options
    };
    assert.deepEqual(wired386DXLessons(board, editor), [WIRED_386DX_VGA_LESSON]);
    assert.equal(probes, 0);
    editor.hasWired386DXNetwork = () => true;
    for (const createI80386DXMemoryBoard of [() => ({}), () => { throw new Error('Unsupported'); }]) {
        const old = {...board, createI80386DXMemoryBoard};
        assert.deepEqual(wired386DXLessons(old, editor), [WIRED_386DX_VGA_LESSON]);
        assert.throws(() => buildWired386DXDocument(WIRED_386DX_NETWORK_LESSON, old, editor), /NE2000/);
    }
    assert.deepEqual(wired386DXLessons(board, editor), [WIRED_386DX_VGA_LESSON, WIRED_386DX_NETWORK_LESSON]);
    assert.deepEqual(buildWired386DXDocument(WIRED_386DX_NETWORK_LESSON, board, editor), {profile: 'vga', network: true});
    assert.deepEqual(buildWired386DXDocument(WIRED_386DX_VGA_LESSON, board, editor), {profile: 'vga'});
    assert.equal(probes, 1);
});

test('the NE2000 option tracks a real LAN fixture on the installed VGA PC', async () => {
    const board = await import('cw-board/experimental/i80386dx-memory-board.js');
    const editor = await import('cw-circuit-ui/model/i80386dx-wired-lesson.js');
    const option = wired386DXLessons(board, editor).includes(WIRED_386DX_NETWORK_LESSON);
    const supportsLAN = typeof editor.hasWired386DXNetwork === 'function' &&
        Boolean(board.createI80386DXMemoryBoard({enabled: true, cpuPackage: 'pga132', network: true}).networkCard);
    assert.equal(option, supportsLAN);
    if (!option) return;
    const doc = buildWired386DXDocument(WIRED_386DX_NETWORK_LESSON, board, editor);
    assert.equal(editor.wired386DXProfile(doc.parts), editor.WIRED_386DX_VGA_PC);
    assert.equal(editor.hasWired386DXNetwork(doc.parts), true);
    assert.equal(editor.hasWired386DXNetwork(buildWired386DXDocument(WIRED_386DX_VGA_LESSON, board, editor).parts), false);
});

test('a lesson is offered when both packages have what it needs', async () => {
    const [board, editor] = await Promise.all([
        import('cw-board/experimental/i80386dx-memory-board.js'), import('cw-circuit-ui/model/i80386dx-wired-lesson.js')
    ]);
    const network = hasWired386DXNetwork(board, editor) ? [WIRED_386DX_NETWORK_LESSON] : [];
    assert.deepEqual(wired386DXLessons(board, editor),
        [WIRED_386DX_COM1_LESSON, WIRED_386DX_IRQ_LESSON, WIRED_386DX_CGA_LESSON, WIRED_386DX_PC_LESSON, WIRED_386DX_VGA_LESSON, ...network]);
    assert.deepEqual(wired386DXLessons({...board, createI80386DXCGARingsROM: undefined}, editor),
        [WIRED_386DX_COM1_LESSON, WIRED_386DX_IRQ_LESSON, WIRED_386DX_PC_LESSON, WIRED_386DX_VGA_LESSON, ...network]);
    assert.deepEqual(wired386DXLessons({...board, createI80386DXCircuitBoard: undefined}, editor),
        [WIRED_386DX_COM1_LESSON, WIRED_386DX_IRQ_LESSON, WIRED_386DX_CGA_LESSON]);
    for (const [b, e] of [
        [{...board, createI80386DXMemoryBoard: undefined}, editor],
        [board, {...editor, createI80386DXLesson: undefined}]
    ]) {
        assert.deepEqual(wired386DXLessons(b, e), []);
        assert.throws(() => buildWired386DXDocument(WIRED_386DX_LESSON, b, e), /memory lesson/);
    }
    assert.deepEqual(wired386DXLessons(board, {}), []);
});

test('the timer ROM reaches CircuitDesigner only when both suppliers support IRQ0', async () => {
    const board = await import('cw-board/experimental/i80386dx-memory-board.js');
    const editor = await import('cw-circuit-ui/model/i80386dx-wired-lesson.js');
    assert.equal(hasWired386DXIRQ(board, editor), true);
    assert.equal(hasWired386DXIRQ(board, {...editor, WIRED_386DX_IRQ: undefined}), false);
    assert.equal(hasWired386DXIRQ({...board, createI80386DXMemoryBoard: undefined}, editor), false);
    const missing = {...board, createI80386DXTimerInterruptROM: undefined};
    assert.equal(wired386DXLessons(missing, editor).includes(WIRED_386DX_IRQ_LESSON), false);
    assert.throws(() => buildWired386DXDocument(WIRED_386DX_IRQ_LESSON, missing, editor), /timer interrupt/);
    const circuit = overlay('components/tw-pseudocode/circuit-tab.jsx');
    assert.match(circuit, /createWired386DXInterruptROM: wired386DXInterruptROM\(wired386DXBoard\)/);
    assert.match(circuit, /createWired386DXInterruptROM=\{this\.state\.createWired386DXInterruptROM\}/);
    assert.match(overlay('components/gui/gui.jsx'),
        /onOpenWired386DXIRQ=\{wired386DXLessons\.includes\(WIRED_386DX_IRQ_LESSON\) \?\s+openWired386DX\(WIRED_386DX_IRQ_LESSON\)/);
});

test('IRQ0 wakes the halted CPU through the drawn timer wire and reports vector 8', async () => {
    const board = await import('cw-board/experimental/i80386dx-memory-board.js');
    const editor = await import('cw-circuit-ui/model/i80386dx-wired-lesson.js');
    const {startI80386DXLessonExecution} = await import('cw-circuit-ui/model/i80386dx-lesson-execution.js');
    const host = new EventTarget();
    let received;
    host.addEventListener(benchEvent, event => {
        event.preventDefault();
        received = event.detail;
        received.onResult({ok: true});
    });
    assert.equal(await openWired386DXBench(host, {
        lesson: WIRED_386DX_IRQ_LESSON,
        loadDocument: lesson => buildWired386DXDocument(lesson, board, editor)
    }), true);
    assert.equal(received.exampleId, WIRED_386DX_IRQ_LESSON);
    assert.equal(received.openInstruments, undefined);
    const saved = JSON.parse(JSON.stringify(received.data));
    assert.equal(editor.wired386DXProfile(saved.parts), editor.WIRED_386DX_IRQ);
    const run = (document, createCircuitBoard = wired386DXCircuitBoard(board)) => {
        const queue = [];
        const receipts = [];
        startI80386DXLessonExecution(document, board.createI80386DXMemoryBoard, value => receipts.push(value), {
            createCircuitBoard,
            createInterruptROM: wired386DXInterruptROM(board),
            schedule: callback => queue.push(callback)
        });
        for (let i = 0; i < 100 && queue.length; i++) queue.shift()();
        assert.equal(queue.length, 0, 'timer execution must finish within the slice budget');
        return receipts;
    };
    const receipts = run(saved);
    assert.ok(receipts.some(r => r.status === 'running' && r.irq.waiting));
    const final = receipts.at(-1);
    assert.equal(final.status, 'halted');
    assert.equal(final.postByte, 0x86);
    assert.deepEqual(final.irq, {waiting: false, count: 1, vector: 8, pending: 0, inService: 0});
    // A build without the drawn-circuit factory uses the direct-wired path.
    const direct = run(saved, null);
    assert.deepEqual(direct, receipts);
    const wires = saved.wires.filter(w => w.to.part !== 'pic' || w.to.terminal !== 'ir0');
    assert.equal(saved.wires.length - wires.length, 1);
    const broken = run({...saved, wires}).at(-1);
    assert.equal(broken.status, 'faulted');
    assert.match(broken.error, /pic\.ir0/);
    assert.equal(broken.postByte, null);
    assert.equal(broken.irq.count, 0);
    assert.equal(run(saved).at(-1).postByte, 0x86);
});

test('the VGA handoff delivers an actual video PC and keeps serial and memory lessons separate', async () => {
    const board = await import('cw-board/experimental/i80386dx-memory-board.js');
    const editor = await import('cw-circuit-ui/model/i80386dx-wired-lesson.js');
    assert.equal(hasWired386DXVGA(board, {...editor, WIRED_386DX_VGA_PC: undefined}), false);
    assert.equal(hasWired386DXVGA({...board, createI80386DXMemoryBoard: undefined}, editor), false);
    const network = hasWired386DXNetwork(board, editor) ? [WIRED_386DX_NETWORK_LESSON] : [];
    assert.deepEqual(wired386DXLessons(board, editor).filter(isWired386DXVideoLesson),
        [WIRED_386DX_CGA_LESSON, WIRED_386DX_PC_LESSON, WIRED_386DX_VGA_LESSON, ...network]);
    assert.equal(isWired386DXVideoLesson(WIRED_386DX_LESSON), false);
    const host = new EventTarget();
    let received;
    host.addEventListener(benchEvent, event => {
        event.preventDefault();
        received = event.detail;
        received.onResult({ok: true});
    });
    assert.ok(await openWired386DXBench(host, {
        lesson: WIRED_386DX_VGA_LESSON,
        loadDocument: lesson => buildWired386DXDocument(lesson, board, editor)
    }));
    assert.equal(received.exampleId, 'i80386dx-vga');
    assert.equal(received.openInstruments, undefined);
    assert.equal(editor.wired386DXProfile(received.data.parts), editor.WIRED_386DX_VGA_PC);
    assert.ok(received.data.parts.some(part => part.id === 'vga'));
    assert.equal(received.data.parts.some(part => part.id === 'cga'), false);
    assert.throws(() => buildWired386DXDocument('unknown', board, editor), /Unknown/);
    assert.throws(() => buildWired386DXDocument(WIRED_386DX_VGA_LESSON, board, {}), /VGA/);
});

test('Controller sends UTF-8 lines atomically, decodes the echo and releases retired terminals', () => {
    let uartOutput;
    let unsubscribed = 0;
    let accepting = true;
    const sent = [];
    const terminal = createWired386DXCOM1Terminal({
        onSerial(callback) {
            uartOutput = callback;
            return () => { unsubscribed++; };
        },
        sendSerialBytes(bytes) {
            if (!accepting) return false;
            sent.push([...bytes]);
            return true;
        }
    }, {title: 'COM1', help: 'Run the circuit.'});
    assert.equal(terminal.maxInputBytes, 255);
    assert.equal(terminal.send('Gö'), true);
    assert.deepEqual(sent, [[0x47, 0xc3, 0xb6, 10]]);
    accepting = false;
    assert.equal(terminal.send('Rejected'), false);
    assert.equal(sent.length, 1);
    const outputs = [];
    const close = terminal.subscribe(text => outputs.push(text));
    for (const byte of sent[0]) uartOutput(byte);
    assert.deepEqual(outputs, ['', 'G', 'Gö', 'Gö\n']);
    close();
    const replay = [];
    terminal.subscribe(text => replay.push(text));
    terminal.dispose();
    terminal.dispose();
    uartOutput(0x41);
    assert.deepEqual(replay, ['Gö\n']);
    assert.equal(unsubscribed, 1);
    assert.equal(terminal.send('Retired'), false);
});

test('COM1 attaches separately from POST and releases on machine changes', () => {
    const gui = overlay('components/gui/gui.jsx');
    assert.match(gui, /onOpenWired386DXCOM1=\{wired386DXLessons\.includes\(WIRED_386DX_COM1_LESSON\) \? async signal =>/);
    assert.match(gui, /if \(!opened \|\| signal.aborted \|\| !isCurrent\(\)\) return false;[\s\S]*?setWiredCOM1Selected\(true\);[\s\S]*?setCircuitView\(\{fullWidth: false, dock: 'controller'\}\)/);
    assert.match(gui, /const onMachineChange = \(\) => \{\s+setWiredCOM1Selected\(false\)/);
    assert.match(gui, /batchOutput: true,[\s\S]*?help: locale =>[\s\S]*?\[wiredCOM1Selected, wiredCOM1Port\]/);
    assert.match(gui, /<CircuitTab onWired386DXTerminal=\{setWiredCOM1Port\}/);
    assert.match(gui, /machineTerminal=\{wiredCOM1Selected \? wiredCOM1Terminal : machineTerminal\}/);
    const circuit = overlay('components/tw-pseudocode/circuit-tab.jsx');
    assert.match(circuit, /onWired386DXTerminal=\{this.props.onWired386DXTerminal\}/);
    const manager = overlay('components/tw-pseudocode/machine-manager.jsx');
    assert.match(manager, /wired386COM1: circuit && group.wired386COM1/);
});

test('accepted video lessons open Controller and a refused handoff leaves the current machine alone', async () => {
    const actions = [];
    let accepted = false;
    const vm = {runtime: {}, stopAll: () => actions.push('stop')};
    const open = useProduction('    const openWired386DX =', '    const focusMachineController =', {
        vm, window: {}, WIRED_386DX_LESSON, WIRED_386DX_VGA_LESSON, isWired386DXVideoLesson,
        wired386DXLessons: [WIRED_386DX_PC_LESSON, WIRED_386DX_CGA_LESSON],
        openWired386DXBench: async () => accepted, announceMachineChange: () => actions.push('retire'),
        setStandaloneMachine: value => actions.push(['standalone', value]),
        setWiredVideoSelected: value => actions.push(['video', value]),
        controllerPanel: {setMode: mode => actions.push(mode)},
        setCircuitView: view => actions.push(view), isCollapsed: () => true, CIRCUIT_TAB_INDEX: 4,
        props: {onSetPaneSize: (...args) => actions.push(args), onActivateTab: tab => actions.push(tab)}
    }, 'return openWired386DX;');
    const signal = new AbortController().signal;
    assert.equal(await open(WIRED_386DX_VGA_LESSON)(signal), false);
    assert.deepEqual(actions, []);
    accepted = true;
    for (const lesson of [WIRED_386DX_PC_LESSON, WIRED_386DX_CGA_LESSON, WIRED_386DX_VGA_LESSON, WIRED_386DX_NETWORK_LESSON]) {
        assert.ok(await open(lesson)(signal));
        assert.deepEqual(actions.splice(0), ['stop', 'retire', ['standalone', false], ['video', true], 'play',
            {fullWidth: false, dock: 'controller'}, ['right', 'm'], 4]);
    }
    for (const lesson of [WIRED_386DX_LESSON, WIRED_386DX_IRQ_LESSON]) {
        assert.ok(await open(lesson)(signal));
        assert.deepEqual(actions.splice(0), ['stop', 'retire', ['standalone', false],
            {fullWidth: true, dock: 'off', rightPaneVisible: false}, 4]);
    }
});

test('the keyboard demo uses the actual drive box and preserves the boot disk and subsequent edits', async () => {
    const {createDisketteBox} = await import('cw-circuit-ui/model/diskette-box.js');
    const {createWired386DXSession} = await import('cw-circuit-ui/model/i80386dx-session.js');
    const {WIRED_386DX_PC} = await import('cw-circuit-ui/model/i80386dx-wired-lesson.js');
    const drives = createDisketteBox();
    const own = new Uint8Array(368640);
    drives.add('user.img', own);
    const session = createWired386DXSession(WIRED_386DX_PC, drives, {current: {}});
    const display = withWired386DXTypingDisk(session.display, 'en');
    const name = 'Keyboard demo.img';
    assert.deepEqual(display.disks().diskettes, [name, 'user.img']);
    assert.equal(drives.image, own);
    assert.equal(display.reinsertDiskette(name), true);
    assert.equal(drives.image.length, 1474560);
    assert.deepEqual([...drives.image.slice(510, 512)], [0x55, 0xaa]);
    drives.image[1024] = 123;
    assert.equal(display.reinsertDiskette('user.img'), true);
    assert.equal(drives.image, own);
    const localized = withWired386DXTypingDisk(session.display, 'de');
    assert.deepEqual(localized.disks().diskettes, ['user.img', name]);
    assert.equal(localized.reinsertDiskette(name), true);
    assert.equal(drives.image[1024], 123);
    assert.deepEqual(display.disks().diskettes, ['user.img', name]);
});

test('Controller handles a busy drive, same-name local media, localization and display-only cards', () => {
    const card = {onPicture () {}};
    assert.equal(withWired386DXTypingDisk(card, 'de'), card);
    assert.equal(withWired386DXTypingDisk(null, 'en'), null);
    const diskettes = [];
    const called = [];
    const display = withWired386DXTypingDisk({
        disks: () => ({diskettes}),
        insertDiskette: (image, name) => { called.push(['insert', name]); return false; },
        reinsertDiskette: name => { called.push(['select', name]); return true; }
    }, 'de-DE');
    const name = 'Tastaturdemo.img';
    assert.deepEqual(display.disks().diskettes, [name]);
    assert.equal(display.reinsertDiskette(name), false);
    diskettes.push(name);
    assert.deepEqual(display.disks().diskettes, [name]);
    assert.equal(display.reinsertDiskette(name), true);
    assert.deepEqual(called, [['insert', name], ['select', name]]);
});

test('Controller batches COM1 bursts, preserves partial UTF-8 and drops retired output', async () => {
    let receive;
    const terminal = createWired386DXCOM1Terminal({
        onSerial (callback) {
            receive = callback;
            return () => {};
        }
    }, {batchOutput: true});
    const updates = [];
    terminal.subscribe(text => updates.push(text));
    const bytes = new TextEncoder().encode('Grüße 🚀');
    for (const byte of bytes.slice(0, -1)) receive(byte);
    await Promise.resolve();
    assert.deepEqual(updates, ['', 'Grüße ']);
    receive(bytes.at(-1));
    receive(10);
    await Promise.resolve();
    assert.deepEqual(updates, ['', 'Grüße ', 'Grüße 🚀\n']);
    receive(65);
    terminal.dispose();
    await Promise.resolve();
    assert.equal(updates.length, 3);
});

test('Controller COM1 batching releases a removed subscriber before delivery and bounds retained text', async () => {
    let receive;
    const terminal = createWired386DXCOM1Terminal({
        onSerial (callback) {
            receive = callback;
            return () => {};
        }
    }, {batchOutput: true});
    const updates = [];
    const remove = terminal.subscribe(text => updates.push(text));
    receive(65);
    remove();
    const replay = [];
    terminal.subscribe(text => replay.push(text));
    for (const byte of new TextEncoder().encode('🚀' + 'x'.repeat(65535))) receive(byte);
    await Promise.resolve();
    assert.deepEqual(updates, ['']);
    assert.equal(replay.length, 2);
    assert.ok(replay.at(-1) === 'x'.repeat(65535));
    terminal.dispose();
});

test('the Controller keyboard disk boots the checked-in assembly source', async () => {
    const {assembleRaw} = await import('cw-board/i8086-asm.js');
    const source = readFileSync(new URL('./fixtures/wired-386dx-keyboard.asm', import.meta.url), 'utf8');
    const binary = assembleRaw(source, 0x7c00);
    assert.ok(binary.length <= 510);
    const expected = new Uint8Array(512);
    expected.set(binary);
    expected.set([0x55, 0xaa], 510);
    assert.deepEqual(typingDiskette().subarray(0, 512), expected);
});
