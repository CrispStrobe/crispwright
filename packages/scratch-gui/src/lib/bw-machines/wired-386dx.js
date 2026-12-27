import {requestExampleHandoff} from '../example-bench.js';

export const WIRED_386DX_LESSON = 'i80386dx-memory';

export const WIRED_386DX_COM1_LESSON = 'i80386dx-com1';

export const WIRED_386DX_IRQ_LESSON = 'i80386dx-irq';

export const WIRED_386DX_CGA_LESSON = 'i80386dx-cga';

export const WIRED_386DX_PC_LESSON = 'i80386dx-pc';
export const WIRED_386DX_VGA_LESSON = 'i80386dx-vga';

export const isWired386DXVideoLesson = lesson =>
    [WIRED_386DX_CGA_LESSON, WIRED_386DX_PC_LESSON, WIRED_386DX_VGA_LESSON].includes(lesson);

export const loadWired386DXBoardModule = () => import(
    /* webpackChunkName: "cw-board" */ 'cw-board/experimental/i80386dx-memory-board.js');
const loadWired386DXEditorModule = () => import(
    /* webpackChunkName: "cw-circuit-ui" */ 'cw-circuit-ui/model/i80386dx-wired-lesson.js');

export const wired386DXEchoROM = board => Reflect.get(board, 'createI80386DXCOM1EchoROM');

export const wired386DXInterruptROM = board => Reflect.get(board, 'createI80386DXTimerInterruptROM');

export const wired386DXCGAROM = board => Reflect.get(board, 'createI80386DXCGARingsROM');

// Runs breadboarded and changed circuits. Older engine pins lack it.
export const wired386DXCircuitBoard = board => Reflect.get(board, 'createI80386DXCircuitBoard');

export const hasWired386DXCOM1 = (board, editor) =>
    typeof wired386DXEchoROM(board) === 'function' && typeof Reflect.get(editor, 'WIRED_386DX_COM1') === 'string';

export const hasWired386DXIRQ = (board, editor) =>
    typeof board.createI80386DXMemoryBoard === 'function' && typeof wired386DXInterruptROM(board) === 'function' &&
    typeof Reflect.get(editor, 'WIRED_386DX_IRQ') === 'string';

export const hasWired386DXCGA = (board, editor) =>
    typeof wired386DXCGAROM(board) === 'function' && typeof Reflect.get(editor, 'WIRED_386DX_CGA') === 'string';

// The PC draws with the graphics card, and its hardware comes from the drawing.
export const hasWired386DXPC = (board, editor) => typeof wired386DXCGAROM(board) === 'function' &&
    typeof wired386DXCircuitBoard(board) === 'function' && typeof Reflect.get(editor, 'WIRED_386DX_PC') === 'string';

export const hasWired386DXVGA = (board, editor) =>
    typeof board.createI80386DXMemoryBoard === 'function' && typeof wired386DXCircuitBoard(board) === 'function' &&
    typeof Reflect.get(editor, 'WIRED_386DX_VGA_PC') === 'string' && typeof editor.createVGAColorDiskette === 'function';

const OPTIONAL_LESSONS = {
    [WIRED_386DX_COM1_LESSON]: {name: 'COM1', profile: 'WIRED_386DX_COM1', supported: hasWired386DXCOM1},
    [WIRED_386DX_IRQ_LESSON]: {name: 'timer interrupt', profile: 'WIRED_386DX_IRQ', supported: hasWired386DXIRQ},
    [WIRED_386DX_CGA_LESSON]: {name: 'color graphics', profile: 'WIRED_386DX_CGA', supported: hasWired386DXCGA},
    [WIRED_386DX_PC_LESSON]: {name: 'PC', profile: 'WIRED_386DX_PC', supported: hasWired386DXPC},
    [WIRED_386DX_VGA_LESSON]: {name: 'VGA PC', profile: 'WIRED_386DX_VGA_PC', supported: hasWired386DXVGA}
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
    if (optional && !optional.supported(board, editor)) {
        throw new Error(`This build does not include the wired 386DX ${optional.name} lesson.`);
    }
    const options = optional && {profile: Reflect.get(editor, optional.profile)};
    return editor.createI80386DXLesson(board.createI80386DXMemoryBoard, options);
}

export function createWired386DXCOM1Terminal (serial, {title, help}) {
    const listeners = new Set();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let text = '';
    let active = true;
    const unsubscribe = serial.onSerial(byte => {
        if (!active) return;
        const chunk = decoder.decode(Uint8Array.of(byte), {stream: true});
        if (!chunk) return;
        text = (text + chunk).slice(-65536);
        for (const listener of listeners) listener(text);
    });
    return {
        title, help, focusOnOpen: true,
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
