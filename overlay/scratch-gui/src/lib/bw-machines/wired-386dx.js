import {requestExampleHandoff} from '../example-bench.js';

export const WIRED_386DX_LESSON = 'i80386dx-memory';

export const WIRED_386DX_COM1_LESSON = 'i80386dx-com1';

export const WIRED_386DX_IRQ_LESSON = 'i80386dx-irq';

export const WIRED_386DX_CGA_LESSON = 'i80386dx-cga';

export const WIRED_386DX_PC_LESSON = 'i80386dx-pc';
export const WIRED_386DX_VGA_LESSON = 'i80386dx-vga';
export const WIRED_386DX_NETWORK_LESSON = 'i80386dx-network';

export const isWired386DXVideoLesson = lesson =>
    [WIRED_386DX_CGA_LESSON, WIRED_386DX_PC_LESSON, WIRED_386DX_VGA_LESSON, WIRED_386DX_NETWORK_LESSON].includes(lesson);

export const loadWired386DXBoardModule = () => import(
    /* webpackChunkName: "cw-board" */ 'cw-board/experimental/i80386dx-memory-board.js');
const loadWired386DXEditorModule = () => import(
    /* webpackChunkName: "cw-circuit-ui" */ 'cw-circuit-ui/model/i80386dx-wired-lesson.js');

export const wired386DXEchoROM = board => Reflect.get(board, 'createI80386DXCOM1EchoROM');

export const wired386DXInterruptROM = board => Reflect.get(board, 'createI80386DXTimerInterruptROM');

export const wired386DXCGAROM = board => Reflect.get(board, 'createI80386DXCGARingsROM');

// Runs breadboarded and changed circuits. Older engine pins lack it.
export const wired386DXCircuitBoard = board => Reflect.get(board, 'createI80386DXCircuitBoard');

const canBuildLesson = (board, editor) =>
    typeof board.createI80386DXMemoryBoard === 'function' && typeof editor.createI80386DXLesson === 'function';

export const hasWired386DXCOM1 = (board, editor) =>
    canBuildLesson(board, editor) && typeof wired386DXEchoROM(board) === 'function' &&
    typeof Reflect.get(editor, 'WIRED_386DX_COM1') === 'string';

export const hasWired386DXIRQ = (board, editor) =>
    canBuildLesson(board, editor) && typeof wired386DXInterruptROM(board) === 'function' &&
    typeof Reflect.get(editor, 'WIRED_386DX_IRQ') === 'string';

export const hasWired386DXCGA = (board, editor) =>
    canBuildLesson(board, editor) && typeof wired386DXCGAROM(board) === 'function' &&
    typeof Reflect.get(editor, 'WIRED_386DX_CGA') === 'string';

// Both PCs boot disk images. Only the standalone rings lesson needs the CGA ROM.
const canBuildPC = (board, editor) =>
    canBuildLesson(board, editor) && typeof wired386DXCircuitBoard(board) === 'function';

export const hasWired386DXPC = (board, editor) =>
    canBuildPC(board, editor) && typeof Reflect.get(editor, 'WIRED_386DX_PC') === 'string';

export const hasWired386DXVGA = (board, editor) =>
    canBuildPC(board, editor) && typeof Reflect.get(editor, 'WIRED_386DX_VGA_PC') === 'string' &&
    typeof editor.createVGAColorDiskette === 'function';

// Older boards silently ignore the network option. Probe the smallest board
// once per factory, without booting a PC or retaining its RAM.
const networkSupport = new WeakMap();
export const hasWired386DXNetwork = (board, editor) => {
    if (!hasWired386DXVGA(board, editor) || typeof Reflect.get(editor, 'hasWired386DXNetwork') !== 'function') {
        return false;
    }
    const create = board.createI80386DXMemoryBoard;
    if (!networkSupport.has(create)) {
        try {
            networkSupport.set(create, Boolean(create({enabled: true, network: true}).networkCard));
        } catch {
            networkSupport.set(create, false);
        }
    }
    return networkSupport.get(create);
};

const OPTIONAL_LESSONS = {
    [WIRED_386DX_COM1_LESSON]: {name: 'COM1', profile: 'WIRED_386DX_COM1', supported: hasWired386DXCOM1},
    [WIRED_386DX_IRQ_LESSON]: {name: 'timer interrupt', profile: 'WIRED_386DX_IRQ', supported: hasWired386DXIRQ},
    [WIRED_386DX_CGA_LESSON]: {name: 'color graphics', profile: 'WIRED_386DX_CGA', supported: hasWired386DXCGA},
    [WIRED_386DX_PC_LESSON]: {name: 'PC', profile: 'WIRED_386DX_PC', supported: hasWired386DXPC},
    [WIRED_386DX_VGA_LESSON]: {name: 'VGA PC', profile: 'WIRED_386DX_VGA_PC', supported: hasWired386DXVGA},
    [WIRED_386DX_NETWORK_LESSON]: {
        name: 'VGA PC with NE2000', profile: 'WIRED_386DX_VGA_PC', supported: hasWired386DXNetwork
    }
};

/** The lessons beyond the memory lesson that both packages of this build can run. */
export const wired386DXLessons = (board, editor) =>
    Object.keys(OPTIONAL_LESSONS).filter(lesson => OPTIONAL_LESSONS[lesson].supported(board, editor));

export async function loadWired386DXLessons () {
    return wired386DXLessons(...await Promise.all([loadWired386DXBoardModule(), loadWired386DXEditorModule()]));
}

async function loadWired386DXDocument (lesson) {
    const [board, editor] = await Promise.all([
        loadWired386DXBoardModule(),
        loadWired386DXEditorModule(),
        // fromJSON resolves the PGA terminal names at load time.
        import(/* webpackChunkName: "cw-circuit-ui" */ 'cw-circuit-ui/model/sidecar-loader.js')
    ]);
    return buildWired386DXDocument(lesson, board, editor);
}

export function buildWired386DXDocument (lesson, board, editor) {
    if (lesson !== WIRED_386DX_LESSON && !Object.hasOwn(OPTIONAL_LESSONS, lesson)) {
        throw new Error('Unknown wired 386DX lesson.');
    }
    const optional = OPTIONAL_LESSONS[lesson];
    if (!optional && !canBuildLesson(board, editor)) {
        throw new Error('This build does not include the wired 386DX memory lesson.');
    }
    if (optional && !optional.supported(board, editor)) {
        throw new Error(`This build does not include the wired 386DX ${optional.name} lesson.`);
    }
    const options = optional && {profile: Reflect.get(editor, optional.profile)};
    if (lesson === WIRED_386DX_NETWORK_LESSON) options.network = true;
    return editor.createI80386DXLesson(board.createI80386DXMemoryBoard, options);
}

export function createWired386DXCOM1Terminal (serial, {title, help, batchOutput = false}) {
    const listeners = new Set();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let text = '';
    let active = true;
    const buffer = new Uint8Array(batchOutput ? 256 : 1);
    let used = 0;
    let scheduled = false;
    let changed = false;
    const decode = () => {
        if (!used) return;
        const chunk = decoder.decode(buffer.subarray(0, used), {stream: true});
        used = 0;
        if (!chunk) return;
        text = (text + chunk).slice(-65536);
        // Keep a complete Unicode character at the start of the scrollback.
        if (text.charCodeAt(0) >= 0xdc00 && text.charCodeAt(0) <= 0xdfff) text = text.slice(1);
        changed = true;
    };
    const flush = () => {
        scheduled = false;
        if (!active) return;
        decode();
        if (!changed) return;
        changed = false;
        for (const listener of listeners) listener(text);
    };
    const unsubscribe = serial.onSerial(byte => {
        if (!active) return;
        buffer[used++] = byte;
        if (!batchOutput) return flush();
        if (used === buffer.length) decode();
        if (!scheduled) {
            scheduled = true;
            queueMicrotask(flush);
        }
    });
    return {
        title, help, focusOnOpen: true,
        // The wired UART queue holds 256 bytes including the final LF.
        maxInputBytes: 255,
        subscribe (listener) {
            if (!active) return () => {};
            listeners.add(listener);
            listener(text);
            return () => listeners.delete(listener);
        },
        send (line) {
            return active && serial.sendSerialBytes(encoder.encode(line + '\n'));
        },
        dispose () {
            if (!active) return;
            active = false;
            unsubscribe();
            listeners.clear();
        }
    };
}

export async function openWired386DXBench (host, {signal, isCurrent, lesson = WIRED_386DX_LESSON, loadDocument = loadWired386DXDocument} = {}) {
    const current = () => !signal?.aborted && isCurrent?.() !== false;
    if (!current()) return false;
    const data = await loadDocument(lesson);
    if (!current()) return false;
    const result = await requestExampleHandoff(host, 'bw-example-bench', {
        data, signal, isCurrent: current, exampleId: lesson, device: 'i80386'
    });
    if (!current() || result.cancelled) return false;
    if (!result.ok) throw new Error(result.error || 'Could not open the wired 386DX circuit.');
    return true;
}

/** BIOS keyboard demo. Assembled from test/fixtures/wired-386dx-keyboard.asm at 7C00h. */
export function typingDiskette () {
    const image = new Uint8Array(1474560);
    image.set([
        0xfa, 0x31, 0xc0, 0x8e, 0xd0, 0xbc, 0x00, 0x7c, 0x8e, 0xd8, 0xfc, 0xfb,
        0xb8, 0x03, 0x00, 0xcd, 0x10, 0x31, 0xdb, 0xbe, 0x08, 0x7d, 0xac, 0x84,
        0xc0, 0x74, 0x05, 0xe8, 0x80, 0x00, 0xeb, 0xf6, 0xe8, 0x76, 0x00, 0x88,
        0x16, 0x00, 0x05, 0x88, 0x16, 0x01, 0x05, 0x30, 0xe4, 0xcd, 0x16, 0x3c,
        0x1b, 0x75, 0x02, 0xfa, 0xf4, 0x84, 0xc0, 0x75, 0x05, 0xe8, 0x67, 0x00,
        0xeb, 0xed, 0x3c, 0x0d, 0x74, 0x11, 0x3c, 0x08, 0x74, 0x17, 0x3c, 0x09,
        0x74, 0x26, 0x3c, 0x20, 0x72, 0xdd, 0xe8, 0x2b, 0x00, 0xeb, 0xd8, 0xe8,
        0x48, 0x00, 0xb0, 0x0a, 0xe8, 0x43, 0x00, 0xeb, 0xc3, 0xe8, 0x39, 0x00,
        0x3a, 0x16, 0x00, 0x05, 0x76, 0xc5, 0xfe, 0xca, 0xe8, 0x75, 0x00, 0xe8,
        0x77, 0x00, 0xeb, 0xbb, 0xb0, 0x20, 0xe8, 0x07, 0x00, 0xf6, 0xc2, 0x07,
        0x75, 0xf6, 0xeb, 0xaf, 0xe8, 0x1f, 0x00, 0xe8, 0x17, 0x00, 0x84, 0xd2,
        0x75, 0x08, 0x88, 0x16, 0x00, 0x05, 0x88, 0x16, 0x01, 0x05, 0x3a, 0x16,
        0x01, 0x05, 0x76, 0x04, 0x88, 0x16, 0x01, 0x05, 0xc3, 0xb4, 0x03, 0xcd,
        0x10, 0xc3, 0xb4, 0x0e, 0xcd, 0x10, 0xc3, 0x50, 0xe8, 0xf2, 0xff, 0x58,
        0x80, 0xfc, 0x47, 0x74, 0x15, 0x80, 0xfc, 0x4f, 0x74, 0x16, 0x80, 0xfc,
        0x4b, 0x74, 0x17, 0x80, 0xfc, 0x4d, 0x74, 0x1c, 0x80, 0xfc, 0x53, 0x74,
        0x24, 0xc3, 0x8a, 0x16, 0x00, 0x05, 0xeb, 0x18, 0x8a, 0x16, 0x01, 0x05,
        0xeb, 0x12, 0x3a, 0x16, 0x00, 0x05, 0x76, 0xc4, 0xfe, 0xca, 0xeb, 0x08,
        0x3a, 0x16, 0x01, 0x05, 0x73, 0xba, 0xfe, 0xc2, 0xb4, 0x02, 0xcd, 0x10,
        0xc3, 0xe8, 0xb1, 0xff, 0x3a, 0x16, 0x01, 0x05, 0x73, 0xaa, 0xb8, 0x20,
        0x0a, 0xb9, 0x01, 0x00, 0xcd, 0x10, 0xe8, 0xa0, 0xff, 0x88, 0xd0, 0xfe,
        0xc0, 0x3a, 0x06, 0x01, 0x05, 0x75, 0x95, 0x88, 0x16, 0x01, 0x05, 0xc3,
        0x54, 0x59, 0x50, 0x45, 0x3a, 0x00
    ]);
    image.set([0x55, 0xaa], 510);
    return image;
}

// Keep the drive key stable across locale changes once the guest owns a copy.
const insertedDemoNames = new WeakMap();

// Offer an optional boot image in the existing Controller drive selector.
// Opening Machines must never insert a disk or change a guest's boot order.
export function withWired386DXTypingDisk (display, locale) {
    if (!display?.disks || !display.insertDiskette || !display.reinsertDiskette) return display;
    const label = insertedDemoNames.get(display) || (/^de/i.test(locale) ? 'Tastaturdemo.img' : 'Keyboard demo.img');
    return {
        ...display,
        disks () {
            const drives = display.disks();
            if (drives.diskettes.includes(label)) return drives;
            return {...drives, diskettes: [label, ...drives.diskettes]};
        },
        reinsertDiskette (name) {
            // A real file with this name always takes precedence. After the
            // first insertion the drive box also owns any guest edits.
            if (name === label && !display.disks().diskettes.includes(label)) {
                const inserted = display.insertDiskette(typingDiskette(), label);
                if (inserted) insertedDemoNames.set(display, label);
                return inserted;
            }
            return display.reinsertDiskette(name);
        }
    };
}
