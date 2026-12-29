// SPDX-License-Identifier: BSD-3-Clause
import {createHash} from 'node:crypto';
import {mkdir, readFile, unlink, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {stagePinnedBrowserAssets} from './stage-pinned-browser-assets.mjs';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');

// Trust only inventories pinned in the consumer. Verify every listed file,
// then use those same bytes even if the package changes during staging.
export async function readInstalled(directory, inventoryHash, label) {
    const inventory = await readFile(join(directory, 'SHA256SUMS'));
    if (digest(inventory) !== inventoryHash) throw new Error(`Unrecognized ${label} package inventory`);
    const verified = new Map();
    for (const line of inventory.toString().trimEnd().split('\n')) {
        const [expected, name] = line.split('  ');
        const bytes = await readFile(join(directory, name));
        if (digest(bytes) !== expected) throw new Error(`${label} package ${name}: SHA-256 mismatch`);
        verified.set(name, bytes);
    }
    return verified;
}

export async function stageInstalled(target, verified, assets, notices) {
    const files = {};
    for (const name of [...Object.keys(assets), ...Object.keys(notices)]) {
        if (!verified.has(name)) throw new Error(`Missing browser asset ${name}`);
        files[name] = digest(verified.get(name));
    }
    await stagePinnedBrowserAssets(target, {
        label: 'Offline emulator', files, sourceUrl: name => name
    }, async name => new Response(verified.get(name)));
}

// Only remove our exact supplemental notices after the default pin is restored.
export async function retireNotices(target, notices) {
    for (const [name, hash] of Object.entries(notices)) {
        const path = join(target, name);
        try {
            if (digest(await readFile(path)) === hash) await unlink(path);
        } catch (error) {
            if (error.code !== 'ENOENT') throw error;
        }
    }
}

// Verifiers run the CLI in a clean tree without any unlisted package files.
export async function writeVerified(root, verified) {
    for (const [name, bytes] of verified) {
        const file = join(root, name);
        await mkdir(dirname(file), {recursive: true});
        await writeFile(file, bytes);
    }
}
