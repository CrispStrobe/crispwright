// SPDX-License-Identifier: MIT
import {MB_C64_MAX_SLOT, isCrtBytes, packMicrobitC64Hex} from './microbit-hex.mjs';

const byId = id => document.getElementById(id);
const fwUrl = new URL('../dist/microbit_v2/CrispC64_MicrobitV2_EF08282.bin', import.meta.url);
const demoUrl = new URL('../tests/demo_prg/crispc64_demo.prg', import.meta.url);

const usageLabelEl = byId('usage-label');
const fwLabelEl = byId('fw-label');
const meterFillEl = byId('meter-fill');
const buildBtn = byId('build-btn');
const outNameInput = byId('out-name');
const statusEl = byId('status');
const dropzone = byId('dropzone');

let firmwareBin = null;
let selected = null;
const maxMedia = MB_C64_MAX_SLOT - 16;

async function loadFirmware() {
    try {
        const res = await fetch(fwUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        firmwareBin = new Uint8Array(await res.arrayBuffer());
        fwLabelEl.textContent = `Firmware ready (${(firmwareBin.length / 1024).toFixed(1)} KB)`;
        render();
    } catch (err) {
        fwLabelEl.textContent = 'Firmware unavailable';
        statusEl.textContent = `Could not load CrispC64 micro:bit v2 firmware binary: ${err.message}`;
    }
}

function selectMedia(filename, bytes) {
    selected = {filename, bytes, kind: isCrtBytes(bytes, filename) ? 'CRT' : 'PRG'};
    const stem = filename.replace(/\.[^.]+$/, '').replace(/[^\w.-]+/g, '_') || 'crispc64';
    outNameInput.value = `${stem}-microbit.hex`;
    render();
    statusEl.textContent = `Selected ${filename} (${selected.kind}, ${(bytes.length / 1024).toFixed(1)} KB).`;
}

function render() {
    if (!selected) {
        usageLabelEl.textContent = `No file selected · ${(maxMedia / 1024).toFixed(1)} KB max`;
        meterFillEl.style.width = '0%';
        meterFillEl.classList.remove('over');
        buildBtn.disabled = true;
        return;
    }
    const over = selected.bytes.length > maxMedia || selected.bytes.length < 3;
    const pct = Math.min(100, (selected.bytes.length / maxMedia) * 100);
    usageLabelEl.textContent =
        `${selected.filename} (${selected.kind}) · ${(selected.bytes.length / 1024).toFixed(1)} / ${(maxMedia / 1024).toFixed(1)} KB`;
    meterFillEl.style.width = `${pct.toFixed(1)}%`;
    meterFillEl.classList.toggle('over', over);
    buildBtn.disabled = !firmwareBin || over;
}

byId('media-file').onchange = async event => {
    const [file] = event.target.files || [];
    event.target.value = '';
    if (!file) return;
    selectMedia(file.name, new Uint8Array(await file.arrayBuffer()));
};

byId('use-demo').onclick = async () => {
    try {
        const res = await fetch(demoUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        selectMedia('crispc64_demo.prg', new Uint8Array(await res.arrayBuffer()));
    } catch (err) {
        statusEl.textContent = `Could not load demo PRG: ${err.message}`;
    }
};

buildBtn.onclick = () => {
    if (!firmwareBin || !selected) return;
    try {
        const result = packMicrobitC64Hex(firmwareBin, selected.bytes, selected.filename);
        let filename = (outNameInput.value || 'crispc64-microbit.hex').trim();
        if (!filename.toLowerCase().endsWith('.hex')) filename += '.hex';
        const blob = new Blob([result.hex], {type: 'text/plain;charset=ascii'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        statusEl.textContent =
            `Built ${filename} (${result.kind.toUpperCase()}, ${(result.mediaBytes / 1024).toFixed(1)} KB) — drag onto MICROBIT drive!`;
    } catch (err) {
        statusEl.textContent = err.message;
    }
};

dropzone.addEventListener('dragover', event => {
    event.preventDefault();
    dropzone.classList.add('dragover');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', async event => {
    event.preventDefault();
    dropzone.classList.remove('dragover');
    const [file] = event.dataTransfer?.files || [];
    if (file) selectMedia(file.name, new Uint8Array(await file.arrayBuffer()));
});

render();
void loadFirmware();
