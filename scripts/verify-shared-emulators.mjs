// SPDX-License-Identifier: BSD-3-Clause
// Compare a standalone release with the installed app suppliers without
// importing any code from the candidate directory.
import {readFile, readdir} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const app = fileURLToPath(new URL('../', import.meta.url));
export async function compareEngines(root, board = join(app, 'node_modules/cw-board'),
    stc = join(app, 'overlay/scratch-gui/src/lib/emu8051'),
    assets = join(app, 'overlay/scratch-gui/static')) {
    if (!root) throw Error('Provide the extracted CrispEmu directory');
    const engineNames = await readdir(join(root, 'engines'));
    const pcNames = await readdir(join(root, 'pc-emulator/src'));
    const metadata = await readFile(join(root, 'package.json'), 'utf8').catch(error => {
        if (error.code !== 'ENOENT') throw error;
        return '{}'; // Older extracted inventories can omit package metadata.
    });
    const [major, minor] = String(JSON.parse(metadata).version).split('.').map(Number);
    const extended = major > 0 || (major === 0 && minor >= 6) ||
        pcNames.includes('compactflash.js') || engineNames.includes('riscv32-uart.js') || engineNames.includes('esp32');
    if (extended && (!pcNames.includes('compactflash.js') || !engineNames.includes('riscv32-uart.js'))) {
        throw Error('Review changed engine inventory: require compactflash.js and riscv32-uart.js together');
    }
    const changed = [];
    let checked = 0;
    for (const [source, target, pattern, count] of [
        ['cpu-cores/src', join(board, 'src'), /\.js$/, 3],
        ['pc-emulator/src', join(board, 'src'), /\.js$/, extended ? 73 : 72],
        ['pc-emulator/wasm', join(board, 'wasm'), /\.wasm$/, 2],
        ['engines', join(board, 'src'), /\.js$/, extended ? 4 : 3],
        ['engines/stc', stc, /^emu8051\.(js|wasm)$/, 2],
        ...extended ? [
            ['engines/emu8052', join(assets, 'emu8052'), /^core\.(mjs|wasm)$/, 2],
            ['engines/m68k', join(assets, 'musashi'), /^musashi\.(mjs|wasm)$/, 2],
            ['engines/pdp11', join(assets, 'pdp11'), /^pdp11\.(mjs|wasm)$/, 2],
            ['engines/esp32', join(assets, 'esp32sim'), /^esp32sim\.wasm$/, 1]
        ] : []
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
