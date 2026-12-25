// Linux Arcade AOT probe cases that need the synced MakeCode runtime
// (packages/scratch-gui/static/makecode) and, for project companions, the
// integrated GUI that pxt-node compiles in. They run in Build's unit shards,
// which have both. The Linux Arcade AOT package job runs only
// arcade-linux-aot-probe.test.mjs and refuses skips, and it has neither.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {parseTileAssetEntries} from '../overlay/scratch-gui/src/lib/bw-makecode/tile-assets.js';
import {lowerArcadeProbe} from '../scripts/probes/arcade-linux-aot/lower.mjs';
import {arcadeProjectAssetLookup, readArcadeProbeProject} from '../scripts/probes/arcade-linux-aot/project.mjs';

test('Arcade projects honor the active editor when both Python and TypeScript are present', async () => {
    const arcade = {
        'main.ts': 'scene.setBackgroundColor(8)',
        'main.py': [
            'def on_a_pressed():',
            '    scene.set_background_color(7)',
            '',
            'scene.set_background_color(2)',
            'controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)'
        ].join('\n')
    };
    const read = (preferredEditor, files = ['main.py', 'main.ts']) => {
        const manifest = JSON.stringify({name: 'python-colors', dependencies: {device: '*'}, preferredEditor, files});
        return readArcadeProbeProject('pxt.json', path => path === 'pxt.json' ? manifest : arcade[path]);
    };
    for (const editor of ['blocksprj', 'tsprj']) {
        const original = await read(editor);
        assert.equal(original['main.ts'], arcade['main.ts']);
        assert.equal(original['main.py'], arcade['main.py']);
    }
    await assert.rejects(read(undefined), /Unsupported Linux Arcade project file "main.py"/);
    const compiled = await read('pyprj');
    assert.equal(compiled['main.py'], arcade['main.py']);
    assert.match(compiled['main.ts'], /scene.setBackgroundColor\(2\)/);
    assert.doesNotMatch(compiled['main.ts'], /scene.setBackgroundColor\(8\)/);
    assert.match(compiled['main.ts'], /function on_a_pressed\(/);
    const c = lowerArcadeProbe(compiled['main.ts'], 'main.ts', compiled);
    assert.match(c, /arcade_a\(void\) \{[\s\S]*?#line 2 "main.py"\s+game_background\(7\)/);
    const pythonOnly = await read('pyprj', ['main.py']);
    assert.equal(pythonOnly['main.ts'], compiled['main.ts']);
    const recursive = compiled['main.ts'].replace('scene.setBackgroundColor(7)', 'on_a_pressed()');
    assert.throws(() => lowerArcadeProbe(recursive), /synchronous Pressed callback/);
    arcade['main.py'] = '\n';
    const blank = await read('pyprj');
    assert.equal(blank['main.ts'], '');
    assert.doesNotMatch(lowerArcadeProbe(blank['main.ts'], 'main.ts', blank), /game_background\(8\)/);
});

test('Arcade legacy empty tilemap factories cannot change a map the program selects', async () => {
    const path = new URL('../scripts/probes/arcade-linux-aot/project-tilemaps/tilemap.g.jres', import.meta.url);
    const gallery = JSON.parse(await readFile(path, 'utf8'));
    const template = gallery.levelB;
    gallery.unused = {...template, id: 'unused', displayName: 'Unused legacy map', tileset: [],
        data: Buffer.from('00' + Buffer.from(template.data, 'base64').toString('utf8').slice(2)).toString('base64')};
    const source = 'tiles.setCurrentTilemap(tilemap\`Annex\`)';
    const config = {name: 'legacy-map', dependencies: {device: '*'}, files: ['main.ts', 'tilemap.g.jres']};
    const input = {'main.ts': source, 'tilemap.g.jres': JSON.stringify(gallery), 'pxt.json': JSON.stringify(config)};
    const {resolveProjectInputs} = await import('../scripts/lib/pxt-node.mjs');
    const {generatedRootFiles} = await resolveProjectInputs('arcade', input);
    const canonical = generatedRootFiles['tilemap.g.ts'];
    const saved = canonical.replace('[], TileScale.Sixteen', '[], -Infinity');
    assert.notEqual(saved, canonical);
    const files = {...input, 'tilemap.g.ts': saved,
        'pxt.json': JSON.stringify({...config, files: [...config.files, 'tilemap.g.ts']})};
    const project = await readArcadeProbeProject('pxt.json', path => files[path]);
    assert.match(lowerArcadeProbe(source, 'main.ts', project), /game_set_fresh_tilemap/);
    for (const name of ['Unused legacy map', 'unused']) {
        assert.throws(() => lowerArcadeProbe(source.replace('Annex', name), 'main.ts', project),
            /nonfinite scale in its saved factory/);
    }
    const changed = saved.replace('[], -Infinity', '[], TileScale.Four');
    await assert.rejects(readArcadeProbeProject('pxt.json', path => path === 'tilemap.g.ts' ? changed : files[path]),
        /Generated companion differs from pinned MakeCode output/);
});

test('Arcade 1.2.9 tilemap companions preserve map cells, artwork, code and lookup scope', async () => {
    const folder = new URL('../scripts/probes/arcade-linux-aot/project-tilemaps/', import.meta.url);
    const gallery = await readFile(new URL('tilemap.g.jres', folder), 'utf8');
    const source = (await readFile(new URL('main.ts', folder), 'utf8')).replace('assets.tile`Open gate`', 'myTiles.opened');
    const config = {name: 'legacy-map', dependencies: {device: '*'}, files: ['main.ts', 'tilemap.g.jres']};
    const input = {'main.ts': source, 'tilemap.g.jres': gallery, 'pxt.json': JSON.stringify(config)};
    const {resolveProjectInputs} = await import('../scripts/lib/pxt-node.mjs');
    const {generatedRootFiles} = await resolveProjectInputs('arcade', input);
    const canonical = generatedRootFiles['tilemap.g.ts'];
    const currentWithoutTileFactory = canonical.replace(
        /\n    helpers\._registerFactory\("tile", function\(name: string\) \{[\s\S]*?\n    \}\)\n/, '');
    const legacy = currentWithoutTileFactory.replace('helpers._registerFactory("tilemap", ', 'helpers.registerTilemapFactory(')
        .replace(/(, TileScale\.Sixteen\));/g, '$1');
    assert.match(legacy, /helpers\.registerTilemapFactory/);
    assert.doesNotMatch(legacy, /helpers\._registerFactory\("tile",/);
    const files = {...input, 'tilemap.g.ts': legacy,
        'pxt.json': JSON.stringify({...config, files: [...config.files, 'tilemap.g.ts']})};
    const readProject = saved => readArcadeProbeProject('pxt.json', key => key === 'tilemap.g.ts' ? saved : files[key]);
    const currentProject = await readProject(canonical);
    const legacyProject = await readProject(legacy);
    const lower = (program, project) => lowerArcadeProbe(program, 'main.ts', project);
    const gameplay = project => lower(source, project).replace(/^const char arcade_score_id.*$/m, '');
    assert.equal(gameplay(legacyProject), gameplay(currentProject));
    const taggedLookup = source.replace('myTiles.opened', 'assets.tile`Open gate`');
    assert.match(lower(taggedLookup, currentProject), /game_set_tile\(/);
    assert.throws(() => lower(taggedLookup, legacyProject), /Unknown Arcade project tile “Open gate”/);
    for (const [label, changed] of [
        ['map cells', legacy.replace(/(tiles\.createTilemap\(hex`[\da-f]{8})([\da-f])/,
            (_, start, digit) => start + (digit === '0' ? '1' : '0'))],
        ['wall artwork', legacy.replace(/(, img`\s*)([.1])/, (_, start, pixel) => start + (pixel === '.' ? '1' : '.'))],
        ['tile table', legacy.replace(/(\[myTiles\.)clear/, '$1opened')],
        ['scale', legacy.replace('TileScale.Sixteen', 'TileScale.Four')],
        ['executable statement', legacy.replace('return null;', 'game.reset(); return null;')],
        ['tile declaration', legacy.replace('image.ofBuffer(hex``)', 'image.ofBuffer(hex`00`)')]
    ]) {
        assert.notEqual(changed, legacy, label);
        await assert.rejects(readProject(changed), /Generated companion differs from pinned MakeCode output/, label);
    }
    await assert.rejects(readProject(currentWithoutTileFactory), /Generated companion differs from pinned MakeCode output/);
});

test('an older Arcade tilemap companion also registers its tiles as images', async () => {
    const gallery = await readFile(new URL('../scripts/probes/arcade-linux-aot/project-tilemaps/tilemap.g.jres', import.meta.url), 'utf8');
    const entries = JSON.parse(gallery), tiles = parseTileAssetEntries(gallery);
    const {key, tile} = tiles.find(item => entries[item.key].displayName && item.tile.pixels.some(Boolean));
    const label = entries[key].displayName;
    const config = {name: 'older-tiles', dependencies: {device: '*'}, files: ['main.ts', 'tilemap.g.jres']};
    const input = {'main.ts': `sprites.create(assets.image\`${label}\`)`, 'tilemap.g.jres': gallery, 'pxt.json': JSON.stringify(config)};
    const {resolveProjectInputs} = await import('../scripts/lib/pxt-node.mjs');
    const canonical = (await resolveProjectInputs('arcade', input)).generatedRootFiles['tilemap.g.ts'];
    const factory = (kind, body) => `helpers._registerFactory("${kind}", function(name: string) {
    switch(helpers.stringTrim(name)) {
${body}
    }
    return null;
})
`;
    const images = tiles.map(({key: id, tile: {width, pixels}}) => {
        const names = [...new Set([entries[id].id ?? id, entries[id].displayName].filter(Boolean))];
        const rows = Array.from({length: pixels.length / width}, (_, row) =>
            Array.from(pixels.slice(row * width, (row + 1) * width), pixel => pixel ? pixel.toString(16) : '.').join(' '));
        return `${names.map(name => `case "${name}":`).join('\n')}return img\`\n${rows.join('\n')}\n\`;`;
    }).join('\n');
    const older = `namespace myImages {
${factory('image', images)}${factory('animation', '')}${factory('song', '')}}
${canonical}`;
    const files = {...input, 'pxt.json': JSON.stringify({...config, files: [...config.files, 'tilemap.g.ts']})};
    const read = saved => readArcadeProbeProject('pxt.json', path => path === 'tilemap.g.ts' ? saved : files[path]);
    assert.deepEqual(arcadeProjectAssetLookup(await read(older)).lookup('image', label), tile);
    assert.equal(arcadeProjectAssetLookup(await read(canonical)).lookup('image', label) ?? null, null);
    const changed = older.replace(`case "${label}":`, 'case "Other":');
    assert.notEqual(changed, older);
    await assert.rejects(read(changed), /Generated companion differs from pinned MakeCode output/);
});

test('Arcade tile writes ignore an image-only tile name after evaluating the location', async () => {
    const gallery = await readFile(new URL('../scripts/probes/arcade-linux-aot/project-images/images.g.jres',
        import.meta.url), 'utf8');
    const original = 'tiles.setTileAt(tiles.getTileLocation(randint(0, 3), 0), assets.tile`Scout ship`)';
    const project = {'main.ts': original, 'images.g.jres': gallery};
    const lower = source => lowerArcadeProbe(source, 'main.ts', project);
    const code = lower(original);
    assert.match(code, /\(void\).*game_.*rand/);
    assert.doesNotMatch(code, /game_set_tile\(/);
    assert.throws(() => lower(original.replace('Scout ship', 'Missing asset')), /Unknown Arcade project tile/);
    assert.throws(() => lower('let marker = sprites.create(assets.tile`Scout ship`)'), /Unknown Arcade project tile/);
});

test('Arcade lowers literal and preset movement paths and stops paths independently', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
let duration = 400
music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
animation.runMovementAnimation(marker, "M 10 20 h 15 q 4 -8 12 0 t 12 0 z", duration, true)
animation.stopAnimation(animation.AnimationTypes.MovementAnimation, marker)
animation.runMovementAnimation(marker, animation.animationPresets(animation.bobbing), 180)
animation.stopAnimation(animation.AnimationTypes.All, marker)
`;
    const c = lowerArcadeProbe(source, 'modal-movement.ts');
    assert.match(c, /\{'H', true, \{15\}\}/);
    assert.match(c, /\{'C', true, \{0, -20, 0, 20, 0, 0\}\}/);
    assert.match(c, /game_start_movement_animation\(0, arcade_movement_0, 5, [^,]+, true\)/);
    assert.match(c, /game_stop_image_animation\(0\); game_stop_movement_animation\(0\);/);
    assert.match(c, /game_start_startup_script\(arcade_startup_script_0_step, NULL, arcade_resume_start_0, true\)/);
    const withArc = lowerArcadeProbe(source.replace('t 12 0', 'a 1 1 0 0 0 2 2 t 12 0'));
    assert.match(withArc, /\{'A', true, \{1, 1, 0, 0, 0, 2, 2\}\}/);
    assert.throws(() => lowerArcadeProbe(source.replace('h 15', 'A 1 1 0 0 0 2')), /requires 7 finite coordinates/);
    assert.throws(() => lowerArcadeProbe(source.replace('h 15', 'h')), /requires 1 finite coordinates/);
    assert.throws(() => lowerArcadeProbe(source.replace('h 15', 's 1 2 3 4')), /needs a preceding curve/);
});
