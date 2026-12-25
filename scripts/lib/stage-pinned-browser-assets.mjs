import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rename, rm, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const batchSize = 8;
// Single files kept failing for two minutes during the outages of 24 and 25 December, so the last waits are long.
const retryDelays = [1000, 4000, 12000, 30000, 60000, 120000];
const pause = ms => new Promise(resolve => { setTimeout(resolve, ms); });

// GitHub's raw host can refuse one file for minutes while it serves the rest. jsDelivr
// serves the same commit, and every file is checked against its hash whoever sends it.
function mirror(url) {
    const [, repository, commit, path] =
        /^https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/([0-9a-f]{40})\/(.+)$/.exec(url) || [];
    return path && `https://cdn.jsdelivr.net/gh/${repository}@${commit}/${path}`;
}

// The source host sometimes answers 429 or 5xx, or drops the connection, under a
// CI matrix. Those pass; a missing file or wrong bytes do not, so only the first
// kind is asked for again.
async function fetchBytes(source, describe, fetchAsset, wait) {
    const other = mirror(source);
    for (let attempt = 0; ; attempt++) {
        let failure;
        try {
            const response = await fetchAsset(attempt % 2 && other ? other : source, {signal: AbortSignal.timeout(20000)});
            if (response.ok) return Buffer.from(await response.arrayBuffer());
            failure = new Error(`${describe}: HTTP ${response.status}`);
            if (response.status !== 408 && response.status !== 429 && response.status < 500 &&
                !(attempt % 2 && other)) attempt = retryDelays.length;
        } catch (error) {
            failure = new Error(`${describe}: ${error.message}`, {cause: error});
        }
        if (attempt >= retryDelays.length) throw failure;
        console.warn(`${failure.message}; trying again in ${retryDelays[attempt] / 1000} s`);
        await wait(retryDelays[attempt]);
    }
}

export async function stagePinnedBrowserAssets(target, {label, files, sourceUrl}, fetchAsset = fetch, wait = pause) {
    const entries = Object.entries(files);
    const updates = [];
    // Bound a clean build's request concurrency. Check every response before
    // publishing any update so an unavailable asset leaves the old files intact.
    for (let offset = 0; offset < entries.length; offset += batchSize) {
        const batch = await Promise.allSettled(entries.slice(offset, offset + batchSize).map(async ([name, expected]) => {
            const existing = await readFile(join(target, name)).catch(error => {
                if (error.code === 'ENOENT') return null;
                throw error;
            });
            if (existing && digest(existing) === expected) return null;
            const bytes = await fetchBytes(sourceUrl(name), `${label} asset ${name}`, fetchAsset, wait);
            if (digest(bytes) !== expected) throw new Error(`${label} asset ${name}: SHA-256 mismatch`);
            return {name, bytes};
        }));
        for (const result of batch) {
            if (result.status === 'rejected') throw result.reason;
            if (result.value) updates.push(result.value);
        }
    }
    if (!updates.length) return;

    await mkdir(dirname(target), {recursive: true});
    const temporary = await mkdtemp(`${target}-`);
    try {
        for (const {name, bytes} of updates) {
            const staged = join(temporary, name);
            const destination = join(target, name);
            await mkdir(dirname(staged), {recursive: true});
            await writeFile(staged, bytes);
            await mkdir(dirname(destination), {recursive: true});
            await rename(staged, destination);
        }
    } finally {
        await rm(temporary, {recursive: true, force: true});
    }
}
