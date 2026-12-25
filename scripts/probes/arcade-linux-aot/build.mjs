// SPDX-License-Identifier: BSD-3-Clause
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename, dirname, extname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {compilerConfig, hostDirectory} from './compiler.mjs';
import {lowerArcadeProbe} from './lower.mjs';
import {readArcadeProbeProject, readAuthoredProject} from './project.mjs';

export {hostDirectory};

const hostSource = join(hostDirectory, 'host.c');

export function compileArcadeProbeHost (object) {
    const config = compilerConfig();
    execFileSync(config.cc, [...config.flags, '-c', hostSource, '-o', object]);
    return {...config, object};
}

export async function buildArcadeProbe (source, outputDirectory, filename, projectFiles, preparedHost) {
    return compileArcadeProbeProgram(lowerArcadeProbe(source, filename, projectFiles), outputDirectory, preparedHost);
}

export async function compileArcadeProbeProgram (c, outputDirectory, preparedHost) {
    const {cc, flags, libraries} = preparedHost || compilerConfig();
    const work = resolve(outputDirectory);
    await mkdir(work);
    const cPath = join(work, 'game.c');
    const elfPath = join(work, 'arcade-probe');
    await writeFile(cPath, c);

    execFileSync(cc, [...flags, cPath, preparedHost?.object || hostSource, ...libraries, '-lm', '-o', elfPath]);
    return {c, elfPath, cc, work};
}

async function buildFromSource (input, output) {
    let projectFiles;
    let filename = input;
    if (basename(input) === 'pxt.json') {
        projectFiles = await readArcadeProbeProject(input);
        filename = join(dirname(input), 'main.ts');
    } else if (extname(input) === '.py') {
        const manifestPath = join(dirname(input), 'pxt.json');
        const manifest = JSON.stringify({name: 'arcade-python', dependencies: {device: '*'},
            files: ['main.py'], preferredEditor: 'pyprj'});
        projectFiles = await readArcadeProbeProject(manifestPath, path => path === manifestPath ? manifest : readFile(input, 'utf8'));
    }
    const source = projectFiles ? projectFiles['main.ts'] : await readFile(input, 'utf8');
    return buildArcadeProbe(source, output, filename, projectFiles);
}

/** Translate the program pinned PXT compiles for a project or a single source file. */
async function buildFromCompiled (input, output) {
    const {buildCompiledProgram, compileCompiledRuntime, translateArcadeProject} = await import('./compiled/build.mjs');
    let files;
    if (basename(input) === 'pxt.json') {
        files = await readAuthoredProject(input);
    } else {
        const python = extname(input) === '.py';
        const main = python ? 'main.py' : 'main.ts';
        files = {[main]: await readFile(input, 'utf8'), 'pxt.json': JSON.stringify({name: 'arcade-program',
            dependencies: {device: '*'}, files: [main], ...(python && {preferredEditor: 'pyprj'})})};
    }
    const c = await translateArcadeProject(files);
    const objects = await mkdtemp(join(tmpdir(), 'bw-arcade-runtime-'));
    try {
        return await buildCompiledProgram(c, output, compileCompiledRuntime(objects));
    } finally {
        await rm(objects, {recursive: true, force: true});
    }
}

/** Build with the named backend. Without a name, a project PXT cannot compile goes to the source lowerer. */
async function buildInput (input, output, backend) {
    if (backend === 'compiled') return buildFromCompiled(input, output);
    if (backend === 'source' || basename(input) !== 'pxt.json') return buildFromSource(input, output);
    try {
        return await buildFromCompiled(input, output);
    } catch (error) {
        // A build that got as far as its output directory was not refused.
        if (existsSync(output)) throw error;
        console.error(`${error.message}\nUsing the source lowerer instead.`);
        return buildFromSource(input, output);
    }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const [input, output, option, ...rest] = process.argv.slice(2);
    const backend = /^--backend=(compiled|source)$/.exec(option)?.[1];
    if (!input || !output || option !== undefined && !backend || rest.length) {
        console.error('Usage: node build.mjs <input.ts|input.py|pxt.json> output-directory [--backend=compiled|source]');
        process.exitCode = 2;
    } else {
        try {
            console.log((await buildInput(input, output, backend)).elfPath);
        } catch (error) {
            console.error(error.message);
            process.exitCode = 1;
        }
    }
}
