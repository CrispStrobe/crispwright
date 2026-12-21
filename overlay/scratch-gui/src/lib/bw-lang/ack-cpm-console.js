// SPDX-License-Identifier: BSD-3-Clause
const loadCpmRunner = () => import(/* webpackIgnore: true */ new URL('static/ack-wasm-cpm/cpm.mjs',
    globalThis.document?.baseURI || globalThis.location?.href).href);

export async function runAckCpmConsole (artifact, {signal, loadRunner = loadCpmRunner} = {}) {
    signal?.throwIfAborted();
    const {createCpmRunner} = await loadRunner();
    signal?.throwIfAborted();
    const runner = createCpmRunner({timeoutMs: 15000});
    try {
        return await runner.run({artifact}, {signal});
    } finally {
        runner.dispose();
    }
}
