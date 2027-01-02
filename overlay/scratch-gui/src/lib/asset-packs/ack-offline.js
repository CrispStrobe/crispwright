// SPDX-License-Identifier: BSD-3-Clause
/**
 * ACK without a connection. The app ships ACK as ordinary files, and its service
 * worker (sw.js) keeps each one only after its first use. This fetches them all
 * ahead into that same cache, each checked against ACK's own manifest, and loads
 * the panel that ACK's consoles print in. A marker in the cache names the ACK
 * revision and the app build; it goes when the cache does. After an app update
 * the panel must be fetched again, but ACK's own unchanged files are not.
 */
import {ackWasmRevision} from '../bw-lang/ack-packaged-profiles.js';
import {isNativeApp} from '../offline-assets.js';
import {PackError} from './pack-store.js';

const ACK = 'static/ack-wasm-cpm/';
const MARKER = `${ACK}offline-revision`;
// The console runners beside the compiler. Small, and without a complete manifest.
const RUNNERS = ['manifest.json', 'runtime.mjs', 'worker.mjs', 'ACK-Copyright.txt'].flatMap(name =>
    [`static/ack-em22/${name}`, `static/ack-emvm/${name}`])
    .concat('static/ack-em22/stage-em-int.mjs', 'static/ack-em22/stage-em-int.wasm', 'static/ack-emvm/emvm.wasm');

// As circuit-tab.jsx and gui.jsx load them: the service worker keeps what the page requests.
const loadConsole = () => Promise.all([
    import(/* webpackChunkName: "bw-debug-panel" */ '../../components/tw-pseudocode/debug-panel.jsx'),
    import(/* webpackChunkName: "bw-controller-panel" */ '../../components/tw-pseudocode/controller-panel-view.jsx')
]);

/** Only where the service worker serves the app. The native apps have the files on disk. */
export const ackOfflineAvailable = () => Boolean(globalThis.isSecureContext && globalThis.navigator?.serviceWorker &&
    globalThis.caches && globalThis.crypto?.subtle) && !isNativeApp();

const version = () => {
    const entry = [...globalThis.document.scripts].map(({src}) => /\/(gui\.[^/?]+\.js)/.exec(src)?.[1]).find(Boolean);
    return `${ackWasmRevision} ${entry || ''}`;
};
const address = path => new URL(path, globalThis.document.baseURI).href;
const sha256 = async bytes => Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes)),
    byte => byte.toString(16).padStart(2, '0')).join('');
/** sw.js's cache for the app itself; its version number changes with sw.js. */
const appCache = async () => {
    const name = (await globalThis.caches.keys()).filter(key => /^brickwright-v\d+$/.test(key)).sort().pop();
    return name ? globalThis.caches.open(name) : null;
};
const listed = manifest => [`${ACK}manifest.json`, ...manifest.files.map(({path}) => ACK + path), ...RUNNERS];

export async function inspectAckOffline () {
    const cache = await appCache();
    const marker = await cache?.match(address(MARKER));
    if (!marker) return {installed: false, complete: false};
    const stale = await marker.text() !== version();
    const manifest = await (await cache.match(address(`${ACK}manifest.json`)))?.json();
    const kept = new Set((await cache.keys()).map(({url}) => url));
    const missing = manifest ? listed(manifest).filter(path => !kept.has(address(path))) : [`${ACK}manifest.json`];
    return {installed: true, stale, missing, complete: !stale && !missing.length};
}

/** Fetch and verify every file. Files that an interrupted run already stored are kept. */
export async function installAckOffline ({signal, onProgress = () => {}, warm = loadConsole} = {}) {
    await globalThis.navigator.serviceWorker.ready;
    const cache = await appCache();
    if (!cache) throw new PackError('unavailable', 'Reload the app once, then try again.');
    let done = 0;
    let totalBytes = 0;
    const get = async (path, sha256sum) => {
        const before = done;
        // 'reload' makes sw.js ask the server instead of answering with an older copy.
        const response = await fetch(address(path), {cache: 'reload', signal});
        if (!response.ok) throw new PackError('network', `${path}: HTTP ${response.status}`, path);
        const parts = [];
        for (const reader = response.body.getReader(); ;) {
            const {done: end, value} = await reader.read();
            if (end) break;
            parts.push(value);
            done += value.length;
            if (totalBytes) onProgress({file: path, bytes: done, totalBytes});
        }
        const blob = new Blob(parts);
        if (sha256sum && await sha256(await blob.arrayBuffer()) !== sha256sum) {
            done = before;
            throw new PackError('integrity', `${path} does not match ACK's manifest. Reload the app and try again.`, path);
        }
        signal?.throwIfAborted();
        await cache.put(address(path), new Response(blob, {headers: {'content-type': response.headers.get('content-type') || ''}}));
        return blob;
    };
    await cache.delete(address(MARKER));
    const manifest = JSON.parse(await (await get(`${ACK}manifest.json`)).text());
    if (manifest.source.revision !== ackWasmRevision) {
        throw new PackError('integrity', 'The server has another version of the app. Reload the app and try again.');
    }
    totalBytes = done + manifest.files.reduce((sum, {bytes}) => sum + bytes, 0);
    for (const {path, bytes, sha256: digest} of manifest.files) {
        const kept = await cache.match(address(ACK + path));
        if (kept?.ok && await sha256(await kept.arrayBuffer()) === digest) {
            done += bytes;
            onProgress({file: path, bytes: done, totalBytes});
        } else await get(ACK + path, digest);
        signal?.throwIfAborted();
    }
    totalBytes = 0; // the runners are too small to show
    for (const path of RUNNERS) await get(path);
    await warm();
    signal?.throwIfAborted();
    await cache.put(address(MARKER), new Response(version()));
}

/** Forget the files. ACK still works online, and is kept again file by file as it is used. */
export async function removeAckOffline () {
    const cache = await appCache();
    if (!cache) return;
    const folders = [ACK, 'static/ack-em22/', 'static/ack-emvm/'].map(address);
    // The marker first: a partial removal must not look complete.
    await cache.delete(address(MARKER));
    for (const {url} of await cache.keys()) if (folders.some(folder => url.startsWith(folder))) await cache.delete(url);
}
