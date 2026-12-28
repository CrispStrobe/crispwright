// SPDX-License-Identifier: BSD-3-Clause
// FTLC behind the request and result shape of CrispLLVM's compiler, so the Code
// tab and tools/ftlc-wasm/bench.mjs treat both alike. One target: wasm32-wasi-console.
import {runWasi} from './wasi-host.js';

export const TARGET = 'wasm32-wasi-console';
const SRC = '/src/';
const OUT = '/out.wasm';

// FTLC names an undefined function as declared: 'helper()' in C++ and C alike.
const undefinedSymbol = message => (/^undefined reference to '([^'(]+)/.exec(message) ||
    /^'([^'(]+)\(.*' is declared but never defined$/.exec(message))?.[1];
const code = (d, symbol) => symbol ? 'undefined-symbol' :
    /^'.*' file not found$/.test(d.message) ? 'missing-include' : d.flag || d.kind;

/**
 * FTLC's JSON lines -> CrispLLVM's diagnostics and a log to read. Lines that are
 * not JSON (a bad command line, an internal error) stay in the log as they are.
 */
export function parseDiagnostics (stderr) {
    const diagnostics = [];
    const log = [];
    for (const line of stderr.split('\n')) {
        let d = null;
        if (line.startsWith('{')) try { d = JSON.parse(line); } catch { /* not a diagnostic */ }
        if (!d) {
            log.push(line);
            continue;
        }
        const file = d.file ? d.file.replace(SRC, '') : null;
        log.push(`${[file, d.line, d.line && d.col].filter(Boolean).join(':') || 'ftlc'}: ${d.severity}: ${d.message}`);
        if (d.severity !== 'error' && d.severity !== 'warning') continue;
        const symbol = undefinedSymbol(d.message);
        diagnostics.push({
            severity: d.severity, message: d.message, code: code(d, symbol), ...(symbol ? {stage: 'link'} : {}),
            file, line: d.line || null, column: d.col || null,
            ...(symbol ? {symbol} : {}), ...(d.fixits?.length ? {fixits: d.fixits} : {})
        });
    }
    return {diagnostics, log: log.join('\n')};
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
            const {diagnostics, log} = parseDiagnostics(run.stderr);
            return {ok: run.exitCode === 0, exitCode: run.exitCode, artifact, log, diagnostics,
                stage: run.exitCode === 0 ? null : diagnostics.some(d => d.stage === 'link') ? 'link' : 'compile', memoryBytes: run.memoryBytes};
        }
    };
}
