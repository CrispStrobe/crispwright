// SPDX-License-Identifier: BSD-3-Clause
/**
 * The download queue: one pack at a time, in an order the user controls.
 *
 * Pause keeps what has arrived, stop discards it but leaves the entry in the
 * list, and remove takes the entry out. Moving an entry changes what starts
 * next; it does not interrupt a running download. The list survives a reload,
 * but nothing downloads again until the user resumes it.
 *
 * `packOf(id)` returns {install({signal, onProgress}), discard()} or null.
 */
const KEY = 'bw-asset-queue';
const STATES = new Set(['queued', 'downloading', 'paused', 'stopped', 'failed']);

export function createDownloadQueue ({packOf, onInstalled = () => {}, storage = globalThis.localStorage,
    locks = globalThis.navigator?.locks, progressMs = 100}) {
    const listeners = new Set();
    const cleaning = new Map(); // pack id -> its running discard
    let job = null;

    const restore = () => {
        let saved;
        try { saved = JSON.parse(storage?.getItem(KEY) || '[]'); } catch { saved = []; }
        const seen = new Set();
        return (Array.isArray(saved) ? saved : []).filter(item => {
            const valid = item && STATES.has(item.status) && !seen.has(item.id) && packOf(item.id);
            seen.add(item?.id);
            return valid;
        }).map(({id, status, done, total, error}) => {
            const failed = status === 'failed' && typeof error === 'string';
            return {id, done: Number(done) || 0, total: Number(total) || 0, error: failed ? error : null,
                status: failed || status === 'stopped' ? status : 'paused'};
        });
    };
    let items = restore();

    const find = id => items.find(item => item.id === id);
    const snapshot = () => items.map(item => ({...item}));
    const announce = () => { for (const listener of listeners) listener(snapshot()); };
    const changed = () => {
        try {
            storage?.setItem(KEY, JSON.stringify(items));
        } catch { /* the queue still works for this page */ }
        announce();
    };

    const start = () => {
        const item = !job && items.find(candidate => candidate.status === 'queued');
        if (!item) return;
        const controller = new AbortController();
        const {signal} = controller;
        const mine = job = {id: item.id, controller, settled: null};
        item.status = 'downloading';
        item.error = null;
        let last = 0;
        const onProgress = ({bytes, totalBytes}) => {
            if (signal.aborted) return;
            item.done = bytes;
            item.total = totalBytes;
            if (Date.now() - last < progressMs) return;
            last = Date.now();
            announce();
        };
        const run = () => packOf(item.id).install({signal, onProgress});
        mine.settled = (async () => {
            try {
                await cleaning.get(item.id);
                signal.throwIfAborted();
                // Another tab may be downloading; take turns.
                await (locks ? locks.request('bw-asset-downloads', {signal}, run) : run());
                items = items.filter(other => other !== item);
                onInstalled(item.id);
            } catch (error) {
                // Paused, stopped or resumed meanwhile: the user's choice stands.
                if (item.status === 'downloading') Object.assign(item, {status: 'failed', error: error?.message || String(error)});
            }
            job = null;
            changed();
            start();
        })();
        changed();
    };

    const interrupt = id => {
        if (job?.id === id) job.controller.abort(new DOMException('Interrupted', 'AbortError'));
    };
    const discard = id => {
        const running = job?.id === id ? job.settled : null;
        const work = (async () => {
            await running;
            await packOf(id)?.discard();
        })().catch(() => {}).finally(() => { if (cleaning.get(id) === work) cleaning.delete(id); });
        cleaning.set(id, work);
        return work;
    };
    const set = (id, status, when) => {
        const item = find(id);
        if (!item || !when.includes(item.status)) return false;
        Object.assign(item, {status, error: null});
        return true;
    };
    const pause = id => {
        if (!set(id, 'paused', ['queued', 'downloading'])) return;
        interrupt(id);
        changed();
    };
    const resume = id => {
        if (!set(id, 'queued', ['paused', 'stopped', 'failed'])) return;
        changed();
        start();
    };

    return {
        items: snapshot,
        subscribe (listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        /** Queue a pack, or continue it when it is already listed. */
        add (id) {
            if (!packOf(id)) return;
            if (find(id)) { resume(id); return; }
            items.push({id, status: 'queued', done: 0, total: 0, error: null});
            changed();
            start();
        },
        pause,
        resume,
        async stop (id) {
            const item = find(id);
            if (!item || item.status === 'stopped') return;
            Object.assign(item, {status: 'stopped', done: 0, error: null});
            interrupt(id);
            changed();
            await discard(id);
        },
        async remove (id) {
            const item = find(id);
            if (!item) return;
            item.status = 'stopped';
            items = items.filter(other => other !== item);
            interrupt(id);
            changed();
            await discard(id);
        },
        /** Move an entry up (-1) or down (+1). */
        move (id, by) {
            const from = items.findIndex(item => item.id === id);
            const to = from + by;
            if (from < 0 || to < 0 || to >= items.length) return;
            items.splice(to, 0, ...items.splice(from, 1));
            changed();
        },
        pauseAll () {
            for (const {id, status} of snapshot()) if (status === 'queued') pause(id);
            if (job) pause(job.id);
        },
        resumeAll () {
            for (const item of items) if (item.status === 'paused' || item.status === 'failed') Object.assign(item, {status: 'queued', error: null});
            changed();
            start();
        },
        /** Another tab changed the saved list. A tab that is downloading keeps its own. */
        reload () {
            if (job) return;
            items = restore();
            announce();
        }
    };
}
