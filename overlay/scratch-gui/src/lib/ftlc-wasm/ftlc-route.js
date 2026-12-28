// SPDX-License-Identifier: BSD-3-Clause
// C and C++ console programs with FTLC, the small second compiler beside Clang.
// Only data and pure helpers: the Code tab, the route matrix and the examples
// read this file without loading the compiler.

/** The packaged compiler: tools/ftlc-wasm/build.sh builds exactly these bytes. */
export const FTLC_PIN = Object.freeze({
    version: '0.4.28',
    commit: '17864652475cad8da4daf2b5b71571fd75eecd27',
    asset: 'static/ftlc/ftlc.wasm.gz',
    downloadBytes: 7158427,
    bytes: 22793098,
    sha256: 'c7e1810aafbbe72057f0c0ada17afdffac586862b31f58623c3c79770b98f1ee'
});

export const FTLC_PRODUCER = 'ftlc';

const profile = (id, action, label, filename) => Object.freeze({
    // `action` is the Run button's test id, by which the Code toolbar keys choices.
    id, route: id, action, label, filename, opt: '-O2', runTimeoutMs: 30000
});

export const FTLC_PROFILES = Object.freeze({
    'ftlc-c': profile('ftlc-c', 'bw-run-c-ftlc', 'FTLC · C23 console (fast)', 'editor.c'),
    'ftlc-cxx': profile('ftlc-cxx', 'bw-run-c-ftlc-cxx', 'FTLC · C++23 console (fast)', 'editor.cpp')
});
export const ftlcProfile = id => Object.hasOwn(FTLC_PROFILES, id) ? FTLC_PROFILES[id] : null;
export const ftlcProfileForAction = action =>
    Object.values(FTLC_PROFILES).find(item => item.action === action) || null;

// One function using try_table, return_call and a v128 splat: what ftlc.wasm and
// the programs it builds need. Nothing is downloaded where this does not validate.
const PROBE = Uint8Array.of(0, 0x61, 0x73, 0x6d, 1, 0, 0, 0, 1, 4, 1, 0x60, 0, 0, 3, 2, 1, 0,
    0x0a, 0x11, 1, 0x0f, 0, 0x41, 0, 0xfd, 0x0f, 0x1a, 0x1f, 0x40, 1, 2, 0, 0x0b, 0x12, 0, 0x0b);
export const ftlcSupported = (wasm = globalThis.WebAssembly) => {
    try { return Boolean(wasm?.validate(PROBE)); } catch { return false; }
};

/**
 * The value normalizeCodeProblems() reads for this producer. A failure without
 * a diagnostic (an internal compiler error) keeps the compiler's own first line.
 */
export function ftlcProblemValue (result, filename) {
    const diagnostics = (result?.diagnostics || []).map(d => ({
        severity: d.severity,
        message: d.message,
        code: d.code,
        filename: d.file || (d.stage === 'link' ? 'link' : filename),
        line: d.line,
        column: d.column
    }));
    const message = diagnostics.length || result?.ok ? undefined :
        String(result?.log || '').trim().split('\n')[0] || `FTLC exited with code ${result?.exitCode}`;
    return {code: result?.ok ? undefined : 'FTLC_FAILED', message, diagnostics};
}

export const ftlcBuildSummary = (result, {opt}) =>
    `FTLC ${FTLC_PIN.version} ${opt} → wasm32-wasi: ${result?.artifact?.byteLength ?? 0} bytes`;
