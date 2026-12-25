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

/** Translate the program pinned PXT compiles for a project. */
async function buildFromCompiled (input, output) {
    const {buildCompiledProgram, compileCompiledRuntime, translateArcadeProject} = await import('./compiled/build.mjs');
    const c = await translateArcadeProject(await readAuthoredProject(input));
    const objects = await mkdtemp(join(tmpdir(), 'bw-arcade-runtime-'));
    try {
        return await buildCompiledProgram(c, output, compileCompiledRuntime(objects));
    } finally {
        await rm(objects, {recursive: true, force: true});
    }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const [input, output] = process.argv.slice(2);
    if (!input || !output || process.argv.length !== 4) {
        console.error('Usage: node build.mjs <input.ts|input.py|pxt.json> output-directory');
        process.exitCode = 2;
    } else {
        try {
            let result;
            try {
                result = await (basename(input) === 'pxt.json' ? buildFromCompiled : buildFromSource)(input, output);
            } catch (error) {
                // A build that got as far as its output directory was not refused.
                if (basename(input) !== 'pxt.json' || existsSync(output)) throw error;
                console.error(`${error.message}\nUsing the source lowerer instead.`);
                result = await buildFromSource(input, output);
            }
            console.log(result.elfPath);
        } catch (error) {
            console.error(error.message);
            process.exitCode = 1;
        }
    }
}
