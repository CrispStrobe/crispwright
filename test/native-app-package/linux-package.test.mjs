// SPDX-License-Identifier: BSD-3-Clause
// Requires Linux x86-64, a C compiler, binutils, SDL2 development headers and
// the GUI lock's TypeScript. The dedicated workflow installs these; no skips.
import assert from 'node:assert/strict';
import {execFileSync, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {after, before, test} from 'node:test';
import {chmod, copyFile, cp, lstat, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename, dirname, join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {compilerConfig, hostDirectory} from '../../scripts/probes/arcade-linux-aot/compiler.mjs';
import {compiledCompilerPaths, compiledProjectFiles, compilerPaths, inspectLinuxDependencies, packageArcadeProbe, verifyArcadePackageDirectory}
    from '../../scripts/probes/arcade-linux-aot/package.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const fixture = join(root, 'scripts/probes/arcade-linux-aot/game.ts');
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const run = (binary, args, options = {}) => execFileSync(binary, args,
    {encoding: 'utf8', timeout: 180000, maxBuffer: 8 * 1024 * 1024, ...options});
let work, source, built, app, originalBytes;
const evidence = {schema: 'brickwright-arcade-linux-package-execution/1',
    platform: process.platform, architecture: process.arch, fixtures: []};

async function extract (archive, name) {
    const directory = join(work, name);
    await mkdir(directory);
    run('tar', ['-xzf', archive, '-C', directory]);
    return join(directory, 'arcade-app');
}

before(async () => {
    assert.equal(process.platform, 'linux', 'Native package qualification requires Linux.');
    assert.equal(process.arch, 'x64', 'Only native x86-64 is qualified by this suite.');
    work = await mkdtemp(join(tmpdir(), 'brickwright-native-package-'));
    source = await readFile(fixture, 'utf8');
    const inputDirectory = join(work, 'original authoring tree');
    await mkdir(inputDirectory);
    const input = join(inputDirectory, 'edited game.ts');
    await writeFile(input, source);
    built = await packageArcadeProbe({backend: 'source', input, output: join(work, 'original.tar.gz')});
    originalBytes = await readFile(built.archivePath);
    assert.equal(sha256(originalBytes), built.sha256);
    app = await extract(built.archivePath, 'relocated app with spaces');
    // Both the original source and the packager's private build tree are gone
    // before any delivered program is executed.
    await rm(inputDirectory, {recursive: true});
});

after(async () => {
    const destination = process.env.BW_NATIVE_PACKAGE_ARTIFACTS;
    if (destination && built && evidence.fixtures.length) {
        await mkdir(destination, {recursive: true});
        await copyFile(built.archivePath, join(destination, 'arcade-linux-x86_64.tar.gz'));
        await writeFile(join(destination, 'SHA256SUMS'), `${built.sha256}  arcade-linux-x86_64.tar.gz\n`);
        await writeFile(join(destination, 'execution.json'), JSON.stringify(evidence, null, 2) + '\n');
    }
    if (work) await rm(work, {recursive: true, force: true});
});

function expectedFrame (x, y) {
    // Independent 160 x 120 RGB anchor: white background, the four literal
    // rows in game.ts, and the expected center after the selected input.
    const rgb = Buffer.alloc(160 * 120 * 3, 255);
    const rows = ['.22.', '2552', '2552', '.22.'];
    const colors = {'2': [255, 33, 33], '5': [255, 246, 9]};
    rows.forEach((row, dy) => [...row].forEach((ink, dx) => {
        if (ink !== '.') rgb.set(colors[ink], ((y - 2 + dy) * 160 + x - 2 + dx) * 3);
    }));
    return rgb;
}

async function replay (directory, archive, name, positions, pitch, samples) {
    const output = join(work, `${name} observed frames`);
    await mkdir(output);
    const executable = join(directory, 'arcade-probe');
    const result = run(executable, ['--probe', output, 'right', 'a', 'left'], {
        cwd: output,
        env: {PATH: '', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy', LANG: 'C'}
    });
    const frames = result.trim().split('\n').map(line => JSON.parse(line));
    assert.deepEqual(frames.map(frame => [frame.x, frame.y, frame.tones]), positions);
    assert.equal(frames[2].pitch, pitch);
    assert.equal(frames[2].samples, samples);
    assert.equal(frames[2].queuedBytes, samples * 2);
    assert.equal(frames[2].peak, 4096);
    assert.ok(frames[2].crossings >= Math.floor(pitch * samples / 48000));
    assert.ok(frames[2].crossings <= Math.ceil(pitch * samples / 48000));
    const hashes = [];
    for (const [index, [x, y]] of positions.entries()) {
        const actual = await readFile(join(output, `frame-${index}.rgb`));
        assert.deepEqual(actual, expectedFrame(x, y), `Independent full-frame pixels after input ${index}`);
        hashes.push(sha256(actual));
    }
    evidence.fixtures.push({name, archiveSha256: sha256(await readFile(archive)),
        executableSha256: sha256(await readFile(executable)),
        sourceAndBuildTreeUnavailable: true, pathContainsSpaces: directory.includes(' '),
        developmentToolsOnPath: false, videoDriver: 'dummy', audioDriver: 'dummy',
        graphics: 'passed', input: 'passed', audioQueue: 'passed', cleanExit: 'passed',
        physicalDisplayAndAudio: 'not-tested', frames: frames.map((frame, i) => ({...frame, rgbSha256: hashes[i]}))});
}

test('the delivered archive runs compiled graphics, keyboard input and audio outside its build tree', async () => {
    const manifest = await verifyArcadePackageDirectory(app);
    assert.equal(manifest.schema, 'brickwright-arcade-linux-package/1');
    assert.equal(manifest.profile, 'arcade-typescript-probe');
    assert.equal(manifest.execution, 'native-aot');
    assert.equal(manifest.qualification.execution, 'not-run', 'Building must not invent execution evidence.');
    assert.equal((await lstat(join(app, 'arcade-probe'))).mode & 0o777, 0o755);
    assert.equal(await readFile(join(app, 'source/game.ts'), 'utf8'), source);
    await replay(app, built.archivePath, 'original', [[30, 60, 0], [38, 60, 0], [38, 52, 1], [30, 52, 1]], 440, 3840);
});

test('the extracted archive includes and rebuilds all runtime source and notices', async () => {
    const manifest = await verifyArcadePackageDirectory(app);
    for (const name of ['particle-host', 'status-bar-host']) {
        for (const suffix of ['inc', 'LICENSE']) {
            const path = `runtime/${name}.${suffix}`;
            const data = await readFile(join(app, path));
            assert.equal(sha256(data), manifest.files.find(file => file.path === path).sha256);
        }
    }
    const executable = join(work, 'rebuilt-from-archive');
    const args = manifest.buildInputs.arguments.map(arg => arg.replaceAll('$RUNTIME', join(app, 'runtime'))
        .replaceAll('$SDL_PREFIX', process.env.BW_ARCADE_PROBE_SDL_PREFIX || ''));
    run(process.env.BW_ARCADE_PROBE_CC || 'cc', [...args.slice(0, -1), executable], {cwd: app});
    const frames = join(work, 'rebuilt-frames');
    await mkdir(frames);
    run(executable, ['--probe', frames, 'right', 'a', 'left'], {
        env: {PATH: '', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    });
    assert.deepEqual(await readFile(join(frames, 'frame-3.rgb')), expectedFrame(30, 52));
});

test('an edited source changes the delivered native movement, tone and framebuffer', async () => {
    const changed = source.replace('cursor.x += 8', 'cursor.x += 13')
        .replace('cursor.x += -8', 'cursor.x += -13').replace('440, 80', '660, 45');
    const inputDirectory = join(work, 'second authoring tree');
    await mkdir(inputDirectory);
    const input = join(inputDirectory, 'different.ts');
    await writeFile(input, changed);
    const result = await packageArcadeProbe({backend: 'source', input, output: join(work, 'changed.tar.gz')});
    const relocated = await extract(result.archivePath, 'edited relocated app with spaces');
    await rm(inputDirectory, {recursive: true});
    await verifyArcadePackageDirectory(relocated);
    assert.notEqual(result.sha256, built.sha256);
    await replay(relocated, result.archivePath, 'edited', [[30, 60, 0], [43, 60, 0], [43, 52, 1], [30, 52, 1]], 660, 2160);
});

test('an authored Arcade package accepts desktop keyboard and pointer input', async () => {
    const inputDirectory = join(work, 'desktop input source');
    const input = join(inputDirectory, 'input.ts');
    const authored = [
        'const cursor = sprites.create(img`5`)',
        'cursor.setPosition(20, 20)',
        'browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, () => { cursor.setPosition(7, 8) })',
        'browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, (x, y) => { cursor.setPosition(x, y) })'
    ].join('\n');
    await mkdir(inputDirectory);
    await writeFile(input, authored);
    const result = await packageArcadeProbe({backend: 'source', input, output: join(work, 'desktop-input.tar.gz')});
    const relocated = await extract(result.archivePath, 'relocated desktop input');
    await rm(inputDirectory, {recursive: true});
    await verifyArcadePackageDirectory(relocated);
    assert.equal(await readFile(join(relocated, 'source/game.ts'), 'utf8'), authored);
    const frames = join(work, 'desktop input frames');
    await mkdir(frames);
    const observations = run(join(relocated, 'arcade-probe'), ['--probe', frames,
        'browser-key-down=81@20', 'browser-key-up=81@20', 'pointer-down=1,23,19@20'], {
        cwd: frames, env: {PATH: '', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    }).trim().split('\n').map(line => JSON.parse(line));
    assert.deepEqual(observations.map(({x, y}) => [x, y]), [[20, 20], [7, 8], [7, 8], [23, 19]]);
});

test('a relocated Arcade project package preserves its inputs and runs across source files', async () => {
    const original = {
        'pxt.json': JSON.stringify({name: 'desktop-input', files: ['main.ts', 'events.ts', 'docs/readme.md'],
            dependencies: {device: '*', 'browser-events': '*'}}),
        'main.ts': 'let cursor = sprites.create(img`5`)\ncursor.setPosition(20, 20)\n' +
            'browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, () => { jumpCursor() })\n',
        'events.ts': 'function jumpCursor() {\r\n' +
            '    cursor.setPosition(7, 8)\r\n' +
            '}\r\n',
        'docs/readme.md': 'Arcade input fixture\n'
    };
    const buildProject = async name => {
        const directory = join(work, name);
        await mkdir(join(directory, 'docs'), {recursive: true});
        for (const [file, text] of Object.entries(original)) await writeFile(join(directory, file), text);
        const packaged = await packageArcadeProbe({backend: 'source', input: join(directory, 'pxt.json'), output: join(work, name + '.tar.gz')});
        await rm(directory, {recursive: true});
        return packaged;
    };
    const first = await buildProject('authored project with spaces');
    const second = await buildProject('same project in another directory');
    assert.equal(first.sha256, second.sha256);
    assert.deepEqual(await readFile(first.archivePath), await readFile(second.archivePath));
    const relocated = await extract(first.archivePath, 'relocated Arcade project');
    const manifest = await verifyArcadePackageDirectory(relocated);
    assert.deepEqual(manifest.source, {
        path: 'source/project.json', language: 'arcade-typescript-project',
        sha256: manifest.files.find(({path}) => path === 'source/project.json').sha256
    });
    const packagedSource = join(relocated, 'source', 'project.json');
    assert.deepEqual(JSON.parse(await readFile(packagedSource, 'utf8')), original);
    const generated = await readFile(join(relocated, 'generated/game.c'), 'utf8');
    assert.match(generated, /#line \d+ "events\.ts"/);
    assert.match(generated, /#line \d+ "main\.ts"/);
    const frames = join(work, 'Arcade project frames');
    await mkdir(frames);
    const observations = run(join(relocated, 'arcade-probe'), ['--probe', frames,
        'browser-key-down=81@20', 'browser-key-up=81@20'], {
        cwd: frames, env: {PATH: '', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    }).trim().split('\n').map(line => JSON.parse(line));
    assert.deepEqual(observations.map(({x, y}) => [x, y]), [[20, 20], [7, 8], [7, 8]]);
    await writeFile(packagedSource, JSON.stringify({...original, 'main.ts': 'scene.setBackgroundColor(2)'}));
    await assert.rejects(verifyArcadePackageDirectory(relocated), /Package hash, size or mode mismatch: source\/project\.json/);
});

test('a relocated Arcade Python package preserves the pinned translation and active source', async () => {
    const original = {
        'pxt.json': JSON.stringify({name: 'python-colors', dependencies: {device: '*'},
            files: ['main.py', 'main.ts'], preferredEditor: 'pyprj'}),
        'main.ts': 'scene.setBackgroundColor(8)\n',
        'main.py': 'def on_a_pressed():\r\n    scene.set_background_color(7)\r\n\r\n' +
            'scene.set_background_color(2)\r\ncontroller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)\r\n'
    };
    const build = async name => {
        const directory = join(work, name);
        await mkdir(directory);
        for (const [file, text] of Object.entries(original)) await writeFile(join(directory, file), text);
        const packaged = await packageArcadeProbe({backend: 'source', input: join(directory, 'pxt.json'), output: join(work, name + '.tar.gz')});
        await rm(directory, {recursive: true});
        return packaged;
    };
    const first = await build('Python sources');
    const second = await build('Relocated Python sources');
    assert.equal(first.sha256, second.sha256);
    const relocated = await extract(first.archivePath, 'relocated Python executable');
    const manifest = await verifyArcadePackageDirectory(relocated);
    assert.equal(manifest.source.language, 'arcade-python-project');
    assert.equal(manifest.compilerInputs.pxt.target, 'arcade');
    assert.equal(manifest.compilerInputs.pxt.execution, 'offline');
    assert.equal(manifest.generated.translation.path, 'generated/main.ts');
    assert.deepEqual(JSON.parse(await readFile(join(relocated, 'source/project.json'), 'utf8')), original);
    const translation = await readFile(join(relocated, 'generated/main.ts'), 'utf8');
    assert.match(translation, /scene.setBackgroundColor\(2\)/);
    assert.doesNotMatch(translation, /scene.setBackgroundColor\(8\)/);
    const generated = await readFile(join(relocated, 'generated/game.c'), 'utf8');
    assert.match(generated, /#line \d+ "main\.py"/);
    const frames = join(work, 'Python project frames');
    await mkdir(frames);
    run(join(relocated, 'arcade-probe'), ['--probe', frames, 'a'], {
        cwd: frames, env: {PATH: '', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    });
    const firstFrame = await readFile(join(frames, 'frame-0.rgb'));
    const pressedFrame = await readFile(join(frames, 'frame-1.rgb'));
    assert.deepEqual([...firstFrame.subarray(0, 3)], [255, 33, 33]);
    assert.deepEqual([...pressedFrame.subarray(0, 3)], [120, 220, 82]);
    await writeFile(join(relocated, 'generated/main.ts'), translation.replace('Color(2)', 'Color(3)'));
    await assert.rejects(verifyArcadePackageDirectory(relocated), /Package hash, size or mode mismatch: generated\/main\.ts/);
});

test('malformed active Arcade Python cannot fall back to the saved TypeScript', async () => {
    const directory = join(work, 'invalid Python project');
    const manifest = join(directory, 'pxt.json');
    const output = join(work, 'invalid-python.tar.gz');
    await mkdir(directory);
    await writeFile(manifest, JSON.stringify({name: 'invalid-python', dependencies: {device: '*'},
        files: ['main.py', 'main.ts'], preferredEditor: 'pyprj'}));
    await writeFile(join(directory, 'main.py'), 'def bad(:\n    pass\n');
    await writeFile(join(directory, 'main.ts'), 'scene.setBackgroundColor(8)\n');
    await assert.rejects(packageArcadeProbe({input: manifest, output}), /Pinned Arcade Python translation failed/);
    await assert.rejects(lstat(output), {code: 'ENOENT'});
});

test('a relocated Arcade project package verifies and records pinned resource companions', async () => {
    const {resolveProjectInputs} = await import('../../scripts/lib/pxt-node.mjs');
    const config = {name: 'packaged tilemap', files: ['main.ts', 'tilemap.g.jres'], dependencies: {device: '*'}};
    const original = {
        'pxt.json': JSON.stringify(config),
        'tilemap.g.jres': await readFile(join(root, 'scripts/probes/arcade-linux-aot/project-tilemaps/tilemap.g.jres'), 'utf8'),
        'main.ts': [
            'tiles.setTilemap(tilemap`Workshop`)',
            'let walker = sprites.create(img`9`, SpriteKind.Player)',
            'tiles.placeOnTile(walker, tiles.getTileLocation(2, 1))',
            'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
            '    tiles.placeOnTile(walker, tiles.getTileLocation(1, 1))',
            '})'
        ].join('\n')
    };
    const generated = (await resolveProjectInputs('arcade', original)).generatedRootFiles['tilemap.g.ts'];
    // Save an older equivalent companion to prove both representations survive.
    const saved = generated.replace('helpers._registerFactory("tilemap", ', 'helpers.registerTilemapFactory(')
        .replace(/(, TileScale\.Sixteen\));/g, '$1')
        .replace(/\n    helpers\._registerFactory\("tile", function\(name: string\) \{[\s\S]*?\n    \}\)\n/, '');
    assert.notEqual(saved, generated);
    original['tilemap.g.ts'] = saved;
    original['pxt.json'] = JSON.stringify({...config, files: [...config.files, 'tilemap.g.ts']});
    const setup = async (name, companion) => {
        const directory = join(work, name);
        await mkdir(directory);
        for (const [file, text] of Object.entries({...original, 'tilemap.g.ts': companion})) {
            await writeFile(join(directory, file), text);
        }
        return join(directory, 'pxt.json');
    };
    const build = async name => {
        const input = await setup(name, saved);
        const packaged = await packageArcadeProbe({backend: 'source', input, output: join(work, name + '.tar.gz')});
        await rm(dirname(input), {recursive: true});
        return packaged;
    };
    const first = await build('Tilemap resource source');
    const second = await build('Another tilemap resource source');
    assert.equal(first.sha256, second.sha256);
    const relocated = await extract(first.archivePath, 'relocated generated tilemap');
    const manifest = await verifyArcadePackageDirectory(relocated);
    assert.deepEqual(JSON.parse(await readFile(join(relocated, 'source/project.json'), 'utf8')), original);
    assert.equal(manifest.compilerInputs.pxt.execution, 'offline');
    assert.equal(manifest.generated.companions.path, 'generated/resource-companions.json');
    const companionPath = join(relocated, manifest.generated.companions.path);
    const companionBytes = await readFile(companionPath, 'utf8');
    assert.deepEqual(JSON.parse(companionBytes), {'tilemap.g.ts': generated});
    const frames = join(work, 'Generated tilemap frames');
    await mkdir(frames);
    const observations = run(join(relocated, 'arcade-probe'), ['--probe', frames, 'a'], {
        cwd: frames, env: {PATH: '', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    }).trim().split('\n').map(line => JSON.parse(line));
    assert.deepEqual(observations.map(({x, y}) => [x, y]), [[40, 24], [24, 24]]);
    assert.notDeepEqual(await readFile(join(frames, 'frame-0.rgb')), await readFile(join(frames, 'frame-1.rgb')));
    await writeFile(companionPath, companionBytes + '\n');
    await assert.rejects(verifyArcadePackageDirectory(relocated),
        /Package hash, size or mode mismatch: generated\/resource-companions\.json/);
    const badInput = await setup('Unverified tilemap resource source', generated + '\nlet fakeGenerated = 27\n');
    const badOutput = join(work, 'unverified-tilemap.tar.gz');
    await assert.rejects(packageArcadeProbe({backend: 'source', input: badInput, output: badOutput}),
        /Generated companion differs from pinned MakeCode output/);
    await assert.rejects(lstat(badOutput), {code: 'ENOENT'});
});

test('a relocated Arcade project package preserves prepared legacy gallery sources', async () => {
    const {encodeTileImage} = await import('../../overlay/scratch-gui/src/lib/bw-makecode/tile-assets.js');
    const hero = encodeTileImage({width: 3, height: 2, pixels: [2, 0, 3, 5, 6, 9]});
    const metadata = {namespace: 'art.pack', mimeType: 'image/x-mkcd-f4', dataEncoding: 'base64'};
    const original = {
        'pxt.json': JSON.stringify({name: 'legacy-gallery', files: ['main.ts', 'images.pack.jres', 'art.ts'],
            dependencies: {device: '*'}}),
        'images.pack.jres': JSON.stringify({'*': metadata, hero}, null, 2) + '\n',
        'art.ts': 'namespace art.pack {\r\n' +
            '    //% fixedInstance jres blockIdentity=images._image\r\n' +
            '    export const hero = image.ofBuffer(hex``);\r\n' +
            '}\r\n',
        'main.ts': 'const actor = sprites.create(art.pack.hero, SpriteKind.Player)\n' +
            'actor.setPosition(20, 20)\n' +
            'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { actor.setPosition(7, 8) })\n'
    };
    const setup = async (name, gallery) => {
        const directory = join(work, name);
        await mkdir(directory);
        for (const [file, text] of Object.entries({...original, 'images.pack.jres': gallery})) {
            await writeFile(join(directory, file), text);
        }
        return join(directory, 'pxt.json');
    };
    const build = async name => {
        const input = await setup(name, original['images.pack.jres']);
        const packaged = await packageArcadeProbe({backend: 'source', input, output: join(work, name + '.tar.gz')});
        await rm(dirname(input), {recursive: true});
        return packaged;
    };
    const first = await build('Legacy resource original');
    const second = await build('Legacy resource copy');
    assert.equal(first.sha256, second.sha256);
    const relocated = await extract(first.archivePath, 'relocated legacy resource gallery');
    const manifest = await verifyArcadePackageDirectory(relocated);
    assert.deepEqual(JSON.parse(await readFile(join(relocated, 'source/project.json'), 'utf8')), original);
    assert.equal(manifest.compilerInputs.pxt.execution, 'offline');
    assert.equal(manifest.generated.legacy.path, 'generated/legacy-gallery-sources.json');
    const preparedPath = join(relocated, manifest.generated.legacy.path);
    const prepared = await readFile(preparedPath, 'utf8');
    assert.deepEqual(JSON.parse(prepared), {'art.ts': original['art.ts'].replace('hex``',
        'hex`' + Buffer.from(hero, 'base64').toString('hex') + '`')});
    const frames = join(work, 'Legacy resource gallery frames');
    await mkdir(frames);
    const observations = run(join(relocated, 'arcade-probe'), ['--probe', frames, 'a'], {
        cwd: frames, env: {PATH: '', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    }).trim().split('\n').map(line => JSON.parse(line));
    assert.deepEqual(observations.map(({x, y}) => [x, y]), [[20, 20], [7, 8]]);
    const before = await readFile(join(frames, 'frame-0.rgb'));
    const after = await readFile(join(frames, 'frame-1.rgb'));
    assert.notDeepEqual(before, after);
    // The top-left pixel of the decoded 3×2 image is red in both frames.
    for (const [rgb, x, y] of [[before, 18, 19], [after, 5, 7]]) {
        const offset = (y * 160 + x) * 3;
        assert.deepEqual([...rgb.subarray(offset, offset + 3)], [255, 33, 33]);
    }
    await writeFile(preparedPath, prepared + '\n');
    await assert.rejects(verifyArcadePackageDirectory(relocated),
        /Package hash, size or mode mismatch: generated\/legacy-gallery-sources\.json/);
    const badInput = await setup('Missing legacy resource', JSON.stringify({'*': metadata}));
    const badOutput = join(work, 'missing-legacy-resource.tar.gz');
    await assert.rejects(packageArcadeProbe({backend: 'source', input: badInput, output: badOutput}),
        /missing or ambiguous actual package resource: art\.pack\.hero/);
    await assert.rejects(lstat(badOutput), {code: 'ENOENT'});
});

test('a project is packaged from the program pinned MakeCode compiles unless its lowerer is chosen', async () => {
    const original = {
        'pxt.json': JSON.stringify({name: 'compiled package', files: ['main.ts', 'events.ts'], testFiles: ['test.ts'],
            dependencies: {device: '*'}}),
        'main.ts': 'scene.setBackgroundColor(2)\ncontroller.A.onEvent(ControllerButtonEvent.Pressed, () => { recolor() })\n',
        'events.ts': '// The first line stays a comment.\r\nfunction recolor() {\r\n    scene.setBackgroundColor(7)\r\n}\r\n',
        'test.ts': 'let packagedTest = 1\n'
    };
    const build = async (name, options) => {
        const directory = join(work, name);
        await mkdir(directory);
        for (const [file, text] of Object.entries(original)) await writeFile(join(directory, file), text);
        const packaged = await packageArcadeProbe({input: join(directory, 'pxt.json'), output: join(work, name + '.tar.gz'), ...options});
        await rm(directory, {recursive: true});
        return packaged;
    };
    const first = await build('compiled project', {});
    const second = await build('same compiled project elsewhere', {backend: 'compiled'});
    assert.equal(first.fallback, undefined);
    assert.equal(first.sha256, second.sha256);
    const relocated = await extract(first.archivePath, 'relocated compiled project');
    const manifest = await verifyArcadePackageDirectory(relocated);
    assert.equal(manifest.backend, 'compiled');
    assert.deepEqual(manifest.compilerInputs.files.map(item => item.path), compiledCompilerPaths);
    assert.deepEqual(JSON.parse(await readFile(join(relocated, 'source/project.json'), 'utf8')), original);
    assert.match(await readFile(join(relocated, 'generated/makecode-licenses.txt'), 'utf8'), /Copyright \(c\) Microsoft Corporation/);
    const generated = await readFile(join(relocated, 'generated/game.c'), 'utf8');
    assert.match(generated, /^\/\/ from 2 "events\.ts"\nstatic Frame \*fn_recolor/m);
    assert.doesNotMatch(generated, /pxt_modules/);
    const frames = join(work, 'compiled project frames');
    await mkdir(frames);
    run(join(relocated, 'arcade-probe'), ['--probe', frames, 'a', 'wait=100'], {
        cwd: frames, env: {PATH: '', HOME: frames, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    });
    assert.deepEqual([...(await readFile(join(frames, 'frame-2.rgb'))).subarray(0, 3)], [120, 220, 82]);
    const manifestPath = join(relocated, 'manifest.json');
    for (const change of [value => { value.backend = 'source'; }, value => { delete value.backend; },
        value => { delete value.compilerInputs.pxt; }, value => { value.generated.program.sha256 = ''; },
        value => { value.generated.licences.sha256 = '0'.repeat(64); }]) {
        const changed = structuredClone(manifest);
        change(changed);
        await writeFile(manifestPath, JSON.stringify(changed, null, 2) + '\n');
        await assert.rejects(verifyArcadePackageDirectory(relocated), /backend|binding is invalid/);
    }
});

test('a project MakeCode rejects is packaged by the source lowerer only when no backend is named', async () => {
    const directory = join(work, 'project MakeCode rejects');
    const input = join(directory, 'pxt.json');
    await mkdir(directory);
    await writeFile(input, JSON.stringify({name: 'rejected', files: ['main.ts'], dependencies: {device: '*'}}));
    await writeFile(join(directory, 'main.ts'), 'let unused: string = 3\nscene.setBackgroundColor(3)');
    const refused = join(work, 'rejected-compiled.tar.gz');
    await assert.rejects(packageArcadeProbe({input, output: refused, backend: 'compiled'}), /Pinned PXT rejects this project:\nmain\.ts:1:/);
    await assert.rejects(lstat(refused), {code: 'ENOENT'});
    const packaged = await packageArcadeProbe({input, output: join(work, 'rejected-source.tar.gz')});
    assert.equal(packaged.manifest.backend, 'source');
    assert.match(packaged.fallback, /^Pinned PXT rejects this project:\nmain\.ts:1:/);
    await assert.rejects(packageArcadeProbe({input, output: refused, backend: 'other'}), /Choose the compiled or the source backend/);
});

test('a single source file is packaged from the program pinned MakeCode compiles unless MakeCode rejects it', async () => {
    const input = join(work, 'single source.ts');
    await writeFile(input, 'scene.setBackgroundColor(3)\n');
    const accepted = await packageArcadeProbe({input, output: join(work, 'single-compiled.tar.gz')});
    assert.deepEqual([accepted.manifest.backend, accepted.manifest.source.path, accepted.fallback], ['compiled', 'source/game.ts', undefined]);
    await writeFile(input, 'let unused: string = 3\nscene.setBackgroundColor(3)\n');
    const rejected = await packageArcadeProbe({input, output: join(work, 'single-source.tar.gz')});
    assert.equal(rejected.manifest.backend, 'source');
    assert.match(rejected.fallback, /^Pinned PXT rejects this project:\nmain\.ts:1:/);
});

test('a project may list a file twice and use spaces or a leading dot in a name, but not leave its directory', () => {
    const names = files => compiledProjectFiles(JSON.stringify({files}));
    assert.deepEqual(names(['main.ts', 'docs/Audio FX/play.md', 'docs/.ts', 'main.ts']),
        ['docs/.ts', 'docs/Audio FX/play.md', 'main.ts', 'pxt.json']);
    for (const name of ['../main.ts', 'docs/../../x.ts', './x.ts', '/x.ts', 'docs//x.ts', 'x.ts ', ' x.ts', 'x\n.ts', 'x".ts', 'x\\y.ts', '', 3]) {
        assert.throws(() => names(['main.ts', name]), /relative project file names/, JSON.stringify(name));
    }
});

test('Arcade project packaging refuses files outside the project', async () => {
    const directory = join(work, 'invalid Arcade project');
    const manifest = join(directory, 'pxt.json');
    const output = join(work, 'invalid-project.tar.gz');
    await mkdir(directory);
    await writeFile(manifest, JSON.stringify({files: ['main.ts']}));
    const outside = join(work, 'outside.ts');
    await writeFile(outside, 'scene.setBackgroundColor(2)');
    await symlink(outside, join(directory, 'main.ts'));
    await assert.rejects(packageArcadeProbe({input: manifest, output}), /main\.ts must stay under the project directory/);
    await assert.rejects(lstat(output), {code: 'ENOENT'});
});

test('identical input bytes and tools produce identical archive bytes across input and output paths', async () => {
    const alternateInput = join(work, 'same content with a different name.ts');
    await writeFile(alternateInput, source);
    const result = await packageArcadeProbe({backend: 'source', input: alternateInput, output: join(work, 'reproduced.tar.gz')});
    assert.equal(result.sha256, built.sha256);
    assert.deepEqual(await readFile(result.archivePath), originalBytes);
    const paths = run('tar', ['-tzf', result.archivePath]).trim().split('\n');
    assert.ok(paths.every(path => path.startsWith('arcade-app/') && !path.includes('../')));
    assert.equal(new Set(paths).size, paths.length);
    assert.ok(!JSON.stringify(result.manifest).includes(work), 'The manifest must not leak private staging paths.');
});

test('ambient tar options cannot silently remove the executable from a successful package', async () => {
    const previous = process.env.TAR_OPTIONS;
    let result;
    try {
        process.env.TAR_OPTIONS = '--exclude=arcade-app/arcade-probe';
        result = await packageArcadeProbe({backend: 'source', input: fixture, output: join(work, 'ambient-tar-options.tar.gz')});
    } finally {
        if (previous === undefined) delete process.env.TAR_OPTIONS;
        else process.env.TAR_OPTIONS = previous;
    }
    assert.deepEqual(await readFile(result.archivePath), originalBytes);
    await verifyArcadePackageDirectory(await extract(result.archivePath, 'tar option extraction'));
});

test('the runtime record names the real SDL dependency and its observed loader closure', async () => {
    const dependencies = await inspectLinuxDependencies(join(app, 'arcade-probe'));
    assert.equal(dependencies.format, 'elf');
    assert.equal(dependencies.architecture, 'x86_64');
    assert.ok(dependencies.directDependencies.includes('libSDL2-2.0.so.0'));
    assert.ok(dependencies.systemLibraries.some(library => library.soname === 'libSDL2-2.0.so.0'));
    assert.ok(dependencies.systemLibraries.every(library => /^[0-9a-f]{64}$/.test(library.sha256) && library.bytes > 0));
    assert.equal(dependencies.optionalDynamicModules, 'not-inventoried');
    assert.doesNotMatch(JSON.stringify(dependencies), /lib(?:node|python|v8|webkit)/i);
    const {flags, libraries} = compilerConfig();
    const recorded = built.manifest.buildInputs.arguments.map(arg => arg.replaceAll('$RUNTIME', hostDirectory)
        .replaceAll('$SDL_PREFIX', process.env.BW_ARCADE_PROBE_SDL_PREFIX || ''));
    assert.deepEqual(recorded, [...flags, 'generated/game.c', 'runtime/host.c', ...libraries, '-lm', '-o', 'arcade-probe']);
    assert.ok(built.manifest.buildInputs.headers.some(header => header.name === 'SDL.h'));
    assert.match(built.manifest.buildInputs.sdlHeaders.version, /^2\.\d+\.\d+$/);
    assert.match(built.manifest.buildInputs.linker.sha256, /^[0-9a-f]{64}$/);
    assert.match(built.manifest.buildInputs.assembler.sha256, /^[0-9a-f]{64}$/);
});

test('packaging refuses unsupported source without publishing an archive or retaining staging files', async () => {
    const input = join(work, 'unsupported.ts');
    const output = join(work, 'must-not-exist.tar.gz');
    await writeFile(input, source.replace('cursor.x += 8', 'control.pauseUntil(() => true)'));
    const before = (await readdir(work)).sort();
    await assert.rejects(packageArcadeProbe({input, output}), /(?:game|unsupported)\.ts:12:5 .*outside|callback can move/i);
    await assert.rejects(lstat(output), {code: 'ENOENT'});
    assert.deepEqual((await readdir(work)).sort(), before);
});

test('an existing destination is preserved and cannot be overwritten by packaging', async () => {
    const input = join(work, 'repeat.ts');
    await writeFile(input, source);
    await assert.rejects(packageArcadeProbe({input, output: built.archivePath}), /exist|overwrite/i);
    assert.deepEqual(await readFile(built.archivePath), originalBytes);
});

async function mutatedCopy (name, mutate) {
    const copy = join(work, name);
    await cp(app, copy, {recursive: true});
    await mutate(copy);
    return copy;
}

test('package verification rejects corrupt source and executable bytes', async () => {
    for (const file of ['source/game.ts', 'arcade-probe']) {
        const copy = await mutatedCopy(`corrupt-${basename(file)}`, async directory => {
            const path = join(directory, file);
            const bytes = await readFile(path);
            bytes[bytes.length - 1] ^= 1;
            await writeFile(path, bytes);
        });
        await assert.rejects(verifyArcadePackageDirectory(copy), /digest|hash|sha256|integrity/i);
    }
});

test('package verification rejects changed permissions, symlink payloads and unlisted files', async () => {
    const mode = await mutatedCopy('wrong-mode', directory => chmod(join(directory, 'arcade-probe'), 0o644));
    await assert.rejects(verifyArcadePackageDirectory(mode), /mode|permission/i);
    const linked = await mutatedCopy('symlink-payload', async directory => {
        await rm(join(directory, 'source/game.ts'));
        await symlink(join(app, 'source/game.ts'), join(directory, 'source/game.ts'));
    });
    await assert.rejects(verifyArcadePackageDirectory(linked), /symlink|regular file/i);
    const extra = await mutatedCopy('extra-payload', directory => writeFile(join(directory, 'unlisted.txt'), 'extra'));
    await assert.rejects(verifyArcadePackageDirectory(extra), /unlisted|unexpected|inventory|file list|fixed payload/i);
});

test('a concurrent publisher cannot replace the first completed archive', async () => {
    const output = join(work, 'concurrent.tar.gz');
    const attempts = await Promise.allSettled([
        packageArcadeProbe({backend: 'source', input: fixture, output}),
        packageArcadeProbe({backend: 'source', input: fixture, output})
    ]);
    assert.equal(attempts.filter(result => result.status === 'fulfilled').length, 1,
        attempts.map(result => result.status === 'fulfilled' ? 'published' :
            `refused: ${result.reason.message}`).join('\n'));
    const refusal = attempts.find(result => result.status === 'rejected');
    assert.match(refusal.reason.message, /exist|overwrite/i);
    assert.deepEqual(await readFile(output), originalBytes);
    assert.ok(!(await readdir(work)).some(name => name.startsWith('.arcade-package-')));
});

test('verification rejects source-record mismatch and fabricated compatibility summaries', async () => {
    const mutations = [
        ['source-binding', manifest => { manifest.source.sha256 = '0'.repeat(64); }],
        ['elf-glibc', manifest => { manifest.runtime.glibcVersionFromElf = '0.1'; }],
        ['closure-glibc', manifest => { manifest.runtime.observedClosureGlibcVersion = '0.1'; }]
    ];
    for (const [name, mutate] of mutations) {
        const copy = await mutatedCopy(name, async directory => {
            const path = join(directory, 'manifest.json');
            const manifest = JSON.parse(await readFile(path, 'utf8'));
            mutate(manifest);
            await writeFile(path, JSON.stringify(manifest));
        });
        await assert.rejects(verifyArcadePackageDirectory(copy), /binding|GLIBC|compatibility|version|inventory/i);
    }
});

test('the observed runtime closure cannot omit required transitive libraries', async () => {
    const copy = await mutatedCopy('omitted-transitive-runtime', async directory => {
        const path = join(directory, 'manifest.json');
        const manifest = JSON.parse(await readFile(path, 'utf8'));
        const direct = new Set([...manifest.runtime.directDependencies, basename(manifest.runtime.interpreter)]);
        assert.ok(manifest.runtime.systemLibraries.some(library => !direct.has(library.soname)));
        manifest.runtime.systemLibraries = manifest.runtime.systemLibraries.filter(library => direct.has(library.soname));
        await writeFile(path, JSON.stringify(manifest));
    });
    await assert.rejects(verifyArcadePackageDirectory(copy), /closure|incomplete|dependency|version|GLIBC/i);
});

test('wrong-CPU and non-ELF artifacts fail structural inspection', async () => {
    const bytes = await readFile(join(app, 'arcade-probe'));
    // e_machine = EM_AARCH64. The ELF is still long enough and well-formed
    // enough to pass a four-byte magic check, but cannot be an x86-64 package.
    bytes.writeUInt16LE(183, 18);
    const wrong = join(work, 'wrong-cpu');
    await writeFile(wrong, bytes, {mode: 0o755});
    await assert.rejects(inspectLinuxDependencies(wrong), /x86|architecture|machine/i);
    const fake = join(work, 'fake-elf');
    await writeFile(fake, Buffer.from([0x7f, 0x45, 0x4c, 0x46]), {mode: 0o755});
    await assert.rejects(inspectLinuxDependencies(fake), /ELF|header|truncat|readelf/i);
});

test('an ELF with an unresolved required library is refused before packaging', async () => {
    const bytes = await readFile(join(app, 'arcade-probe'));
    const original = Buffer.from('libSDL2-2.0.so.0\0');
    const offset = bytes.indexOf(original);
    assert.ok(offset > 0, 'Actual ELF must carry its SDL DT_NEEDED string.');
    Buffer.from('libBAD2-2.0.so.0\0').copy(bytes, offset);
    const missing = join(work, 'missing-library');
    await writeFile(missing, bytes, {mode: 0o755});
    await assert.rejects(inspectLinuxDependencies(missing), /not found|missing|unresolved/i);
});

async function reachedInputs (entries) {
    const probe = join(root, 'scripts/probes/arcade-linux-aot');
    const reached = new Set();
    const queue = [...entries];
    for (const path of queue) {
        if (reached.has(path)) continue;
        reached.add(path);
        const text = await readFile(join(probe, path), 'utf8');
        const pattern = /\.[ch]$|\.inc$/.test(path) ? /^#include "([^"]+)"/gm :
            /^(?:import|export)\b[^;]*?\bfrom\s+'(\.[^']+)';|new URL\('((?:\.\/)?[\w-]+\.\w+)', import\.meta\.url\)/gm;
        for (const [, name, data] of text.matchAll(pattern)) {
            queue.push(relative(probe, join(probe, dirname(path), name ?? data)));
        }
    }
    return [...reached].sort();
}

test('the recorded compiler inputs are every module and data file each backend reads', async () => {
    // The licence texts of two runtime files travel in the package beside them.
    assert.deepEqual(await reachedInputs(['package.mjs', 'build.mjs', 'lower.mjs', 'host.c']),
        compilerPaths.filter(path => !path.endsWith('.LICENSE')));
    assert.deepEqual(built.manifest.compilerInputs.files.map(item => item.path), compilerPaths);
    const compiled = await reachedInputs(['package.mjs', 'project.mjs', 'compiled/package.mjs',
        ...['core', 'host', 'images', 'input', 'media'].map(name => `compiled/${name}.c`)]);
    // PXT's own glue is recorded with the pinned PXT inputs.
    assert.deepEqual(compiled.filter(path => !path.startsWith('../../lib/')), compiledCompilerPaths);
});

test('the public package CLI returns a real archive and rejects invalid arguments', async () => {
    const cli = join(root, 'scripts/probes/arcade-linux-aot/package.mjs');
    const output = join(work, 'cli result.tar.gz');
    const result = JSON.parse(run(process.execPath, [cli, fixture, output, '--backend=source'], {cwd: work}));
    assert.equal(resolve(result.archivePath), output);
    assert.equal(result.sha256, sha256(await readFile(output)));
    await verifyArcadePackageDirectory(await extract(output, 'cli extraction with spaces'));
    const refused = spawnSync(process.execPath, [cli], {encoding: 'utf8', timeout: 30000});
    assert.notEqual(refused.status, 0);
    assert.match(refused.stderr, /usage/i);
});

async function isolateCompiler (isolated) {
    const probePath = 'scripts/probes/arcade-linux-aot';
    const projectAssets = 'overlay/scratch-gui/src/lib/bw-makecode';
    const gui = 'packages/scratch-gui';
    const requireGui = createRequire(join(root, gui, 'package.json'));
    const typescript = dirname(dirname(requireGui.resolve('typescript')));
    await mkdir(join(isolated, gui, 'node_modules'), {recursive: true});
    await symlink(typescript, join(isolated, gui, 'node_modules/typescript'), 'dir');
    await copyFile(join(root, gui, 'package.json'), join(isolated, gui, 'package.json'));
    for (const dir of [probePath, projectAssets]) {
        const destination = join(isolated, dir);
        await mkdir(dirname(destination), {recursive: true});
        await cp(join(root, dir), destination, {recursive: true});
    }
    for (const file of ['overlay/scratch-gui/src/lib/raw-mirror.js', 'LICENSE']) await copyFile(join(root, file), join(isolated, file));
    return join(isolated, probePath);
}

test('a long-lived builder refuses changed compiler modules instead of misattributing cached code', async () => {
    const isolated = join(work, 'isolated compiler checkout');
    const probe = await isolateCompiler(isolated);
    const script = `
        import assert from 'node:assert/strict';
        import {appendFile, lstat, readFile, writeFile} from 'node:fs/promises';
        import {join} from 'node:path';
        import {pathToFileURL} from 'node:url';
        const [probe, output] = process.argv.slice(1);
        const {packageArcadeProbe} = await import(pathToFileURL(join(probe, 'package.mjs')));
        const input = join(probe, 'game.ts');
        await packageArcadeProbe({backend: 'source', input, output: join(output, 'before-module-edit.tar.gz')});
        for (const module of ['lower.mjs', 'lower-tilemap.mjs']) {
            const filename = join(probe, module);
            const original = await readFile(filename);
            await appendFile(filename, '\\n// Changed compiler revision.\\n');
            const rejected = join(output, 'stale-' + module + '-must-not-publish.tar.gz');
            await assert.rejects(packageArcadeProbe({backend: 'source', input, output: rejected}), /changed.*(?:loading|process)|compiler.*changed/i,
                'Every executed lowering module must be bound to the recorded compiler revision: ' + module);
            await assert.rejects(lstat(rejected), {code: 'ENOENT'});
            await writeFile(filename, original);
        }
    `;
    run(process.execPath, ['--input-type=module', '-e', script, probe, work]);
});

test('compiler imports cached before the package API cannot be attributed to newer files', async () => {
    const isolated = join(work, 'compiler cached before package import');
    const probe = await isolateCompiler(isolated);
    const script = `
        import assert from 'node:assert/strict';
        import {lstat, readFile, readdir, writeFile} from 'node:fs/promises';
        import {join} from 'node:path';
        import {pathToFileURL} from 'node:url';
        const [probe, outputDirectory] = process.argv.slice(1);
        await import(pathToFileURL(join(probe, 'lower.mjs')));
        const compilerPath = join(probe, 'lower.mjs');
        const original = await readFile(compilerPath, 'utf8');
        const entry = "export function lowerArcadeProbe (source, filename = 'game.ts', projectFiles = null) {";
        assert.ok(original.includes(entry), 'Mutation must reach the real lowerer.');
        await writeFile(compilerPath, original.replace(entry,
            entry + " throw new Error('NEW_COMPILER_REVISION_MUST_EXECUTE');"));
        const {packageArcadeProbe} = await import(pathToFileURL(join(probe, 'package.mjs')));
        const output = join(outputDirectory, 'preloaded-compiler-must-not-publish.tar.gz');
        const before = (await readdir(outputDirectory)).sort();
        await assert.rejects(packageArcadeProbe({backend: 'source', input: join(probe, 'game.ts'), output}),
            /NEW_COMPILER_REVISION_MUST_EXECUTE/);
        await assert.rejects(lstat(output), {code: 'ENOENT'});
        assert.deepEqual((await readdir(outputDirectory)).sort(), before);
    `;
    run(process.execPath, ['--input-type=module', '-e', script, probe, work]);
});

test('the packaging worker does not use a caller\'s cached CommonJS TypeScript parser', async () => {
    const script = `
        import assert from 'node:assert/strict';
        import {createRequire} from 'node:module';
        import {join} from 'node:path';
        import {pathToFileURL} from 'node:url';
        const [root, input, output, expectedDigest] = process.argv.slice(1);
        const requireGui = createRequire(join(root, 'packages/scratch-gui/package.json'));
        const parserPath = requireGui.resolve('typescript');
        const parser = requireGui(parserPath);
        requireGui.cache[parserPath].exports = {...parser, createSourceFile () {
            throw new Error('CALLER_CACHED_PARSER_MUST_NOT_EXECUTE');
        }};
        const {packageArcadeProbe} = await import(pathToFileURL(
            join(root, 'scripts/probes/arcade-linux-aot/package.mjs')));
        const result = await packageArcadeProbe({backend: 'source', input, output});
        assert.equal(result.sha256, expectedDigest);
    `;
    const output = join(work, 'isolated parser.tar.gz');
    run(process.execPath, ['--input-type=module', '-e', script, root, fixture, output, built.sha256]);
    assert.deepEqual(await readFile(output), originalBytes);
    await verifyArcadePackageDirectory(await extract(output, 'isolated parser extraction'));
});
