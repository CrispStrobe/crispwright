// SPDX-License-Identifier: BSD-3-Clause
import {execFile} from 'node:child_process';
import {createRequire} from 'node:module';
import {promisify} from 'node:util';
import {chmod, copyFile, link, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile} from 'node:fs/promises';
import {basename, dirname, isAbsolute, join, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {captureBuildInputs, compilerIdentity, elfMetadata, fileIdentity, glibcRequirement, inspectLinuxDependencies,
    run, sha256, sorted} from './package-support.mjs';

import {endingRuntimeFiles, legacyRuntimeFiles, packagePaths, previousRuntimeFiles, runtimeFiles, scoreRuntimeFiles} from './package-layout.mjs';

export {inspectLinuxDependencies};
const here = dirname(fileURLToPath(import.meta.url));
const executeFile = promisify(execFile);
const workerArgument = '--internal-package-worker';
const schema = 'brickwright-arcade-linux-package/1';
const profile = 'arcade-typescript-probe';
const scriptSourcePath = 'source/game.ts';
const projectSourcePath = 'source/project.json';
const pythonTranslationPath = 'generated/main.ts';
const companionOutputPath = 'generated/resource-companions.json';
const legacyOutputPath = 'generated/legacy-gallery-sources.json';
const pxtInputPaths = [
    'packages/scratch-gui/package.json',
    'packages/scratch-gui/static/makecode/arcade/pxtworker.js',
    'packages/scratch-gui/static/makecode/arcade/target.json',
    'scripts/lib/integrated-gui-library.mjs',
    'scripts/lib/pxt-node.mjs'
];
const maxProjectBytes = 8 * 1024 * 1024;
const legacyCompilerPaths = ['build.mjs', 'host.c', 'host.h', 'lower.mjs', 'lower-tilemap.mjs', 'lower-values.mjs',
    'package.mjs', 'package-support.mjs', 'values.h'].sort();
const previousCompilerPaths = [...new Set([...legacyCompilerPaths, ...previousRuntimeFiles,
    'lower-music.mjs', 'package-layout.mjs', 'project.mjs'])].sort();
const endingCompilerPaths = [...new Set([...previousCompilerPaths, ...endingRuntimeFiles, 'lower-movement.mjs'])].sort();
const scoreCompilerPaths = [...new Set([...endingCompilerPaths, ...scoreRuntimeFiles])].sort();
const scalarClassPredecessorPaths = [...new Set([...scoreCompilerPaths, ...runtimeFiles, 'lower-motion-values.mjs'])].sort();
const inferredTypePredecessorPaths = [...scalarClassPredecessorPaths, 'lower-scalar-classes.mjs'].sort();
const recordPredecessorPaths = [...inferredTypePredecessorPaths, 'lower-types.mjs'].sort();
const inventoryPredecessorPaths = [...recordPredecessorPaths, 'lower-records.mjs'].sort();
// Shared modules lie outside this directory. A test compares this list with the imports.
export const compilerPaths = [...inventoryPredecessorPaths, 'compiler.mjs', 'extension-lock.json', 'extensions.mjs',
    'lower-captures.mjs', 'lower-namespaces.mjs', 'lower-playables.mjs', 'lower-references.mjs', 'sdk-names.json',
    ...['animation-jres', 'arcade-animation-assets', 'arcade-assets', 'arcade-builtin-images', 'arcade-namespace-members',
        'asset-kind-lookup', 'extension-fetch', 'extension-licence', 'extensions-vendored', 'fixed-jres-images', 'pixel-image',
        'static-sdk-namespaces', 'tile-assets', 'ts-import'
    ].map(name => `../../../overlay/scratch-gui/src/lib/bw-makecode/${name}.js`)].sort();
const isModule = path => /\.m?js$/.test(path);
// These layouts can carry the authored project beside the merged script.
const projectCompilerPaths = [compilerPaths, inventoryPredecessorPaths, recordPredecessorPaths, inferredTypePredecessorPaths];
const packageLayouts = [
    {runtime: runtimeFiles, compiler: compilerPaths},
    {runtime: runtimeFiles, compiler: inventoryPredecessorPaths},
    {runtime: runtimeFiles, compiler: recordPredecessorPaths},
    {runtime: runtimeFiles, compiler: inferredTypePredecessorPaths},
    {runtime: runtimeFiles, compiler: scalarClassPredecessorPaths},
    {runtime: scoreRuntimeFiles, compiler: scoreCompilerPaths},
    {runtime: endingRuntimeFiles, compiler: endingCompilerPaths},
    {runtime: previousRuntimeFiles, compiler: previousCompilerPaths},
    {runtime: legacyRuntimeFiles, compiler: legacyCompilerPaths}
].flatMap(layout => {
    const sourcePaths = projectCompilerPaths.includes(layout.compiler) ? [scriptSourcePath, projectSourcePath] : [scriptSourcePath];
    return sourcePaths.flatMap(sourcePath => {
        const paths = packagePaths(layout.runtime, sourcePath);
        if (sourcePath !== projectSourcePath) return [{...layout, sourcePath, paths}];
        return [false, true].flatMap(python => [false, true].flatMap(companions =>
            [false, true].map(legacy => ({
                ...layout, sourcePath, python, companions, legacy,
                paths: withGeneratedPaths(paths, {python, companions, legacy})
            }))));
    });
});
const archiveInventory = paths => ['arcade-app/', 'arcade-app/generated/', 'arcade-app/runtime/', 'arcade-app/source/',
    ...[...paths, 'manifest.json'].map(path => 'arcade-app/' + path)].sort();

export function acceptsArcadeArchiveInventory (entries, sourcePath) {
    return packageLayouts.some(candidate => projectCompilerPaths.includes(candidate.compiler) && candidate.sourcePath === sourcePath &&
        same(entries, archiveInventory(candidate.paths)));
}

// Node caches imported compiler modules. Bind their identities when this entry
// module loads so a later build cannot attest new file bytes while executing
// an earlier cached implementation. Verifier-only use needs no TypeScript.
const loadedModules = Promise.all(compilerPaths.filter(isModule)
    .map(async path => ({path, ...await fileIdentity(join(here, path))})))
    .catch(error => ({error}));
let loadedTypescript;
const qualification = {build: 'passed', link: 'passed', execution: 'not-run', package: 'passed'};
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const identity = item => item && digest(item.sha256) && Number.isSafeInteger(item.bytes) && item.bytes > 0;
const libraryName = name => typeof name === 'string' && /^[A-Za-z0-9_.+-]+$/.test(name);
const versionList = list => Array.isArray(list) && list.every(item => item && libraryName(item.library) &&
    Array.isArray(item.versions) && item.versions.every(libraryName) && same(item.versions, sorted(item.versions))) &&
    same(list.map(item => item.library), sorted(list.map(item => item.library)));

function decodeSource (bytes) {
    return new TextDecoder('utf-8', {fatal: true, ignoreBOM: true}).decode(bytes);
}

function withGeneratedPaths (paths, {python, companions, legacy}) {
    return [...paths, ...(python ? [pythonTranslationPath] : []),
        ...(companions ? [companionOutputPath] : []), ...(legacy ? [legacyOutputPath] : [])].sort();
}

function companionNames (names) {
    return names.filter(name => name.endsWith('.g.ts')).sort();
}

function companionSnapshot (files, names) {
    if (!same(Object.keys(files).sort(), names) || names.some(name =>
        typeof files[name] !== 'string' || Buffer.from(files[name]).toString() !== files[name])) {
        throw new Error('Arcade companion output must contain exactly the regenerated UTF-8 companion files.');
    }
    return Buffer.from(JSON.stringify(Object.fromEntries(names.map(name => [name, files[name]])), null, 2) + '\n');
}

function legacyGalleryNames (names) {
    return names.filter(name => name.endsWith('.jres') && !name.endsWith('.g.jres')).sort();
}

function legacySnapshot (sources, names) {
    const keys = Object.keys(sources).sort();
    if (keys.some(name => !names.includes(name) || !name.endsWith('.ts') || name.endsWith('.g.ts') ||
        typeof sources[name] !== 'string' || Buffer.from(sources[name]).toString() !== sources[name])) {
        throw new Error('Arcade legacy gallery output must contain only rewritten production TypeScript.');
    }
    return Buffer.from(JSON.stringify(Object.fromEntries(keys.map(name => [name, sources[name]])), null, 2) + '\n');
}

export function declaredProjectFiles (manifest) {
    const {files, preferredEditor} = JSON.parse(manifest);
    const entry = preferredEditor === 'pyprj' ? 'main.py' : 'main.ts';
    if (!Array.isArray(files) || !files.includes(entry) || new Set(files).size !== files.length ||
        files.some(name => typeof name !== 'string' ||
            !/^(?:[A-Za-z0-9_][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_][A-Za-z0-9_.-]*$/.test(name))) {
        throw new Error('Declare the active Arcade entry and unique, relative project file names.');
    }
    return [...new Set([...files, 'pxt.json'])].sort();
}

function projectSnapshot (files) {
    const names = declaredProjectFiles(files['pxt.json']);
    if (!same(Object.keys(files).sort(), names) || names.some(name =>
        typeof files[name] !== 'string' || Buffer.from(files[name]).toString() !== files[name])) {
        throw new Error('Arcade project snapshot must contain exactly the declared UTF-8 production files and pxt.json.');
    }
    return Buffer.from(JSON.stringify(Object.fromEntries(names.map(name => [name, files[name]])), null, 2) + '\n');
}

async function pxtInputs () {
    const root = resolve(here, '../../..');
    const {integratedGuiLibrary} = await import('../../lib/integrated-gui-library.mjs');
    const {libraryHashes, modelSHA256} = integratedGuiLibrary(root).inspect();
    const files = await Promise.all(pxtInputPaths.map(async path => ({path, ...await fileIdentity(join(root, path))})));
    return {
        target: 'arcade', execution: 'offline', node: process.versions.node, files,
        guiLibraryInventorySha256: sha256(JSON.stringify(libraryHashes)), vmModelSha256: modelSHA256
    };
}

async function readPackageSource (input) {
    const authored = await readFile(input);
    const source = decodeSource(authored);
    if (basename(input) !== 'pxt.json') {
        return {authored, source, sourcePath: scriptSourcePath, filename: scriptSourcePath, language: 'arcade-typescript'};
    }
    const root = await realpath(dirname(input));
    const files = Object.create(null);
    const names = declaredProjectFiles(source);
    let bytes = 0;
    for (const name of names) {
        const path = await realpath(join(root, name));
        const local = relative(root, path);
        if (isAbsolute(local) || local === '..' || local.startsWith('..' + sep)) {
            throw new Error(name + ' must stay under the project directory.');
        }
        const data = name === 'pxt.json' ? authored : await readFile(path);
        bytes += data.length;
        if (bytes > maxProjectBytes) throw new Error('Arcade project source exceeds 8 MiB.');
        files[name] = decodeSource(data);
    }
    const snapshot = projectSnapshot(files);
    if (snapshot.length > maxProjectBytes) throw new Error('Arcade project snapshot exceeds 8 MiB.');
    const {preparedArcadeLegacySources, readArcadeProbeInput, verifyArcadeProbeCompanions} = await import('./project.mjs');
    const python = JSON.parse(source).preferredEditor === 'pyprj';
    const companions = companionNames(names);
    const galleries = legacyGalleryNames(names);
    const pxt = python || companions.length || galleries.length ? await pxtInputs() : undefined;
    const projectFiles = await readArcadeProbeInput('pxt.json', name => files[name]);
    const regenerated = await verifyArcadeProbeCompanions('pxt.json', projectFiles);
    if (pxt && !same(pxt, await pxtInputs())) {
        throw new Error('Pinned PXT inputs changed during project generation.');
    }
    const translated = python ? Buffer.from(projectFiles['main.ts']) : undefined;
    const generatedCompanions = companions.length ? companionSnapshot(regenerated, companions) : undefined;
    const preparedLegacy = galleries.length ? legacySnapshot(preparedArcadeLegacySources(projectFiles),
        [...names, ...(python ? ['main.ts'] : [])]) : undefined;
    if ([translated, generatedCompanions, preparedLegacy].some(output => output?.length > maxProjectBytes)) {
        throw new Error('Arcade generated source exceeds 8 MiB.');
    }
    return {authored: snapshot, source: projectFiles['main.ts'], projectFiles, translated, generatedCompanions, preparedLegacy, pxt,
        sourcePath: projectSourcePath, filename: 'main.ts', language: python ? 'arcade-python-project' : 'arcade-typescript-project'};
}

async function compilerInputs () {
    const files = [];
    for (const path of compilerPaths) files.push({path, ...await fileIdentity(join(here, path))});
    const requireGui = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url));
    const compiler = requireGui.resolve('typescript');
    const metadata = JSON.parse(await readFile(join(dirname(compiler), '..', 'package.json'), 'utf8'));
    return {files, typescript: {name: 'typescript', version: metadata.version,
        file: 'lib/typescript.js', ...await fileIdentity(compiler)}};
}

const guide = `# Experimental Linux Arcade application

Extract this archive, then open a terminal in arcade-app and run:

    ./arcade-probe

Arrow keys, Space and X control Player 1. The Linux runner assigns up to
four SDL-mapped gamepads to the first free player slots. Use the D-pad or
left stick and the A and B face buttons. Escape closes the window.
When the restart prompt appears, press a controller button to start again.
The executable runs directly with the system libraries listed below.
If the program uses extra MakeCode dialog glyphs, generated/game.c includes
their font notices and records the source digest.

This package targets Linux x86-64 and uses system-provided SDL2, glibc and their
libraries. It does not bundle them. Install the SDL2 runtime supplied by your
Linux distribution (for example its libsdl2-2.0-0 package). manifest.json lists
the ELF interpreter, required libraries/symbol versions and the exact libraries
resolved on the build host. That observed closure excludes optional SDL audio,
graphics and device plugins loaded later. Build-host hashes document provenance;
compatible system libraries on another machine need not have identical hashes.

Compilation and packaging are verified. No execution, X11/Wayland, physical
audio, clean-machine or distribution-wide compatibility is claimed by this
build receipt. There is no qualified distribution/OS floor yet. The required
GLIBC symbol versions are recorded separately from platform qualification.

This experimental compiler accepts a documented bounded Arcade TypeScript
subset. It is not a general Scratch, TypeScript or Arcade SDK implementation.
See https://github.com/CrispStrobe/crispwright/blob/main/docs/ARCADE-LINUX-AOT-PROBE.md
for the current admitted operations. The package builder accepts raw TypeScript
and Arcade projects authored in TypeScript or Python.

SOURCE_NOTICE
Runtime source is under runtime/. The MIT notice for the Arcade Text port is in
runtime/host.c.
The MakeCode particle and status bar ports have their own notice files.
LICENSE covers Brickwright's runtime; it does not relicense your
authored game. System libraries retain their own licenses and distribution
notices; none of those library files is redistributed in this archive.

To rebuild from this extracted directory with a C compiler and SDL2 headers:

    cc -std=c11 -O2 -Iruntime $(pkg-config --cflags sdl2) generated/game.c runtime/host.c $(pkg-config --libs sdl2) -lm -o rebuilt-arcade-probe

To reproduce a deterministic rendering/input/audio-queue check without a
display, create a separate frames directory and run:

    SDL_VIDEODRIVER=dummy SDL_AUDIODRIVER=dummy ./arcade-probe --probe frames right a left

The probe writes raw 160 by 120 RGB frames and JSON observations. It does not
prove physical audio playback.

Ranked wins keep the best score for this source in the player's SDL preferences
directory under Brickwright/Arcade. Moving or rebuilding the same source
preserves the record. The deterministic probe uses session scores by default.
Set BW_ARCADE_PROBE_PERSIST_SCORES=1 and an isolated XDG_DATA_HOME to test
persistence headlessly.
`;

// Hash verification is integrity checking, not an authenticity signature or a
// behavioral certification. Never run the package's loader or executable here.
export async function verifyArcadePackageDirectory (directory) {
    const root = resolve(directory);
    const rootStat = await lstat(root);
    if (!rootStat.isDirectory() || (rootStat.mode & 0o7777) !== 0o755) {
        throw new Error('Package root must be a real directory with mode 0755.');
    }
    const found = [];
    async function walk (relative = '') {
        for (const entry of await readdir(join(root, relative), {withFileTypes: true})) {
            const path = relative ? `${relative}/${entry.name}` : entry.name;
            const stat = await lstat(join(root, path));
            if (stat.isSymbolicLink() || !(stat.isFile() || stat.isDirectory())) {
                throw new Error(`Package must contain only regular files and directories: ${path}`);
            }
            if (stat.isDirectory()) {
                if (!['generated', 'runtime', 'source'].includes(path) || (stat.mode & 0o7777) !== 0o755) {
                    throw new Error(`Unexpected package directory or mode: ${path}`);
                }
                await walk(path);
            } else found.push(path);
        }
    }
    await walk();
    const inventory = found.sort();
    const candidates = packageLayouts.filter(candidate => same(inventory, [...candidate.paths, 'manifest.json'].sort()));
    if (!candidates.length) throw new Error('Package files do not match the fixed payload.');
    const manifestStat = await lstat(join(root, 'manifest.json'));
    if ((manifestStat.mode & 0o7777) !== 0o644 || manifestStat.size > 1024 * 1024) throw new Error('Invalid manifest size or mode.');
    const manifest = JSON.parse(await readFile(join(root, 'manifest.json'), 'utf8'));
    const recordedPaths = Array.isArray(manifest.compilerInputs?.files) ?
        manifest.compilerInputs.files.map(item => item?.path) : null;
    const layout = candidates.find(candidate => same(recordedPaths, candidate.compiler)) ?? candidates[0];
    const {paths, sourcePath, python = false, companions = false, legacy = false} = layout;
    const project = sourcePath === projectSourcePath;
    if (manifest.schema !== schema || manifest.profile !== profile || manifest.execution !== 'native-aot' ||
        !same(manifest.target, {os: 'linux', architecture: 'x86_64'}) || !same(manifest.qualification, qualification) ||
        !Array.isArray(manifest.files) || !same(manifest.files.map(item => item.path), paths)) {
        throw new Error('Invalid experimental Linux package manifest.');
    }
    for (const item of manifest.files) {
        const path = join(root, item.path), stat = await lstat(path);
        const mode = item.path === 'arcade-probe' ? '0755' : '0644';
        const emptyTranslation = python && item.path === pythonTranslationPath && item.bytes === 0;
        if ((!emptyTranslation && !identity(item)) || item.mode !== mode || stat.size !== item.bytes ||
            (stat.mode & 0o7777) !== parseInt(mode, 8) || (await fileIdentity(path)).sha256 !== item.sha256) {
            throw new Error(`Package hash, size or mode mismatch: ${item.path}`);
        }
    }
    const files = new Map(manifest.files.map(item => [item.path, item]));
    if (manifest.source?.path !== sourcePath || manifest.source.language !==
        (python ? 'arcade-python-project' : project ? 'arcade-typescript-project' : 'arcade-typescript') || manifest.source.sha256 !== files.get(sourcePath).sha256 ||
        manifest.generated?.path !== 'generated/game.c' || manifest.generated.source !== manifest.source.path ||
        manifest.generated.sha256 !== files.get('generated/game.c').sha256 ||
        !Array.isArray(manifest.compilerInputs?.files) ||
        !same(manifest.compilerInputs.files.map(item => item.path), layout.compiler) ||
        !manifest.compilerInputs.files.every(identity) || !identity(manifest.compilerInputs.typescript) ||
        manifest.compilerInputs.typescript.name !== 'typescript' ||
        manifest.compilerInputs.typescript.file !== 'lib/typescript.js' ||
        !/^\d+\.\d+\.\d+(?:[.-][\w.-]+)?$/.test(manifest.compilerInputs.typescript.version || '') ||
        !identity(manifest.compiler) || !manifest.compiler.version || !manifest.compiler.target) {
        throw new Error('Package source or compiler input binding is invalid.');
    }
    if (project) {
        if (files.get(sourcePath).bytes > maxProjectBytes) throw new Error('Arcade project snapshot exceeds 8 MiB.');
        const bytes = await readFile(join(root, sourcePath));
        const authored = JSON.parse(decodeSource(bytes));
        if (!bytes.equals(projectSnapshot(authored))) {
            throw new Error('Arcade project snapshot is not in canonical form.');
        }
        const config = JSON.parse(authored['pxt.json']);
        const names = companionNames(config.files);
        if ((config.preferredEditor === 'pyprj') !== python || Boolean(names.length) !== companions ||
            Boolean(legacyGalleryNames(config.files).length) !== legacy) {
            throw new Error('Arcade package layout differs from the declared project inputs.');
        }
        if (companions) {
            const entry = files.get(companionOutputPath);
            if (entry.bytes > maxProjectBytes || !same(manifest.generated.companions, {
                path: companionOutputPath, sha256: entry.sha256, source: sourcePath
            })) throw new Error('Arcade resource companion binding is invalid.');
            const output = await readFile(join(root, companionOutputPath));
            if (!output.equals(companionSnapshot(JSON.parse(decodeSource(output)), names))) {
                throw new Error('Arcade regenerated companions are not in canonical form.');
            }
        }
        if (legacy) {
            const entry = files.get(legacyOutputPath);
            if (entry.bytes > maxProjectBytes || !same(manifest.generated.legacy, {
                path: legacyOutputPath, sha256: entry.sha256, source: sourcePath
            })) throw new Error('Arcade legacy gallery output binding is invalid.');
            const output = await readFile(join(root, legacyOutputPath));
            if (!output.equals(legacySnapshot(JSON.parse(decodeSource(output)),
                [...config.files, ...(python ? ['main.ts'] : [])]))) {
                throw new Error('Arcade legacy gallery sources are not in canonical form.');
            }
        }
    }
    if (python || companions || legacy) {
        const pxt = manifest.compilerInputs.pxt;
        if (!pxt || pxt.target !== 'arcade' || pxt.execution !== 'offline' ||
            !/^\d+\.\d+\.\d+$/.test(pxt.node ?? '') || !Array.isArray(pxt.files) ||
            !pxt.files.every(identity) || !same(pxt.files.map(file => file.path), pxtInputPaths) ||
            !digest(pxt.guiLibraryInventorySha256) || !digest(pxt.vmModelSha256)) {
            throw new Error('Arcade pinned compiler input binding is invalid.');
        }
    } else if (manifest.compilerInputs.pxt !== undefined) {
        throw new Error('Unexpected Arcade pinned compiler inputs.');
    }
    if (python) {
        const translated = files.get(pythonTranslationPath);
        if (translated.bytes > maxProjectBytes || !same(manifest.generated.translation, {
            path: pythonTranslationPath, sha256: translated.sha256, source: sourcePath
        })) throw new Error('Arcade Python translation binding is invalid.');
        decodeSource(await readFile(join(root, pythonTranslationPath)));
    } else if (manifest.generated.translation !== undefined) {
        throw new Error('Unexpected Arcade Python translation.');
    }
    if (!companions && manifest.generated.companions !== undefined) {
        throw new Error('Unexpected Arcade resource companions.');
    }
    if (!legacy && manifest.generated.legacy !== undefined) {
        throw new Error('Unexpected Arcade legacy gallery output.');
    }
    for (const name of layout.runtime) {
        const input = manifest.compilerInputs.files.find(item => item.path === name);
        if (input.sha256 !== files.get(`runtime/${name}`).sha256 || input.bytes !== files.get(`runtime/${name}`).bytes) {
            throw new Error(`Runtime input binding mismatch: ${name}`);
        }
    }
    const build = manifest.buildInputs;
    if (build?.scope !== 'source-headers-and-tool-drivers' || !Array.isArray(build.arguments) ||
        !build.arguments.length || !build.arguments.every(argument => typeof argument === 'string') ||
        !Array.isArray(build.headers) || !build.headers.every(item => identity(item) && libraryName(item.name)) ||
        !identity(build.linker) || !identity(build.assembler) || build.sdlHeaders?.name !== 'SDL2' ||
        !/^2\.\d+\.\d+$/.test(build.sdlHeaders.version || '') ||
        !build.headers.some(item => item.name === 'SDL_version.h' && item.sha256 === build.sdlHeaders.versionHeaderSha256) ||
        !same(build.notInventoried, ['compiler-internal-resources', 'linker-startup-objects-and-static-libraries'])) {
        throw new Error('Package header or build tool inventory is invalid.');
    }
    const elf = await elfMetadata(join(root, 'arcade-probe'));
    const runtime = manifest.runtime;
    if (!runtime || Object.keys(elf).some(key => !same(elf[key], runtime[key])) ||
        runtime.scope !== 'observed-dynamic-loader-closure' || runtime.optionalDynamicModules !== 'not-inventoried' ||
        runtime.distribution !== 'system-provided' || !Array.isArray(runtime.systemLibraries) ||
        !runtime.systemLibraries.every(item => identity(item) && libraryName(item.soname) &&
            Array.isArray(item.needed) && item.needed.every(libraryName) && same(item.needed, sorted(item.needed)) &&
            versionList(item.versionRequirements))) {
        throw new Error('Package ELF or system dependency inventory mismatch.');
    }
    const names = runtime.systemLibraries.map(item => item.soname);
    if (!same(names, sorted(names)) || elf.directDependencies.some(name => !names.includes(name)) ||
        // gate-shapes-allow (SEGMENT-MATCH): the full interpreter path already matches the ELF above; this inventory uses loader SONAMEs.
        !names.includes(elf.interpreter.split('/').at(-1)) || !elf.directDependencies.includes('libSDL2-2.0.so.0')) {
        throw new Error('Package system dependency inventory is incomplete.');
    }
    const libraries = new Map(runtime.systemLibraries.map(item => [item.soname, item]));
    // gate-shapes-allow (SEGMENT-MATCH): the full interpreter path is checked above; its SONAME seeds the library dependency closure.
    const reachable = new Set([elf.interpreter.split('/').at(-1), ...elf.directDependencies]);
    for (const name of reachable) {
        const library = libraries.get(name);
        if (!library) throw new Error(`Missing system runtime dependency: ${name}`);
        for (const required of library.needed) reachable.add(required);
    }
    if (reachable.size !== names.length || runtime.glibcVersionFromElf !== glibcRequirement(elf.versionRequirements) ||
        runtime.observedClosureGlibcVersion !== glibcRequirement(runtime.systemLibraries.flatMap(item => item.versionRequirements))) {
        throw new Error('Package system dependency closure or GLIBC requirements are inconsistent.');
    }
    return manifest;
}

async function stableCompilerInputs () {
    const inputs = await compilerInputs();
    const modules = await loadedModules;
    if (!Array.isArray(modules)) throw modules.error;
    if (!same(modules, inputs.files.filter(item => isModule(item.path))) ||
        loadedTypescript && !same(loadedTypescript, inputs.typescript)) {
        throw new Error('Compiler module inputs changed after loading; start a new package-builder process.');
    }
    loadedTypescript = inputs.typescript;
    return inputs;
}

function validatePackageOptions (input, output) {
    if (process.platform !== 'linux' || process.arch !== 'x64') throw new Error('This package builder requires Linux x86_64.');
    if (typeof input !== 'string' || typeof output !== 'string' || !input || !output || !output.endsWith('.tar.gz')) {
        throw new Error('Pass a TypeScript file or pxt.json and a new output .tar.gz path.');
    }
}

// A caller may have imported the lowerer or TypeScript before importing this
// module. Hashing those files here cannot identify that older cached code.
// Keep the long-lived API's change guard, then build in a fresh process with
// its own ESM and CommonJS caches and the same locked NODE_PATH resolution.
export async function packageArcadeProbe ({input, output}) {
    validatePackageOptions(input, output);
    await stableCompilerInputs();
    try {
        const {stdout} = await executeFile(process.execPath,
            [fileURLToPath(import.meta.url), workerArgument, resolve(input), resolve(output)],
            {encoding: 'utf8', maxBuffer: 8 * 1024 * 1024,
                env: {...process.env, NODE_OPTIONS: ''}});
        return JSON.parse(stdout);
    } catch (error) {
        throw new Error(error.stderr?.trim() || error.message, {cause: error});
    }
}

async function packageArcadeProbeInProcess ({input, output}) {
    validatePackageOptions(input, output);
    const archivePath = resolve(output);
    try { await lstat(archivePath); throw new Error('Output already exists; choose a new archive path.'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    const {authored, source, sourcePath, filename, projectFiles, translated, generatedCompanions, preparedLegacy, pxt, language} =
        await readPackageSource(resolve(input));
    const expectedPaths = withGeneratedPaths(packagePaths(runtimeFiles, sourcePath), {
        python: translated, companions: generatedCompanions, legacy: preparedLegacy
    });
    const inputs = await stableCompilerInputs();
    const compiler = await compilerIdentity(process.env.BW_ARCADE_PROBE_CC || 'cc');
    const stage = await mkdtemp(join(dirname(archivePath), '.arcade-package-'));
    try {
        const {buildArcadeProbe} = await import('./build.mjs');
        const {lowerArcadeProbe} = await import('./lower.mjs');
        const c = lowerArcadeProbe(source, filename, projectFiles);
        const preprocessingSource = join(stage, 'game.c');
        await writeFile(preprocessingSource, c);
        const cc = process.env.BW_ARCADE_PROBE_CC || 'cc';
        const buildInputs = await captureBuildInputs(cc, here, preprocessingSource);
        const result = await buildArcadeProbe(source, join(stage, 'build'), filename, projectFiles);
        const runtime = await inspectLinuxDependencies(result.elfPath);
        if (!runtime.directDependencies.includes('libSDL2-2.0.so.0')) throw new Error('The application must link the system SDL2 runtime.');
        if (c !== result.c || (pxt && !same(pxt, await pxtInputs())) || !same(inputs, await compilerInputs()) || !same(compiler, await compilerIdentity(result.cc)) ||
            !same(buildInputs, await captureBuildInputs(cc, here, preprocessingSource))) {
            throw new Error('Compiler inputs changed during the build; retry with stable inputs.');
        }
        const root = join(stage, 'arcade-app');
        await mkdir(root, {mode: 0o755});
        await chmod(root, 0o755);
        for (const name of ['generated', 'runtime', 'source']) {
            await mkdir(join(root, name), {mode: 0o755});
            await chmod(join(root, name), 0o755);
        }
        await copyFile(result.elfPath, join(root, 'arcade-probe'));
        await writeFile(join(root, sourcePath), authored);
        await writeFile(join(root, 'generated/game.c'), result.c);
        if (translated) await writeFile(join(root, pythonTranslationPath), translated);
        if (generatedCompanions) await writeFile(join(root, companionOutputPath), generatedCompanions);
        if (preparedLegacy) await writeFile(join(root, legacyOutputPath), preparedLegacy);
        for (const name of runtimeFiles) await copyFile(join(here, name), join(root, 'runtime', name));
        await copyFile(join(here, '../../..', 'LICENSE'), join(root, 'LICENSE'));
        const sourceNotice = projectFiles ?
            'source/project.json maps pxt.json and each declared production filename to its exact UTF-8 text.\n' +
            'generated/game.c uses project-relative filenames in its source line directives.' :
            'source/game.ts preserves the supplied UTF-8 bytes. generated/game.c includes\n' +
            'source line directives using this stable packaged path.';
        const translationNotice = translated ? '\nPinned MakeCode translated the active main.py offline.\n' +
            'generated/main.ts preserves its TypeScript output before native lowering.' : '';
        const companionNotice = generatedCompanions ? '\nPinned MakeCode verified the saved resource companions offline.\n' +
            'generated/resource-companions.json preserves the verified regeneration.' : '';
        const legacyNotice = preparedLegacy ? '\n' +
            'generated/legacy-gallery-sources.json preserves native source rewritten from fixed JRES image declarations.' : '';
        await writeFile(join(root, 'README.md'),
            guide.replace('SOURCE_NOTICE', sourceNotice + translationNotice + companionNotice + legacyNotice));
        const files = [];
        for (const path of expectedPaths) {
            const mode = path === 'arcade-probe' ? '0755' : '0644';
            await chmod(join(root, path), parseInt(mode, 8));
            files.push({path, ...await fileIdentity(join(root, path)), mode});
        }
        const manifest = {
            schema, profile, execution: 'native-aot', target: {os: 'linux', architecture: 'x86_64'},
            source: {path: sourcePath, language, sha256: sha256(authored)},
            generated: {path: 'generated/game.c', source: sourcePath, sha256: sha256(result.c),
                ...(translated ? {translation: {path: pythonTranslationPath, sha256: sha256(translated), source: sourcePath}} : {}),
                ...(generatedCompanions ? {companions: {
                    path: companionOutputPath, sha256: sha256(generatedCompanions), source: sourcePath
                }} : {}),
                ...(preparedLegacy ? {legacy: {
                    path: legacyOutputPath, sha256: sha256(preparedLegacy), source: sourcePath
                }} : {})},
            compiler, compilerInputs: pxt ? {...inputs, pxt} : inputs, buildInputs, runtime, qualification: {...qualification}, files
        };
        await writeFile(join(root, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
        await chmod(join(root, 'manifest.json'), 0o644);
        await verifyArcadePackageDirectory(root);
        const archive = join(stage, 'application.tar');
        run('tar', ['--sort=name', '--mtime=@0', '--owner=0', '--group=0', '--numeric-owner',
            '--format=ustar', '-cf', archive, '-C', stage, 'arcade-app']);
        const archiveFiles = run('tar', ['-tf', archive]).trim().split('\n').sort();
        const expectedArchive = archiveInventory(expectedPaths);
        if (!same(archiveFiles, expectedArchive)) throw new Error('Archive file inventory does not match the verified package.');
        const compressed = gzipSync(await readFile(archive), {level: 9});
        const stagedArchive = join(stage, 'application.tar.gz');
        await writeFile(stagedArchive, compressed, {mode: 0o644});
        await chmod(stagedArchive, 0o644);
        // A hard link publishes a complete file atomically and refuses an
        // existing destination, including one created while compilation ran.
        await link(stagedArchive, archivePath);
        return {archivePath, sha256: sha256(compressed), manifest};
    } finally {
        await rm(stage, {recursive: true, force: true});
    }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const worker = process.argv[2] === workerArgument;
    const args = process.argv.slice(worker ? 3 : 2);
    const [input, output] = args;
    if (!input || !output || args.length !== 2) {
        console.error('Usage: node package.mjs <input.ts|pxt.json> new-output.tar.gz');
        process.exitCode = 2;
    } else {
        try {
            const result = await (worker ? packageArcadeProbeInProcess : packageArcadeProbe)({input, output});
            console.log(JSON.stringify(worker ? result : {archivePath: result.archivePath, sha256: result.sha256}));
        } catch (error) {
            console.error(error.message);
            process.exitCode = 1;
        }
    }
}
