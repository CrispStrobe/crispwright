// SPDX-License-Identifier: BSD-3-Clause
import {execFileSync} from 'node:child_process';
import {lstat, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename, extname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {resolveToolCommand} from '../../../packages/crisp-basic/src/toolchain-command.mjs';
import {directory, runtimeUnits, singleSourceProject} from '../arcade-linux-aot/compiled/build.mjs';
import {translateForPackage} from '../arcade-linux-aot/compiled/package.mjs';
import {sha256} from '../arcade-linux-aot/package-support.mjs';
import {readAuthoredProject} from '../arcade-linux-aot/project.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const basic = join(here, '../../../packages/crisp-basic');
const read = path => readFile(join(here, path), 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export async function buildWeb (input, output) {
    if (extname(output) !== '.html') throw new Error('Choose a new .html file.');
    const existing = await lstat(output).catch(error => {
        if (error.code !== 'ENOENT') throw error;
    });
    if (existing) throw new Error('Output already exists. Choose a new .html file.');
    const ext = extname(input);
    if (!['.ts', '.py'].includes(ext) && basename(input) !== 'pxt.json') {
        throw new Error('Expected an Arcade .ts file, .py file or pxt.json.');
    }
    const files = ext === '.json' ? await readAuthoredProject(input) :
        singleSourceProject('main' + ext, await readFile(input, 'utf8'));
    const {emscripten} = JSON.parse(await readFile(join(basic, 'wasm/toolchain.lock.json'), 'utf8'));
    const command = resolveToolCommand(process.env.EMCC || 'emcc');
    const compile = args => execFileSync(command.executable, [...command.args, ...args], {encoding: 'utf8'});
    const version = compile(['--version']).split('\n')[0];
    if (!version.includes(' ' + emscripten.version + ' ') && !version.includes(' ' + emscripten.version + '-git (' + emscripten.commit + ')')) {
        throw new Error(`Expected Emscripten ${emscripten.version}, found ${version}`);
    }
    const notices = [await read('../../../LICENSE')];
    for (const {path, sha256: expected} of emscripten.notices) {
        const bytes = await readFile(join(basic, path));
        if (sha256(bytes) !== expected) throw new Error('Toolchain notice mismatch ' + path);
        notices.push(path + '\n' + bytes.toString());
    }
    const {c, licences, sdk, program} = await translateForPackage(files);
    notices.push(licences.replace('generated/game.c and arcade-probe contain', 'This application contains'));
    const work = await mkdtemp(join(tmpdir(), 'arcade-web-'));
    try {
        // Only generated code needs C++ dynamic initialization for function values
        // widened to 64 bits on wasm32. Keep the existing runtime units in C11.
        const unit = join(work, 'game.cpp');
        await writeFile(unit, 'extern "C" {\n' + c + '\n}\n');
        const sources = [unit, join(here, 'host.c'),
            ...runtimeUnits.filter(name => name !== 'host').map(name => join(directory, name + '.c'))];
        const objects = sources.map((source, i) => {
            const object = join(work, i + '.o');
            compile(['-O1', i ? '-std=c11' : '-std=c++17', '-I', directory, '-c', source, '-o', object]);
            return object;
        });
        compile([...objects, '-O1', '--no-entry', '-sALLOW_MEMORY_GROWTH=1', '-sENVIRONMENT=worker',
            '-sMODULARIZE=1', '-sEXPORT_NAME=createGame', '-sEXPORTED_RUNTIME_METHODS=FS,UTF8ToString',
            '-o', join(work, 'game.js')]);
        const wasm = await readFile(join(work, 'game.wasm'));
        const worker = await readFile(join(work, 'game.js'), 'utf8') + '\n' + await read('worker.js');
        const bundle = Buffer.from(worker).toString('base64');
        const title = ext === '.json' ? JSON.parse(files['pxt.json']).name : basename(input, ext);
        const replacements = {
            title: escape(String(title || 'Arcade')), notices: escape(notices.join('\n\n')),
            worker: bundle, wasm: wasm.toString('base64'), player: await read('player.js')
        };
        // One substitution pass. Project names and notices never enter script context.
        const html = (await read('player.html')).replace(/\{\{(\w+)\}\}/g, (_, key) => replacements[key]);
        await writeFile(output, html, {flag: 'wx'});
        return {sdk, program, compiler: version, wasm: sha256(wasm), html: sha256(html), bytes: Buffer.byteLength(html)};
    } finally {
        await rm(work, {force: true, recursive: true});
    }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    if (process.argv.length !== 4) throw new Error('Usage: node build.mjs <game.ts|game.py|pxt.json> output.html');
    console.log(JSON.stringify(await buildWeb(...process.argv.slice(2))));
}
