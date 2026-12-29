// SPDX-License-Identifier: BSD-3-Clause
// Compare a standalone release with the installed app suppliers without
// importing any code from the candidate directory.
import {readFile, readdir} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const app = fileURLToPath(new URL('../', import.meta.url));
export async function compareEngines(root, board = join(app, 'node_modules/cw-board'),
    stc = join(app, 'overlay/scratch-gui/src/lib/emu8051')) {
    if (!root) throw Error('Provide the extracted CrispEmu directory');
    const changed = [];
    let checked = 0;
    for (const [source, target, pattern, count] of [
        ['cpu-cores/src', join(board, 'src'), /\.js$/, 3],
        ['pc-emulator/src', join(board, 'src'), /\.js$/, 72],
        ['pc-emulator/wasm', join(board, 'wasm'), /\.wasm$/, 2],
        ['engines', join(board, 'src'), /\.js$/, 3],
        ['engines/stc', stc, /^emu8051\.(js|wasm)$/, 2]
    ]) {
        const files = (await readdir(join(root, source))).filter(name => pattern.test(name));
        if (files.length !== count) throw Error('Review changed engine inventory in ' + source);
        for (const file of files) {
            const relative = join(source, file);
            const bytes = await readFile(join(root, relative));
            if (!bytes.equals(await readFile(join(target, file)))) changed.push(relative);
            checked++;
        }
    }
    if (changed.length) throw Error('Engine drift: ' + changed.join(', '));
    return checked;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    const count = await compareEngines(process.argv[2] || process.env.CW_CRISPEMU_ROOT);
    console.log(count + ' shared engine files match');
}
