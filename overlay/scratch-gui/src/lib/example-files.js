// SPDX-License-Identifier: BSD-3-Clause
/**
 * Example circuits ship PACKED: the build folds every `circuit*.json` of one example
 * folder (`circuit.json`, `circuit.pico.json`, `circuit-flat.arduino-uno.json`, ...) into
 * that folder's `circuits.json`, keyed by file name.
 *
 * Why: Vercel refuses a deployment of more than 15,000 files. The site had 15,656, and
 * 3,125 of them were per-board circuit variants across 919 examples (owner decision
 * 2026-12-22: pack them). One pack per example keeps a gallery load to one request for
 * the circuit, whichever board is picked.
 *
 * Every app path that loads an example circuit asks here instead of calling fetch on the
 * file: catalogue entries and benches still NAME the individual file, and this resolves
 * that name inside the pack. Anything else under examples/ is fetched as before.
 */

export const CIRCUIT_PACK = 'circuits.json';

const PACKED_MEMBER = /^(?:examples\/)?([^/]+)\/(circuit[^/]*\.json)$/;

/** The pack folder and member name for a packed circuit path, else null. */
export const packedCircuitMember = path => {
    const match = PACKED_MEMBER.exec(String(path || ''));
    return match && match[2] !== CIRCUIT_PACK ? {dir: match[1], name: match[2]} : null;
};

const packs = new Map();

const abortError = () => {
    const error = new Error('The operation was aborted.');
    error.name = 'AbortError';
    return error;
};

const loadPack = (dir, fetchImpl) => {
    let pack = packs.get(dir);
    if (!pack) {
        // A failed pack resolves to its status so callers keep their own `HTTP <status>`
        // handling; it is not remembered, so the next request tries again.
        pack = fetchImpl(`examples/${dir}/${CIRCUIT_PACK}`).then(async response => {
            if (!response.ok) {
                packs.delete(dir);
                return {failed: {status: response.status, statusText: response.statusText}};
            }
            return {members: await response.json()};
        });
        packs.set(dir, pack);
        pack.catch(() => packs.delete(dir));
    }
    return pack;
};

/**
 * fetch() for a file under examples/, given its path relative to examples/ (or starting
 * with `examples/`). A packed circuit comes back as a Response built from its pack entry;
 * a failed pack gives its own status and a missing member a 404, so callers keep their
 * own `!res.ok` handling.
 */
export async function fetchExampleFile (path, init = {}, fetchImpl = globalThis.fetch) {
    const member = packedCircuitMember(path);
    const relative = String(path).replace(/^examples\//, '');
    if (!member) return fetchImpl(`examples/${relative}`, init);
    if (init.signal?.aborted) throw abortError();
    const {members, failed} = await loadPack(member.dir, fetchImpl);
    if (init.signal?.aborted) throw abortError();
    if (failed) return new Response('', failed);
    if (!Object.prototype.hasOwnProperty.call(members, member.name)) {
        return new Response('', {status: 404, statusText: `${member.name} is not in ${member.dir}/${CIRCUIT_PACK}`});
    }
    return new Response(JSON.stringify(members[member.name]), {status: 200, headers: {'Content-Type': 'application/json'}});
}

/** Drop the remembered packs (tests; a new deploy is a new page load anyway). */
export const forgetCircuitPacks = () => packs.clear();
