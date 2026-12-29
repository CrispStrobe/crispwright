// SPDX-License-Identifier: BSD-3-Clause
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {stagePinnedBrowserAssets} from './lib/stage-pinned-browser-assets.mjs';
import pin from './processor-lab-pin.json' with {type: 'json'};

const source = 'https://raw.githubusercontent.com/CrispStrobe/CrispEmu/b053fc136645847aedd362a9215db8d78ada5fac/';
const digest = data => createHash('sha256').update(data).digest('hex');

// The two existing players already ship the cores. Rebase only the four
// entry files that refer to their locations in a standalone distribution.
function project(name, data) {
    if (digest(data) !== pin.files[name]) throw Error('CrispEmu source SHA-256 mismatch: ' + name);
    if (!Object.hasOwn(pin.rebased, name)) return data;
    return Buffer.from(data.toString('utf8')
        .replaceAll('./cpu-cores/index.js', '../index.js')
        .replaceAll('./cpu-cores/demo/', '../demo/')
        .replaceAll('./pc-emulator/', '../../portable-pc/'));
}

export async function packageProcessorLab(target, fetchAsset = fetch, directory = process.env.CW_CRISPEMU_ROOT) {
    const files = {...pin.files, ...pin.rebased};
    if (directory) {
        // Check the entire supplied subset, including warm-cache hits.
        const local = new Map();
        for (const name of Object.keys(files)) {
            local.set(name, project(name, await readFile(join(directory, name))));
        }
        return stagePinnedBrowserAssets(target, {
            label: 'Offline processor lab', files, sourceUrl: name => name
        }, async name => new Response(local.get(name)));
    }
    await stagePinnedBrowserAssets(target, {
        label: 'CrispEmu processor lab', files, sourceUrl: name => source + name, prepare: project
    }, fetchAsset);
}
