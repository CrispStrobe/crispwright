// SPDX-License-Identifier: BSD-3-Clause
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtemp, readFile, realpath, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, relative, resolve, sep} from 'node:path';
import {compileArcadeProbeHost, compileArcadeProbeProgram} from './build.mjs';
import {buildCompiledProgram, compileCompiledRuntime, translateArcadeProject} from './compiled/build.mjs';
import {startsInDependency} from './corpus-entry.mjs';
import {lockedExtensionOptions} from './extensions.mjs';
import {lowerArcadeProbeResult} from './lower.mjs';
import {hasEntryPoint, readArcadeProbeInput, verifyArcadeProbeCompanions} from './project.mjs';

const [manifestPath, outputPath, ...options] = process.argv.slice(2);
const jobOption = options.find(option => /^--jobs=[1-9]\d?$/.test(option));
const jobs = Number(jobOption?.slice('--jobs='.length) ?? 1);
const backendOption = options.find(option => /^--backend=(?:compiled|source)$/.test(option));
const backend = backendOption?.slice('--backend='.length);
const flags = options.filter(option => option !== jobOption && option !== backendOption);
const screen = flags.includes('--screen');
const buildOnly = flags.includes('--build-only');
const compileAll = buildOnly || (screen && backend === 'compiled');
const pxt = flags.includes('--pxt');
const pxtPassing = flags.includes('--pxt-passing');
if (!manifestPath || !outputPath || flags.length !== Number(buildOnly) + Number(screen) + Number(pxt) + Number(pxtPassing) ||
    flags.length > 1 || (buildOnly && backend === 'source')) {
    console.error('Usage: node audit-corpus.mjs <manifest.json> <report.json> [--screen|--build-only|--pxt|--pxt-passing] [--backend=compiled|source] [--jobs=N]');
    process.exit(2);
}
const {compile} = (pxt || pxtPassing) ? await import('../../lib/pxt-node.mjs') : {};
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const manifestBytes = await readFile(manifestPath);
const projectRecords = manifestPath.endsWith('.jsonl');
const manifest = projectRecords ?
    manifestBytes.toString('utf8').trim().split('\n').map(line => JSON.parse(line)) :
    JSON.parse(manifestBytes).entries;
const root = await realpath(dirname(resolve(manifestPath)));
const entries = manifest.filter(entry => entry.target === 'arcade' || entry.targetId === 'arcade' ||
    /^makecode\/arcade\/.+\.ts$/.test(entry.file));
const records = [];
const commands = ['right', 'a', 'left', 'b', 'wait=200'];
const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};

async function readEntry (name) {
    const path = await realpath(resolve(root, name));
    const localPath = relative(root, path);
    if (localPath === '..' || localPath.startsWith('..' + sep)) {
        throw new Error('Corpus path must stay under its manifest directory.');
    }
    return readFile(path);
}

const localProblem = error => error.prerequisite === 'CLI_INTEGRATED_GUI_REQUIRED' || error.code === 'NO_RUNTIME';

async function buildAndProbe (makeBuild) {
    const temporary = await mkdtemp(join(tmpdir(), 'bw-arcade-corpus-'));
    try {
        let build;
        try {
            build = await makeBuild(join(temporary, 'build'));
        } catch (error) {
            return {stage: 'compile', diagnostic: error.message};
        }
        if (buildOnly) return {stage: 'build-passed'};
        const result = spawnSync(build.elfPath, ['--probe', build.work, ...commands],
            {env, timeout: 5000, encoding: 'utf8'});
        if (result.status !== 0) {
            return {stage: 'runtime', diagnostic: result.error?.message || result.stderr.trim() ||
                `Process exited with signal ${result.signal}`};
        }
        const frames = result.stdout.trim().split('\n').map(line => JSON.parse(line));
        const hashes = await Promise.all(frames.map(async ({frame}) =>
            sha256(await readFile(join(build.work, `frame-${frame}.rgb`)))));
        if (frames.length !== commands.length + 1) {
            return {stage: 'runtime', diagnostic: `Expected ${commands.length + 1} frames, got ${frames.length}.`};
        }
        return {stage: 'smoke-passed', frames: hashes};
    } finally {
        await rm(temporary, {recursive: true, force: true});
    }
}

/** The C program of the source lowerer, or the stage that refused it. */
async function sourceProgram (source, row, archiveFiles) {
    let files;
    const manifestName = row.file + '/pxt.json';
    const name = archiveFiles ? row.file + '/main.ts' : row.file;
    if (archiveFiles) {
        const projectRoot = dirname(manifestName);
        const readSource = path => {
            const key = relative(projectRoot, path).split(sep).join('/');
            if (!Object.hasOwn(archiveFiles, key) || typeof archiveFiles[key] !== 'string') {
                throw new Error(`${path}: Missing declared source in the corpus project.`);
            }
            return archiveFiles[key];
        };
        try {
            files = await readArcadeProbeInput(manifestName, readSource);
            source = files['main.ts'];
        } catch (error) {
            if (localProblem(error)) throw error;
            const {unsupportedDependencies} = error;
            return {stage: 'project', diagnostic: error.message, ...(unsupportedDependencies && {unsupportedDependencies})};
        }
    }
    let program;
    try {
        program = lowerArcadeProbeResult(source, name, files);
        if (!program.hasEntryPoint) return {stage: 'empty-program'};
    } catch (error) {
        return {stage: 'lowering', diagnostic: error.message};
    }
    if (screen) return {stage: 'lowered'};
    if (archiveFiles) {
        try {
            await verifyArcadeProbeCompanions(manifestName, files);
        } catch (error) {
            // A stale local integration invalidates the run, including earlier results.
            if (localProblem(error)) throw error;
            return {stage: 'project', diagnostic: error.message};
        }
    }
    return {code: program.code};
}

/** A project runs from the program pinned PXT compiles for it, or through the source lowerer where that is refused. */
async function nativeRun (source, row, archiveFiles, prepared) {
    // Compilation coverage includes libraries, templates and programs that
    // crash at startup. Bypass both source lowering and smoke eligibility.
    const files = archiveFiles || {'main.ts': source,
        'pxt.json': JSON.stringify({name: 'corpus-probe', dependencies: {device: '*'}, files: ['main.ts']})};
    const lowered = compileAll ? null : await sourceProgram(source, row, archiveFiles);
    if (screen && !compileAll) return lowered;
    const runSource = () => buildAndProbe(output => compileArcadeProbeProgram(lowered.code, output, prepared.host));
    if (backend === 'source') return lowered.stage ? lowered : {...await runSource(), backend};
    let program;
    try {
        // Preserve the distinction between inert initializers and startup.
        // Even a blank root can register handlers through a dependency.
        const emptyRoot = lowered?.stage === 'empty-program' || (lowered?.stage && !hasEntryPoint(files));
        if (emptyRoot && !await startsInDependency(files)) return {stage: 'empty-program'};
        program = await translateArcadeProject(files);
    } catch (error) {
        if (localProblem(error)) throw error;
        if (!lowered || backend || lowered.stage === 'empty-program') {
            return {stage: 'lowering', diagnostic: error.message};
        }
        if (lowered.stage) return {...lowered, compiledDiagnostic: error.message};
        return {...await runSource(), backend: 'source', compiledDiagnostic: error.message};
    }
    if (screen) return {stage: 'lowered', backend: 'compiled'};
    return {...await buildAndProbe(output => buildCompiledProgram(program, output, prepared.runtime)), backend: 'compiled'};
}

async function pxtBuild (source, archiveFiles) {
    try {
        const result = await compile('arcade', archiveFiles || {
            'main.ts': source,
            'pxt.json': JSON.stringify({name: 'corpus-probe', dependencies: {device: '*'}, files: ['main.ts']})
        }, lockedExtensionOptions);
        return {stage: result.success ? 'compile-passed' : 'compile', netAttempts: result.netAttempts,
            diagnostics: (result.diagnostics || []).map(({code, fileName, line, column, messageText}) =>
                ({code, fileName, line, column, messageText}))};
    } catch (error) {
        if (error.prerequisite === 'CLI_INTEGRATED_GUI_REQUIRED') throw error;
        return {stage: 'compiler-error', diagnostic: error.message};
    }
}

async function auditEntry (item, prepared) {
    const row = {file: item.file || item.filesPath, source: item.source || item.repo, license: item.license};
    row.expectedSha256 = item.sourceSha256 || item.sha256 || item.filesSha256;
    let bytes;
    try {
        bytes = await readEntry(row.file);
    } catch (error) {
        return {...row, native: {stage: 'input', diagnostic: error.message}};
    }
    row.sha256 = sha256(bytes);
    const raw = bytes.toString('utf8');
    let archiveFiles = null;
    if (projectRecords) {
        try {
            archiveFiles = JSON.parse(raw);
            if (!archiveFiles || typeof archiveFiles !== 'object' || Array.isArray(archiveFiles) ||
                Object.values(archiveFiles).some(text => typeof text !== 'string')) {
                throw new Error('Expected a MakeCode project file map.');
            }
            const sorted = Object.fromEntries(Object.keys(archiveFiles).sort().map(key => [key, archiveFiles[key]]));
            row.sha256 = sha256(JSON.stringify(sorted));
        } catch (error) {
            return {...row, native: {stage: 'input', diagnostic: error.message}};
        }
    }
    const source = archiveFiles ? archiveFiles['main.ts'] : raw;
    row.native = await nativeRun(source, row, archiveFiles, prepared);
    if (compile && (pxt || row.native.stage === 'smoke-passed')) {
        row.pxt = await pxtBuild(source, archiveFiles);
    }
    return row;
}

/** Audit in manifest order. Several jobs share the wait for the C compiler. */
async function audit (prepared) {
    let next = 0, done = 0;
    await Promise.all(Array.from({length: jobs}, async () => {
        while (next < entries.length) {
            const index = next++;
            records[index] = await auditEntry(entries[index], prepared);
            if (++done % 20 === 0) console.error('Audited ' + done + ' of ' + entries.length + ' Arcade sources');
        }
    }));
}

const scratch = screen ? null : await mkdtemp(join(tmpdir(), 'bw-arcade-corpus-host-'));
try {
    await audit(scratch ? {
        host: compileAll || backend === 'compiled' ? null : compileArcadeProbeHost(join(scratch, 'host.o')),
        runtime: backend === 'source' ? null : compileCompiledRuntime(scratch)
    } : null);
} finally {
    if (scratch) await rm(scratch, {recursive: true, force: true});
}

const counts = key => Object.fromEntries([...new Set(records.map(row => row[key]?.stage).filter(Boolean))]
    .map(stage => [stage, records.filter(row => row[key]?.stage === stage).length]));
const dependencyCounts = new Map();
for (const {native} of records) {
    for (const [name, version] of native.unsupportedDependencies ?? []) {
        const key = JSON.stringify([name, version]);
        const group = dependencyCounts.get(key) ?? {name, version, projectCount: 0};
        group.projectCount++;
        dependencyCounts.set(key, group);
    }
}
const unsupportedDependencyCounts = [...dependencyCounts.values()]
    .sort((a, b) => b.projectCount - a.projectCount || a.name.localeCompare(b.name) ||
        JSON.stringify(a.version).localeCompare(JSON.stringify(b.version)));
const report = {
    manifest: resolve(manifestPath),
    manifestSha256: sha256(manifestBytes),
    ...(screen ? {screen} : buildOnly ? {buildOnly} : {commands}),
    ...(buildOnly ? {backend: 'compiled'} : backend && {backend}),
    count: records.length,
    hashMismatches: records.filter(row => row.sha256 && row.sha256 !== row.expectedSha256).length,
    native: counts('native'),
    ...(!screen && {nativeBuilds: records.filter(({native}) =>
        ['build-passed', 'smoke-passed', 'runtime'].includes(native.stage)).length}),
    compiledBackendPasses: records.filter(({native}) => native.backend === 'compiled' && native.stage === 'smoke-passed').length,
    unsupportedDependencyCounts,
    ...(compile && {pxt: counts('pxt')}),
    records
};
await writeFile(outputPath, JSON.stringify(report, null, 2) + '\n', {flag: 'wx'});
console.log(JSON.stringify({count: report.count, hashMismatches: report.hashMismatches, native: report.native, nativeBuilds: report.nativeBuilds, pxt: report.pxt}));
