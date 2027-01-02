// SPDX-License-Identifier: MIT
import {openC64} from './session.mjs';

const byId = id => document.getElementById(id);
const canvas = byId('screen');
const context = canvas.getContext('2d');
const image = context.createImageData(canvas.width, canvas.height);
const status = byId('status');

const joyKeys = new Map([
    ['ArrowUp', 0], ['ArrowDown', 1], ['ArrowLeft', 2], ['ArrowRight', 3], ['KeyZ', 4]
]);
const keyRows = [
    ['Backspace', 'Enter', 'ArrowRight', 'F7', 'F1', 'F3', 'F5', 'ArrowDown'],
    ['3', 'W', 'A', '4', 'Z', 'S', 'E', 'Shift'],
    ['5', 'R', 'D', '6', 'C', 'F', 'T', 'X'],
    ['7', 'Y', 'G', '8', 'B', 'H', 'U', 'V'],
    ['9', 'I', 'J', '0', 'M', 'K', 'O', 'N'],
    ['+', 'P', 'L', '-', '.', ':', '@', ','],
    ['£', '*', ';', 'Home', 'ShiftRight', '=', '↑', '/'],
    ['1', '←', 'Control', '2', ' ', 'Alt', 'Q', 'Escape']
];
const c64Keys = new Map(keyRows.flat().map((name, index) => [name, index]));
const shifted = new Map(Object.entries({
    '"': '2', '!': '1', '#': '3', '$': '4', '%': '5', '&': '6', "'": '7',
    '(': '8', ')': '9', '<': ',', '>': '.', '?': '/', ArrowLeft: 'ArrowRight',
    ArrowUp: 'ArrowDown', F2: 'F1', F4: 'F3', F6: 'F5', F8: 'F7'
}));
const heldJoy = new Map();
const heldKeys = new Map();
const pointers = new Map();
let c64, audio, paused, lastFrame, nextAudio, frame, stateKey, currentLabel, romsPromise;
let loadId = 0;
const audioSources = new Set();

function fetchBin(rel) {
    return fetch(new URL(rel, import.meta.url)).then(r => {
        if (!r.ok) throw new Error(`Could not load ${rel}`);
        return r.arrayBuffer().then(b => new Uint8Array(b));
    });
}

function getRoms() {
    romsPromise ??= Promise.all([
        fetchBin('../roms/basic.bin'),
        fetchBin('../roms/kernal.bin'),
        fetchBin('../roms/chargen.bin')
    ]).then(([basic, kernal, chargen]) => ({basic, kernal, chargen})).catch(error => {
        romsPromise = null;
        throw error;
    });
    return romsPromise;
}

function hashBytes(bytes) {
    let h = 2166136261;
    for (let i = 0; i < bytes.length; i++) h = Math.imul(h ^ bytes[i], 16777619);
    return `crispc64.state.${(h >>> 0).toString(16)}.${bytes.length}`;
}

function bytesToBase64(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(out);
}

function base64ToBytes(text) {
    const raw = atob(text);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return bytes;
}

function hasSavedState() {
    try { return Boolean(stateKey && localStorage.getItem(stateKey)); } catch { return false; }
}

function updateStateButtons() {
    const active = Boolean(c64);
    byId('save').disabled = !active;
    byId('export-state').disabled = !active;
    byId('load').disabled = !active || !hasSavedState();
}

function clearAudio() {
    for (const s of audioSources) s.stop();
    audioSources.clear();
    nextAudio = 0;
}

function playAudio() {
    if (audio?.state !== 'running' || byId('sound').getAttribute('aria-pressed') !== 'true') return;
    const pcm = c64.audio();
    if (!pcm.length) return;
    const buf = audio.createBuffer(1, pcm.length, 44100);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < pcm.length; i++) ch[i] = pcm[i] / 32768;
    const src = audio.createBufferSource();
    src.buffer = buf;
    src.connect(audio.destination);
    src.onended = () => { src.disconnect(); audioSources.delete(src); };
    nextAudio = Math.max(audio.currentTime + 0.015, nextAudio);
    src.start(nextAudio);
    audioSources.add(src);
    nextAudio += buf.duration;
}

function draw() {
    image.data.set(c64.pixels());
    context.putImageData(image, 0, 0);
}

function tick(now) {
    if (paused || !c64) return;
    const period = 1000 / 50.125;
    lastFrame ??= now - period;
    const elapsed = now - lastFrame;
    if (elapsed >= period) {
        const steps = Math.min(3, Math.floor(elapsed / period));
        lastFrame = now - elapsed % period;
        let joy = 0;
        for (const bit of heldJoy.values()) joy |= 1 << bit;
        for (const bit of pointers.values()) joy |= 1 << bit;
        for (let i = 0; i < steps; i++) {
            c64.step(joy);
            playAudio();
        }
        draw();
    }
    frame = requestAnimationFrame(tick);
}

function pause(value) {
    paused = value;
    cancelAnimationFrame(frame);
    clearAudio();
    lastFrame = undefined;
    byId('pause').textContent = paused ? 'Resume' : 'Pause';
    if (!paused) frame = requestAnimationFrame(tick);
}

function saveQuickState() {
    if (!c64 || !stateKey) return;
    try {
        localStorage.setItem(stateKey, bytesToBase64(c64.saveState()));
        updateStateButtons();
        status.textContent = `Saved state for ${currentLabel}.`;
    } catch (error) {
        status.textContent = error.message || 'Could not save state.';
    }
}

function loadQuickState() {
    if (!c64 || !stateKey) return;
    try {
        const raw = localStorage.getItem(stateKey);
        if (!raw) throw new Error('No saved state yet.');
        clearAudio();
        c64.loadState(base64ToBytes(raw));
        c64.step(0);
        draw();
        status.textContent = `Loaded state for ${currentLabel}.`;
    } catch (error) {
        status.textContent = error.message || 'Could not load state.';
    }
}

async function launch(label, kind, readBytes) {
    const id = ++loadId;
    status.textContent = `Loading ${label}…`;
    let fresh;
    try {
        const [roms, bytes] = await Promise.all([getRoms(), readBytes()]);
        fresh = await openC64(roms);
        if (id !== loadId) { fresh.close(); return; }
        if (kind === 'crt') {
            fresh.loadCrt(bytes);
        } else {
            fresh.boot(135);
            if (kind === 'prg') fresh.loadPrg(bytes, true);
        }
        c64?.close();
        c64 = fresh;
        fresh = null;
        stateKey = hashBytes(bytes);
        currentLabel = label;
        releaseInput();
        byId('joystick').setAttribute('aria-pressed', String(kind !== 'basic'));
        byId('pause').disabled = byId('reset').disabled = false;
        updateStateButtons();
        status.textContent = label;
        draw();
        pause(document.hidden);
    } catch (error) {
        fresh?.close();
        if (id === loadId) status.textContent = error.message;
    }
}

const loadDemo = () => void launch('CrispC64 MIT Demo', 'prg', () => fetchBin('../tests/demo_prg/crispc64_demo.prg'));

byId('basic').onclick = () => void launch('C64 BASIC', 'basic', () => new Uint8Array());
byId('demo').onclick = loadDemo;
byId('joystick').onclick = () => {
    releaseInput();
    const button = byId('joystick');
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    canvas.focus();
};
byId('media').onchange = event => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;
    const kind = file.name.toLowerCase().endsWith('.crt') ? 'crt' : 'prg';
    void launch(file.name, kind, async () => {
        if (file.size > 2 * 1024 * 1024) throw new Error('Choose a C64 program or cartridge up to 2 MiB.');
        return new Uint8Array(await file.arrayBuffer());
    });
};
byId('pause').onclick = () => { pause(!paused); canvas.focus(); };
byId('reset').onclick = () => { clearAudio(); c64.reset(); c64.step(0); draw(); canvas.focus(); };
byId('save').onclick = () => { saveQuickState(); canvas.focus(); };
byId('load').onclick = () => { loadQuickState(); canvas.focus(); };
byId('export-state').onclick = () => {
    if (!c64) return;
    try {
        const bytes = c64.saveState();
        const url = URL.createObjectURL(new Blob([bytes], {type: 'application/octet-stream'}));
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(currentLabel || 'crispc64').replace(/[^\w.-]+/g, '_')}.s1`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        status.textContent = `Exported state file (${bytes.length} bytes).`;
    } catch (error) { status.textContent = error.message; }
    canvas.focus();
};
byId('import-state').onchange = async event => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file || !c64) return;
    try {
        clearAudio();
        c64.loadState(new Uint8Array(await file.arrayBuffer()));
        c64.step(0);
        draw();
        status.textContent = `Loaded state from ${file.name}.`;
    } catch (error) { status.textContent = error.message; }
    canvas.focus();
};
byId('fullscreen').onclick = async () => {
    try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
    } catch { status.textContent = 'Full screen unavailable.'; }
};
byId('sound').onclick = async () => {
    const btn = byId('sound');
    const enable = btn.getAttribute('aria-pressed') !== 'true';
    try {
        if (enable) { audio ??= new AudioContext(); await audio.resume(); } else clearAudio();
        btn.setAttribute('aria-pressed', String(enable));
    } catch { status.textContent = 'Audio unavailable.'; }
};
function syncKeys() {
    c64?.clearKeys();
    for (const sequence of heldKeys.values()) {
        for (const code of sequence) c64?.keyDown(code);
    }
}
function releaseInput() {
    heldJoy.clear();
    heldKeys.clear();
    pointers.clear();
    syncKeys();
}
canvas.onkeydown = event => {
    if (!c64 || event.metaKey || event.ctrlKey || event.altKey) return;
    if (byId('joystick').getAttribute('aria-pressed') === 'true' && joyKeys.has(event.code)) {
        event.preventDefault();
        heldJoy.set(event.code, joyKeys.get(event.code));
        return;
    }
    const key = event.key.length === 1 ? event.key.toUpperCase() : event.key;
    const shiftedKey = shifted.get(key);
    const code = c64Keys.get(shiftedKey ?? key);
    if (code === undefined) return;
    event.preventDefault();
    heldKeys.set(event.code, shiftedKey ? [c64Keys.get('Shift'), code] : [code]);
    syncKeys();
};
canvas.onkeyup = event => {
    if (heldJoy.delete(event.code)) event.preventDefault();
    if (heldKeys.delete(event.code)) {
        event.preventDefault();
        syncKeys();
    }
};
canvas.onblur = releaseInput;
for (const btn of document.querySelectorAll('[data-joy]')) {
    const release = e => pointers.delete(e.pointerId);
    btn.onpointerdown = e => { btn.setPointerCapture(e.pointerId); pointers.set(e.pointerId, Number(btn.dataset.joy)); };
    btn.onpointerup = btn.onpointercancel = btn.onlostpointercapture = release;
}
document.addEventListener('visibilitychange', () => { if (document.hidden && c64) pause(true); });
function stop() {
    ++loadId;
    cancelAnimationFrame(frame);
    releaseInput();
    clearAudio();
    c64?.close();
    c64 = null;
    if (audio && audio.state !== 'closed') void audio.close();
}
document.addEventListener('crispc64-stop', stop, {once: true});
window.addEventListener('pagehide', event => {
    if (event.persisted) {
        if (c64) pause(true);
    } else stop();
});
loadDemo();
