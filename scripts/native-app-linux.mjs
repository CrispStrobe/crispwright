// SPDX-License-Identifier: BSD-3-Clause
// Experimental authored Arcade provider. The program and package are built by
// the existing isolated Linux builder; this adapter binds them to app contracts.
import {spawn} from 'node:child_process';
import {chmod, lstat, mkdir, mkdtemp, readFile, realpath, rm, writeFile} from 'node:fs/promises';
import {basename, dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {applicationSha256, canonicalApplicationJson, validateApplicationSnapshot}
    from '../overlay/scratch-gui/src/lib/bw-app/source.js';
import {ApplicationContractError, createBuildReceipt, validateApplicationDescriptor, validateBuildReceipt}
    from '../overlay/scratch-gui/src/lib/bw-app/contract.js';
import {acceptsArcadeArchiveInventory, compiledProjectFiles, declaredProjectFiles, isProjectFileName, verifyArcadePackageDirectory}
    from './probes/arcade-linux-aot/package.mjs';
import {compiledRuntimeFiles, legacyRuntimeFiles, packagePaths} from './probes/arcade-linux-aot/package-layout.mjs';

export const LINUX_ARCADE_PROVIDER = Object.freeze({id: 'arcade-linux-x86_64-experimental', version: '1'});
export const LINUX_ARCADE_HOST_ABI = 'brickwright-arcade-probe-sdl2-v1';
export const LINUX_ARCADE_COMPILED_HOST_ABI = 'brickwright-arcade-compiled-sdl2-v1';

// The backend each host ABI belongs to. A request can pin either one.
const backendAbis = Object.freeze({compiled: LINUX_ARCADE_COMPILED_HOST_ABI, source: LINUX_ARCADE_HOST_ABI});
const requestedBackend = ({settings, build}) => settings.backend ??
    Object.keys(backendAbis).find(name => backendAbis[name] === build?.hostAbi);

const operations = ['arcade.probe-v1'];
// Ordinary Code documents retain preferences for their generated language
// views. These preferences leave the exact authored Arcade listing authoritative.
// Admit only this reviewed configuration; another driver or execution mode
// requires its own semantic qualification. Keep every preference in the
// snapshot and its digest, including explicitly recorded default values.
const authoredOptions = Object.freeze({driver: 'shim', async: false, events: false,
    basicProfile: 'crispbasic', basicLineNumbers: true});
const packageScript = fileURLToPath(new URL('./probes/arcade-linux-aot/package.mjs', import.meta.url));
const requiredPayload = hostAbi => [...packagePaths(hostAbi === LINUX_ARCADE_COMPILED_HOST_ABI ?
    compiledRuntimeFiles : legacyRuntimeFiles), 'manifest.json'];
const projectSourcePath = 'source/project.json';
const scriptSourcePath = 'source/game.ts';
const isPython = snapshot => snapshot.source?.lang === 'python';
const projectEntry = snapshot => isPython(snapshot) ? 'main.py' : 'main.ts';
const projectEntries = snapshot => snapshot.entries.some(entry => entry.path === 'pxt.json');
const json = value => JSON.stringify(value, null, 2) + '\n';
const same = (left, right) => canonicalApplicationJson(left) === canonicalApplicationJson(right);
const diagnostic = (code, message, path, extra = {}) => ({code, message, ...(path ? {path} : {}), ...extra});
const fail = (code, message, path) => new ApplicationContractError([diagnostic(code, message, path)]);
const capture = value => {
    const text = canonicalApplicationJson(value);
    if (Buffer.byteLength(text) > 8 * 1024 * 1024) throw fail('app-input-limit', 'Application input exceeds 8 MiB.');
    return JSON.parse(text);
};
const cancelled = signal => {
    if (signal?.aborted) throw fail('app-build-cancelled', 'Application build was cancelled before publication.');
};

/** Admission has no compiler side effects and never changes the caller's input. */
export async function validateLinuxArcadeRequest (snapshot, descriptor, {files} = {}) {
    let source, request;
    try { source = capture(snapshot); request = capture(descriptor); }
    catch (error) { return error.diagnostics || [diagnostic('app-input-invalid', error.message)]; }
    const issues = await validateApplicationSnapshot(source, files === undefined ? undefined : {files});
    issues.push(...await validateApplicationDescriptor(request, {snapshot: source}));
    // Structural failures already describe missing fields. Do not dereference
    // malformed records or turn them into misleading provider errors.
    if (issues.length) return issues;
    const add = (code, message, path) => issues.push(diagnostic(code, message, path));
    if (source.kind !== 'authored') add('app-provider-source', 'This provider requires an authored Arcade document.', 'kind');
    else {
        const document = source.source;
        const runtime = {javascript: 'javascript', python: 'skulpt'};
        if (!Object.hasOwn(runtime, document.lang) || document.runtime !== runtime[document.lang] ||
            document.target !== 'arcade' || document.execution !== null) {
            add('app-provider-source', 'Select authored Arcade JavaScript or Python with its saved runtime and no execution override.', 'source');
        }
        if (isPython(source) && !projectEntries(source)) {
            add('app-provider-source', 'Arcade Python requires an active pyprj project and a snapshot entry for pxt.json.', 'pxt.json');
        }
        for (const [key, value] of Object.entries(document.generationOptions)) {
            const admitted = key === 'basicLineNumbers' ? typeof value === 'boolean' :
                Object.hasOwn(authoredOptions, key) && value === authoredOptions[key];
            if (!admitted) {
                add('app-provider-options', key === 'basicLineNumbers' ?
                    'The BASIC line-number preference must be a boolean.' : Object.hasOwn(authoredOptions, key) ?
                    `The authored Arcade provider requires ${key} to be ${JSON.stringify(authoredOptions[key])}.` :
                    `The authored Arcade provider does not implement generation option ${key}.`,
                `source.generationOptions.${key}`);
            }
        }
        for (const key of ['pascal', 'llvm', 'ftlcProfile', 'crisplibFirmwareProfile']) {
            if (Object.hasOwn(document, key)) {
                add('app-provider-options', 'The authored Arcade provider does not accept another compiler selector.', `source.${key}`);
            }
        }
        if (Buffer.from(document.code, 'utf8').toString('utf8') !== document.code) {
            add('app-source-encoding', 'Authored text contains an unpaired UTF-16 surrogate and cannot be preserved as UTF-8.', 'source.code');
        }
    }
    if (!projectEntries(source)) {
        for (const asset of source.entries) add('app-provider-asset', 'Arcade project assets require a snapshot entry for pxt.json.', asset.path);
    } else for (const asset of source.entries) {
        if (asset.path === projectEntry(source) || !isProjectFileName(asset.path)) {
            add('app-provider-asset', `Use a portable project filename and keep ${projectEntry(source)} in the authored document.`, asset.path);
        }
    }
    if (!same(request.sourceProfile, {id: 'arcade', version: 1}) || request.execution !== 'native-aot') {
        add('app-provider-profile', 'This provider requires Arcade profile version 1 and native-aot execution.', 'sourceProfile');
    }
    const target = request.target;
    if (target.os !== 'linux' || target.arch !== 'x86_64' || target.format !== 'elf' || target.packageFormat !== 'directory' ||
        (Object.hasOwn(target, 'environment') && target.environment !== 'native')) {
        add('app-provider-target', 'This provider returns a Linux x86-64 ELF application directory.', 'target');
    }
    if (!same(request.entryPoints, ['start'])) add('app-provider-entry', 'The admitted entry point is start.', 'entryPoints');
    const {backend} = request.settings;
    if (!same(request.settings, backend === undefined ? {} : {backend}) ||
        backend !== undefined && !Object.hasOwn(backendAbis, backend)) {
        add('app-provider-settings', 'The only build setting is backend, which is compiled or source.', 'settings');
    }
    for (const operation of request.requiredOperations) if (!operations.includes(operation)) {
        add('app-provider-operation', `Required operation ${operation} is outside arcade.probe-v1.`, 'requiredOperations');
    }
    for (const library of request.requiredLibraries) if (library !== 'SDL2') {
        add('app-provider-library', `Required library ${library} is not supplied by this provider.`, 'requiredLibraries');
    }
    if (request.build && (!same(request.build.provider, LINUX_ARCADE_PROVIDER) ||
        !(backend ? [backendAbis[backend]] : Object.values(backendAbis)).includes(request.build.hostAbi))) {
        add('app-provider-identity', 'Requested provider or host ABI does not match the experimental Linux Arcade provider.', 'build');
    }
    return issues;
}

/** Format an external launcher only after the CLI has verified all listed files. */
export async function linuxArcadeDesktopEntry (root, {snapshot, descriptor, receipt, files}) {
    if (process.platform !== 'linux' || process.arch !== 'x64') {
        throw fail('app-desktop-host', 'Generate this launcher on the destination Linux x86-64 host.');
    }
    const issues = await validateLinuxArcadeRequest(snapshot, descriptor);
    if (issues.length) throw new ApplicationContractError(issues);
    const programs = receipt.outputs.filter(item => item.role === 'program');
    const executable = 'arcade-app/arcade-probe';
    if (!same(receipt.provider, LINUX_ARCADE_PROVIDER) || !Object.values(backendAbis).includes(receipt.hostAbi) ||
        !receipt.stages.packaged || programs.length !== 1 || programs[0].path !== executable ||
        !receipt.outputs.some(item => item.role === 'package' && item.path === 'application.tar.gz') ||
        !requiredPayload(receipt.hostAbi).filter(name => name !== scriptSourcePath).every(name => Object.hasOwn(files, `arcade-app/${name}`))) {
        throw fail('app-desktop-provider', 'Use a complete application directory built by the Linux Arcade provider.');
    }
    const sourcePath = projectEntries(snapshot) ? projectSourcePath : scriptSourcePath;
    await verifyPackagedSource(snapshot, files['arcade-app/' + sourcePath]);
    const {id, name} = descriptor.app;
    const filename = `${id}.desktop`;
    if (!/^[A-Za-z][A-Za-z0-9-]*(?:\.[A-Za-z][A-Za-z0-9-]*)+$/.test(id) || filename.length > 255 ||
        !name.trim() || name !== name.trim() || /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(name) ||
        Buffer.from(name).toString() !== name) {
        throw fail('app-desktop-identity', 'Use a dotted application ID and a nonempty, single-line display name without outer whitespace.', 'app');
    }
    const program = join(root, executable);
    // The freedesktop Exec key is ASCII; executable paths cannot contain "=".
    // Refuse percent field codes inside quoted arguments (undefined expansion).
    if (/[^\x20-\x7e]|[=%]/.test(program) || await realpath(program) !== program) {
        throw fail('app-desktop-path', 'Choose a real executable path using printable ASCII without % or =.', program);
    }
    // The desktop reader first decodes key-value escapes, then parses the
    // quoted Exec argument. No shell, environment expansion or PATH lookup.
    const escapeValue = value => value.replaceAll('\\', '\\\\');
    const quoted = escapeValue(program.replace(/["\x60$\\]/g, character => '\\' + character));
    const contents = ['[Desktop Entry]', 'Type=Application', `Name=${escapeValue(name)}`,
        `Exec="${quoted}"`, 'Terminal=false', 'Categories=Game;', ''].join('\n');
    return {filename, program, contents};
}

// Every build runs in a new process group. Abort/timeout also terminates the
// builder's compiler and package worker, then waits for close before cleanup.
function command (executable, args, {signal, timeout = 180000, entry = 'main.py'} = {}) {
    cancelled(signal);
    return new Promise((accept, reject) => {
        const env = Object.fromEntries(Object.entries({...process.env, NODE_OPTIONS: '', LC_ALL: 'C', LANG: 'C'})
            .filter(([name]) => !/^(?:LD_|DYLD_)/.test(name) && !['TAR_OPTIONS', 'POSIXLY_CORRECT'].includes(name)));
        const child = spawn(executable, args, {env, detached: true, stdio: ['ignore', 'pipe', 'pipe']});
        let stdout = '', stderr = '', failure;
        const stop = error => {
            failure ||= error;
            if (child.pid) {
                try { process.kill(-child.pid, 'SIGKILL'); }
                catch (killError) { if (killError.code !== 'ESRCH') failure = killError; }
            }
        };
        const abort = () => stop(fail('app-build-cancelled', 'Application build was cancelled before publication.'));
        const timer = setTimeout(() => stop(fail('app-build-timeout', 'Native build tool exceeded its time limit.')), timeout);
        signal?.addEventListener('abort', abort, {once: true});
        if (signal?.aborted) abort();
        const append = (key, bytes) => {
            if (key === 'stdout') stdout += bytes; else stderr += bytes;
            if (Buffer.byteLength(stdout) + Buffer.byteLength(stderr) > 8 * 1024 * 1024) {
                stop(fail('app-build-output-limit', 'Native build tool exceeded its diagnostic output limit.'));
            }
        };
        child.stdout.setEncoding('utf8').on('data', data => append('stdout', data));
        child.stderr.setEncoding('utf8').on('data', data => append('stderr', data));
        child.on('error', error => { failure ||= fail('app-build-tool-unavailable', error.message); });
        child.on('close', code => {
            clearTimeout(timer);
            signal?.removeEventListener('abort', abort);
            if (failure) reject(failure);
            else if (code !== 0) {
                const message = stderr.trim() || stdout.trim() || `${basename(executable)} exited with status ${code}.`;
                const locate = text => [...text.matchAll(/(?:^|[\r\n])(source\/game\.ts|main\.(?:py|ts)):(\d+):(\d+):?[ \t]+([^\r\n]+)/g)]
                    .filter(([, file]) => file === 'source/game.ts' || file === entry).map(([, , line, column, text]) =>
                        diagnostic('app-source-unsupported', text, 'source.code', {line: Number(line), column: Number(column)}));
                const unlocated = text => fail(/unavailable|ENOENT|not found|No such file|Package .* was not found/.test(text) ?
                    'app-build-tool-unavailable' : 'app-build-failed', text);
                const located = locate(message);
                // Where both backends fail, the default one's reason comes first: a missing runtime is not a fault of the program.
                const [reason, second] = message.split('\nUsing the source lowerer instead.\n');
                if (located.length && second && !locate(reason).length) located.unshift(...unlocated(reason).diagnostics);
                reject(located.length ? new ApplicationContractError(located) : unlocated(message));
            } else accept(stdout);
        });
    });
}

async function verifyPackagedSource (snapshot, bytes) {
    if (!bytes) throw fail('app-source-mismatch', 'Package is missing the authored source.');
    if (!projectEntries(snapshot)) {
        if (!Buffer.from(snapshot.source.code).equals(bytes)) {
            throw fail('app-source-mismatch', 'Package does not contain the exact authored UTF-8 source.');
        }
        return {'source/game.ts': snapshot.source.code};
    }
    const project = JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes));
    const entries = snapshot.entries.map(entry => entry.path);
    const entry = projectEntry(snapshot);
    // The source lowerer never reads test files and does not package them.
    const {files, testFiles = []} = JSON.parse(project['pxt.json'] ?? '{}');
    const unread = name => !Object.hasOwn(project, name) && testFiles.includes(name) && !files.includes(name);
    if (!same(Object.keys(project).sort(), [...entries, entry].filter(name => !unread(name)).sort()) || project[entry] !== snapshot.source.code) {
        throw fail('app-source-mismatch', `Package project inventory or ${entry} differs from the snapshot.`);
    }
    for (const {path, bytes: size, sha256} of snapshot.entries.filter(({path}) => !unread(path))) {
        const text = project[path];
        if (typeof text !== 'string' || Buffer.byteLength(text) !== size || await applicationSha256(text) !== sha256) {
            throw fail('app-source-mismatch', 'Package project file differs from its snapshot entry.', path);
        }
    }
    return project;
}

async function statementMap (snapshot, source, generated, sourcePath, project, compiled) {
    const isProject = sourcePath === projectSourcePath;
    const sourceLines = new Map(Object.entries(project).map(([path, text]) =>
        [path, text.split(/\r\n|[\r\n\u2028\u2029]/).length]));
    // When PXT has no Python location, the fallback refers to generated
    // main.ts. A saved main.ts asset cannot own those statement anchors.
    if (isPython(snapshot)) sourceLines.delete('main.ts');
    const mappings = [];
    generated.toString('utf8').split('\n').forEach((line, index) => {
        const directive = (compiled ? /^\/\/ from (\d+) "([^"]+)"$/ : /^\s*#line (\d+) "([^"]+)"\s*$/).exec(line);
        if (!directive || !sourceLines.has(directive[2])) return;
        const sourceLine = Number(directive[1]);
        if (sourceLine < 1 || sourceLine > sourceLines.get(directive[2])) {
            throw fail('app-source-map', 'Generated source location is outside the authored document.');
        }
        mappings.push({generatedLine: index + 2, sourceLine, ...(isProject ? {sourceFile: directive[2]} : {})});
    });
    return {schema: 'brickwright-app-statement-map-v1', scope: compiled ? 'function-anchors' : 'statement-anchors',
        sourcePath: 'arcade-app/' + sourcePath, generatedPath: 'arcade-app/generated/game.c',
        sourceSha256: snapshot.sourceSha256, snapshotSha256: snapshot.snapshotSha256,
        sourceRevision: snapshot.source.revision, sourceUtf8Sha256: await applicationSha256(source),
        generatedSha256: await applicationSha256(generated), mappings};
}

async function buildIdentity (manifest) {
    const hash = value => applicationSha256(canonicalApplicationJson(value));
    const compiled = manifest.backend === 'compiled';
    return {provider: LINUX_ARCADE_PROVIDER, hostAbi: backendAbis[compiled ? 'compiled' : 'source'], locks: {
        compiler: {id: 'arcade-aot-source-and-c-driver', version: manifest.compiler.version,
            sha256: await hash({compiler: manifest.compiler, inputs: manifest.compilerInputs})},
        runtime: {id: compiled ? 'brickwright-arcade-compiled-sdl2' : 'brickwright-arcade-probe-sdl2', version: '1',
            sha256: await hash(manifest.compilerInputs.files.filter(({path}) =>
                compiled ? /^compiled\/\w+\.[ch]$/.test(path) : ['host.c', 'host.h', 'values.h'].includes(path)))},
        sdk: {id: 'linux-observed-headers-tools-and-libraries', version: `SDL2-${manifest.buildInputs.sdlHeaders.version}`,
            sha256: await hash({buildInputs: manifest.buildInputs, runtime: manifest.runtime})}
    }};
}

const readme = `# Experimental authored Arcade application

Run ./arcade-app/arcade-probe on Linux x86-64 with the system SDL2 runtime.
application.tar.gz is the same verified relocatable application payload. It can
be extracted separately; retain this directory's JSON records when sharing the
source revision and build evidence. CrispWright and development tools are not
needed to run the ELF. After relocating this directory, you can generate a
desktop entry with brickwright app desktop APP-DIRECTORY --out DIRECTORY.
It points directly to this installed location; regenerate it after moving.
Window branding and an OS-wide installation are not implemented.

source.json preserves the authored Code document, whose target is Arcade.
It also retains reviewed editor preferences: the shim driver, synchronous
generation without event wrappers, the CrispBASIC projection profile and
either BASIC line-number setting. Preferences remain part of the source hash;
they do not rewrite the authored program. Other options refuse before building.
Programs are compiled by pinned MakeCode, whose output is translated to C. One
that MakeCode refuses goes to the bounded Arcade parser instead. The backend
build setting selects either one, and arcade-app/manifest.json records the one
that was used. For an active Python project the parser derives TypeScript with
pinned MakeCode from the authored main.py. A saved main.ts companion remains part of the archived input.
source-map.json contains function anchors for a MakeCode-compiled program and
C statement anchors otherwise, not expression or block maps.
The receipt reports build/link/package success, with execution and signing false.

The SDK lock hashes the observed headers, tool drivers and system libraries.
It is not a hermetic sysroot: compiler internals, startup objects, static
libraries and optional SDL device plugins retain the exclusions in manifest.json.
Unknown system-library licenses/versions use NOASSERTION and content identity;
consult the supplying Linux distribution. No system libraries are redistributed.
Physical graphics/audio, saved state and a distribution-wide OS floor are not
qualified by this experimental provider. Project packages retain their original
source-file inventory and any verified resource companions. Blocks, pseudocode,
BASIC and other editor modes need separate adapters.
`;

/** Return a complete directory; failed/cancelled builds never publish a result. */
export async function buildLinuxArcadeApplication ({snapshot, descriptor, files = {}, output, signal, onProgress} = {}) {
    // Capture before the first await: a UI edit cannot change the active job.
    let source, request, assets;
    try {
        source = capture(snapshot);
        request = capture(descriptor);
        assets = Object.fromEntries(Object.entries(files).map(([path, bytes]) => [path, Buffer.from(bytes)]));
    } catch (error) { throw error.diagnostics ? error : fail('app-input-invalid', error.message); }
    const progress = phase => {
        cancelled(signal);
        onProgress?.({phase, snapshotSha256: source.snapshotSha256, descriptorSha256: request.descriptorSha256});
        cancelled(signal);
    };
    progress('validating');
    const issues = await validateLinuxArcadeRequest(source, request, {files: assets});
    if (issues.length) throw new ApplicationContractError(issues);
    if (process.platform !== 'linux' || process.arch !== 'x64') throw fail('app-build-host', 'This provider requires a Linux x86-64 build host.');
    if (typeof output !== 'string' || !output || ['.', '..'].includes(basename(output))) {
        throw fail('app-output-path', 'Choose a new application output directory.');
    }
    const destination = join(await realpath(dirname(resolve(output))), basename(resolve(output)));
    try { await lstat(destination); throw fail('app-output-exists', 'Output already exists; choose a new directory.', output); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    cancelled(signal);
    const stage = await mkdtemp(join(dirname(destination), '.bw-app-linux-'));
    try {
        const result = join(stage, 'result');
        await mkdir(result, {mode: 0o755});
        await chmod(result, 0o755);
        const isProject = projectEntries(source);
        const sourcePath = isProject ? projectSourcePath : scriptSourcePath;
        const inputRoot = join(stage, 'input');
        await mkdir(inputRoot);
        const input = join(inputRoot, isProject ? 'pxt.json' : 'game.ts');
        const authored = Buffer.from(source.source.code, 'utf8');
        if (isProject) {
            let manifest;
            const accepted = [];
            try {
                manifest = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true}).decode(assets['pxt.json']);
                accepted.push(declaredProjectFiles(manifest), compiledProjectFiles(manifest));
            } catch (error) {
                throw fail('app-provider-asset', error.message, 'pxt.json');
            }
            const entry = projectEntry(source);
            if ((JSON.parse(manifest).preferredEditor === 'pyprj') !== isPython(source)) {
                throw fail('app-provider-source', 'The active project editor must match the authored document language.', 'pxt.json');
            }
            const supplied = Object.keys(assets).concat(entry).sort();
            if (!accepted.some(names => same(supplied, names))) {
                throw fail('app-provider-asset', `Supply exactly the declared pxt.json files, with ${entry} in the authored document.`, 'pxt.json');
            }
            for (const [name, bytes] of Object.entries({...assets, [entry]: authored})) {
                const path = join(inputRoot, name);
                await mkdir(dirname(path), {recursive: true});
                await writeFile(path, bytes);
            }
        } else await writeFile(input, authored);
        progress('compiling');
        const archive = join(result, 'application.tar.gz');
        const built = JSON.parse(await command(process.execPath, ['--no-warnings', packageScript, input, archive,
            ...(requestedBackend(request) ? [`--backend=${requestedBackend(request)}`] : [])],
        {signal, timeout: 600000, entry: projectEntry(source)}));
        const archiveBytes = await readFile(archive);
        if (built.sha256 !== await applicationSha256(archiveBytes)) throw fail('app-package-digest', 'Returned package hash does not match the archive.');
        progress('verifying');
        const names = (await command('tar', ['-tzf', archive], {signal})).trim().split('\n').sort();
        if (!acceptsArcadeArchiveInventory(names, sourcePath)) throw fail('app-package-inventory', 'Native package has an unexpected archive inventory.');
        await command('tar', ['-xzf', archive, '-C', result, '--no-same-owner'], {signal});
        const manifest = await verifyArcadePackageDirectory(join(result, 'arcade-app'));
        const packagedSource = await readFile(join(result, 'arcade-app', sourcePath));
        const project = await verifyPackagedSource(source, packagedSource);
        const generated = await readFile(join(result, 'arcade-app/generated/game.c'));
        const map = await statementMap(source, packagedSource, generated, sourcePath, project, manifest.backend === 'compiled');
        const identity = await buildIdentity(manifest);
        if (request.build && !same(request.build, identity)) throw fail('build-identity-mismatch', 'Actual build identities differ from the requested provider/toolchain/SDK locks.', 'build');
        const files = {'application.tar.gz': archiveBytes, 'source.json': json(source), 'descriptor.json': json(request),
            'source-map.json': json(map), 'README.md': readme};
        for (const name of [...manifest.files.map(file => file.path), 'manifest.json']) files[`arcade-app/${name}`] = await readFile(join(result, 'arcade-app', name));
        const dependencies = manifest.runtime.systemLibraries.map(library => ({
            id: library.soname === 'libSDL2-2.0.so.0' ? 'SDL2' : library.soname,
            version: `sha256:${library.sha256}`, license: library.soname === 'libSDL2-2.0.so.0' ? 'Zlib' : 'NOASSERTION',
            linkMode: 'dynamic', system: true, sha256: library.sha256, execution: 'native-aot'
        }));
        dependencies.push({id: 'typescript', version: manifest.compilerInputs.typescript.version,
            license: 'Apache-2.0', linkMode: 'build-only', sha256: manifest.compilerInputs.typescript.sha256});
        if (manifest.backend === 'compiled') {
            const {sdk, extensions} = manifest.generated;
            const linked = {linkMode: 'static', path: 'arcade-app/generated/game.c', execution: 'native-aot'};
            dependencies.push({id: sdk.name, version: sdk.version, license: sdk.licence, ...linked},
                ...extensions.map(({repo, commit, licence}) => ({id: `${repo}@${commit}`, version: commit, license: licence ?? 'NOASSERTION', ...linked})));
        }
        const records = [];
        for (const [path, bytes] of Object.entries(files)) records.push({path, bytes: Buffer.byteLength(bytes), sha256: await applicationSha256(bytes)});
        files['package-evidence.json'] = json({schema: 'brickwright-app-linux-package-evidence-v1',
            provider: LINUX_ARCADE_PROVIDER, descriptorSha256: request.descriptorSha256,
            snapshotSha256: source.snapshotSha256, sourceRevision: source.source.revision,
            packageFormat: 'directory', archive: {path: 'application.tar.gz', sha256: built.sha256},
            inventory: records, sdkScope: manifest.buildInputs.scope, notInventoried: manifest.buildInputs.notInventoried,
            execution: 'not-run', signing: 'not-run'});
        const outputs = Object.keys(files).filter(name => !['source-map.json', 'package-evidence.json'].includes(name)).map(path => ({
            path, role: path === 'arcade-app/arcade-probe' ? 'program' : path === 'application.tar.gz' ? 'package' : 'resource',
            ...(path === 'arcade-app/arcade-probe' ? {execution: 'native-aot'} : {})
        }));
        const receipt = await createBuildReceipt({descriptor: request, ...identity, operations, outputs, dependencies,
            sourceMaps: [{path: 'source-map.json'}], stages: {built: true, linked: true, packaged: true, executed: false, signed: false},
            evidence: {packaged: {path: 'package-evidence.json'}}}, {files});
        for (const [name, contents] of Object.entries(files)) {
            if (!name.startsWith('arcade-app/') && name !== 'application.tar.gz') {
                await writeFile(join(result, name), contents, {mode: 0o644});
                await chmod(join(result, name), 0o644);
            }
        }
        await writeFile(join(result, 'receipt.json'), json(receipt), {mode: 0o644});
        await chmod(join(result, 'receipt.json'), 0o644);
        // Validate the actual staged files, independently of the in-memory
        // producer objects. The receipt is self-digested by the shared contract.
        const staged = {};
        for (const name of Object.keys(files)) staged[name] = await readFile(join(result, name));
        const diagnostics = await validateBuildReceipt(JSON.parse(await readFile(join(result, 'receipt.json'), 'utf8')),
            {descriptor: request, snapshot: source, files: staged});
        if (diagnostics.length) throw new ApplicationContractError(diagnostics);
        progress('publishing');
        // GNU mv uses renameat2(RENAME_NOREPLACE) for this same-filesystem move.
        // Plain fs.rename can overwrite an empty directory created by a racer.
        // -n reports success when it refuses a destination; detect that case by
        // requiring our private source directory to have disappeared.
        await command('mv', ['-T', '--no-clobber', '--', result, destination]);
        try { await lstat(result); throw fail('app-output-exists', 'Another publisher created the output directory.', output); }
        catch (error) { if (error.code !== 'ENOENT') throw error; }
        return {ok: true, output: destination, provider: LINUX_ARCADE_PROVIDER, backend: manifest.backend,
            ...(built.fallback && {fallback: built.fallback}),
            receiptSha256: receipt.receiptSha256, archiveSha256: built.sha256, stages: receipt.stages};
    } finally { await rm(stage, {recursive: true, force: true}); }
}
