// SPDX-License-Identifier: BSD-3-Clause
/**
 * Worker host for FTLC and for the programs it builds.
 *
 * In:  {request, load: {name, path, sha256, bytes}} or {request, module} for the first
 *      build, {request} afterwards; {run: bytes, encoding} for one program.
 * Out: {module} once after loading the installed pack, then {result} per build;
 *      {fd, output}… then {exit: {exitCode, truncated}} for a program;
 *      {error, code} for either.
 */
import {createFtlc} from './ftlc-compiler.js';
import {runWasi} from './wasi-host.js';
import {openInstallation} from '../asset-packs/pack-store.js';

const unavailable = message => Object.assign(new Error(message), {code: 'unavailable'});

async function load ({name, path, sha256, bytes: size}) {
    const installation = await openInstallation(name);
    let packed = null;
    try { packed = await installation?.read(path); } finally { installation?.close(); }
    if (!packed) throw Object.assign(new Error('FTLC is not installed.'), {code: 'not-installed'});
    let bytes;
    try {
        bytes = new Uint8Array(await new Response(new Blob([packed]).stream()
            .pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    } catch { throw unavailable('the installed compiler is damaged; download it again'); }
    if (!crypto.subtle) throw unavailable('the compiler cannot be verified without HTTPS');
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    if (bytes.length !== size || Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !== sha256) {
        throw unavailable('the installed compiler does not match its pinned SHA-256; download it again');
    }
    return WebAssembly.compile(bytes);
}

let compiler = null;
self.onmessage = async ({data}) => {
    try {
        if (data.run) {
            const {exitCode, truncated} = runWasi(await WebAssembly.compile(data.run), {
                files: new Map(), encoding: data.encoding, onOutput: (fd, output) => self.postMessage({fd, output})});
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
