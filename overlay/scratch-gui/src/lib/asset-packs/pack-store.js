// SPDX-License-Identifier: BSD-3-Clause
/**
 * Optional packs on this device: a resumable, verified download into IndexedDB.
 *
 * The layout is CrispLLVM's (llvm-install.mjs), so its adapter reads what this
 * module writes. Database <name>, object store 'entries':
 *   'active'                       -> {generation, record}
 *   '<generation>:<path>'          -> Uint8Array, one verified member
 *   '<generation>.part:<path>:<n>' -> Uint8Array, a piece of a member in transit
 * A new generation is written beside the active one and activated by one small
 * write, so stopping or failing never damages a working installation. Pausing
 * keeps the finished members and pieces, and the next install continues there.
 */
const STORE = 'entries';
const CHUNK = 1 << 20;
const ATTEMPTS = 3;

export class PackError extends Error {
    constructor (code, message, file = null) {
        super(message);
        this.name = 'PackError';
        this.code = code;
        this.file = file;
    }
}

const settled = request => new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
});

const exists = async (name, idb) => typeof idb.databases !== 'function' ||
    (await idb.databases()).some(db => db.name === name);

/**
 * Read-only view of an installation. Resolves null when nothing is installed.
 * Never creates a database.
 */
export async function openInstallation (name, idb = globalThis.indexedDB) {
    if (!idb || !await exists(name, idb)) return null;
    const db = await new Promise((resolve, reject) => {
        const request = idb.open(name);
        request.onupgradeneeded = () => request.transaction.abort(); // absent: do not create it
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => (request.error?.name === 'AbortError' ? resolve(null) : reject(request.error));
    });
    if (!db) return null;
    db.onversionchange = () => db.close();
    const get = async key => db.objectStoreNames.contains(STORE) ?
        settled(db.transaction(STORE).objectStore(STORE).get(key)) : undefined;
    let active;
    try { active = await get('active'); } catch (error) { db.close(); throw error; }
    if (!active) { db.close(); return null; }
    return {
        record: active.record,
        dedicated: db.objectStoreNames.length === 1 && typeof active.generation === 'string' && Boolean(active.generation),
        read: async path => {
            const value = await get(`${active.generation}:${path}`);
            return value ? new Uint8Array(value) : null;
        },
        close: () => db.close()
    };
}

/** The writer's connection. Tests supply the same five methods over a Map. */
async function openWriter (name, idb = globalThis.indexedDB) {
    if (!idb) throw new PackError('storage', 'This browser offers no storage for downloads.');
    const request = idb.open(name, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    const db = await settled(request);
    db.onversionchange = () => db.close();
    const write = action => new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE, 'readwrite');
        transaction.oncomplete = () => resolve();
        transaction.onabort = () => reject(transaction.error?.name === 'QuotaExceededError' ?
            new PackError('storage', 'There is not enough free storage on this device.') : transaction.error);
        action(transaction.objectStore(STORE));
    });
    return {
        get: key => settled(db.transaction(STORE).objectStore(STORE).get(key)),
        keys: () => settled(db.transaction(STORE).objectStore(STORE).getAllKeys()),
        put: (key, value, remove = []) => write(store => {
            store.put(value, key);
            for (const old of remove) store.delete(old);
        }),
        remove: keys => write(store => { for (const key of keys) store.delete(key); }),
        close: () => db.close()
    };
}

const deleteDatabase = (name, idb = globalThis.indexedDB) => new Promise((resolve, reject) => {
    const request = idb.deleteDatabase(name);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new PackError('blocked', 'Close other CrispWright tabs to finish removal.'));
});

// CrispLLVM's own installer takes this lock, so the two never write at once.
const exclusive = (name, signal, action, locks = globalThis.navigator?.locks) => locks ?
    locks.request(`crispllvm:writer:indexeddb:${name}`, signal ? {signal} : {}, action) : action();

const sha256 = async bytes => Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes)),
    byte => byte.toString(16).padStart(2, '0')).join('');

const join = (chunks, length) => {
    if (chunks.length === 1) return chunks[0];
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    return bytes;
};

const pause = (ms, signal) => new Promise((resolve, reject) => {
    const abort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => { signal?.removeEventListener('abort', abort); resolve(); }, ms);
    signal?.addEventListener('abort', abort, {once: true});
});

/** Download one member, continuing from the pieces an earlier attempt stored. */
async function fetchMember (db, prefix, {path, url, bytes: size, sha256: digest}, {signal, onBytes, fetchImpl, retryDelay}) {
    let keys = (await db.keys()).map(String).filter(key => key.startsWith(prefix)).sort();
    let chunks = [];
    for (const key of keys) chunks.push(new Uint8Array(await db.get(key)));
    let have = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
    const restart = async () => {
        if (keys.length) await db.remove(keys);
        keys = [];
        chunks = [];
        have = 0;
        onBytes(0);
    };
    if (have > size) await restart();
    onBytes(have);
    let plain = false; // ask for the whole file: this host or browser refused a range
    let failure;
    for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
        signal?.throwIfAborted();
        if (attempt) await pause(retryDelay * attempt, signal);
        const resumed = have > 0;
        try {
            if (have < size) {
                const range = resumed && !plain;
                let response;
                try {
                    response = await fetchImpl(url, {cache: 'no-store', signal,
                        ...(range ? {headers: {Range: `bytes=${have}-`}} : {})});
                } catch (error) {
                    plain = range;
                    throw error;
                }
                if (!response.ok) {
                    response.body?.cancel().catch(() => {});
                    plain = range;
                    const error = new PackError('download', `${path}: HTTP ${response.status}`, path);
                    error.final = !range && ![408, 500, 502, 503, 504].includes(response.status);
                    throw error;
                }
                if (resumed && response.status !== 206) await restart();
                let pending = [];
                let waiting = 0;
                const flush = async () => {
                    if (!waiting) return;
                    const piece = join(pending, waiting);
                    pending = [];
                    waiting = 0;
                    const key = `${prefix}${String(keys.length).padStart(6, '0')}`;
                    await db.put(key, piece);
                    keys.push(key);
                };
                const reader = response.body.getReader();
                try {
                    for (;;) {
                        const {done, value} = await reader.read();
                        if (done) break;
                        chunks.push(value);
                        pending.push(value);
                        have += value.length;
                        waiting += value.length;
                        if (have > size) throw new PackError('integrity', `${path}: longer than its pinned size`, path);
                        onBytes(have);
                        if (waiting >= CHUNK) await flush();
                    }
                } catch (error) {
                    // Paused or cut off: a large member keeps what arrived.
                    reader.cancel().catch(() => {});
                    if (size > CHUNK && error.code !== 'integrity') await flush();
                    throw error;
                }
                if (have < size) {
                    if (size > CHUNK) await flush();
                    throw new PackError('download', `${path}: the connection ended early`, path);
                }
            }
            const bytes = join(chunks, have);
            if (await sha256(bytes) === digest) return {bytes, keys};
            throw new PackError('integrity', `${path}: the download does not match its pinned SHA-256`, path);
        } catch (error) {
            signal?.throwIfAborted();
            if (error.code === 'storage' || error.final) throw error;
            failure = error;
            if (error.code === 'integrity') {
                await restart();
                // Pieces from two responses may not fit together: once more, whole.
                if (!resumed) throw error;
                plain = true;
            }
        }
    }
    throw failure instanceof PackError ? failure : new PackError('download', `${path}: ${failure.message}`, path);
}

/**
 * Download, verify and activate `members` ({path, url, bytes, sha256}). With
 * `manifest` (the same four fields), the members come from that verified JSON's
 * `files`, relative to it. `generation` names this exact version of the pack.
 */
export async function installPack ({name, generation: version, members, manifest, record = {}, signal, onProgress,
    fetchImpl = (...args) => globalThis.fetch(...args), openDb = openWriter, retryDelay = 1000}) {
    if (!globalThis.crypto?.subtle) throw new PackError('unavailable', 'Downloads cannot be verified without HTTPS.');
    return exclusive(name, signal, async () => {
        const db = await openDb(name);
        try {
            const active = await db.get('active');
            // Reinstalling the active version (a repair) needs a second name.
            const generation = active?.generation === version ? `${version}-b` : version;
            const mine = key => key.startsWith(`${generation}:`) || key.startsWith(`${generation}.part:`);
            const keep = key => key === 'active' || mine(key) || Boolean(active && key.startsWith(`${active.generation}:`));
            const stale = (await db.keys()).map(String).filter(key => !keep(key));
            if (stale.length) await db.remove(stale);
            const options = {signal, fetchImpl, retryDelay};
            const part = path => `${generation}.part:${path}:`;
            let list = members;
            let info = {};
            let manifestBytes = null;
            if (manifest) {
                manifestBytes = (await fetchMember(db, part(manifest.path), manifest, {...options, onBytes () {}})).bytes;
                info = JSON.parse(new TextDecoder().decode(manifestBytes));
                list = info.files.map(file => ({...file, url: new URL(file.path, manifest.url).href}));
            }
            const totalBytes = list.reduce((sum, member) => sum + member.bytes, 0);
            const stored = new Set((await db.keys()).map(String));
            let done = 0;
            for (const member of list) {
                signal?.throwIfAborted();
                const key = `${generation}:${member.path}`;
                // A member is stored under its final key only after it verified.
                if (!stored.has(key)) {
                    const {bytes, keys} = await fetchMember(db, part(member.path), member, {...options,
                        onBytes: now => onProgress?.({file: member.path, bytes: done + now, totalBytes})});
                    await db.put(key, bytes, keys);
                }
                done += member.bytes;
                onProgress?.({file: member.path, bytes: done, totalBytes});
            }
            if (manifestBytes) await db.put(`${generation}:${manifest.path}`, manifestBytes);
            signal?.throwIfAborted();
            const next = {cacheName: name, storage: 'indexeddb', ...(manifest ? {manifestSha256: manifest.sha256} : {}),
                ...(info.name ? {name: info.name, version: info.version} : {}), ...record,
                files: list.length, installedBytes: totalBytes, installedAt: new Date().toISOString()};
            await db.put('active', {generation, record: next});
            // Installed. A failed clean-up is retried by the next writer.
            await db.keys().then(keys => db.remove(keys.map(String).filter(key =>
                key !== 'active' && !key.startsWith(`${generation}:`)))).catch(() => {});
            return next;
        } finally {
            db.close();
        }
    });
}

/** Forget an unfinished download. A working installation stays. */
export async function discardPartialPack (name, {openDb = openWriter, dropDb = deleteDatabase, has = exists,
    idb = globalThis.indexedDB} = {}) {
    if (!idb || !await has(name, idb)) return;
    await exclusive(name, null, async () => {
        const db = await openDb(name);
        let active;
        try {
            active = await db.get('active');
            const keys = (await db.keys()).map(String).filter(key =>
                key !== 'active' && !(active && key.startsWith(`${active.generation}:`)));
            if (keys.length) await db.remove(keys);
        } finally {
            db.close();
        }
        if (!active) await dropDb(name);
    });
}

/** Delete an installation and any unfinished download of it. */
export async function deletePack (name, {idb = globalThis.indexedDB, dropDb = deleteDatabase, has = exists} = {}) {
    if (!idb || !await has(name, idb)) return false;
    await exclusive(name, null, () => dropDb(name, idb));
    return true;
}
