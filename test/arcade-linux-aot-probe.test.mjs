// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdir, mkdtemp, readFile, rm, symlink, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';
import {lowerArcadeProbe, lowerArcadeProbeResult} from '../scripts/probes/arcade-linux-aot/lower.mjs';
import {ARCADE_TILEMAPS_SPEC, readArcadeProbeProject} from '../scripts/probes/arcade-linux-aot/project.mjs';
import {encodeAnimationJres} from '../overlay/scratch-gui/src/lib/bw-makecode/animation-jres.js';

const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/game.ts', import.meta.url), 'utf8');

test('the Arcade probe lowers the authored image, position, movement and tone to C', () => {
    const c = lowerArcadeProbe(source);
    assert.match(c, /pixels\[\] = \{0, 2, 2, 0, 2, 5, 5, 2,/);
    assert.match(c, /game_position\(0, 30, 60\)/);
    assert.match(c, /arcade_right\(void\) \{[\s\S]*?game_move\(0, 8, 0\);/);
    assert.match(c, /arcade_left\(void\) \{[\s\S]*?game_move\(0, -8, 0\);/);
    assert.match(c, /arcade_a\(void\) \{[\s\S]*?game_move\(0, 0, -8\);[\s\S]*?game_tone\(440, 80\);/);
    const changed = lowerArcadeProbe(source.replace('cursor.x += 8', 'cursor.x += 13').replace('440, 80', '660, 45'));
    assert.match(changed, /game_move\(0, 13, 0\)/);
    assert.match(changed, /game_tone\(660, 45\)/);
    assert.equal(lowerArcadeProbe(source), c);
});

test('Arcade startup loop locals lower before entering a procedure', () => {
    const source = `
for (let column = 0; column < 3; column++) {
    const value = column + 1
    info.setScore(value)
}
`;
    assert.match(lowerArcadeProbe(source), /game_info_set/);
});

test('the Arcade corpus screen keeps source-specific score IDs out of empty-program counts', async t => {
    const directory = await mkdtemp(join(tmpdir(), 'arcade-corpus-empty-program-'));
    t.after(() => rm(directory, {recursive: true, force: true}));
    await writeFile(join(directory, 'empty.ts'), '// A project comment changes its score ID');
    await writeFile(join(directory, 'game.ts'), 'info.setScore(7)');
    const manifest = join(directory, 'manifest.json'), output = join(directory, 'report.json');
    await writeFile(manifest, JSON.stringify({entries: ['empty.ts', 'game.ts'].map(file => ({file, target: 'arcade'}))}));
    const audit = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/audit-corpus.mjs', import.meta.url));
    execFileSync(process.execPath, [audit, manifest, output, '--screen'], {stdio: 'pipe'});
    const report = JSON.parse(await readFile(output, 'utf8'));
    assert.deepEqual(report.native, {'empty-program': 1, lowered: 1});
});

test('corpus comparison separates new runs, lost runs, frame changes and first blockers', async t => {
    const directory = await mkdtemp(join(tmpdir(), 'arcade-corpus-delta-'));
    t.after(() => rm(directory, {recursive: true, force: true}));
    const digest = marker => marker.repeat(64);
    const pass = (a, b) => ({stage: 'smoke-passed', frames: [digest(a), digest(b)]});
    const lowered = diagnostic => ({stage: 'lowering', diagnostic});
    const stages = [
        [pass('1', '1'), pass('1', '1')],
        [pass('1', '2'), pass('1', '3')],
        [lowered('main.ts:4:1 Unsupported callback.'), pass('1', '2')],
        [pass('1', '2'), {stage: 'runtime', diagnostic: 'Could not load test sprite.'}],
        [lowered('main.ts:4:1 Unsupported callback.'), lowered('game.ts:6:2 Unsupported image operation.')],
        [lowered('main.ts:6:2 Unsupported image operation.'), lowered('main.ts:6:2 Unsupported image operation.')]
    ];
    const report = side => ({
        manifestSha256: digest('a'), commands: ['right'], count: stages.length, hashMismatches: 0,
        records: stages.map((entry, index) => ({
            file: `project-${index}/files.json`, sha256: digest(String(index)),
            expectedSha256: digest(String(index)), native: entry[side]
        }))
    });
    const before = join(directory, 'before.json'), after = join(directory, 'after.json'), delta = join(directory, 'delta.json');
    await writeFile(before, JSON.stringify(report(0)));
    await writeFile(after, JSON.stringify(report(1)));
    const script = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/compare-corpus.mjs', import.meta.url));
    execFileSync(process.execPath, [script, before, after, delta], {stdio: 'pipe'});
    const comparison = JSON.parse(await readFile(delta, 'utf8'));
    assert.deepEqual(comparison.outcomes, {
        staticPasses: 1, changingPasses: 2, unchangedPasses: 1, newPasses: 1,
        lostPasses: 1, changedFrames: 1, changedBlockers: 1
    });
    assert.deepEqual(comparison.changedFrames, [{file: 'project-1/files.json', frameIndices: [1]}]);
    assert.deepEqual(comparison.firstBlockers[0], {
        stage: 'lowering', message: 'Unsupported image operation.', count: 2
    });
    await writeFile(after, JSON.stringify({...report(1), commands: ['left']}));
    assert.throws(() => execFileSync(process.execPath, [script, before, after, delta], {stdio: 'pipe'}),
        /requires the same manifest and input schedule/);
});

test('Arcade clamp and sign preserve the pinned integer argument contract', () => {
    const source = `let x = Math.clamp(9, 2, 1)
let side = Math.sign(-15)
scene.setBackgroundColor(x - side)`;
    const c = lowerArcadeProbe(source);
    assert.match(c, /arcade_clamp\(9, 2, 1\)/);
    assert.match(c, /arcade_sign\(-15\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('9, 2, 1', 'true, 2, 1')), /Expected an Arcade number value/);
});

test('Arcade multiplayer keeps player identity across sprite bindings, button callbacks and HUD state', () => {
    const source = `const second = mp.playerSelector(mp.PlayerNumber.Two)
let actor = sprites.create(img\`2\`, SpriteKind.Player)
let copy: Sprite = null
mp.moveWithButtons(second, 50, 0)
mp.setPlayerSprite(second, actor)
mp.onButtonEvent(mp.MultiplayerButton.A, ControllerButtonEvent.Pressed, function (player) {
    copy = mp.getPlayerSprite(player)
    mp.changePlayerStateBy(player, MultiplayerState.score, mp.getPlayerProperty(player, mp.PlayerProperty.Index))
})
mp.onControllerEvent(ControllerEvent.Disconnected, function (player) {
    mp.setPlayerSprite(player, null)
})`;
    const c = lowerArcadeProbe(source);
    assert.doesNotMatch(c, /static undefined/);
    assert.match(c, /game_mp_move_with_buttons\(2, 50, 0\)/);
    assert.match(c, /game_mp_bind_sprite\(2, game_capture_sprite\(0\)\)/);
    assert.match(c, /arcade_player2_a\(void\)[\s\S]*?game_mp_player_sprite\(2\)[\s\S]*?game_set_player_score\(2, 1, true\)/);
    assert.match(c, /arcade_player4_disconnected\(void\)[\s\S]*?game_mp_bind_sprite\(4, ARCADE_NULL_SPRITE\)/);
    assert.throws(() => lowerArcadeProbe(source + '\nmp.setPlayerIndicatorsVisible(true)'),
        /supports hidden multiplayer indicators/);
    assert.throws(() => lowerArcadeProbe(source.replace('mp.PlayerNumber.Two', '5')), /Integer must be between 1 and 4/);
    assert.throws(() => lowerArcadeProbe(source.replace('ControllerButtonEvent.Pressed', 'ControllerButtonEvent.Repeated')),
        /Use a Pressed or Released multiplayer button event/);
    assert.match(lowerArcadeProbe(source + '\ncontroller.A.onEvent(ControllerButtonEvent.Pressed, () => { info.setScore(79) })'),
        /void arcade_a\(void\) \{[^}]*game_info_set\(ARCADE_INFO_SCORE, 79, false\)/);
});

test('Arcade text lowers only with the pinned extension and preserves text operations', () => {
    const source = `let count = 0
let caption: TextSprite = textsprite.create("Wave 1", 3, 5)
caption.setBorder(2, 4)
caption.setIcon(img\`7\`)
caption.setMaxFontHeight(5)
caption.setText("Wave " + count)
caption.setText(null)
caption.setOutline(2, 7)`;
    const files = {'main.ts': source, 'pxt.json': JSON.stringify({files: ['main.ts'],
        dependencies: {device: '*', 'arcade-text': 'github:microsoft/arcade-text#v1.3.0'}})};
    const c = lowerArcadeProbe(source, 'main.ts', files);
    assert.match(c, /game_create_text_sprite\(0, u"Wave 1", 3, 5, 1003\)/);
    assert.match(c, /game_text_sprite_set_border\(0, 2, 4, 0\)/);
    assert.match(c, /game_text_sprite_set_icon\(0, &arcade_tile_0\)/);
    assert.match(c, /game_text_sprite_set_height\(0, 5\)/);
    assert.match(c, /game_dialog_append_number/);
    assert.match(c, /game_text_sprite_set_text\(0, u""\)/);
    assert.match(c, /game_text_sprite_set_outline\(0, 2, 7\)/);
    assert.throws(() => lowerArcadeProbe(source), /Declare the pinned Arcade Text v1.3.0 dependency/);
    assert.throws(() => lowerArcadeProbe(source.replace('caption.setText(null)', 'caption.setText(count)'), 'main.ts', files),
        /Use an Arcade text literal, concatenation, template or string parameter/);
});

test('Arcade button repeats register wildcard, primary and player-specific callbacks independently', () => {
    const input = [
        'controller.anyButton.onEvent(ControllerButtonEvent.Repeated, () => { scene.setBackgroundColor(8) })',
        'controller.A.onEvent(ControllerButtonEvent.Repeated, () => { scene.setBackgroundColor(9) })',
        'controller.player2.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Repeated, () => { scene.setBackgroundColor(10) })'
    ].join('\n');
    const result = lowerArcadeProbe(input);
    assert.match(result, /\[0\] = \{\.repeated = \{\[ARCADE_BUTTON_A\] = arcade_a_repeated\}, \.any_repeated = arcade_any_button_repeated\}/);
    assert.match(result, /\[1\] = \{\.repeated = \{\[ARCADE_BUTTON_A\] = arcade_player2_a_repeated\}\}/);
});

test('the Arcade probe refuses unsupported operations at the authored location', () => {
    assert.throws(() => lowerArcadeProbe(source.replace('cursor.x += 8', 'pause(100, 200)')),
        /game\.ts:12:5 Expected an Arcade call with 1 argument/);
    assert.throws(() => lowerArcadeProbe(source.replace('ControllerButtonEvent.Pressed', 'ControllerButtonEvent.Clicked')),
        /game\.ts:11:26 Use a Pressed, Released or Repeated controller event/);
    assert.throws(() => lowerArcadeProbe(source.replace('30, 60', 'true, 60')), /Expected an Arcade number value/);
    assert.throws(() => lowerArcadeProbe(source.replace('2 5 5 2', '2 5 x 2')), /Expected a rectangular Arcade image/);
});

const valuesSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/values-game.ts', import.meta.url), 'utf8');

test('integer and Boolean state, scoped values and typed procedures lower with authored locations', () => {
    const c = lowerArcadeProbe(valuesSource, 'values-game.ts');
    assert.match(c, /static int32_t value_0;/);
    assert.match(c, /static bool value_2;/);
    assert.match(c, /void arcade_procedure_0\(int32_t value_3, bool value_4\)/);
    assert.match(c, /#line 16 "values-game.ts"\s+int32_t value_5 = arcade_checked_number\(\(int64_t\)\(value_3\) \* \(value_0\)/);
    assert.match(c, /if \(value_4\) \{[\s\S]*?game_move\(0, 0, value_5\);[\s\S]*?else \{[\s\S]*?game_move\(0, value_5, 0\);/);
    assert.match(c, /arcade_procedure_0\(2, false\)/);
    assert.match(c, /arcade_checked_number\(\(int64_t\)\(value_1\) \+ \(1\), __FILE__, __LINE__\)/);
    assert.equal(lowerArcadeProbe(valuesSource, 'values-game.ts'), c);
});

for (const [label, before, after, diagnostic] of [
    ['out-of-range literal', 'const step = 8', 'const step = 2147483648', /signed 32-bit integer literal/],
    ['wrong argument type', 'moveBy(1, false)', 'moveBy(1, 0)', /Expected an Arcade boolean value/],
    ['mutated const', 'moves += 1', 'step += 1', /“step” is a const value/],
    ['mixed comparison', 'moves === 0', 'moves === true', /Expected an Arcade number value/]
]) {
    test(`the value profile refuses ${label} at an authored position`, () => {
        assert.ok(valuesSource.includes(before));
        assert.throws(() => lowerArcadeProbe(valuesSource.replace(before, after), 'edited.ts'),
            error => /^edited\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}


test('Arcade text parameters and trailing literal defaults retain their types and arity', () => {
    const source = `function show(message: string, count: number = 3, enabled = true) {
        if (enabled) message = message + count
    }
    show("hi")
    show("hi", 2, false)`;
    const c = lowerArcadeProbe(source);
    assert.match(c, /arcade_procedure_0\(struct arcade_text_value value_\d+, int32_t value_\d+, bool value_\d+\)/);
    assert.match(c, /arcade_procedure_0\(\(struct arcade_text_value\)\{\.data = u"hi"\}, 3, true\)/);
    assert.match(c, /arcade_procedure_0\(\(struct arcade_text_value\)\{\.data = u"hi"\}, 2, false\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('show("hi")', 'show()')),
        /Expected an Arcade call with 1 to 3 arguments/);
    assert.throws(() => lowerArcadeProbe(source.replace('show("hi")', 'show(1)')),
        /Expected an Arcade text value/);
    assert.throws(() => lowerArcadeProbe(source.replace('= 3', '= 1 + 2')),
        /Use a number or boolean literal or a null string or Image for an Arcade parameter default/);
});

test('Arcade defaults accept negative numeric literals and preserve the signed minimum', () => {
    const source = [
        'function one(value = -1): number { return value }',
        'function min(value: number = -2147483648): number { return value }',
        'info.setScore(one())',
        'info.changeScoreBy(min())'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'signed-defaults.ts');
    assert.match(code, /arcade_procedure_0\(-1\)/);
    assert.match(code, /arcade_procedure_1\(INT32_MIN\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('value = -1', 'value: number = -(1 + 1)')),
        /Use a number or boolean literal or a null string or Image for an Arcade parameter default/);
});

test('namespaced Arcade procedures use lexical helpers, typed Sprite references and exported enum members', () => {
    const source = `
namespace Motion {
    export enum Axis { X, Y }
    function privateMove(actor: Sprite, axis: Axis) {
        if (actor !== null && axis === Axis.X) actor.x += 3
    }
    export function move(actor: Sprite, axis: Axis) {
        privateMove(actor, axis)
    }
}
const player = sprites.create(img\`5\`, SpriteKind.Player)
Motion.move(player, Motion.Axis.X)
`;
    const c = lowerArcadeProbe(source, 'namespace.ts');
    assert.match(c, /void arcade_procedure_0\(struct arcade_sprite_ref value_0, int32_t value_1\)/);
    assert.match(c, /game_move\(game_resolve_sprite\(value_0, __FILE__, __LINE__\), 3, 0\);/);
    assert.match(c, /arcade_procedure_1\(game_capture_sprite\(0\), 0\);/);
    assert.throws(() => lowerArcadeProbe(source.replace('Motion.move(player', 'Motion.privateMove(player')),
        /Call a private Arcade procedure only inside its namespace/);
    assert.match(lowerArcadeProbe(source.replace('privateMove(actor, axis)', 'move(actor, axis)')),
        /static void arcade_procedure_\d+_nested\(/);
    assert.throws(() => lowerArcadeProbe(source.replace('Motion.move(player', 'Motion.move(42')),
        /Pass a named Arcade Sprite to this procedure/);
});

test('Arcade entry-point detection excludes extension declarations and keeps executable helpers and events', () => {
    const extension = 'namespace Tutorial { export function paint() { scene.setBackgroundColor(12) } }';
    const layout = {'pxt.json': JSON.stringify({files: ['helpers.ts', 'main.ts']}), 'helpers.ts': extension};
    assert.equal(lowerArcadeProbeResult('', 'main.ts', layout).hasEntryPoint, false);
    const configuration = 'namespace Config { export let debug = false }';
    const withConfiguration = {...layout, 'helpers.ts': extension + '\n' + configuration};
    assert.equal(lowerArcadeProbeResult('', 'main.ts', withConfiguration).hasEntryPoint, false);
    assert.equal(lowerArcadeProbeResult('if (Config.debug) Tutorial.paint()', 'main.ts', withConfiguration).hasEntryPoint, true);
    const activeInitializer = 'function initialize(): number { scene.setBackgroundColor(4); return 1 }' +
        '\nnamespace Config { export let level = initialize() }';
    assert.equal(lowerArcadeProbeResult('', 'main.ts', {...layout, 'helpers.ts': activeInitializer}).hasEntryPoint, true);
    assert.equal(lowerArcadeProbeResult('Tutorial.paint()', 'main.ts', layout).hasEntryPoint, true);
    assert.equal(lowerArcadeProbeResult('controller.A.onEvent(ControllerButtonEvent.Pressed, () => { Tutorial.paint() })',
        'main.ts', layout).hasEntryPoint, true);
    assert.equal(lowerArcadeProbeResult('', 'main.ts', {...layout, 'helpers.ts': extension + '\nTutorial.paint()'}).hasEntryPoint, true);
});


test('Arcade scalar procedures can be used from startup, namespaces and Boolean expressions', () => {
    const source = `
let total = 0
let picked = Scoring.combine(total, Scoring.bump(3))
scene.setBackgroundColor(picked)
namespace Scoring {
    export function combine(before: number, after: number): number {
        return before + after
    }
    export function bump(amount: number): number {
        total += amount
        if (total < 5) return total
        else return 5
    }
    export function valid(): boolean {
        return Math.abs(total) === bump(0)
    }
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (Scoring.valid()) scene.setBackgroundColor(7)
})
`;
    const c = lowerArcadeProbe(source, 'scalar.ts');
    assert.match(c, /int32_t arcade_procedure_0\(int32_t value_\d+, int32_t value_\d+\)/);
    assert.match(c, /bool arcade_procedure_2\(void\)/);
    assert.match(c, /arcade_argument_\d+ = \(value_0\)\), \(arcade_argument_\d+ = \(arcade_procedure_1\(3\)\)\)/);
    assert.match(c, /if \(arcade_procedure_2\(\)\)/);
});

test('Arcade infers scalar result types before lowering namespace initializers and callers', () => {
    const source = `
namespace ItemKind {
    let nextKind: number
    export function create() {
        if (nextKind === undefined) nextKind = 1
        return nextKind++
    }
    export const First = create()
    export function choose(useFirst: boolean) {
        const first = First
        return useFirst ? first : create()
    }
    export function ready() {
        return nextKind !== undefined
    }
}
if (ItemKind.ready()) scene.setBackgroundColor(ItemKind.choose(false))
`;
    const c = lowerArcadeProbe(source, 'inferred.ts');
    assert.match(c, /int32_t arcade_procedure_0\(void\)/);
    assert.match(c, /int32_t arcade_procedure_1\(bool value_\d+\)/);
    assert.match(c, /bool arcade_procedure_2\(void\)/);
    assert.match(c, /arcade_write_state\(&arcade_namespace_value_\d+, arcade_procedure_0\(\)\)/);
});

test('Arcade inferred results retain path, type and suspension checks', () => {
    const cases = [
        ['function choose(flag: boolean) { if (flag) return 1 }', /Return a result on every Arcade procedure path/],
        ['function choose(flag: boolean) { if (flag) return 1; else return true }',
            /Return compatible numbers, booleans, strings, images, tile locations, tilemap data or typed lists/],
        ['function wait() { pause(10) }\nfunction choose() { wait(); return "ready" }',
            /Use an Arcade result procedure that completes without waiting/],
        ['function choose() { return 2147483648 }', /Expected a signed 32-bit integer literal/]
    ];
    for (const [source, expected] of cases) assert.throws(() => lowerArcadeProbe(source, 'inferred.ts'), expected);
    assert.doesNotThrow(() => lowerArcadeProbe(
        'function wait() { pauseUntil(function () { return controller.anyButton.isPressed() }); return }\nwait()',
        'inferred.ts'));
    const c = lowerArcadeProbe(
        'function wait() { pause(10) }\nfunction choose() { wait(); return 1 }\nlet answer = choose()',
        'inferred.ts');
    assert.match(c, /game_fiber_pause\(fiber, 10,/);
    assert.match(c, /arcade_procedure_result_\d+ = 1;/);
});

test('Arcade procedures pass and infer read-only Image references', () => {
    const source = `
namespace Life {
    export const badge = img\`2 3\`
    export function identity(art: Image) { return art }
    export function preset() { return Life.badge }
}
function select(flag: boolean): Image {
    return flag ? Life.identity(Life.preset()) : img\`4\`
}
function shade(art: Image) {
    return art.getPixel(1, 0) + art.height
}
const chosen = select(true)
const actor = sprites.create(chosen)
actor.setImage(select(false))
scene.setBackgroundImage(select(true))
scene.setBackgroundColor(shade(chosen))
`;
    const c = lowerArcadeProbe(source, 'images.ts');
    assert.match(c, /const struct arcade_image \* arcade_procedure_0\(const struct arcade_image \* value_/);
    assert.match(c, /const struct arcade_image \* arcade_procedure_1\(void\)/);
    assert.match(c, /const struct arcade_image \* arcade_procedure_2\(bool value_/);
    assert.match(c, /int32_t arcade_procedure_3\(const struct arcade_image \* value_/);
    assert.match(c, /game_capture_sprite[^\n]*[\s\S]*game_image\(game_resolve_sprite\(image_target/);
    assert.match(c, /game_backdrop\(art->width, art->height, art->pixels\)/);
    assert.match(c, /arcade_image_pixel\(arcade_checked_image/);
});

test('Arcade Image arguments and results enforce read-only storage and typing', () => {
    const cases = [
        ['const art = img`2`\nart.setPixel(0, 0, 7)', /read-only Arcade image/],
        ['function copy(art: Image): Image { return art.clone(1) }', /Expected an Arcade call with 0 argument/],
        ['function equal(one: Image, two: Image) { return one === two }', /instead of image identity/],
        ['function take(art: Image) {}\ntake(7)', /Expected an Arcade Image value/],
        ['function choose(flag: boolean, art: Image): Image { if (flag) return art }',
            /Return a result on every Arcade procedure path/],
        ['function choose(art: Image): Image { pause(1); return art }', /completes without waiting/]
    ];
    for (const [source, expected] of cases) assert.throws(() => lowerArcadeProbe(source, 'images.ts'), expected);
});

test('Arcade allocates and clones images and tracks roots across frames', () => {
    const source = `
let shared: Image = null
namespace Art {
    export let retained: Image = null
    export function copy(source: Image) { return source.clone() }
}
shared = image.create(4, scene.screenHeight())
Art.retained = Art.copy(shared)
shared.fill(2)
function readLocalImage() {
    const image = shared.clone()
    return image.getPixel(0, 0)
}
scene.setBackgroundColor(readLocalImage())
shared.fillRect(-1, 0, 2, 3, 5)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const saved = Art.retained.clone()
    pause(40)
    saved.setPixel(0, 1, 10)
    scene.setBackgroundImage(saved)
})
`;
    const c = lowerArcadeProbe(source, 'mutable.ts');
    assert.match(c, /game_create_image\(4, game_screen_dimension\(false\)/);
    assert.match(c, /game_clone_image\(value_\d+/);
    assert.match(c, /game_fill_image_rect\(value_\d+, -1, 0, 2, 3, 5,/);
    assert.match(c, /game_set_image_pixel\(locals->value_\d+, 0, 1, 10,/);
    assert.match(c, /offsetof\(struct \w+_locals, value_\d+\)[\s\S]*game_track_fiber_images\(fiber, image_offsets, 1\)/);
    assert.match(c, /image_bindings\[\] = \{&arcade_namespace_value_\d+, &value_\d+\};/);
});

test('Arcade nullable Image bindings preserve null, undefined and ordered fallback', () => {
    const source = `
let current: Image = null
let missing: Image
namespace Layers {
    export let layer: Image = null
    export function set(art: Image) { layer = art }
    export function choose(flag: boolean) {
        if (flag) return Layers.layer
        return undefined
    }
}
function picture(): Image { return img\`2 3\` }
function local(art: Image) {
    let saved: Image
    if (art && art.width > 0) saved = art
    return saved || picture()
}
Layers.set(undefined)
current = Layers.choose(true)
if (missing === undefined && current == null && current !== null) {
    scene.setBackgroundImage(local(current))
}
scene.setBackgroundImage(current)
`;
    const c = lowerArcadeProbe(source, 'nullable.ts');
    assert.match(c, /static const struct arcade_image \* arcade_namespace_value_0;/);
    assert.match(c, /value_\d+ = &arcade_null_image;/);
    assert.match(c, /arcade_namespace_value_0 = value_\d+;/);
    assert.match(c, /\(value_\d+\) == NULL/);
    assert.match(c, /!arcade_image_present\(value_\d+\)/);
    assert.match(c, /arcade_image_present\(arcade_argument_\d+\) \? \(arcade_argument_\d+\) : \(arcade_procedure_2\(\)\)/);
    assert.match(c, /else game_backdrop\(0, 0, NULL\);/);
});

test('Nullable Image values keep numeric, tile and image identity rules distinct', () => {
    assert.throws(() => lowerArcadeProbe('let number: number = null', 'nullable.ts'), /Expected an Arcade number value/);
    assert.throws(() => lowerArcadeProbe('let art: Image = null\nlet tile: tiles.Location = art', 'nullable.ts'),
        /Expected an Arcade tile location value/);
    assert.throws(() => lowerArcadeProbe('let art: Image = null\nlet other: Image = null\nif (art === other) scene.setBackgroundColor(1)',
        'nullable.ts'), /instead of image identity/);
});

test('Arcade lowers action animations in source order and uses sprite generations', () => {
    const source = `
enum ActionKind { Walking, Idle }
let actor = sprites.create(img\`2\`)
animation.setAction(actor, ActionKind.Walking)
const walking = animation.createAnimation(ActionKind.Walking, 25)
walking.addAnimationFrame(img\`2 3\`)
animation.attachAnimation(actor, walking)
walking.setInterval(40)
actor.setImage(walking.getImage())
scene.setBackgroundColor(walking.getInterval() - 34 + walking.getAction())
`;
    const c = lowerArcadeProbe(source, 'legacy.ts');
    assert.match(c, /game_set_sprite_action\(game_capture_sprite\(0\), 0/);
    const animation = 'arcade_action_animation_0';
    assert.match(c, /arcade_action_animation_0 = game_create_action_animation\(0, 25, __FILE__, __LINE__\)/);
    assert.ok(c.includes('game_add_action_frame(' + animation + ', &arcade_tile_'));
    assert.ok(c.includes('game_attach_action_animation(game_capture_sprite(0), ' + animation));
    assert.ok(c.includes('game_set_action_interval(' + animation + ', 40'));
    assert.ok(c.includes('game_action_animation_frame(' + animation + ', __FILE__, __LINE__)'));
    assert.ok(c.includes('game_action_animation_value(' + animation + ', true,'));
    assert.ok(c.includes('game_action_animation_value(' + animation + ', false,'));
    assert.throws(() => lowerArcadeProbe(source.replace('actor, walking)', 'actor, 9)')), /Attach a named Arcade action animation/);
    assert.throws(() => lowerArcadeProbe(source.replace('Walking, 25)', 'Walking, true)')), /Expected an Arcade number value/);
});

test('Arcade action animation bindings accept delayed creation, aliases, and null checks', () => {
    const source = `
let animationState: animation.Animation = null
let alias: animation.Animation = null
function initialize() {
    animationState = animation.createAnimation(1, 25)
    alias = animationState
}
if (animationState == null) initialize()
if (alias == animationState && alias != null) scene.setBackgroundColor(5)
animationState = null
scene.setBackgroundColor(alias.getAction())
`;
    const c = lowerArcadeProbe(source, 'animation-binding.ts');
    assert.match(c, /static unsigned arcade_action_animation_0 = ARCADE_LEGACY_ANIMATION_LIMIT;/);
    assert.match(c, /arcade_action_animation_0 = game_create_action_animation\(1, 25, __FILE__, __LINE__\)/);
    assert.match(c, /arcade_action_animation_1 = arcade_action_animation_0;/);
    assert.match(c, /arcade_action_animation_0 == ARCADE_LEGACY_ANIMATION_LIMIT/);
    assert.match(c, /arcade_action_animation_1 == arcade_action_animation_0/);
    assert.match(c, /arcade_action_animation_0 = ARCADE_LEGACY_ANIMATION_LIMIT;[\s\S]*game_action_animation_value\(arcade_action_animation_1/);
    assert.throws(() => lowerArcadeProbe(source.replace('alias = animationState', 'alias = 2')),
        /Assign null, createAnimation, or a named Arcade action animation/);
});

test('Arcade namespace handlers pass through typed parameters and select fallbacks before arguments', () => {
    const source = `
namespace Life {
    let updateHandler: (column: number, row: number) => void
    let generation = 1
    export function register(handler: (column: number, row: number) => void) {
        updateHandler = handler
    }
    function fallback(column: number, row: number) { scene.setBackgroundColor(column + row) }
    function next() { return generation++ }
    export function step() { (updateHandler || fallback)(next(), next()) }
}
Life.step()
Life.register((column, row) => { scene.setBackgroundColor(column - row + 7) })
`;
    const c = lowerArcadeProbe(source, 'handler.ts');
    assert.match(c, /static arcade_number_handler_2 arcade_namespace_value_0;/);
    assert.match(c, /void arcade_procedure_1\(int32_t, int32_t\);/);
    assert.match(c, /arcade_namespace_value_0 = value_\d+;/);
    assert.match(c, /chosen = arcade_namespace_value_0; if \(!chosen\) chosen = arcade_procedure_1;\s*int32_t argument_0 = arcade_procedure_2\(\);\s*int32_t argument_1 = arcade_procedure_2\(\);/);
    assert.match(c, /arcade_procedure_0\(arcade_inline_handler_0\)/);
});

test('Arcade namespace handlers reject mismatched signatures, suspension, scalar reads and stack captures', () => {
    const scope = `
namespace Life {
    let updateHandler: (column: number, row: number) => void
    export function register(handler: (column: number, row: number) => void) { updateHandler = handler }
    export function invoke() { updateHandler(1, 2) }
}
`;
    const cases = [
        [scope.replace('column: number, row: number', 'column: number'), /1 required number argument/],
        [scope + 'Life.register((column: boolean, row: number) => {})', /2 required number argument/],
        [scope + 'Life.register((column, row) => { pause(1) })', /completes without waiting/],
        [scope + 'function relay() { Life.invoke() }\nLife.register((x,y) => { relay() })', /cannot dispatch another handler/],
        [scope + 'function relay(x: number, y: number) { Life.invoke() }\nLife.register(relay)',
            /cannot dispatch another handler/],
        [scope + 'function local(color: number) { Life.register((x,y) => { scene.setBackgroundColor(color) }) }',
            /retain globals and namespace state only/],
        [scope.replace('updateHandler(1, 2)', 'scene.setBackgroundColor(updateHandler)'),
            /Use an Arcade handler in an assignment or call/],
        [scope.replace('updateHandler(1, 2)', 'updateHandler(1)'), /Expected an Arcade call with 2 argument/]
    ];
    for (const [source, expected] of cases) assert.throws(() => lowerArcadeProbe(source, 'handler.ts'), expected);
});

test('Arcade numeric handlers preserve arity through slots, parameters and calls', () => {
    const source = `
namespace Calendar {
    let saved: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => void
    function forward(handler: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => void) {
        saved = handler
    }
    export function install(handler: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => void) {
        forward(handler)
    }
    export function emit() { saved(1, 2, 3, 4, 5, 6, 7) }
}
function one(handler: (n: number) => void) { handler(4) }
Calendar.install((a, b, c, d, e, f, g): void => { scene.setBackgroundColor(g) })
one((n) => { scene.setBackgroundColor(n) })
Calendar.emit()
`;
    const c = lowerArcadeProbe(source);
    assert.match(c, /typedef void \(\*arcade_number_handler_7\)\(int32_t(?:, int32_t){6}\)/);
    assert.match(c, /typedef void \(\*arcade_number_handler_1\)\(int32_t\)/);
    assert.match(c, /chosen\(argument_0, argument_1, argument_2, argument_3, argument_4, argument_5, argument_6\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('a, b, c, d, e, f, g): void', 'a, b, c, d, e, f): void')),
        /7 required number argument/);
    assert.throws(() => lowerArcadeProbe(source.replace('a, b, c, d, e, f, g): void', 'a, b, c, d, e, f, g: boolean): void')),
        /7 required number argument/);
    assert.throws(() => lowerArcadeProbe(source.replace('forward(handler)', 'one(handler)')), /1 required number argument/);
    assert.throws(() => lowerArcadeProbe(source.replace('saved(1, 2, 3, 4, 5, 6, 7)', 'saved(1, 2, 3, 4, 5, 6)')),
        /Expected an Arcade call with 7 argument/);
});

test('Arcade namespace state retains undefined, scalar values, and qualified writes', () => {
    const source = `
namespace Counter {
    let next: number
    export let clean = true
    export const reservedColor = 3
    export function allocate(): number {
        if (next === undefined) next = 1
        return next++ + ++next
    }
}
Counter.clean = false
scene.setBackgroundColor(Counter.allocate())
`;
    const c = lowerArcadeProbe(source, 'namespace-state.ts');
    assert.match(c, /static struct arcade_scalar_state arcade_namespace_value_0;/);
    assert.match(c, /if \(!arcade_namespace_value_0\.defined\)/);
    assert.match(c, /arcade_write_state\(&arcade_namespace_value_0, 1\)/);
    assert.match(c, /arcade_update_number\(&arcade_namespace_value_0\.value, 1, true/);
    assert.match(c, /arcade_update_number\(&arcade_namespace_value_0\.value, 1, false/);
    assert.match(c, /arcade_write_state\(&arcade_namespace_value_1, false\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('Counter.clean = false', 'Counter.reservedColor = 4')),
        /“reservedColor” is a const value/);

    const otherDeclaration = source + `
namespace Counter {
    export function get(): number {
        return next
    }
}
Counter.get()
`;
    assert.throws(() => lowerArcadeProbe(otherDeclaration), /Arcade value “next” is outside this scope/);
});

test('Arcade ordinary scalar updates are sequenced in nested expressions', () => {
    const source = `
let count = 2
let amount = count++ + ++count
scene.setBackgroundColor(amount)
`;
    const c = lowerArcadeProbe(source, 'scalar-update.ts');
    assert.match(c, /arcade_argument_\d+ = \(arcade_update_number\(&value_0, 1, true,[^)]+\)\)\), \(arcade_argument_\d+ = \(arcade_update_number\(&value_0, 1, false/);
});

test('Arcade namespace lists use global roots and respect private and const bindings', () => {
    const source = [
        'namespace Frames {',
        '    let privateFrames: Image[] = [img`7`]',
        '    export let active = privateFrames',
        '    export const labels: number[] = [3]',
        '    export function width(): number { return privateFrames[0].width }',
        '}',
        'let alias = Frames.active',
        'Frames.active = [img`5`]',
        'Frames.labels[0] = 8',
        'scene.setBackgroundColor(Frames.width() + Frames.labels[0])'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'namespace-lists.ts');
    assert.match(code, /game_track_lists\(lists, 4\)/);
    assert.match(code, /lists\[\] = \{&arcade_namespace_value_0, &arcade_namespace_value_1, &arcade_namespace_value_2, &value_\d+\}/);
    assert.match(code, /game_list_image_at\(arcade_namespace_value_0, 0,/);
    assert.match(code, /game_list_set\(arcade_namespace_value_2, 0,/);
    assert.throws(() => lowerArcadeProbe(source + '\nFrames.labels = [4]'), /“labels” is a const value/);
    assert.throws(() => lowerArcadeProbe(source + '\nlet inaccessible = Frames.privateFrames.length'));
    assert.equal(lowerArcadeProbeResult('namespace Tables { export const values: number[] = [1, 2] }').hasEntryPoint, false);
});

test('Arcade number tables lower rows as nested tracked lists', () => {
    const source = [
        'namespace Tables { export let directions: number[][] = [[-1, 0], [1, 2]] }',
        'let row = Tables.directions[1]',
        'row[0] = Tables.directions[0][1]',
        'scene.setBackgroundColor(row.length + row[0])'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'namespace-number-table.ts');
    assert.match(code, /\.list = game_create_list\(ARCADE_LIST_NUMBER, 2, \(int32_t\[\]\) \{-1, 0\}/);
    assert.match(code, /game_list_get\(game_list_get\(arcade_namespace_value_0, 0, __FILE__, __LINE__\)\.list, 1,/);
    assert.match(code, /game_track_lists\(lists, 2\)/);
    assert.equal(lowerArcadeProbeResult('namespace Tables { const directions: number[][] = [[-1], [1]] }').hasEntryPoint, false);
});

test('reopened Arcade namespaces preserve one private helper per declaration', () => {
    const source = `
namespace Dial {
    function bias(): number { return 2 }
    export function base(): number { return bias() }
}
namespace Dial {
    function bias(): number { return 4 }
    export function adjusted(): number { return base() + bias() }
}
scene.setBackgroundColor(Dial.adjusted())
`;
    const c = lowerArcadeProbe(source, 'merged.ts');
    assert.match(c, /int32_t arcade_procedure_0\(void\) \{[\s\S]*?return 2;/);
    assert.match(c, /int32_t arcade_procedure_2\(void\) \{[\s\S]*?return 4;/);
    assert.match(c, /arcade_procedure_3\(void\)[\s\S]*?arcade_procedure_1\(\)[\s\S]*?arcade_procedure_2\(\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('Dial.adjusted()', 'Dial.bias()')),
        /Call a private Arcade procedure only inside its namespace/);
});

test('Arcade procedures return text and typed lists as values', () => {
    const source = [
        'namespace Labels { export function caption(count: number): string { return count > 0 ? "Count " + count : "None" } }',
        'function label() { return Labels.caption(3) + "!" }',
        'function readings(): number[] { return [5, 7] }',
        'let message: string = label()',
        'scene.setBackgroundColor(readings()[1])',
        'game.splash(message)'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'procedure-results.ts');
    assert.match(code, /struct arcade_text_value arcade_procedure_0\(/);
    assert.match(code, /struct arcade_text_value arcade_procedure_1\(/);
    assert.match(code, /struct arcade_list \* arcade_procedure_2\(/);
    assert.match(code, /arcade_argument_\d+ = \(arcade_procedure_2\(\)\)[^;]+game_list_get\(/);
    assert.throws(() => lowerArcadeProbe('function bad(): Image[] { return [3] }', 'result-type.ts'),
        /Expected an Arcade Image value/);
});

test('Arcade scalar procedures reject invalid result paths, unsupported types and embedded suspending calls', () => {
    const cases = [
        ['function choose(flag: boolean): number { if (flag) return 1 }', /Return a result on every Arcade procedure path/],
        ['function choose(): number { return true }', /Expected an Arcade number value/],
        ['function choose(): boolean { return }', /Return a value from this Arcade result procedure/],
        ['function choose(): Buffer { return null }', /Use a void, number, boolean, string, Image, Sprite, tile location, TileMapData or typed list Arcade procedure result/],
        ['function choose(): number { return game.askForNumber("Number", 1) }\n' +
            'scene.setBackgroundColor(choose() + 1)',
        /invalid-result\.ts:2:26 Store this suspending Arcade result in a binding/],
        ['function choose(): number { pause(10); return true }\nlet answer = choose()',
            /Expected an Arcade number value/],
        ['function choose(): number { game.gameOver(true); return 1 }\nlet answer = choose()',
            /End the game from a statement instead of an Arcade result procedure/]
    ];
    for (const [source, expected] of cases) assert.throws(() => lowerArcadeProbe(source, 'invalid-result.ts'), expected);
});

test('declarations that a runnable Arcade program never uses are left out', () => {
    const unused = `interface Quiet { count: number }
enum Silent { A, B }
let spare: any = null
let rows: number[] = [1, -2]
function dead(value: Quiet) { return alsoDead(value) }
function alsoDead(value: any) { return control.dmesgValue(value) }
class Idle<T> { static limit = 4; value: T }
namespace Extra { export function unsupported() { scene.createRenderable(1, null) } }
`;
    const live = `class Point { x: number; constructor() { this.x = 3 } never(): any { return spare } }
let point = new Point()
function step() { scene.setBackgroundColor(point.x) }
step()
`;
    const spare = 'let spare: any = null\n';
    const c = lowerArcadeProbe(unused + live, 'unused.ts');
    assert.match(c, /#line 12 "unused\.ts"/);
    assert.throws(() => lowerArcadeProbe(unused, 'library.ts'), /^Error: library\.ts:5:47 /);
    // Any mention, a call that runs in an initializer and a statement all keep a declaration.
    assert.throws(() => lowerArcadeProbe(unused + live + 'dead(null)\n', 'used.ts'), /^Error: used\.ts:/);
    assert.throws(() => lowerArcadeProbe('let made: any = randint(1, 2)\n' + live + spare, 'effect.ts'), /^Error: effect\.ts:1:/);
    assert.throws(() => lowerArcadeProbe('class Table { static size: any = randint(1, 2) }\n' + live + spare, 'static.ts'),
        /^Error: static\.ts:1:/);
});

test('nested Arcade procedures emit callees before callers and count the depth of a cycle', () => {
    const source = `
let total = 0
function parent(amount: number) { child(amount + 2) }
function child(amount: number) { total += amount }
parent(5)
`;
    const c = lowerArcadeProbe(source, 'nested.ts');
    assert.ok(c.indexOf('void arcade_procedure_1(') < c.indexOf('void arcade_procedure_0('));
    assert.match(c, /arcade_procedure_1\([\s\S]*?game_has_ended\(\)\) goto arcade_script_end/);
    const cycle = source.replace('total += amount', 'parent(amount)');
    const recursive = lowerArcadeProbe(cycle, 'nested.ts');
    for (const id of [0, 1]) assert.match(recursive, new RegExp(`static void arcade_procedure_${id}_nested\\(`));
    assert.match(recursive, /arcade_check_call_depth\(/);
    assert.doesNotMatch(c, /_nested\(|arcade_check_call_depth\(/);
});

const timedSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/timed-game.ts', import.meta.url), 'utf8');

test('Arcade periodic callbacks lower in source order with independent deadlines', () => {
    const emitted = lowerArcadeProbe(timedSource, 'timed-game.ts');
    assert.match(emitted, /arcade_tick\(uint64_t millis\)/);
    assert.match(emitted, /game_register_interval\(200, 1, __FILE__, __LINE__\);[\s\S]+game_register_interval\(400, 2,/);
    assert.match(emitted, /switch \(game_next_frame_callback\(&frame_cursor, millis\)\)[\s\S]+case 1:[\s\S]+arcade_procedure_0\(\);[\s\S]+case 2:/);
    assert.match(lowerArcadeProbe(timedSource.replace('200, function', '275, function')), /game_register_interval\(275, 1,/);
    const short = timedSource.replace('400, () => {\n    cursor.y += -pulses\n}', '400, () => cursor.y += -pulses');
    assert.notEqual(short, timedSource);
    assert.match(lowerArcadeProbe(short), /game_register_interval\(400, 2,/);
});

for (const [label, before, after, diagnostic] of [
    ['Boolean period', '200, function', 'true, function', /Expected an Arcade number value/],
    ['async callback', '200, function', '200, async function', /synchronous, parameterless periodic callback/],
    ['parameterized callback', '200, function ()', '200, function (count)', /synchronous, parameterless periodic callback/]
]) {
    test(`the timing profile refuses ${label} at an authored position`, () => {
        assert.ok(timedSource.includes(before));
        assert.throws(() => lowerArcadeProbe(timedSource.replace(before, after), 'timed.ts'),
            error => /^timed\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

test('the Arcade probe bounds the number of registered periodic callbacks', () => {
    const more = 'game.onUpdateInterval(2, function () {})\n';
    assert.doesNotThrow(() => lowerArcadeProbe(timedSource + more.repeat(62)));
    assert.throws(() => lowerArcadeProbe(timedSource + more.repeat(63)), /up to 64 periodic callback sites/);
});

const lifetimeSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/lifetime-game.ts', import.meta.url), 'utf8');

test('Arcade sprite lifecycle lowers to independent slots with positioned operations', () => {
    const emitted = lowerArcadeProbe(lifetimeSource, 'lifetime-game.ts');
    assert.match(emitted, /game_sprite\(0, 4, 4, pixels, \d+\);/);
    assert.match(emitted, /game_sprite\(1, 4, 4, pixels, \d+\);/);
    assert.match(emitted, /#line 26 "lifetime-game\.ts"\s+game_destroy\(1\);\s+#line 27 "lifetime-game\.ts"[\s\S]*?game_sprite\(1, 3, 3, pixels, \d+\);/);
    assert.match(emitted, /game_move\(0, -50, 0\);/);
});

for (const [label, replacement] of [
    ['keeps the previous sprite alive', 'front ='],
    ['can destroy a different sprite', 'back.destroy()\n    front ='],
    ['can run another statement between destroy and create', 'front.destroy()\n    back.x += 1\n    front =']
]) {
    test(`an Arcade sprite binding ${label}`, () => {
        const emitted = lowerArcadeProbe(lifetimeSource.replace('front.destroy()\n    front =', replacement), 'lifetime.ts');
        assert.match(emitted, /arcade_sprite_binding_0 = game_spawn_sprite\(3, 3, pixels/);
        assert.match(emitted, /game_resolve_sprite\(arcade_sprite_binding_0, __FILE__, __LINE__\)/);
    });
}

for (const [label, before, after, diagnostic] of [
    ['an image-only destruction effect', 'front.destroy()', 'front.destroy(effects.dissolve, 300)', /admitted MakeCode particle effect/],
    ['an undeclared operation', 'front.x += 3', 'front.setRotation(2)', /outside the value subset/],
    ['an alias', 'front.setPosition(30, 60)\n})', 'let alias = front\n})', /outside this scope/]
]) {
    test(`the sprite profile refuses ${label} at an authored position`, () => {
        assert.ok(lifetimeSource.includes(before));
        assert.throws(() => lowerArcadeProbe(lifetimeSource.replace(before, after), 'lifetime.ts'),
            error => /^lifetime\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

test('Arcade uses generation-checked references beyond the fixed sprite slots', () => {
    const extra = index => `\nlet more${index} = sprites.create(img\`7\`, SpriteKind.Player)`;
    const eight = lifetimeSource + Array.from({length: 6}, (_, i) => extra(i)).join('');
    assert.match(lowerArcadeProbe(eight), /game_sprite\(7, 1, 1, pixels, \d+\);/);
    const overflow = lowerArcadeProbe(eight + extra(6) + '\nmore6.setPosition(55, 60)');
    assert.match(overflow, /arcade_sprite_binding_0 = game_spawn_sprite\(1, 1, pixels,/);
    assert.match(overflow, /game_position\(game_resolve_sprite\(arcade_sprite_binding_0, __FILE__, __LINE__\), 55, 60\)/);
    assert.match(overflow, /game_track_sprite_bindings\(sprite_bindings, 1\)/);
    const dormant = Array.from({length: 33}, (_, index) => 'let pending' + index + ': Sprite = null').join('\n');
    assert.match(lowerArcadeProbe(dormant), /game_track_sprite_bindings\(sprite_bindings, 33\)/);
});

const collisionSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/collision-game.ts', import.meta.url), 'utf8');

test('Arcade overlap queries are Boolean and image replacement keeps the same slot', () => {
    const emitted = lowerArcadeProbe(collisionSource, 'collision-game.ts');
    const query = emitted.match(/#line 25 "collision-game\.ts"\s+bool (value_\d+) = game_overlaps\(0, 1\);/);
    assert.ok(query);
    assert.ok(emitted.includes(`if (((${query[1]}) && (!(game_overlaps(0, 0)))))`));
    assert.match(emitted, /game_image\(2, 2, 2, pixels\);/);
    assert.match(emitted, /game_image\(1, 4, 2, pixels\);/);
});

for (const [label, before, after, diagnostic] of [
    ['non-sprite operand', 'player.overlapsWith(obstacle)', 'player.overlapsWith(1)', /named Arcade sprite/],
    ['omitted operand', 'player.overlapsWith(obstacle)', 'player.overlapsWith()', /call with 1 argument/],
    ['optional invocation', 'player.overlapsWith(obstacle)', 'player.overlapsWith?.(obstacle)', /call with 1 argument/],
    ['Boolean overlap used as a number', 'const touching =', 'const touching: number =', /Expected an Arcade number value/],
    ['query used as an effect', 'const touching = player.overlapsWith(obstacle)', 'player.overlapsWith(obstacle)', /outside the value subset/],
    ['undeclared image in a fallback', 'obstacle.setImage(img`', 'obstacle.setImage(other || img`', /Arcade value “other” is outside this scope/],
    ['image wider than 512 pixels', '9 9 9 9\n        9 9 9 9', '9'.repeat(513), /rectangular Arcade image up to 512 × 512/]
]) {
    test(`the collision profile refuses ${label} at an authored position`, () => {
        assert.ok(collisionSource.includes(before));
        assert.throws(() => lowerArcadeProbe(collisionSource.replace(before, after), 'collision.ts'),
            error => /^collision\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

const overlapSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/overlap-game.ts', import.meta.url), 'utf8');

test('Arcade overlap event parameters bind by requested kind, independently of slot order', () => {
    const emitted = lowerArcadeProbe(overlapSource, 'overlap-game.ts');
    assert.match(emitted, /game_register_overlap\(1002, 1000, arcade_overlap_0\)/);
    const handler = emitted.split('static void arcade_overlap_0(unsigned actor_0, unsigned actor_1)')[1].split('void arcade_start')[0];
    assert.match(handler, /game_image\(actor_0, 4, 4, pixels\);/);
    assert.match(handler, /game_move\(actor_1, 0, 1\);/);
    assert.match(handler, /game_destroy\(actor_0\);/);
});

test('Arcade overlap pauses keep both callback sprites across the timer', () => {
    const generated = lowerArcadeProbe(overlapSource.replace('player.y += 1', 'pause(100)\n    player.y += 1'));
    assert.match(generated, /game_start_overlap_script\(arcade_overlap_0_step, 0, actor_0, actor_1\)/);
    assert.match(generated, /arcade_resume_1:;[\s\S]*?game_move\(game_overlap_actor\(fiber, 1\), 0, 1\)/);
});

for (const [label, before, after, diagnostic] of [
    ['an undeclared custom kind', 'SpriteKind.Enemy, SpriteKind.Player', 'SpriteKind.Custom, SpriteKind.Player', /declared Arcade sprite kind/],
    ['too many registrations', 'let hits = 0', 'sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, (one, two) => {})\n'.repeat(32) + 'let hits = 0', /up to 32 sprite overlap registrations/],
    ['an extra parameter', 'target: Sprite, player: Sprite', 'target: Sprite, player: Sprite, more: Sprite', /two named sprite parameters/],
    ['duplicate parameter names', 'target: Sprite, player: Sprite', 'target: Sprite, target: Sprite', /unique sprite name/],
    ['a parameter named after a builtin', 'target: Sprite, player: Sprite', 'sprites: Sprite, player: Sprite', /unique sprite name/],
    ['asynchronous callback syntax', 'function (target:', 'async function (target:', /synchronous overlap callback/],
    ['rebinding an event parameter', 'player.y += 1', 'player = hero', /cannot replace its binding/]
]) {
    test(`the event profile refuses ${label} at an authored position`, () => {
        assert.ok(overlapSource.includes(before));
        assert.throws(() => lowerArcadeProbe(overlapSource.replace(before, after), 'overlap.ts'),
            error => /^overlap\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

const compositorSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/compositor-game.ts', import.meta.url), 'utf8');

test('Arcade composition lowers backdrop changes, layer values and independent flags', () => {
    const emitted = lowerArcadeProbe(compositorSource, 'compositor-game.ts');
    assert.match(emitted, /game_backdrop\(4, 4, pixels\);/);
    assert.match(emitted, /game_backdrop\(2, 2, pixels\);/);
    assert.match(emitted, /game_backdrop\(0, 0, 0\);/);
    assert.match(emitted, /game_z\(0, value_0\);/);
    assert.match(emitted, /game_flag\(0, ARCADE_INVISIBLE, value_1\);/);
    assert.match(emitted, /game_flag\(0, ARCADE_GHOST_THROUGH_SPRITES, value_2\);/);
    const ghost = lowerArcadeProbe(compositorSource.replace('SpriteFlag.GhostThroughSprites', 'SpriteFlag.Ghost'));
    assert.match(ghost, /game_flag\(0, ARCADE_GHOST_THROUGH_SPRITES \| ARCADE_GHOST_THROUGH_WALLS \| ARCADE_GHOST_THROUGH_TILES, value_2\);/);
});

for (const [label, before, after, diagnostic] of [
    ['unsupported backdrop constructors', 'scene.setBackgroundImage(null)', 'scene.setBackgroundImage(image.unknownFactory())', /literal Arcade img image/],
    ['non-Boolean visibility', 'SpriteFlag.Invisible, hidden', 'SpriteFlag.Invisible, 1', /Expected an Arcade boolean value/],
    ['Boolean z assignment', 'rear.z = layer', 'rear.z = hidden', /Expected an Arcade number value/],
    ['fractional palette indices', 'scene.setBackgroundColor(12)', 'scene.setBackgroundColor(1.5)', /Integer must be between/]
]) {
    test(`the composition profile refuses ${label} at an authored position`, () => {
        assert.ok(compositorSource.includes(before));
        assert.throws(() => lowerArcadeProbe(compositorSource.replace(before, after), 'compositor.ts'),
            error => /^compositor\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

test('backdrops accept static images up to 512 pixels per axis with runtime clipping', () => {
    const backdrop = (w, h) => 'scene.setBackgroundImage(img`\n' + Array(h).fill('2'.repeat(w)).join('\n') + '\n`)\n';
    assert.match(lowerArcadeProbe(backdrop(160, 120) + source), /game_backdrop\(160, 120, pixels\);/);
    assert.match(lowerArcadeProbe(backdrop(160, 160) + source), /game_backdrop\(160, 160, pixels\);/);
    assert.throws(() => lowerArcadeProbe(backdrop(513, 120) + source), /up to 512 × 512/);
    assert.throws(() => lowerArcadeProbe(backdrop(160, 513) + source), /up to 512 × 512/);
});

const cameraSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/camera-game.ts', import.meta.url), 'utf8');

test('Arcade camera operations and literal backgrounds lower with named targets and distinct alignments', () => {
    const emitted = lowerArcadeProbe(cameraSource, 'camera-game.ts');
    assert.match(emitted, /game_parallax\(8, 4, pixels, 2, ARCADE_ALIGN_BOTTOM\);/);
    assert.match(emitted, /game_parallax\(3, 3, pixels, 5, ARCADE_ALIGN_LEFT\);/);
    assert.match(emitted, /game_flag\(2, ARCADE_RELATIVE_TO_CAMERA, true\);/);
    assert.match(emitted, /game_camera_follow\(0\);/);
    assert.match(emitted, /game_camera_at\(value_\d+, value_\d+\);/);
    assert.match(lowerArcadeProbe(cameraSource.replace('scene.cameraFollowSprite(hero)', 'scene.cameraFollowSprite(null)')),
        /game_camera_follow\(-1\);/);
});

for (const [label, before, after, diagnostic] of [
    ['Boolean camera coordinates', 'manualX, manualY', 'true, manualY', /Expected an Arcade number value/],
    ['non-sprite camera targets', 'scene.cameraFollowSprite(hero)', 'scene.cameraFollowSprite(0)', /named Arcade sprite or null/],
    ['an unknown background alignment', 'BackgroundAlignment.Left', 'BackgroundAlignment.North', /Expected an Arcade background alignment/],
    ['a computed layer distance', ', 2, BackgroundAlignment.Bottom', ', manualX, BackgroundAlignment.Bottom', /Expected an integer literal/],
    ['a fourth layer argument', ', 2, BackgroundAlignment.Bottom', ', 2, BackgroundAlignment.Bottom, 0', /optional distance and alignment/],
    ['layer registration inside a callback', '    hero.x += 14', '    scene.addBackgroundLayer(img`9`)', /parallax background layers at startup/]
]) {
    test(`the camera profile refuses ${label} at an authored position`, () => {
        assert.ok(cameraSource.includes(before));
        assert.throws(() => lowerArcadeProbe(cameraSource.replace(before, after), 'camera.ts'),
            error => /^camera\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

test('Arcade parallax bounds startup layer count and implements distance defaults', () => {
    const add = '\nscene.addBackgroundLayer(img`6`)';
    const four = cameraSource + add + '\nscene.addBackgroundLayer(img`6`, -1)';
    assert.match(lowerArcadeProbe(four), /game_parallax\(1, 1, pixels, 100, ARCADE_ALIGN_BOTTOM\);/);
    assert.match(lowerArcadeProbe(four), /game_parallax\(1, 1, pixels, 1, ARCADE_ALIGN_BOTTOM\);/);
    assert.throws(() => lowerArcadeProbe(four + add), /up to four parallax background layers/);
});

const tilemapSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/tilemap-game.ts', import.meta.url), 'utf8');
const oneTile = 'tiles.createTilemap(hex`0100010000`, img`.`, [img`5`], TileScale.Eight)';

test('Arcade tilemaps lower named and inline maps, tile placement, and removal', () => {
    const emitted = lowerArcadeProbe(tilemapSource, 'tilemap-game.ts');
    assert.match(emitted, /struct arcade_tilemap tilemap_0 = \{24, 18, 8, tilemap_0_cells, tilemap_0_images, tilemap_0_walls, \d+\};/);
    assert.match(emitted, /struct arcade_tilemap tilemap_1 = \{5, 4, 16, tilemap_1_cells, tilemap_1_images, tilemap_1_walls, \d+\};/);
    assert.match(emitted, /game_set_tilemap\(&tilemap_1\);/);
    assert.match(emitted, /game_set_tilemap\(0\);/);
    assert.match(emitted, /game_place_on_tile\(2, game_tile_location\(3, 2\)\);/);
    assert.match(emitted, /game_place_on_tile\(2, game_tile_location\(value_\d+, value_\d+\)\);/);
    assert.match(lowerArcadeProbe(`tiles.setCurrentTilemap(${oneTile})\n`+source), /game_set_tilemap\(&tilemap_0\);/);
    assert.doesNotMatch(lowerArcadeProbe(`const unused = ${oneTile}\n`+source), /struct arcade_tilemap tilemap_0/);
});

test('Arcade tilemap and image sizes stay whole numbers beside sprite scale names', () => {
    const c = lowerArcadeProbe(`enum Side { Width, Height }
function side (data: tiles.TileMapData, which: Side): number {
    switch (which) {
        case Side.Width: return data.width << data.scale
        case Side.Height: return data.height
    }
}
function across (art: Image): number { return art.width + 1 }
const map = ${oneTile}
scene.setBackgroundColor(side(map, Side.Height) + across(img\`2\`))`, 'sizes.ts');
    assert.match(c, /arcade_invalid_enum_case/);
});

test('Arcade tilemap lists, nullable tilemaps and scoped sprites lower to retained references', () => {
    const lower = body => lowerArcadeProbe(body, 'state.ts');
    const list = lower(`let maps: tiles.TileMapData[] = []
let next: tiles.TileMapData = null
maps = [${oneTile}, ${oneTile}]
maps.push(next)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    next = maps[1]
    if (next != null && next) { tiles.setCurrentTilemap(next) }
    tiles.setCurrentTilemap(maps._pickRandom())
    scene.setBackgroundColor(next.width)
})`);
    assert.match(list, /game_copy_tilemap\(&tilemap_0, __FILE__, __LINE__\)/);
    assert.match(list, /game_list_tilemap_at\(/);
    assert.match(list, /game_require_tilemap\(value_\d+, __FILE__, __LINE__\)\)->width/);
    assert.match(lower(`let maps = [${oneTile}]\ntiles.setCurrentTilemap(maps[0])`), /game_set_tilemap\(game_list_tilemap_at\(/);
    assert.throws(() => lower('let map: tiles.TileMapData = null\nif (map === null) { game.reset() }'),
        /state\.ts:2:\d+ Compare Arcade TileMapData values with == or !=/);
    assert.throws(() => lower(`let maps = [${oneTile}]\nmaps.push(4)`), /Expected an Arcade tiles\.TileMapData value/);

    const scoped = lower(`namespace panel {
    let badge: Sprite = null
    export function show () {
        if (!badge) { badge = sprites.create(img\`3\`) }
        badge.x += 4
    }
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    let made: Sprite = null
    made = sprites.create(img\`2\`)
    made.x = 5
    panel.show()
})`);
    assert.match(scoped, /static struct arcade_sprite_ref \w+;/);
    assert.match(lower(`namespace panel { export const badge: Sprite = sprites.create(img\`3\`) }`),
        /static struct arcade_sprite_ref \w+;/);
    assert.throws(() => lower(`namespace panel { const spare: Sprite = null }`),
        /variable without a value and assign it later/);
});

for (const [label, before, after, diagnostic] of [
    ['non-hex data', '0100010000', '010001000g', /hexadecimal tile bytes/],
    ['zero width', '0100010000', '0000010000', /1 through 256 tiles per axis/],
    ['excess map width', '0100010000', '0101010000', /1 through 256 tiles per axis/],
    ['excess map height', '0100010000', '0100010100', /1 through 256 tiles per axis/],
    ['missing tile bytes', '0100010000', '01000100', /length does not match/],
    ['extra tile bytes', '0100010000', '010001000000', /length does not match/],
    ['missing tile image', '0100010000', '0100010001', /index exceeds the supplied tileset/],
    ['incorrect wall mask dimensions', 'img`.`', 'img`..`', /mask dimensions must match/],
    ['invalid wall index', 'img`.`', 'img`1`', /wall index 2/],
    ['computed tileset', '[img`5`]', 'makeTiles()', /array of 1 through 256 literal/],
    ['oversized tile image', 'img`5`', 'img`555555555`', /up to 8 × 8 pixels/],
    ['unknown scale', 'TileScale.Eight', 'TileScale.Small', /Expected TileScale.Four/]
]) {
    test(`the tilemap profile refuses ${label} at an authored position`, () => {
        assert.throws(() => lowerArcadeProbe(`const invalid = ${oneTile.replace(before, after)}\n` + source, 'tilemap.ts'),
            error => /^tilemap\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

test('Arcade tile placement refuses a number used as a tile location', () => {
    assert.throws(() => lowerArcadeProbe(source + '\ntiles.placeOnTile(cursor, 1)', 'tilemap.ts'),
        /tilemap\.ts:\d+:\d+ Expected an Arcade tile location value/);
});

test('literal tilemaps can use all 65,536 cells', () => {
    const rows = Array(256).fill('.'.repeat(256)).join('\n');
    const largest = `tiles.createTilemap(hex\`00010001${'00'.repeat(65536)}\`, img\`${rows}\`, [img\`5\`], TileScale.Eight)`;
    assert.match(lowerArcadeProbe(`tiles.setCurrentTilemap(${largest})`), /struct arcade_tilemap tilemap_0 = \{256, 256, 8,/);
});

test('the Arcade probe bounds literal tilemap storage', () => {
    const set = `\ntiles.setCurrentTilemap(${oneTile})\n`;
    assert.doesNotThrow(() => lowerArcadeProbe(source + set.repeat(256)));
    assert.throws(() => lowerArcadeProbe(source + set.repeat(257)), /up to 256 tilemap instances/);
});

const wallSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/wall-game.ts', import.meta.url), 'utf8');

test('Arcade wall masks and synchronous location fields lower into the native movement path', () => {
    const emitted = lowerArcadeProbe(wallSource, 'wall-game.ts');
    assert.match(emitted, /static unsigned char tilemap_0_walls\[\] = \{/);
    assert.match(emitted, /struct arcade_tilemap tilemap_0 = \{12, 10, 8, tilemap_0_cells, tilemap_0_images, tilemap_0_walls, \d+\};/);
    assert.match(emitted, /arcade_wall_hit_0\(unsigned wall_slot, int32_t wall_column, int32_t wall_row\)/);
    assert.match(emitted, /wall_column[\s\S]*?wall_row/);
    assert.match(emitted, /game_flag\(0, ARCADE_GHOST_THROUGH_WALLS, true\);/);
});

for (const [label, before, after, diagnostic] of [
    ['too many registrations', 'let hits = 0', 'scene.onHitWall(SpriteKind.Player, (one, two) => {})\n'.repeat(16) + 'let hits = 0', /up to 16 wall hit registrations/],
    ['an extra parameter', 'location: tiles.Location', 'location: tiles.Location, more: number', /sprite and location parameters/],
    ['an unsupported location member', 'location.column === 4', 'location.address === 4', /Use column or row/],
    ['movement while a tile handler can wait', '    hits += 1', '    target.x += 1\n})\nscene.onOverlapTile(SpriteKind.Player, sprites.builtin.brick, () => {\n    pause(1)', /Move sprites outside a wall callback while tile callbacks can wait/],
]) {
    test(`the wall profile refuses ${label} at an authored position`, () => {
        assert.ok(wallSource.includes(before));
        assert.throws(() => lowerArcadeProbe(wallSource.replace(before, after), 'walls.ts'),
            error => /^walls\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

test('a tile handler scales other sprites but refuses to dispatch itself again', () => {
    const source = body => 'const other = sprites.create(img`2`, SpriteKind.Food)\n' +
        `scene.onOverlapTile(SpriteKind.Player, sprites.castle.tilePath5, function (sprite, location) { ${body} })`;
    assert.match(lowerArcadeProbe(source('other.scale = 3'), 'scale.ts'), /game_write_sprite_scale/);
    for (const body of ['sprite.scale = 3', 'sprite.setScale(2, ScaleAnchor.Middle)']) {
        assert.throws(() => lowerArcadeProbe(source(body), 'scale.ts'),
            /^Error: scale\.ts:2:\d+ Scale the overlapping Arcade sprite outside its tile callback/);
    }
});

test('blocking wall music is elided only when the project cannot install a tilemap', () => {
    const source = `
scene.onHitWall(SpriteKind.Projectile, (projectile, location) => {
    sprites.destroy(projectile)
    music.play(music.melodyPlayable(music.jumpDown), music.PlaybackMode.UntilDone)
})
scene.setBackgroundColor(8)
`;
    assert.doesNotMatch(lowerArcadeProbe(source), /game_register_wall_hit/);
    const installMap = `function later() { tiles.setCurrentTilemap(${oneTile}) }
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { later() })
`;
    assert.throws(() => lowerArcadeProbe(installMap + source), /Use blocking Arcade music/);
    const manifest = {name: 'late-map', dependencies: {device: '*'}, files: ['main.ts', 'terrain.ts']};
    const files = {'pxt.json': JSON.stringify(manifest), 'main.ts': source, 'terrain.ts': installMap};
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', files), /Use blocking Arcade music/);
    const legacy = {...manifest, dependencies: {...manifest.dependencies, 'color-coded-tilemap': '*'}, files: ['main.ts']};
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', {'pxt.json': JSON.stringify(legacy), 'main.ts': source}),
        /Use blocking Arcade music/);
});

test('controller events retain their edge and held-state queries in generated C', async () => {
    const controllerSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/controller-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(controllerSource, 'controller-game.ts');
    assert.match(result, /void arcade_up_released\(void\)[\s\S]*?game_move/);
    assert.match(result, /game_button_pressed\(ARCADE_BUTTON_UP\)/);
    assert.match(result, /game_button_pressed\(ARCADE_BUTTON_B\)/);
    assert.match(lowerArcadeProbe(controllerSource +
        '\ncontroller.B.onEvent(ControllerButtonEvent.Released, function () { info.setScore(80) })', 'controller-game.ts'),
    /void arcade_b_released\(void\) \{[^}]*game_info_set\(ARCADE_INFO_SCORE, 80, false\)/);
    assert.throws(() => lowerArcadeProbe(controllerSource.replace('controller.up.isPressed()', 'controller.up.isPressed(1)'),
        'controller-game.ts'), /controller-game\.ts:\d+:\d+ Expected an Arcade call with 0 argument/);
});

test('Arcade intervals precede frame callbacks and frame callbacks keep registration order', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/frame-update-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'frame-update-game.ts');
    const tick = result.split('void arcade_tick(uint64_t millis)')[1].split('void arcade_left')[0];
    assert.match(tick, /game_next_frame_callback[\s\S]*?game_move\(0,[^;]*, 0\);[\s\S]*?game_move\(0, 0, 1\);/);
    assert.match(tick, /arcade_checked_number\(game_runtime_ms\(\), __FILE__, __LINE__\)/);
    assert.match(result.split('void arcade_tick')[0], /game_runtime_ms\(\)/);
    const tooMany = 'game.onUpdate(function () {})\n'.repeat(9);
    assert.throws(() => lowerArcadeProbe(tooMany, 'frame-update-game.ts'),
        /frame-update-game\.ts:9:1 This probe supports up to eight frame callbacks/);
    assert.throws(() => lowerArcadeProbe('game.onUpdate((elapsed) => {})', 'frame-update-game.ts'),
        /frame-update-game\.ts:1:15 Expected a synchronous, parameterless frame callback/);
    assert.throws(() => lowerArcadeProbe('let time = game.runtime(1)', 'frame-update-game.ts'),
        /frame-update-game\.ts:1:12 Expected an Arcade call with 0 argument/);
});

test('Arcade coordinate expressions preserve half-pixel state until the authored integer projection', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/coordinate-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'coordinate-game.ts');
    assert.match(result, /game_position\(0, value_\d+, value_\d+\)/);
    assert.match(result, /game_set_axis\(1, true, 8\)/);
    assert.match(result, /game_sprite_center\(0, true, ARCADE_FLOOR\)/);
    assert.match(result, /game_sprite_center\(0, false, ARCADE_CEIL\)/);
    assert.match(result, /game_sprite_center\(0, true, ARCADE_ROUND\)/);
    assert.match(result, /game_move\(0, -\(int64_t\)\(game_sprite_size\(0, true\)\), 0\)/);
    assert.match(lowerArcadeProbe(source.replace('Math.round(hero.x)', 'hero.x'), 'coordinate-game.ts'),
        /game_write_coordinate\(0, ARCADE_COORD_Y, .*game_sprite_coordinate\(0, ARCADE_COORD_X\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('hero.x -= hero.width', 'hero.x *= hero.width'), 'coordinate-game.ts'),
        /coordinate-game\.ts:\d+:\d+ Use =, \+= or -=/);
    assert.throws(() => lowerArcadeProbe(source.replace('hero.setPosition(originX, originY)', 'hero.setPosition(true, originY)'),
        'coordinate-game.ts'), /coordinate-game\.ts:\d+:\d+ Expected an Arcade number value/);
});

test('literal Arcade tile edits use matching image bytes and typed, inline locations', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-edit-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'tile-edit-game.ts');
    assert.match(result, /game_set_tile\(game_tile_location\(value_\d+, 1\), &(arcade_tile_\d+)\);[\s\S]*?game_tile_equals\(game_tile_location\(value_\d+, 1\), &\1\)/);
    assert.match(result, /game_set_wall\(game_tile_location\(4, 1\), true\)/);
    assert.match(result, /game_tile_is_wall\(game_tile_location\(-1, 1\)\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('tiles.getTileLocation(4, 1), true', '4, true'),
        'tile-edit-game.ts'), /tile-edit-game\.ts:\d+:\d+ Expected an Arcade tile location value/);
    assert.throws(() => lowerArcadeProbe(source.replace('tiles.getTileLocation(4, 1), true', 'tiles.getTileLocation(4, 1), 1'),
        'tile-edit-game.ts'), /tile-edit-game\.ts:\d+:\d+ Expected an Arcade boolean value/);
    assert.match(lowerArcadeProbe(wallSource.replace('hits += 1', 'tiles.setWallAt(location, false)'), 'wall-game.ts'),
        /arcade_wall_hit_0\([\s\S]*?game_set_wall\(/);
});

test('named Arcade images resolve in tilemaps, edits, sprites and backdrops', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/named-images-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'named-images-game.ts');
    assert.match(result, /game_backdrop\(1, 1, pixels\)/);
    assert.match(result, /game_sprite\(0, 4, 4, pixels, \d+\)/);
    assert.match(result, /game_image\(1, 2, 2, pixels\)/);
    assert.match(result, /game_set_tile\(game_tile_location\(value_\d+, 1\), &arcade_tile_\d+\)/);
    const withoutScoreId = code => code.replace(/arcade_score_id\[65\] = "\w+"/, '');
    assert.equal(withoutScoreId(lowerArcadeProbe(source.replace('const heroImage', 'let heroImage'), 'named-images-game.ts')),
        withoutScoreId(result));
    assert.throws(() => lowerArcadeProbe(source.replace('myTiles.closedGate]', 'myTiles.missing]'), 'named-images-game.ts'),
        /named-images-game\.ts:\d+:\d+ Unknown Arcade image asset “myTiles.missing”/);
    assert.throws(() => lowerArcadeProbe(source.replace('export const empty', 'const empty'), 'named-images-game.ts'),
        /named-images-game\.ts:\d+:\d+ Use a private Arcade namespace image by its own name/);
    assert.throws(() => lowerArcadeProbe(source.replace('sprites.create(heroImage', 'sprites.create(myTiles.wide')
        .replace('namespace myTiles {', `namespace myTiles {\n    export const wide = img\`${'2'.repeat(513)}\``),
    'named-images-game.ts'), /named-images-game\.ts:\d+:\d+ Expected a rectangular Arcade image up to 512 × 512/);
});

test('Arcade tile overlap binds the watched image and callback location to native tile edits', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-contact-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'tile-contact-game.ts');
    assert.match(result, /game_register_tile_overlap\(1000, &arcade_tile_\d+, arcade_tile_overlap_0\)/);
    assert.match(result, /arcade_tile_overlap_0\(unsigned tile_slot, int32_t tile_column, int32_t tile_row\)[\s\S]*?game_set_tile\(\(struct arcade_tile_location\)\{tile_column, tile_row, true\},/);
    assert.match(result, /ARCADE_GHOST_THROUGH_TILES/);
    assert.match(lowerArcadeProbe(source.replace('points += 1', 'hero.x += 1'), 'tile-contact-game.ts'),
        /game_move\(0, 1, 0\)/);
    for (const destroy of ['sprites.destroy(player)', 'player.destroy()']) {
        assert.match(lowerArcadeProbe(source.replace('points += 1', destroy)), /game_destroy\(tile_slot\)/);
    }
    assert.match(lowerArcadeProbe(source.replace('points += 1', 'hero.destroy()'), 'tile-contact-game.ts'),
        /game_destroy\(0\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('location.column >= 2', 'location.address >= 2'), 'tile-contact-game.ts'),
        /tile-contact-game\.ts:\d+:\d+ Use column or row/);
});

test('Arcade tile contact dialogs retain sprite, location and scoped locals across dismissals', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-contact-game.ts', import.meta.url), 'utf8');
    const withDialog = source.replace('    if (location.row', `    let award = location.column
    if (award > 0) {
        game.splash("Coin")
        award += Math.floor(player.x)
    }
    game.showLongText("Collect " + award, DialogLayout.Bottom)
    points += award
    if (location.row`);
    const result = lowerArcadeProbe(withDialog, 'tile-dialog.ts');
    assert.match(result, /game_capture_sprite\(tile_slot\)/);
    assert.match(result, /game_resolve_contact_sprite\(locals->contact_sprite, __FILE__, __LINE__\)/);
    assert.match(result, /locals->contact_column/);
    assert.match(result, /struct arcade_tile_overlap_0_locals/);
    assert.match(result, /game_start_tile_script\(arcade_tile_overlap_0_step, &locals, sizeof locals\)/);
    assert.equal(result.match(/game_fiber_wait_for_dialog\(fiber, [12]\)/g).length, 2);
    assert.match(result, /arcade_resume_2:;[\s\S]*?locals->value_\d+/);
    const mixed = lowerArcadeProbe(withDialog.replace('game.splash("Coin")',
        'pause(100)\n        pauseUntil(() => award > 0)\n        game.splash("Coin")'), 'tile-waits.ts');
    assert.match(mixed, /game_fiber_pause\(fiber, 100, 1\)/);
    assert.match(mixed, /game_fiber_wait_until\(fiber, arcade_fiber_condition_0, 0, 2\)/);
});

test('Arcade sends explicit tile moves through the controller fiber with scoped locals', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-frame-dialog-game.ts', import.meta.url), 'utf8');
    const moving = source.replace('    hero.vx = 450', `    const distance = 3
    if (distance > 0) {
        hero.x += distance
        game.splash("Continue")
        marker.setPosition(distance * 10, 29)
    }`);
    const result = lowerArcadeProbe(moving, 'button-tile-dialog.ts');
    assert.match(result, /struct arcade_b_fiber_locals/);
    assert.match(result, /game_move\(0, locals->value_\d+, 0\);[\s\S]*?game_fiber_wait_for_tile\(fiber, 1\)/);
    assert.match(result, /game_dialog_splash\(u"Continue", NULL, NULL\);[\s\S]*?game_fiber_wait_for_dialog\(fiber, 2\)/);
    assert.match(result, /game_fiber_wait_for_tile\(fiber, 3\)/);
    const withoutDialogs = moving.replace('game.splash("Open the gate")', 'points += 1')
        .replace('game.splash("Continue")', 'marker.x += 1');
    assert.doesNotMatch(lowerArcadeProbe(withoutDialogs), /game_fiber_wait_for_tile/);
});

test('Arcade tile callbacks can destroy the captured sprite after a modal resumes', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-frame-dialog-game.ts', import.meta.url), 'utf8');
    const lowered = lowerArcadeProbe(source.replace('points += 10', 'player.destroy()'));
    assert.match(lowered, /game_destroy\(game_resolve_contact_sprite\(locals->contact_sprite, __FILE__, __LINE__\)\)/);
});

test('Arcade image animation lowers named and literal frames with positioned profile checks', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/image-animation-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'image-animation-game.ts');
    assert.match(result, /struct arcade_image \*const arcade_animation_0\[\]/);
    assert.match(result, /game_start_image_animation\(0, arcade_animation_0, 3, 40, true\)/);
    assert.match(result, /game_stop_image_animation\(0\)/);
    assert.match(lowerArcadeProbe(source.replace('[red, cyanWide, green], 40, true', '[red]')),
        /game_start_image_animation\(0, arcade_animation_0, 1, 500, false\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('[red, cyanWide, green]', '[]'), 'animation.ts'),
        /animation\.ts:\d+:\d+ Expected a literal array of 1 through 32 Arcade image frames/);
    assert.throws(() => lowerArcadeProbe(source.replace(', 40, true)', ', -1, true)'), 'animation.ts'),
        /animation\.ts:\d+:\d+ Integer must be between 0 and 60000/);
    assert.throws(() => lowerArcadeProbe(source.replace(', 40, true)', ', 40, 1)'), 'animation.ts'),
        /animation\.ts:\d+:\d+ Expected an Arcade boolean value/);
    assert.throws(() => lowerArcadeProbe(source.replace('AnimationTypes.ImageAnimation', 'AnimationTypes.Path'),
        'animation.ts'), /animation\.ts:\d+:\d+ Use ImageAnimation, MovementAnimation or All/);
});

test('Arcade velocity lowers integer setters and reads for an admitted scene', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/velocity-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'velocity-game.ts');
    assert.match(result, /game_set_velocity\(0, value_\d+, -23\)/);
    assert.match(result, /game_set_velocity_axis\(0, false, 0\)/);
    assert.match(result, /game_sprite_coordinate\(0, ARCADE_COORD_VX\)/);
    assert.doesNotThrow(() => lowerArcadeProbe(`tiles.setCurrentTilemap(${oneTile})\n` + source, 'velocity-game.ts'));
    const registeredOverlap = source +
        '\nlet rival = sprites.create(img`2`, SpriteKind.Enemy)' +
        '\nsprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, (player, foe) => {})';
    assert.match(lowerArcadeProbe(registeredOverlap, 'velocity-game.ts'), /game_register_overlap\(1000, 1002, arcade_overlap_0\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('ship.vy = 0', 'ship.vy = false'), 'velocity-game.ts'),
        /velocity-game\.ts:\d+:\d+ Expected an Arcade number value/);
});

test('Arcade wall callbacks lower direct writes to the collision sprite velocity', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/velocity-walls-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'velocity-walls-game.ts');
    assert.match(result, /game_set_velocity\(0, 160, 70\)/);
    assert.match(result, /game_set_wall\(game_tile_location\(5, 3\), false\)/);
    assert.match(result, /game_sprite_coordinate\(0, ARCADE_COORD_VX\)/);
    const active = lowerArcadeProbe(source.replace('verticalHit = true', 'target.vx = 0'), 'velocity-walls-game.ts');
    assert.match(active, /const struct arcade_sprite_ref velocity_target = game_capture_sprite\(wall_slot\);/);
    const method = lowerArcadeProbe(source.replace('verticalHit = true', 'target.setVelocity(0, 2.5)'), 'velocity-walls-game.ts');
    assert.match(method, /game_capture_sprite\(wall_slot\);\s+const double velocity_x = \(double\)\(0\);\s+const double velocity_y = 2.5;\s+game_velocity_precise\(game_resolve_sprite\(velocity_target,/);
    assert.match(lowerArcadeProbe(source.replace('collected = true', 'target.setVelocity(1, 0)'), 'velocity-walls-game.ts'),
        /game_set_velocity\(tile_slot, 1, 0\)/);
});

test('Arcade controller movement lowers independent speeds and explicit fractional projections', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/controller-movement-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'controller-movement-game.ts');
    assert.match(result, /game_control_sprite\(0, 100, 75\)/);
    assert.match(result, /game_control_sprite\(0, 100, 0\)/);
    assert.match(result, /game_sprite_velocity_rounded\(0, true, ARCADE_ROUND\)/);
    assert.match(lowerArcadeProbe(source.replace('controller.moveSprite(hero, 100, 75)', 'controller.moveSprite(hero)')),
        /game_control_sprite\(0, 100, 100\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('controller.moveSprite(hero, 100, 75)', 'controller.moveSprite(hero, true, 75)'),
        'controller-movement-game.ts'), /controller-movement-game\.ts:\d+:\d+ Expected an Arcade number value/);
    assert.throws(() => lowerArcadeProbe(source.replace('controller.moveSprite(hero, 100, 75)', 'controller.moveSprite(0, 100, 75)'),
        'controller-movement-game.ts'), /controller-movement-game\.ts:\d+:\d+ Expected a named Arcade sprite/);
});

test('Arcade viewport flags lower for a scene with or without a tilemap', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/screen-edges-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'screen-edges-game.ts');
    assert.match(result, /game_flag\(0, ARCADE_STAY_IN_SCREEN, true\)/);
    assert.match(result, /game_flag\(0, ARCADE_STAY_IN_SCREEN, false\)/);
    assert.match(result, /game_flag\(1, ARCADE_BOUNCE_ON_WALL, true\)/);
    assert.match(result, /game_flag\(2, ARCADE_AUTO_DESTROY, true\)/);
    assert.match(lowerArcadeProbe(`tiles.setCurrentTilemap(${oneTile})\n` + source, 'screen-edges-game.ts'),
        /game_flag\(1, ARCADE_BOUNCE_ON_WALL, true\)/);
    assert.doesNotThrow(() => lowerArcadeProbe(`tiles.setCurrentTilemap(${oneTile})\n` +
        source.replace('setBounceOnWall(true)', 'setBounceOnWall(false)'), 'screen-edges-game.ts'));
    assert.throws(() => lowerArcadeProbe(source.replace('setStayInScreen(true)', 'setStayInScreen(1)'), 'screen-edges-game.ts'),
        /screen-edges-game\.ts:\d+:\d+ Expected an Arcade boolean value/);
});

test('Arcade tile wall responses lower alongside ghosting and wall callbacks', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-wall-response-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'tile-wall-response-game.ts');
    assert.match(result, /game_flag\(0, ARCADE_BOUNCE_ON_WALL, true\)/);
    assert.match(result, /game_flag\(1, ARCADE_BOUNCE_ON_WALL, true\)/);
    assert.match(result, /game_flag\(2, ARCADE_DESTROY_ON_WALL, true\)/);
    assert.match(result, /game_flag\(3, ARCADE_GHOST_THROUGH_WALLS, true\)/);
    assert.match(result, /game_register_wall_hit\(1, arcade_wall_hit_0\)/);
});

test('Arcade follows generation-tracked targets and lowers plain and animated speech', () => {
    const source = `
const target = sprites.create(img\`5\`, SpriteKind.Player)
const actor = sprites.create(img\`2\`, SpriteKind.Enemy)
actor.follow(target)
actor.follow(null, 0)
actor.unfollow()
actor.sayText("Ready", 120, false, 1, 7)
actor.sayText(null)
`;
    const result = lowerArcadeProbe(source, 'follow-speech.ts');
    assert.match(result, /game_follow_sprite\(1, 0, 100, 400\)/);
    assert.match(result, /game_follow_sprite\(1, -1, 0, 400\)/);
    assert.match(result, /game_follow_sprite\(1, -1, 0, 0\)/);
    assert.match(result, /game_sprite_say_text\(1, u"Ready", 120, 1, 7\)/);
    assert.match(result, /game_sprite_say_text\(1, u"", -1, 15, 1\)/);
    const animated = lowerArcadeProbe(source.replace('120, false', '120, true'), 'follow-speech.ts');
    assert.match(animated, /game_sprite_say_text_with_animation\(1, u"Ready", 120, true, 1, 7\)/);
    const conditional = lowerArcadeProbe(source.replace('120, false', '120, controller.A.isPressed()'), 'follow-speech.ts');
    assert.match(conditional, /game_sprite_say_text_with_animation\(1, u"Ready", 120, game_button_pressed/);
    assert.throws(() => lowerArcadeProbe(source.replace('120, false', '120, 1'), 'follow-speech.ts'),
        /follow-speech\.ts:\d+:\d+ Expected an Arcade boolean value/);
});

test('Arcade acceleration and friction lower guarded fixed-point reads and writes', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/acceleration-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'acceleration-game.ts');
    assert.match(result, /game_set_motion_rate\(0, true, false, 73\)/);
    assert.match(result, /game_set_motion_rate\(0, false, false,/);
    assert.match(result, /game_set_motion_rate\(1, false, true, 25000\)/);
    assert.match(result, /game_sprite_motion_rate\(0, false, true\)/);
    const compound = lowerArcadeProbe(source.replace('falling.ax = 73', 'falling.ax += 73'), 'acceleration-game.ts');
    assert.match(compound, /game_sprite_motion_rate\(motion_target\.slot, true, false\);/);
    assert.throws(() => lowerArcadeProbe(source.replace('falling.ax = 73', 'falling.ax *= 73'), 'acceleration-game.ts'),
        /acceleration-game\.ts:\d+:\d+ Use =, \+= or -= to change Arcade sprite acceleration or friction/);
    assert.match(lowerArcadeProbe(source.replace('falling.ax = 73', 'falling.ax = 0.1'), 'acceleration-game.ts'),
        /game_set_motion_rate\(0, true, false, 0\.1\)/);
});

test('Arcade deferred overlap can change both moving sprites after contact', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/moving-overlap-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'moving-overlap-game.ts');
    const handler = result.split('static void arcade_overlap_0(unsigned actor_0, unsigned actor_1)')[1].split('void arcade_start')[0];
    assert.match(handler, /game_set_velocity_axis\(actor_1, true, -100\)/);
    assert.match(handler, /game_set_velocity_axis\(actor_0, true, 0\)/);
    assert.match(handler, /game_destroy\(actor_0\)/);
});

test('Arcade emits distinct callbacks for repeated and reversed overlap pairs', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/overlap-registrations-game.ts', import.meta.url), 'utf8');
    const registrations = [...lowerArcadeProbe(source).matchAll(/game_register_overlap\((\d+), (\d+), arcade_overlap_(\d+)\)/g)];
    assert.deepEqual(registrations.map(match => match.slice(1).map(Number)),
        [[1001, 1000, 0], [1002, 1000, 1], [1000, 1002, 2], [1001, 1002, 3], [1, 1002, 4]]);
});

test('Arcade tile handlers receive the triggering sprite and support repeated registrations', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-registrations-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'tile-registrations-game.ts');
    const registrations = [...result.matchAll(/game_register_tile_overlap\((\d+), (&arcade_tile_\d+), arcade_tile_overlap_(\d+)\)/g)];
    assert.deepEqual(registrations.map(match => [Number(match[1]), Number(match[3])]), [[1000, 0], [1000, 1], [1002, 2]]);
    assert.equal(registrations[0][2], registrations[1][2]);
    assert.match(result, /game_image\(tile_slot, 2, 2, pixels\)/);
    const extra = '\nscene.onOverlapTile(SpriteKind.Player, coin, (runner, contact) => {})';
    assert.match(lowerArcadeProbe(source + extra.repeat(61)), /game_register_tile_overlap\(1000, &arcade_tile_\d+, arcade_tile_overlap_63\)/);
    assert.throws(() => lowerArcadeProbe(source + extra.repeat(62), 'tile-registrations-game.ts'),
        /tile-registrations-game\.ts:\d+:\d+ Use up to 64 tile overlap registrations/);
});

test('Arcade wall handlers receive the triggering sprite and preserve multiple registrations', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/wall-registrations-game.ts', import.meta.url), 'utf8');
    const result = lowerArcadeProbe(source, 'wall-registrations-game.ts');
    const registrations = [...result.matchAll(/game_register_wall_hit\((\d+), arcade_wall_hit_(\d+)\)/g)];
    assert.deepEqual(registrations.map(match => match.slice(1).map(Number)), [[1000, 0], [1000, 1], [1, 2], [1, 3]]);
    assert.match(result, /game_sprite_coordinate\(wall_slot, ARCADE_COORD_VX\)/);
    assert.match(result, /game_image\(wall_slot, 4, 4, pixels\)/);
    assert.match(result, /game_destroy\(wall_slot\)/);
});

test('Arcade wall callbacks guard placement and velocity changes for another sprite', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/wall-registrations-game.ts', import.meta.url), 'utf8');
    const extra = [
        'scene.onHitWall(SpriteKind.Projectile, (original, at) => {',
        '    tiles.placeOnTile(marker, at)',
        '    marker.setVelocity(-17.5, 0)',
        '})'
    ].join('\n');
    const c = lowerArcadeProbe(source + '\n' + extra, 'other-wall-sprite.ts');
    assert.match(c, /game_place_on_tile\(/);
    assert.doesNotMatch(c, /game_require_other_wall_sprite\(/);
    assert.match(c, /game_velocity_precise\(game_resolve_sprite\(velocity_target,/);
    assert.match(lowerArcadeProbe(source + '\n' + extra.replace('marker, at', 'original, at')), /game_place_on_tile\(/);
    const wait = 'scene.onOverlapTile(SpriteKind.Projectile, brick, (actor, at) => { pause(1) })';
    const withWait = source + '\n' + wait + '\n' + extra;
    const waiting = lowerArcadeProbe(withWait);
    assert.match(waiting, /game_place_on_tile_from_wall\(/);
    assert.match(waiting, /game_capture_sprite\(game_require_other_wall_sprite\(/);
    assert.throws(() => lowerArcadeProbe(withWait.replace('marker, at', 'original, at')),
        /Move sprites outside a wall callback while tile callbacks can wait/);
});

test('Arcade tile locations can be copied, captured, passed and compared with null', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/stored-tile-locations-game.ts', import.meta.url), 'utf8');
    const filename = 'stored-tile-locations-game.ts';
    const result = lowerArcadeProbe(source, filename);
    assert.match(result, /struct arcade_tile_location value_\d+ = \(struct arcade_tile_location\)\{tile_column, tile_row, true\}/);
    assert.match(result, /void arcade_procedure_\d+\(struct arcade_tile_location value_\d+\)/);
    assert.match(result, /game_tile_location_axis\(value_\d+, (?:true|false), __FILE__, __LINE__\)/);
    assert.match(result, /game_place_on_tile\(0, value_\d+\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('target = firstCell', 'target = 42'), filename),
        /stored-tile-locations-game\.ts:\d+:\d+ Expected an Arcade tile location value/);
    assert.throws(() => lowerArcadeProbe(source.replace('saved === null', 'saved === firstCell'), filename),
        /stored-tile-locations-game\.ts:\d+:\d+ Compare an Arcade tile location with null, or a new location with == or !=/);
});

test('Arcade camera shake lowers defaults, overrides and cancellation', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/camera-shake-game.ts', import.meta.url), 'utf8');
    const filename = 'camera-shake-game.ts';
    const result = lowerArcadeProbe(source, filename);
    assert.match(result, /game_camera_shake\(12, 100\)/);
    assert.match(result, /game_camera_shake\(4, 500\)/);
    assert.match(result, /game_camera_shake\(0, 500\)/);
    assert.match(result, /game_camera_shake\(9, 0\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('scene.cameraShake()', 'scene.cameraShake(true)'), filename),
        /camera-shake-game\.ts:\d+:\d+ Expected an Arcade number value/);
    assert.throws(() => lowerArcadeProbe(source.replace('scene.cameraShake()', 'scene.cameraShake(1, 2, 3)'), filename),
        /camera-shake-game\.ts:\d+:\d+ Expected optional Arcade camera shake amplitude and duration/);
});

test('Arcade resolves project image factory names in sprite, animation and backdrop inputs', async () => {
    const manifest = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/project-images/pxt.json', import.meta.url));
    const files = await readArcadeProbeProject(manifest);
    const source = files['main.ts'];
    const result = lowerArcadeProbe(source, 'main.ts', files);
    assert.match(result, /game_sprite\(0, 4, 3, pixels, \d+\)/);
    assert.match(result, /game_sprite\(1, 4, 3, pixels, \d+\)/);
    assert.match(result, /game_backdrop\(4, 4, pixels\)/);
    assert.match(result, /game_start_image_animation\(0, arcade_animation_0, 2, 20, false\)/);
    assert.match(result, /pixels\[\] = \{0, 2, 2, 0, 2, 7, 7, 2, 5, 5, 5, 5\}/);
    assert.throws(() => lowerArcadeProbe(source, 'main.ts'), /main\.ts:3:\d+ Unknown Arcade project image/);

    const imageGallery = JSON.parse(files['images.g.jres']);
    const tileOnly = {'images.g.jres': JSON.stringify({...imageGallery, ship: {...imageGallery.ship, tilemapTile: true}})};
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', tileOnly), /Unknown Arcade project image “Scout ship”/);

    const oversized = source.replace('sprites.create(scout', 'sprites.create(assets.image`wide`');
    const wide = Buffer.alloc(8 + 513 * 4);
    wide.set([0x87, 4, 1, 2, 1, 0, 0, 0]);
    const largerGallery = {'images.g.jres': JSON.stringify({...imageGallery, wide: wide.toString('base64')})};
    assert.throws(() => lowerArcadeProbe(oversized, 'main.ts', largerGallery), /image up to 512 × 512 pixels/);
});

test('Arcade project loader requires manifest-scoped local files', async t => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-probe-project-'));
    t.after(() => rm(directory, {force: true, recursive: true}));
    const manifest = join(directory, 'pxt.json');
    await writeFile(join(directory, 'main.ts'), 'scene.setBackgroundColor(15)');
    await writeFile(join(directory, 'images.g.jres'), '{}');
    await writeFile(join(directory, 'unlisted.g.jres'), '{}');
    const read = async (files, dependencies = {device: '*'}) => {
        await writeFile(manifest, JSON.stringify({files, dependencies}));
        return readArcadeProbeProject(manifest);
    };
    assert.deepEqual(Object.keys(await read(['main.ts', 'images.g.jres'])), ['main.ts', 'images.g.jres', 'pxt.json']);
    await writeFile(join(directory, 'tutorial.md'), '# Move a sprite');
    await writeFile(join(directory, 'tutorial-info-cache.json'), '{}');
    assert.deepEqual(Object.keys(await read(['main.ts', 'tutorial.md', 'pxt.json', 'tutorial-info-cache.json'],
        {device: '*', animation: '*', controller: '*'})), ['main.ts', 'tutorial.md', 'tutorial-info-cache.json', 'pxt.json']);
    await mkdir(join(directory, 'docs', 'guide'), {recursive: true});
    await writeFile(join(directory, 'lesson.md'), '# A root-level guide');
    await writeFile(join(directory, 'docs', 'guide', 'lesson.md'), '# Nested guide');
    await writeFile(join(directory, '_history'), '[]');
    const withMetadata = await read(['main.ts', 'lesson.md', 'docs/guide/lesson.md', '_history']);
    assert.deepEqual(Object.keys(withMetadata), ['main.ts', 'lesson.md', 'docs/guide/lesson.md', '_history', 'pxt.json']);
    assert.equal(withMetadata['lesson.md'], '# A root-level guide');
    assert.equal(withMetadata['docs/guide/lesson.md'], '# Nested guide');
    const program = lowerArcadeProbe(withMetadata['main.ts'], 'main.ts', withMetadata);
    assert.match(program, /game_background\(15\)/);
    const tsconfig = JSON.stringify({compilerOptions: {target: 'ES5'}, exclude: ['main.ts']});
    await writeFile(join(directory, 'tsconfig.json'), tsconfig);
    const withTsconfig = await read(['main.ts', 'tsconfig.json']);
    assert.equal(withTsconfig['tsconfig.json'], tsconfig);
    const withoutScoreIdentity = code => code.replace(/^const char arcade_score_id.*$/m, '');
    assert.equal(withoutScoreIdentity(lowerArcadeProbe(withTsconfig['main.ts'], 'main.ts', withTsconfig)),
        withoutScoreIdentity(lowerArcadeProbe(withTsconfig['main.ts'], 'main.ts')));
    await assert.rejects(read(['main.ts', 'docs/tsconfig.json']), /Unsupported Linux Arcade project file/);
    await assert.rejects(read(['main.ts', 'docs/absent.md']), /ENOENT/);
    for (const unsafePath of ['../lesson.md', 'docs/../lesson.md', '/lesson.md', 'docs\\lesson.md']) {
        await assert.rejects(read(['main.ts', unsafePath]), /Unsupported Linux Arcade project file/);
    }
    const outside = await mkdtemp(join(tmpdir(), 'bw-arcade-probe-outside-'));
    t.after(() => rm(outside, {force: true, recursive: true}));
    await writeFile(join(outside, 'lesson.md'), '# Outside the project');
    await symlink(outside, join(directory, 'docs', 'elsewhere'), 'junction');
    await assert.rejects(read(['main.ts', 'docs/elsewhere/lesson.md']),
        /docs[/\\]elsewhere[/\\]lesson\.md: Project file must stay under its manifest directory/);
    await writeFile(join(directory, 'helpers.ts'), 'const speed = 3');
    assert.deepEqual(Object.keys(await read(['helpers.ts', 'main.ts'])), ['helpers.ts', 'main.ts', 'pxt.json']);
    await writeFile(join(directory, 'docs', 'guide', 'setup.ts'), 'scene.setBackgroundColor(speed)');
    const helpers = await read(['main.ts', 'helpers.ts', 'docs/guide/setup.ts']);
    const ordered = lowerArcadeProbe(helpers['main.ts'], 'main.ts', helpers);
    assert.match(ordered, /#line 1 "docs\/guide\/setup\.ts"\s+game_background\([^)]*\);[\s\S]*?#line 1 "main\.ts"\s+game_background\(15\);/);
    await assert.rejects(read(['main.ts', 'pxt_modules/device/source.ts']), /Unsupported Linux Arcade project file/);
    await assert.rejects(read(['main.ts', 'docs/guide/images.g.ts']), /Unsupported Linux Arcade project file/);
    await writeFile(join(directory, 'images.g.ts'), '// generated');
    await assert.rejects(read(['main.ts', 'images.g.ts']), /needs a declared matching JRES file/);
    await assert.rejects(read(['main.ts', 'helpers.js']), /Unsupported Linux Arcade project file/);
    await assert.rejects(read(['main.ts', '../images.g.jres']), /Unsupported Linux Arcade project file/);
    await assert.rejects(read(['main.ts', 'main.ts']), /List main.ts and each project file exactly once/);
    await assert.rejects(read(['main.ts', 'absent.g.jres']), /ENOENT/);
    await assert.rejects(read(['main.ts'], {device: '*', extension: 'github:someone/example', tilemaps: '*'}), {
        message: /Unsupported dependencies: "extension" "github:someone\/example", "tilemaps" "\*"\./,
        unsupportedDependencies: [['extension', 'github:someone/example'], ['tilemaps', '*']]
    });
    await writeFile(join(directory, 'images.g.jres'), 'bad json');
    await assert.rejects(read(['main.ts', 'images.g.jres']), /images\.g\.jres:/);
});

test('Arcade Timers require the pinned dependency and guard keyed callback semantics', () => {
    const source = 'timer.throttle("hits", 120, () => { scene.setBackgroundColor(6) })';
    const project = {'pxt.json': JSON.stringify({files: ['main.ts'],
        dependencies: {device: '*', Timers: 'github:microsoft/arcade-timers#v1.1.0'}})};
    assert.throws(() => lowerArcadeProbe(source, 'main.ts'), /Declare the pinned Arcade Timers/);
    const output = lowerArcadeProbe(source, 'main.ts', project);
    assert.match(output, /game_throttle_ready\(timer_key\)/);
    assert.match(output, /game_throttle_hold\(timer_key, timer_delay\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('"hits"', '12'), 'main.ts', project),
        /Expected an Arcade text value/);
    assert.throws(() => lowerArcadeProbe(source.replace('scene.setBackgroundColor(6)', 'pause(100)'),
        'main.ts', project), /Use a throttle callback that completes without waiting/);
});

test('pinned Tilemaps uses separate WorldMap bindings and aliases a declared TileMapData', async () => {
    const source = [
        'const map = tiles.createTilemap(hex`0100010000`, img`.`, [img`.`], TileScale.Four)',
        'const room: tiles.WorldMap = tiles.createSmallMap(map)',
        'tiles.loadMap(room)',
        'let span = tiles.tilemapColumns() + tiles.tilemapRows() + tiles.tileWidth()',
        'tiles.destroySpritesOfKind(SpriteKind._TileSprite)'
    ].join('\n');
    const read = version => readArcadeProbeProject('pxt.json', key => key === 'pxt.json' ?
        JSON.stringify({files: ['main.ts'], dependencies: {device: '*', tilemaps: version}}) : source);
    // extension-lock.json does not hold this version.
    await assert.rejects(read('github:microsoft/pxt-tilemaps#v1.9.0'), /Tilemaps v1\.12\.0/);
    const files = await read(ARCADE_TILEMAPS_SPEC);
    const lower = code => lowerArcadeProbe(code, 'world-map.ts', {...files, 'main.ts': code});
    const result = lower(source);
    assert.match(result, /game_destroy_sprites\(1003\); game_set_tilemap\(&tilemap_0\)/);
    assert.match(result, /game_tilemap_dimension\(true\)/);
    assert.match(result, /game_tilemap_dimension\(false\)/);
    assert.match(result, /game_tilemap_width\(\)/);
    assert.throws(() => lower(source.replace('tiles.loadMap(room)', 'tiles.loadMap(map)')), /declared tiles\.WorldMap/);
    assert.throws(() => lower(source.replace('tiles.loadMap(room)', 'tiles.loadMap(null)')), /retain its rendered layer/);
    const indexed = source.replace('tiles.loadMap(room)', [
        'let rooms: tiles.WorldMap[] = []',
        'function init() { rooms = [room, tiles.createMap(map)] }',
        'init()',
        'let selected = 1',
        'tiles.loadMap(rooms[selected])'
    ].join('\n'));
    const list = lower(indexed);
    assert.match(list, /game_init_worldmap_list\(&arcade_worldmap_list_0, arcade_worldmap_initial_0, 2/);
    assert.match(list, /game_worldmap_at\(&arcade_worldmap_list_0, value_\d+/);
    assert.throws(() => lower(indexed.replace('rooms = [room, tiles.createMap(map)]', 'rooms = []')), /empty WorldMap array only in its declaration/);
    assert.throws(() => lowerArcadeProbe(source, 'world-map.ts'), /Declare the pinned Tilemaps v1\.12\.0/);
});

test('Arcade polygon helpers receive one mutable image and four ordered vertices', () => {
    const source = [
        'const art = image.create(12, 12)',
        'let left = 2',
        'helpers.imageFillPolygon4(art, left++, -2.5, 6, 2, 8, 8, 1, 9, 5)'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'polygon.ts');
    assert.match(c, /game_fill_image_polygon4\([^,]+, \(int32_t\[8\]\)\{/);
    assert.match(c, /game_to_int32\(-\(2\.5\)\)/);
    assert.throws(() => lowerArcadeProbe(source.replace(', 1, 9, 5)', ', 1, 9)')),
        /Expected an Arcade call with 10 argument/);
});

test('Arcade local scientific literals use fractional storage and integer consumers still require projection', () => {
    const source = [
        'function projection(scale: number) {',
        '    const factor: number = -(390625e-8)',
        '    return Math.floor(factor * scale)',
        '}',
        'scene.setBackgroundColor(projection(-2048))'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'local-fraction.ts');
    assert.match(c, /double value_\d+ = -\(0\.00390625\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('Math.floor(factor * scale)', 'factor * scale')),
        /Expected an Arcade number value/);
});

test('Arcade synchronous sprite events can install and clear managed sprite bindings', () => {
    const source = [
        'let replacement: Sprite = null',
        'sprites.onCreated(SpriteKind.Player, original => {',
        '    replacement = sprites.create(img`7`, SpriteKind.Food)',
        '    replacement.x = 24',
        '})',
        'sprites.onDestroyed(SpriteKind.Player, original => { replacement = null })',
        'let player = sprites.create(img`2`, SpriteKind.Player)'
    ].join('\n');
    const result = lowerArcadeProbe(source, 'sprite-replacement.ts');
    assert.match(result, /arcade_sprite_binding_0 = game_spawn_sprite\(1, 1, pixels, 1001,/);
    assert.match(result, /game_set_axis\(game_resolve_sprite\(arcade_sprite_binding_0, __FILE__, __LINE__\), true, 24\)/);
    assert.match(result, /arcade_sprite_binding_0 = ARCADE_NULL_SPRITE;/);
    assert.throws(() => lowerArcadeProbe(source.replace('replacement = sprites.create', 'original = sprites.create')),
        /cannot replace its binding/);
});

test('Arcade overlap parameters can shadow global sprites without replacing the outer binding', () => {
    const source = [
        'let enemy = sprites.create(img`2`, SpriteKind.Player)',
        'let target = sprites.create(img`7`, SpriteKind.Enemy)',
        'sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, (player, enemy) => {',
        '    enemy.x = 35',
        '})',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { enemy.x = 55 })'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'overlap-scope.ts');
    assert.match(c, /game_set_axis\(actor_1, true, 35\)/);
    assert.match(c, /game_set_axis\(0, true, 55\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('(player, enemy)', '(enemy, enemy)')),
        /unique sprite name/);
});

test('Arcade Sprite equality uses captured identity even when a target is a fixed sprite', () => {
    const source = `
let fixed = sprites.create(img\`2\`, SpriteKind.Player)
function matches(other: Sprite): boolean {
    return other === fixed && fixed != null
}
if (matches(fixed)) scene.setBackgroundColor(9)
`;
    const c = lowerArcadeProbe(source);
    assert.match(c, /game_same_sprite\([^,]+, game_capture_sprite\(0\), true\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('other === fixed', 'other === 1')),
        /Expected an Arcade sprite reference value/);
});

test('Arcade class parameters can shadow an authored namespace', () => {
    const source = [
        'namespace orbit {',
        '    export class Angle {',
        '        value: number = 42',
        '        read(): number { return this.value }',
        '    }',
        '    export function read(): number { return 7 }',
        '    export function value(orbit: Angle): number { return orbit.read() }',
        '}',
        'const angle = new orbit.Angle()',
        'info.setScore(orbit.value(angle) + orbit.read())'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'namespace-parameter-shadow.ts');
    assert.match(code, /game_info_set\(ARCADE_INFO_SCORE,/);
});

test('Arcade parameters can shadow procedure names without rebinding the outer procedure', () => {
    const source = `
function value(): number { return 7 }
function adjust(value: number): number {
    value += 2
    return value
}
scene.setBackgroundColor(adjust(value()))
`;
    const c = lowerArcadeProbe(source, 'parameter-shadow.ts');
    assert.match(c, /arcade_procedure_1\(arcade_procedure_0\(\)\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('return value\n}', 'return value()\n}'), 'parameter-shadow.ts'),
        /parameter-shadow\.ts:5:\d+ Expected a supported integer or Boolean expression/);
    const handler = `
function named(n: number) { scene.setBackgroundColor(n + 1) }
function forward(named: (n: number) => void) { named(5) }
forward(named)
`;
    assert.match(lowerArcadeProbe(handler), /chosen\(argument_0\);/);
});

test('Arcade project maps use the pinned gallery names and generate fresh inline loads', async () => {
    const manifest = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/project-tilemaps/pxt.json', import.meta.url));
    const files = await readArcadeProbeProject(manifest);
    const source = files['main.ts'];
    const result = lowerArcadeProbe(source, 'main.ts', files);
    assert.match(result, /struct arcade_tilemap tilemap_0 = \{8, 4, 16, tilemap_0_cells, tilemap_0_images, tilemap_0_walls, 3\}/);
    assert.match(result, /game_set_tilemap\(&tilemap_0\)/);
    assert.match(result, /game_set_tilemap\(&tilemap_1\)/);
    assert.match(result, /game_set_fresh_tilemap\(&tilemap_2, tilemap_2_cells_initial, tilemap_2_walls_initial, 3\)/);
    assert.match(result, /tilemap_2_walls_initial\[\] = \{\s+0, 0, 0, 0, 0, 0, 0, 0,\s+0, 0, 0, 1, 0, 0, 0, 0/);
    assert.match(result, /game_set_tile\(value_\d+, &arcade_tile_\d+\)/);
    assert.throws(() => lowerArcadeProbe(source, 'main.ts'), /main\.ts:4:\d+ Unknown Arcade project tilemap “Workshop”/);
    assert.throws(() => lowerArcadeProbe(source.replace('assets.tile', 'assets.image'), 'main.ts', files),
        /Unknown Arcade project image “Open gate”/);
    const updateGallery = update => {
        const gallery = JSON.parse(files['tilemap.g.jres']);
        update(gallery);
        return {...files, 'tilemap.g.jres': JSON.stringify(gallery)};
    };
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', updateGallery(g => { g.levelA.tileset[1] = 'myTiles.absent'; })),
        /Unknown Arcade tileset image “myTiles.absent”/);
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', updateGallery(g => { g.levelA.data = 'bad base64!'; })),
        /Expected a base64-encoded Arcade project tilemap/);
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', updateGallery(g => {
        const bytes = Buffer.from(Buffer.from(g.levelA.data, 'base64').toString('utf8'), 'hex');
        g.levelA.data = Buffer.from(bytes.subarray(0, -1).toString('hex')).toString('base64');
    })), /Project tilemap cells and wall mask must match the map dimensions/);
    const resized = (width, height) => lowerArcadeProbe(source, 'main.ts', updateGallery(g => {
        const bytes = Buffer.alloc(5 + width * height + Math.ceil(width * height / 2));
        bytes[0] = 16;
        bytes.writeUInt16LE(width, 1);
        bytes.writeUInt16LE(height, 3);
        g.levelA.data = Buffer.from(bytes.toString('hex')).toString('base64');
    }));
    assert.match(resized(255, 255), /tilemap_0 = \{255, 255, 16,/);
    // PXT reads a generated 256-tile axis as one tile.
    assert.match(resized(256, 4), /tilemap_0 = \{1, 4, 16,/);
    assert.match(resized(8, 256), /tilemap_0 = \{8, 1, 16,/);
});

test('Arcade project animation aliases share frames with independent playback settings', async () => {
    const manifest = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/project-animations/pxt.json', import.meta.url));
    const files = await readArcadeProbeProject(manifest);
    const source = files['main.ts'];
    const result = lowerArcadeProbe(source, 'main.ts', files);
    assert.deepEqual([...result.matchAll(/game_start_image_animation\((\d+), (arcade_animation_\d+), (\d+), (\d+), (true|false)\)/g)]
        .map(match => match.slice(1)), [
        ['0', 'arcade_animation_0', '3', '40', 'true'],
        ['1', 'arcade_animation_0', '3', '500', 'false'],
        ['0', 'arcade_animation_0', '3', '60', 'false']
    ]);
    assert.doesNotMatch(result, /struct arcade_image \*const arcade_animation_1/);
    assert.throws(() => lowerArcadeProbe(source.replace('Trail cycle', 'myAnimations.walk'), 'main.ts', files),
        /Unknown Arcade project animation “myAnimations.walk”/);
    assert.throws(() => lowerArcadeProbe(source.replace('const trail', 'let trail'), 'main.ts', files),
        /Declare each named Arcade animation in its own const statement/);

    const gallery = JSON.parse(files['images.g.jres']);
    const asset = gallery['myAnimations.walk'];
    gallery['myAnimations.walk'] = {...asset, data: 'invalid'};
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', {...files, 'images.g.jres': JSON.stringify(gallery)}),
        /main\.ts:4:\d+ Invalid Arcade project animation “Trail cycle”/);
    gallery['myAnimations.walk'] = encodeAnimationJres({id: 'walk', name: 'Trail cycle', namespace: 'myAnimations',
        width: 513, height: 1, intervalMs: 180, frames: [{pixels: new Uint8Array(513)}]});
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', {...files, 'images.g.jres': JSON.stringify(gallery)}),
        /Expected Arcade animation frames up to 512 × 512 pixels/);
});

test('Arcade gameplay batch lowers cross-file references, tile navigation, lifespan and camera queries', async () => {
    const folder = new URL('../scripts/probes/arcade-linux-aot/project-gameplay-batch/', import.meta.url);
    const files = Object.fromEntries(await Promise.all(
        ['helpers.ts', 'main.ts', 'images.g.jres', 'tilemap.g.jres'].map(async name =>
            [name, await readFile(new URL(name, folder), 'utf8')])));
    files['pxt.json'] = JSON.stringify({files: ['main.ts', 'images.g.jres', 'tilemap.g.jres', 'helpers.ts']});
    const source = files['main.ts'];
    const result = lowerArcadeProbe(source, 'main.ts', files);
    assert.match(result, /#line \d+ "helpers\.ts"/);
    assert.match(result, /game_sprite_tile\(0\)/);
    assert.match(result, /game_neighbor_tile\(value_\d+, 1, 0, __FILE__, __LINE__\)/);
    assert.match(result, /game_tile_location_pixel\(value_\d+, true, __FILE__, __LINE__\)/);
    assert.match(result, /game_sprite\(1, 16, 16, pixels, \d+\)/);
    assert.match(result, /game_sprite\(2, 16, 16, pixels, \d+\)/);
    assert.match(result, /game_place_on_random_tile\(0, &arcade_tile_\d+\)/);
    assert.match(result, /game_camera_property\(ARCADE_CAMERA_TOP\)/);
    assert.match(result, /game_set_lifespan\(4, 45\)/);
    assert.throws(() => lowerArcadeProbe(source, 'main.ts', {...files,
        'helpers.ts': files['helpers.ts'].replace('CollisionDirection.Right', 'CollisionDirection.Diagonal')}),
    /helpers\.ts:\d+:\d+ Use a supported Arcade CollisionDirection/);
    assert.throws(() => lowerArcadeProbe(source.replace('CameraProperty.Top', 'CameraProperty.Unknown'), 'main.ts', files),
        /main\.ts:\d+:\d+ Use a supported Arcade CameraProperty/);
});

const spriteTileQuerySource = await readFile(
    new URL('../scripts/probes/arcade-linux-aot/sprite-tile-query-game.ts', import.meta.url), 'utf8');

test('sprite and tile queries lower to the Linux host and use live sprite kinds', () => {
    const generated = lowerArcadeProbe(spriteTileQuerySource, 'sprite-tile-query-game.ts');
    for (const fragment of [
        'game_screen_dimension(true)', 'game_screen_dimension(false)',
        'game_set_edge(0, ARCADE_EDGE_LEFT, 24)', 'game_sprite_coordinate(0, ARCADE_COORD_TOP)',
        'game_sprite_edge_rounded(3, ARCADE_EDGE_RIGHT', 'game_sprite_z(0)', 'game_sprite_lifespan(0',
        'game_count_sprites(1002)', 'game_destroy_sprites(1002)',
        'game_randint(9, 4)', 'game_randint(1, 1)', 'game_background_color()',
        'game_background(value_1', 'game_tile_count(&arcade_tile_0)', 'game_random_tile(&arcade_tile_0)'
    ]) {
        assert.ok(generated.includes(fragment), fragment);
    }
});

test('the Arcade probe reports unsupported destruction effects at source', () => {
    for (const [original, changed, message] of [
        ['destroyAllSpritesOfKind(SpriteKind.Enemy)', 'destroyAllSpritesOfKind(SpriteKind.Enemy, effects.dissolve)',
            /admitted MakeCode particle effect/]
    ]) {
        assert.ok(spriteTileQuerySource.includes(original));
        assert.throws(() => lowerArcadeProbe(spriteTileQuerySource.replace(original, changed), 'queries.ts'),
            error => /^queries\.ts:\d+:\d+ /.test(error.message) && message.test(error.message));
    }
});

const loopSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/loops-game.ts', import.meta.url), 'utf8');

test('Arcade loops lower to C control flow with one shared event budget', () => {
    const c = lowerArcadeProbe(loopSource, 'loops.ts');
    assert.match(c, /for \(int32_t value_1 = 0;/);
    assert.match(c, /for \(int32_t value_2 = 2;/);
    assert.equal(c.match(/arcade_loop_step\(arcade_loop_budget/g)?.length, 6);
    assert.match(c, /arcade_event_loop_budget = ARCADE_LOOP_LIMIT;[\s\S]*?while/);
    assert.match(c, /do \{[\s\S]*?continue;[\s\S]*?while/);
    assert.match(c, /arcade_remainder\(value_\d+, 4,/);
    assert.match(c, /arcade_min\(8, arcade_max\(0,/);
    assert.match(c, /arcade_idiv\(INT32_MIN, -1\)/);
    assert.match(c, /\? \(4\) : \(15\)/);
    assert.match(lowerArcadeProbe(loopSource.replace('while (count > 0) {', 'while (count) {'), 'loops.ts'),
        /while \(\(\(?value_\d+\)? != 0\)\)/);
});

for (const [before, after, diagnostic] of [
    ['player.x += collected', 'player.x += inner', /“inner” is outside this scope/],
    ['player.x += collected', 'continue', /inside an Arcade loop/],
    ['collected += count', '++player.x', /named integer value/],
    ['let count = 4', 'const count = 4', /“count” is a const value/],
    ['visits === 8 ? 8 : 2', 'visits === 8 ? 8 : false', /Expected an Arcade number value/]
]) {
    test(`Arcade reports an authored diagnostic for ${after}`, () => {
        assert.ok(loopSource.includes(before));
        assert.throws(() => lowerArcadeProbe(loopSource.replace(before, after), 'loops.ts'),
            error => /^loops\.ts:\d+:\d+ /.test(error.message) && diagnostic.test(error.message));
    });
}

test('Arcade initializes typed and const startup sprites and resolves authored sprite kinds', () => {
    const generated = lowerArcadeProbe(loopSource, 'loops.ts');
    assert.match(generated, /game_sprite\(0, 4, 4,/);
    assert.match(generated, /game_sprite\(1, 1, 1,/);
    assert.match(generated, /game_count_sprites\(1003\)/);
    assert.match(generated, /game_destroy_sprites\(1003\)/);
    assert.throws(() => lowerArcadeProbe(loopSource.replace('export const Decoration', 'export const Player'), 'loops.ts'),
        /Declare a unique Arcade sprite kind/);
    assert.throws(() => lowerArcadeProbe(loopSource.replace('player.x += collected',
        'badge.destroy()\n    badge = sprites.create(img`3`, SpriteKind.Decoration)'), 'loops.ts'),
    /A const sprite binding cannot be reassigned/);
});

test('Arcade supports a scene without named sprites', () => {
    assert.match(lowerArcadeProbe('scene.setBackgroundColor(7)'), /game_background\(7\)/);
});

test('Arcade lifecycle uses live kinds, including kinds absent when handlers are registered', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/lifecycle-kinds-game.ts', import.meta.url), 'utf8');
    const c = lowerArcadeProbe(source, 'lifecycle-kinds-game.ts');
    assert.match(c, /game_register_sprite_event\(1001, true, arcade_sprite_event_0\)/);
    assert.match(c, /game_register_sprite_event\(1003, false, arcade_sprite_event_1\)/);
    assert.match(c, /game_register_overlap\(1001, 1001, arcade_overlap_0\)/);
    assert.match(c, /game_register_overlap\(1000, 1003, arcade_overlap_1\)/);
    assert.match(c, /game_set_sprite_kind\(actor_0, 1003\)/);
    assert.match(c, /game_sprite_kind\(actor_1\)/);
    assert.match(c, /game_destroy\(actor_1\)/);
    assert.match(c, /game_sprite\(0, 40, 20, pixels, 1000\)/);
    assert.match(c, /game_image\(0, 48, 22, pixels\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('SpriteKind.Food, actor =>', 'SpriteKind.Food, async actor =>'),
        'lifecycle-kinds-game.ts'), /Expected a synchronous lifecycle callback/);
});

test('named projectiles lower with source or edge launch and the full artwork limit', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/projectile-launch-game.ts', import.meta.url), 'utf8');
    const c = lowerArcadeProbe(source, 'projectile-launch-game.ts');
    assert.match(c, /game_sprite\(0, 4, 4, pixels, -1\)/);
    assert.match(c, /game_projectile\(1, 4, 4, pixels, 1, 100, 0, 0\)/);
    assert.match(c, /game_projectile\(2, 4, 4, pixels, 1, 100, 0, -1\)/);
    assert.match(c, /game_projectile\(3, 4, 4, pixels, 1001, 0, -100, -1\)/);
    assert.match(c, /struct arcade_image arcade_tile_\d+ = \{64, 2,/);
    assert.throws(() => lowerArcadeProbe(source.replace('ship, 100, 0)', '3, 100, 0)'), 'projectile-launch-game.ts'),
        /Launch a projectile from a named Arcade sprite/);
});

for (const [label, before, replacement, expected] of [
    ['same-kind pairs', 'SpriteKind.Enemy, SpriteKind.Player', 'SpriteKind.Enemy, SpriteKind.Enemy',
        /game_register_overlap\(1002, 1002, arcade_overlap_0\)/],
    ['kind with no initial members', 'SpriteKind.Enemy, SpriteKind.Player', 'SpriteKind.Enemy, SpriteKind.Projectile',
        /game_register_overlap\(1002, 1, arcade_overlap_0\)/],
    ['multiple sprites of the same kind', 'let hits = 0', 'let more = sprites.create(img`7`, SpriteKind.Player)\nlet hits = 0',
        /game_sprite\(3, 1, 1, pixels, 1000\)/],
    ['recreation with a different kind', 'SpriteKind.Enemy)\n    enemy.setPosition', 'SpriteKind.Food)\n    enemy.setPosition',
        /game_sprite\(1, \d+, \d+, pixels, 1001\)/]
]) {
    test('Arcade supports ' + label, () => {
        assert.ok(overlapSource.includes(before));
        assert.match(lowerArcadeProbe(overlapSource.replace(before, replacement)), expected);
    });
}

const scoreLifeHudSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/score-life-hud-game.ts', import.meta.url), 'utf8');
const countdownHudSource = await readFile(new URL('../scripts/probes/arcade-linux-aot/countdown-hud-game.ts', import.meta.url), 'utf8');

test('Arcade HUD reads and changes score and life and registers synchronous threshold callbacks', () => {
    const generated = lowerArcadeProbe(scoreLifeHudSource, 'score-life.ts');
    for (const token of [
        'game_info_has(ARCADE_INFO_SCORE)', 'game_info_value(ARCADE_INFO_LIFE)',
        'game_info_on_score(1, arcade_info_event_0)', 'game_info_on_score(1, arcade_info_event_1)',
        'game_info_on_end(false, arcade_info_event_3)', 'game_info_set(ARCADE_INFO_SCORE, 5, true)',
        'game_info_set(ARCADE_INFO_LIFE, -2, true)', 'game_info_show(ARCADE_INFO_LIFE, false)',
        'game_info_color(ARCADE_INFO_BACKGROUND, -2)', 'game_info_get_color(ARCADE_INFO_FONT)',
        'game_info_heart(&arcade_tile_'
    ]) assert.ok(generated.includes(token), token);
    assert.throws(() => lowerArcadeProbe(scoreLifeHudSource.replace('info.onScore(2, () =>', 'info.onScore(2, async () =>')),
        /Expected a synchronous, parameterless Arcade HUD callback/);
    assert.throws(() => lowerArcadeProbe(scoreLifeHudSource.replace('info.showLife(false)', 'info.showLife(0)')),
        /Expected an Arcade boolean value/);
});

test('Arcade countdown keeps millisecond deadlines and explicit numeric projections', () => {
    const generated = lowerArcadeProbe(countdownHudSource, 'countdown.ts');
    for (const token of [
        'game_info_timer(1020, false)', 'game_info_timer(60000, true)', 'game_info_on_end(true, arcade_info_event_0)',
        'game_info_stop_timer()', 'game_info_show(ARCADE_INFO_COUNTDOWN, false)',
        'game_info_countdown(ARCADE_FLOOR',
        'game_info_countdown(ARCADE_CEIL', 'game_info_countdown(ARCADE_ROUND', 'game_info_countdown(ARCADE_TRUNC', 'game_info_countdown_ms()'
    ]) assert.ok(generated.includes(token), token);
    assert.match(lowerArcadeProbe('const seconds = info.countdown()'), /game_info_countdown\(ARCADE_EXACT/);
    assert.match(lowerArcadeProbe('info.startCountdown(0.0015)'), /game_info_timer_real\(0\.0015, false\)/);
    assert.match(lowerArcadeProbe('info.changeCountdownBy(4 - game.runtime() / 1000)'), /game_info_timer_real\(.*game_runtime_ms\(\).*, true\)/);
    assert.throws(() => lowerArcadeProbe('info.startCountdown(3000000)'),
        /Use an Arcade countdown duration representable in signed 32-bit milliseconds/);
});

test('Arcade modal calls split startup and button callbacks into separate resumable functions', () => {
    const source = [
        'game.splash("Start?", "Press A")',
        'game.showLongText("One\\\\nTwo", DialogLayout.Right)',
        'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
        '    game.showLongText("Paused", DialogLayout.Full)',
        '    scene.setBackgroundColor(7)',
        '})'
    ].join('\n');
    const generated = lowerArcadeProbe(source, 'dialogs.ts');
    assert.match(generated, /game_dialog_splash\(u"Start\\\?", u"Press A", arcade_resume_start_0\)/);
    assert.match(generated, /game_dialog_text\(u"One\\\\nTwo", ARCADE_DIALOG_RIGHT, arcade_resume_start_1\)/);
    assert.match(generated, /game_dialog_text\(u"Paused", ARCADE_DIALOG_FULL, arcade_b_resume_0\)/);
    assert.ok(generated.indexOf('static void arcade_b_resume_0') < generated.indexOf('void arcade_b(void)'));
});

test('Arcade registers startup listeners only after reaching their declaration across a dialog', () => {
    const source = `controller.A.onEvent(ControllerButtonEvent.Pressed, () => { scene.setBackgroundColor(8) })
game.splash("Start")
game.onUpdate(() => { scene.setBackgroundColor(7) })
`;
    const generated = lowerArcadeProbe(source, 'dialog-registration.ts');
    assert.match(generated, /void arcade_start\(void\) \{[\s\S]*?arcade_registration_0 = true;[\s\S]*?game_dialog_splash/);
    assert.match(generated, /static void arcade_resume_start_0\(void\) \{[^}]*game_register_frame\(1,/);
    assert.doesNotMatch(generated, /void arcade_start\(void\) \{[^}]*game_register_frame/);
    assert.match(generated, /switch \(game_next_frame_callback\(&frame_cursor, millis\)\) \{\s*case 1:/);
});

test('Arcade builds captions in authored evaluation order and supports runtime subtitles', () => {
    const source = [
        'let total = 250',
        'let visible = false',
        'game.splash("Sum " + (total / 8) + " then " + randint(1, 9), visible)',
        'game.showLongText(`Value: ${total}`, DialogLayout.Full)'
    ].join('\n');
    const generated = lowerArcadeProbe(source, 'dialog-values.ts');
    assert.match(generated, /game_dialog_append_text\(&dialog_title_buffer, u"Sum "/);
    const firstNumber = generated.indexOf('game_dialog_append_number(&dialog_title_buffer,');
    assert.ok(firstNumber >= 0 && generated.indexOf('game_randint(1, 9)') > firstNumber);
    assert.match(generated, /dialog_subtitle_value \? dialog_subtitle : NULL/);
    assert.match(generated, /game_dialog_append_text\(&dialog_title_buffer, u"Value: "/);
});

test('Arcade embeds pinned dialog glyph subsets and font notices only when used', () => {
    const wide = lowerArcadeProbe('game.splash("Start", "開始")', 'wide-dialog.ts');
    assert.match(wide, /game_set_dialog_glyphs\(arcade_dialog_glyphs,/);
    assert.match(wide, /Source SHA-256 37b0229f75cbbe613390f03a6213790a62a2fe3825e93d675af725b9974575cb/);
    assert.match(wide, /SIL OPEN FONT LICENSE Version 1\.1/);
    const narrow = lowerArcadeProbe('game.splash("π")');
    assert.match(narrow, /game_set_dialog_glyphs\(arcade_dialog_glyphs,/);
    assert.doesNotMatch(narrow, /SIL OPEN FONT LICENSE/);
    assert.doesNotMatch(lowerArcadeProbe('game.splash("Ready")'), /game_set_dialog_glyphs/);
});

test('Arcade game over terminates callbacks and propagates through authored procedures', () => {
    const source = [
        'function finish() { game.gameOver(true) }',
        'game.setGameOverMessage(false, "Try again")',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { finish() })',
        'controller.B.onEvent(ControllerButtonEvent.Pressed, () => { game.over() })'
    ].join('\n');
    const generated = lowerArcadeProbe(source, 'finish.ts');
    assert.match(generated, /game_finish\(true\); goto arcade_script_end;/);
    assert.match(generated, /game_finish_legacy\(false, ARCADE_EFFECT_NONE\); goto arcade_script_end;/);
    assert.match(generated, /game_set_finish_message\(false, u"Try again"\)/);
    assert.match(generated, /if \(game_has_ended\(\)\) goto arcade_script_end;/);
});

test('Arcade score identity follows authored inputs and can be read in gameplay', () => {
    const source = 'info.setScore(info.highScore())';
    const identity = game => /arcade_score_id\[65\] = "([a-f0-9]{64})"/.exec(game)?.[1];
    const game = lowerArcadeProbe(source, 'game.ts');
    assert.match(game, /game_info_best_score\(\)/);
    assert.ok(identity(game));
    assert.equal(identity(game), identity(lowerArcadeProbe(source, 'renamed.ts')));
    assert.notEqual(identity(game), identity(lowerArcadeProbe(source + '\ninfo.changeScoreBy(1)')));
    const first = {'main.ts': source, 'images.g.jres': '{}'};
    const equivalent = {'images.g.jres': '{}', 'main.ts': source};
    assert.equal(identity(lowerArcadeProbe(source, 'main.ts', first)),
        identity(lowerArcadeProbe(source, 'main.ts', equivalent)));
    equivalent['images.g.jres'] = '{"asset":{"data":"edited"}}';
    assert.notEqual(identity(lowerArcadeProbe(source, 'main.ts', first)),
        identity(lowerArcadeProbe(source, 'main.ts', equivalent)));
});

test('Arcade lowers multiplayer score reads, writes, visibility and terminal winners', () => {
    const source = `
        info.player2.onScore(10, () => { game.gameOverPlayerWin(info.player2.id()) })
        info.player3.showScore = false
        info.player3.showPlayer = false
        if (info.player3.hasScore()) info.player3.changeScoreBy(1)
        let winner = info.player4.number
        controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
            game.gameOverPlayerWin(winner)
            info.player3.setScore(99)
        })
    `;
    const generated = lowerArcadeProbe(source);
    assert.match(generated, /game_player_on_score\(2, 10,/);
    assert.match(generated, /game_finish_player\(2\); goto arcade_script_end;/);
    assert.match(generated, /game_player_show\(3, false, false\)/);
    assert.match(generated, /game_player_show\(3, true, false\)/);
    assert.match(generated, /game_player_has_score\(3\)/);
    assert.match(generated, /game_set_player_score\(3, 1, true\)/);
    assert.doesNotMatch(generated, /game_set_player_score\(3, 99, false\)/);
    assert.throws(() => lowerArcadeProbe('game.gameOverPlayerWin(5)'), /Integer must be between 1 and 4/);
});

test('Arcade lowers life, visibility and zero callbacks for each numbered player', () => {
    const source = `
        info.player2.onLifeZero(() => {
            if (!info.player2.hasLife()) game.gameOverPlayerWin(info.player4.number)
        })
        info.player1.setLife(3)
        info.player2.changeLifeBy(-1)
        info.player3.setLife(info.player2.life())
        info.player4.showLife = !info.player4.showLife
    `;
    const generated = lowerArcadeProbe(source);
    assert.match(generated, /game_player_on_life_zero\(2, arcade_info_event_0\)/);
    assert.match(generated, /game_player_has_life\(2\)/);
    assert.match(generated, /game_set_player_life\(1, 3, false\)/);
    assert.match(generated, /game_set_player_life\(2, .*true\)/);
    assert.match(generated, /game_set_player_life\(3, game_player_life\(2\), false\)/);
    assert.match(generated, /game_player_show_life\(4, .*game_player_life_visible\(4\)/);
    assert.throws(() => lowerArcadeProbe('info.player2.onLifeZero(value => {})'),
        /Expected a synchronous, parameterless Arcade HUD callback/);
    assert.throws(() => lowerArcadeProbe('info.player2.setLifeBy(4)'), /outside this probe/);
});

test('Arcade life-zero and countdown callbacks that wait run in the frame script', () => {
    const waits = {
        pause: 'pause(100)',
        splash: 'game.splash("Out")',
        text: 'game.showLongText("Out", DialogLayout.Bottom)',
        ask: 'let again = game.ask("Again?")\nif (again) info.setScore(1)',
        music: 'music.playTone(262, 200)',
        procedure: 'recover()'
    };
    const recover = 'function recover() { pause(50) }\n';
    for (const [name, body] of Object.entries(waits)) {
        for (const event of ['info.onLifeZero', 'info.player2.onLifeZero', 'info.onCountdownEnd']) {
            const c = lowerArcadeProbe(`${recover}${event}(() => {\n${body}\ninfo.setLife(3)\n})`);
            assert.match(c, /game_start_hud_script\(arcade_info_event_0_step, /, `${event} ${name}`);
            assert.match(c, /const bool arcade_hud_handlers_wait = true;/, `${event} ${name}`);
        }
    }
    const immediate = lowerArcadeProbe('info.onLifeZero(() => { info.setLife(3) })');
    assert.doesNotMatch(immediate, /game_start_hud_script/);
    assert.match(immediate, /const bool arcade_hud_handlers_wait = false;/);
});

test('Arcade score handlers that wait run inside the script that writes the score', () => {
    const c = lowerArcadeProbe(`info.onScore(3, () => { pause(100)\ninfo.setLife(2) })
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { info.changeScoreBy(3)\nscene.setBackgroundColor(4) })`);
    assert.match(c, /arcade_a_fiber_step[\s\S]*?game_fiber_pause\(fiber, 100, \d+\)[\s\S]*?game_background\(4\)/);
});

test('Arcade waits in arguments run in order before the call', () => {
    const c = lowerArcadeProbe(`function pick (time: number) { pause(time)\nreturn time }
function show (first: number, second: number) { pause(5)\nscene.setBackgroundColor(first + second) }
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { show(pick(20), pick(30)) })`);
    assert.match(c, /arcade_a_fiber_step/);
    assert.equal(c.match(/game_fiber_pause\(fiber, /g).length, 3);
});

test('Arcade waits for the next button press', () => {
    const c = lowerArcadeProbe('game.waitAnyButton()\nscene.setBackgroundColor(4)');
    assert.match(c, /arcade_resume_start_0\(void\) \{[\s\S]*?game_background\(4\)[\s\S]*?game_fiber_wait_for_button\(fiber, 1\)/);
});

test('Arcade page messages and statistics do not reach the game', () => {
    const c = lowerArcadeProbe("game.stats = true\ncontrol.simmessages.onReceived('a', message => { lost })\nscene.setBackgroundColor(4)".replace('lost', 'info.setScore(1)'));
    assert.doesNotMatch(c, /game_set_score/);
    assert.throws(() => lowerArcadeProbe("const name = 'a'\ncontrol.simmessages.send(name, null)", 'page.ts'), /page\.ts:2:/);
});

test('Arcade countdown callbacks stop lowering after an unconditional game over', () => {
    const source = `
        info.onCountdownEnd(function () {
            if (info.score() > 5) {
                game.gameOver(true)
                game.setGameOverEffect(true, effects.smiles)
            }
            game.setGameOverMessage(false, "Try again")
            game.gameOver(false)
            game.setGameOverScoringType(game.ScoringType.HighScore)
        })
    `;
    const c = lowerArcadeProbe(source);
    assert.match(c, /game_finish\(true\)/);
    assert.match(c, /game_set_finish_message\(false, u"Try again"\)/);
    assert.match(c, /game_finish\(false\)/);
    const reachable = lowerArcadeProbe(source.replace('game.gameOver(true)', 'info.setScore(0)'));
    assert.match(reachable, /game_set_finish_effect\(true, ARCADE_EFFECT_SMILES\)/);
    assert.doesNotMatch(c, /game_set_finish_effect\(/);
    assert.match(lowerArcadeProbe('game.setGameOverEffect(true, effects.melt)'), /game_set_finish_effect\(true, ARCADE_EFFECT_MELT\)/);
    assert.match(lowerArcadeProbe('game.over(false, effects.melt)'), /game_finish_legacy\(false, ARCADE_EFFECT_MELT\)/);
});

for (const [source, expected] of [
    ['game.showLongText("🌕", DialogLayout.Bottom)', /characters from the pinned Arcade fonts/],
    ['game.showLongText("Text", 2)', /DialogLayout member/],
    ['game.setDialogFrame(img`12`)', /dialog frame at least three pixels wide/],
    ['game.onUpdate(() => { game.showLongText("Wait", 2) })', /DialogLayout member/],
    ['controller.A.onEvent(ControllerButtonEvent.Pressed, () => { let x = 1; game.splash("Wait") })', /locals after a blocking dialog/],
    ['game.over(false, effects.trail)', /admitted MakeCode ending screen effect/]
]) {
    test('Arcade rejects unsupported dialog or game over input at its source', () => {
        assert.throws(() => lowerArcadeProbe(source, 'dialog-boundary.ts'), error =>
            /dialog-boundary\.ts:1:/.test(error.message) && expected.test(error.message));
    });
}

test('Arcade sequences numeric, tile and projectile operands that draw from the shared random stream', () => {
    const source = [
        'const value = randint(1, 15) - randint(1, 9)',
        'const place = tiles.getTileLocation(randint(0, 3), randint(0, 5))',
        'const projectile = sprites.createProjectile(img`2`, randint(8, 24), randint(-30, -15), randint(1000, 1002))'
    ].join('\n');
    const generated = lowerArcadeProbe(source, 'ordered.ts');
    assert.match(generated, /arcade_argument_0 = \(game_randint\(1, 15\)\).*arcade_argument_1 = \(game_randint\(1, 9\)\)/);
    assert.match(generated, /game_tile_location\(arcade_argument_2, arcade_argument_3\)/);
    assert.match(generated, /arcade_argument_4 = \(game_randint\(8, 24\)\).*arcade_argument_5 = \(game_randint\(-30, -15\)\).*arcade_argument_6 = \(game_randint\(1000, 1002\)\)/);
    assert.match(generated, /game_projectile\(0, 1, 1, pixels, arcade_argument_6, arcade_argument_4, arcade_argument_5, -1\)/);
});

test('Arcade leaves guarded draws inside lazy Boolean and conditional expressions', () => {
    const source = [
        'const skip = false && randint(2, 8) === 3',
        'const chosen = skip ? randint(1, 7) : randint(14, 19)'
    ].join('\n');
    const generated = lowerArcadeProbe(source, 'guarded.ts');
    assert.doesNotMatch(generated, /arcade_argument_/);
    assert.match(generated, /\(false\) && .*game_randint\(2, 8\)/);
    assert.match(generated, /\? \(game_randint\(1, 7\)\) : \(game_randint\(14, 19\)\)/);
});

test('Arcade preserves supported Latin characters as C11 code units', () => {
    const generated = lowerArcadeProbe('game.splash("Útěk", "Straße")', 'latin.ts');
    assert.match(generated, /game_dialog_splash\(u"\\u00dat\\u011bk", u"Stra\\u00dfe"/);
});

test('Arcade admits the complete byte-indexed inline tileset and rejects one excess image', () => {
    const images = Array.from({length: 256}, (_value, index) => 'img`' + (index === 255 ? '7' : '0') + '`');
    const source = list => 'tiles.setCurrentTilemap(tiles.createTilemap(hex`01000100ff`, img`.`, [' +
        list.join(', ') + '], TileScale.Four))';
    assert.match(lowerArcadeProbe(source(images)), /tilemap_0_walls, 256/);
    assert.throws(() => lowerArcadeProbe(source([...images, 'img`0`'])), /1 through 256 literal tile images/);
});

test('Arcade creates sprites inside a lifecycle callback', () => {
    const create = 'sprites.onCreated(SpriteKind.Food, actor => { sprites.createProjectile(img`2`, 1, 1, SpriteKind.Food) })';
    assert.match(lowerArcadeProbe(create), /arcade_\w+\(unsigned \w+\)[\s\S]*?game_spawn_projectile/);
    assert.throws(() => lowerArcadeProbe('scene.onOverlapTile(SpriteKind.Food, img`1`, () => { pause(1) })\n' + create),
        /outside the callback subset|while tile callbacks can wait/);
});

test('Arcade uses the current binding for controller movement and image animation', () => {
    const source = [
        'let sprite: Sprite = null',
        'controller.moveSprite(sprite, 100, 100)',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
        '    sprite = sprites.create(img`2`, SpriteKind.Player)',
        '    controller.player1.moveSprite(sprite)',
        '    animation.runImageAnimation(sprite, [img`5`], 20, false)',
        '    animation.stopAnimation(animation.AnimationTypes.All, sprite)',
        '    controller.player1.stopControllingSprite(sprite)',
        '})'
    ].join('\n');
    const emitted = lowerArcadeProbe(source, 'bound-operations.ts');
    assert.match(emitted, /game_control_sprite\(game_optional_sprite\(arcade_sprite_binding_0\), 100, 100\)/);
    assert.match(emitted, /game_start_ref_image_animation\(arcade_sprite_binding_0, arcade_animation_0/);
    assert.match(emitted, /game_stop_ref_image_animation\(arcade_sprite_binding_0, __FILE__, __LINE__\)/);
    assert.match(emitted, /game_stop_control\(game_optional_sprite\(arcade_sprite_binding_0\)\)/);
});

test('Arcade lowers a blocking fixed melody with a source-ordered startup continuation', () => {
    const source = [
        'scene.setBackgroundColor(2)',
        'music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)',
        'scene.setBackgroundColor(7)',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { music.baDing.play() })'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'music.ts');
    assert.match(c, /\{0, 6000, 1, 988, 988, 1, 1, 0\}/);
    assert.match(c, /\{6000, 18000, 1, 1319, 1319, 1, 1, 0\}/);
    assert.match(c, /game_play_score_fiber\(&arcade_score_\d+, true, -1, fiber, 1, true\)/);
    assert.match(c, /arcade_registration_0 = true/);
    assert.match(c, /if \(!arcade_registration_0\) return;/);
});

test('Arcade decodes a declared song asset and lowers stop and volume operations', () => {
    const files = {
        'pxt.json': JSON.stringify({files: ['main.ts', 'images.g.jres']}),
        'images.g.jres': JSON.stringify({quiet: {mimeType: 'application/mkcd-song', displayName: 'Pause', data: '00780004080100'}})
    };
    const source = 'music.play(music.createSong(assets.song`Pause`), music.PlaybackMode.LoopingInBackground)\n' +
        'controller.B.onEvent(ControllerButtonEvent.Pressed, () => { music.setVolume(0); music.stopAllSounds() })';
    const c = lowerArcadeProbe(source, 'music.ts', files);
    assert.match(c, /struct arcade_score arcade_score_0 = \{96000, 0, 0, NULL, 0, NULL, false\}/);
    assert.match(c, /game_play_score\(&arcade_score_0, true, false, 255, NULL\)/);
    assert.match(c, /game_after_frame_then\(arcade_resume_start_0\)/);
    assert.match(c, /void arcade_resume_start_0\(void\) \{[\s\S]*?game_play_score[\s\S]*?arcade_registration_0 = true/);
    assert.match(c, /void arcade_b\(void\) \{[\s\S]*?if \(!arcade_registration_0\) return;/);
    assert.match(c, /game_set_music_volume\(0\)/);
    assert.match(c, /game_stop_music\(\)/);
});

for (const [source, message] of [
    ['music.play(music.stringPlayable("C X", 120), music.PlaybackMode.InBackground)', /melody notes C through B/],
    ['music.play(music.createSong(hex`00780004080101`), music.PlaybackMode.InBackground)', /Truncated Arcade song track/],
    ['music.play(music.tonePlayable(440, 20), 2)', /PlaybackMode member/],
    ['game.onUpdate(() => { music.playMelody(7, 120) })', /literal Arcade editor melody notes/]
]) {
    test('Arcade reports unsupported music at the authored call', () => {
        assert.throws(() => lowerArcadeProbe(source, 'music-boundary.ts'), error =>
            /music-boundary\.ts:1:/.test(error.message) && message.test(error.message));
    });
}

test('Arcade lowers particle controls with the active sprite and explicit duration', () => {
    const source = [
        'const actor = sprites.create(img`2 2`, SpriteKind.Player)',
        'effects.starField.startScreenEffect(100, 25)',
        'actor.startEffect(effects.warmRadial, 150)',
        'particles.disableAll()',
        'particles.clearAll()',
        'particles.enableAll()',
        'effects.clearParticles(actor)',
        'effects.starField.endScreenEffect()',
        'sprites.destroyAllSpritesOfKind(SpriteKind.Player, effects.disintegrate, 200)'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'particles.ts');
    assert.match(c, /game_start_effect\(ARCADE_EFFECT_STARS, 0, 100, 25, true\)/);
    assert.match(c, /game_start_effect\(ARCADE_EFFECT_WARM_RADIAL, 0, 150, 0, false\)/);
    assert.match(c, /game_particle_control\(ARCADE_PARTICLES_DISABLE\)[\s\S]*game_particle_control\(ARCADE_PARTICLES_CLEAR\)[\s\S]*game_particle_control\(ARCADE_PARTICLES_ENABLE\)/);
    assert.match(c, /game_clear_sprite_effects\(0\)/);
    assert.match(c, /game_end_screen_effect\(ARCADE_EFFECT_STARS\)/);
    assert.match(c, /game_destroy_sprites_effect\(1000, ARCADE_EFFECT_DISINTEGRATE, 200\)/);
});

test('Arcade refuses a sprite-only effect as a screen effect at the authored line', () => {
    assert.throws(() => lowerArcadeProbe('effects.fire.startScreenEffect()', 'particles.ts'),
        /particles\.ts:1:1 .*admitted MakeCode screen particle effect/);
});

test('Arcade compiles a local attached status lookup and typed zero event', () => {
    const source = [
        'const ship = sprites.create(img`2 2`, SpriteKind.Player)',
        'const hp = statusbars.create(20, 4, StatusBarKind.Health)',
        'hp.attachToSprite(ship)',
        'hp.setLabel("HP?")',
        'statusbars.onZero(StatusBarKind.Health, (status: StatusBarSprite) => {',
        '    status.setColor(4, 12)',
        '})',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
        '    const bar = statusbars.getStatusBarAttachedTo(StatusBarKind.Health, ship)',
        '    bar.value -= 50',
        '})'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'status.ts');
    assert.match(c, /game_create_status\(1, 20, 4, 1, false\)/);
    assert.match(c, /game_attach_status\(1, 0, false, 0, 0\)/);
    assert.ok(c.includes(String.raw`game_status_label(1, "HP\?", 0)`));
    assert.match(c, /game_register_status\(1, ARCADE_STATUS_ZERO, false, 0, arcade_status_event_0\)/);
    assert.match(c, /struct arcade_sprite_ref arcade_local_status_0 = game_find_status\(1, 0\)/);
    assert.match(c, /game_write_status\(game_resolve_sprite\(arcade_local_status_0, __FILE__, __LINE__\), false, 50, -1\)/);
});

test('Arcade lowers cooperative loop waits and per-invocation locals into a resumable script', () => {
    const source = `
        let x = 0
        forever(() => {
            for (let i = 0; i < 4; i++) {
                if (i === 1) {
                    basic.pause(60)
                    continue
                }
                const delay = 40
                loops.pause(delay)
                x += i
            }
        })
    `;
    const c = lowerArcadeProbe(source, 'fiber.ts');
    assert.match(c, /struct arcade_background_0_locals/);
    assert.match(c, /case 2: goto arcade_resume_2/);
    assert.match(c, /game_fiber_pause\(fiber, locals->value_\d+, 2\)/);
    assert.match(c, /arcade_background_0_start\(true, false\)/);
});

test('Arcade frame callbacks that wait hold their frame and use the exact schedule', () => {
    const plain = lowerArcadeProbe('let n = 0\ngame.onUpdate(() => { n += 1 })');
    assert.match(plain, /const bool arcade_exact_schedule = 0|const bool arcade_exact_schedule = false/);
    for (const source of [
        'game.onUpdate(() => { pause(20) })',
        'game.onUpdateInterval(200, () => { pause(20) })',
        'function wait() { pause(20) }\ngame.onUpdate(() => { wait() })'
    ]) assert.match(lowerArcadeProbe(source, 'fiber.ts'), /const bool arcade_exact_schedule = true/, source);
});

test('Arcade contact callbacks may name fewer parameters than the event provides', () => {
    const contact = parameters => `sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (${parameters}) { info.changeScoreBy(1) })`;
    for (const parameters of ['', 'one: Sprite', 'one: Sprite, other: Sprite'])
        assert.doesNotThrow(() => lowerArcadeProbe(contact(parameters)), parameters);
});

test('Arcade procedures that wait accept an omitted default argument', () => {
    assert.doesNotThrow(() => lowerArcadeProbe(`function prompt(message: string, ink = 7) {
    game.splash(message)
    scene.setBackgroundColor(ink)
}
prompt("Ready")`));
});

test('Arcade resumes authored frame effects in order after tile or direct dialogs', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-frame-dialog-game.ts', import.meta.url), 'utf8');
    const moving = source.replace('    marker.y = 29 + points', `    const distance = 3
    hero.x += distance
    game.splash("Frame paused")
    marker.y = 29 + points + distance`);
    const result = lowerArcadeProbe(moving, 'frame-dialog.ts');
    assert.match(result, /struct arcade_frame_locals/);
    assert.match(result, /game_fiber_wait_for_tile\(fiber, 1\)/);
    assert.match(result, /game_fiber_wait_for_dialog\(fiber, 2\)/);
    assert.match(result, /game_fiber_wait_for_tile\(fiber, 3\)/);
    assert.match(result, /game_start_frame_script\(arcade_frame_step, &locals\)/);
    assert.match(lowerArcadeProbe(moving.replace('game.splash("Frame paused")', 'pause(20)'), 'frame-dialog.ts'),
        /const bool arcade_exact_schedule = true/);
});

test('Arcade splits startup after a move with source-ordered tile registrations', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-frame-dialog-game.ts', import.meta.url), 'utf8');
    const startup = source.slice(0, source.indexOf('controller.B.onEvent')) + 'hero.x += 3\nmarker.x = 40\n';
    const result = lowerArcadeProbe(startup, 'startup-move.ts');
    assert.equal(result.match(/game_continue_after_tile_move\(/g)?.length, 2);
    assert.match(result, /game_register_tile_overlap\(1000,[^;]+;[\s\S]*?game_move\(0, 3, 0\);[\s\S]*?game_continue_after_tile_move\(arcade_resume_start_\d+\)/);
    assert.match(result, /static void arcade_resume_start_\d+\(void\)[\s\S]*?game_set_axis\(1, true, 40\)/);
});

test('Arcade persists authored procedure parameters at the resumable call site', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-frame-dialog-game.ts', import.meta.url), 'utf8');
    const withProcedure = source.replace('controller.B.onEvent', `function advance(distance: number) {
    let extra = distance * 10
    hero.x += distance
    distance += 1
    points += distance + extra
}
controller.B.onEvent`).replace('    hero.vx = 450', '    advance(3)');
    const result = lowerArcadeProbe(withProcedure, 'procedure-move.ts');
    assert.match(result, /locals->value_\d+_call_0 = 3;/);
    assert.match(result, /game_move\(0, locals->value_\d+_call_0, 0\);[\s\S]*?game_fiber_wait_for_tile\(fiber, 1\)/);
    assert.match(result, /arcade_resume_1:;[\s\S]*?locals->value_\d+_call_0 = .*locals->value_\d+_call_0/);
});

test('Arcade retains startup loop locals while a tile move waits', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-frame-dialog-game.ts', import.meta.url), 'utf8');
    const setup = source.slice(0, source.indexOf('controller.B.onEvent'));
    const result = lowerArcadeProbe(setup + `for (let index = 0; index < 2; index++) {
    let amount = 3
    if (index === 0) { hero.x += amount }
    points += (index + 1) * amount
}
marker.x = 40
`, 'startup-loop.ts');
    assert.match(result, /struct arcade_startup_script_\d+_locals/);
    assert.match(result, /game_move\(0, locals->value_\d+, 0\);[\s\S]*?game_fiber_wait_for_tile\(fiber, 1\)/);
    assert.match(result, /game_start_startup_script\(arcade_startup_script_\d+_step, &locals, arcade_resume_start_\d+, (?:true|false)\)/);
});

test('Arcade accepts a startup procedure call before its declaration', () => {
    const result = lowerArcadeProbe(`let value = 0
advance(7)
if (value === 7) { advance(11) }
function advance(amount: number) { value += amount }
`, 'startup-procedure.ts');
    assert.match(result, /arcade_procedure_0\(7\)/);
    assert.match(result, /arcade_procedure_0\(11\)/);
    assert.equal(result.match(/game_start_startup_script\(/g)?.length, 2);
});

test('Arcade startup waits preserve the authored loop and predicate locals', () => {
    const source = `for (let index = 0; index < 2; index++) {
    let distance = 10 + index
    if (index === 0) {
        pause(distance)
        pauseUntil(() => distance > 10, 90)
        game.splash("Step " + distance)
    }
}
`;
    const c = lowerArcadeProbe(source, 'nested-startup-waits.ts');
    assert.match(c, /game_fiber_pause\(fiber, locals->value_\d+, 1\)/);
    assert.match(c, /static bool arcade_fiber_condition_0\(const struct arcade_fiber \*fiber\)[\s\S]*?return .*locals->value_\d+/);
    assert.match(c, /game_fiber_wait_until\(fiber, arcade_fiber_condition_0, 90, 2\)/);
    assert.match(c, /game_fiber_wait_for_dialog\(fiber, 3\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('distance > 10', 'Math.percentChance(50)'), 'nested-startup-waits.ts'),
        /Keep Arcade pauseUntil predicates free of random draws/);
});

test('Arcade lowers spatial expressions while retaining checked integer bindings', () => {
    const source = `
        const actor = sprites.create(img\`2 2 2\`, SpriteKind.Player)
        actor.setPosition(20.5, 37.25)
        actor.vx += 2.5
        actor.right = actor.left + 5.25
        const bucket = Math.floor(actor.x / 2)
        const wrapped = (-3.75) | 0
        if (actor.right > 20.25) actor.y = bucket + wrapped
        else if (actor.isHittingTile(CollisionDirection.Bottom)) actor.vy -= 1
    `;
    const c = lowerArcadeProbe(source, 'gameplay.ts');
    assert.match(c, /game_position_precise\(0, 20\.5, 37\.25\)/);
    assert.match(c, /game_write_coordinate\(0, ARCADE_COORD_VX, 2\.5, 1\)/);
    assert.match(c, /game_write_coordinate\(0, ARCADE_COORD_RIGHT, .*game_sprite_coordinate\(0, ARCADE_COORD_LEFT\)/);
    assert.match(c, /game_number_round\(.*game_sprite_coordinate\(0, ARCADE_COORD_X\)/);
    assert.match(c, /game_to_int32\(-\(3\.75\)\)/);
    assert.match(c, /game_is_hitting_tile\(0, ARCADE_EDGE_BOTTOM\)/);
    const fractional = lowerArcadeProbe('const number = 1.25\nscene.setBackgroundColor(number | 0)', 'gameplay.ts');
    assert.match(fractional, /static double value_0;/);
});

test('Arcade binds numbered controller reads, movement, and events to the same player', () => {
    const source = `
        const ship = sprites.create(img\`55\`, SpriteKind.Player)
        controller.player4.moveSprite(ship, 45, 70)
        controller.player4.onEvent(ControllerEvent.Disconnected, () => {
            controller.player4.stopControllingSprite(ship)
        })
        controller.player4.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, () => {
            if (controller.player4.connected && controller.player4.isPressed(ControllerButton.A)) {
                controller.player2.moveSprite(ship)
            }
        })
    `;
    const c = lowerArcadeProbe(source);
    assert.match(c, /game_control_player_sprite\(4, 0, 45, 70\)/);
    assert.match(c, /game_stop_player_control\(4, 0\)/);
    assert.match(c, /game_player_connected\(4\)/);
    assert.match(c, /game_player_button_pressed\(4, ARCADE_BUTTON_A\)/);
    assert.match(c, /game_control_player_sprite\(2, 0, 100, 100\)/);
    assert.match(c, /\[3\] = \{\.pressed = \{\[ARCADE_BUTTON_A\] = arcade_player4_a\}, \.disconnected = arcade_player4_disconnected\}/);
    assert.match(lowerArcadeProbe(source +
        'controller.player4.A.onEvent(ControllerButtonEvent.Pressed, () => { info.setScore(81) })'),
    /void arcade_player4_a\(void\) \{[^}]*game_info_set\(ARCADE_INFO_SCORE, 81, false\)/);
});

test('Arcade queues controller events for handlers that suspend on music or dialogs', () => {
    const source = `
        controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
            music.play(music.tonePlayable(440, 80), music.PlaybackMode.UntilDone)
        })
        controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
            game.showLongText("A message", DialogLayout.Bottom)
        })
    `;
    const c = lowerArcadeProbe(source, 'queued.ts');
    assert.match(c, /arcade_a_fiber_start\(false, true\)/);
    assert.match(c, /game_play_score_fiber\(&arcade_score_\d+, false, 255, fiber, 1, true\)/);
    assert.ok(c.includes('game_button_event_enter(&arcade_b_queue)'));
    assert.ok(c.includes('game_button_event_continue(&arcade_b_queue)'));
});

test('Arcade retains startup and background locals across blocking music', () => {
    const source = `for (let index = 0; index < 2; index++) {
    let distance = 10 + index
    music.playMelody("C D", 120)
    pause(distance)
}
control.runInParallel(function () {
    let duration = 10
    music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
    pause(duration)
})
`;
    const c = lowerArcadeProbe(source, 'resumable-music.ts');
    for (const script of ['arcade_startup_script_0', 'arcade_background_0']) {
        assert.match(c, new RegExp('struct ' + script + '_locals'));
    }
    assert.equal(c.match(/game_play_score_fiber\([^;]+, fiber, 1, false\)/g)?.length, 2);
    assert.equal(c.match(/game_fiber_pause\(fiber, locals->value_\d+, 2\)/g)?.length, 2);
});

test('Arcade retains frame locals across score playback and a later dialog', () => {
    const source = `let value = 0
game.onUpdateInterval(20, function () {
    let amount = 3
    music.playMelody("C D", 120)
    game.splash("Continue")
    value += amount
})
`;
    const c = lowerArcadeProbe(source, 'frame-music.ts');
    assert.match(c, /struct arcade_frame_locals/);
    assert.match(c, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(c, /game_fiber_wait_for_dialog\(fiber, 2\)/);
    assert.match(c, /arcade_resume_2:;[\s\S]*?locals->value_\d+/);
    assert.match(c, /game_start_frame_script\(arcade_frame_step, &locals\)/);
});

test('Arcade resumes plain sprite effects under a dialog and can open a nested dialog', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
control.runInParallel(function () {
    music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
    marker.x += 3
})
`;
    assert.match(lowerArcadeProbe(source), /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(lowerArcadeProbe(source.replace('marker.x += 3', 'game.splash("Next")')),
        /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(lowerArcadeProbe(source.replace('marker.x += 3', 'info.setScore(7)')),
        /game_play_score_fiber\([^;]+, fiber, 1, false\)/);
    assert.match(lowerArcadeProbe(source.replace('control.runInParallel', 'tiles.setTilemap(null)\ncontrol.runInParallel')),
        /game_play_score_fiber\([^;]+, fiber, 1, false\)/);
});

test('Arcade qualifies startup music and the following startup effects separately', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
marker.x += 3
game.showLongText("Ready", DialogLayout.Bottom)
`;
    const safe = lowerArcadeProbe(source, 'startup-overlap.ts');
    assert.match(safe, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(safe, /game_start_startup_script\(arcade_startup_script_0_step, NULL, arcade_resume_start_0, true\)/);
    const guarded = lowerArcadeProbe(source.replace('marker.x += 3', 'info.setScore(7)'), 'startup-overlap.ts');
    assert.match(guarded, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(guarded, /game_start_startup_script\(arcade_startup_script_0_step, NULL, arcade_resume_start_0, false\)/);
});

test('Arcade admits the modal scene background and dialog styling APIs after music', () => {
    const source = `music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
scene.setBackgroundColor(scene.backgroundColor() + 1)
scene.setBackgroundImage(img\`44\`)
scene.addBackgroundLayer(img\`55\`, 10, BackgroundAlignment.Center)
game.setDialogTextColor(8)
game.showLongText("Styled", DialogLayout.Bottom)
`;
    const c = lowerArcadeProbe(source, 'modal-background.ts');
    assert.match(c, /game_start_startup_script\(arcade_startup_script_0_step, NULL, arcade_resume_start_0, true\)/);
    assert.match(c, /game_background\([^;]*game_background_color\(\)/);
    assert.match(c, /game_backdrop\(2, 1,/);
    assert.match(c, /game_parallax\(2, 1,/);
    assert.match(c, /game_set_dialog_text_color\(8\)/);
});

test('Arcade admits camera positioning, following and reads under a dialog', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
scene.centerCameraAt(92, 64)
marker.setPosition(85, 65)
scene.cameraFollowSprite(marker)
marker.x += scene.cameraProperty(CameraProperty.X)
marker.y += scene.cameraLeft() + scene.cameraTop()
`;
    const c = lowerArcadeProbe(source, 'modal-camera.ts');
    assert.match(c, /game_start_startup_script\(arcade_startup_script_0_step, NULL, arcade_resume_start_0, true\)/);
    assert.match(c, /game_camera_at\(92, 64\)/);
    assert.match(c, /game_position\(0, 85, 65\)/);
    assert.match(c, /game_camera_follow\(/);
    for (const property of ['X', 'DRAW_LEFT', 'DRAW_TOP']) {
        assert.ok(c.includes(`game_camera_property(ARCADE_CAMERA_${property})`));
    }
});

test('Arcade can set and cancel camera shake in a music continuation under a dialog', () => {
    const source = `music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
scene.cameraShake(12, 160)
music.play(music.tonePlayable(880, 60), music.PlaybackMode.UntilDone)
scene.cameraShake(0, 0)
`;
    const c = lowerArcadeProbe(source, 'modal-camera-shake.ts');
    assert.match(c, /game_camera_shake\(12, 160\)/);
    assert.match(c, /game_camera_shake\(0, 0\)/);
    assert.equal([...c.matchAll(/game_start_startup_script\([^;]+, true\)/g)].length, 2);
});

test('Arcade tracks global and suspended local sprite bindings created under dialogs', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
control.runInParallel(function () {
    music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
    let badge = sprites.create(img\`66\`, SpriteKind.Food)
    badge.setPosition(20, 40)
    sprites.create(img\`88\`, SpriteKind.Food)
})
`;
    const c = lowerArcadeProbe(source, 'modal-sprites.ts');
    assert.match(c, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.equal([...c.matchAll(/game_spawn_sprite\(/g)].length, 2);
    const globalAssignment = source.replace('let badge =', 'marker =').replace('badge.setPosition', 'marker.setPosition');
    const global = lowerArcadeProbe(globalAssignment);
    assert.match(global, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(global, /game_track_sprite_bindings\(sprite_bindings, 1\)/);
    const waits = source.replace('badge.setPosition', 'game.splash("Continue")\n    badge.setPosition');
    const local = lowerArcadeProbe(waits);
    assert.match(local, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(local, /offsetof\(struct arcade_background_0_locals, arcade_local_sprite_\d+\)/);
    assert.match(local, /game_track_fiber_sprites\(fiber, sprite_offsets, 1\)/);
});

test('Arcade admits temporary projectiles in a music continuation under a dialog', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
control.runInParallel(function () {
    music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
    sprites.createProjectileFromSide(img\`66\`, 100, 0)
    sprites.createProjectileFromSprite(img\`88\`, marker, -100, 0)
    let bolt = sprites.createProjectile(img\`44\`, 0, 100, SpriteKind.Food)
    bolt.setPosition(30, 70)
})
`;
    const c = lowerArcadeProbe(source, 'modal-projectiles.ts');
    assert.match(c, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.equal([...c.matchAll(/game_spawn_projectile\(/g)].length, 3);
    const retained = source.replace('let bolt =', 'marker =').replace('bolt.setPosition', 'marker.setPosition');
    assert.match(lowerArcadeProbe(retained), /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
});

test('Arcade can animate and stop sprites during music continuations under a dialog', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
control.runInParallel(function () {
    music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
    let badge = sprites.create(img\`66\`, SpriteKind.Food)
    animation.runImageAnimation(badge, [img\`33\`, img\`44\`], 40, true)
})
music.play(music.tonePlayable(880, 200), music.PlaybackMode.UntilDone)
animation.stopAnimation(animation.AnimationTypes.ImageAnimation, marker)
`;
    const c = lowerArcadeProbe(source, 'modal-animation.ts');
    assert.match(c, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(c, /game_start_ref_image_animation\(locals->arcade_local_sprite_/);
    assert.match(c, /game_stop_image_animation\(0\)/);
    assert.match(c, /game_start_startup_script\(arcade_startup_script_0_step, NULL, arcade_resume_start_0, true\)/);
});

test('Arcade registers lifecycle callbacks and destroys a scene kind during music continuations', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
sprites.onCreated(SpriteKind.Food, function (food) {
    food.x += 2
})
control.runInParallel(function () {
    music.play(music.tonePlayable(440, 100), music.PlaybackMode.UntilDone)
    sprites.onDestroyed(SpriteKind.Food, function (food) {
        marker.x += 6
    })
    sprites.create(img\`66\`, SpriteKind.Food)
    marker.y += sprites.allOfKind(SpriteKind.Food).length
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
})
`;
    const c = lowerArcadeProbe(source, 'modal-lifecycle.ts');
    assert.match(c, /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    assert.match(c, /game_register_sprite_event\([^;]+, false, arcade_sprite_event_1\)/);
    assert.match(c, /game_count_sprites\(/);
    assert.match(c, /game_destroy_sprites\(/);
    const changesCoveredKind = source.replace('marker.y += sprites.allOfKind(SpriteKind.Food).length',
        'marker.setKind(SpriteKind.Enemy)');
    assert.match(lowerArcadeProbe(changesCoveredKind), /game_play_score_fiber\([^;]+, fiber, 1, true\)/);
    const capturesLocal = source.replace('    sprites.onDestroyed', '    let amount = 6\n    sprites.onDestroyed')
        .replace('marker.x += 6', 'marker.x += amount');
    assert.throws(() => lowerArcadeProbe(capturesLocal), /Use global state or the sprite parameter in a lifecycle callback/);
});

test('Arcade compiles movement paths alongside a tile handler that opens a dialog', async () => {
    const source = await readFile(new URL('../scripts/probes/arcade-linux-aot/tile-frame-dialog-game.ts', import.meta.url), 'utf8');
    const withPath = source.replace('hero.vx = 450', 'animation.runMovementAnimation(hero, "h 3 h 16", 80, false)');
    const c = lowerArcadeProbe(withPath, 'tile-movement.ts');
    assert.match(c, /game_start_movement_animation\(0, arcade_movement_0, 2, \(double\)\(80\), false\)/);
    assert.match(c, /game_start_tile_script\(arcade_tile_overlap_0_step, &locals, sizeof locals\)/);
});

test('Arcade emits cancellation checkpoints for queued notes and timed tones', () => {
    const source = `
        music.play(music.melodyPlayable(music.jumpUp), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(880, 320), music.PlaybackMode.UntilDone)
    `;
    const c = lowerArcadeProbe(source, 'music-stop.ts');
    assert.match(c, /arcade_score_0_stops\[\] = \{\s*\{7200, 12000\}/);
    assert.match(c, /arcade_score_\d+_stops\[\] = \{\s*\{15360, 15360\}/);
});

test('Arcade tile loops scope local sprites and persist selections when a callback pauses', () => {
    const source = `
const stone = img\`55\`
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    for (const cell of tiles.getTilesByType(stone)) {
        const piece = sprites.create(img\`3\`, SpriteKind.Food)
        if (cell.column === 0) continue
        pause(40)
        tiles.placeOnTile(piece, cell)
        tiles.placeOnRandomTile(null, stone)
    }
})
`;
    const c = lowerArcadeProbe(source, 'tile-loop.ts');
    assert.match(c, /struct arcade_tile_selection arcade_tile_selection_0;/);
    assert.match(c, /game_select_tiles\(&locals->arcade_tile_selection_0/);
    assert.match(c, /while \(\(locals->value_\d+ = game_next_selected_tile\(&locals->arcade_tile_selection_0\)\).valid\)/);
    assert.match(c, /game_place_on_tile\(game_optional_sprite\(locals->arcade_local_sprite_0\), locals->value_\d+\)/);
    assert.match(c, /game_place_on_random_tile\(-1, &arcade_tile_\d+\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('tiles.getTilesByType(stone)', '[stone]'), 'tile-loop.ts'),
        /Read width, height or pixels from a read-only Arcade image/);
    assert.throws(() => lowerArcadeProbe(source.replace('pause(40)', 'cell = tiles.getTileLocation(0, 0)'), 'tile-loop.ts'),
        /“cell” is a const value/);
});

test('Arcade lowers numeric enums and refuses unsupported initializers and directions', () => {
    const source = `
const enum Colors { Hidden = -3, Next, Screen = 7 }
let color: Colors = Colors.Next
const mark = img\`44\`
const player = sprites.create(mark, SpriteKind.Player)
controller.anyButton.onEvent(ControllerButtonEvent.Released, () => {
    if (!controller.anyButton.isPressed() && player.tileKindAt(TileDirection.Bottom, mark)) {
        color = Colors.Screen
        scene.setBackgroundColor(color)
    }
})
`;
    const c = lowerArcadeProbe(source, 'typed-tiles.ts');
    assert.match(c, /value_\d+ = -2;/);
    assert.match(c, /void arcade_any_button_released\(void\)/);
    assert.match(c, /game_any_button_pressed\(\)/);
    assert.match(c, /game_sprite_tile_kind_at\(0, 0, 1, &arcade_tile_\d+\)/);
    assert.match(c, /value_\d+ = 7;/);
    assert.throws(() => lowerArcadeProbe(source.replace('Hidden = -3', 'Hidden = 1.25'), 'typed-tiles.ts'),
        /signed 32-bit value/);
    assert.throws(() => lowerArcadeProbe(source.replace('TileDirection.Bottom', 'CollisionDirection.Bottom'), 'typed-tiles.ts'),
        /Use an Arcade TileDirection/);
});

test('Arcade startup waits for a condition or timeout and registers later callbacks in source order', () => {
    const source = `
let ready = false
let limit = 80
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { ready = true })
pauseUntil(function () { return ready || controller.anyButton.isPressed() }, limit)
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { scene.setBackgroundColor(7) })
`;
    const c = lowerArcadeProbe(source, 'startup-condition.ts');
    assert.match(c, /static bool arcade_resume_start_0_condition\(const struct arcade_fiber \*fiber\) \{ \(void\)fiber; return .*game_any_button_pressed\(\).*;/);
    assert.match(c, /game_wait_until\(arcade_resume_start_0_condition, value_\d+, arcade_resume_start_0\)/);
    assert.match(c, /void arcade_resume_start_0\(void\) \{[\s\S]*?arcade_registration_1 = true/);
    assert.throws(() => lowerArcadeProbe(source.replace('ready || controller.anyButton.isPressed()', 'randint(0, 1) === 1')),
        /Keep Arcade pauseUntil predicates free of random draws/);
    assert.throws(() => lowerArcadeProbe(source.replace('return ready', 'limit++; return ready')),
        /Return one Boolean expression/);
    assert.throws(() => lowerArcadeProbe(source.replace('}, limit)', '}, true)')),
        /Expected an Arcade number value/);
});

test('packed Arcade images preserve palette order, ignored padding, and column orientation', () => {
    const source = [
        'namespace Art { export const portrait = image.ofBuffer(hex`e402030071afeeee6063eeee`) }',
        'let actor = sprites.create(Art.portrait)',
        'function mask() { return image.ofBuffer(hex`87 01 02 00 09 00 00 00 . 81 a0 02 81`) }',
        'scene.setBackgroundImage(mask())'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'packed.ts');
    assert.match(c, /pixels\[\] = \{1, 0, 7, 6, 15, 3\}/);
    assert.match(c, /arcade_tile_0_pixels\[\] = \{\s+1, 0,\s+0, 1,\s+(?:0, 0,\s+){5}1, 0,\s+0, 1\s+\}/);
});

test('Arcade image templates pad short rows, skip blank lines and read older palette characters', () => {
    const art = rows => lowerArcadeProbe('sprites.create(img`' + rows + '`)', 'rows.ts');
    assert.match(art('\n 1 2 3\n\n 4\r\n . f\n'), /\{1, 2, 3, 4, 0, 0, 0, 15, 0\}/);
    assert.match(art('# T t N n G g R P p O Y W'), /\{1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15\}/);
    assert.throws(() => art('1 2\n1 z'), /rows\.ts:1:\d+ Expected a rectangular Arcade image/);
});

test('Arcade keeps whole number literals beyond 32 bits where the host stores them', () => {
    const lower = line => lowerArcadeProbe(line, 'wide.ts');
    assert.match(lower('scene.cameraShake(19000000000, 100)'), /19000000000\.0/);
    assert.match(lower('scene.cameraShake(4, -100000000000)'), /-100000000000\.0/);
    const animation = 'const walk = animation.createAnimation(1, 100000000000)\n';
    assert.match(lower(animation), /100000000000\.0/);
    assert.match(lower(animation + 'walk.setInterval(200000000000)'), /game_set_action_interval\([^;]*200000000000\.0/);
    assert.match(lower('scene.setBackgroundColor(115)'), /game_background\(115\)/);
    assert.doesNotThrow(() => lower('music.playMelody("C ", 1000)'));
    assert.throws(() => lower('music.playMelody("C ", 15001)'), /Integer must be between 1 and 15000/);
    const target = 'const target = sprites.create(img`2`)\n';
    assert.match(lower(target + 'target.destroy(effects.fire, 0.1)'), /game_destroy_effect\(0, [^;]*, 1\);/);
});

test('packed Arcade images diagnose malformed literals at the authored line', () => {
    const packed = hex => lowerArcadeProbe('const art = image.ofBuffer(hex' + '`' +
        hex + '`' + ')\nsprites.create(art, SpriteKind.Player)', 'bad-packed.ts');
    assert.throws(() => packed('870402000300000071afeeee'), /bad-packed\.ts:1:28 Invalid packed Arcade image/);
    assert.throws(() => packed('870202000300000071afeeee6063eeee'), /Invalid packed Arcade image/);
    assert.throws(() => packed('8704010001000000 1 a00000'), /complete hexadecimal byte pairs/);
    assert.throws(() => packed('8704010001000000${1}'), /hex template without substitutions|Expected a supported integer/);
    assert.throws(() => packed('8704010201000000' + '00000000'.repeat(513)), /up to 512 × 512 pixels/);
    // PXT only reads the header when the image is used.
    assert.doesNotThrow(() => lowerArcadeProbe('const art = image.ofBuffer(hex`e4686800000000`)\nscene.setBackgroundColor(3)'));
});

test('a class method that paints also draws outside a paint callback', () => {
    const source = `class Light {
    x: number
    constructor(x: number) { this.x = x }
    shade(camera: number) {
        const left = this.x - camera
        for (let row = 0; row < 4; row++) screen.fillRect(left, row, 5, 1, 2)
    }
}
const first = new Light(20)
game.onShade(() => { first.shade(10) })`;
    assert.match(lowerArcadeProbe(source), /game_render_fill/);
    assert.doesNotMatch(lowerArcadeProbe(source), /game_screen/);
    assert.match(lowerArcadeProbe(source + '\nfirst.shade(0)'), /\(game_screen\(\), /);
});

test('Arcade code draws to the screen outside a paint callback', () => {
    const lower = code => lowerArcadeProbe(code, 'draw.ts');
    assert.match(lower('screen.fill(3)'), /game_render_fill\(game_screen\(\), 0, 0, 160, 120, 3\);/);
    assert.match(lower('game.onUpdate(() => { screen.print("x", 1, 2)\n pause(100) })'), /game_render_print\(game_screen\(\), /);
    // Only a helper that a paint callback reaches keeps the paint limits.
    const helper = 'function box() { screen.fill(2)\n pause(50) }\n';
    assert.match(lower(helper + 'box()'), /game_screen\(\)/);
    assert.throws(() => lower(helper + 'game.onPaint(() => { box() })'), /completes without waiting/);
    assert.throws(() => lower('screen.print("x", 0, 0, 1, image.font5)'), /^Error: draw\.ts:1:1 Use screen\.fill/);
    assert.throws(() => lower('screen.fill(2)\ninfo.onCountdownEnd(() => { pause(100) })\ninfo.startCountdown(1)'),
        /^Error: draw\.ts:1:1 Draw to the Arcade screen inside game\.onPaint or game\.onShade while an info callback waits/);
});

test('an Arcade function held by a constant lowers as a procedure', () => {
    const hero = 'let hero = sprites.create(img`3`, SpriteKind.Player)\n';
    const lower = code => lowerArcadeProbe(hero + code, 'constant.ts');
    assert.match(lower('const step = (by: number) => { hero.x += by }\nstep(3)'), /arcade_start/);
    assert.match(lower('const twice = (by: number) => by * 2\nhero.x = twice(4)'), /arcade_start/);
    assert.match(lower('namespace walk { const by = 2\n export const step = function () { hero.x += by } }\nwalk.step()'), /arcade_start/);
    // PXT stops when startup code calls the constant before its declaration has run.
    assert.throws(() => lower('early()\nfunction early() { step(3) }\nconst step = (by: number) => { hero.x += by }'), /constant\.ts:/);
});

test('a namespace list of plain numbers and a following query lower', () => {
    const hero = 'let hero = sprites.create(img`3`, SpriteKind.Player)\n';
    assert.match(lowerArcadeProbe(hero + 'namespace tally { let counts = [0, -2]\n export function bump() { counts[0] = 4\n hero.x = counts[1] } }\ntally.bump()'),
        /arcade_start/);
    const query = test => `function free(one: Sprite): boolean {
    let list = game.currentScene().followingSprites
    if (${test}) { return true }
    return false
}
if (free(hero)) hero.x = 5`;
    assert.match(lowerArcadeProbe(hero + query('!list || !list.some(el => el.self == one)')), /!\(?game_sprite_is_following\(/);
    assert.match(lowerArcadeProbe(hero + query('list && list.some(el => el.self == one)')), /game_sprite_is_following\(/);
    assert.throws(() => lowerArcadeProbe(hero + query('!list || !list.some(el => el.target == one)')), Error);
});

test('a translated Python class of numbers lowers as an enum', () => {
    const numbered = use => `class Turn {
    static LEFT: number
    private ___LEFT_is_set: boolean
    private ___LEFT: number
    get LEFT(): number {
        return this.___LEFT_is_set ? this.___LEFT : Turn.LEFT
    }
    set LEFT(value: number) {
        this.___LEFT_is_set = true
        this.___LEFT = value
    }

    public static __initTurn() {
        Turn.LEFT = -1
    }

}

Turn.__initTurn()
let turn = Turn.LEFT
${use}`;
    const c = lowerArcadeProbe(numbered('scene.setBackgroundColor(turn + 4)'), 'main.ts');
    assert.match(c, /#line 20 "main\.ts"/);
    // An instance or a changed member needs a real class.
    for (const use of ['Turn.LEFT = 3', 'let instance = new Turn()\nscene.setBackgroundColor(instance.LEFT)', 'Turn.LEFT++']) {
        assert.throws(() => lowerArcadeProbe(numbered(use), 'main.ts'), /^Error: main\.ts:\d+:\d+ /);
    }
});

test('a mutable procedure parameter can shadow a global but cannot duplicate another parameter', () => {
    const source = [
        'let speed = 3',
        'function faster(speed: number, boost: boolean): number {',
        '    if (boost) speed += 4',
        '    return speed',
        '}',
        'scene.setBackgroundColor(faster(speed, true) + faster(speed, false) + speed)'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'scope.ts');
    assert.match(c, /int32_t arcade_procedure_0\(int32_t value_1, bool value_2\)/);
    assert.match(c, /value_1 = arcade_checked_number\(\(int64_t\)\(value_1\) \+ \(4\)/);
    assert.match(c, /return value_1;/);
    assert.match(c, /arcade_procedure_0\(value_0, true\)/);
    assert.match(c, /arcade_procedure_0\(value_0, false\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('boost: boolean', 'speed: boolean'), 'duplicate.ts'),
        /duplicate\.ts:2:\d+ A value named “speed” is already in scope/);
});

test('sprite motion preserves fractions in later assignments and numeric projections', () => {
    const source = [
        'let dx = 0',
        'let dy: number = 0',
        'let distance = 0',
        'let hero = sprites.create(img`7`)',
        'function aim(actor: Sprite, x: number, y: number, t: number) {',
        '    dx = x - actor.x',
        '    dy = y - actor.y',
        '    distance = Math.sqrt(dx * dx + dy * dy)',
        '    const vx = dx / t',
        '    let vy = 0',
        '    vy = dy / t',
        '    vy += actor.vy',
        '    actor.setVelocity(vx, vy)',
        '}',
        'aim(hero, 30, 50, 2)',
        'if (distance > 4.5) scene.setBackgroundColor(Math.floor(distance))'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'motion.ts');
    assert.match(c, /static double value_0;\s+static double value_1;\s+static double value_2;/);
    assert.match(c, /value_0 = .*game_sprite_coordinate\(.*ARCADE_COORD_X/);
    assert.match(c, /value_2 = sqrt\(/);
    assert.match(c, /double value_\d+ = .*value_0.* \/ /);
    assert.match(c, /game_velocity_precise\(/);
    assert.match(c, /game_number_round\(value_2, ARCADE_FLOOR/);
    assert.throws(() => lowerArcadeProbe(source.replace('Math.floor(distance)', 'distance'), 'motion.ts'),
        /motion\.ts:\d+:\d+ Expected an Arcade number value/);
});

test('motion type discovery follows the local binding instead of a similarly named global', () => {
    const source = [
        'let dx = 2',
        'let hero = sprites.create(img`7`)',
        'function horizontal(actor: Sprite) {',
        '    let baseline = actor.x',
        '    baseline += 0.25',
        '    actor.x = baseline',
        '}',
        'function paint(dx: number) { scene.setBackgroundColor(dx) }',
        'horizontal(hero)',
        'paint(dx)'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'motion-scope.ts');
    assert.match(c, /static int32_t value_0;/);
    assert.match(c, /double value_\d+ = game_sprite_coordinate\(/);
    assert.match(c, /arcade_procedure_1\(int32_t value_\d+\)/);
});

test('sprite-derived absolute distances and aimed projectiles lower through finite precision', () => {
    const source = [
        'let hero = sprites.create(img`7`, SpriteKind.Player)',
        'let marker = sprites.create(img`2`, SpriteKind.Food)',
        'const separation = Math.abs(marker.x - hero.x)',
        'const angle = Math.atan2(marker.y - hero.y, marker.x - hero.x)',
        'const shot = sprites.createProjectileFromSprite(img`9`, hero, 30 * Math.cos(angle), 30 * Math.sin(angle))',
        'if (separation >= 10.5) shot.setVelocity(1, -2.5)'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'aimed.ts');
    assert.match(c, /value_0 = fabs\(.*game_sprite_coordinate/);
    assert.match(c, /value_1 = .*atan2\(/);
    assert.match(c, /game_projectile\(2, 1, 1, pixels, 1, .*cos\(value_1\).*sin\(value_1\).*0\)/);
    assert.match(c, /game_velocity_precise\(2, \(double\)\(1\), -\(2\.5\)\)/);
});

test('fractional procedure signatures propagate through calls, returns and stored values', () => {
    const source = [
        'function outer(x: number): number { return inner(x++) }',
        'function inner(x: number): number { x += 0.125; return x++ }',
        'function choose(flag: boolean) { if (flag) return outer(2.5); return 1 }',
        'function twice(x: number) { return x * 2 }',
        'let saved = 0',
        'saved = choose(true)',
        'scene.setBackgroundColor(twice(Math.floor(saved)))'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'fractional-calls.ts');
    assert.match(c, /double arcade_procedure_0\(double value_\d+\)/);
    assert.match(c, /double arcade_procedure_1\(double value_\d+\)/);
    assert.match(c, /return value_\d+\+\+;/);
    assert.match(c, /double arcade_procedure_2\(bool value_\d+\)/);
    assert.match(c, /int32_t arcade_procedure_3\(int32_t value_\d+\)/);
    assert.match(c, /static double value_0;/);
    assert.match(c, /game_number_round\(value_0, ARCADE_FLOOR/);
});

test('Arcade numeric fallback returns either operand and keeps the right call lazy', () => {
    const source = [
        'function next() { return 7 }',
        'function select(value: number) { return value++ || next() }',
        'scene.setBackgroundColor(select(3))'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'numeric-fallback.ts');
    assert.match(c, /int32_t arcade_procedure_1\(int32_t value_\d+\)/);
    assert.match(c, /return \(\((arcade_argument_\d+) = \(arcade_update_number\(&value_\d+, 1, true, __FILE__, __LINE__\)\)\), \(\1 != 0\) \? \1 : \(arcade_procedure_0\(\)\)\);/);
});

test('Arcade numeric fallback propagates fractional centers through procedure parameters', () => {
    const source = [
        'function center(offset: number, width: number) { return offset + 0.5 * width }',
        'function origin(art: Image, offset: number, x: number) {',
        '    x = x || center(offset, art.width)',
        '    return x',
        '}',
        'const canvas = img`7 7 7`',
        'const originX = origin(canvas, 10, 0)',
        'scene.setBackgroundColor(Math.floor(originX))'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'fallback-center.ts');
    assert.match(c, /double arcade_procedure_0\(int32_t value_\d+, int32_t value_\d+\)/);
    assert.match(c, /double arcade_procedure_1\(const struct arcade_image \* value_\d+, int32_t value_\d+, double value_\d+\)/);
    assert.match(c, /\((arcade_argument_\d+) != 0 && !isnan\(\1\)\) \? \1 : \(arcade_procedure_0\(/);
    assert.match(c, /static double value_\d+;/);
});

test('fractional returns respect lexical names, integer projections and callback boundaries', () => {
    const source = [
        'let angle = 0',
        'namespace Aim {',
        '    export function angle(x: number, y: number): number { return Math.atan2(y, x) }',
        '    export function marker(angle: number) { return angle * 2 }',
        '}',
        'angle = Aim.angle(8, -3)',
        'scene.setBackgroundColor(Aim.marker(Math.ceil(angle)))'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'aim-namespace.ts');
    assert.match(c, /double arcade_procedure_0\(int32_t value_\d+, int32_t value_\d+\)/);
    assert.match(c, /int32_t arcade_procedure_1\(int32_t value_\d+\)/);
    assert.match(c, /game_number_round\(value_0, ARCADE_CEIL/);
    assert.throws(() => lowerArcadeProbe(source.replace('Aim.marker(Math.ceil(angle))', 'angle'), 'aim-namespace.ts'),
        /aim-namespace\.ts:7:\d+ Expected an Arcade number value/);
});

test('a suspending sprite procedure retains its fractional argument in the current fiber', () => {
    const source = [
        'let actor = sprites.create(img`7`, SpriteKind.Player)',
        'function glide(value: number) { pause(40); actor.x = value }',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { glide(20.5) })'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'glide.ts');
    assert.match(c, /double value_\d+_call_\d+;/);
    assert.match(c, /locals->value_\d+_call_\d+ = 20\.5/);
    assert.match(c, /game_write_coordinate\(0, ARCADE_COORD_X, locals->value_\d+_call_\d+, 0\)/);
});

test('legacy timed tones yield from overlap helpers and preserve both sprite references', () => {
    const source = [
        'function sound() { music.playTone(208, music.beat(BeatFraction.Eighth)) }',
        'sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, (actor, food) => {',
        '    sound()',
        '    actor.x += 8',
        '    food.destroy()',
        '})',
        'music.setTempo(120)',
        'music.changeTempoBy(-20)',
        'const beats = music.beat() + music.beat(BeatFraction.Triplet)',
        'if (music.tempo() === 100) scene.setBackgroundColor(8)'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'overlap-tone.ts');
    assert.match(c, /game_fiber_play_tone\(fiber, 208, game_music_beat\(1, 8\), 1, __FILE__, __LINE__\)/);
    assert.match(c, /arcade_resume_1:;[\s\S]+game_move\(game_overlap_actor\(fiber, 0\), 8, 0\)/);
    assert.match(c, /game_destroy\(game_overlap_actor\(fiber, 1\)\)/);
    assert.match(c, /game_start_overlap_script\(arcade_overlap_0_step, /);
    assert.match(c, /game_set_music_tempo\(120, false\)/);
    assert.match(c, /game_set_music_tempo\(-20, true\)/);
    assert.match(c, /game_music_beat\(1, 1\).*game_music_beat\(1, 3\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('BeatFraction.Eighth', 'BeatFraction.Unknown'), 'beat.ts'),
        /beat\.ts:1:\d+ Use a named Arcade BeatFraction/);
});

test('legacy tones in frame scripts use the existing frame continuation', () => {
    const c = lowerArcadeProbe(timedSource.replace('    cursor.y += -pulses',
        '    music.playTone(440, 240)\n    cursor.y += -pulses'), 'periodic-tone.ts');
    assert.match(c, /game_start_frame_script\(arcade_frame_step, /);
    assert.match(c, /game_fiber_play_tone\(fiber, 440, 240, 1, __FILE__, __LINE__\)/);
    assert.match(c, /case 1: goto arcade_resume_1/);
});

test('legacy rests clamp short waits and propagate suspension through helpers', () => {
    const source = [
        'function hold() { music.rest(music.beat(BeatFraction.Eighth)) }',
        'music.rest(0)',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
        '    hold()',
        '    scene.setBackgroundColor(8)',
        '})'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'legacy-rest.ts');
    assert.match(c, /game_fiber_play_tone\(fiber, 0, arcade_max\(20, 0\), 1, __FILE__, __LINE__\)/);
    assert.match(c, /game_fiber_play_tone\(fiber, 0, arcade_max\(20, game_music_beat\(1, 8\)\), 1, __FILE__, __LINE__\)/);
    assert.match(c, /arcade_resume_1:;[\s\S]+game_background\(8\)/);
    assert.throws(() => lowerArcadeProbe(source.replace('music.rest(0)', 'music.rest(true)'), 'rest.ts'),
        /rest\.ts:2:\d+ Expected an Arcade number value/);
});

test('both ending APIs admit dissolve as an ending image effect', () => {
    assert.match(lowerArcadeProbe('game.over(false, effects.dissolve)'), /game_finish_legacy\(false, ARCADE_EFFECT_DISSOLVE\)/);
    assert.match(lowerArcadeProbe('game.setGameOverEffect(true, effects.dissolve)'), /game_set_finish_effect\(true, ARCADE_EFFECT_DISSOLVE\)/);
});

test('named intervals register where a procedure runs, with separate runtime entries', () => {
    const source = [
        'let count = 0',
        'function raise() { count += 1 }',
        'function install() { game.onUpdateInterval(180, raise) }',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { install(); install() })',
        'game.onUpdateInterval(100, () => { count += 2 })'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'interval-register.ts');
    assert.match(c, /void arcade_procedure_1\(void\) \{[\s\S]+game_register_interval\(180, 1,/);
    assert.match(c, /game_register_interval\(100, 2,/);
    assert.match(c, /void arcade_a\(void\) \{[\s\S]+arcade_procedure_1\(\);[\s\S]+arcade_procedure_1\(\);/);
    assert.throws(() => lowerArcadeProbe(source.replace('function raise()', 'function raise(x: number)'), 'interval.ts'),
        /interval\.ts:3:\d+ Expected a synchronous, parameterless periodic callback/);
    const captured = lowerArcadeProbe(source.replace('180, raise', '180, () => { count += color }')
        .replace('function install()', 'function install(color: number)').replaceAll('install()', 'install(2)'), 'interval.ts');
    assert.match(captured, /interval_context = game_register_interval_context\(180, 1,/);
    assert.match(captured, /game_frame_callback_locals\(frame_cursor\)/);
});

test('Arcade loop captures keep body bindings and link them to the shared initializer scope', () => {
    const source = `
let total = 0
function install() {
    let shared = 1
    for (let counter = 0; counter < 2; counter++) {
        let local = counter + 1
        game.onUpdateInterval(80, () => { total += shared + counter + local })
        local += 1
    }
}
install()
`;
    const c = lowerArcadeProbe(source, 'loop-capture.ts');
    assert.match(c, /for \(interval_context->field_\d+ = 0;/);
    assert.match(c, /interval_loop_1_storage = \(struct arcade_interval_context_arcade_procedure_0_loop_1\)\{0\};/);
    assert.match(c, /interval_loop_1_context->parent = interval_context/);
    assert.match(c, /\.has_parent = true/);
    assert.match(c, /struct arcade_interval_context_arcade_procedure_0 \*\)interval_context_1->parent/);
});

test('Arcade suspending setups share a callback layout and trace isolated fiber storage', () => {
    const source = `
let total = 0
function install(value: number) {
    const colors: number[] = [value]
    pause(40)
    game.onUpdateInterval(80, () => { total += colors[0] })
    pause(80)
    colors[0] = 2
}
install(1)
install(2)
`;
    const c = lowerArcadeProbe(source, 'suspending-setup.ts');
    assert.equal(c.match(/struct arcade_interval_context_arcade_procedure_0 \{/g)?.length, 1);
    assert.equal(c.match(/game_register_interval_context\(arcade_interval_period, 1,/g)?.length, 2);
    assert.match(c, /offsetof\(struct arcade_startup_script_0_locals, interval_storage_arcade_procedure_return_\d+\.field_\d+\)/);
    assert.match(c, /game_track_fiber_contexts\(fiber, context_offsets, 1\)/);
    assert.match(c, /interval_promoted_arcade_procedure_return_\d+ = NULL;/);
    assert.match(c, /case 1: \{[\s\S]*game_frame_callback_locals\(frame_cursor\)/);
});

test('named periodic scripts preserve the registry cursor across frame suspension', () => {
    const c = lowerArcadeProbe([
        'function ring() { music.playTone(300, 60); scene.setBackgroundColor(8) }',
        'game.onUpdateInterval(200, ring)',
        'game.onUpdateInterval(400, () => { scene.setBackgroundColor(2) })'
    ].join('\n'), 'periodic-fiber.ts');
    assert.match(c, /unsigned frame_cursor;/);
    assert.match(c, /game_next_frame_callback\(&locals->frame_cursor, millis\)/);
    assert.match(c, /case 1:[\s\S]+game_fiber_play_tone\(fiber, 300, 60, 1,[\s\S]+arcade_resume_1:;[\s\S]+case 2:/);
});

test('period expressions use the registering scope and are emitted once', () => {
    const source = `let marker = sprites.create(img\`77\`, SpriteKind.Player)
function step() { marker.x += 1 }
function period(base: number): number { return base + randint(1, 10) }
function install(delay: number) {
    game.onUpdateInterval(period(delay) / 2, step)
    delay += 80
    game.onUpdateInterval(delay, step)
}
install(60)
`;
    const c = lowerArcadeProbe(source, 'computed-period.ts');
    const computed = c.split('\n').find(line => line.startsWith('game_register_interval('));
    assert.match(computed, /arcade_procedure_1\(value_\d+\).*\(2\).*\/.*, 1,/);
    assert.equal(computed.match(/arcade_procedure_1\(/g).length, 1);
    assert.match(c, /game_register_interval\(value_\d+, 2,/);
});

test('Arcade sprite image values infer Image results and sequence mutating receivers', () => {
    const source = [
        'const art = img`77`',
        'let actor = sprites.create(art, SpriteKind.Player)',
        'function bitmap(sprite: Sprite) { return sprite.image }',
        'function color(): number { return 4 }',
        'actor.image.replace(7, color())',
        'scene.setBackgroundImage(bitmap(actor))'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'sprite-image.ts');
    assert.match(c, /const struct arcade_image \* arcade_procedure_0\(struct arcade_sprite_ref value_\d+\)/);
    assert.match(c, /return game_sprite_image\(game_resolve_sprite\(value_\d+,/);
    const replace = c.split('\n').find(line => line.includes('game_replace_image_color'));
    assert.match(replace, /arcade_argument_\d+ = \(game_sprite_image\(/);
    assert.match(replace, /game_replace_image_color\([^;]+\)\);$/);
    assert.match(c, /image_bindings\[\] = \{&arcade_source_image_0\}/);

    const shadowed = 'const actor = sprites.create(img`7`)\n' +
        'game.onUpdate(() => { const img = actor.image; scene.setBackgroundImage(img`2`) })';
    assert.throws(() => lowerArcadeProbe(shadowed, 'image-tag.ts'),
        /image-tag\.ts:2:\d+ Use an Image binding name other than “img”/);
});

test('Arcade bitmap flips and outlines lower through the sprite image receiver', () => {
    const source = [
        'let sprite = sprites.create(img`123`, SpriteKind.Player)',
        'sprite.image.flipX()',
        'sprite.image.flipY()',
        'sprite.image.drawRect(-2, 1, 4, 3, 5)'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'bitmap-mutations.ts');
    assert.match(c, /game_flip_image\(game_sprite_image\(0, "bitmap-mutations\.ts", 2\), true,/);
    assert.match(c, /game_flip_image\(game_sprite_image\(0, "bitmap-mutations\.ts", 3\), false,/);
    assert.match(c, /game_draw_image_rect\(/);
    assert.throws(() => lowerArcadeProbe(source.replace('flipX()', 'flipX(1)'), 'bitmap-mutations.ts'),
        /bitmap-mutations\.ts:2:\d+ Expected an Arcade call with 0 argument/);
});

test('Arcade event registration uses the same numeric enum values as sprite creation', () => {
    const source = [
        'enum Kind { Attack, Decoy = 23, AttackAlias = 0 }',
        'namespace Local { export enum Group { Visitor = 13 } }',
        'sprites.onCreated(Local.Group.Visitor, visitor => {})',
        'sprites.onDestroyed(Kind.Attack, target => {})',
        'let sprite = sprites.create(img`7`, Kind.Attack)',
        'sprites.onOverlap(Kind.AttackAlias, Kind.Decoy, (first, second) => {})',
        'scene.onHitWall(Kind.Attack, (actor, location) => {})'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'numeric-kinds.ts');
    assert.match(c, /game_register_sprite_event\(13, true/);
    assert.match(c, /game_register_sprite_event\(0, false/);
    assert.match(c, /game_sprite\(0, 1, 1, pixels, 0\)/);
    assert.match(c, /game_register_overlap\(0, 23,/);
    assert.match(c, /game_register_wall_hit\(0,/);
});

test('both ending APIs admit slash as an ending image effect', () => {
    assert.match(lowerArcadeProbe('game.over(false, effects.slash)'), /game_finish_legacy\(false, ARCADE_EFFECT_SLASH\)/);
    assert.match(lowerArcadeProbe('game.setGameOverEffect(true, effects.slash)'), /game_set_finish_effect\(true, ARCADE_EFFECT_SLASH\)/);
});

test('Arcade lowers typed list writes, captured state, and image-list animation', () => {
    const source = [
        'let marker = sprites.create(img`7`, SpriteKind.Player)',
        'let frames: Image[] = []',
        'frames.push(img`2`)',
        'animation.runImageAnimation(marker, frames, 100, true)',
        'function install() {',
        '    let counters: number[] = [1, 2]',
        '    game.onUpdate(() => {',
        '        counters[0] = counters[1] + 1',
        '        marker.x += counters[0]',
        '    })',
        '}',
        'install()'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'typed-lists.ts');
    assert.match(code, /game_start_list_image_animation\(/);
    assert.match(code, /game_track_lists\(lists, 1\)/);
    assert.match(code, /\.list_count = 1/);
    assert.match(code, /game_list_set\(/);
    assert.match(code, /game_list_get\([^;]+\.number/);
});

test('Arcade refuses incompatible typed list elements and compound writes', () => {
    assert.throws(() => lowerArcadeProbe('let images: Image[] = [1]', 'typed-lists.ts'), /Expected an Arcade Image value/);
    assert.throws(() => lowerArcadeProbe('let counts: number[] = [1]\nfunction at() { return 0 }\ncounts[at()] += 2', 'typed-lists.ts'),
        /Assign an Arcade list element with =/);
});

test('Arcade declares only temporaries used by effectful list indexes', () => {
    const source = [
        'let marker = sprites.create(img`7`, SpriteKind.Player)',
        'let pictures: Image[] = [img`3`]',
        'let actors: Sprite[] = [marker]',
        'let offset = 0',
        'function index() { offset += 1; return 0 }',
        'marker.setImage(pictures[index()])',
        'marker.x = actors[index()].x + 5'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'indexed-lists.ts');
    const slots = [...code.matchAll(/^static .* (arcade_argument_\d+);$/gm)].map(([, slot]) => slot);
    assert.ok(slots.length);
    for (const slot of slots) assert.match(code, new RegExp('\\b' + slot + ' ='));
});

test('Arcade resumes numeric prompt assignments inside a retry loop', () => {
    const source = [
        'let count = 0',
        'function configure() {',
        '    while (count < 3 || count > 6) {',
        '        count = game.askForNumber("How many", 1, true)',
        '    }',
        '}',
        'configure()',
        'scene.setBackgroundColor(count)'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'numeric-prompt.ts');
    assert.match(code, /game_dialog_number\(u"How many", 1, true\)/);
    assert.match(code, /game_fiber_wait_for_dialog\(fiber, 1\)[^}]*arcade_resume_1:[^}]*game_fiber_integer_answer/);
    assert.match(code, /game_start_startup_script\(/);
    assert.throws(() => lowerArcadeProbe('while (game.askForNumber("Count") < 3) { }', 'numeric-prompt.ts'),
        /Use an Arcade number prompt directly/);
});

test('Arcade asks nested prompts before the rest of their expression', () => {
    const marker = 'let marker = sprites.create(img`2`, SpriteKind.Player)\n';
    const lower = source => lowerArcadeProbe(marker + source, 'nested-prompt.ts');
    const declared = lower('const size = game.askForNumber("Size", 2) * 2.5 + 1\nmarker.x = size');
    assert.match(declared, /game_dialog_number\(u"Size", 2, false\)/);
    assert.match(declared, /int32_t arcade_prompt_answer_0;/);
    assert.match(declared, /locals->arcade_prompt_answer_0 = game_fiber_integer_answer\(/);
    assert.match(declared, /game_start_startup_script\(/);
    const handler = lower([
        'let column = 0',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
        '    if (marker.x > 90) {',
        '        marker.x = 0',
        '    } else if (!game.ask("Leave?")) {',
        '        column = game.askForNumber("Column", 2) + 10',
        '        marker.x = column',
        '    }',
        '})'
    ].join('\n'));
    assert.match(handler, /bool arcade_prompt_answer_0;/);
    assert.match(handler, /else[^]*game_dialog_confirm\(u"Leave\\\?", NULL\)[^]*!\(*locals->arcade_prompt_answer_0/);
    assert.match(lower('game.splash(game.askForString("Name", 3))'),
        /game_dialog_string\([^]*append_text_value\([^]*locals->arcade_prompt_answer_0[^]*game_dialog_splash\(/);
    const rejected = [
        ['if (marker.x > 3 && game.ask("Go?")) { }', /before a conditional expression/],
        ['marker.x = game.askForNumber("Column") + 10', /before reading other values in this expression/],
        ['let turns = 0\nturns = marker.x + game.askForNumber("Turns")', /before reading other values in this expression/],
        ['do { marker.x += 1 } while (game.ask("Again?"))', /Use an Arcade confirmation directly/],
        ['sprites.onCreated(SpriteKind.Food, function (food) { if (game.ask("Keep?")) { food.x = 3 } })',
            /from a script that can suspend/]
    ];
    for (const [source, message] of rejected) assert.throws(() => lower(source), message, source);
});

test('Arcade information setters add fractions before truncating the total', () => {
    const code = lowerArcadeProbe([
        'let ratio = 0',
        'ratio = 7 / 4',
        'info.setLife(3)',
        'info.setScore(ratio)',
        'info.changeScoreBy(ratio)',
        'info.changeLifeBy(-0.5)'
    ].join('\n'), 'fractional-info.ts');
    assert.match(code, /game_info_set_real\(ARCADE_INFO_SCORE, 1, [^;]*, false\)/);
    assert.match(code, /game_info_set_real\(ARCADE_INFO_SCORE, 1, [^;]*, true\)/);
    assert.match(code, /game_info_set_real\(ARCADE_INFO_LIFE, 1, [^;]*, true\)/);
    assert.match(code, /game_info_set\(ARCADE_INFO_LIFE, 3, false\)/);
});

test('Arcade resumes confirmation and string prompts with the typed result', () => {
    const source = [
        'let accept = game.ask("Start?", "Choose A or B")',
        'let text: string = game.askForString("Name", 3, true)',
        'if (accept) game.splash(text)'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'prompt-results.ts');
    assert.match(code, /game_dialog_confirm\(u"Start\\\?", u"Choose A or B"\)/);
    assert.match(code, /game_dialog_string\(u"Name", 3, true\)/);
    assert.match(code, /game_fiber_number_answer\(fiber\) != 0/);
    assert.match(code, /game_fiber_text_answer\(fiber\)/);
});

test('Arcade retains the speech receiver and evaluates prompt arguments in order', () => {
    const source = [
        'let speaker = sprites.create(img`7`, SpriteKind.Player)',
        'let n = 0',
        'function next() { n++; return n }',
        'function caption(first: number, decision: boolean, text: string, last: number) { return "" + first + decision + text + last }',
        'speaker.sayText(caption(next(), game.ask("Start?"), game.askForString("Name"), next()))'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'prompt-speech.ts');
    assert.match(code, /game_track_fiber_sprites\(fiber, sprite_offsets, 1\)/);
    assert.match(code, /game_capture_sprite\(0\)[\s\S]+arcade_procedure_0\(\)[\s\S]+game_dialog_confirm[\s\S]+game_dialog_string[\s\S]+arcade_procedure_0\(\)[\s\S]+game_sprite_say_text\(game_resolve_sprite\(locals->arcade_speech_receiver_/);
    assert.throws(() => lowerArcadeProbe(source.replace('game.ask("Start?")', 'game.askForString("Start?")')),
        /Store an Arcade string prompt answer in a string binding/);
});

test('Arcade infers image lists from literals, clones and returned local lists', () => {
    const source = [
        'const art = img`7`',
        'let gallery = [art, img`6`]',
        'function snapshots() { const local = [gallery[0].clone()]; return local }',
        'let copies = snapshots()',
        'let actor = sprites.create(copies[0], SpriteKind.Player)',
        'actor.setImage(gallery._pickRandom())',
        'for (const frame of gallery) { actor.x += frame.width }'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'image-array.ts');
    assert.match(code, /game_create_list\(ARCADE_LIST_IMAGE, 2, \(struct arcade_list_item\[\]\)/);
    assert.match(code, /struct arcade_list \* arcade_procedure_0\(void\)/);
    assert.match(code, /game_list_pick_random\(value_\d+, true, __FILE__, __LINE__\)\.image/);
    for (const expression of ['[]', '[img`7`, 1]']) {
        assert.throws(() => lowerArcadeProbe('let images = ' + expression, 'bad-array.ts'),
            /bad-array\.ts:1:\d+ Expected a supported integer or Boolean expression/);
    }
});

test('Arcade keeps image list reads nullable and numeric reads checked', () => {
    const source = [
        'let gallery = [img`7`, img`6`]',
        'let numbers: number[] = [1, 2]',
        'let actor = sprites.create(gallery[0], SpriteKind.Player)',
        'actor.setPosition(numbers[0], scene.screenHeight() / 0)',
        'actor.setImage(gallery[gallery.length])'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'coordinate-and-image-index.ts');
    assert.match(code, /game_list_image_at\(value_0, game_list_length\(value_0\), __FILE__, __LINE__\)/);
    assert.match(code, /game_list_get\(value_1, 0, __FILE__, __LINE__\)\.number/);
    assert.match(code, /game_position_precise\(/);
});

test('Arcade gives typed list iterators a separate lexical binding and tests indexed numbers for truth', () => {
    const source = [
        'let colors: number[] = [0, 3]',
        'let item = 8',
        'for (let item of colors) {',
        '    if (colors[1]) { scene.setBackgroundColor(item) }',
        '}',
        'scene.setBackgroundColor(item)'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'list-shadow.ts');
    assert.match(code, /value_2 = game_list_get\(/);
    assert.match(code, /if \(\(\(game_list_get\(value_0, 1, __FILE__, __LINE__\)\.number\) != 0\)\)/);
    assert.match(code, /game_background\(value_1\)/);
});

test('Arcade setup shares one retained activation with background and frame callbacks', () => {
    const source = [
        'let actor = sprites.create(img`7`, SpriteKind.Player)',
        'function install(target: Sprite) {',
        '    let dx = 1',
        '    control.runInParallel(() => { pause(37); dx += 2; target.x += dx })',
        '    game.onUpdateInterval(80, () => { target.y += dx })',
        '}',
        'install(actor)'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'background-captures.ts');
    assert.match(code, /interval_context = game_promote_callback_locals\(/);
    assert.match(code, /arcade_background_0_start\(false, interval_context\)/);
    assert.match(code, /game_register_interval_context\(80, 1, interval_context,/);
    assert.match(code, /game_start_captured_fiber\(arcade_background_0_step,/);
    assert.match(code, /game_fiber_callback_locals\(fiber\)/);
});

test('Arcade forwards background workers through waiting procedures and concise closures', () => {
    const source = [
        'namespace tasks { export function work(): void { pause(45); scene.setBackgroundColor(8) } }',
        'function later(callback: () => void) { pause(65); control.runInParallel(callback) }',
        'function enqueue(callback: () => void) { control.runInParallel(() => later(callback)) }',
        'enqueue(tasks.work)',
        'control.runInParallel(tasks.work)'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'forwarded-workers.ts');
    assert.match(code, /game_track_fiber_workers\(fiber, worker_offsets, 1\)/);
    assert.match(code, /offsetof\(struct [^,]+, field_\d+\)/);
    assert.match(code, /game_start_worker\(locals->value_\d+_call_\d+, false,/);
    assert.equal((code.match(/arcade_background_\d+_worker\(NULL\)/g) || []).length, 2);
    assert.equal(new Set(code.match(/arcade_background_\d+_worker\(NULL\)/g)).size, 1);
});

test('Arcade rejects an incompatible named background callback at the registration', () => {
    const source = [
        'function draw(color: number) { scene.setBackgroundColor(color) }',
        'control.runInParallel(draw)'
    ].join('\n');
    assert.throws(() => lowerArcadeProbe(source, 'worker-signature.ts'),
        /worker-signature\.ts:2:23 Use a parameterless Arcade background callback with a void result/);
});

test('Arcade lowers Math.PI as real and an empty image literal as null', () => {
    const source = [
        'let actor = sprites.create(img`7`, SpriteKind.Player)',
        'let pi = Math.PI',
        'actor.x += Math.cos(pi / 3) * 10',
        'actor.setImage(img``)',
        'const empty = img``',
        'if (empty === null) { actor.x = 35 }'
    ].join('\n');
    const code = lowerArcadeProbe(source, 'effects.ts');
    assert.match(code, /static double value_0;/);
    assert.match(code, /value_0 = 3\.141592653589793;/);
    assert.match(code, /value_1 = &arcade_null_image;/);
    assert.match(code, /const struct arcade_image \*art = &arcade_null_image;/);
});

test('Arcade numeric switches support grouped cases, enum results and clause-local blocks', () => {
    const source = `namespace Shape {
        export enum Axis { Width = -2, Height = 4 }
        export function size(img: Image, axis: Axis): number {
            switch (axis) {
                case Axis.Width:
                case 0:
                    return img.width
                default: {
                    let missing = 1
                    return missing
                }
                case Axis.Height:
                    return img.height
            }
        }
    }
    const picture = img\`222\`
    scene.setBackgroundColor(Shape.size(picture, Shape.Axis.Width))`;
    const c = lowerArcadeProbe(source);
    assert.match(c, /switch \([^)]+\) \{[\s\S]*case -2:[\s\S]*case 0:[\s\S]*default:[\s\S]*case 4:/);
});

test('Arcade switch flow rejects missing paths or dynamic labels and keeps the first duplicate case', () => {
    const result = clauses => `function classify(value: number): number {
        switch (value) { ${clauses} }
    }
    scene.setBackgroundColor(classify(0))`;
    assert.throws(() => lowerArcadeProbe(result('case 0: return 1')), /Return a result on every Arcade procedure path/);
    assert.throws(() => lowerArcadeProbe(result('case 0: break; return 1; default: return 2')),
        /Return a result on every Arcade procedure path/);
    const duplicate = lowerArcadeProbe(result('case 0: return 1; case -0: return 2; default: return 3'));
    assert.equal((duplicate.match(/case 0:/g) || []).length, 1);
    assert.ok(duplicate.indexOf('return 1;') < duplicate.indexOf('return 2;'));
    assert.throws(() => lowerArcadeProbe(result('case value: return 1; default: return 2')),
        /numeric enum member or string literal as an Arcade case/);
    assert.throws(() => lowerArcadeProbe('switch (1) { case 1: continue; }'), /continue inside an Arcade loop/);
});

test('an Image parameter named img cannot be used as the Arcade image template tag', () => {
    const source = `
function make(img: Image): Image {
    return img\`77\`
}
const original = img\`22\`
scene.setBackgroundImage(make(original))
`;
    assert.throws(() => lowerArcadeProbe(source), /Use an Image binding name other than “img”/);
});

test('Arcade nested scalar declarations keep an independent binding, also in callbacks, and refuse earlier uses', () => {
    const source = [
        'function colors() {',
        '    let color = 4',
        '    if (color > 0) { const color = 7; scene.setBackgroundColor(color) }',
        '    return color',
        '}',
        'scene.setBackgroundColor(colors())'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'shadows.ts');
    assert.match(c, /int32_t (value_\d+) = 4;[\s\S]+int32_t (value_\d+) = 7;[\s\S]+game_background\(\2\)[\s\S]+return \1;/);
    assert.throws(() => lowerArcadeProbe(source.replace('const color = 7', 'const color = color')),
        /game\.ts:3:36 Arcade value “color” is outside this scope/);
    assert.throws(() => lowerArcadeProbe(source.replace('const color = 7;', 'scene.setBackgroundColor(color); const color = 7;')),
        /game\.ts:3:47 Arcade value “color” is outside this scope/);
    assert.match(lowerArcadeProbe(source.replace('scene.setBackgroundColor(color) }',
        'control.runInParallel(() => { scene.setBackgroundColor(color) }) }')), /field_0 = 7;[\s\S]+game_background\(capture->field_0\)[\s\S]+game_background\(arcade_procedure_0/);
});

test('Arcade local declaration groups keep per-binding initialization and undefined state', () => {
    const c = lowerArcadeProbe(`
function height(option: boolean) {
    let result, offset = 2
    const base = offset + 5, extra = base + 11
    if (option) result = extra
    if (result === undefined) result = offset
    return result
}
scene.setBackgroundColor(height(false))
`);
    assert.match(c, /struct arcade_scalar_state (value_\d+) = \(struct arcade_scalar_state\)\{0\};/);
    assert.match(c, /arcade_write_state\(&value_\d+, value_\d+\);/);
    assert.match(c, /!value_\d+\.defined/);
    assert.match(c, /return arcade_read_state\(&value_\d+,/);
    assert.throws(() => lowerArcadeProbe(`
function load() {
    const first = later, later = 1
    scene.setBackgroundColor(first)
}
load()
`), /Arcade value “later” is outside this scope/);
});

test('Arcade widens a numeric list and its aliases when an element needs real storage', () => {
    const source = `const integers: number[] = [1, 2]
const positions: number[] = [3]
const alias = positions
const actor = sprites.create(img\`77\`)
actor.x = 2.5
alias.push(actor.x)
positions[0] = 0.25
alias.removeAt(0)
if (alias[0] === 2.5) scene.setBackgroundColor(integers.indexOf(2) + 1)`;
    const c = lowerArcadeProbe(source);
    assert.match(c, /game_create_list\(ARCADE_LIST_NUMBER, 2, \(int32_t\[\]\)/);
    assert.match(c, /game_create_list\(ARCADE_LIST_REAL, 1, \(double\[\]\)/);
    assert.match(c, /game_list_push\(value_\d+, \(struct arcade_list_item\)\{\.real = /);
    assert.match(c, /game_list_remove_at\(value_\d+, 0,/);
    assert.match(c, /game_list_get\([^;]+\.real/);
});

test('Arcade numeric list search checks receiver type and arity before emitting C', () => {
    const numeric = `function find(numbers: number[]): number {
        return numbers.indexOf(7, -2)
    }
    const numbers: number[] = [7, 2, 7]
    scene.setBackgroundColor(find(numbers))`;
    assert.match(lowerArcadeProbe(numeric), /game_list_number_index_of\(value_\d+, 7, -2, __FILE__, __LINE__\)/);
    assert.throws(() => lowerArcadeProbe(numeric.replace('7, -2', '7, -2, 1')), /Expected an Arcade call with 1 argument/);
    const images = `const pictures: Image[] = [img\`2\`]
    scene.setBackgroundColor(pictures.indexOf(7))`;
    assert.throws(() => lowerArcadeProbe(images), /Expected an Arcade Image value/);
    assert.match(lowerArcadeProbe(images.replace('indexOf(7)', 'indexOf(pictures[0])')), /game_list_image_index_of/);
});

test('Arcade keyboard registration is gated by the bundled browser-events dependency', () => {
    const source = `browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, () => { info.changeScoreBy(1) })
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Released, () => { info.changeScoreBy(2) })
game.onPaint(() => { if (browserEvents.Q.isPressed()) screen.fillRect(0, 0, 5, 5, 2) })`;
    const files = {'main.ts': source, 'pxt.json': JSON.stringify({files: ['main.ts'], dependencies: {'browser-events': '*'}})};
    const c = lowerArcadeProbe(source, 'keyboard.ts', files);
    assert.match(c, /game_enable_browser_key\(81\);/);
    assert.match(c, /game_register_browser_key\(81, ARCADE_KEY_PRESSED, false, arcade_keyboard_event_0\)/);
    assert.match(c, /game_register_browser_key\(81, ARCADE_KEY_RELEASED, true, arcade_keyboard_event_1\)/);
    assert.match(c, /game_browser_key_pressed\(81\)/);
    assert.match(lowerArcadeProbe(source, 'keyboard.ts'),
        /game_register_browser_key\(81, ARCADE_KEY_PRESSED, false, arcade_keyboard_event_0\)/);
    const missingDependency = {...files, 'pxt.json': JSON.stringify({files: ['main.ts']})};
    assert.throws(() => lowerArcadeProbe(source, 'keyboard.ts', missingDependency),
        /Enable the bundled browser-events dependency/);
    assert.throws(() => lowerArcadeProbe(source.replace('KeyEvent.Pressed', 'KeyEvent.Unknown'), 'keyboard.ts', files),
        /Use Pressed, Released or Repeat/);
});

test('Arcade controller Menu compiles as a primary SDL button', () => {
    const source = `controller.menu.onEvent(ControllerButtonEvent.Pressed, () => {
    if (controller.menu.isPressed()) info.setScore(7)
})
controller.menu.onEvent(ControllerButtonEvent.Released, () => { info.setScore(8) })
controller.menu.onEvent(ControllerButtonEvent.Repeated, () => { info.setScore(9) })`;
    const c = lowerArcadeProbe(source, 'menu.ts');
    assert.match(c, /game_button_pressed\(ARCADE_BUTTON_MENU\)/);
    assert.match(c, /\.pressed = \{\[ARCADE_BUTTON_MENU\] = arcade_menu\}/);
    assert.match(c, /\.released = \{\[ARCADE_BUTTON_MENU\] = arcade_menu_released\}/);
    assert.match(c, /\.repeated = \{\[ARCADE_BUTTON_MENU\] = arcade_menu_repeated\}/);
});

test('Arcade Sprite variables take procedure results, list items and nested creations', () => {
    const source = [
        'let hero = sprites.create(img`2`, SpriteKind.Player)',
        'let group = [hero, sprites.create(img`7`, SpriteKind.Food)]',
        'let picked: Sprite = null',
        'function pick(index: number) {',
        '    for (let value of group) { if (value != hero) { return value } }',
        '    return null',
        '}',
        'function make() { return sprites.create(img`5`, SpriteKind.Food) }',
        'picked = group[1]',
        'picked = group.removeAt(0)',
        'picked = make()',
        'scene.onHitWall(SpriteKind.Player, function (sprite, location) {',
        '    picked = pick(1)',
        '})'
    ].join('\n');
    const c = lowerArcadeProbe(source, 'sprite-values.ts');
    assert.match(c, /game_spawn_sprite_image\(/);
    assert.match(c, /arcade_sprite_binding_\d+ = game_list_get\([^;]+\)\.sprite;/);
    assert.match(c, /arcade_sprite_binding_\d+ = game_list_remove_at\([^;]+\)\.sprite;/);
    assert.match(c, /arcade_sprite_binding_\d+ = arcade_procedure_\d+\(/);
    for (const call of ['picked = make()', 'make()']) {
        assert.match(lowerArcadeProbe(source.replace('picked = pick(1)', call), 'sprite-values.ts'),
            /arcade_wall_hit_0\([\s\S]*?arcade_procedure_\d+\(/);
    }
    assert.match(lowerArcadeProbe(source.replace('function pick(index: number) {', 'function pick(index: number): Sprite {')
        .replace('return null', 'return pick(index)'), 'sprite-values.ts'), /arcade_procedure_\d+_nested\(/);
    assert.throws(() => lowerArcadeProbe(source.replace('sprites.create(img`7`, SpriteKind.Food)]',
        'sprites.createProjectileFromSprite(img`7`, hero, 5, 5)]'), 'sprite-values.ts'),
    /Assign this Arcade sprite to a variable/);
});

test('Arcade namespace bodies run their startup statements in file order', () => {
    const c = lowerArcadeProbe([
        'let hero = sprites.create(img`3`, SpriteKind.Player)',
        'namespace setup {',
        '    let label = "ready"',
        '    let speed = 2',
        '    speed = 7',
        '    if (speed > 3) { hero.x = speed }',
        '    export function show () { hero.sayText(label) }',
        '}',
        'setup.show()'
    ].join('\n'), 'namespace-startup.ts');
    assert.match(c, /static struct arcade_text_value \w+/);
    const main = c.slice(c.lastIndexOf('int main('));
    assert.ok(main.length > 0);
    assert.throws(() => lowerArcadeProbe('namespace setup { type Size = number }', 'namespace-type.ts'),
        /Use procedures, numeric enums, values or startup statements in an Arcade namespace/);
    assert.throws(() => lowerArcadeProbe('namespace art { const tile = img`3` }\nlet hero = sprites.create(art.tile)',
        'namespace-private-image.ts'), /Use a private Arcade namespace image by its own name inside its namespace/);
});

test('Arcade list methods lower to checked host operations', () => {
    const c = lowerArcadeProbe([
        'let list = [1, 2, 3]',
        'let words = ["a", "b"]',
        'let last = 0',
        'let word = ""',
        'last = list.pop()',
        'word = words.pop()',
        'list.pop()',
        'list.reverse()',
        'list.splice(0, 1)',
        'const part = list.slice(1)',
        'part.forEach(function (value, index) {',
        '    if (value == 2) { return }',
        '    last += value * index',
        '})'
    ].join('\n'), 'list-methods.ts');
    assert.match(c, /game_list_pop\([^;]+, false, __FILE__, __LINE__\)/);
    assert.match(c, /\(void\)game_list_pop\([^;]+, true, __FILE__, __LINE__\);/);
    assert.match(c, /game_list_text_pop\(/);
    assert.match(c, /game_list_reverse\(/);
    assert.match(c, /game_list_splice\(/);
    assert.match(c, /game_list_slice\([^;]+INT32_MAX/);
    assert.match(c, /goto (arcade_each_return_\d+);[\s\S]*?\1:;/);
    assert.throws(() => lowerArcadeProbe('let list = [1, 2]\nlist.sort()', 'list-sort.ts'),
        /Use a supported method to update an Arcade list/);
    assert.throws(() => lowerArcadeProbe('let list = [1, 2]\nlist.forEach(function (value) { pause(100) })',
        'list-wait.ts'), /Pause is supported in startup, controller, background and overlap scripts/);
});

test('Arcade infers an unannotated number list and its fractional items', () => {
    const c = lowerArcadeProbe('let list = [1, 2.5]\nlet total = 0\nlist.forEach(function (value) { total += value })',
        'number-literals.ts');
    assert.match(c, /const double arcade_each_item_\d+|double arcade_each_item_\d+/);
    assert.match(lowerArcadeProbe('let list = [1, -2]\nlist.push(3)', 'integer-literals.ts'), /ARCADE_LIST_NUMBER/);
});

test('Arcade handlers can register handlers and take a declared function by name', () => {
    const source = body => [
        'let hits = 0',
        'function touch (sprite: Sprite, other: Sprite) { hits += 1 }',
        'sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, touch)',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
        '    const local = 3',
        '    controller.B.onEvent(ControllerButtonEvent.Pressed, function () { ' + body + ' })',
        '})'
    ].join('\n');
    const c = lowerArcadeProbe(source('hits += 2'), 'nested.ts');
    assert.match(c, /static unsigned arcade_\w+_active/);
    assert.match(c, /game_register_overlap\(/);
    assert.throws(() => lowerArcadeProbe(source('hits += local'), 'nested.ts'),
        /nested\.ts:6:\d+ Use global state or the callback parameters in a nested Arcade event handler/);
});

test('Arcade sound effects follow the PXT step count, shifts and volume scale', () => {
    const source = (shape, effect, ms) => 'let jump = music.createSoundEffect(WaveShape.' + shape + ', 200, 400, 255, 0, ' + ms +
        ', SoundExpressionEffect.' + effect + ', InterpolationCurve.Linear)\nmusic.play(jump, music.PlaybackMode.InBackground)\n';
    const spans = text => (/arcade_audio_span \w+_spans\[\] = \{\n([\s\S]*?)\n\};/.exec(lowerArcadeProbe(text))?.[1] || '')
        .split('\n').filter(Boolean).map(line => line.match(/-?[\d.]+(?:e-?\d+)?/g).map(Number));
    const plain = spans(source('Sine', 'None', 100));
    assert.equal(plain.length, 1);
    assert.deepEqual(plain[0].slice(0, 5), [0, 4800, 3, 200, 400]);
    assert.ok(Math.abs(plain[0][5] - 255 / 1024) < 1e-6);
    const warble = spans(source('Noise', 'Warble', 100));
    assert.equal(warble.length, 19);
    assert.deepEqual(warble[0].slice(1, 5), [240, 18, 0, 1210]);
    assert.throws(() => lowerArcadeProbe('music.setVolume(20)\n' + source('Sine', 'Tremolo', 100)),
        /Use SoundExpressionEffect\.Tremolo without changing the Arcade music volume/);
});

test('Arcade creates sprite kinds inline and maps numbers with Math.map', () => {
    const c = lowerArcadeProbe('const hero = sprites.create(img`2`, SpriteKind.create())\n' +
        'game.onUpdate(() => { hero.x = Math.map(hero.y, 0, 120, 160, 0) })');
    assert.match(c, /static int32_t arcade_next_sprite_kind = 1003;/);
    assert.match(c, /arcade_real_map\(/);
});

test('Arcade projects can reuse a top-level name for a local sprite', () => {
    const c = lowerArcadeProbe([
        'let hero = sprites.create(img`2`, SpriteKind.Player)',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
        '    let hero = sprites.create(img`7`, SpriteKind.Food)',
        '    hero.x = 5',
        '})',
        'game.onUpdate(function () { hero.x += 1 })'
    ].join('\n'));
    assert.match(c, /arcade_start/);
    assert.throws(() => lowerArcadeProbe('let speed = 2\nfunction go () {\n    let speed = "fast"\n    speed += speed.nothing\n}\ngo()', 'names.ts'),
        error => /^names\.ts:4:\d+ /.test(error.message) && !error.message.includes('_local'));
});

test('Arcade sprites take aliases, physics text, named data and doubled images', () => {
    const hero = 'let hero = sprites.create(img`2`, SpriteKind.Player)\n';
    assert.match(lowerArcadeProbe(hero + 'hero.setFlag(SpriteFlag.ShowPhysics, true)'), /ARCADE_SHOW_PHYSICS/);
    assert.match(lowerArcadeProbe(hero + 'let copy = hero\ncopy.x += 4\ncopy = null'), /arcade_start/);
    assert.match(lowerArcadeProbe(hero + 'hero.data["hit"] = true\nif (!hero.data["hit"]) hero.x = 4'),
        /game_sprite_data_write\([\s\S]+game_sprite_data_read\(/);
    assert.match(lowerArcadeProbe(hero + 'hero.setImage(hero.image.doubledX())'), /game_double_image\([^;]+, true, false,/);
    assert.match(lowerArcadeProbe(hero + 'hero.sayText("me " + hero)'), /game_dialog_append_sprite\(/);
    assert.match(lowerArcadeProbe('controller.setRepeatDefault(100, 20)'), /game_button_repeat_default\(/);
    assert.throws(() => lowerArcadeProbe(hero + 'hero.data[""] = 1'), /Name each Arcade sprite data item/);
    assert.throws(() => lowerArcadeProbe(hero + 'hero.data["hit"] += 1'), /Assign Arcade sprite data with =/);
    assert.throws(() => lowerArcadeProbe(hero + 'hero.data["hit"] = hero.image'), /Store an integer, Boolean or text/);
});

test('An Arcade game over handler replaces every ending', () => {
    const hero = 'let hero = sprites.create(img`2`, SpriteKind.Player)\n';
    const handler = 'game.onGameOver(function (win) {\n    if (!win) hero.x = 4\n    pause(20)\n})\n';
    const c = lowerArcadeProbe(hero + handler + 'info.setLife(1)\n' +
        'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {\n    game.over(true, effects.confetti)\n    hero.y += 1\n})');
    assert.match(c, /arcade_start/);
    assert.doesNotMatch(c, /game_finish\w*\(/);
    assert.throws(() => lowerArcadeProbe(hero + 'game.over()\n' + handler, 'end.ts'),
        /end\.ts:2:1 Register the Arcade game over handler before startup code/);
    assert.throws(() => lowerArcadeProbe(hero + handler + handler), /Register one Arcade game over handler/);
    assert.throws(() => lowerArcadeProbe(hero + handler + 'info.player2.setLife(3)'), /single-player game/);
});

test('Arcade randomizes a sound when it plays', () => {
    const sound = 'music.createSoundEffect(WaveShape.Noise, 400, 90, 255, 0, 300, SoundExpressionEffect.Tremolo, InterpolationCurve.Curve)';
    const play = value => `controller.A.onEvent(ControllerButtonEvent.Pressed, function () {\n    music.play(music.randomizeSound(${value}), music.PlaybackMode.UntilDone)\n})`;
    assert.match(lowerArcadeProbe(play(sound)),
        /game_play_random_sound_fiber\(18, \(const int32_t\[\]\)\{400, 90, 255, 0, 300\}, 2, fiber,/);
    assert.match(lowerArcadeProbe(`let hit = ${sound}\n` + play('hit')), /game_play_random_sound_fiber\(18,/);
    assert.throws(() => lowerArcadeProbe(play('music.melodyPlayable(music.baDing)')), /Randomize an Arcade sound made with/);
});

test('Arcade checks names in code it leaves out', () => {
    const live = 'scene.setBackgroundColor(3)\n';
    const lower = code => lowerArcadeProbe(live + code, 'main.ts');
    assert.match(lower('function idle(actor: Sprite) {\n    let speed = 2\n    actor.vx = speed + Math.abs(game.runtime())\n}'), /arcade_start/);
    assert.throws(() => lower('function idle() { lost.ay = 3 }'), /^Error: main\.ts:2:19 Cannot find name 'lost'/);
    assert.throws(() => lower('function idle() { game.lost() }'), /main\.ts:2:24 Property 'lost' does not exist/);
    assert.throws(() => lower('namespace controller { export function moveSprite() {} }'), /Cannot redeclare block-scoped variable/);
});

const arcadeTarget = new URL('../packages/scratch-gui/static/makecode/arcade/target.json', import.meta.url);
test('The Arcade SDK names come from the pinned target', {skip: !existsSync(arcadeTarget)}, async () => {
    const {arcadeSdkNames} = await import('../scripts/probes/arcade-linux-aot/update-sdk-names.mjs');
    const saved = await readFile(new URL('../scripts/probes/arcade-linux-aot/sdk-names.json', import.meta.url), 'utf8');
    assert.deepEqual(JSON.parse(saved), JSON.parse(JSON.stringify(await arcadeSdkNames())));
});
