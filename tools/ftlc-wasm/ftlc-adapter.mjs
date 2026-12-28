// SPDX-License-Identifier: BSD-3-Clause
// FTLC behind the request/result shape of CrispLLVM's compiler, so both can be
// measured with the same programs. Covers one target, wasm32-wasi-console.
import {runWasi} from './wasi-host.mjs';

export const TARGET = 'wasm32-wasi-console';
const SRC = '/src/';
const OUT = '/out.wasm';

// FTLC names an undefined function as declared: 'helper()' in C++ and C alike.
const undefinedSymbol = message => (/^undefined reference to '([^'(]+)/.exec(message) ||
    /^'([^'(]+)\(.*' is declared but never defined$/.exec(message))?.[1];
const code = (d, symbol) => symbol ? 'undefined-symbol' :
    /^'.*' file not found$/.test(d.message) ? 'missing-include' : d.flag || d.kind;

/** FTLC's JSON lines -> CrispLLVM's diagnostics. Other lines (exit 2 and 4) stay in the log. */
export function parseDiagnostics (stderr) {
    const diagnostics = [];
    for (const line of stderr.split('\n')) {
        if (!line.startsWith('{')) continue;
        let d;
        try { d = JSON.parse(line); } catch { continue; }
        if (d.severity !== 'error' && d.severity !== 'warning') continue;
        const symbol = undefinedSymbol(d.message);
        diagnostics.push({
            severity: d.severity, message: d.message, code: code(d, symbol), ...(symbol ? {stage: 'link'} : {}),
            file: d.file ? d.file.replace(SRC, '') : null, line: d.line || null, column: d.col || null,
            ...(symbol ? {symbol} : {}), ...(d.fixits?.length ? {fixits: d.fixits} : {})
        });
    }
    return diagnostics;
}

/** `module` is a compiled ftlc.wasm; every build gets a fresh instance and file tree. */
export function createFtlc (module) {
    return {
        compile ({target, opt = '-O2', units, files, exports = [], operation = 'build'}) {
            if (target !== TARGET) return {ok: false, artifact: null, diagnostics: [], log: `FTLC has no target ${target}`};
            const tree = new Map(Object.entries(files).map(([name, source]) =>
                [SRC + name, typeof source === 'string' ? new TextEncoder().encode(source) : source]));
            const args = ['ftlc', opt, '--diagnostics-format=json', `-I${SRC.slice(0, -1)}`,
                ...exports.map(name => `-Wl,--export=${name}`),
                ...(operation === 'check' ? ['-fsyntax-only'] : ['-o', OUT])];
            // FTLC checks one file at a time under WASI (it cannot fork).
            const jobs = operation === 'check' ? units.map(name => [name]) : [units];
            let run = null;
            for (const job of jobs) {
                const next = runWasi(module, {args: [...args, ...job.map(name => SRC + name)], files: tree, env: {FTLC_NOCACHE: '1'}});
                run = run ? {...next, exitCode: run.exitCode || next.exitCode, stderr: run.stderr + next.stderr} : next;
            }
            const artifact = run.exitCode === 0 && operation === 'build' ? tree.get(OUT)?.slice() || null : null;
            const diagnostics = parseDiagnostics(run.stderr);
            return {ok: run.exitCode === 0, exitCode: run.exitCode, artifact, log: run.stderr, diagnostics,
                stage: run.exitCode === 0 ? null : diagnostics.some(d => d.stage === 'link') ? 'link' : 'compile', memoryBytes: run.memoryBytes};
        }
    };
}
