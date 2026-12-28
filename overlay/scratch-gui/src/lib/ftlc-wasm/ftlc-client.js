// SPDX-License-Identifier: BSD-3-Clause
// The page side of FTLC: one compiler Worker, kept between builds, and a fresh
// Worker for each program. Stopping either terminates its Worker, because
// running WebAssembly cannot be interrupted from inside.
import {FTLC_PIN} from './ftlc-route.js';

const spawnWorker = () => new Worker(/* webpackChunkName: "ftlc-worker" */
    new URL('./ftlc-worker.js', import.meta.url), {type: 'module'});
const failure = (code, message) => Object.assign(new Error(message), {code});

/** Settle once, then detach the Worker's handlers. */
const pending = worker => {
    let settle;
    const result = new Promise((resolve, reject) => { settle = {resolve, reject}; });
    result.catch(() => {}); // a stopped job may have no reader left
    let open = true;
    const finish = (how, value) => {
        if (!open) return false;
        open = false;
        worker.onmessage = worker.onerror = worker.onmessageerror = null;
        settle[how](value);
        return true;
    };
    return {result, finish, get open () { return open; }};
};

// sw.js serves static files from its cache first. The digest in the address keeps
// an updated app from being handed the previous version's compiler.
export const ftlcAssetUrl = (pin, base) => new URL(`${pin.asset}?v=${pin.sha256.slice(0, 16)}`, base).href;

export function createFtlcClient ({spawn = spawnWorker, pin = FTLC_PIN,
    url = ftlcAssetUrl(pin, document.baseURI)} = {}) {
    let worker = null;
    let module = null; // compiled once per page; a restarted Worker reuses it
    let busy = null;
    const discard = () => {
        worker?.terminate();
        worker = null;
    };
    return {
        /** Compile one build request (ftlc-compiler.js). `onLoading` runs before a download. */
        submit (request, {onLoading} = {}) {
            if (busy) throw new Error('FTLC is already compiling.');
            const fresh = !worker;
            worker ||= spawn();
            const target = worker;
            const job = busy = pending(target);
            const end = (how, value) => {
                if (job.finish(how, value) && busy === job) busy = null;
            };
            const crash = message => {
                if (worker === target) discard();
                end('reject', failure('failed', message));
            };
            target.onmessage = ({data}) => {
                if (data.module) module = data.module;
                else if (data.result) end('resolve', data.result);
                else end('reject', failure(data.code || 'failed', data.error));
            };
            target.onerror = event => {
                event.preventDefault?.();
                crash(event.message || 'The FTLC worker stopped.');
            };
            target.onmessageerror = () => crash('The FTLC worker returned an unreadable message.');
            if (!module) onLoading?.();
            target.postMessage({request, ...(module ? fresh && {module} : {load: {url, sha256: pin.sha256, bytes: pin.bytes}})});
            return {
                result: job.result,
                cancel () {
                    if (!job.open) return;
                    discard();
                    end('reject', failure('cancelled', 'Cancelled.'));
                }
            };
        },
        dispose () {
            discard();
            busy?.finish('reject', failure('cancelled', 'Cancelled.'));
            busy = module = null;
        }
    };
}

/** Run a console program. `result` resolves {exitCode, truncated} or rejects ('stopped' | 'timeout' | 'failed'). */
export function runFtlcProgram (bytes, {onOutput, timeoutMs = 30000, spawn = spawnWorker} = {}) {
    if (!bytes?.byteLength) throw new Error('No compiled program: refusing to run.');
    const worker = spawn();
    const run = pending(worker);
    const end = (how, value) => {
        clearTimeout(timer);
        if (run.finish(how, value)) worker.terminate();
    };
    const timer = setTimeout(() => end('reject', failure('timeout', `Stopped after ${timeoutMs} ms.`)), timeoutMs);
    worker.onmessage = ({data}) => {
        if (data.output) onOutput?.(data.fd, data.output);
        else if (data.exit) end('resolve', data.exit);
        else end('reject', failure('failed', data.error));
    };
    worker.onerror = event => {
        event.preventDefault?.();
        end('reject', failure('failed', event.message || 'The program worker stopped.'));
    };
    worker.onmessageerror = () => end('reject', failure('failed', 'The program worker returned an unreadable message.'));
    worker.postMessage({run: bytes});
    return {result: run.result, stop: () => end('reject', failure('stopped', 'Stopped.'))};
}
