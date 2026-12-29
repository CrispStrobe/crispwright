// MUSIC-01 uses active-low buttons on the low nibble of VIA A. Apply the
// Controller pull-ups only at the adapter input, never to the electrical nets.
export function workstationKeys (board, config) {
    if (!Array.isArray(board?.nets) || typeof board.readPin !== 'function') return null;
    const chips = config?.chips || [];
    const via = chips.find(chip => chip.kind === 'via' && chip.at === 0x7000);
    const vdp = chips.find(chip => chip.kind === 'vdp' && chip.at === 0x6000);
    if (!via || !vdp || !chips.some(chip => chip.kind === 'psg8912' && chip.at === 0x4000)) return null;

    const bits = new Map([0, 1, 2, 3].map(i => [via.name + '.PA' + i, 1 << i]));
    let nets;
    let connected;
    let pressed = 0;
    function readPin (pin) {
        const bit = bits.get(pin);
        if (!bit) return board.readPin(pin);
        // Board.setNetlist replaces the array. Recompute once per edit,
        // outside the ROM's hot polling loop.
        if (nets !== board.nets) {
            nets = board.nets;
            connected = 0;
            for (const net of nets) {
                if (net.terminals.length < 2) continue;
                for (const {part, terminal} of net.terminals) {
                    if (part === via.name) connected |= bits.get(part + '.' + String(terminal).toUpperCase()) || 0;
                }
            }
        }
        if (connected & bit) return board.readPin(pin);
        const drive = board.getPinState?.(pin);
        if (drive && drive.mode !== 'input') return board.readPin(pin);
        return (pressed & bit) ? 0 : 1;
    }
    return {board, screen: vdp.name, readPin, setButtons (mask) { pressed = mask & 15; }};
}

// Match Circuit UI's VDP directions. Keep aliases separate so releasing S
// while ArrowDown is still held does not terminate the note.
const directions = new Map([
    ['arrowdown', 1], ['s', 1], ['arrowup', 2], ['w', 2],
    ['arrowright', 4], ['d', 4], ['arrowleft', 8], ['a', 8]
]);

export function bindWorkstationScreen (canvas, runtime, partId) {
    const doc = canvas.ownerDocument;
    const win = doc.defaultView;
    const held = new Set();
    let input = null;
    function release () {
        if (held.size) input.setButtons(0);
        held.clear();
    }
    function clearBindings () {
        canvas.removeAttribute('tabindex');
        canvas.removeAttribute('aria-keyshortcuts');
        canvas.removeAttribute('title');
    }
    function refresh () {
        const keys = runtime.bwRunBoard ? runtime.bwWorkstationKeys : runtime.machineBus?.workstationInput?.();
        const activeBoard = runtime.bwRunBoard || runtime.circuitBoard;
        const next = keys && keys.board === activeBoard && keys.screen === partId ? keys : null;
        if (next === input) return;
        release();
        input = next;
        if (input) {
            canvas.tabIndex = 0;
            canvas.setAttribute('title', '↓ S · ↑ W · → D · ← A');
            canvas.setAttribute('aria-keyshortcuts', 'ArrowDown ArrowUp ArrowRight ArrowLeft S W D A');
        } else clearBindings();
    }
    function focus () {
        refresh();
        if (input) canvas.focus({preventScroll: true});
    }
    function key (event) {
        refresh();
        const name = event.key.toLowerCase();
        if (!input || !directions.has(name)) return;
        if (event.type === 'keydown') {
            if (event.altKey || event.metaKey || event.ctrlKey || event.isComposing) return;
            if (event.repeat && !held.has(name)) return;
            held.add(name);
        } else if (!held.delete(name)) return;
        event.preventDefault();
        event.stopPropagation();
        if (event.repeat) return;
        let mask = 0;
        for (const keyName of held) mask |= directions.get(keyName);
        input.setButtons(mask);
    }
    refresh();
    const events = [
        [win, 'cw-board-ready', refresh], [win, 'cw-stage-machine-changed', refresh],
        [canvas, 'pointerdown', focus],
        [canvas, 'keydown', key], [canvas, 'keyup', key], [canvas, 'blur', release],
        [win, 'blur', release], [doc, 'visibilitychange', release]
    ];
    for (const [node, type, listener] of events) node.addEventListener(type, listener);
    return () => {
        for (const [node, type, listener] of events) node.removeEventListener(type, listener);
        release();
        if (input) clearBindings();
    };
}
