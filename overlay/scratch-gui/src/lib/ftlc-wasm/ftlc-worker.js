// SPDX-License-Identifier: BSD-3-Clause
/**
 * Worker host for FTLC and for the programs it builds.
 *
 * In:  {request, load: {url, sha256, bytes}} or {request, module} for the first
 *      build, {request} afterwards; {run: bytes} for one program.
 * Out: {module} once after a download, then {result} per build;
 *      {fd, output}… then {exit: {exitCode, truncated}} for a program;
 *      {error, code} for either.
 */
import {createFtlc} from './ftlc-compiler.js';
import {runWasi} from './wasi-host.js';

const unavailable = message => Object.assign(new Error(message), {code: 'unavailable'});

async function load ({url, sha256, bytes: size}) {
    let response;
    try { response = await fetch(url, {credentials: 'same-origin'}); } catch (error) {
        throw unavailable(`the compiler could not be downloaded (${error.message})`);
    }
    if (!response.ok) throw unavailable(`the compiler could not be downloaded (HTTP ${response.status})`);
    let bytes = new Uint8Array(await response.arrayBuffer());
    // Some servers send a .gz file with Content-Encoding: gzip, and fetch has
    // then unpacked it already. The digest below covers the unpacked module.
    if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
        try {
            bytes = new Uint8Array(await new Response(new Blob([bytes]).stream()
                .pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
        } catch { throw unavailable('the compiler download is damaged'); }
    }
    if (!crypto.subtle) throw unavailable('the compiler cannot be verified without HTTPS');
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    if (bytes.length !== size || Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !== sha256) {
        throw unavailable('the compiler download does not match its pinned SHA-256');
    }
    return WebAssembly.compile(bytes);
}

let compiler = null;
self.onmessage = async ({data}) => {
    try {
        if (data.run) {
            const {exitCode, truncated} = runWasi(await WebAssembly.compile(data.run), {
                files: new Map(), onOutput: (fd, output) => self.postMessage({fd, output})});
            self.postMessage({exit: {exitCode, truncated}});
            return;
        }
        if (!compiler) {
            const module = data.module || await load(data.load);
            compiler = createFtlc(module);
            if (!data.module) self.postMessage({module});
        }
        const result = compiler.compile(data.request);
        self.postMessage({result}, result.artifact ? [result.artifact.buffer] : []);
    } catch (error) {
        self.postMessage({error: String(error?.message || error), code: error?.code});
    }
};
