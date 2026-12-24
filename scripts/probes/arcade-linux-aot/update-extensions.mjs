#!/usr/bin/env node
// SPDX-License-Identifier: BSD-3-Clause
// Lock GitHub extensions for the native Arcade probe, or fill the local cache
// from the lock:
//   node update-extensions.mjs github:owner/repo#ref ...   add or refresh entries
//   node update-extensions.mjs --fetch                     download the locked files
import {createHash} from 'node:crypto';
import {existsSync} from 'node:fs';
import {mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {API_BASE, fetchMakeCodeExtensions, RAW_BASE} from '../../../overlay/scratch-gui/src/lib/bw-makecode/extension-fetch.js';
import {extensionFile} from './extensions.mjs';

const lockUrl = new URL('extension-lock.json', import.meta.url);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const token = process.env.GITHUB_TOKEN;
const download = async url => {
    for (const delay of [1000, 4000, 12000, 0]) {
        const response = await fetch(url, token && url.startsWith(API_BASE) ? {headers: {authorization: `Bearer ${token}`}} : {});
        if (!delay || response.ok || ![408, 429, 500, 502, 503, 504].includes(response.status)) return response;
        await new Promise(resolve => setTimeout(resolve, delay));
    }
};
const store = async (entry, name, text) => {
    const path = extensionFile(entry, name);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path + '.part', text);
    await rename(path + '.part', path);
};

const lock = existsSync(lockUrl) ? JSON.parse(await readFile(lockUrl, 'utf8')) : {extensions: {}};
const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--fetch') {
    for (const entry of Object.values(lock.extensions)) {
        const [owner, project, ...folder] = entry.repo.split('/');
        for (const [name, hash] of Object.entries(entry.files)) {
            const path = extensionFile(entry, name);
            if (existsSync(path) && sha256(await readFile(path)) === hash) continue; // gate-shapes-allow (SILENT-SKIP): the cached file already matches its locked hash.
            const response = await download(RAW_BASE + [owner, project, entry.commit, ...folder, name].map(encodeURI).join('/'));
            const text = response.ok ? await response.text() : null;
            if (text === null || sha256(text) !== hash) throw new Error(`${entry.repo}/${name} does not match extension-lock.json.`);
            await store(entry, name, text);
        }
    }
} else if (args.length && args.every(spec => spec.startsWith('github:'))) {
    for (const spec of args) {
        const {extensions, refused} = await fetchMakeCodeExtensions({dependencies: {extension: spec}, target: 'arcade',
            table: [], pin: true, fetch: download});
        for (const {reason, spec: failed} of refused) {
            console.error(`${failed}: ${reason}`);
            process.exitCode = 1;
        }
        for (const {repo, refs, files, fetched} of extensions) {
            const entry = {repo, commit: fetched.commit, licence: fetched.licence,
                files: Object.fromEntries(Object.keys(files).sort().map(name => [name, sha256(files[name])]))};
            for (const [name, text] of Object.entries(files)) await store(entry, name, text);
            lock.extensions[`${repo}#${refs[0]}`] = entry;
        }
        lock.extensions = Object.fromEntries(Object.entries(lock.extensions).sort(([a], [b]) => a < b ? -1 : 1));
        await writeFile(lockUrl, JSON.stringify(lock, null, 1) + '\n');
    }
} else {
    console.error('Usage: node update-extensions.mjs --fetch | github:owner/repo#ref ...');
    process.exitCode = 2;
}
