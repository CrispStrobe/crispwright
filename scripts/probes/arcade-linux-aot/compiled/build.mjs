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

export const directory = fileURLToPath(new URL('.', import.meta.url));
const run = promisify(execFile);
const ts = createRequire(new URL('../../../../packages/scratch-gui/package.json', import.meta.url))('typescript');
const K = ts.SyntaxKind;
export const runtimeUnits = Object.freeze(['core', 'host', 'images', 'input', 'media']);
// The generated file holds the whole SDK. -O2 takes half as long again and gains little.
export const programOptimization = () => process.env.BW_ARCADE_COMPILED_OPT || '-O1';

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
    const config = compilerConfig(directory);
    const {flags} = config;
    const objects = runtimeUnits.map(name => {
        const object = join(outputDirectory, `compiled-${name}.o`);
        execFileSync(config.cc, [...flags, '-c', join(directory, name + '.c'), '-o', object]);
        return object;
    });
    return {...config, objects};
}

/** Finds the line an author wrote for a function PXT describes, or nothing when no project file has one. */
function authoredLocation (files, result) {
    const lineAt = (text, offset) => text.slice(0, offset).split('\n').length;
    if (JSON.parse(files['pxt.json']).preferredEditor !== 'pyprj') {
        return ({fileName, line, length}) => length && typeof files[fileName] === 'string' ? {file: fileName, line: line + 1} : null;
    }
    // PXT describes the TypeScript it made from main.py. The smallest range around the function leads back.
    const size = ({startPos, endPos}) => endPos - startPos;
    const ranges = (result.sourceMap || []).filter(({py, ts: range}) => py && range).sort((a, b) => size(a.ts) - size(b.ts));
    return ({fileName, start, length}) => {
        if (!length || fileName !== 'main.ts') return null;
        const found = ranges.find(({ts: range}) => range.startPos <= start && start < range.endPos);
        return found ? {file: 'main.py', line: lineAt(files['main.py'], found.py.startPos)} : null;
    };
}

/** One source file as the project MakeCode would make of it. */
export const singleSourceProject = (main, source) => ({[main]: source, 'pxt.json': JSON.stringify({name: 'arcade-program',
    dependencies: {device: '*'}, files: [main], ...(main === 'main.py' && {preferredEditor: 'pyprj'})})});

/** The program pinned PXT makes of a project's own files and its locked extensions. */
export async function compileArcadeProject (files) {
    const result = await compile('arcade', files, lockedExtensionOptions);
    if (!result.success) {
        const [first] = result.diagnostics || [];
        throw new Error(`Pinned PXT rejects this project${first ? `:\n${first.fileName || first.file}:${first.line + 1}:${(first.column ?? 0) + 1}: ${
            typeof first.messageText === 'string' ? first.messageText : first.message || first.messageText?.messageText}` : ''}`);
    }
    return {program: result.outfiles['binary.js'], locate: authoredLocation(files, result)};
}

/** The C program for a project's own files, compiled by pinned PXT with its locked extensions. */
export async function translateArcadeProject (files, compiled) {
    const {program, locate} = compiled || await compileArcadeProject(files);
    // The project itself names its saved settings, whatever compiled it and wherever the binary lies.
    const id = createHash('sha256').update(JSON.stringify(Object.entries(files).sort(([a], [b]) => a < b ? -1 : 1))).digest('hex');
    return translateCompiledProgram(program, id, locate);
}

/** Write, compile and link one translated program. The output directory must not exist. */
export async function buildCompiledProgram (c, outputDirectory, runtime) {
    const work = resolve(outputDirectory);
    await mkdir(work);
    const cPath = join(work, 'game.c');
    const elfPath = join(work, 'arcade-probe');
    await writeFile(cPath, c);
    await run(runtime.cc, [...runtime.flags, programOptimization(), cPath, ...runtime.objects,
        ...runtime.libraries, '-lm', '-o', elfPath], {maxBuffer: 1 << 26});
    return {c, elfPath, cc: runtime.cc, work};
}
