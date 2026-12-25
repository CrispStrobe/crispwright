// SPDX-License-Identifier: BSD-3-Clause
// Builds a Linux executable from the program pinned PXT compiles for its simulator.
import {execFile, execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {compile} from '../../../lib/pxt-node.mjs';
import {compilerConfig} from '../compiler.mjs';
import {lockedExtensionOptions} from '../extensions.mjs';
import {translateCompiledProgram} from './translate.mjs';

const directory = fileURLToPath(new URL('.', import.meta.url));
const run = promisify(execFile);
const ts = createRequire(new URL('../../../../packages/scratch-gui/package.json', import.meta.url))('typescript');
const K = ts.SyntaxKind;

/** Whether loading a source file does something, beyond declaring names and constants. */
function runsCode (statements) {
    const acts = node => ts.isCallExpression(node) || ts.isNewExpression(node) || ts.isTaggedTemplateExpression(node) ||
        !ts.isFunctionLike(node) && Boolean(ts.forEachChild(node, acts));
    return statements.some(node => {
        if (node.modifiers?.some(({kind}) => kind === K.DeclareKeyword)) return false;
        switch (node.kind) {
        case K.EmptyStatement: case K.FunctionDeclaration: case K.ClassDeclaration: case K.InterfaceDeclaration:
        case K.TypeAliasDeclaration: case K.EnumDeclaration: case K.ImportEqualsDeclaration: return false;
        case K.ModuleDeclaration: {
            let {body} = node;
            while (body && ts.isModuleDeclaration(body)) ({body} = body);
            return Boolean(body) && runsCode(body.statements);
        }
        case K.VariableStatement: return acts(node);
        default: return true;
        }
    });
}

/** Whether a project's own sources start anything. A library alone is not a program. */
export function hasEntryPoint (files) {
    const {files: names = [], preferredEditor} = JSON.parse(files['pxt.json']);
    if (preferredEditor === 'pyprj') return /^\s*[^\s#]/m.test(files['main.py'] || '');
    return names.some(name => name.endsWith('.ts') && !/\.[dg]\.ts$/.test(name) && typeof files[name] === 'string' &&
        runsCode(ts.createSourceFile(name, files[name], ts.ScriptTarget.ES5, true).statements));
}

/** Compile the runtime once; every program links the same objects. */
export function compileCompiledRuntime (outputDirectory) {
    const config = compilerConfig();
    const flags = [...config.flags, '-I' + directory];
    const objects = ['core', 'host', 'images', 'input', 'media'].map(name => {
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
    // The project itself names its saved settings, whatever compiled it and wherever the binary lies.
    const id = createHash('sha256').update(JSON.stringify(Object.entries(files).sort(([a], [b]) => a < b ? -1 : 1))).digest('hex');
    return translateCompiledProgram(result.outfiles['binary.js'], id);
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
