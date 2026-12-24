// SPDX-License-Identifier: BSD-3-Clause
// Builds a Linux executable from the program pinned PXT compiles for its simulator.
import {execFile, execFileSync} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {compile} from '../../../lib/pxt-node.mjs';
import {compilerConfig} from '../build.mjs';
import {lockedExtensionOptions} from '../extensions.mjs';
import {translateCompiledProgram} from './translate.mjs';

const directory = fileURLToPath(new URL('.', import.meta.url));
const run = promisify(execFile);

/** Compile the runtime once; every program links the same objects. */
export function compileCompiledRuntime (outputDirectory) {
    const config = compilerConfig();
    const flags = [...config.flags, '-I' + directory];
    const objects = ['core', 'host', 'images', 'media'].map(name => {
        const object = join(outputDirectory, `compiled-${name}.o`);
        execFileSync(config.cc, [...flags, '-c', join(directory, name + '.c'), '-o', object]);
        return object;
    });
    return {...config, flags, objects};
}

/** The C program for a project's own files, compiled by pinned PXT with its locked extensions. */
export async function translateArcadeProject (files) {
    const result = await compile('arcade', files, lockedExtensionOptions);
    if (!result.success) {
        const [first] = result.diagnostics || [];
        throw new Error(`Pinned PXT rejects this project${first ? `: ${first.fileName || first.file}:${first.line + 1}: ${
            typeof first.messageText === 'string' ? first.messageText : first.message || first.messageText?.messageText}` : ''}`);
    }
    return translateCompiledProgram(result.outfiles['binary.js']);
}

/** Write, compile and link one translated program. The output directory must not exist. */
export async function buildCompiledProgram (c, outputDirectory, runtime) {
    const work = resolve(outputDirectory);
    await mkdir(work);
    const cPath = join(work, 'game.c');
    const elfPath = join(work, 'arcade-probe');
    await writeFile(cPath, c);
    // The generated file holds the whole SDK. -O2 takes half as long again and gains little.
    await run(runtime.cc, [...runtime.flags, process.env.BW_ARCADE_COMPILED_OPT || '-O1', cPath, ...runtime.objects,
        ...runtime.libraries, '-lm', '-o', elfPath], {maxBuffer: 1 << 26});
    return {c, elfPath, cc: runtime.cc, work};
}
