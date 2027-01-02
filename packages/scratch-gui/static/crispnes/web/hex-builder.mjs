// SPDX-License-Identifier: MIT
import {
    MB_NES_MAX_GAMES,
    MB_NES_MAX_SLOT,
    cleanDisplayName,
    estimatePackBytes,
    packMicrobitNesHex,
    validateInesRom
} from './microbit-hex.mjs';

const byId = id => document.getElementById(id);
const fwUrl = new URL('../dist/microbit_v2/CrispNES_MicrobitV2_EF08282.bin', import.meta.url);
const demoUrl = new URL('../tests/demo_rom/crispnes_demo.nes', import.meta.url);

const romListEl = byId('rom-list');
const emptyHintEl = byId('empty-hint');
const usageLabelEl = byId('usage-label');
const fwLabelEl = byId('fw-label');
const meterFillEl = byId('meter-fill');
const buildBtn = byId('build-btn');
const clearBtn = byId('clear-all');
const outNameInput = byId('out-name');
const statusEl = byId('status');
const dropzone = byId('dropzone');

let firmwareBin = null;
const entries = [];

async function loadFirmware() {
    try {
        const res = await fetch(fwUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        firmwareBin = new Uint8Array(await res.arrayBuffer());
        fwLabelEl.textContent = `Firmware ready (${(firmwareBin.length / 1024).toFixed(1)} KB)`;
        render();
    } catch (err) {
        fwLabelEl.textContent = 'Firmware unavailable';
        statusEl.textContent = `Could not load CrispNES micro:bit v2 firmware binary: ${err.message}`;
    }
}

function addRomBytes(filename, bytes) {
    if (entries.length >= MB_NES_MAX_GAMES) {
        throw new Error(`Maximum of ${MB_NES_MAX_GAMES} games reached.`);
    }
    validateInesRom(bytes, filename);
    entries.push({
        filename,
        displayName: cleanDisplayName(filename),
        bytes
    });
}

async function addFiles(fileList) {
    const errors = [];
    let added = 0;
    for (const file of fileList) {
        if (file.name.startsWith('._')) continue;
        try {
            const bytes = new Uint8Array(await file.arrayBuffer());
            addRomBytes(file.name, bytes);
            added++;
        } catch (err) {
            errors.push(err.message);
        }
    }
    render();
    if (errors.length) {
        statusEl.textContent = errors.join(' ');
    } else if (added > 0) {
        statusEl.textContent = `Added ${added} ROM${added === 1 ? '' : 's'}.`;
    }
}

function render() {
    const packBytes = estimatePackBytes(entries);
    const over = packBytes > MB_NES_MAX_SLOT;
    const pct = Math.min(100, (packBytes / MB_NES_MAX_SLOT) * 100);

    usageLabelEl.textContent =
        `${(packBytes / 1024).toFixed(1)} / ${(MB_NES_MAX_SLOT / 1024).toFixed(1)} KB used · ` +
        `${entries.length} / ${MB_NES_MAX_GAMES} games` +
        (over ? ` (+${((packBytes - MB_NES_MAX_SLOT) / 1024).toFixed(1)} KB over!)` : '');
    meterFillEl.style.width = `${pct.toFixed(1)}%`;
    meterFillEl.classList.toggle('over', over);

    emptyHintEl.hidden = entries.length > 0;
    clearBtn.disabled = entries.length === 0;
    buildBtn.disabled = !firmwareBin || entries.length === 0 || over;

    romListEl.textContent = '';
    entries.forEach((entry, idx) => {
        const li = document.createElement('li');
        li.className = 'rom-item';

        const num = document.createElement('span');
        num.className = 'rom-num';
        num.textContent = `${idx + 1}.`;

        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.maxLength = 18;
        nameInput.value = entry.displayName;
        nameInput.className = 'rom-name';
        nameInput.setAttribute('aria-label', `Display title for ${entry.filename}`);
        nameInput.oninput = () => {
            entry.displayName = cleanDisplayName(nameInput.value || entry.filename);
        };
        nameInput.onblur = () => {
            nameInput.value = entry.displayName;
        };

        const size = document.createElement('span');
        size.className = 'rom-size';
        size.textContent = `${(entry.bytes.length / 1024).toFixed(1)} KB`;

        const up = document.createElement('button');
        up.type = 'button';
        up.className = 'btn small';
        up.textContent = '↑';
        up.title = 'Move up';
        up.disabled = idx === 0;
        up.onclick = () => {
            [entries[idx - 1], entries[idx]] = [entries[idx], entries[idx - 1]];
            render();
        };

        const down = document.createElement('button');
        down.type = 'button';
        down.className = 'btn small';
        down.textContent = '↓';
        down.title = 'Move down';
        down.disabled = idx === entries.length - 1;
        down.onclick = () => {
            [entries[idx], entries[idx + 1]] = [entries[idx + 1], entries[idx]];
            render();
        };

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'btn small';
        remove.textContent = '×';
        remove.title = 'Remove';
        remove.onclick = () => {
            entries.splice(idx, 1);
            render();
        };

        li.append(num, nameInput, size, up, down, remove);
        romListEl.append(li);
    });
}

byId('rom-files').onchange = async event => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (files.length) await addFiles(files);
};

byId('add-demo').onclick = async () => {
    try {
        const res = await fetch(demoUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const bytes = new Uint8Array(await res.arrayBuffer());
        addRomBytes('CrispNES Demo.nes', bytes);
        render();
        statusEl.textContent = 'Added built-in MIT Demo ROM.';
    } catch (err) {
        statusEl.textContent = `Could not load demo ROM: ${err.message}`;
    }
};

clearBtn.onclick = () => {
    entries.length = 0;
    render();
    statusEl.textContent = 'Cleared ROM list.';
};

buildBtn.onclick = () => {
    if (!firmwareBin || !entries.length) return;
    try {
        const result = packMicrobitNesHex(firmwareBin, entries);
        let filename = (outNameInput.value || 'crispnes-microbit-pack.hex').trim();
        if (!filename.toLowerCase().endsWith('.hex')) filename += '.hex';
        const blob = new Blob([result.hex], {type: 'text/plain;charset=ascii'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        const mode = result.games.length >= 2 ? 'with on-screen Game Picker' : 'direct boot';
        statusEl.textContent =
            `Built ${filename} (${result.games.length} game${result.games.length === 1 ? '' : 's'}, ` +
            `${(result.packBytes / 1024).toFixed(1)}/400.0 KB, ${mode}) — drag onto MICROBIT drive!`;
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
    const files = Array.from(event.dataTransfer?.files || []);
    if (files.length) await addFiles(files);
});

render();
void loadFirmware();
