// SPDX-License-Identifier: BSD-3-Clause
// The pinned FTLC compiler for tests. It is an optional download, so it is not
// in the repository: use FTLC_COMPILER_FILE, a cached copy, or the pack's origin.
import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, renameSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {FTLC_COMPILER, ftlcPackRecord} from '../../overlay/scratch-gui/src/lib/ftlc-wasm/ftlc-pack.js';

/** Resolves {packed} with the verified bytes, or {reason} when they cannot be had here. */
export async function ftlcCompiler () {
    const {origin, integrity} = ftlcPackRecord();
    const {sha256} = integrity.artifacts[FTLC_COMPILER];
    const matches = bytes => createHash('sha256').update(bytes).digest('hex') === sha256;
    const given = process.env.FTLC_COMPILER_FILE;
    if (given) {
        const packed = readFileSync(given);
        if (!matches(packed)) throw new Error(`${given} is not the pinned FTLC compiler`);
        return {packed};
    }
    const folder = join(tmpdir(), 'crispwright-test-cache');
    const cached = join(folder, `ftlc-${sha256}.wasm.gz`);
    try {
        const packed = readFileSync(cached);
        if (matches(packed)) return {packed};
    } catch { /* not cached yet */ }
    let packed;
    try {
        const response = await fetch(new URL(FTLC_COMPILER, origin), {signal: AbortSignal.timeout(60000)});
        if (!response.ok) return {reason: `FTLC download: HTTP ${response.status}`};
        packed = Buffer.from(await response.arrayBuffer());
    } catch (error) {
        return {reason: `FTLC download: ${error.message}`};
    }
    // Wrong bytes are a broken pin, not a missing network.
    if (!matches(packed)) throw new Error('The published FTLC compiler does not match its pin.');
    mkdirSync(folder, {recursive: true});
    writeFileSync(`${cached}.${process.pid}`, packed);
    renameSync(`${cached}.${process.pid}`, cached);
    return {packed};
}
