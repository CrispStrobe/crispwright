// SPDX-License-Identifier: BSD-3-Clause
// Make an independent, directly auditable copy. Only a reviewed exclusion
// can remove a project. No Linux stage, frame hash or filename is a verdict.
import {createHash} from 'node:crypto';
import {mkdir, readFile, realpath, rm, writeFile} from 'node:fs/promises';
import {dirname, join, relative, sep} from 'node:path';
import {readCorpusProject} from './corpus-project.mjs';

const [manifest, review, output] = process.argv.slice(2);
if (!output || process.argv.length !== 5) {
    throw new Error('Usage: node filter-corpus.mjs <corpus.jsonl> <review.jsonl> <new-directory>');
}
const hash = data => createHash('sha256').update(data).digest('hex');
const lines = data => data.toString('utf8').split(/\r?\n/).filter(line => line.trim());
const root = await realpath(dirname(manifest));
const source = await readFile(manifest);
const ledger = await readFile(review);
const counts = {template: 0, library: 0, 'pxt-compile': 0, 'pxt-runtime': 0};
const decisions = new Map();
let identified = 0;
for (const line of lines(ledger)) {
    const {file, sha256, reason, evidence} = JSON.parse(line);
    if (typeof reason !== 'string' || (reason !== 'arcade' && !Object.hasOwn(counts, reason)) ||
        typeof evidence !== 'string' || !evidence.trim() || typeof file !== 'string' || decisions.has(file) ||
        typeof sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(sha256)) {
        throw new Error(`Invalid or duplicate review for ${file}`);
    }
    decisions.set(file, {sha256, reason});
}

const seen = new Set();
const kept = [];
await mkdir(output, {mode: 0o700});
try {
    for (const line of lines(source)) {
        const entry = JSON.parse(line);
        const {filesPath: file, filesSha256} = entry;
        const target = entry.targetId ?? entry.target;
        if ((target != null && target !== 'arcade') || typeof file !== 'string' ||
            !/^projects\/[a-zA-Z0-9_-]+\/files\.json$/.test(file) || entry.file || entry.sha256 ||
            entry.sourceSha256 || seen.has(file)) {
            throw new Error(`Invalid or duplicate Arcade project path or identity for ${file}`);
        }
        seen.add(file);
        const path = await realpath(join(root, file));
        if (relative(root, path).split(sep)[0] === '..') throw new Error(`Project outside corpus: ${file}`);
        const bytes = await readFile(path);
        const {sha256} = readCorpusProject(bytes);
        if (sha256 !== filesSha256) throw new Error(`Changed project: ${file}`);
        const decision = decisions.get(file);
        if (decision && sha256 !== decision.sha256) throw new Error(`Stale review: ${file}`);
        decisions.delete(file);
        if (decision && decision.reason !== 'arcade') {
            counts[decision.reason]++;
            continue;
        }
        if (decision) {
            if (target != null) throw new Error(`Project already has a target: ${file}`);
            entry.targetId = 'arcade';
            identified++;
        } else if (target == null) {
            throw new Error(`Review required for unclassified project: ${file}`);
        }
        const dest = join(output, file);
        await mkdir(dirname(dest), {recursive: true});
        await writeFile(dest, bytes, {flag: 'wx'});
        kept.push(decision ? JSON.stringify(entry) : line);
    }
    if (decisions.size) throw new Error(`Unknown review: ${decisions.keys().next().value}`);
    if (!kept.length) throw new Error('No projects left to audit.');
    const result = kept.join('\n') + '\n';
    const summary = {total: seen.size, retained: kept.length, identified, excluded: counts,
        sourceSha256: hash(source), reviewSha256: hash(ledger), manifestSha256: hash(result)};
    await writeFile(join(output, 'review.jsonl'), ledger);
    await writeFile(join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
    await writeFile(join(output, 'corpus.jsonl'), result);
    console.log(JSON.stringify(summary));
} catch (error) {
    await rm(output, {recursive: true, force: true});
    throw error;
}
