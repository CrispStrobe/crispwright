// SPDX-License-Identifier: BSD-3-Clause
// The benchmark's Worker, over the app's own FTLC modules: {wasmUrl} once, then
// {id, request} per build and {id, run: {bytes, options}} per program.
import {createFtlc} from '/app/ftlc-compiler.js';
import {runWasi} from '/app/wasi-host.js';

let compiler = null;
self.onmessage = async ({data}) => {
    const {id} = data;
    try {
        if (data.wasmUrl) {
            compiler = createFtlc(await WebAssembly.compileStreaming(fetch(data.wasmUrl)));
            self.postMessage({id, value: true});
        } else if (data.run) {
            self.postMessage({id, value: runWasi(await WebAssembly.compile(data.run.bytes), data.run.options)});
        } else self.postMessage({id, value: compiler.compile(data.request)});
    } catch (error) { self.postMessage({id, error: String(error?.stack || error)}); }
};
