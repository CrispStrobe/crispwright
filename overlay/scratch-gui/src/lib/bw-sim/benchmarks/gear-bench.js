// SPDX-License-Identifier: BSD-3-Clause
export const stopOffsets = [26,30,36,39];
export const stopSpeeds = [120,240,300,-300];

// Use a separate worker even when the editor already has a physics worker.
// Termination can then interrupt synchronous native stepping without touching
// the project's world, pending observations or rollback checkpoint.
export const startBench = ({makeWorker, parts, catalog, loadFullCatalog}, settings, finish) => {
    let worker, closed = false;
    const cancel = () => {
        if (closed) return;
        closed = true;
        clearTimeout(timeout);
        worker?.terminate();
    };
    const complete = rows => {
        if (closed) return;
        cancel();
        finish(rows);
    };
    const timeout = setTimeout(() => complete(null), 60000);
    const start = async () => {
        try {
            const names = [...new Set(parts.map(p => p.part))];
            if (names.some(name => !catalog.has(name))) await loadFullCatalog();
            if (closed) return;
            if (names.some(name => !catalog.has(name))) throw new Error('Missing bench part');
            worker = makeWorker();
            worker.onerror = worker.onmessageerror = () => complete(null);
            worker.onmessage = event => complete(event.data);
            worker.postMessage({settings, catalog:new Map(names.map(name => [name,catalog.get(name)]))});
        } catch (_) {
            complete(null);
        }
    };
    start();
    return cancel;
};
