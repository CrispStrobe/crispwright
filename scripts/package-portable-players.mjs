#!/usr/bin/env node
import {join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {readInstalled, retireNotices, stageInstalled} from './lib/installed-emulator.mjs';
import {packageProcessorLab} from './package-processor-lab.mjs';
import {packagePortableCpu} from './package-portable-cpu.mjs';
import {stagePinnedBrowserAssets} from './lib/stage-pinned-browser-assets.mjs';
import pc from './portable-pc-player-pin.json' with {type: 'json'};

// @crispstrobe/pc-emulator 0.36.12, cw-board 803521f57f8afc0df9914810d8ebcf356425d839.
const inventoryHash = '32cad5644ea633b9aebab230101a653cbaeeebeff3aac0191092066ab9bd84c5';
const offlineNotices = {'LICENSE-MIT': pc.files.LICENSE};
export const readInstalledPc = directory => readInstalled(directory, inventoryHash, '386 PC');

export async function packagePortablePc(target, fetchAsset, directory = process.env.CW_PORTABLE_PC_PACKAGE) {
    if (directory) return stageInstalled(target, await readInstalledPc(directory), pc.files, offlineNotices);
    if (!/^[0-9a-f]{40}$/.test(pc.commit)) throw new Error('386 PC player requires a full cw-board revision');
    await stagePinnedBrowserAssets(target, {
        label: '386 PC player',
        files: pc.files,
        sourceUrl(name) {
            const metadata = name.startsWith('player/') || name === 'NOTICE.md';
            const path = metadata ? `packages/pc-emulator/${name}` : name;
            return `https://raw.githubusercontent.com/CrispStrobe/cw-board/${pc.commit}/${path}`;
        }
    }, fetchAsset);
    await retireNotices(target, offlineNotices);
}

export async function packagePortablePlayers(staticDir) {
    const root = process.env.CW_CRISPEMU_ROOT;
    const cpu = join(staticDir, 'portable-cpu');
    await packagePortableCpu(cpu, undefined, root ? join(root, 'cpu-cores') : undefined);
    await packagePortablePc(join(staticDir, 'portable-pc'), undefined, root ? join(root, 'pc-emulator') : undefined);
    await packageProcessorLab(join(cpu, 'lab'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    const staticDir = fileURLToPath(new URL('../packages/scratch-gui/static/', import.meta.url));
    await packagePortablePlayers(staticDir);
}
