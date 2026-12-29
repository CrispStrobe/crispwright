#!/usr/bin/env node
import {readInstalled, retireNotices, stageInstalled} from './lib/installed-emulator.mjs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {stagePinnedBrowserAssets} from './lib/stage-pinned-browser-assets.mjs';

// @crispstrobe/cpu-cores 0.4.0, independent of the app's cw-board engine pin.
const source = 'https://raw.githubusercontent.com/CrispStrobe/cw-board/f19506a8648d6d8dbeed190ebde606b2a18267cc/';
const assets = {
    'LICENSE': 'e53c4e17a0971ca6cac5010a19876b77a896e3ce172b1f61d934dfd14c595d6d',
    'demo/app.js': '5f89833cf79521f7b82fd73ee2a22d98fb362ae9965e8964a1290816807a9d87',
    'demo/index.html': 'f2d269785b25acdbb7d4d0a1eea46b7b714eac68113ff7a9f734661648b44b50',
    'demo/style.css': '971c14a1b9e3738afce5251640badc9f6262242f9a4c08eaa4c31976fa4f7c70',
    'index.js': 'c8791804f3b0169eda24fdc5268ce61ea5e3c9dccff3d05e99c21983b3837b28',
    'raw-session.js': 'd1c4a277c9443f36a5df2088f2d3ab34bce6a3e8ea2a6c369be05e162faf3a9f',
    'worker.js': '27452d63352e7fe647e48ae0c62e3ee6f559040d810f5ab843a44b7699cffb31',
    'src/w65c02.js': '6a4582af2bcc7feb7a3807a1061d387d2216f113b726c5020788232a076b5340',
    'src/nmos6502.js': '8fe97022e6289f2468714c564abccfacdf563a3a062cda7d838512e6a947acb7',
    'src/z80.js': '2a83493f98a5c227680bef50dbf38f388e0be4f560a2a015b03aa875458f9b01'
};
// cw-board 803521f57f8afc0df9914810d8ebcf356425d839, @crispstrobe/cpu-cores 0.4.1.
// Pin the inventory independently of the supplied directory. npm tar metadata
// can vary across hosts. Only the reviewed browser subset goes into the app.
const offlineNotices = {
    'LICENSE-MIT': assets.LICENSE,
    'NOTICE.md': '4bf5c00e501c07fa792dfd8f294eae41eeb96e302c4479693fdcb62d851e97cd'
};
const inventoryHash = '955b3168603a98a7ea46470ab52fc1d50c9ab829c856afaa419dfc0ad8708f1c';
export const readInstalledCpu = directory => readInstalled(directory, inventoryHash, 'CPU');

export async function packagePortableCpu(target, fetchAsset, directory = process.env.CW_PORTABLE_CPU_PACKAGE) {
    if (directory) return stageInstalled(target, await readInstalledCpu(directory), assets, offlineNotices);
    await stagePinnedBrowserAssets(target, {
        label: 'CPU ROM runner',
        files: assets,
        sourceUrl(name) {
            const path = name === 'LICENSE' || name.startsWith('src/') ? name : `packages/cpu-cores/${name}`;
            return source + path;
        }
    }, fetchAsset);
    await retireNotices(target, offlineNotices);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    if (!process.argv[2]) throw Error('Specify an output directory for standalone verification');
    await packagePortableCpu(resolve(process.argv[2]));
}
