// SPDX-License-Identifier: BSD-3-Clause
import downloadBlob from '../download-blob.js';

export const handheldRetroTitles = Object.freeze({nes: 'CrispNES', c64: 'CrispC64'});

export function handheldHexBuilderUrl (machine) {
    if (!Object.hasOwn(handheldRetroTitles, machine)) {
        throw new RangeError('Choose a supported handheld firmware.');
    }
    return `./static/${handheldRetroTitles[machine].toLowerCase()}/web/hex-builder.html`;
}

export async function saveHandheldRetro (machine, board, signal) {
    if (!Object.hasOwn(handheldRetroTitles, machine) || !['microbit', 'pybadge'].includes(board)) {
        throw new RangeError('Choose a supported handheld firmware.');
    }
    const title = handheldRetroTitles[machine];
    const microbit = board === 'microbit';
    const filename = microbit ? `${title}_MicrobitV2_EF08282.hex` : `${title}_PyBadge.uf2`;
    const folder = microbit ? 'microbit_v2' : 'pybadge';
    const path = `./static/${title.toLowerCase()}/dist/${folder}/${filename}`;
    signal?.throwIfAborted();
    const response = await fetch(path, {signal});
    if (!response.ok) throw new Error(`${filename}: HTTP ${response.status}`);
    const bytes = await response.arrayBuffer();
    signal?.throwIfAborted();
    if (!bytes.byteLength || bytes.byteLength > 2 * 1024 * 1024) {
        throw new Error(`Invalid or missing firmware file: ${filename}`);
    }
    // A bad local asset route may return the editor's HTML with status 200.
    const view = new Uint8Array(bytes);
    if (microbit ? view[0] !== 0x3a :
        view[0] !== 0x55 || view[1] !== 0x46 || view[2] !== 0x32 || view[3] !== 0x0a) {
        throw new Error(`Unexpected firmware format: ${filename}`);
    }
    await downloadBlob(filename, new Blob([bytes], {type: 'application/octet-stream'}),
        {allowBrowserShare: false, isCurrent: () => !signal?.aborted});
}
