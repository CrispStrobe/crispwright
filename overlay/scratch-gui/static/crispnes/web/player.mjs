// SPDX-License-Identifier: MIT
import {maxRomBytes, openCartridge} from './session.mjs';

const byId = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const embedded = query.has('embedded');
const jsEngine = query.get('engine') === 'jsnes';
const enginePicker = byId('engine');
enginePicker.hidden = embedded;
enginePicker.value = jsEngine ? 'jsnes' : 'crispnes';
enginePicker.onchange = () => {
    query.set('engine', enginePicker.value);
    location.search = query.toString();
};
if (jsEngine) {
    for (const control of document.querySelectorAll('[data-wasm-only]')) control.hidden = true;
}
const canvas = byId('screen');
const context = canvas.getContext('2d');
const image = context.createImageData(canvas.width, canvas.height);
const status = byId('status');
const debug = byId('debug');
const debugStatus = byId('debug-status');
const hex = (value, digits = 4) => value.toString(16).toUpperCase().padStart(digits, '0');
const parseAddress = text => /^[0-9a-f]{1,4}$/i.test(text) ? parseInt(text, 16) : null;
const demo = new URL('../tests/demo_rom/crispnes_demo.nes', import.meta.url);
const buttons = new Map([
    ['KeyZ', 0], ['KeyX', 1], ['ShiftLeft', 2], ['ShiftRight', 2], ['Enter', 3],
    ['ArrowUp', 4], ['ArrowDown', 5], ['ArrowLeft', 6], ['ArrowRight', 7]
]);
const keys = new Map();
const pointers = new Map();
let cartridge, audio, paused, lastFrame, nextAudio, frame, stateKey, currentLabel;
let loadId = 0;
const audioSources = new Set();

function hashRom(bytes) {
    let h = 2166136261;
    for (let i = 0; i < bytes.length; i++) {
        h = Math.imul(h ^ bytes[i], 16777619);
    }
    return `crispnes.state.${(h >>> 0).toString(16)}.${bytes.length}`;
}

function bytesToBase64(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
        out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(out);
}

function base64ToBytes(text) {
    const raw = atob(text);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return bytes;
}

function hasSavedState() {
    try {
        return Boolean(stateKey && localStorage.getItem(stateKey));
    } catch {
        return false;
    }
}

function updateStateButtons() {
    const active = Boolean(cartridge);
    byId('save').disabled = !active;
    byId('export-state').disabled = !active;
    byId('load').disabled = !active || !hasSavedState();
}

function saveQuickState() {
    if (!cartridge || !stateKey) return;
    try {
        const bytes = cartridge.saveState();
        localStorage.setItem(stateKey, bytesToBase64(bytes));
        updateStateButtons();
        status.textContent = `Saved state for ${currentLabel}.`;
    } catch (error) {
        status.textContent = error.message || 'Could not save state.';
    }
}

function loadQuickState() {
    if (!cartridge || !stateKey) return;
    try {
        const raw = localStorage.getItem(stateKey);
        if (!raw) throw new Error('No saved state for this cartridge yet.');
        clearAudio();
        cartridge.loadState(base64ToBytes(raw));
        cartridge.step();
        draw();
        inspect();
        status.textContent = `Loaded state for ${currentLabel}.`;
    } catch (error) {
        status.textContent = error.message || 'Could not load state.';
    }
}

function clearAudio() {
    for (const source of audioSources) source.stop();
    audioSources.clear();
    nextAudio = 0;
}

function playAudio() {
    if (audio?.state !== 'running' || byId('sound').getAttribute('aria-pressed') !== 'true') return;
    const pcm = cartridge.audio();
    if (!pcm.length) return;
    const buffer = audio.createBuffer(1, pcm.length, 44100);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < pcm.length; i++) channel[i] = pcm[i] / 32768;
    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.connect(audio.destination);
    source.onended = () => {
        source.disconnect();
        audioSources.delete(source);
    };
    nextAudio = Math.max(audio.currentTime + 0.015, nextAudio);
    source.start(nextAudio);
    audioSources.add(source);
    nextAudio += buffer.duration;
}

function draw() {
    image.data.set(cartridge.pixels());
    context.putImageData(image, 0, 0);
}

function inspect() {
    if (debug.hidden || !cartridge) return;
    const registers = cartridge.registers();
    byId('registers').textContent = Object.entries(registers).map(([name, value]) =>
        name + ' $' + hex(value, name === 'PC' ? 4 : 2)).join('  ');
    const text = byId('address').value.trim();
    const start = text ? parseAddress(text) : registers.PC;
    if (start === null) {
        byId('memory').textContent = 'Enter a hexadecimal address from 0000 to FFFF.';
        return;
    }
    const length = Math.min(16, 0x10000 - start);
    const bytes = Array.from({length}, (_, index) => hex(cartridge.peek(start + index), 2));
    byId('memory').textContent = '$' + hex(start) + '  ' + bytes.join(' ');
}

function tick(now) {
    if (paused || !cartridge) return;
    const period = 1000 / 60.0988;
    lastFrame ??= now - period;
    const elapsed = now - lastFrame;
    if (elapsed >= period) {
        const steps = Math.min(3, Math.floor(elapsed / period));
        lastFrame = now - elapsed % period;
        let mask = 0;
        for (const bit of keys.values()) mask |= 1 << bit;
        for (const bit of pointers.values()) mask |= 1 << bit;
        for (let i = 0; i < steps; i++) {
            cartridge.step(mask);
            if (cartridge.breakpointHit?.()) {
                pause(true);
                debugStatus.textContent = 'Breakpoint at $' + hex(cartridge.registers().PC);
                draw();
                return;
            }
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
    if (paused) inspect();
    else {
        if (cartridge?.breakpointHit?.()) cartridge.stepInstruction();
        frame = requestAnimationFrame(tick);
    }
}

async function load(label, read) {
    const id = ++loadId;
    status.textContent = 'Loading ' + label + '…';
    try {
        const romBytes = await read();
        const open = jsEngine ? (await import('./jsnes-session.mjs')).openJsnes : openCartridge;
        const fresh = await open(romBytes);
        if (id !== loadId) {
            fresh.close();
            return;
        }
        cartridge?.close();
        cartridge = fresh;
        stateKey = jsEngine ? null : hashRom(romBytes);
        currentLabel = label;
        releaseInput();
        byId('pause').disabled = byId('reset').disabled = false;
        updateStateButtons();
        status.textContent = label;
        debugStatus.textContent = '';
        byId('breakpoint').value = '';
        for (const control of debug.querySelectorAll('button')) control.disabled = false;
        inspect();
        pause(document.hidden);
    } catch (error) {
        if (id === loadId) status.textContent = error.message;
    }
}

function releaseInput() {
    keys.clear();
    pointers.clear();
}

function loadDemo() {
    void load('CrispNES demo', async () => {
        const response = await fetch(demo);
        if (!response.ok) throw new Error('Could not open the bundled demo.');
        return new Uint8Array(await response.arrayBuffer());
    });
}

byId('demo').onclick = loadDemo;
byId('rom').onchange = event => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;
    void load(file.name, async () => {
        if (file.size > maxRomBytes) throw new Error('Cartridge images must be at most 16 MiB.');
        return new Uint8Array(await file.arrayBuffer());
    });
};
byId('pause').onclick = () => {
    pause(!paused);
    canvas.focus();
};
byId('reset').onclick = () => {
    clearAudio();
    cartridge.reset();
    cartridge.step();
    draw();
    inspect();
    canvas.focus();
};
byId('save').onclick = () => {
    saveQuickState();
    canvas.focus();
};
byId('load').onclick = () => {
    loadQuickState();
    canvas.focus();
};
byId('export-state').onclick = () => {
    if (!cartridge) return;
    try {
        const bytes = cartridge.saveState();
        const blob = new Blob([bytes], {type: 'application/octet-stream'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(currentLabel || 'crispnes').replace(/[^\w.-]+/g, '_')}.s1`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        status.textContent = `Exported state file (${bytes.length} bytes).`;
    } catch (error) {
        status.textContent = error.message;
    }
    canvas.focus();
};
byId('import-state').onchange = async event => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file || !cartridge) return;
    try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        clearAudio();
        cartridge.loadState(bytes);
        cartridge.step();
        draw();
        inspect();
        status.textContent = `Loaded state from ${file.name}.`;
    } catch (error) {
        status.textContent = error.message;
    }
    canvas.focus();
};
const debugToggle = byId('debug-toggle');
debugToggle.hidden = embedded || jsEngine;
const root = document.documentElement;
if (embedded) {
    // The host changes the presentation of this document in place. Cartridge
    // state, pause state, breakpoints and user-loaded files stay in this realm.
    const showDock = () => {
        releaseInput();
        const showDebugger = !jsEngine && root.dataset.crispnesView === 'debugger';
        debug.hidden = !showDebugger;
        byId('player-title').textContent = showDebugger ? 'NES Debugger' :
            jsEngine ? 'NES Controller · JSNES' : 'NES Controller';
        inspect();
    };
    new MutationObserver(showDock).observe(root, {attributeFilter: ['data-crispnes-view']});
    showDock();
    document.addEventListener('crispnes-stop', stop, {once: true});
}
debugToggle.onclick = () => {
    debug.hidden = !debug.hidden;
    debugToggle.setAttribute('aria-expanded', String(!debug.hidden));
    inspect();
};
byId('step').onclick = () => {
    pause(true);
    cartridge.stepInstruction();
    debugStatus.textContent = 'Stepped one instruction';
    inspect();
};
byId('breakpoint-form').onsubmit = event => {
    event.preventDefault();
    const address = parseAddress(byId('breakpoint').value.trim());
    if (address === null) {
        debugStatus.textContent = 'Enter a breakpoint from 0000 to FFFF.';
        return;
    }
    cartridge.setBreakpoint(address);
    debugStatus.textContent = 'Break at $' + hex(address);
};
byId('clear-break').onclick = () => {
    cartridge.setBreakpoint(null);
    byId('breakpoint').value = '';
    debugStatus.textContent = 'Breakpoint cleared';
};
byId('address').oninput = inspect;
byId('fullscreen').onclick = async () => {
    try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
    } catch {
        status.textContent = 'Full screen is unavailable in this window.';
    }
};
document.addEventListener('fullscreenchange', () => {
    byId('fullscreen').textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
    canvas.focus();
});
byId('sound').onclick = async () => {
    const button = byId('sound');
    const enable = button.getAttribute('aria-pressed') !== 'true';
    try {
        if (enable) {
            audio ??= new AudioContext();
            await audio.resume();
        } else clearAudio();
        button.setAttribute('aria-pressed', String(enable));
    } catch {
        status.textContent = 'Audio is unavailable in this window.';
    }
};
canvas.onkeydown = event => {
    if (event.code === 'F5') {
        event.preventDefault();
        saveQuickState();
        return;
    }
    if (event.code === 'F8') {
        event.preventDefault();
        loadQuickState();
        return;
    }
    if (!buttons.has(event.code) || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    keys.set(event.code, buttons.get(event.code));
};
canvas.onkeyup = event => {
    if (keys.delete(event.code)) event.preventDefault();
};
canvas.onblur = () => keys.clear();
for (const button of document.querySelectorAll('[data-bit]')) {
    const release = event => pointers.delete(event.pointerId);
    button.onpointerdown = event => {
        button.setPointerCapture(event.pointerId);
        pointers.set(event.pointerId, Number(button.dataset.bit));
    };
    button.onpointerup = button.onpointercancel = button.onlostpointercapture = release;
    button.onkeydown = event => {
        if (event.code === 'Space' || event.code === 'Enter') keys.set(event.code, Number(button.dataset.bit));
    };
    button.onkeyup = event => keys.delete(event.code);
    button.onblur = () => keys.clear();
}
document.addEventListener('visibilitychange', () => {
    if (document.hidden && cartridge) pause(true);
});
function stop() {
    ++loadId;
    cancelAnimationFrame(frame);
    releaseInput();
    clearAudio();
    cartridge?.close();
    cartridge = null;
    if (audio && audio.state !== 'closed') void audio.close();
}

window.addEventListener('pagehide', event => {
    if (event.persisted) {
        if (cartridge) pause(true);
    } else stop();
});
loadDemo();
