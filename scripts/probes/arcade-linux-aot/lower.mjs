// SPDX-License-Identifier: BSD-3-Clause
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {arcadeValues, BACKGROUND_WORKER, BOOLEAN_LIST, BUFFER_LIST, BUFFER_REFERENCE, IMAGE_LIST, IMAGE_REFERENCE, isAnyAssertion, isToStringCall, listSearchFunction, NULLABLE_INTEGER, OPTIONAL_BOOLEAN, PARTICLE_EFFECT, LIST_ELEMENTS, NUMBER_LIST, REAL_LIST, PALETTE_REFERENCE, SCENE_KIND_INDEX, SPRITE_LIST, SPRITE_REFERENCE, TEXT_LIST, LEGACY_TILE_LIST, LEGACY_TILE_LOCATION, TILE_LOCATION, TILE_LOCATION_LIST, TILEMAP_DATA, TILEMAP_LIST} from './lower-values.mjs';
import {arcadeMusic} from './lower-music.mjs';
import {decodePackedArcadeImage} from '../../../overlay/scratch-gui/src/lib/bw-makecode/arcade-assets.js';
import {VENDORED_EXTENSIONS} from '../../../overlay/scratch-gui/src/lib/bw-makecode/extensions-vendored.js';
import {CONTROLLER_MATH, DARTS_MATH, MOTION_MATH, RANDOM_RANGE_MATH, SPRITE_UTIL_MATH, motionValueDeclarations} from './lower-motion-values.mjs';
import {lowerMovementPath} from './lower-movement.mjs';
import {lowerNamespaces} from './lower-namespaces.mjs';
import {projectReferences} from './lower-references.mjs';
import {storedPlayableEdits} from './lower-playables.mjs';
import {captureButtonArguments, nameRandomPicks} from './lower-captures.mjs';
import {lowerRecords} from './lower-records.mjs';
import {isSdkSpriteMember, lowerScalarClasses} from './lower-scalar-classes.mjs';
import {nameInferredTypes} from './lower-types.mjs';
import {ARCADE_COLOR_SPEC, ARCADE_COLOR_V013_SPEC, ARCADE_TEXT_SPEC, ARCADE_TIMERS_SPEC, arcadeProjectAssetLookup, arcadeProjectSources, isArcadeBackgroundScrollDependency, isArcadeColorDependency, isArcadeHostDependency, isArcadeSpriteDataDependency, isArcadeSpriteUtilDependency, isArcadeTilemapsDependency, usesLegacyArcadeStatusBar} from './project.mjs';
import {lowerArcadeTilemap, lowerProjectTilemap, paletteIndex} from './lower-tilemap.mjs';

const TILE_IMAGE_CALLS = new Set(['tiles.tileImageAtLocation', 'tiles.getTileImage', 'tiles.getTileAt']);

const requireGui = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url));
const ts = requireGui('typescript');
const colorFadingSource = VENDORED_EXTENSIONS.find(item => item.spec === ARCADE_COLOR_SPEC)?.files?.['palettes.ts']?.text ?? '';
const fixedColorPalettes = new Map([...colorFadingSource.matchAll(
    /export const (\w+) = bufferToPalette\(hex`([\da-fA-F\s]+)`\);/g
)].map(([, key, source]) => [key, source.match(/[\da-fA-F]{6}/g).map(rgb => '0x' + rgb)]));
const hostHeader = readFileSync(new URL('./host.h', import.meta.url), 'utf8');
const maxTileOverlapHandlers = Number(hostHeader.match(/^#define ARCADE_MAX_TILE_OVERLAP_HANDLERS (\d+)$/m)[1]);
const maxWorldMaps = Number(hostHeader.match(/^#define ARCADE_MAX_WORLD_MAPS (\d+)$/m)[1]);
const sdkDeclarations = JSON.parse(readFileSync(new URL('./sdk-names.json', import.meta.url), 'utf8'));
const fixedSpriteCapacity = Number(hostHeader.match(/\bARCADE_NAMED_SPRITES = (\d+)/)[1]);

// The pinned sevenseg SDK module only constructs segment tables at import time.
const SEVENSEG_SDK_IDENTIFIERS = new Set([
    'sevenseg', 'SevenSegDigit', 'DigitCounter', 'DigitRadix', 'SegmentCharacter', 'SegmentScale', 'SegmentStyle'
]);

// Exported controller members in the pinned MakeCode Arcade target bundle.
const SDK_CONTROLLER_MEMBERS = new Set([
    'A', 'B', 'Button', 'ButtonEventHandlerState', 'ButtonHandler', 'ControlledSprite',
    'Controller', 'ControllerSceneState', 'CustomGestureHandler', '__update', '_moveSprites',
    '_player1', '_setUserEventsEnabled', 'acceleration', 'anyButton', 'configureRepeatEventDefaults',
    'crankPosition', 'down', 'dx', 'dy', 'left', 'lightLevel', 'menu', 'moveSprite',
    'onCustomGesture', 'onGesture', 'onLightConditionChanged', 'pauseUntilAnyButtonIsPressed',
    'player1', 'player2', 'player3', 'player4', 'players', 'right', 'sceneState', 'serialize',
    'setCrankPins', 'setRepeatDefault', 'startLightAnimation', 'startLightPulse', 'temperature',
    'up', 'vibrate'
]);

const dialogFontPath = '../../../overlay/scratch-vm/src/extensions/crispstrobe/arcade/speech-fonts.json';
const dialogFontSHA = '37b0229f75cbbe613390f03a6213790a62a2fe3825e93d675af725b9974575cb';
const legacyDialogGlyph = code => (code >= 32 && code <= 126) || (code >= 0xa0 && code <= 0x17f);

function pinnedText (path, sha) {
    const bytes = readFileSync(new URL(path, import.meta.url));
    if (createHash('sha256').update(bytes).digest('hex') !== sha) {
        throw new Error('Pinned Arcade dialog font input has changed: ' + path);
    }
    return bytes.toString('utf8');
}

let dialogFonts;
function dialogFontGlyphs () {
    if (!dialogFonts) {
        const fonts = JSON.parse(pinnedText(dialogFontPath, dialogFontSHA));
        dialogFonts = new Map([8, 12].map(height => {
            const {data, charWidth} = fonts['font' + height];
            const bytes = Buffer.from(data, 'base64');
            const byteHeight = Math.ceil(height / 8);
            const stride = 2 + charWidth * byteHeight;
            const glyphs = new Map();
            for (let offset = 0; offset < bytes.length; offset += stride) {
                const code = bytes.readUInt16LE(offset);
                const columns = Array.from({length: charWidth}, (_column, index) => {
                    const address = offset + 2 + index * byteHeight;
                    return byteHeight === 1 ? bytes[address] : bytes.readUInt16LE(address);
                });
                glyphs.set(code, columns);
            }
            return [height, glyphs];
        }));
    }
    return dialogFonts;
}

function emitDialogGlyphs (codes) {
    if (![...codes].some(code => !legacyDialogGlyph(code))) return null;
    const fonts = dialogFontGlyphs();
    const wide = [...codes].some(code => code > 0x2000);
    // Runtime substitutions can add digits, signs and English primitive names.
    if (wide) for (let code = 32; code <= 126; code++) codes.add(code);
    const entries = [];
    for (const height of wide ? [8, 12] : [8]) {
        const glyphs = fonts.get(height);
        for (const code of [...codes].sort((a, b) => a - b)) {
            if (height === 8 && legacyDialogGlyph(code)) continue;
            const columns = glyphs.get(code);
            if (columns) entries.push(`    {${height * 65536 + code}, {${columns.join(', ')}}}`);
        }
    }
    const notices = [pinnedText('../../../overlay/scratch-gui/static/licenses/pxt-common-packages.MIT.txt',
        'a77a6a5073e272043c1242fca5c5a6dbf04a7629f50c2055ac26f57693a6a41e')];
    if (wide) notices.push(pinnedText('../../../overlay/scratch-gui/static/licenses/pxt-speech-font12.OFL.txt',
        'a6382124148b41b6fdc552e0a030f785d2227c50f74ed7fd6485bf5100d6e3d8'));
    const license = notices.join('\n').split('\n').map(line => '// ' + line).join('\n');
    return `// MakeCode dialog glyph subset from speech-fonts.json
// Source SHA-256 ${dialogFontSHA}
${license}
static const struct arcade_dialog_glyph arcade_dialog_glyphs[] = {
${entries.join(',\n')}
};`;
}

const PAUSE_CALLS = new Set(['pause', 'basic.pause', 'loops.pause', 'game.waitAnyButton']);
const FOREVER_CALLS = new Set(['forever', 'basic.forever', 'game.forever']);
const BUTTONS = new Map(
    [...['left', 'right', 'A', 'up', 'down', 'B'].map(button => ['controller.' + button, button.toLowerCase()]),
        ['controller.menu', 'menu'], ['controller.anyButton', 'any_button']]
);

const CONTROLLER_BUTTONS = new Map([
    ['Left', 'left'], ['Right', 'right'], ['Up', 'up'], ['Down', 'down'], ['A', 'a'], ['B', 'b']
]);

function buttonTarget (path) {
    if (BUTTONS.has(path)) return {player: 1, button: BUTTONS.get(path)};
    const match = /^controller\.player([1-4])\.(left|right|up|down|A|B)$/.exec(path);
    return match && {player: Number(match[1]), button: match[2].toLowerCase()};
}

const SCALE_AXES = new Map([
    ['ScaleDirection.Vertically', 1], ['ScaleDirection.Horizontally', 2], ['ScaleDirection.Uniformly', 3]
]);
const SCALE_ANCHORS = new Map([
    ['ScaleAnchor.Middle', 0], ['ScaleAnchor.Top', 1], ['ScaleAnchor.Left', 2], ['ScaleAnchor.Right', 4],
    ['ScaleAnchor.Bottom', 8], ['ScaleAnchor.TopLeft', 3], ['ScaleAnchor.TopRight', 5],
    ['ScaleAnchor.BottomLeft', 10], ['ScaleAnchor.BottomRight', 12]
]);
const SCALE_PROPERTIES = new Map([['sx', 2], ['sy', 1], ['scale', 3]]);
const SCALE_CALLS = new Map([
    ['scaling.scaleToPercent', ['ARCADE_SCALE_TO', 100]],
    ['scaling.scaleByPercent', ['ARCADE_SCALE_BY', 100]],
    ['scaling.scaleToPixels', ['ARCADE_SCALE_TO_PIXELS', 1]],
    ['scaling.scaleByPixels', ['ARCADE_SCALE_BY_PIXELS', 1]]
]);

const SCROLL_PARAMETERS = new Map([
    ['scroller.scrollBackgroundWithSpeed', ['ARCADE_SCROLL_SPEED', 2, 0]],
    ['scroller.setCameraScrollingMultipliers', ['ARCADE_SCROLL_MULTIPLIERS', 0, 1]],
    ['scroller.setBackgroundScrollOffset', ['ARCADE_SCROLL_OFFSET', 2, 0]]
]);
const SCROLL_DIRECTIONS = new Map([
    ['scroller.CameraScrollMode.OnlyHorizontal', 'ARCADE_SCROLL_HORIZONTAL'],
    ['scroller.CameraScrollMode.OnlyVertical', 'ARCADE_SCROLL_VERTICAL'],
    ['scroller.CameraScrollMode.BothDirections', 'ARCADE_SCROLL_BOTH']
]);
const SCROLL_OFFSETS = new Map([['scroller.getBackgroundXOffset', 'true'], ['scroller.getBackgroundYOffset', 'false']]);

const BUFFER_CONSTRUCTORS = new Set(['pins.createBuffer', 'control.createBuffer']);
const usesListStorage = type => type === BUFFER_REFERENCE || type === PALETTE_REFERENCE || LIST_ELEMENTS.has(type);

const CENTER_ROUNDING = new Map([
    ['Math.floor', 'ARCADE_FLOOR'], ['Math.ceil', 'ARCADE_CEIL'], ['Math.round', 'ARCADE_ROUND'],
    ['Math.trunc', 'ARCADE_TRUNC']
]);

const EDGES = new Map([
    ['left', 'ARCADE_EDGE_LEFT'], ['right', 'ARCADE_EDGE_RIGHT'],
    ['top', 'ARCADE_EDGE_TOP'], ['bottom', 'ARCADE_EDGE_BOTTOM']
]);
const TILE_OFFSETS = new Map([
    ['TileDirection.Left', [-1, 0]], ['TileDirection.Right', [1, 0]], ['TileDirection.Top', [0, -1]],
    ['TileDirection.Bottom', [0, 1]], ['TileDirection.Center', [0, 0]]
]);
const BEAT_FRACTIONS = new Map([
    ['Whole', [1, 1]], ['Half', [1, 2]], ['Quarter', [1, 4]], ['Eighth', [1, 8]],
    ['Sixteenth', [1, 16]], ['Double', [2, 1]], ['Breve', [4, 1]], ['Triplet', [1, 3]]
]);
const COORDINATES = new Set(['x', 'y', 'left', 'right', 'top', 'bottom', 'vx', 'vy']);
const MOTION_RATES = new Set(['ax', 'ay', 'fx', 'fy']);
const COORDINATE_ARITHMETIC = new Set(['+', '-', '*', '/', '%', '**']);
const ASSIGN_MODE = new Map([
    [ts.SyntaxKind.EqualsToken, 0], [ts.SyntaxKind.PlusEqualsToken, 1], [ts.SyntaxKind.MinusEqualsToken, -1]
]);
const INTEGER_MATH = new Map([
    ['Math.abs', ['arcade_abs', 1, true]],
    ['Math.clamp', ['arcade_clamp', 3, false]],
    ['Math.idiv', ['arcade_idiv', 2, false]],
    ['Math.sign', ['arcade_sign', 1, false]],
    ['Math.min', ['arcade_min', 2, false]],
    ['Math.max', ['arcade_max', 2, false]]
]);

const RANDOM_CALLS = new Set(['randint', 'Math.random', 'Math.randomRange', 'Math.percentChance', 'tiles.getRandomTileByType', 'tiles.placeOnRandomTile']);

const INFO_VALUE_CALLS = new Map([
    ['info.score', ['game_info_value', 'SCORE', 'number']], ['info.life', ['game_info_value', 'LIFE', 'number']],
    ['info.hasScore', ['game_info_has', 'SCORE', 'boolean']], ['info.hasLife', ['game_info_has', 'LIFE', 'boolean']]
]);
const INFO_VALUE_WRITES = new Map([
    ['info.setScore', ['SCORE', false]], ['info.changeScoreBy', ['SCORE', true]],
    ['info.setLife', ['LIFE', false]], ['info.changeLifeBy', ['LIFE', true]]
]);

const COUNTDOWN_COMPARISONS = new Map([
    ['<', '<'], ['<=', '<='], ['>', '>'], ['>=', '>='],
    ['==', '=='], ['===', '=='], ['!=', '!='], ['!==', '!=']
]);

const SPRITE_KINDS = new Map([
    ['SpriteKind.Player', 1000], ['SpriteKind.Projectile', 1], ['SpriteKind.Food', 1001], ['SpriteKind.Enemy', 1002]
]);
const SYNCHRONOUS_SPRITE_EVENTS = new Set(['scene.onHitWall', 'sprites.onCreated', 'sprites.onDestroyed',
    'statusbars.onZero', 'statusbars.onStatusReached']);
const NAMED_HANDLER_EVENTS = new Set(['sprites.onOverlap', 'scene.onOverlapTile', ...SYNCHRONOUS_SPRITE_EVENTS]);
const SPRITE_CREATORS = new Set([
    'sprites.create', 'sprites.createProjectile', 'sprites.createProjectileFromSide', 'sprites.createProjectileFromSprite', 'statusbars.create', 'textsprite.create'
]);
const TEXT_SPRITE_METHODS = new Set(['setText', 'setMaxFontHeight', 'setIcon', 'setOutline', 'setBorder']);
const MAX_SPRITE_IMAGE = Number(hostHeader.match(/\bARCADE_MAX_SPRITE_IMAGE = (\d+)/)[1]);
const MAX_ANIMATION_FRAME = MAX_SPRITE_IMAGE;
// Pinned img templates also accept the palette characters of older editors.
const OLDER_PALETTE = new Map(Object.entries({'#': 1, T: 2, t: 3, N: 4, n: 5, G: 6, g: 7, R: 10, P: 11, p: 12, O: 13, Y: 14, W: 15}));
const MAX_ACTION_ANIMATIONS = 32;

const IMAGE_COPIES = new Map([
    ['clone', image => `game_clone_image(${image}`],
    ['doubled', image => `game_double_image(${image}, true, true`],
    ['doubledX', image => `game_double_image(${image}, true, false`],
    ['doubledY', image => `game_double_image(${image}, false, true`]
]);

const SPRITE_FLAGS = new Map([
    ['SpriteFlag.Invisible', 'ARCADE_INVISIBLE'],
    ['SpriteFlag.GhostThroughSprites', 'ARCADE_GHOST_THROUGH_SPRITES'],
    ['SpriteFlag.Ghost', 'ARCADE_GHOST_THROUGH_SPRITES | ARCADE_GHOST_THROUGH_WALLS | ARCADE_GHOST_THROUGH_TILES'],
    ['SpriteFlag.RelativeToCamera', 'ARCADE_RELATIVE_TO_CAMERA'],
    ['SpriteFlag.GhostThroughWalls', 'ARCADE_GHOST_THROUGH_WALLS'],
    ['SpriteFlag.GhostThroughTiles', 'ARCADE_GHOST_THROUGH_TILES'],
    ['SpriteFlag.StayInScreen', 'ARCADE_STAY_IN_SCREEN'],
    ['SpriteFlag.BounceOnWall', 'ARCADE_BOUNCE_ON_WALL'],
    ['SpriteFlag.DestroyOnWall', 'ARCADE_DESTROY_ON_WALL'],
    ['SpriteFlag.AutoDestroy', 'ARCADE_AUTO_DESTROY'],
    ['SpriteFlag.ShowPhysics', 'ARCADE_SHOW_PHYSICS']
]);

const LAYER_ALIGNMENTS = new Map([
    ['BackgroundAlignment.Left', 'ARCADE_ALIGN_LEFT'], ['BackgroundAlignment.Right', 'ARCADE_ALIGN_RIGHT'],
    ['BackgroundAlignment.Top', 'ARCADE_ALIGN_TOP'], ['BackgroundAlignment.Bottom', 'ARCADE_ALIGN_BOTTOM'],
    ['BackgroundAlignment.Center', 'ARCADE_ALIGN_CENTER']
]);

// Apply source edits and map each later position back to where it was written.
function editedSource (file, edits) {
    if (!edits.length) return null;
    edits.sort((left, right) => left.start - right.start);
    let source = '', offset = 0;
    for (const edit of edits) {
        source += file.text.slice(offset, edit.start);
        edit.output = source.length;
        source += edit.text;
        offset = edit.end;
    }
    source += file.text.slice(offset);
    return {source, originalOffset: position => {
        const edit = edits.findLast(entry => entry.output <= position);
        if (!edit) return position;
        const past = position - edit.output - edit.text.length;
        return past < 0 ? edit.start : edit.end + past;
    }};
}

// PXT translates a Python class of numbers into static fields that one method
// fills, with an accessor for each instance. Without instances it is an enum.
function restoreNumericClasses (file) {
    const edits = [];
    for (const [index, statement] of file.statements.entries()) {
        const next = file.statements[index + 1];
        if (!ts.isClassDeclaration(statement) || !statement.name || statement.heritageClauses) continue;
        const name = statement.name.text, fill = '__init' + name;
        const isStatic = member => member.modifiers?.some(entry => entry.kind === ts.SyntaxKind.StaticKeyword);
        const fields = statement.members.filter(member => ts.isPropertyDeclaration(member) && isStatic(member));
        const method = statement.members.find(member => ts.isMethodDeclaration(member) && member.name.getText(file) === fill);
        if (!method?.body || !next || next.getText(file).replace(/;$/, '') !== `${name}.${fill}()`) continue;
        const names = new Set(fields.map(field => field.name.getText(file)));
        const generated = member => member === method || fields.includes(member) ||
            /^(?:___\w+?(?:_is_set)?|\w+)$/.test(member.name?.getText(file) ?? '') && !isStatic(member) &&
            (ts.isPropertyDeclaration(member) ? member.name.getText(file).startsWith('___') :
                ts.isAccessor(member) && names.has(member.name.getText(file)));
        if (!names.size || !statement.members.every(generated)) continue;
        const entries = method.body.statements.map(entry => new RegExp(`^${name}\\.(\\w+) = (-?\\d+);?$`).exec(entry.getText(file)));
        if (entries.length !== names.size || !entries.every(entry => entry && names.delete(entry[1]))) continue;
        let numeric = true;
        const visit = node => {
            if (node === statement || node === next) return;
            if (ts.isIdentifier(node) && node.text === name) {
                const access = node.parent;
                numeric &&= ts.isPropertyAccessExpression(access) && access.expression === node &&
                    entries.some(entry => entry[1] === access.name.text) &&
                    !(ts.isBinaryExpression(access.parent) && access.parent.left === access &&
                        access.parent.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                        access.parent.operatorToken.kind <= ts.SyntaxKind.LastAssignment) &&
                    !ts.isPrefixUnaryExpression(access.parent) && !ts.isPostfixUnaryExpression(access.parent);
            }
            ts.forEachChild(node, visit);
        };
        visit(file);
        if (!numeric) continue;
        const start = statement.getStart(file);
        const body = `enum ${name} { ${entries.map(([, key, value]) => `${key} = ${value}`).join(', ')} }`;
        edits.push({start, end: next.end, text: body + file.text.slice(start, next.end).replace(/[^\n]/g, '')});
    }
    return editedSource(file, edits);
}

// Give a let or const that hides an outer project name its own name, because
// the lowering keeps one meaning per name in each nested scope.
function renameShadowedLocals (file) {
    const edits = [], authored = new Map();
    let count = 0;
    const localName = id => {
        let renamed;
        do renamed = `${id}_local${++count}`; while (file.text.includes(renamed));
        authored.set(renamed, id);
        return renamed;
    };
    const locals = node => {
        const names = new Map();
        const declare = (id, renames) => {
            if (id && ts.isIdentifier(id)) names.set(id.text, renames);
        };
        const list = declarations => declarations?.declarations?.forEach(({name}) =>
            declare(name, Boolean(declarations.flags & ts.NodeFlags.BlockScoped)));
        const statements = node.statements ?? node.clauses?.flatMap(clause => [...clause.statements]) ?? [];
        for (const statement of statements) {
            if (ts.isVariableStatement(statement)) list(statement.declarationList);
            else if (ts.isFunctionDeclaration(statement)) declare(statement.name, false);
        }
        if (ts.isIterationStatement(node, false) && node.initializer && ts.isVariableDeclarationList(node.initializer)) {
            list(node.initializer);
        }
        // A procedure is declared before the project values that its parameters may repeat.
        const inProcedure = ts.isFunctionDeclaration(node);
        node.parameters?.forEach(({name}) => declare(name, inProcedure));
        return names;
    };
    const visit = (node, scope) => {
        if (ts.isIdentifier(node)) {
            const renamed = scope.get(node.text);
            const {parent} = node;
            if (!renamed || parent.name === node && !ts.isVariableDeclaration(parent) && !ts.isParameter(parent) &&
                !ts.isShorthandPropertyAssignment(parent) ||
                ts.isTypeReferenceNode(parent) || ts.isQualifiedName(parent)) return;
            const text = ts.isShorthandPropertyAssignment(parent) ? `${node.text}: ${renamed}` : renamed;
            edits.push({start: node.getStart(file), end: node.end, text});
            return;
        }
        const names = ts.isBlock(node) || ts.isCaseBlock(node) || ts.isModuleBlock(node) || ts.isSourceFile(node) ||
            ts.isIterationStatement(node, false) || ts.isFunctionLike(node) ? locals(node) : null;
        if (names?.size) {
            const projectLevel = ts.isModuleBlock(node) || ts.isSourceFile(node);
            scope = new Map(scope);
            for (const [id, renames] of names) {
                scope.set(id, renames && !projectLevel && scope.has(id) ? localName(id) : null);
            }
        }
        ts.forEachChild(node, child => visit(child, scope));
    };
    visit(file, new Map());
    const renamed = editedSource(file, edits);
    // A diagnostic names the binding as its author wrote it.
    return renamed && {...renamed, authoredText: text =>
        text.replace(/\w+_local\d+/g, id => authored.get(id) ?? id)};
}

// Write out the short forms that change a list item, set two variables or visit a list with one expression.
function expandListUpdates (file) {
    const edits = [];
    const steady = node => ts.isIdentifier(node) || ts.isNumericLiteral(node) ||
        ts.isPropertyAccessExpression(node) && !node.questionDotToken && steady(node.expression) ||
        ts.isElementAccessExpression(node) && !node.questionDotToken && steady(node.expression) && steady(node.argumentExpression) ||
        ts.isParenthesizedExpression(node) && steady(node.expression) ||
        ts.isBinaryExpression(node) && [ts.SyntaxKind.PlusToken, ts.SyntaxKind.MinusToken, ts.SyntaxKind.AsteriskToken]
            .includes(node.operatorToken.kind) && steady(node.left) && steady(node.right);
    const visit = node => {
        if (ts.isExpressionStatement(node)) {
            const form = node.expression;
            const step = (ts.isPostfixUnaryExpression(form) || ts.isPrefixUnaryExpression(form)) &&
                ts.isElementAccessExpression(form.operand) && steady(form.operand) &&
                {[ts.SyntaxKind.PlusPlusToken]: '+', [ts.SyntaxKind.MinusMinusToken]: '-'}[form.operator];
            if (step) {
                const target = form.operand.getText(file);
                edits.push({start: form.getStart(file), end: form.end, text: `${target} = ${target} ${step} 1`});
            }
            const compound = ts.isBinaryExpression(form) && ts.isElementAccessExpression(form.left) && steady(form.left) &&
                /^(\+|-|\*|\/|%|&|\||\^|<<|>>|>>>)=$/.exec(form.operatorToken.getText(file))?.[1];
            if (compound) {
                edits.push({start: form.operatorToken.getStart(file), end: form.right.getStart(file),
                    text: `= ${form.left.getText(file)} ${compound} (`}, {start: form.right.end, end: form.right.end, text: ')'});
            }
            const assigns = item => ts.isBinaryExpression(item) && item.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
                ts.isIdentifier(item.left);
            const listed = ts.isSourceFile(node.parent) || ts.isBlock(node.parent) || ts.isModuleBlock(node.parent);
            if (listed && assigns(form) && assigns(form.right)) {
                const targets = [form.left];
                let value = form.right;
                for (; assigns(value); value = value.right) targets.push(value.left);
                targets.reverse();
                edits.push({start: form.getStart(file), end: value.getStart(file), text: targets[0].text + ' = '},
                    {start: value.end, end: value.end, text: targets.slice(1)
                        .map((target, index) => `; ${target.text} = ${targets[index].text}`).join('')});
            }
        }
        // These callbacks return nothing, so an expression body is one statement.
        const callback = ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
            /^(?:forEach|forever|runInParallel|runInBackground|on[A-Z]\w*)$/.test(node.expression.name.text) && node.arguments.at(-1);
        if (callback && ts.isArrowFunction(callback) && !ts.isBlock(callback.body)) {
            const {body} = callback;
            edits.push({start: body.getStart(file), end: body.getStart(file), text: '{ '}, {start: body.end, end: body.end, text: ' }'});
        }
        // PXT stores each number tuple in a list as a list. Its simulator stops when a program indexes a tuple.
        if (ts.isTupleTypeNode(node) && ts.isArrayTypeNode(node.parent) && node.elements.length &&
            node.elements.every(({kind}) => kind === ts.SyntaxKind.NumberKeyword)) {
            edits.push({start: node.getStart(file), end: node.end, text: 'number[]'});
        }
        ts.forEachChild(node, visit);
    };
    visit(file);
    return edits;
}

// Name a function that the program calls where it writes it, so that it runs like any other startup
// procedure: (function start () { ... })();
function nameStartupFunctions (file) {
    const edits = [];
    for (const statement of file.statements) {
        if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) continue;
        const {expression, arguments: args} = statement.expression;
        let callee = expression;
        while (ts.isParenthesizedExpression(callee)) callee = callee.expression;
        if (!ts.isFunctionExpression(callee) && !ts.isArrowFunction(callee) || callee.modifiers || callee.asteriskToken ||
            callee.parameters.length || args.length || !ts.isBlock(callee.body)) continue;
        const refersToItself = node => node.kind === ts.SyntaxKind.ThisKeyword ||
            ts.isIdentifier(node) && node.text === callee.name?.text ||
            Boolean(ts.forEachChild(node, child => refersToItself(child) || undefined));
        if (refersToItself(callee.body)) continue;
        const symbol = 'bwStartup' + edits.length / 2;
        edits.push({start: statement.getStart(file), end: callee.body.getStart(file), text: `function ${symbol} () `},
            {start: callee.body.end, end: statement.end, text: ` ${symbol}();`});
    }
    return edits;
}

// Give each of several top-level values its own statement.
function splitDeclarations (file) {
    const edits = [];
    const visit = node => {
        const {declarations} = ts.isVariableStatement(node) ? node.declarationList : {declarations: []};
        if (declarations.length < 2) return;
        const keywords = file.text.slice(node.getStart(file), declarations[0].getStart(file));
        for (const [index, declaration] of declarations.entries()) {
            if (index) edits.push({start: declarations[index - 1].end, end: declaration.getStart(file), text: '; ' + keywords});
        }
    };
    for (const statement of file.statements) {
        visit(statement);
        if (ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)) statement.body.statements.forEach(visit);
    }
    return edits;
}

// A namespace sprite starts as undefined and is created where its declaration stands.
function splitNamespaceSprites (file) {
    const edits = [];
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (!ts.isVariableStatement(member) || member.declarationList.declarations.length !== 1) continue;
            const list = member.declarationList, [{name: id, type, initializer}] = list.declarations;
            if (!ts.isIdentifier(id) || type && type.getText(file) !== 'Sprite' || !initializer ||
                !ts.isCallExpression(initializer) || !SPRITE_CREATORS.has(initializer.expression.getText(file)) ||
                !(list.flags & (ts.NodeFlags.Let | ts.NodeFlags.Const))) continue;
            const start = list.getStart(file);
            edits.push({start, end: start + (list.flags & ts.NodeFlags.Const ? 5 : 3), text: 'let'},
                {start: id.end, end: type ? type.end : id.end, text: `: Sprite; ${id.text}`});
        }
    }
    return edits;
}

// A constant that holds a function is a procedure once its declaration has run. Startup code that
// could reach it earlier stops in PXT, so such a constant keeps its authored form.
function nameConstantFunctions (file) {
    const functions = new Map(), identifiers = [], called = new Set(), edits = [];
    const visit = node => {
        if (ts.isFunctionDeclaration(node) && node.name) functions.set(node.name.text, [...functions.get(node.name.text) ?? [], node]);
        if (ts.isIdentifier(node)) identifiers.push(node);
        // A call used as a statement drops its result, as a callback does.
        if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && !ts.isExpressionStatement(node.parent)) {
            called.add(node.expression.text);
        }
        ts.forEachChild(node, visit);
    };
    visit(file);
    const reachedBefore = position => {
        const reached = new Set(identifiers.filter(id => id.pos < position).map(id => id.text));
        for (const id of reached) {
            for (const {pos, end} of functions.get(id) ?? []) {
                for (const inner of identifiers) if (inner.pos >= pos && inner.end <= end) reached.add(inner.text);
            }
        }
        return reached;
    };
    const name = statement => {
        if (!ts.isVariableStatement(statement) || statement.declarationList.declarations.length !== 1 ||
            !(statement.declarationList.flags & ts.NodeFlags.Const)) return;
        const [{name: id, type, initializer: value}] = statement.declarationList.declarations;
        if (!ts.isIdentifier(id) || type || !value || !ts.isArrowFunction(value) && !ts.isFunctionExpression(value) ||
            value.name || value.modifiers || value.asteriskToken || value.typeParameters ||
            file.text[value.parameters.pos - 1] !== '(' || reachedBefore(statement.getStart(file)).has(id.text)) return;
        const {body} = value;
        edits.push({start: statement.declarationList.getStart(file), end: value.parameters.pos - 1, text: `function ${id.text} `});
        if (value.equalsGreaterThanToken) {
            const arrow = value.equalsGreaterThanToken;
            edits.push({start: arrow.getStart(file), end: arrow.end, text: ''});
        }
        const [open, close] = ts.isBlock(body) ? ['', ''] : [called.has(id.text) ? '{ return ' : '{ ', '; }'];
        if (open) edits.push({start: body.getStart(file), end: body.getStart(file), text: open});
        edits.push({start: body.end, end: statement.end, text: close});
    };
    for (const statement of file.statements) {
        name(statement);
        if (ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)) statement.body.statements.forEach(name);
    }
    return edits;
}

// A namespace list written as plain numbers is a number list.
function nameNamespaceNumberLists (file) {
    const edits = [];
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (!ts.isVariableStatement(member)) continue;
            for (const {name: id, type, initializer} of member.declarationList.declarations) {
                if (ts.isIdentifier(id) && !type && initializer && ts.isArrayLiteralExpression(initializer) &&
                    initializer.elements.length && initializer.elements.every(item => ts.isNumericLiteral(item) ||
                        ts.isPrefixUnaryExpression(item) && item.operator === ts.SyntaxKind.MinusToken &&
                        ts.isNumericLiteral(item.operand))) edits.push({start: id.end, end: id.end, text: ': number[]'});
            }
        }
    }
    return edits;
}

// Programs ask the scene which sprites follow another one through its own list:
// let list = game.currentScene().followingSprites; if (!list || !list.some(el => el.self == sprite)) ...
const FOLLOWING_QUERY = 'sprites.__isFollowing';
function nameFollowingQueries (file) {
    const edits = [];
    const following = (node, list) => {
        if (!ts.isCallExpression(node) || node.expression.getText(file) !== list + '.some' || node.arguments.length !== 1) return null;
        const [test] = node.arguments;
        if (!ts.isArrowFunction(test) || test.parameters.length !== 1 || !ts.isBinaryExpression(test.body)) return null;
        const {left, operatorToken, right} = test.body;
        return [ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken].includes(operatorToken.kind) &&
            left.getText(file) === test.parameters[0].name.getText(file) + '.self' && ts.isIdentifier(right) &&
            right.text !== test.parameters[0].name.getText(file) ? right : null;
    };
    const visit = node => {
        ts.forEachChild(node, visit);
        if (!ts.isVariableStatement(node) || !ts.isBlock(node.parent) || node.declarationList.declarations.length !== 1) return;
        const [{name: id, initializer}] = node.declarationList.declarations;
        const next = node.parent.statements[node.parent.statements.indexOf(node) + 1];
        if (!ts.isIdentifier(id) || initializer?.getText(file) !== 'game.currentScene().followingSprites' ||
            !next || !ts.isIfStatement(next) || !ts.isBinaryExpression(next.expression)) return;
        const {left, operatorToken, right} = next.expression;
        const denied = operatorToken.kind === ts.SyntaxKind.BarBarToken;
        if (!denied && operatorToken.kind !== ts.SyntaxKind.AmpersandAmpersandToken ||
            left.getText(file) !== (denied ? '!' : '') + id.text || denied && !(ts.isPrefixUnaryExpression(right) &&
            right.operator === ts.SyntaxKind.ExclamationToken)) return;
        const sprite = following(denied ? right.operand : right, id.text);
        let uses = 0;
        const count = item => {
            if (ts.isIdentifier(item) && item.text === id.text) uses++;
            ts.forEachChild(item, count);
        };
        count(node.parent);
        if (!sprite || uses !== 3) return;
        edits.push({start: node.getStart(file), end: node.end, text: ''}, {start: next.expression.getStart(file),
            end: next.expression.end, text: `${denied ? '!' : ''}${FOLLOWING_QUERY}(${sprite.text})`});
    };
    visit(file);
    return edits;
}

// Give a function passed by name the callback form that the event lowering reads.
function wrapNamedHandlers (file) {
    const declared = new Map(), functions = new Map(), edits = [];
    const declare = node => {
        if ((ts.isFunctionDeclaration(node) || ts.isVariableDeclaration(node) || ts.isParameter(node)) &&
            node.name && ts.isIdentifier(node.name)) {
            declared.set(node.name.text, (declared.get(node.name.text) ?? 0) + 1);
            if (ts.isFunctionDeclaration(node) && node.body && (node.parent === file || ts.isModuleBlock(node.parent))) functions.set(node.name.text, node);
        }
        ts.forEachChild(node, declare);
    };
    declare(file);
    const visit = node => {
        ts.forEachChild(node, visit);
        if (!ts.isCallExpression(node)) return;
        const api = node.expression.getText(file);
        if (!NAMED_HANDLER_EVENTS.has(api) && !['info.onCountdownEnd', 'info.onLifeZero'].includes(api) &&
            !(api.endsWith('.onEvent') && buttonTarget(api.slice(0, -'.onEvent'.length)))) return;
        const handler = node.arguments.at(-1);
        if (!handler || !ts.isIdentifier(handler) || declared.get(handler.text) !== 1) return;
        const named = functions.get(handler.text);
        // A namespace hands over its own functions by their short names.
        if (named && named.parent !== file && !ts.findAncestor(node, parent => parent === named.parent)) return;
        const parameters = named?.parameters;
        if (!parameters || parameters.length > 2 || parameters.some(parameter => parameter.dotDotDotToken)) return;
        const names = parameters.map((parameter, index) => 'bwHandlerValue' + index).join(', ');
        edits.push({start: handler.getStart(file), end: handler.end,
            text: `function (${names}) { ${handler.text}(${names}) }`});
    };
    visit(file);
    return editedSource(file, edits);
}

const PLAYBACK_MODES = new Map([['UntilDone', '0'], ['InBackground', '1'], ['LoopingInBackground', '2']]);
const FINISH_CALLS = new Set(['game.over', 'game.gameOver', 'game.gameOverPlayerWin']);
const STARTUP_WAIT = /^(?:pause|pauseUntil|control\.waitMicros|game\.(?:splash|ask\w*|show\w+|waitAnyButton)|story\.\w+|music\.play\w*)$/;

const SCORE_WAIT = /^(?:pause|pauseUntil|control\.waitMicros|game\.(?:splash|ask\w*|show\w+|waitAnyButton)|story\.\w+|music\.(?:playMelody|playTone|rest)|.+\.playUntilDone)$/;

// Whether a piece of source can suspend, looking through calls to the project's procedures.
function waitingSource (file, procedures) {
    const waits = (node, seen = new Set()) => {
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            if (SCORE_WAIT.test(api) || api === 'music.play' &&
                node.arguments[1]?.getText(file) === 'music.PlaybackMode.UntilDone') return true;
            const body = procedures.get(api)?.body;
            if (body && !seen.has(api) && waits(body, seen.add(api))) return true;
        }
        return Boolean(ts.forEachChild(node, child => waits(child, seen) || undefined));
    };
    return waits;
}

// Give the waiting arguments of a procedure call their own statements, in the same order:
// menu(choice(), size(), hero) becomes { const a = choice(); const b = size(); menu(a, b, hero) }.
function liftWaitingArguments (file) {
    const procedures = new Map(), edits = [];
    for (const statement of file.statements.flatMap(item =>
        ts.isModuleDeclaration(item) && item.body && ts.isModuleBlock(item.body) ? [...item.body.statements] : [item])) {
        if (ts.isFunctionDeclaration(statement) && statement.name && statement.body) procedures.set(statement.name.text, statement);
    }
    const waits = waitingSource(file, procedures);
    const constant = node => ts.isNumericLiteral(node) || ts.isStringLiteralLike(node) ||
        [ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(node.kind);
    let count = 0;
    const unusedName = () => {
        let id;
        do id = 'bwArgument' + ++count; while (file.text.includes(id));
        return id;
    };
    const visit = node => {
        ts.forEachChild(node, visit);
        if (ts.isIfStatement(node)) {
            let test = node.expression;
            while (ts.isParenthesizedExpression(test) || ts.isPrefixUnaryExpression(test) &&
                test.operator === ts.SyntaxKind.ExclamationToken) test = test.expression ?? test.operand;
            if (!ts.isCallExpression(test) || !ts.isIdentifier(test.expression) || !procedures.has(test.expression.text) ||
                !waits(test)) return;
            const id = unusedName(), start = node.getStart(file);
            const listed = ts.isSourceFile(node.parent) || ts.isBlock(node.parent) || ts.isModuleBlock(node.parent);
            edits.push({start, end: start, text: `${listed ? '' : '{ '}const ${id} = ${test.getText(file).replace(/\s*\n\s*/g, ' ')}; `},
                {start: test.getStart(file), end: test.end, text: id});
            if (!listed) edits.push({start: node.end, end: node.end, text: ' }'});
            return;
        }
        if (!ts.isExpressionStatement(node) || !ts.isCallExpression(node.expression)) return;
        const {expression, arguments: args} = node.expression;
        if (!ts.isIdentifier(expression) || !procedures.has(expression.text)) return;
        const lifted = args.map(argument => ts.isCallExpression(argument) && ts.isIdentifier(argument.expression) &&
            procedures.has(argument.expression.text) && waits(argument));
        const last = lifted.lastIndexOf(true);
        if (last < 0 || args.slice(0, last).some((argument, index) => !lifted[index] && !constant(argument))) return;
        const names = args.map((_, index) => {
            return lifted[index] ? unusedName() : null;
        });
        const start = node.getStart(file);
        // The names are unique, so a statement list needs no block around them.
        const listed = ts.isSourceFile(node.parent) || ts.isBlock(node.parent) || ts.isModuleBlock(node.parent);
        edits.push({start, end: start, text: (listed ? '' : '{ ') + args.flatMap((argument, index) =>
            lifted[index] ? [`const ${names[index]} = ${argument.getText(file).replace(/\s*\n\s*/g, ' ')}; `] : []).join('')});
        args.forEach((argument, index) => {
            if (lifted[index]) edits.push({start: argument.getStart(file), end: argument.end, text: names[index]});
        });
        if (!listed) edits.push({start: node.end, end: node.end, text: ' }'});
    };
    visit(file);
    return editedSource(file, edits);
}

// PXT runs a score handler inside the call that sets the score. Give a project whose
// handlers wait its own score setter, so those handlers lower as waiting procedures.
function installWaitingScoreHandlers (file) {
    const registrations = [], writes = [], procedures = new Map();
    let otherPlayers = false;
    const collect = node => {
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            if (api === 'info.onScore') registrations.push(node);
            if (api === 'info.setScore' || api === 'info.changeScoreBy') writes.push(node);
            otherPlayers ||= /^info\.player\d\.(?:onScore|setScore|changeScoreBy)$/.test(api);
        }
        if (ts.isFunctionDeclaration(node) && node.name) procedures.set(node.name.text, node);
        ts.forEachChild(node, collect);
    };
    collect(file);
    if (!registrations.length || otherPlayers || writes.some(({arguments: args}) => args.length !== 1)) return null;
    const waits = waitingSource(file, procedures);
    const handlers = [];
    let waiting = false;
    for (const registration of registrations) {
        const [threshold, handler] = registration.arguments;
        if (registration.arguments.length !== 2 || registration.parent.parent !== file) return null;
        const value = Number(threshold.getText(file));
        const inline = (ts.isFunctionExpression(handler) || ts.isArrowFunction(handler)) &&
            ts.isBlock(handler.body) && !handler.parameters.length;
        const named = ts.isIdentifier(handler) && procedures.get(handler.text);
        if (!Number.isFinite(value) || !inline && !(named?.parent === file && !named.parameters.length)) return null;
        waiting ||= waits(inline ? handler.body : named);
        handlers.push({registration, handler, inline, value});
    }
    if (!waiting) return null;
    const unique = base => {
        while (file.text.includes(base)) base += '_';
        return base;
    };
    const setter = unique('bwSetScore'), state = unique('bwScoreHandler'), procedure = unique('bwRunScoreHandler');
    // A second handler for the same score replaces the first one in its place.
    const thresholds = [...new Set(handlers.map(({value}) => value))];
    const edits = [{start: 0, end: 0, text: thresholds.map((_, index) => `let ${state}${index} = 0; `).join('')}];
    handlers.forEach(({registration, handler, inline, value}, index) => {
        const start = registration.getStart(file), install = `${state}${thresholds.indexOf(value)} = ${index + 1}; function ${procedure}${index + 1} () `;
        if (inline) edits.push({start, end: handler.body.getStart(file), text: install}, {start: handler.body.end, end: registration.end, text: ''});
        else edits.push({start, end: registration.end, text: `${install}{ ${handler.text}() }`});
    });
    for (const {expression, arguments: [amount]} of writes) {
        const change = expression.getText(file) === 'info.changeScoreBy';
        edits.push({start: expression.getStart(file), end: expression.end, text: setter});
        if (change) edits.push({start: amount.getStart(file), end: amount.getStart(file), text: 'info.score() + ('},
            {start: amount.end, end: amount.end, text: ')'});
    }
    const dispatch = thresholds.map((value, slot) =>
        `if (previous < ${value} && info.score() >= ${value} || previous > ${value} && info.score() <= ${value}) { ${handlers.flatMap((entry, index) =>
            entry.value === value ? [`if (${state}${slot} == ${index + 1}) { ${procedure}${index + 1}() }`] : []).join(' else ')} }`);
    edits.push({start: file.text.length, end: file.text.length,
        text: `\nfunction ${setter} (value: number) { const previous = info.score(); info.setScore(value); ${dispatch.join(' ')} }\n`});
    return editedSource(file, edits);
}

// PXT replaces its whole ending with a game over handler: the first call that ends
// the game runs the handler like a procedure, the program continues, and later
// calls do nothing. Write that procedure out, so its statements lower as usual.
function installGameOverHandler (file, refuse) {
    const apis = new Map(), procedures = new Map();
    const collect = node => {
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            apis.set(api, [...(apis.get(api) ?? []), node]);
        }
        if (ts.isFunctionDeclaration(node) && node.name) procedures.set(node.name.text, node);
        ts.forEachChild(node, collect);
    };
    collect(file);
    const registrations = apis.get('game.onGameOver');
    if (!registrations) return null;
    const [registration] = registrations;
    const position = file.statements.findIndex(statement =>
        ts.isExpressionStatement(statement) && statement.expression === registration);
    const handler = registration.arguments[0];
    if (registrations.length > 1 || position < 0 || registration.arguments.length !== 1 ||
        !handler || !(ts.isFunctionExpression(handler) || ts.isArrowFunction(handler)) ||
        !ts.isBlock(handler.body) || handler.parameters.length > 1 ||
        handler.parameters[0] && !ts.isIdentifier(handler.parameters[0].name)) {
        refuse(registration, 'Register one Arcade game over handler with a function at the top level.');
    }
    for (const player of [2, 3, 4]) {
        const call = [...apis].find(([api]) => api.startsWith(`info.player${player}.`) || api.startsWith('mp.'));
        if (call) refuse(call[1][0], 'Use an Arcade game over handler in a single-player game.');
    }
    // An ending before the registration would show the usual result screen.
    const seen = new Set();
    const checkEarlier = node => {
        if (ts.isFunctionLike(node)) return;
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            if (FINISH_CALLS.has(api) || STARTUP_WAIT.test(api)) {
                refuse(node, 'Register the Arcade game over handler before startup code that waits or ends the game.');
            }
            const procedure = procedures.get(api);
            if (procedure?.body && !seen.has(api)) {
                seen.add(api);
                checkEarlier(procedure.body);
            }
        }
        ts.forEachChild(node, checkEarlier);
    };
    file.statements.slice(0, position).forEach(checkEarlier);
    const unique = base => {
        while (file.text.includes(base)) base += '_';
        return base;
    };
    const ended = unique('bwGameIsOver'), finish = unique('bwGameOver');
    const edits = [{start: 0, end: 0, text: `let ${ended} = false; `}];
    for (const api of FINISH_CALLS) {
        for (const call of apis.get(api) ?? []) {
            const [first, second] = call.arguments;
            if (api === 'game.over' && second && !/^effects\.\w+$/.test(second.getText(file))) {
                refuse(second, 'Name the ending effect with an effects constant.');
            }
            const win = api === 'game.gameOverPlayerWin' ? 'true' : first ? null : 'false';
            edits.push({start: call.expression.getStart(file), end: call.expression.end, text: finish});
            if (win) edits.push({start: first?.getStart(file) ?? call.end - 1, end: first?.end ?? call.end - 1, text: win});
            else if (second) edits.push({start: first.end, end: call.end - 1, text: ''});
        }
    }
    // PXT also ends a game through the handler when lives or time run out.
    const defaults = ['LifeZero', 'CountdownEnd'].flatMap(event => {
        const authored = [...(apis.get('info.on' + event) ?? []), ...(apis.get('info.player1.on' + event) ?? [])];
        const nested = authored.find(call => call.parent.parent !== file);
        if (nested) refuse(nested, 'Register this Arcade handler at the top level beside a game over handler.');
        const used = event === 'LifeZero' ? /^info\.(?:player1\.)?(?:setLife|changeLifeBy)$/ :
            /^info\.(?:startCountdown|changeCountdownBy)$/;
        return authored.length || ![...apis.keys()].some(api => used.test(api)) ? [] :
            [`info.on${event}(function () { ${finish}(false) })`];
    });
    const win = handler.parameters[0]?.name.text ?? unique('bwGameWon');
    edits.push({start: registration.getStart(file), end: handler.body.getStart(file) + 1,
        text: [...defaults, `function ${finish} (${win}: boolean) { if (${ended}) return; ${ended} = true; `].join('; ')});
    edits.push({start: handler.body.end - 1, end: registration.end, text: '}'});
    return editedSource(file, edits);
}

// Pinned PXT leaves a declaration that nothing uses out of a build, unless its
// initializer has an effect. Live code uses the declarations its names resolve to;
// a name of unknown type keeps every declaration that it could mean. A library without startup code has no uses to start from
// and stays whole.
// TypeScript's codes for unknown names, unknown namespaces and members, and duplicate declarations.
const UNUSED_NAME_ERRORS = new Set([2300, 2304, 2393, 2451, 2503, 2552, 2694, 2724]);
const EXTENSION_NAMES = ['statusbars', 'StatusBarKind', 'StatusBarFlag', 'StatusBarSprite', 'textsprite', 'TextSprite', 'timer'];

function unusedDeclarations (file) {
    const roots = [], declarations = [];
    const constant = node => !node || ts.isLiteralExpression(node) || [ts.SyntaxKind.TrueKeyword,
        ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(node.kind) ||
        ts.isPrefixUnaryExpression(node) && ts.isNumericLiteral(node.operand) ||
        ts.isArrayLiteralExpression(node) && node.elements.every(constant);
    const isStatic = member => Boolean(ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static);
    const removable = statement => ts.isFunctionDeclaration(statement) || ts.isInterfaceDeclaration(statement) ||
        ts.isTypeAliasDeclaration(statement) ||
        ts.isEnumDeclaration(statement) && statement.members.every(member => constant(member.initializer)) ||
        ts.isClassDeclaration(statement) && statement.members.every(member =>
            !ts.isPropertyDeclaration(member) || !isStatic(member) || constant(member.initializer));
    const collect = statements => {
        for (const statement of statements) {
            if (ts.isModuleDeclaration(statement)) {
                let {body} = statement;
                while (body && ts.isModuleDeclaration(body)) ({body} = body);
                if (body?.statements) collect(body.statements);
            } else if (statement.name && removable(statement)) {
                declarations.push({node: statement, names: [statement.name.text]});
            } else if (ts.isVariableStatement(statement) && statement.declarationList.declarations.every(declaration =>
                ts.isIdentifier(declaration.name) && constant(declaration.initializer))) {
                declarations.push({node: statement,
                    names: statement.declarationList.declarations.map(declaration => declaration.name.text)});
            } else {
                roots.push(statement);
            }
        }
    };
    collect(file.statements);
    if (!roots.some(statement => ts.isExpressionStatement(statement) || ts.isIfStatement(statement) ||
        ts.isIterationStatement(statement, false) || ts.isBlock(statement) || ts.isSwitchStatement(statement))) return [];
    const references = projectReferences(ts, file);
    const found = {declarations: new Set(), names: new Set(), members: new Set(['toString'])};
    let unused = declarations;
    const mention = node => references.resolve(node, child => {
        const {parent} = child;
        if (!ts.isMethodDeclaration(child) || !ts.isIdentifier(child.name) || !ts.isClassDeclaration(parent) ||
            references.extendsSdk(parent) && isSdkSpriteMember(child.name.text)) return false;
        unused.push({node: child, names: [child.name.text]});
        return true;
    }, found);
    const isUsed = ({node, names}) => names.some(id => found.names.has(id)) ||
        ts.isMethodDeclaration(node) && found.members.has(node.name.text) ||
        (ts.isVariableStatement(node) ? node.declarationList.declarations : [node])
            .some(declaration => found.declarations.has(references.identity(declaration)));
    roots.forEach(mention);
    for (let changed = true; changed;) {
        changed = false;
        const candidates = unused;
        unused = [];
        for (const candidate of candidates) {
            if (isUsed(candidate)) {
                changed = true;
                mention(candidate.node);
            } else {
                unused.push(candidate);
            }
        }
    }
    return unused.map(({node}) => node).sort((left, right) => left.pos - right.pos);
}

// The names that the SDK packages of a project declare.
function packageDeclarations (dependencies) {
    const packages = new Set();
    const include = id => {
        if (packages.has(id) || !Object.hasOwn(sdkDeclarations, id)) return;
        packages.add(id);
        sdkDeclarations[id].dependencies.forEach(include);
    };
    ['device', ...Object.keys(dependencies ?? {})].forEach(include);
    let declarations = [...packages].map(id => sdkDeclarations[id].declarations).join('\n');
    if (Object.entries(dependencies ?? {}).some(([id, spec]) => !packages.has(id) && isArcadeHostDependency(id, spec))) {
        for (const id of EXTENSION_NAMES) declarations += ` declare let ${id}: any; declare interface ${id} {}`;
    }
    return declarations;
}

// Pinned PXT leaves unused code out of the build but still checks it. Find a name
// there that is unknown or declared twice. Types are not checked.
function unusedNameError (file, unused, dependencies) {
    const declarations = packageDeclarations(dependencies);
    const sources = new Map([['sdk.d.ts', declarations], ['project.ts', file.text]].map(([id, text]) =>
        [id, ts.createSourceFile(id, text, ts.ScriptTarget.Latest, true)]));
    const program = ts.createProgram([...sources.keys()], {noLib: true, noResolve: true, types: []}, {
        getSourceFile: id => sources.get(id),
        getDefaultLibFileName: () => 'lib.d.ts',
        writeFile: () => {},
        getCurrentDirectory: () => '',
        getCanonicalFileName: id => id,
        useCaseSensitiveFileNames: () => true,
        getNewLine: () => '\n',
        fileExists: id => sources.has(id),
        readFile: id => sources.get(id)?.text
    });
    // The generated SDK classes list no static members.
    const unknownMember = ({code, messageText}) => {
        const match = code === 2339 && ts.flattenDiagnosticMessageText(messageText, ' ').match(/on type 'typeof (\w+)'/);
        return match && !declarations.includes(`class ${match[1]} {}`);
    };
    return program.getSemanticDiagnostics(sources.get('project.ts')).find(diagnostic =>
        (UNUSED_NAME_ERRORS.has(diagnostic.code) || unknownMember(diagnostic)) &&
        unused.some(node => diagnostic.start >= node.pos && diagnostic.start < node.end));
}

const SDK_NAMES = new Set(['ControllerDimension', 'scene', 'sprites', 'controller', 'music', 'game', 'img', 'assets', 'hex', 'tiles', 'tilemap', 'animation', 'Math', 'TileScale', 'TileDirection', 'screen', 'info', 'SpriteKind', 'SpriteFlag', 'CameraProperty', 'CollisionDirection', 'randint', 'ControllerButtonEvent', 'BackgroundAlignment', 'statusbars', 'StatusBarKind', 'StatusBarFlag', 'StatusBarSprite', 'mp', 'MultiplayerState', 'textsprite']);

const ENUM_OPERATIONS = {
    '<<': (left, right) => left << right,
    '>>': (left, right) => left >> right,
    '>>>': (left, right) => left >>> right,
    '|': (left, right) => left | right,
    '&': (left, right) => left & right,
    '^': (left, right) => left ^ right,
    '+': (left, right) => left + right,
    '-': (left, right) => left - right,
    '*': (left, right) => left * right
};

export function lowerArcadeProbe (source, filename = 'game.ts', projectFiles = null) {
    return lowerArcadeProbeResult(source, filename, projectFiles).code;
}

export function lowerArcadeProbeResult (source, filename = 'game.ts', projectFiles = null) {
    // Source and project assets identify the score file independently of the
    // compiler version, the binary's location and the authored file path.
    const projectIdentity = projectFiles ? Object.keys(projectFiles).sort()
        .map(name => [name, name === 'main.ts' ? source : projectFiles[name]]) : [];
    const scoreId = createHash('sha256')
        .update(JSON.stringify(['brickwright-arcade-score-v1', source, projectIdentity]))
        .digest('hex');
    const segments = [];
    let combined = '';
    for (const entry of arcadeProjectSources(source, filename, projectFiles)) {
        const firstLine = segments.length ? segments.at(-1).nextLine : 0;
        const text = entry.source.replace(/\r\n?/g, '\n');
        segments.push({filename: entry.filename, authoredLocation: entry.authoredLocation, firstOffset: combined.length,
            firstLine, nextLine: firstLine + text.split('\n').length + 1});
        combined += text + '\n;\n';
    }
    let file = ts.createSourceFile(filename, combined, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const originalFile = file;
    let flatNamespaces, numericClasses, records, normalizedClasses, inferredTypes, renamedLocals, buttonArguments, liftedArguments, scoreHandlers, gameOverHandler, wrappedHandlers;
    const sourceLocation = position => {
        position = wrappedHandlers?.originalOffset(position) ?? position;
        position = gameOverHandler?.originalOffset(position) ?? position;
        position = scoreHandlers?.originalOffset(position) ?? position;
        position = liftedArguments?.originalOffset(position) ?? position;
        position = buttonArguments?.originalOffset(position) ?? position;
        position = renamedLocals?.originalOffset(position) ?? position;
        position = inferredTypes?.originalOffset(position) ?? position;
        position = normalizedClasses?.originalOffset(position) ?? position;
        position = records?.originalOffset(position) ?? position;
        position = numericClasses?.originalOffset(position) ?? position;
        position = flatNamespaces?.originalOffset(position) ?? position;
        const {line, character} = originalFile.getLineAndCharacterOfPosition(position);
        const segment = segments.findLast(entry => entry.firstLine <= line);
        return segment.authoredLocation?.(position - segment.firstOffset) ??
            {filename: segment.filename, line: line - segment.firstLine + 1, column: character + 1};
    };
    const at = position => {
        const {filename, line, column} = sourceLocation(position);
        return `${filename}:${line}:${column}`;
    };
    const refuse = (node, message) => {
        throw new Error(`${at(node.getStart(file))} ${renamedLocals?.authoredText(message) ?? message}`);
    };
    if (file.parseDiagnostics.length) {
        throw new Error(file.parseDiagnostics.map(diagnostic =>
            `${at(diagnostic.start)} ${ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ')}`).join('\n'));
    }
    const projectConfig = projectFiles?.['pxt.json'] ? JSON.parse(projectFiles['pxt.json']) : null;
    const projectDependencies = projectConfig?.dependencies ?? null;
    const unused = unusedDeclarations(file);
    if (unused.length) {
        const error = unusedNameError(file, unused, projectDependencies);
        if (error) throw new Error(`${at(error.start)} ${ts.flattenDiagnosticMessageText(error.messageText, ' ')}`);
        // Spaces keep every later position equal to its authored one.
        let live = '', offset = 0;
        for (const declaration of unused) {
            const start = declaration.getStart(file);
            live += combined.slice(offset, start) + combined.slice(start, declaration.end).replace(/[^\n]/g, ' ');
            offset = declaration.end;
        }
        file = ts.createSourceFile(filename, live + combined.slice(offset), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    if (projectDependencies?.sevenseg === '*') {
        const checkSevenseg = node => {
            if (ts.isIdentifier(node) && SEVENSEG_SDK_IDENTIFIERS.has(node.text)) {
                refuse(node, 'The Linux Arcade probe allows the pinned sevenseg import only when its API is unused.');
            }
            ts.forEachChild(node, checkSevenseg);
        };
        checkSevenseg(file);
    }
    flatNamespaces = editedSource(file, lowerNamespaces(ts, file, refuse,
        {declarations: packageDeclarations(projectDependencies), reserved: SDK_NAMES}) ?? []);
    if (flatNamespaces) {
        file = ts.createSourceFile(filename, flatNamespaces.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    numericClasses = restoreNumericClasses(file);
    if (numericClasses) {
        file = ts.createSourceFile(filename, numericClasses.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    records = editedSource(file, [...lowerRecords(ts, file, refuse) ?? [], ...storedPlayableEdits(ts, file)]);
    if (records) {
        file = ts.createSourceFile(filename, records.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    normalizedClasses = lowerScalarClasses(ts, file, refuse);
    if (normalizedClasses) {
        file = ts.createSourceFile(filename, normalizedClasses.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
        if (file.parseDiagnostics.length) {
            const diagnostic = file.parseDiagnostics[0];
            throw new Error(`${at(diagnostic.start)} ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`);
        }
    }
    inferredTypes = editedSource(file, [...nameInferredTypes(ts, file), ...nameStartupFunctions(file),
        ...splitDeclarations(file), ...splitNamespaceSprites(file), ...nameConstantFunctions(file),
        ...nameNamespaceNumberLists(file), ...nameFollowingQueries(file), ...expandListUpdates(file),
        ...nameRandomPicks(ts, file)]);
    if (inferredTypes) {
        file = ts.createSourceFile(filename, inferredTypes.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    renamedLocals = renameShadowedLocals(file);
    if (renamedLocals) {
        file = ts.createSourceFile(filename, renamedLocals.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    buttonArguments = editedSource(file, captureButtonArguments(ts, file, buttonTarget));
    if (buttonArguments) {
        file = ts.createSourceFile(filename, buttonArguments.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    liftedArguments = liftWaitingArguments(file);
    if (liftedArguments) {
        file = ts.createSourceFile(filename, liftedArguments.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    scoreHandlers = installWaitingScoreHandlers(file);
    if (scoreHandlers) {
        file = ts.createSourceFile(filename, scoreHandlers.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    const endings = installGameOverHandler(file, refuse);
    if (endings) {
        gameOverHandler = endings;
        file = ts.createSourceFile(filename, endings.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    wrappedHandlers = wrapNamedHandlers(file);
    if (wrappedHandlers) {
        file = ts.createSourceFile(filename, wrappedHandlers.source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    }
    const integer = (node, min, max) => {
        const negative = ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken;
        const value = negative ? node.operand : node;
        if (!ts.isNumericLiteral(value)) refuse(node, 'Expected an integer literal.');
        const number = Number(value.text) * (negative ? -1 : 1);
        if (!Number.isInteger(number) || number < min || number > max) refuse(node, `Integer must be between ${min} and ${max}.`);
        return number;
    };
    const expression = statement => {
        if (!ts.isExpressionStatement(statement)) refuse(statement, 'Expected an Arcade call or a supported sprite assignment.');
        return statement.expression;
    };
    const call = (node, count) => {
        if (!ts.isCallExpression(node) || node.questionDotToken || node.typeArguments || node.arguments.length !== count) {
            refuse(node, `Expected an Arcade call with ${count} argument(s).`);
        }
        return node.arguments;
    };
    const name = node => node.getText(file);
    function namespaceDeclaration (node) {
        for (let parent = node.parent; parent; parent = parent.parent) {
            if (ts.isModuleBlock(parent) && ts.isModuleDeclaration(parent.parent)) return parent.parent;
        }
        return null;
    }
    const namespaceOf = node => namespaceDeclaration(node)?.name.text ?? null;
    const start = [];
    const startupWaits = [];
    const startupPredicates = [];
    const dialogLayouts = ['Bottom', 'Left', 'Right', 'Top', 'Center', 'Full'];
    const dialogCodes = new Set();
    const dialogLiteral = (node, text, multiline, limit) => {
        if (text.length > limit || !/^[\x20-\x7e\u00a0-\ufffd\n]*$/.test(text) ||
            (multiline ? /[\ud800-\udfff]/.test(text) : text.includes('\n'))) {
            refuse(node, 'Use bounded dialog text with characters from the pinned Arcade fonts.');
        }
        // The wide font has no glyph for either half of a character outside the basic plane, so PXT draws two blanks.
        text = text.replace(/[\ud800-\udfff]/g, '\u3000');
        for (const char of text) {
            if (char === '\n') continue;
            const code = char.charCodeAt(0);
            if (!legacyDialogGlyph(code) && ![...dialogFontGlyphs().values()].some(font => font.has(code))) {
                refuse(node, `Arcade dialog character “${char}” is outside the pinned fonts.`);
            }
            dialogCodes.add(code);
        }
        // C11 UTF-16 literals give the renderer one code unit per supported glyph.
        return 'u' + JSON.stringify(text).replaceAll('?', '\\?').replace(/[\u00a0-\ufffd]/g,
            glyph => '\\u' + glyph.charCodeAt(0).toString(16).padStart(4, '0'));
    };
    const handlers = new Map();
    const frameRegistrations = new Map();
    const renderCallbacks = [];
    const intervalOwners = new Map();
    const intervalDeclarations = [];
    const listQueries = [];
    const listQueryExpressions = new WeakMap();
    const intervalLayouts = new Map();
    let intervalActivation = null;
    const backgroundFibers = new Map();
    const timerCallbacks = new Map();
    let layerCount = 0;
    const overlaps = [];
    const nestedCallbacks = new Set();
    const spriteEvents = [];
    const statusEvents = [];
    const infoEvents = [];
    const keyboardEvents = [];
    let keyboardRegistrations = 0;
    const pointerHandlers = [];
    const pointerButtons = new Map([
        ['Any', 0], ['Left', 1], ['Wheel', 2], ['Right', 3], ['Back', 4], ['Forward', 5]
    ]);
    const pointerValues = new Map([['mouseX', 0], ['mouseY', 1], ['wheelDx', 2], ['wheelDy', 3], ['wheelDz', 4]]);
    const pointerEvents = new Map(['PointerDown', 'PointerUp', 'PointerMove', 'PointerLeave', 'PointerEnter',
        'PointerCancel', 'PointerOver', 'PointerOut', 'Wheel'].map((event, index) => ['browserEvents.Event.' + event, index]));
    const tileOverlaps = [];
    const wallHits = [];
    let contact;
    let callbackSprites = new Map();
    let statusCallbackNames = new Set();
    let inSpriteCallback = false;
    let inDeferredOverlap = false;
    let procedureReturn;
    let tileLoopCount = 0;
    let spriteLocalCount = 0;
    const globals = new Map();
    const publicNamespaceState = new Map(), privateNamespaceState = new WeakMap(), namespaceStates = [];
    let inertNamespaceStores = 0;
    const handlerSlots = [];
    const namedHandlerTargets = new Set();
    const inlineHandlers = new Map();
    const enumValues = new Map([['ControllerDimension.X', '0'], ['ControllerDimension.Y', '1'],
        ['ControllerDimension.Z', '2'], ['ControllerDimension.Strength', '3'],
        ['ControllerButton.Left', '1'], ['ControllerButton.Up', '2'], ['ControllerButton.Right', '3'],
        ['ControllerButton.Down', '4'], ['ControllerButton.A', '5'], ['ControllerButton.B', '6']]);
    const numericEnums = new Set();
    const tilemaps = new Map();
    const worldmaps = new Map();
    const worldmapLists = new Map();
    const worldmapInitializers = [];
    const mapDefinitions = [];
    const emittedImages = new Map();
    const animationFrames = [];
    const movementPaths = [];
    const namespaceImageRoots = [], namespaceListRoots = [];
    const namedColorPaletteBindings = new Map();
    const namedAnimations = new Map();
    const actionAnimations = new Map();
    const emittedAnimations = new Map();
    const functions = new Map();
    const sdkNames = new Set(SDK_NAMES);
    const reserved = new Set(sdkNames);
    const sequenceSlots = [];
    const randomness = new WeakMap();
    const drawsRandom = node => {
        if (!randomness.has(node)) {
            const random = (ts.isCallExpression(node) && RANDOM_CALLS.has(name(node.expression))) ||
                Boolean(ts.forEachChild(node, child => drawsRandom(child) || undefined));
            randomness.set(node, random);
        }
        return randomness.get(node);
    };
    const coordinateCalls = new WeakSet();
    const promptAnswers = new WeakMap();
    let promptCount = 0, conditionCount = 0;
    const hasEvaluationEffect = node => coordinateCalls.has(node) || values.isUpdate(node) ||
        isSpriteImageMember(node) || isSpriteInitializer(node) ||
        (ts.isCallExpression(node) && (functions.get(procedureId(node))?.resultType ||
            ['image.create', 'scene.getTile', 'scene.getTilesByType', 'scene.backgroundImage'].includes(name(node.expression)) ||
            BUFFER_CONSTRUCTORS.has(name(node.expression)) || SCROLL_OFFSETS.has(name(node.expression)) ||
            ts.isPropertyAccessExpression(node.expression) && ['clone', 'doubled', 'doubledX', 'doubledY', 'blit', 'shift', 'pop', 'removeAt', 'slice', '_pickRandom', 'filter', 'map', 'some', 'every'].includes(node.expression.name.text))) ||
        Boolean(ts.forEachChild(node, child => hasEvaluationEffect(child) || undefined));
    const temporary = type => {
        const slot = 'arcade_argument_' + sequenceSlots.length;
        sequenceSlots.push({slot, declaration: `${values.cType(type)} ${slot}`});
        return slot;
    };
    const sequence = (nodes, operands, emit) => {
        const codes = operands.map(operand => operand.code);
        // C sequences comma operands but leaves the order of call arguments and most operators
        // unspecified. Save the original operands before invoking any callback-capable host call.
        const orderedEffect = codes.length > 1 && nodes.some(node => node && hasEvaluationEffect(node));
        const randomEffect = nodes.some(node => node && drawsRandom(node)) &&
            codes.filter(code => !/^-?[A-Za-z0-9_]+$/.test(String(code))).length >= 2;
        if (!orderedEffect && !randomEffect) return emit(codes);
        const slots = operands.map(({type}) => temporary(type));
        return `(${slots.map((slot, index) => `(${slot} = (${codes[index]}))`).join(', ')}, ${emit(slots)})`;
    };
    function namespaceBinding (node, scope) {
        if (ts.isParenthesizedExpression(node)) return namespaceBinding(node.expression, scope);
        if (ts.isIdentifier(node)) {
            const variable = scope.get(node.text);
            if ((variable && variable !== globals.get(node.text)) ||
                callbackSprites.has(node.text) || contact?.name === node.text) return null;
            const declaration = namespaceDeclaration(node);
            if (!declaration) return null;
            return privateNamespaceState.get(declaration)?.get(node.text) ??
                publicNamespaceState.get(declaration.name.text + '.' + node.text);
        }
        if (ts.isPropertyAccessExpression(node) && !node.questionDotToken &&
            ts.isIdentifier(node.expression) && !scope.has(node.expression.text)) {
            return publicNamespaceState.get(node.expression.text + '.' + node.name.text);
        }
        return null;
    }
    const values = arcadeValues(ts, file, refuse, reserved, arcadeExpression, sequence, temporary, numericEnums,
        namespaceBinding, (node, scope) => hasImageValue(node, scope), node => realLists.has(node) ? REAL_LIST :
            inferredNumberLists.has(node) ? NUMBER_LIST : motionValues.has(node) ? 'real' : null,
        (node, scope) => coordinateOperand(node, scope) ? coordinateExpression(node, scope) : null, spriteIdentity,
        (node, scope) => spriteDataCondition(node, scope));
    const playerVisibility = (node, scope) => {
        if (!ts.isBinaryExpression(node)) return null;
        const match = /^info\.player([1-4])\.(showPlayer|showScore|showLife)$/.exec(name(node.left));
        const banner = /^info\.player([1-4])\.(border|bg|fc)$/.exec(name(node.left));
        if (banner) {
            if (node.operatorToken.kind !== ts.SyntaxKind.EqualsToken) refuse(node, 'Assign an Arcade player color with =.');
            const field = {border: 'BORDER', bg: 'BACKGROUND', fc: 'FONT'}[banner[2]];
            return `game_player_color(${banner[1]}, ARCADE_INFO_${field}, ${integerExpression(node.right, scope)}, __FILE__, __LINE__);`;
        }
        if (!match) return null;
        if (node.operatorToken.kind !== ts.SyntaxKind.EqualsToken) refuse(node, 'Assign Arcade HUD visibility with =.');
        const [, player, field] = match;
        const visible = booleanValue(node.right, scope);
        return field === 'showLife' ? `game_player_show_life(${player}, ${visible});` :
            `game_player_show(${player}, ${field === 'showPlayer'}, ${visible});`;
    };
    // The statistics that this setting shows go to the simulator page, never to the Arcade screen.
    const statsSetting = (node, scope) => ts.isBinaryExpression(node) && name(node.left) === 'game.stats' &&
        node.operatorToken.kind === ts.SyntaxKind.EqualsToken && !scope.has('game') ?
        `(void)${booleanValue(node.right, scope)};` : null;
    const isFinishCall = node => ts.isCallExpression(node) &&
        ['game.gameOver', 'game.over', 'game.gameOverPlayerWin', 'mp.gameOverPlayerWin'].includes(name(node.expression));
    const hasFinishCall = node => isFinishCall(node) ||
        Boolean(ts.forEachChild(node, child => hasFinishCall(child) || undefined));
    const authoredFinish = hasFinishCall(file);
    const implicitFinishCalls = new Set(['info.setLife', 'info.changeLifeBy', 'info.player1.setLife',
        'info.player1.changeLifeBy', 'info.startCountdown', 'info.changeCountdownBy']);
    const hasImplicitFinish = node => (ts.isCallExpression(node) && implicitFinishCalls.has(name(node.expression))) ||
        Boolean(ts.forEachChild(node, child => hasImplicitFinish(child) || undefined));
    const located = (node, statement) => {
        const location = sourceLocation(node.getStart(file));
        // These effects can synchronously invoke a user callback that ends the game.
        const terminal = authoredFinish && /(?:^|[\s(])(?:game_info_set(?:_real)?|game_set_player_score|game_write_status|game_(?:create_text_sprite|spawn_text_sprite|spawn_sprite(?:_image)?|spawn_projectile|sprite|destroy(?:_ref|_effect)?|projectile(?:_from)?))\(/.test(statement) ?
            ' if (game_has_ended()) goto arcade_script_end;' : '';
        return `#line ${location.line} ${JSON.stringify(location.filename)}\n${statement}${terminal}`;
    };
    const integerExpression = (node, scope) => values.requireType(node, values.expression(node, scope), 'number');
    const orderedIntegers = (nodes, scope, emit, defaults = []) => sequence(nodes, nodes.map((node, index) => ({
        type: 'number', code: node ? integerExpression(node, scope) : defaults[index]
    })), emit);
    // These host calls store the number whole, so a literal may exceed 32 bits.
    const wideLiteral = node => {
        const negative = node && ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken;
        const value = negative ? node.operand : node;
        if (!value || !ts.isNumericLiteral(value)) return null;
        const number = Number(value.text) * (negative ? -1 : 1);
        return Number.isSafeInteger(number) && Math.abs(number) > 2147483647 ? {type: 'real', code: number + '.0'} : null;
    };
    const wideOperands = (nodes, scope, emit, defaults = []) => sequence(nodes, nodes.map((node, index) =>
        wideLiteral(node) || {type: 'number', code: node ? integerExpression(node, scope) : defaults[index]}), emit);
    const music = arcadeMusic(ts, {name, call, integer, orderedIntegers, refuse,
        storedSound: node => ts.isIdentifier(node) && storedSounds().get(node.text),
        fixedVolume: () => !containsOperation(file, node => ts.isCallExpression(node) && name(node.expression) === 'music.setVolume')
    }, projectFiles);
    // A sound effect with literal settings has no state. Substitute a variable
    // that is declared once, never assigned and only played.
    let soundVariables = null;
    function storedSounds () {
        if (soundVariables) return soundVariables;
        soundVariables = new Map();
        const seen = new Map();
        containsOperation(file, node => {
            if (!ts.isIdentifier(node) || ts.isPropertyAccessExpression(node.parent) && node.parent.name === node) return false;
            if (!seen.has(node.text)) seen.set(node.text, []);
            seen.get(node.text).push(node);
            return false;
        });
        for (const [id, uses] of seen) {
            const [declaration, ...reads] = uses.map(node => node.parent).filter((parent, index) =>
                index || ts.isVariableDeclaration(parent) && parent.name === uses[0]);
            const initializer = declaration && ts.isVariableDeclaration(declaration) && declaration.initializer;
            if (!initializer || !ts.isCallExpression(initializer) || name(initializer.expression) !== 'music.createSoundEffect' ||
                declaration.type && !['SoundEffect', 'music.SoundEffect'].includes(name(declaration.type)) ||
                reads.length !== uses.length - 1 || !reads.every((parent, index) => ts.isCallExpression(parent) &&
                    ['music.play', 'music.randomizeSound'].includes(name(parent.expression)) && parent.arguments[0] === uses[index + 1])) continue;
            soundVariables.set(id, initializer);
        }
        return soundVariables;
    }
    const isStoredSound = declaration => ts.isIdentifier(declaration.name) && declaration.initializer &&
        storedSounds().get(declaration.name.text) === declaration.initializer;
    const isLegacyTone = node => ts.isCallExpression(node) && name(node.expression) === 'music.playTone';
    const isMusicRest = node => ts.isCallExpression(node) && name(node.expression) === 'music.rest';
    const blocksOnMusic = node => ts.isCallExpression(node) &&
        (isLegacyTone(node) || isMusicRest(node) || music.waits(node));
    // Destroying a sprite runs its handlers in place, so the script waits when one of them does.
    let destroyWaits = false;
    const isWaitingDestroy = node => {
        if (!destroyWaits || !ts.isCallExpression(node) || functions.has(name(node.expression))) return false;
        const api = name(node.expression);
        if (['sprites.destroy', 'sprites.destroyAllSpritesOfKind'].includes(api)) return node.arguments.length === 1;
        if (api === 'tiles.destroySpritesOfKind' || api === 'tiles.loadMap') return true;
        return ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'destroy' && !node.arguments.length;
    };
    const waitsInTileHandler = node => isEntryPrompt(node) || isDialog(node) || isPause(node) || isPauseUntil(node) ||
        isColorFadeWait(node) || blocksOnMusic(node) || isWaitingDestroy(node);
    const procedureBodies = new Map();
    const procedureDeclarations = new WeakMap();
    const namespacePrivate = new WeakMap();
    const privateQualified = new Map();
    for (const statement of file.statements) {
        if (ts.isEnumDeclaration(statement)) numericEnums.add(statement.name.text);
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (ts.isEnumDeclaration(member)) numericEnums.add(statement.name.text + '.' + member.name.text);
        }
    }
    for (const statement of file.statements) {
        const members = ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body) ?
            statement.body.statements : [statement];
        for (const member of members) {
            const namespace = member === statement ? null : statement.name.text;
            if (!ts.isFunctionDeclaration(member) || !member.name || !member.body) continue;
            const qualified = namespace ? namespace + '.' + member.name.text : member.name.text;
            const exported = Boolean(member.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword));
            const local = namespace && !exported;
            let key = qualified;
            if (local) {
                if (!namespacePrivate.has(statement)) namespacePrivate.set(statement, new Map());
                const privateMembers = namespacePrivate.get(statement);
                if (privateMembers.has(member.name.text)) refuse(member, 'Declare a unique synchronous Arcade procedure.');
                key = qualified + '#' + functions.size;
                privateMembers.set(member.name.text, key);
                if (!privateQualified.has(qualified)) privateQualified.set(qualified, key);
            }
            if (functions.has(key)) refuse(member, 'Declare a unique synchronous Arcade procedure.');
            const resultType = member.type?.kind === ts.SyntaxKind.NumberKeyword ||
                member.type && values.enumNamed(member, name(member.type)) ? 'number' :
                member.type?.kind === ts.SyntaxKind.BooleanKeyword ? 'boolean' :
                    member.type?.kind === ts.SyntaxKind.StringKeyword ? 'text' :
                        member.type && name(member.type) === 'Image' ? IMAGE_REFERENCE :
                            member.type && name(member.type) === 'Sprite' ? SPRITE_REFERENCE :
                            member.type && name(member.type) === TILEMAP_DATA ? TILEMAP_DATA :
                                member.type && name(member.type) === 'tiles.Location' ? TILE_LOCATION : values.listType(member.type);
            const procedure = {id: key, definition: member, symbol: 'arcade_procedure_' + functions.size,
                namespace, privateScope: local ? statement : null, resultType};
            functions.set(key, procedure);
            procedureDeclarations.set(member, procedure);
            procedureBodies.set(key, member.body);
        }
    }
    function procedureId (operation) {
        const target = operation.expression;
        const id = procedureReference(target);
        if (!functions.has(id) || !ts.isIdentifier(target)) return id;
        for (let parent = operation.parent; parent; parent = parent.parent) {
            if (!ts.isFunctionLike(parent)) continue;
            const parameter = parent.parameters.find(candidate =>
                ts.isIdentifier(candidate.name) && candidate.name.text === target.text);
            if (!parameter) continue;
            if (parameter.type && ts.isFunctionTypeNode(parameter.type)) return null;
            refuse(target, 'Call an Arcade procedure without shadowing its name.');
        }
        return id;
    }
    function procedureReference (node) {
        const api = name(node);
        const namespace = ts.isIdentifier(node) ? namespaceDeclaration(node) : null;
        const own = namespace && namespacePrivate.get(namespace)?.get(api);
        if (own) return own;
        const scoped = namespace && namespace.name.text + '.' + api;
        if (scoped && procedureBodies.has(scoped)) return scoped;
        const id = functions.has(api) ? api : privateQualified.get(api) ?? api;
        if (functions.has(id) && ts.isPropertyAccessExpression(node)) {
            let receiver = node.expression;
            while (ts.isPropertyAccessExpression(receiver)) receiver = receiver.expression;
            // A parameter may have the same name as an authored namespace.
            // In that scope its methods are instance calls, not namespace procedures.
            if (ts.isIdentifier(receiver)) {
                for (let parent = node.parent; parent; parent = parent.parent) {
                    if (ts.isFunctionLike(parent) && parent.parameters.some(parameter =>
                        ts.isIdentifier(parameter.name) && parameter.name.text === receiver.text)) return null;
                }
            }
        }
        return id;
    }
    const smoothStatusByDefault = usesLegacyArcadeStatusBar(projectDependencies?.['pxt-status-bar']);
    const projectPalette = projectConfig?.palette;
    if (projectPalette !== undefined &&
        (!Array.isArray(projectPalette) || projectPalette.length !== 16 ||
            !projectPalette.every(color => typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)))) {
        throw new Error(filename + ': Expected 16 project palette entries in #RRGGBB format.');
    }
    const colorExtension = projectDependencies?.['Color Fading'];
    const usesColorExtension = isArcadeColorDependency(colorExtension);
    const usesSpriteUtil = isArcadeSpriteUtilDependency(projectDependencies?.['arcade-sprite-util']);
    const motionCalls = new Map([...MOTION_MATH, ...RANDOM_RANGE_MATH, ...CONTROLLER_MATH, ...(projectDependencies?.darts === '*' ? DARTS_MATH : []),
        ...(usesSpriteUtil ? SPRITE_UTIL_MATH : [])]);
    const usesScalingExtension = projectDependencies?.['sprite-scaling'] === '*';
    const scalesSprites = usesScalingExtension || containsOperation(file, node =>
        ts.isPropertyAccessExpression(node) && (SCALE_PROPERTIES.has(node.name.text) ||
            ['setScale', 'changeScale'].includes(node.name.text)));
    const {motion: motionValues, realLists, inferredNumberLists, readsMotion: inferredMotion} = motionValueDeclarations(
        ts, file, new Set([...COORDINATES, ...MOTION_RATES, ...SCALE_PROPERTIES.keys(),
            ...(scalesSprites ? ['width', 'height'] : [])]), COORDINATE_ARITHMETIC, functions.values(),
        operation => functions.get(procedureId(operation)), motionCalls, Boolean(normalizedClasses));
    const paintMethods = new Set(['screen.fill', 'screen.fillRect', 'screen.mapRect', 'screen.print', 'screen.drawRect', 'screen.drawLine']);
    const paintRegistrations = new Set(['game.onPaint', 'game.onShade', 'scene.createRenderable']);
    let emittingPaintHelper = false, drawsOutsidePaint = null;
    let opensDialog;
    // scene.createRenderable passes the screen to its handler under the author's name.
    let paintTarget = null;
    const isStartupStatement = statement => ts.isExpressionStatement(statement) || ts.isIfStatement(statement) ||
        ts.isSwitchStatement(statement) || isLoop(statement);
    const programStatements = file.statements.flatMap(statement =>
        ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body) ?
            [statement, ...statement.body.statements.filter(isStartupStatement)] : [statement]);
    // PXT keeps one overlap handler per registration and the latest handler of each button event.
    const nestedRegistrations = new Map();
    const nestedButtonEvents = new Map();
    function collectNestedRegistrations () {
        const topLevel = new Set(programStatements.filter(statement => ts.isExpressionStatement(statement))
            .map(statement => statement.expression));
        function visit (node) {
            ts.forEachChild(node, visit);
            if (!ts.isCallExpression(node) || topLevel.has(node) || !ts.isExpressionStatement(node.parent)) return;
            const api = name(node.expression);
            const button = api.endsWith('.onEvent') && buttonTarget(api.slice(0, -'.onEvent'.length));
            if (api !== 'sprites.onOverlap' && !button) return;
            const callback = node.arguments[node.arguments.length - 1];
            if (!callback || !syncCallback(callback, Math.min(callback.parameters?.length ?? -1, button ? 0 : 2))) return;
            nestedRegistrations.set(node, {callback, button});
            nestedCallbacks.add(callback);
        }
        visit(file);
    }
    collectNestedRegistrations();
    function requireGlobalCallback (callback, message) {
        const outer = new Set();
        for (let node = callback.parent; node && node !== file; node = node.parent) {
            if (ts.isFunctionLike(node) || ts.isForStatement(node) || ts.isForOfStatement(node) || ts.isBlock(node)) {
                const collect = child => {
                    if (child === callback || (ts.isFunctionLike(child) && child !== node)) return;
                    if ((ts.isParameter(child) || ts.isVariableDeclaration(child)) && ts.isIdentifier(child.name)) outer.add(child.name.text);
                    ts.forEachChild(child, collect);
                };
                collect(node);
            }
        }
        for (const parameter of callback.parameters) outer.delete(name(parameter.name));
        const captured = containsOperation(callback.body, node => ts.isIdentifier(node) && outer.has(node.text) &&
            !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node));
        if (captured) refuse(callback, message);
    }
    function nestedRegistration (form, scope) {
        const entry = nestedRegistrations.get(form);
        if (!entry) return null;
        requireGlobalCallback(entry.callback, 'Use global state or the callback parameters in a nested Arcade event handler.');
        if (entry.button) return entry.activate;
        const [first, second] = call(form, 3);
        return `game_register_overlap(${spriteKind(first, scope)}, ${spriteKind(second, scope)}, ${entry.symbol});`;
    }
    const waitingStatusZero = programStatements.flatMap(statement => {
        if (!ts.isExpressionStatement(statement)) return [];
        const form = statement.expression;
        if (!ts.isCallExpression(form) || name(form.expression) !== 'statusbars.onZero') return [];
        const callback = form.arguments[1];
        return callback && ts.isFunctionLike(callback) && callback.body &&
            containsOperation(callback.body, node => isPause(node) || isDialog(node) || blocksOnMusic(node)) ?
            [{statement, callback}] : [];
    });
    const waitingStatusIds = new Map(waitingStatusZero.map(({callback}, index) => [callback, index + 1]));
    const statusMayWait = node => waitingStatusZero.length > 0 && ts.isBinaryExpression(node) &&
        ASSIGN_MODE.has(node.operatorToken.kind) && ts.isPropertyAccessExpression(node.left) &&
        ['value', 'max'].includes(node.left.name.text);
    let statusWriteCount = 0;
    let activeWaitingStatusZero = null;
    const isDestroyedRegistration = node => ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
        node.expression.name.text === 'onDestroyed' && !functions.has(name(node.expression));
    const waitsDirectly = (block, visited = new Set()) => containsOperation(block, node => {
        if (waitsInTileHandler(node) || statusMayWait(node)) return true;
        const id = ts.isCallExpression(node) && procedureId(node);
        if (!id || !procedureBodies.has(id) || visited.has(id)) return false;
        visited.add(id);
        return waitsDirectly(procedureBodies.get(id), visited);
    });
    const waitingDestroyed = new Set();
    containsOperation(file, node => {
        const callback = isDestroyedRegistration(node) && node.arguments.at(-1);
        if (callback && ts.isFunctionLike(callback) && callback.body && waitsDirectly(callback.body)) waitingDestroyed.add(callback);
        return false;
    }, true);
    destroyWaits = waitingDestroyed.size > 0;
    const procedureEffect = new Map();
    const activeProcedures = new Set();
    const hasValueReturn = node => !ts.isFunctionLike(node) &&
        (ts.isReturnStatement(node) && Boolean(node.expression) ||
        Boolean(ts.forEachChild(node, child => hasValueReturn(child) || undefined)));
    function analyzeProcedure (id) {
        if (activeProcedures.has(id) || procedureEffect.has(id)) return;
        activeProcedures.add(id);
        const effects = {moves: false, waits: false, pauses: false, returnsValue: hasValueReturn(procedureBodies.get(id)),
            finishes: false, paints: false, recursive: false, callees: new Set()};
        function visit (child) {
            if (ts.isFunctionLike(child)) return;
            if (ts.isCallExpression(child)) {
                const api = name(child.expression);
                if (paintMethods.has(api)) effects.paints = true;
                // Sprite-list iteration executes its callback synchronously.
                // Include its procedure calls in recursion and effect checks.
                if (ts.isPropertyAccessExpression(child.expression) && child.expression.name.text === 'forEach') {
                    const callback = child.arguments[0] && unwrapHandler(child.arguments[0]);
                    if (callback && ts.isFunctionLike(callback) && callback.body) visit(callback.body);
                }
                // Other callback bodies run in their own script. The interval argument runs here.
                if (api === 'game.onUpdate' || api === 'game.onUpdateInterval' || isBackgroundRegistration(api)) {
                    if (api === 'game.onUpdateInterval' && child.arguments.length) visit(child.arguments[0]);
                    return;
                }
            }
            if (isExplicitMove(child)) effects.moves = true;
            if (waitsInTileHandler(child) || statusMayWait(child)) effects.waits = true;
            if (isPause(child) || isColorFadeWait(child)) effects.pauses = true;
            if (isFinishCall(child) || (ts.isCallExpression(child) && implicitFinishCalls.has(name(child.expression)))) {
                effects.finishes = true;
            }
            if (ts.isCallExpression(child)) {
                const callee = procedureId(child);
                if (procedureBodies.has(callee)) {
                    effects.callees.add(callee);
                    analyzeProcedure(callee);
                }
            }
            ts.forEachChild(child, visit);
        }
        visit(procedureBodies.get(id));
        activeProcedures.delete(id);
        // Insert after visiting callees so their C definitions precede calls.
        procedureEffect.set(id, effects);
    }
    for (const id of procedureBodies.keys()) analyzeProcedure(id);
    function reachableProcedures (id) {
        const reached = new Set();
        const visit = caller => {
            for (const callee of procedureEffect.get(caller).callees) {
                if (reached.has(callee)) continue;
                reached.add(callee);
                visit(callee);
            }
        };
        visit(id);
        return reached;
    }
    // A caller has the effects of every procedure it can reach, including itself through a cycle.
    for (const [id, effects] of procedureEffect) {
        for (const callee of reachableProcedures(id)) {
            const nested = procedureEffect.get(callee);
            for (const effect of ['moves', 'waits', 'pauses', 'finishes', 'paints']) effects[effect] ||= nested[effect];
            effects.recursive ||= nested === effects;
        }
    }
    // Only helpers that a paint callback can reach have to keep the paint limits.
    // Any other drawing changes the screen at once, until the next repaint.
    const paintReachable = new Set();
    containsOperation(file, node => {
        if (!ts.isCallExpression(node) || !paintRegistrations.has(name(node.expression)) || !node.arguments.length) return false;
        containsOperation(node.arguments.at(-1), child => {
            const id = ts.isCallExpression(child) ? procedureId(child) : ts.isIdentifier(child) && child.text;
            if (!procedureBodies.has(id)) return false;
            paintReachable.add(id);
            for (const callee of reachableProcedures(id)) paintReachable.add(callee);
            return false;
        });
        return false;
    });
    for (const [id, effects] of procedureEffect) effects.paints &&= paintReachable.has(id);
    const nestedProcedureWait = node => ts.isCallExpression(node) && procedureEffect.get(procedureId(node))?.waits;
    const tileHandlerBodies = new Map();
    for (const statement of programStatements) {
        if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) continue;
        const form = statement.expression;
        const callback = form.arguments[2];
        if (name(form.expression) === 'scene.onOverlapTile' && callback &&
            (ts.isFunctionExpression(callback) || ts.isArrowFunction(callback)) && ts.isBlock(callback.body)) {
            tileHandlerBodies.set(statement, callback.body);
        }
    }
    const waitingTileHandlers = programStatements.filter(statement => {
        const block = tileHandlerBodies.get(statement);
        return block && containsOperation(block, node => waitsInTileHandler(node) || nestedProcedureWait(node));
    });
    const [firstWaitingTileHandler] = waitingTileHandlers;
    const waitingTileKinds = waitingTileHandlers.map(statement => name(statement.expression.arguments[0]));
    const tileWaits = Boolean(firstWaitingTileHandler);
    const startupProcedure = node => ts.isCallExpression(node) && procedureBodies.has(procedureId(node));
    const afterTileRegistration = statement => firstWaitingTileHandler && statement.pos > firstWaitingTileHandler.pos;
    const isStartupMove = (statement, form) => afterTileRegistration(statement) && isExplicitMove(form);
    const startupMotion = node => {
        if (isExplicitMove(node)) return true;
        return startupProcedure(node) && procedureEffect.get(procedureId(node)).moves;
    };
    const usesStartupControl = statement => isLoop(statement) || ts.isIfStatement(statement) || ts.isSwitchStatement(statement);
    const startupWait = node => waitsInTileHandler(node) || nestedProcedureWait(node) || statusMayWait(node);
    const startupMaySuspend = programStatements.some(statement => {
        if (ts.isVariableStatement(statement)) {
            return statement.declarationList.declarations.some(({initializer}) =>
                initializer && (waitingValueCall(initializer) || findPrompt(initializer)));
        }
        if (usesStartupControl(statement)) {
            return containsOperation(statement, node => startupWait(node) ||
                (afterTileRegistration(statement) && startupMotion(node)));
        }
        if (!ts.isExpressionStatement(statement)) return false;
        const form = statement.expression;
        return Boolean(statusMayWait(form) || waitingValueAssignment(form) || waitingValueCall(form) || findPrompt(form)) ||
            (afterTileRegistration(statement) && startupMotion(form)) || (ts.isCallExpression(form) &&
            (music.preparesBackgroundSong(form) || startupWait(form)));
    });
    const startupScript = (statement, binding = null, answers = null) => {
        const index = startupWaits.length;
        const resume = 'arcade_resume_start_' + index;
        const symbol = 'arcade_startup_script_' + index;
        start.push(located(statement, `${symbol}_start();`));
        const scope = new Map(globals);
        if (binding) scope.delete(binding.name);
        startupWaits.push({resume, next: start.length, script: {symbol, statement, scope, binding, answers}});
    };
    const startupMove = (statement, form, code) => {
        if (isStartupMove(statement, form)) {
            const resume = 'arcade_resume_start_' + startupWaits.length;
            start.push(located(statement, `${code}
game_continue_after_tile_move(${resume});`));
            startupWaits.push({resume, next: start.length});
        } else start.push(located(statement, code));
    };
    const registrationFlags = [];
    function registerDispatch (statement) {
        if (!startupMaySuspend) return null;
        const flag = 'arcade_registration_' + registrationFlags.length;
        registrationFlags.push(`static bool ${flag};`);
        start.push(located(statement, `${flag} = true;`));
        return flag;
    }
    const bareCountdown = node => {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        if (!ts.isCallExpression(node) || name(node.expression) !== 'info.countdown') return false;
        call(node, 0);
        return true;
    };
    const countdownMilliseconds = (node, scope) => {
        if (ts.isParenthesizedExpression(node)) return countdownMilliseconds(node.expression, scope);
        const negative = ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken &&
            ts.isNumericLiteral(node.operand);
        if (negative || ts.isNumericLiteral(node)) {
            const millis = Number(negative ? node.operand.text : node.text) * (negative ? -1000 : 1000);
            if (!Number.isInteger(millis) || millis < -2147483648 || millis > 2147483647) {
                refuse(node, 'Use an Arcade countdown duration representable in signed 32-bit milliseconds.');
            }
            return String(millis);
        }
        return '(int64_t)(' + integerExpression(node, scope) + ') * 1000';
    };
    const sprites = new Map();
    const pendingSprites = new Set();
    const spriteKinds = new Map(SPRITE_KINDS);
    let nextKind = 1003, createsKindInline = false;
    const arcadeText = projectDependencies?.['arcade-text'] === ARCADE_TEXT_SPEC;
    const usesBackgroundScroll = isArcadeBackgroundScrollDependency(projectDependencies?.['arcade-background-scroll']);
    if (arcadeText) spriteKinds.set('SpriteKind.Text', nextKind++);
    const arcadeTilemaps = Object.entries(projectDependencies ?? {})
        .some(([id, spec]) => isArcadeTilemapsDependency(id, spec));
    const coverSpriteKind = arcadeTilemaps ? nextKind++ : null;
    if (arcadeTilemaps) spriteKinds.set('SpriteKind._TileSprite', coverSpriteKind);
    const statusKinds = new Map(['Health', 'Energy', 'Magic', 'EnemyHealth'].map((kind, index) =>
        ['StatusBarKind.' + kind, index + 1]));
    let nextStatusKind = 5;
    const imageAssets = new Map();
    const sourceImageBindings = new Map();
    function isSpriteImageMember (node) {
        return ts.isPropertyAccessExpression(node) && !node.questionDotToken &&
            node.name.text === 'image' && name(node.expression) !== 'assets';
    }
    const usesColorCodedTilemap = projectDependencies?.['color-coded-tilemap'] === '*';
    const changesTilemap = containsOperation(file, node => ts.isCallExpression(node) &&
        ['tiles.setCurrentTilemap', 'tiles.setTilemap', 'tiles.loadMap'].includes(name(node.expression)));
    const mayInstallTilemap = changesTilemap || usesColorCodedTilemap;
    // A standalone editor listing has no package manifest. Its browser input
    // calls bind directly to the same pinned built-in operations as project builds.
    const usesBrowserEvents = !projectFiles?.['pxt.json'] || projectDependencies?.['browser-events'] === '*';
    const browserKeyNames = {
        Any: 0, Backspace: 8, Tab: 9, Enter: 13, Shift: 16, Control: 17, Alt: 18, CapsLock: 20,
        Space: 32, PageUp: 33, PageDown: 34, End: 35, Home: 36, ArrowLeft: 37, ArrowUp: 38,
        ArrowRight: 39, ArrowDown: 40, Delete: 46, Meta: 91, SemiColon: 186, Equals: 187,
        Comma: 188, Hyphen: 189, Period: 190, ForwardSlash: 191, BackTick: 192, OpenBracket: 219,
        BackSlash: 220, CloseBracket: 221, Apostrophe: 222, LeftShift: 1016, RightShift: 1017,
        LeftControl: 1018, RightControl: 1019
    };
    const browserKeysUsed = new Set();
    function browserKey (api, method, scope, form) {
        const [namespace, key, operation, extra] = api.split('.');
        if (namespace !== 'browserEvents' || operation !== method || extra || scope.has(namespace)) return null;
        const digit = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'].indexOf(key);
        const id = /^[A-Z]$/.test(key) ? key.charCodeAt(0) : digit >= 0 ? 48 + digit :
            Object.hasOwn(browserKeyNames, key) ? browserKeyNames[key] : undefined;
        if (id === undefined) return null;
        if (!usesBrowserEvents) refuse(form, 'Enable the bundled browser-events dependency for keyboard input.');
        browserKeysUsed.add(id);
        return id;
    }
    function keyboardRepeatAssignment (node, scope) {
        if (!ts.isBinaryExpression(node)) return null;
        const api = name(node.left);
        // gate-shapes-allow: a quick filter only; browserKey below checks the whole browserEvents.<Key>.<field> name.
        const field = api.split('.').at(-1);
        if (!['repeatDelay', 'repeatInterval'].includes(field)) return null;
        const key = browserKey(api, field, scope, node);
        if (key === null) return null;
        if (node.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
            refuse(node, 'Assign a keyboard repeat setting with =.');
        }
        const value = unwrapHandler(node.right);
        const useDefault = ts.isIdentifier(value) && value.text === 'undefined' && !scope.has('undefined') &&
            !namespaceBinding(value, scope);
        return 'game_browser_key_repeat_setting(' + [key, field === 'repeatDelay', useDefault,
            useDefault ? '0' : coordinateExpression(value, scope)].join(', ') + ');';
    }
    function keyboardEventKind (node) {
        const kind = /^(?:browserEvents\.)?KeyEvent\.(Pressed|Released|Repeat)$/.exec(name(node))?.[1];
        if (!kind) refuse(node, 'Use Pressed, Released or Repeat for a browser keyboard event.');
        return 'ARCADE_KEY_' + kind.toUpperCase();
    }
    function namedKeyboardCallback (node, scope) {
        const target = unwrapHandler(node);
        const procedure = ts.isIdentifier(target) && !scope.has(target.text) && functions.get(target.text);
        if (!procedure || procedure.definition.parameters.length || procedure.resultType || procedure.unsupportedResult ||
            ![undefined, ts.SyntaxKind.VoidKeyword].includes(procedure.definition.type?.kind)) {
            refuse(node, 'Use a named parameterless Arcade void procedure for this keyboard listener.');
        }
        const effects = procedureEffect.get(procedure.id);
        if (effects.paints || effects.finishes || (tileWaits && effects.moves)) {
            refuse(node, 'Use a keyboard listener that completes without ending the game.');
        }
        if (effects.waits) {
            // Removing a listener compares its address, so every use shares one wrapper.
            let event = keyboardEvents.find(entry => entry.procedure === procedure);
            if (!event) keyboardEvents.push(event = {callback: node, symbol: 'arcade_keyboard_event_' + keyboardEvents.length, procedure});
            return event.symbol;
        }
        namedHandlerTargets.add(procedure);
        return procedure.symbol;
    }
    const realSpriteMember = member => COORDINATES.has(member) || MOTION_RATES.has(member) || SCALE_PROPERTIES.has(member) ||
        scalesSprites && ['width', 'height'].includes(member);
    const usesLiveBackdrop = containsOperation(file, node =>
        ts.isCallExpression(node) && name(node.expression) === 'scene.backgroundImage');
    const usesMutableImageAssets = usesLiveBackdrop || containsOperation(file, node => isSpriteImageMember(node) ||
        usesColorCodedTilemap && ts.isCallExpression(node) && ['scene.setTileMap', 'scene.setTile'].includes(name(node.expression)));
    let projectAssets;
    const isProjectImage = node => node && ts.isTaggedTemplateExpression(node) &&
        ['assets.image', 'assets.tile'].includes(name(node.tag));
    const isSdkImage = asset => asset?.startsWith('sprites.') || asset?.startsWith('myTiles.');
    const isPackedImage = node => node && ts.isCallExpression(node) && name(node.expression) === 'image.ofBuffer';
    const isImageInitializer = node => node && (isPackedImage(node) || isSdkImage(imageAssetName(node)) ||
        (ts.isTaggedTemplateExpression(node) && (name(node.tag) === 'img' || isProjectImage(node))));
    const isEmptyImageTemplate = node => ts.isTaggedTemplateExpression(node) && name(node.tag) === 'img' &&
        ts.isNoSubstitutionTemplateLiteral(node.template) && !node.template.text.trim();
    const isProjectAnimation = node => node && ts.isTaggedTemplateExpression(node) && name(node.tag) === 'assets.animation';
    const isProjectMap = node => node && ts.isTaggedTemplateExpression(node) && ['tilemap', 'assets.tilemap'].includes(name(node.tag));
    const assetLookup = node => {
        try {
            return projectAssets ||= arcadeProjectAssetLookup(projectFiles);
        } catch (error) {
            refuse(node, `Could not read Arcade project galleries. ${error.message}`);
        }
    };
    const imageAssetName = node => {
        if (ts.isIdentifier(node)) return node.text;
        if (ts.isPropertyAccessExpression(node) && !node.questionDotToken) {
            const receiver = imageAssetName(node.expression);
            return receiver ? `${receiver}.${node.name.text}` : null;
        }
        return null;
    };
    const backdropImageUses = new Set();
    const backdropImageWrites = new Set();
    function noteBackdropImage (node, refs) {
        const image = unwrapHandler(node);
        const key = imageAssetName(image);
        const ns = ts.isIdentifier(image) && namespaceOf(image);
        if (key) refs.add(ns ? ns + '.' + key : key);
    }
    containsOperation(file, node => {
        if (!ts.isCallExpression(node)) return false;
        if (node.arguments.length === 1 && name(node.expression) === 'scene.setBackgroundImage') {
            noteBackdropImage(node.arguments[0], backdropImageUses);
        }
        const receiver = node.expression;
        if (ts.isPropertyAccessExpression(receiver) && ['drawLine', 'setPixel'].includes(receiver.name.text)) {
            noteBackdropImage(receiver.expression, backdropImageWrites);
        }
        return false;
    });
    function authoredImageIdentity (node) {
        const key = imageAssetName(node);
        const ns = ts.isIdentifier(node) && namespaceOf(node);
        const scopedKey = ns && ns + '.' + key;
        return imageAssets.has(scopedKey) ? scopedKey : key;
    }
    const mutableBackdrop = node => {
        const key = authoredImageIdentity(node);
        return imageAssets.has(key) && backdropImageUses.has(key) && backdropImageWrites.has(key);
    };
    const isActionAnimation = node => node && ts.isCallExpression(node) && name(node.expression) === 'animation.createAnimation';
    const isActionAnimationDeclaration = declaration => isActionAnimation(declaration.initializer) ||
        (declaration.type && name(declaration.type) === 'animation.Animation');
    const actionAnimationNames = new Set(file.statements.flatMap(statement =>
        ts.isVariableStatement(statement) ? statement.declarationList.declarations.filter(item =>
            ts.isIdentifier(item.name) && isActionAnimationDeclaration(item)).map(item => item.name.text) : []));
    // A dotted legacy asset namespace can contribute static artwork without
    // admitting executable nested namespace state.
    function dottedImageGallery (statement) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleDeclaration(statement.body)) return null;
        const names = [];
        let module = statement;
        while (ts.isModuleDeclaration(module) && ts.isIdentifier(module.name) && module.body) {
            names.push(module.name.text);
            module = module.body;
        }
        if (!ts.isModuleBlock(module) || !module.statements.length || !module.statements.every(member =>
            ts.isVariableStatement(member) && member.modifiers?.some(modifier =>
                modifier.kind === ts.SyntaxKind.ExportKeyword) &&
            member.declarationList.declarations.every(item => isPackedImage(item.initializer)))) return null;
        return {name: names.join('.'), declarations: module.statements};
    }
    const knownNamespaceImages = new Set();
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body) continue;
        const dotted = dottedImageGallery(statement);
        const members = dotted?.declarations ?? (ts.isModuleBlock(statement.body) ? statement.body.statements : []);
        const imageNamespace = dotted?.name ?? statement.name.text;
        for (const member of members) {
            if (!ts.isVariableStatement(member) || !member.modifiers?.some(modifier =>
                modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
            for (const item of member.declarationList.declarations) {
                if (ts.isIdentifier(item.name) && (item.type && name(item.type) === 'Image' || isImageInitializer(item.initializer))) {
                    knownNamespaceImages.add(imageNamespace + '.' + item.name.text);
                }
            }
        }
    }
    for (const id of procedureEffect.keys()) {
        const procedure = functions.get(id);
        if (procedure.definition.type) {
            if (procedure.resultType === 'number' && motionValues.has(procedure.definition)) procedure.resultType = 'real';
            continue;
        }
        const {type, unsupported} = values.inferResult(procedure.definition, operation => {
            const callee = functions.get(procedureId(operation));
            if (callee) return callee.resultType;
            const api = name(operation.expression);
            if (isEntryPrompt(operation)) return promptInitializer(operation).type;
            if (api === 'image.create' || TILE_IMAGE_CALLS.has(api)) return IMAGE_REFERENCE;
            if (BUFFER_CONSTRUCTORS.has(api)) return BUFFER_REFERENCE;
            if (api.startsWith('sprites.') && SPRITE_CREATORS.has(api)) return SPRITE_REFERENCE;
            if (api === 'sprites.allOfKind' || (usesSpriteUtil && api === 'spriteutils.getSpritesWithin') ||
                indexedSpriteSetCall(operation)) return SPRITE_LIST;
            if (api === 'tiles.getTilesByType') return TILE_LOCATION_LIST;
            if (['tiles.getTileLocation', 'tiles.getRandomTileByType', 'tiles.locationOfSprite'].includes(api)) return TILE_LOCATION;
            if (api === 'scene.getTilesByType' && usesColorCodedTilemap && !functions.has(api)) return LEGACY_TILE_LIST;
            const member = operation.expression;
            if (ts.isPropertyAccessExpression(member) && ['blit', 'equals'].includes(member.name.text)) return 'boolean';
            if (ts.isPropertyAccessExpression(member) && ts.isIdentifier(member.expression) &&
                actionAnimationNames.has(member.expression.text)) {
                if (member.name.text === 'getImage') return IMAGE_REFERENCE;
                if (['getAction', 'getInterval'].includes(member.name.text)) return 'number';
            }
            if (INTEGER_MATH.has(api) || CENTER_ROUNDING.has(api) || api === 'Math.constrain' ||
                api === 'randint' || api === 'Math.randomRange' || api === 'controller.acceleration' || api === 'tiles.screenCoordinateToTile') return 'number';
            return api === 'Math.percentChance' ? 'boolean' : null;
        }, node => isImageInitializer(node) || isSpriteImageMember(node) || knownNamespaceImages.has(imageAssetName(node)),
        inferredMotion,
        parameter => isReadOnlyTextListParameter(parameter, procedure.definition) ? TEXT_LIST : null);
        procedure.resultType = type;
        procedure.unsupportedResult = unsupported;
    }
    let periodicSites = 0, updateSites = 0;
    function collectFrameRegistrations (node) {
        const api = ts.isCallExpression(node) && name(node.expression);
        const periodic = api === 'game.onUpdateInterval';
        if (periodic || api === 'game.onUpdate') {
            if (periodic && periodicSites++ === 64) refuse(node, 'This probe supports up to 64 periodic callback sites.');
            if (!periodic && updateSites++ === 8) refuse(node, 'This probe supports up to eight frame callbacks.');
            const args = call(node, periodic ? 2 : 1);
            const period = periodic ? args[0] : null;
            const callback = unwrapHandler(args.at(-1));
            const inline = syncCallback(callback);
            const procedure = inline ? null : functions.get(procedureReference(callback));
            if (!inline && (!procedure || procedure.definition.parameters.length || procedure.resultType ||
                procedure.unsupportedResult || ![undefined, ts.SyntaxKind.VoidKeyword].includes(procedure.definition.type?.kind) ||
                procedure.privateScope && (!ts.isIdentifier(callback) || namespaceDeclaration(callback) !== procedure.privateScope))) {
                refuse(callback, periodic ? 'Expected a synchronous, parameterless periodic callback.' :
                    'Expected a synchronous, parameterless frame callback.');
            }
            const block = procedure ? procedure.definition.body : callback.body;
            frameRegistrations.set(node, {site: frameRegistrations.size + 1, callback, procedure, block, period});
            if (inline) collectCaptureCandidates(node, block);
        } else if (ts.isCallExpression(node) && (api === 'game.onPaint' || api === 'game.onShade')) {
            const callback = node.arguments[0];
            if (callback && syncCallback(callback)) collectCaptureCandidates(node, callback.body);
        } else if (ts.isCallExpression(node)) {
            const parameters = functions.get(procedureId(node))?.definition.parameters;
            for (const [index, argument] of node.arguments.entries()) {
                if (isBackgroundRegistration(api) || values.isWorkerType(parameters?.[index]?.type)) {
                    const callback = unwrapHandler(argument);
                    if (syncCallback(callback, 0, true)) collectCaptureCandidates(node, callback.body);
                }
            }
        }
        ts.forEachChild(node, collectFrameRegistrations);
    }
    function collectCaptureCandidates (registration, block) {
        let owner = registration.parent;
        while (owner && !ts.isFunctionLike(owner)) owner = owner.parent;
        if (!owner || !ts.isFunctionDeclaration(owner)) return;
        if (!intervalOwners.has(owner)) intervalOwners.set(owner, new Set());
        const candidates = intervalOwners.get(owner);
        containsOperation(block, child => {
            if (isIntervalIdentifier(child)) candidates.add(child.text);
            return false;
        });
    }
    collectFrameRegistrations(file);
    const indexedRows = ({width, height, pixels}) => Array.from({length: height}, (_, y) =>
        Array.from(pixels.subarray(y * width, (y + 1) * width), pixel => pixel.toString(16)).join(''));
    const packedImage = image => {
        const [hex] = call(image, 1);
        if (!ts.isTaggedTemplateExpression(hex) || name(hex.tag) !== 'hex' ||
            !ts.isNoSubstitutionTemplateLiteral(hex.template)) {
            refuse(hex, 'Use a hex template without substitutions for a constant Arcade image buffer.');
        }
        const source = hex.template.text;
        const pairs = source.match(/[0-9a-f]{2}/gi) || [];
        if (!pairs.length || /[^\s.]/.test(source.replace(/[0-9a-f]{2}/gi, '')) ||
            (/^e[14]/i.test(pairs[0]) && !/^[0-9a-f]+$/i.test(source))) {
            refuse(hex, 'Use complete hexadecimal byte pairs for the Arcade image buffer and a contiguous legacy buffer.');
        }
        return decodePackedArcadeImage(Buffer.from(pairs.join(''), 'hex'));
    };
    const literalImage = (image, maxWidth, maxHeight) => {
        const assetName = imageAssetName(image);
        const namespace = ts.isIdentifier(image) && namespaceOf(image);
        let rows = (namespace && imageAssets.get(namespace + '.' + assetName)) || imageAssets.get(assetName);
        if (!rows && isSdkImage(assetName)) {
            const asset = assetLookup(image).tileImage(assetName);
            if (asset && asset.width <= maxWidth && asset.height <= maxHeight) rows = indexedRows(asset);
            else if (asset) refuse(image, `Expected a rectangular Arcade image up to ${maxWidth} × ${maxHeight} pixels.`);
        }
        if (!rows) {
            if (assetName) refuse(image, `Unknown Arcade image asset “${assetName}”.`);
            if (isPackedImage(image)) {
                const asset = packedImage(image);
                if (!asset) refuse(image.arguments[0], 'Invalid packed Arcade image header, dimensions or payload length.');
                if (asset.width > maxWidth || asset.height > maxHeight) {
                    refuse(image, `Expected a rectangular Arcade image up to ${maxWidth} × ${maxHeight} pixels.`);
                }
                rows = indexedRows(asset);
            } else if (!isImageInitializer(image) || !ts.isNoSubstitutionTemplateLiteral(image.template)) {
                refuse(image, 'Expected a literal Arcade img image, a project assets.image template or a constant image name.');
            } else if (isProjectImage(image)) {
                const key = image.template.text.trim();
                const kind = name(image.tag) === 'assets.tile' ? 'tile' : 'image';
                const asset = assetLookup(image).lookup(kind, key);
                if (!asset) refuse(image, `Unknown Arcade project ${kind} “${key}”.`);
                if (asset.width > maxWidth || asset.height > maxHeight) {
                    refuse(image, `Expected a rectangular Arcade image up to ${maxWidth} × ${maxHeight} pixels.`);
                }
                rows = indexedRows(asset);
            } else {
                // PXT skips blank lines and pads short rows with transparent pixels.
                rows = image.template.text.split('\n')
                    .map(row => row.replace(/[ \t\r]/g, '').replace(/[#TtNnGgRPpOYW]/g, key => OLDER_PALETTE.get(key).toString(16)))
                    .filter(row => row);
                if (rows.length) {
                    const longest = Math.max(...rows.map(row => row.length));
                    rows = rows.map(row => row.padEnd(longest, '.'));
                }
            }
        }
        const width = rows[0]?.length;
        if (!width || width > maxWidth || rows.length > maxHeight ||
            rows.some(row => row.length !== width || !/^[.0-9a-f]+$/i.test(row))) {
            refuse(image, `Expected a rectangular Arcade image up to ${maxWidth} × ${maxHeight} pixels.`);
        }
        return rows;
    };
    let declaredLegacySpriteKinds = false;
    // The value of a constant enum initializer, or null.
    const enumConstant = (node, key) => {
        if (ts.isParenthesizedExpression(node)) return enumConstant(node.expression, key);
        if (ts.isNumericLiteral(node)) return Number(node.text);
        if (ts.isPrefixUnaryExpression(node)) {
            const value = enumConstant(node.operand, key);
            return value === null ? null : ({[ts.SyntaxKind.MinusToken]: -value, [ts.SyntaxKind.PlusToken]: value,
                [ts.SyntaxKind.TildeToken]: ~value})[node.operator] ?? null;
        }
        if (ts.isBinaryExpression(node)) {
            const left = enumConstant(node.left, key), right = enumConstant(node.right, key);
            const operate = ENUM_OPERATIONS[ts.tokenToString(node.operatorToken.kind)];
            return left === null || right === null || !operate ? null : operate(left, right);
        }
        const mode = /^music\.PlaybackMode\.(\w+)$/.exec(name(node))?.[1];
        const earlier = ts.isIdentifier(node) ? enumValues.get(key + '.' + node.text) :
            mode ? PLAYBACK_MODES.get(mode) : enumValues.get(name(node));
        return earlier === undefined ? null : Number(earlier === 'INT32_MIN' ? -2147483648 : earlier);
    };
    const declareEnum = (statement, namespace = null) => {
        const key = namespace ? namespace + '.' + statement.name.text : statement.name.text;
        const exported = statement.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword);
        // Older projects declare custom SpriteKind members as a numeric enum.
        const legacySpriteKinds = key === 'SpriteKind' && !declaredLegacySpriteKinds && !file.statements.some(other =>
            ts.isModuleDeclaration(other) && other.name.text === key);
        if ((!legacySpriteKinds && reserved.has(key)) || globals.has(key) || exported && !namespace ||
            statement.modifiers?.some(modifier =>
                ![ts.SyntaxKind.ConstKeyword, ts.SyntaxKind.ExportKeyword].includes(modifier.kind))) {
            refuse(statement, 'Declare a unique numeric Arcade enum.');
        }
        if (namespace && !exported) containsOperation(file, node => {
            if (ts.isPropertyAccessExpression(node) && name(node) === key) {
                refuse(node, 'Use a private Arcade namespace enum by its own name inside its namespace.');
            }
            return false;
        });
        declaredLegacySpriteKinds ||= legacySpriteKinds;
        reserved.add(key);
        numericEnums.add(key);
        let nextValue = 0;
        // JavaScript calculates bit operations in 32 bits, as this evaluation does.
        const constant = node => {
            node = unwrapHandler(node);
            if (ts.isNumericLiteral(node)) return Number(node.text);
            if (ts.isIdentifier(node) || ts.isPropertyAccessExpression(node)) {
                const earlier = ts.isIdentifier(node) && enumValues.get(key + '.' + node.text) || enumValues.get(name(node));
                return earlier === 'INT32_MIN' ? -2147483648 : earlier === undefined ? NaN : Number(earlier);
            }
            if (ts.isPrefixUnaryExpression(node)) {
                const value = constant(node.operand);
                if (Number.isNaN(value)) return NaN;
                return node.operator === ts.SyntaxKind.MinusToken ? -value : node.operator === ts.SyntaxKind.TildeToken ? ~value : NaN;
            }
            if (!ts.isBinaryExpression(node)) return NaN;
            const left = constant(node.left), right = constant(node.right);
            if (Number.isNaN(left) || Number.isNaN(right)) return NaN;
            switch (node.operatorToken.kind) {
            case ts.SyntaxKind.LessThanLessThanToken: return left << right;
            case ts.SyntaxKind.GreaterThanGreaterThanToken: return left >> right;
            case ts.SyntaxKind.BarToken: return left | right;
            case ts.SyntaxKind.AmpersandToken: return left & right;
            case ts.SyntaxKind.CaretToken: return left ^ right;
            case ts.SyntaxKind.PlusToken: return left + right;
            case ts.SyntaxKind.MinusToken: return left - right;
            case ts.SyntaxKind.AsteriskToken: return left * right;
            }
            return NaN;
        };
        for (const member of statement.members) {
            if (!ts.isIdentifier(member.name)) refuse(member.name, 'Use an identifier for each Arcade enum member.');
            const memberName = key + '.' + member.name.text;
            const init = member.initializer;
            if (init) {
                const value = enumConstant(init, key);
                if (value === null) {
                    refuse(init, 'Initialize each Arcade enum member with an integer constant or an earlier enum member.');
                }
                nextValue = value;
            }
            if (!Number.isInteger(nextValue) || nextValue < -2147483648 || nextValue > 2147483647 ||
                enumValues.has(memberName)) refuse(member, 'Use a unique enum member with a signed 32-bit value.');
            enumValues.set(memberName, nextValue === -2147483648 ? 'INT32_MIN' : String(nextValue));
            nextValue++;
        }
    };
    const replacedNames = new Set();
    containsOperation(file, node => {
        if (ts.isBinaryExpression(node) && node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
            node.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
            const target = unwrapHandler(node.left);
            if (ts.isIdentifier(target)) replacedNames.add(target.text);
        }
        return false;
    });
    // A `let` image that nothing replaces has the storage of a const image.
    const replacesVariable = key => replacedNames.has(key);
    const isStaticImageDeclaration = statement => statement.declarationList.declarations.some(item =>
        isImageInitializer(item.initializer) && !isEmptyImageTemplate(item.initializer) &&
        !((statement.declarationList.flags & ts.NodeFlags.Let) && (item.type ? name(item.type) === 'Image' :
            ts.isIdentifier(item.name) && replacesVariable(item.name.text))));
    const declareImage = (statement, namespace) => {
        const [declaration] = statement.declarationList.declarations;
        const modifiers = statement.modifiers || [];
        if (!(statement.declarationList.flags & (namespace ? ts.NodeFlags.Const : ts.NodeFlags.Const | ts.NodeFlags.Let)) ||
            statement.declarationList.declarations.length !== 1 || !ts.isIdentifier(declaration.name) ||
            (declaration.type && name(declaration.type) !== 'Image') || !isImageInitializer(declaration.initializer) ||
            modifiers.length > (namespace ? 1 : 0) || modifiers.some(({kind}) => kind !== ts.SyntaxKind.ExportKeyword)) {
            refuse(statement, namespace ? 'Declare each constant Arcade namespace image as one literal.' :
                'Declare each Arcade image as a const literal in its own statement.');
        }
        const key = namespace ? `${namespace}.${declaration.name.text}` : declaration.name.text;
        if (reserved.has(key) || globals.has(key) || imageAssets.has(key)) {
            refuse(declaration.name, 'Declare a unique Arcade image name.');
        }
        if (namespace && !modifiers.length) containsOperation(file, node => {
            if (ts.isPropertyAccessExpression(node) && imageAssetName(node) === key) {
                refuse(node, 'Use a private Arcade namespace image by its own name inside its namespace.');
            }
            return false;
        });
        // The simulator reads a buffer whose size does not match its header as null. That is harmless while nothing uses it.
        if (isPackedImage(declaration.initializer) && !packedImage(declaration.initializer) &&
            !containsOperation(file, node => ts.isIdentifier(node) && node !== declaration.name && node.text === declaration.name.text)) {
            reserved.add(key);
            return;
        }
        imageAssets.set(key, literalImage(declaration.initializer, MAX_SPRITE_IMAGE, MAX_SPRITE_IMAGE));
        if (!namespace) reserved.add(key);
    };
    const imageCall = (image, runtime, slot, suffix = [], scope = globals) => {
        const backdrop = runtime === 'game_backdrop' || runtime === 'game_parallax';
        const maxWidth = runtime === 'game_backdrop' ? 512 : backdrop ? 160 : MAX_SPRITE_IMAGE;
        const maxHeight = runtime === 'game_parallax' ? 120 : maxWidth;
        const sourceArt = (usesMutableImageAssets || mutableBackdrop(image) || isEmptyImageTemplate(image)) && constantImage(image, scope);
        if (sourceArt || hasImageValue(image, scope) && !constantImage(image, scope)) {
            const receiver = runtime === 'game_image';
            const args = slot === undefined ? [] : [receiver ? resolveSprite('image_target') : 'image_target'];
            const invoke = extra => `${runtime}(${[...args, 'art->width', 'art->height', 'art->pixels', ...extra].join(', ')})`;
            const operation = typeof suffix === 'function' ? suffix(invoke) : invoke(suffix);
            const setup = slot === undefined ? [] : receiver ?
                [`const struct arcade_sprite_ref image_target = game_capture_sprite(${slot});`] :
                [`const unsigned image_target = ${slot};`];
            if (runtime === 'game_backdrop' || receiver) {
                const value = values.requireType(image, values.expression(image, scope, IMAGE_REFERENCE), IMAGE_REFERENCE);
                const empty = receiver ? '}' : '} else game_backdrop(0, 0, NULL);';
                return body([...setup, `const struct arcade_image *art = ${value};`, 'if (arcade_image_present(art)) {',
                    `    arcade_checked_image(art, ${maxWidth}, ${maxHeight}, __FILE__, __LINE__);`,
                    '    ' + operation + ';', empty]);
            }
            return body([...setup, `const struct arcade_image *art = ${checkedImage(image, scope, maxWidth, maxHeight)};`,
                operation + ';']);
        }
        const rows = literalImage(image, maxWidth, maxHeight);
        const width = rows[0].length;
        const pixelValues = row => Array.from(row, paletteIndex).join(', ');
        const pixels = backdrop ? '\n    ' + rows.map(pixelValues).join(',\n    ') + '\n' : pixelValues(rows.join(''));
        const args = slot === undefined ? [width, rows.length] : [slot, width, rows.length];
        const invoke = extra => `${runtime}(${[...args, 'pixels', ...extra].join(', ')})`;
        const operation = typeof suffix === 'function' ? suffix(invoke) : invoke(suffix);
        return body([`static const unsigned char pixels[] = {${pixels}};`, operation + ';']);
    };
    const numericEnumMember = (node, scope) => {
        if (!ts.isPropertyAccessExpression(node) || node.questionDotToken ||
            scope.has(name(node.expression).split('.')[0])) return undefined;
        const namespace = namespaceOf(node);
        return (namespace ? enumValues.get(namespace + '.' + name(node)) : undefined) ?? enumValues.get(name(node));
    };
    const spriteKind = (node, scope = globals) => {
        if (ts.isCallExpression(node) && name(node.expression) === 'mp.getPlayerProperty') {
            return multiplayerProperty(node, scope);
        }
        const binding = ts.isIdentifier(node) ? scope.get(node.text) : null;
        const kind = binding?.spriteKind ?? numericEnumMember(node, scope) ?? spriteKinds.get(name(node));
        if (kind === undefined) refuse(node, 'Expected a declared Arcade sprite kind or numeric enum member.');
        return kind;
    };
    const isSdkSpriteConstructor = api => normalizedClasses && api === 'bwAotClassConstructSdkSprite';
    const isSpriteInitializer = node => node && ts.isCallExpression(node) &&
        (SPRITE_CREATORS.has(name(node.expression)) || isSdkSpriteConstructor(name(node.expression)));
    const statusBindingNames = new Set();
    const isStatusInitializer = node => node && ts.isCallExpression(node) && name(node.expression) === 'statusbars.create';
    const isStatusLookup = node => node && ts.isCallExpression(node) &&
        name(node.expression) === 'statusbars.getStatusBarAttachedTo';
    const managedSpriteNames = new Set();
    const startupSpriteWrites = new Set();
    const startupSpriteNames = new Set();
    for (const statement of file.statements) {
        if (!ts.isVariableStatement(statement)) continue;
        for (const {name: id, initializer, type} of statement.declarationList.declarations) {
            if (!ts.isIdentifier(id)) continue;
            if (isSpriteInitializer(initializer)) startupSpriteNames.add(id.text);
            if (isStatusInitializer(initializer) || type && name(type) === 'StatusBarSprite') statusBindingNames.add(id.text);
        }
    }
    const statusBindingKinds = new Map();
    if (waitingStatusZero.length) {
        const record = (key, initializer) => {
            if (!statusBindingNames.has(key) || !initializer) return;
            initializer = unwrapHandler(initializer);
            if (initializer.kind === ts.SyntaxKind.NullKeyword) return;
            const candidate = isStatusInitializer(initializer) && initializer.arguments[2];
            const kind = candidate ? statusKinds.get(name(candidate)) : undefined;
            if (statusBindingKinds.has(key) && statusBindingKinds.get(key) !== kind) statusBindingKinds.set(key, undefined);
            else statusBindingKinds.set(key, kind);
        };
        function scan (node) {
            if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
                record(node.name.text, node.initializer);
            } else if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
                ts.isIdentifier(node.left)) record(node.left.text, node.right);
            ts.forEachChild(node, scan);
        }
        scan(file);
    }

    const precedingDestroy = (statement, key) => {
        if (!statement || !ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) return false;
        return name(statement.expression.expression) === key + '.destroy';
    };
    const tileSpriteBodies = new Set();
    function collectTileSpriteBodies (block) {
        if (tileSpriteBodies.has(block)) return;
        tileSpriteBodies.add(block);
        function visit (node) {
            if (ts.isCallExpression(node)) {
                const callee = procedureBodies.get(procedureId(node));
                if (callee) collectTileSpriteBodies(callee);
            }
            ts.forEachChild(node, visit);
        }
        visit(block);
    }
    for (const block of tileHandlerBodies.values()) collectTileSpriteBodies(block);
    // These handlers also run inside a sprite operation, where a replaced
    // sprite keeps its old object readable.
    containsOperation(file, node => {
        if (ts.isCallExpression(node) && SYNCHRONOUS_SPRITE_EVENTS.has(name(node.expression))) {
            const callback = node.arguments[node.arguments.length - 1];
            if (callback && (ts.isFunctionExpression(callback) || ts.isArrowFunction(callback))) {
                collectTileSpriteBodies(callback.body);
            }
        }
        return false;
    });

    const usesSpriteLists = containsOperation(file, node =>
        ts.isArrayTypeNode(node) && name(node.elementType) === 'Sprite' ||
        ts.isCallExpression(node) && name(node.expression) === 'sprites.allOfKind' &&
            !(ts.isPropertyAccessExpression(node.parent) && node.parent.name.text === 'length'));
    function classifySpriteWrites (node, inTileCallback = false) {
        inTileCallback ||= tileSpriteBodies.has(node);
        if (ts.isBinaryExpression(node) && ts.isIdentifier(node.left) &&
            node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
            const key = node.left.text;
            const assigned = unwrapHandler(node.right);
            if (assigned.kind === ts.SyntaxKind.NullKeyword || ts.isIdentifier(assigned) ||
                ts.isElementAccessExpression(assigned) || ts.isCallExpression(assigned) && !isSpriteInitializer(assigned)) {
                managedSpriteNames.add(key);
            }
            else if (isSpriteInitializer(node.right)) {
                const statement = node.parent;
                const container = statement?.parent;
                if (container === file) {
                    if (startupSpriteNames.has(key) || startupSpriteWrites.has(key)) managedSpriteNames.add(key);
                    startupSpriteWrites.add(key);
                } else {
                    const list = container && ts.isBlock(container) ? container.statements : [];
                    if (usesSpriteLists || inTileCallback || !precedingDestroy(list[list.indexOf(statement) - 1], key)) {
                        managedSpriteNames.add(key);
                    }
                }
            }
        }
        ts.forEachChild(node, child => { classifySpriteWrites(child, inTileCallback); });
    }
    classifySpriteWrites(file);

    const isPlayerSelector = node => node && ts.isCallExpression(node) &&
        ['mp.playerSelector', 'mp.getPlayerByNumber', 'mp.getPlayerByIndex'].includes(name(node.expression));
    const isPlayerSpriteLookup = node => node && ts.isCallExpression(node) && name(node.expression) === 'mp.getPlayerSprite';
    const isSpritePlayerSelector = node => {
        const expression = node && unwrapHandler(node);
        return expression && ts.isCallExpression(expression) && name(expression.expression) === 'mp.getPlayerBySprite';
    };
    let storedPlayerCount = 0;
    let sceneChanges;
    function selectedPlayer (node, scope, allowStored = true, allowRootRead = false) {
        const binding = ts.isIdentifier(node) && scope.get(node.text);
        if (binding?.type === 'player') {
            if (binding.symbol && !allowStored) refuse(node, 'Use a fixed Arcade player for this operation.');
            if (binding.rootScene && !allowRootRead) {
                refuse(node, 'Read only the Sprite or property of a stored root-scene Arcade player in a project with dialogs.');
            }
            return binding.symbol ?? binding.player;
        }
        if (isPlayerSelector(node)) {
            const [number] = call(node, 1);
            const selector = name(node.expression);
            if (selector === 'mp.playerSelector') {
                const index = ['One', 'Two', 'Three', 'Four'].findIndex(member => name(number) === 'mp.PlayerNumber.' + member);
                if (index >= 0) return index + 1;
            } else if (selector === 'mp.getPlayerByIndex') {
                return integer(number, 0, 3) + 1;
            }
            return integer(number, 1, 4);
        }
        refuse(node, 'Select a local Arcade player by a fixed number or use the multiplayer callback player.');
    }

    function declarePlayer (statement, scope, fiber = null) {
        const [declaration] = statement.declarationList.declarations;
        if (statement.modifiers || !(statement.declarationList.flags & ts.NodeFlags.Const) ||
            statement.declarationList.declarations.length !== 1 || !ts.isIdentifier(declaration.name) ||
            (declaration.type && name(declaration.type) !== 'mp.Player') ||
            scope.has(declaration.name.text) || reserved.has(declaration.name.text)) {
            refuse(statement, 'Declare one constant local Arcade player with a unique name.');
        }
        const initializer = multiplayerLookup(declaration.initializer, scope);
        const binding = {type: 'player', name: declaration.name.text};
        if (!initializer) {
            binding.player = selectedPlayer(declaration.initializer, scope);
            scope.set(binding.name, binding);
            return '';
        }
        // Modal players are discarded on pop. Root players remain owned
        // by the root scene even while another dialog covers it.
        sceneChanges ??= containsOperation(file, node => isDialog(node) || isEntryPrompt(node));
        const global = scope === globals;
        if (sceneChanges && !global) {
            refuse(declaration, 'Store a Sprite-selected Arcade player at startup when the project opens dialogs.');
        }
        binding.rootScene = sceneChanges;
        binding.symbol = 'arcade_stored_player_' + storedPlayerCount++;
        const captured = !global && intervalBinding(binding);
        if (fiber && !captured) persistFiberValue(fiber, binding);
        scope.set(binding.name, binding);
        const variable = global || fiber || captured ? binding.symbol : `const unsigned ${binding.symbol}`;
        const guard = binding.rootScene ? 'game_require_root_player_scene(__FILE__, __LINE__); ' : '';
        return located(statement, `${guard}${variable} = ${initializer}; (void)${binding.symbol};`);
    }

    function multiplayerLookup (node, scope) {
        const selector = unwrapHandler(node);
        if (projectDependencies?.multiplayer !== '*' || scope.has('mp') || !ts.isCallExpression(selector) ||
                name(selector.expression) !== 'mp.getPlayerBySprite') return null;
        const [argument] = call(selector, 1);
        const actor = unwrapHandler(argument);
        const message = 'Select a multiplayer player from a Sprite object.';
        const ref = absentSprite(actor, scope) ?? managedSpriteRef(actor, scope) ??
            `game_capture_sprite(${namedSprite(actor, message, false, scope)})`;
        return `game_mp_player_for_sprite(${ref})`;
    }

    const readPlayer = (node, scope) => multiplayerLookup(node, scope) ?? selectedPlayer(node, scope);

    function afterSelectingPlayer (node, scope, emit) {
        const lookup = multiplayerLookup(node, scope);
        if (!lookup) return emit(selectedPlayer(node, scope));
        const player = 'arcade_player_lookup_' + spriteLocalCount++;
        return body([`const unsigned ${player} = ${lookup};`, emit(player)]);
    }

    function multiplayerProperty (form, scope, allowLookup = false) {
        const [player, property] = call(form, 2);
        const isIndex = name(property) === 'mp.PlayerProperty.Index';
        if (!isIndex && name(property) !== 'mp.PlayerProperty.Number') {
            refuse(property, 'Use the multiplayer player Index or Number property.');
        }
        const lookup = allowLookup ? multiplayerLookup(player, scope) : null;
        const id = lookup ?? selectedPlayer(player, scope, true, true);
        if (typeof id === 'number') return isIndex ? id - 1 : id;
        if (!allowLookup) refuse(player, 'Use a fixed Arcade player property in a SpriteKind expression.');
        return `game_mp_player_property(${id}, ${isIndex})`;
    }

    function multiplayerButton (node) {
        const match = /^mp\.MultiplayerButton\.(\w+)$/.exec(name(node));
        const button = match && CONTROLLER_BUTTONS.get(match[1]);
        if (!button) refuse(node, 'Use an Arcade multiplayer direction or A or B button.');
        return button;
    }

    function multiplayerState (node) {
        const match = /^MultiplayerState\.(score|life)$/.exec(name(node));
        if (!match) refuse(node, 'Use the built-in multiplayer score or life state.');
        return match[1];
    }

    function playerSprite (form, scope) {
        const [player] = call(form, 1);
        const stored = ts.isIdentifier(player) && scope.get(player.text);
        if (stored?.rootScene) return `game_mp_root_player_sprite(${stored.symbol})`;
        return `game_mp_player_sprite(${readPlayer(player, scope)})`;
    }

    const localSpriteRef = (node, scope) => {
        const local = namespaceBinding(node, scope) ?? (ts.isIdentifier(node) && scope.get(node.text));
        return local?.type === SPRITE_REFERENCE ? local.symbol : local?.ref;
    };
    const resolveSprite = ref => `game_resolve_sprite(${ref}, __FILE__, __LINE__)`;
    const namedSprite = (node, message, optional = false, scope = globals) => {
        if (isPlayerSpriteLookup(node)) {
            const ref = playerSprite(node, scope);
            return optional ? `game_optional_sprite(${ref})` : `game_resolve_sprite(${ref}, __FILE__, __LINE__)`;
        }
        const local = listItem(node, scope, SPRITE_REFERENCE)?.code ?? localSpriteRef(node, scope);
        if (local) return optional ? `game_optional_sprite(${local})` : resolveSprite(local);
        const slot = ts.isIdentifier(node) ? (optional ? optionalSpriteSlot(node.text) : spriteSlot(node.text)) : undefined;
        if (slot === undefined) refuse(node, message);
        return slot;
    };
    function nullableSpriteSlot (argument, message, scope) {
        const sprite = unwrapHandler(argument);
        const pending = ts.isIdentifier(sprite) && !scope.has(sprite.text) && pendingSprites.has(sprite.text);
        return pending || sprite.kind === ts.SyntaxKind.NullKeyword ? -1 : namedSprite(sprite, message, true, scope);
    }
    const createSprite = (initializer, actor, scope) => {
        if (!isSpriteInitializer(initializer)) refuse(initializer, 'Expected an Arcade sprite or projectile initializer.');
        const api = name(initializer.expression);
        const arity = initializer.arguments.length;
        const managed = !actor || actor.managed;
        const slot = managed ? undefined : actor.slot;
        const source = sourceLocation(initializer.getStart(file));
        const location = managed ? [JSON.stringify(source.filename), source.line] : [];
        const bind = actor?.managed ? actor.slot + ' = ' : '';
        if (api === 'textsprite.create') {
            requireArcadeText(initializer);
            const [value, bg, fg] = call(initializer, Math.max(1, Math.min(3, arity)));
            const text = textSpriteArgument(value, scope);
            const kind = spriteKinds.get('SpriteKind.Text');
            const invoke = orderedIntegers([bg, fg], scope, args => managed ?
                `${bind}game_spawn_text_sprite(${[text.code, ...args, kind, ...location].join(', ')})` :
                `game_create_text_sprite(${[slot, text.code, ...args, kind].join(', ')})`, [0, 1]) + ';';
            return text.setup ? body([text.setup, invoke]) : invoke;
        }
        if (api === 'statusbars.create') {
            const [width, height, kind] = call(initializer, 3);
            return bind + orderedIntegers([width, height, kind], scope, args => managed ?
                `game_spawn_status(${[...args, smoothStatusByDefault, ...location].join(', ')})` :
                `game_create_status(${[slot, ...args, smoothStatusByDefault].join(', ')})`) + ';';
        }
        if (isSdkSpriteConstructor(api)) {
            const [image] = call(initializer, 1);
            return imageCall(image, 'game_spawn_sdk_sprite', undefined, invoke => bind + invoke(location), scope);
        }
        if (api === 'sprites.create' && arity >= 1 && arity <= 2) {
            const [image, kind] = call(initializer, arity);
            const value = kind ? integerExpression(kind, scope) : -1;
            return imageCall(image, managed ? 'game_spawn_sprite' : 'game_sprite', slot, invoke => bind + invoke([value, ...location]), scope);
        }
        let image, vx, vy, from, customKind;
        if (api === 'sprites.createProjectileFromSide') {
            [image, vx, vy] = call(initializer, 3);
        } else if (api === 'sprites.createProjectileFromSprite') {
            [image, from, vx, vy] = call(initializer, 4);
        } else if (api === 'sprites.createProjectile' && arity >= 3 && arity <= 5) {
            [image, vx, vy, customKind, from] = call(initializer, arity);
        } else {
            refuse(initializer, 'Use an image and the documented optional kind or projectile arguments.');
        }
        const origin = from && from.kind !== ts.SyntaxKind.NullKeyword ?
            namedSprite(from, 'Launch a projectile from a named Arcade sprite.', true, scope) : -1;
        return imageCall(image, managed ? 'game_spawn_projectile' : 'game_projectile', slot, invoke => {
            const nodes = [vx, vy, customKind];
            const emit = ([x, y, kind]) => invoke([kind, x, y, origin, ...location]);
            if (![vx, vy].some(node => coordinateOperand(node, scope))) {
                return bind + orderedIntegers(nodes, scope, emit, [0, 0, 1]);
            }
            return bind + sequence(nodes, [
                {type: 'real', code: coordinateExpression(vx, scope)},
                {type: 'real', code: coordinateExpression(vy, scope)},
                {type: 'number', code: customKind ? integerExpression(customKind, scope) : 1}
            ], emit);
        }, scope);
    };
    let fixedSpriteSlots = 0;
    const spriteBindings = [];
    const spriteBindingRoots = [];
    function absentSprite (node, scope) {
        if (!node) return null;
        node = unwrapHandler(node);
        if (node.kind === ts.SyntaxKind.NullKeyword) return 'ARCADE_NULL_SPRITE';
        if (values.undefinedValue(node, scope) && !reserved.has('undefined') && !functions.has('undefined')) {
            return '(struct arcade_sprite_ref){0}';
        }
        return null;
    }
    // A second top-level name starts with the object that the first one holds now.
    function startupSpriteAlias (node) {
        const source = node && unwrapHandler(node);
        if (!source || !ts.isIdentifier(source)) return null;
        if (pendingSprites.has(source.text)) return 'ARCADE_NULL_SPRITE';
        return sprites.has(source.text) ? spriteArgument(source, globals) : null;
    }
    const declareSprite = (statement, key, initializer, mutable, requiresReference) => {
        // Extra names use the existing spawned pool and generation checks.
        const managed = requiresReference || fixedSpriteSlots >= fixedSpriteCapacity;
        const slot = managed ? 'arcade_sprite_binding_' + spriteBindings.length : fixedSpriteSlots++;
        const actor = {slot, mutable, managed};
        if (managed) {
            spriteBindings.push(`static struct arcade_sprite_ref ${slot};`);
            spriteBindingRoots.push(`&${slot}`);
        }
        // Initializer arguments still resolve the previous values and bindings.
        const absent = absentSprite(initializer, globals);
        const reference = absent ?? startupSpriteAlias(initializer) ??
            (isPlayerSpriteLookup(initializer) ? playerSprite(initializer, globals) : null);
        const create = reference ? `${actor.slot} = ${reference};` :
            initializer && createSprite(initializer, actor, globals);
        sprites.set(key, actor);
        if (create) start.push(located(statement, create));
    };
    // APIs that consume a Sprite may have their own distinct missing-value contract.
    function escapesMissingSprite (key) {
        return containsOperation(file, node => {
            if (!ts.isIdentifier(node) || node.text !== key) return false;
            let operand = node;
            while (ts.isParenthesizedExpression(operand.parent)) operand = operand.parent;
            const parent = operand.parent;
            if (ts.isVariableDeclaration(parent) && parent.name === node) return false;
            if (ts.isPropertyAccessExpression(parent)) return false;
            if (ts.isPrefixUnaryExpression(parent) && parent.operator === ts.SyntaxKind.ExclamationToken) return false;
            if (ts.isConditionalExpression(parent) && parent.condition === operand) return false;
            if ((ts.isIfStatement(parent) || ts.isWhileStatement(parent) || ts.isDoStatement(parent)) &&
                    parent.expression === operand) return false;
            if (!ts.isBinaryExpression(parent)) return true;
            const operator = parent.operatorToken.getText(file);
            return !(['==', '===', '!=', '!=='].includes(operator) ||
                parent.left === operand && operator === '=');
        });
    }
    const rebindSprite = (operation, actor, scope) => {
        if (!actor.mutable) refuse(operation.left, 'A const sprite binding cannot be reassigned.');
        if (operation.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
            refuse(operation, 'Assign sprites and null using =.');
        }
        const assigned = unwrapHandler(operation.right);
        const absent = absentSprite(assigned, scope);
        if (actor.managed && absent) {
            if (assigned.kind !== ts.SyntaxKind.NullKeyword && escapesMissingSprite(operation.left.text)) {
                refuse(assigned, 'Use an undefined Sprite binding only in comparisons, conditions, property access, or assignment targets.');
            }
            return `${actor.slot} = ${absent};`;
        }
        if (actor.managed && !isSpriteInitializer(assigned)) return `${actor.slot} = ${spriteArgument(assigned, scope)};`;
        return createSprite(operation.right, actor, scope);
    };
    function assignNamespaceSprite (operation, scope) {
        if (!ts.isBinaryExpression(operation)) return null;
        const binding = namespaceBinding(operation.left, scope);
        if (binding?.type !== SPRITE_REFERENCE) return null;
        if (operation.operatorToken.kind !== ts.SyntaxKind.EqualsToken) refuse(operation, 'Assign sprites and null using =.');
        return assignSpriteReference(binding.symbol, operation.right, scope);
    }
    function assignSpriteReference (symbol, node, scope) {
        const right = unwrapHandler(node);
        if (!isSpriteInitializer(right)) return `${symbol} = ${absentSprite(right, scope) ?? spriteArgument(right, scope)};`;
        if (inSpriteCallback && !canCreateInCallback(right)) refuse(right, 'This sprite creation is outside the callback subset.');
        return createSprite(right, {managed: true, slot: symbol}, scope);
    }
    const declareSpriteKinds = (namespace, status = false) => {
        const owner = status ? 'StatusBarKind' : 'SpriteKind';
        const kinds = status ? statusKinds : spriteKinds;
        for (const statement of namespace.body.statements) {
            if (ts.isEmptyStatement(statement)) continue;
            if (!ts.isVariableStatement(statement) || statement.modifiers?.length !== 1 ||
                statement.modifiers[0].kind !== ts.SyntaxKind.ExportKeyword ||
                !(statement.declarationList.flags & ts.NodeFlags.Const)) {
                refuse(statement, 'Declare custom sprite kinds as exported const values.');
            }
            for (const declaration of statement.declarationList.declarations) {
                const initializer = declaration.initializer;
                if (!ts.isIdentifier(declaration.name) ||
                    (declaration.type && declaration.type.kind !== ts.SyntaxKind.NumberKeyword) ||
                    !initializer || !ts.isCallExpression(initializer) || name(initializer.expression) !== owner + '.create') {
                    refuse(declaration, `Initialize each custom kind with ${owner}.create().`);
                }
                call(initializer, 0);
                const kind = owner + '.' + declaration.name.text;
                if (kinds.has(kind)) refuse(declaration.name, 'Declare a unique Arcade sprite kind.');
                kinds.set(kind, status ? nextStatusKind++ : nextKind++);
            }
        }
    };
    const resolvedSpriteSlot = actor => !actor?.managed ? actor?.slot :
        `game_resolve_sprite(${actor.slot}, __FILE__, __LINE__)`;
    const spriteSlot = key => callbackSprites.get(key) ?? resolvedSpriteSlot(sprites.get(key));
    const optionalSpriteSlot = key => {
        const actor = sprites.get(key);
        return actor?.managed && !callbackSprites.has(key) ? `game_optional_sprite(${actor.slot})` : spriteSlot(key);
    };
    const createsSprite = id => [id, ...reachableProcedures(id)].some(reached =>
        containsOperation(functions.get(reached).definition.body, isSpriteInitializer));
    const spriteResultCall = node => node && ts.isCallExpression(node) &&
        functions.get(procedureId(node))?.resultType === SPRITE_REFERENCE;
    function statusAnchorRef (node, scope) {
        if (!ts.isCallExpression(node) || node.questionDotToken || !ts.isPropertyAccessExpression(node.expression) ||
                node.expression.questionDotToken || node.expression.name.text !== 'spriteAttachedTo') return null;
        const status = spriteMember(node.expression, scope);
        if (!status?.status) return null;
        call(node, 0);
        return `game_status_anchor(${status.slot})`;
    }
    const managedSpriteRef = (node, scope) => {
        if (spriteResultCall(node)) {
            const procedure = functions.get(procedureId(node));
            if (inSpriteCallback && !inDeferredOverlap && tileWaits && createsSprite(procedure.id)) {
                refuse(node, 'Use an Arcade Sprite result that creates no sprite in a callback while tile callbacks can wait.');
            }
            const {nodes, args} = procedureArguments(node, procedure, scope);
            return invokeProcedure(node, procedure, nodes, args);
        }
        if (isPlayerSpriteLookup(node)) return playerSprite(node, scope);
        const anchor = statusAnchorRef(node, scope);
        if (anchor) return anchor;
        if (node.kind === ts.SyntaxKind.NullKeyword) return 'ARCADE_NULL_SPRITE';
        const local = listItem(node, scope, SPRITE_REFERENCE)?.code ?? localSpriteRef(node, scope);
        if (local) return local;
        const actor = ts.isIdentifier(node) && sprites.get(node.text);
        return actor?.managed && !callbackSprites.has(node.text) ? actor.slot : null;
    };
    function isSceneCamera (node, scope) {
        while (node && ts.isParenthesizedExpression(node)) node = node.expression;
        if (!node || !ts.isPropertyAccessExpression(node) || node.questionDotToken ||
            node.name.text !== 'camera' || scope.has('game') || functions.has('game.currentScene')) return false;
        const scene = node.expression;
        return ts.isCallExpression(scene) && !scene.questionDotToken && !scene.typeArguments &&
            scene.arguments.length === 0 && ts.isPropertyAccessExpression(scene.expression) &&
            !scene.expression.questionDotToken && name(scene.expression) === 'game.currentScene';
    }

    function cameraMember (node, scope) {
        if (!ts.isPropertyAccessExpression(node) || node.questionDotToken || !isSceneCamera(node.expression, scope)) return null;
        const properties = {x: 'X', y: 'Y', left: 'LEFT', right: 'RIGHT', top: 'TOP', bottom: 'BOTTOM',
            offsetX: 'LEFT', offsetY: 'TOP', drawOffsetX: 'DRAW_LEFT', drawOffsetY: 'DRAW_TOP'};
        if (!Object.hasOwn(properties, node.name.text)) {
            refuse(node, 'Read Arcade camera coordinates and offsets without retaining the camera object.');
        }
        return {type: 'number', code: 'arcade_checked_number(game_camera_stored_property(ARCADE_CAMERA_' +
            properties[node.name.text] + '), __FILE__, __LINE__)'};
    }

    function isSceneKindIndex (node) {
        return ts.isPropertyAccessExpression(node) && !node.questionDotToken &&
            node.name.text === 'spritesByKind' && ts.isCallExpression(node.expression) &&
            !node.expression.questionDotToken && !node.expression.typeArguments &&
            !node.expression.arguments.length && name(node.expression.expression) === 'game.currentScene';
    }

    function indexedSpriteSetCall (node) {
        const member = node.expression;
        if (!node.questionDotToken && ts.isPropertyAccessExpression(member) && !member.questionDotToken &&
            member.name.text === 'sprites' && ts.isElementAccessExpression(member.expression) &&
            !member.expression.questionDotToken) return member.expression;
        return null;
    }

    function indexedSpriteSet (node, scope, snapshot) {
        if (!ts.isElementAccessExpression(node) || node.questionDotToken) return null;
        const table = node.expression;
        const binding = ts.isIdentifier(table) && scope.get(table.text);
        const index = binding?.type === SCENE_KIND_INDEX ? binding.symbol :
            isSceneKindIndex(table) ? 'game_scene_kind_index()' : null;
        if (!index) return null;
        const key = node.argumentExpression;
        return sequence([table, key], [{type: SCENE_KIND_INDEX, code: index},
            {type: 'number', code: integerExpression(key, scope)}], ([scene, kind]) => snapshot ?
            `game_snapshot_sprite_kind(${scene}, ${kind}, __FILE__, __LINE__)` :
            `game_has_sprite_kind(${scene}, ${kind})`);
    }

    function isTileSelection (node, scope) {
        return ts.isCallExpression(node) && name(node.expression) === 'tiles.getTilesByType' &&
            !scope.has('tiles') && !functions.has('tiles.getTilesByType');
    }

    function isLegacyTileSelection (node, scope) {
        return usesColorCodedTilemap && ts.isCallExpression(node) &&
            name(node.expression) === 'scene.getTilesByType' && !scope.has('scene') &&
            !functions.has('scene.getTilesByType');
    }

    function listExpression (node, scope) {
        if (ts.isParenthesizedExpression(node)) return listExpression(node.expression, scope);
        if (ts.isArrayLiteralExpression(node) && node.elements.length &&
            node.elements.every(item => item.kind === ts.SyntaxKind.TrueKeyword || item.kind === ts.SyntaxKind.FalseKeyword)) {
            return listLiteral(node, scope, BOOLEAN_LIST);
        }
        if (ts.isArrayLiteralExpression(node) && node.elements.length &&
            node.elements.every(item => isDialogString(item, scope))) return listLiteral(node, scope, TEXT_LIST);
        if (ts.isArrayLiteralExpression(node) && node.elements.length &&
            node.elements.every(item => hasImageValue(item, scope))) return listLiteral(node, scope, IMAGE_LIST);
        if (ts.isArrayLiteralExpression(node) && node.elements.length &&
            node.elements.every(item => bufferOperand(item, scope))) return listLiteral(node, scope, BUFFER_LIST);
        if (ts.isArrayLiteralExpression(node) && node.elements.length &&
            node.elements.every(item => tilemapDataValue(item, scope))) return listLiteral(node, scope, TILEMAP_LIST);
        if (ts.isArrayLiteralExpression(node) && node.elements.length &&
            node.elements.every(item => isSpriteInitializer(item) || spriteIdentity(item, scope))) return listLiteral(node, scope, SPRITE_LIST);
        const binding = namespaceBinding(node, scope) ?? (ts.isIdentifier(node) && scope.get(node.text));
        if (binding && LIST_ELEMENTS.has(binding.type)) return {type: binding.type, code: binding.symbol};
        if (isLegacyTileSelection(node, scope)) {
            const [color] = call(node, 1);
            return {type: LEGACY_TILE_LIST,
                code: `game_legacy_tiles_of_type(${integerExpression(color, scope)}, __FILE__, __LINE__)`};
        }
        if (isTileSelection(node, scope)) {
            const [image] = call(node, 1);
            return {type: TILE_LOCATION_LIST,
                code: `game_tiles_of_type(${imageReference(image, 32, scope)}, __FILE__, __LINE__)`};
        }
        const row = listItem(node, scope, null, true);
        if (row) return row;
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
            node.expression.name.text === 'slice' && !node.expression.questionDotToken) {
            const list = listExpression(node.expression.expression, scope);
            if (list) return listSlice(node, list, scope);
        }
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
            ['filter', 'map'].includes(node.expression.name.text) && !node.expression.questionDotToken) {
            let scopes = listQueryExpressions.get(node);
            if (scopes?.has(scope)) return scopes.get(scope);
            const list = listExpression(node.expression.expression, scope);
            if (list) {
                if (!scopes) {
                    scopes = new WeakMap();
                    listQueryExpressions.set(node, scopes);
                }
                const filter = listQuery(node, list, scope);
                // Type probes and emission can lower the same expression in one scope.
                scopes.set(scope, filter);
                return filter;
            }
        }
        if (ts.isCallExpression(node)) {
            const set = indexedSpriteSetCall(node);
            const snapshot = set && indexedSpriteSet(set, scope, true);
            if (snapshot) {
                call(node, 0);
                return {type: SPRITE_LIST, code: snapshot};
            }
            const procedure = functions.get(procedureId(node));
            if (procedure && LIST_ELEMENTS.has(procedure.resultType)) {
                const {nodes, args} = procedureArguments(node, procedure, scope);
                return {type: procedure.resultType, code: invokeProcedure(node, procedure, nodes, args)};
            }
        }
        if (ts.isCallExpression(node) && name(node.expression) === 'spriteutils.getSpritesWithin' &&
            usesSpriteUtil && !scope.has('spriteutils') && !functions.has('spriteutils.getSpritesWithin')) {
            const nodes = call(node, 3);
            const [kind, distance, center] = nodes;
            const operands = [{type: 'number', code: integerExpression(kind, scope)},
                {type: 'real', code: coordinateExpression(distance, scope)},
                {type: SPRITE_REFERENCE, code: spriteArgument(center, scope)}];
            return {type: SPRITE_LIST, code: sequence(nodes, operands, args =>
                `game_sprites_within(${args.join(', ')}, __FILE__, __LINE__)`)};
        }
        if (ts.isCallExpression(node) && name(node.expression) === 'sprites.allOfKind' &&
            !functions.has('sprites.allOfKind') && !scope.has('sprites')) {
            const [kind] = call(node, 1);
            const code = `game_sprites_of_kind(${integerExpression(kind, scope)}, __FILE__, __LINE__)`;
            return {type: SPRITE_LIST, code};
        }
        return null;
    }

    function listItemSource (node, scope) {
        if (ts.isParenthesizedExpression(node)) return listItemSource(node.expression, scope);
        if (ts.isElementAccessExpression(node) && !node.questionDotToken) {
            const literal = unwrapHandler(node.expression);
            const numeric = item => ts.isNumericLiteral(item) || ts.isIdentifier(item) && scope.get(item.text)?.type === 'number' ||
                ts.isBinaryExpression(item) && [ts.SyntaxKind.PlusToken, ts.SyntaxKind.MinusToken, ts.SyntaxKind.AsteriskToken]
                    .includes(item.operatorToken.kind) && numeric(item.left) && numeric(item.right);
            const numbers = ts.isArrayLiteralExpression(literal) && literal.elements.length > 0 && literal.elements.every(numeric);
            const list = numbers ? listLiteral(literal, scope, NUMBER_LIST) : listExpression(node.expression, scope);
            if (list) return {node, list, target: node.expression, index: node.argumentExpression};
        }
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
            ['shift', 'pop', '_pickRandom', 'removeAt'].includes(node.expression.name.text) && !node.expression.questionDotToken) {
            const target = node.expression.expression;
            const list = listExpression(target, scope);
            if (node.expression.name.text === 'removeAt') {
                if (![TILE_LOCATION_LIST, SPRITE_LIST].includes(list?.type)) return null;
                const [index] = call(node, 1);
                return {node, list, target, index, remove: true};
            }
            if (list) return {node, list, target, take: node.expression.name.text};
        }
        return null;
    }

    function listItem (node, scope, expectedType, wantList = false) {
        const source = listItemSource(node, scope);
        if (!source) return null;
        const {list, target, index} = source;
        const {type, field, kind} = LIST_ELEMENTS.get(list.type);
        if (wantList ? !LIST_ELEMENTS.has(type) : expectedType && type !== expectedType) return null;
        if (!index) {
            call(source.node, 0);
            const effect = source.take === '_pickRandom' ? listPickRandom(list) :
                source.take === 'pop' ? listPop(list) : listShift(list, list.type === TILE_LOCATION_LIST);
            const code = list.type === TEXT_LIST ? effect : effect + '.' + field;
            return kind === 'BOOLEAN' ? {type, code: `(${code} == ARCADE_BOOLEAN_TRUE)`, booleanCell: code} : {type, code};
        }
        // An image list has no item at a fractional index.
        const fractional = list.type === IMAGE_LIST && !source.remove && coordinateOperand(index, scope);
        const code = sequence([target, index], [list, {type: 'number', code: fractional ?
            `arcade_list_index(${coordinateExpression(index, scope)})` : integerExpression(index, scope)}],
            ([receiver, offset]) => source.remove ?
                `game_list_remove_at(${receiver}, ${offset}, __FILE__, __LINE__).${field}` :
                readListItem(list.type, receiver, offset, field));
        if (kind === 'BOOLEAN') return {type, code: `(${code} == ARCADE_BOOLEAN_TRUE)`, booleanCell: code};
        return {type, code, numericListItem: type === 'number' || type === 'real', booleanRow: kind === 'BOOLEAN_ROWS'};
    }

    function numericListOrderingOperand (node, scope) {
        const item = listItemSource(node, scope);
        if (!item?.index || ![NUMBER_LIST, REAL_LIST].includes(item.list.type)) return null;
        const {list, target, index} = item;
        return {type: 'real', code: sequence([target, index],
            [list, {type: 'number', code: integerExpression(index, scope)}], ([receiver, offset]) =>
                `game_list_number_for_ordering(${receiver}, ${offset}, __FILE__, __LINE__)`)};
    }

    function readListItem (listType, receiver, offset, field) {
        const parameters = `${receiver}, ${offset}, __FILE__, __LINE__`;
        if (listType === IMAGE_LIST) return `game_list_image_at(${parameters})`;
        if (listType === TEXT_LIST) return `game_list_text_at(${parameters})`;
        if (listType === TILEMAP_LIST) return `game_list_tilemap_at(${parameters})`;
        return `game_list_get(${parameters}).${field}`;
    }

    function listValue (node, scope, type) {
        if (type === SPRITE_REFERENCE) return {type, code: spriteArgument(node, scope)};
        const empty = type === IMAGE_REFERENCE && values.emptyImage(node, scope) ||
            LIST_ELEMENTS.has(type) && node.kind === ts.SyntaxKind.NullKeyword && 'NULL';
        return {type, code: empty || values.requireType(node, values.expression(node, scope, type), type)};
    }
    function listElementValue (node, scope, {type, kind}) {
        if (kind !== 'BOOLEAN') return listValue(node, scope, type);
        if (ts.isIdentifier(node) && node.text === 'undefined' && !scope.has('undefined') &&
                !namespaceBinding(node, scope)) return {type: 'number', code: 'ARCADE_BOOLEAN_MISSING'};
        const value = values.expression(node, scope, 'boolean');
        return {type: 'number', code: value.booleanCell ??
            `((${values.requireType(node, value, 'boolean')}) ? ARCADE_BOOLEAN_TRUE : ARCADE_BOOLEAN_FALSE)`};
    }
    const packListValue = (field, code) => `(struct arcade_list_item){.${field} = ${code}}`;

    function listLiteral (node, scope, listType) {
        const element = LIST_ELEMENTS.get(listType);
        const {field} = element;
        const entries = node.elements.map(item => listElementValue(item, scope, element));
        const kind = element.kind ?? (field === 'list' ? 'ROWS' : field.toUpperCase());
        const inlineType = {NUMBER: 'int32_t', REAL: 'double', BOOLEAN: 'uint8_t', TEXT: 'struct arcade_text_value'}[kind];
        const code = sequence(node.elements, entries, items => {
            const storage = inlineType ?
                `(${inlineType}[]) {${items.join(', ')}}` :
                '(struct arcade_list_item[]) {' + items.map(item => `{.${field} = ${item}}`).join(', ') + '}';
            return `game_create_list(ARCADE_LIST_${kind}, ${items.length}, ${items.length ? storage : 'NULL'}, __FILE__, __LINE__)`;
        });
        return {type: listType, code};
    }

    function listPickRandom (list, allowEmpty = list.type !== NUMBER_LIST && list.type !== REAL_LIST) {
        const pick = list.type === TEXT_LIST ? 'game_list_text_pick_random' : 'game_list_pick_random';
        return `${pick}(${list.code}, ${allowEmpty}, __FILE__, __LINE__)`;
    }

    // An empty pop gives undefined. A numeric cell cannot store that, so its value read stops instead.
    function listPop (list, allowEmpty = list.type !== NUMBER_LIST && list.type !== REAL_LIST) {
        return list.type === TEXT_LIST ? `game_list_text_pop(${list.code}, __FILE__, __LINE__)` :
            `game_list_pop(${list.code}, ${allowEmpty}, __FILE__, __LINE__)`;
    }

    function listShift (list, allowEmpty) {
        const shift = list.type === TEXT_LIST ? 'game_list_text_shift' : 'game_list_shift';
        return `${shift}(${list.code}, ${allowEmpty}, __FILE__, __LINE__)`;
    }

    function bufferOperand (node, scope) {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        const binding = namespaceBinding(node, scope) ?? (ts.isIdentifier(node) && scope.get(node.text));
        if (binding?.type === BUFFER_REFERENCE) return {type: BUFFER_REFERENCE, code: binding.symbol};
        const item = listItem(node, scope, BUFFER_REFERENCE);
        if (item) return item;
        if (ts.isCallExpression(node) &&
            (BUFFER_CONSTRUCTORS.has(name(node.expression)) || functions.get(procedureId(node))?.resultType === BUFFER_REFERENCE)) {
            const value = values.expression(node, scope);
            if (value.type === BUFFER_REFERENCE) return value;
        }
        return null;
    }

    function bufferItem (node, scope, value = null) {
        if (!ts.isElementAccessExpression(node) || node.questionDotToken) return null;
        const buffer = bufferOperand(node.expression, scope);
        if (!buffer) return null;
        const index = node.argumentExpression;
        const nodes = [node.expression, index];
        const args = [buffer, {type: 'number', code: integerExpression(index, scope)}];
        if (value) {
            nodes.push(value);
            args.push({type: 'number', code: integerExpression(value, scope)});
        }
        return sequence(nodes, args, ordered =>
            `game_buffer_${value ? 'set' : 'get'}(game_checked_buffer(${ordered[0]}, __FILE__, __LINE__), ${ordered.slice(1).join(', ')})`);
    }

    function listAssignment (operation, scope) {
        if (!ts.isBinaryExpression(operation) || !ts.isElementAccessExpression(operation.left)) return null;
        const writeBuffer = bufferItem(operation.left, scope, operation.right);
        if (writeBuffer) {
            if (operation.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
                refuse(operation, 'Assign an Arcade Buffer byte with =.');
            }
            return writeBuffer + ';';
        }
        const source = listItemSource(operation.left, scope);
        if (!source) return null;
        if (operation.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
            refuse(operation, 'Assign an Arcade list element with =.');
        }
        const {list, target, index} = source;
        const element = LIST_ELEMENTS.get(list.type);
        const {field} = element;
        const args = [list, {type: 'number', code: integerExpression(index, scope)}, listElementValue(operation.right, scope, element)];
        return sequence([target, index, operation.right], args, ([receiver, offset, value]) =>
            list.type === TEXT_LIST ? `game_list_text_set(${receiver}, ${offset}, ${value}, __FILE__, __LINE__)` :
                `game_list_set(${receiver}, ${offset}, ${packListValue(field, value)}, __FILE__, __LINE__)`) + ';';
    }

    function listIndexOf (form, list, scope) {
        const [item, from] = call(form, form.arguments.length === 2 ? 2 : 1);
        const search = listSearchFunction(list.type);
        if (!search) refuse(form, 'Use indexOf on a numeric, text or image Arcade list.');
        const nodes = [form.expression.expression, item];
        const args = [list, listValue(item, scope, LIST_ELEMENTS.get(list.type).type)];
        if (from) {
            nodes.push(from);
            args.push(listValue(from, scope, 'number'));
        }
        const code = sequence(nodes, args, ([receiver, value, start = '0']) =>
            `${search}(${receiver}, ${value}, ${start}, __FILE__, __LINE__)`);
        return {type: 'number', code};
    }

    function listSlice (form, list, scope) {
        const range = call(form, Math.min(form.arguments.length, 2));
        const code = sequence([form.expression.expression, ...range],
            [list, ...range.map(node => ({type: 'number', code: integerExpression(node, scope)}))],
            ([receiver, start = '0', end = 'INT32_MAX']) =>
                `game_list_slice(${receiver}, ${start}, ${end}, __FILE__, __LINE__)`);
        return {type: list.type, code};
    }

    // filter, map, some and every call their callback for each item, in a C function of their own.
    function listQuery (form, list, scope) {
        const method = form.expression.name.text;
        const {type, field, annotation, kind} = LIST_ELEMENTS.get(list.type);
        const [argument] = call(form, 1);
        const callback = unwrapHandler(argument);
        const only = ts.isArrowFunction(callback) || ts.isFunctionExpression(callback) ? callback.body : null;
        const result = only && ts.isBlock(only) ? only.statements.length === 1 && ts.isReturnStatement(only.statements[0]) &&
            only.statements[0].expression : only;
        if (!result || !callback.parameters.length || callback.parameters.length > 2 || callback.modifiers || callback.typeParameters) {
            refuse(callback, `Use an Arcade ${type === SPRITE_REFERENCE ? 'Sprite ' : ''}list ${method} callback with one or two parameters and one result expression.`);
        }
        const queryScope = new Map(globals);
        const names = new Set();
        for (const [at, parameter] of callback.parameters.entries()) {
            const expected = at ? 'number' : annotation;
            if (!ts.isIdentifier(parameter.name) || parameter.dotDotDotToken || parameter.initializer ||
                parameter.questionToken || parameter.type && parameter.type.getText(file) !== expected) {
                refuse(parameter, `Use a named ${expected} parameter for the Arcade list ${method} callback.`);
            }
            const id = parameter.name.text;
            names.add(id);
            queryScope.set(id, {name: id, type: at ? 'number' : type, symbol: at ? 'index' : 'item', mutable: false});
        }
        const nodes = [form.expression.expression], args = [list];
        const fields = ['struct arcade_list *source'];
        const capture = (node, hidden) => {
            if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) {
                hidden = new Set([...hidden, ...node.parameters.map(parameter => parameter.name.getText(file))]);
            }
            if (ts.isIdentifier(node) && isIntervalIdentifier(node) && !hidden.has(node.text) && !names.has(node.text)) {
                if (callbackSprites.has(node.text) || contact?.name === node.text) {
                    refuse(node, 'Pass collision participants through a named Arcade procedure before searching a list.');
                }
                const value = scope.get(node.text);
                if (value && value !== globals.get(node.text)) {
                    names.add(node.text);
                    const symbol = 'captured_' + fields.length;
                    const captured = value.type === 'sprite' ? SPRITE_REFERENCE : value.type;
                    if (!values.cType(captured)) refuse(node, 'Capture a typed Arcade value in the list callback.');
                    nodes.push(node);
                    args.push(listValue(node, scope, captured));
                    fields.push(`${values.cType(captured)} ${symbol}`);
                    queryScope.set(node.text, {...value, type: captured, symbol, state: false, mutable: false});
                }
            }
            ts.forEachChild(node, child => capture(child, hidden));
        };
        capture(result, new Set());
        const symbol = 'arcade_list_query_' + listQueries.length;
        const entry = {};
        listQueries.push(entry);
        let resultType = 'boolean', step, start = '', end = `return ${method === 'every'};`;
        if (method === 'map') {
            const mapped = values.expression(result, queryScope);
            const [target, element] = [...LIST_ELEMENTS].find(([, item]) => item.type === mapped.type) ?? [];
            if (!element || element.kind === 'BOOLEAN' || mapped.type === 'text') {
                refuse(result, 'Map an Arcade list to numbers, sprites, images or lists.');
            }
            resultType = target;
            step = `game_list_push(result, ${packListValue(element.field, mapped.code)}, __FILE__, __LINE__);`;
            start = createEmpty(element);
            end = 'return result;';
        } else {
            const holds = booleanValue(result, queryScope);
            if (method === 'filter') {
                if (kind === 'BOOLEAN' || type === 'text') refuse(form, 'Filter an Arcade list of numbers, sprites, images or lists.');
                resultType = list.type;
                step = `if (${holds}) game_list_push(result, ${packListValue(field, 'item')}, __FILE__, __LINE__);`;
                start = createEmpty(LIST_ELEMENTS.get(list.type));
                end = 'return result;';
            } else step = method === 'some' ? `if (${holds}) return true;` : `if (!(${holds})) return false;`;
        }
        const signature = `static ${values.cType(resultType)} ${symbol}(${fields.join(', ')})`;
        entry.prototype = signature + ';';
        entry.definition = `${signature} {
    if (!source) {
        fprintf(stderr, "%s:%d: Search an initialized Arcade ${type === SPRITE_REFERENCE ? 'Sprite ' : ''}list.\\n", __FILE__, __LINE__);
        exit(EXIT_FAILURE);
    }
    ${start}
    const int32_t length = game_list_length(source);
    for (int32_t index = 0; index < length && index < game_list_length(source); index++) {
        arcade_loop_step(arcade_loop_budget, arcade_loop_budget == &arcade_startup_loop_budget, __FILE__, __LINE__);
        ${values.cType(type)} item = ${readListItem(list.type, 'source', 'index', field)}${kind === 'BOOLEAN' ? ' == ARCADE_BOOLEAN_TRUE' : ''};
        (void)item;
        ${step}
    }
    ${end}
}`;
        return {type: resultType, code: sequence(nodes, args, ordered => `${symbol}(${ordered.join(', ')})`)};
    }

    function createEmpty ({field, kind}) {
        return `struct arcade_list *result = game_create_list(ARCADE_LIST_${kind ?? (field === 'list' ? 'ROWS' : field.toUpperCase())}, 0, NULL, __FILE__, __LINE__);`;
    }

    function listForEach (form, list, parentScope) {
        const [callback] = call(form, 1);
        const {type, field, annotation, kind} = LIST_ELEMENTS.get(list.type);
        if (LIST_ELEMENTS.has(type) || !syncCallback(callback, callback.parameters?.length, false, true) ||
            callback.parameters.length > 2) {
            refuse(callback, 'Use a synchronous Arcade list forEach callback block.');
        }
        const scope = new Map(parentScope);
        const site = spriteLocalCount++;
        const source = `arcade_each_list_${site}`;
        const index = `arcade_each_index_${site}`;
        const length = `arcade_each_length_${site}`;
        const item = `arcade_each_item_${site}`;
        const position = `arcade_each_position_${site}`;
        const end = `arcade_each_return_${site}`;
        const load = type === SPRITE_REFERENCE ? `${index} < game_list_length(${source}) ?
    game_list_get(${source}, ${index}, __FILE__, __LINE__).sprite : (struct arcade_sprite_ref){0}` :
            readListItem(list.type, source, index, field) + (kind === 'BOOLEAN' ? ' == ARCADE_BOOLEAN_TRUE' : '');
        const loads = [];
        for (const [at, parameter] of callback.parameters.entries()) {
            const expected = at ? 'number' : annotation;
            if (!ts.isIdentifier(parameter.name) || parameter.dotDotDotToken || parameter.questionToken ||
                parameter.initializer || parameter.modifiers || (parameter.type && parameter.type.getText(file) !== expected) ||
                reserved.has(parameter.name.text)) {
                refuse(parameter, `Use a named ${expected} parameter for the Arcade list forEach callback.`);
            }
            const symbol = at ? position : item;
            const itemType = at ? 'number' : type;
            scope.set(parameter.name.text, {name: parameter.name.text, type: itemType, symbol, mutable: true,
                ...(itemType === SPRITE_REFERENCE && {spriteParameter: parameter})});
            loads.push(`${values.cType(itemType)} ${symbol} = ${at ? index : load};`, `(void)${symbol};`);
        }
        const previous = procedureReturn;
        procedureReturn = {type: null, exit: `goto ${end};`};
        let effects;
        try {
            effects = statements(callback.body, scope, true);
        } finally {
            procedureReturn = previous;
        }
        const loop = body([
            located(form, loopStep),
            ...loads,
            ...effects,
            ...(effects.some(effect => effect.includes(`goto ${end};`)) ? [`${end}:;`] : [])
        ]);
        return body([
            `struct arcade_list *${source} = ${list.code};`,
            `if (!${source}) {
    fprintf(stderr, "%s:%d: Iterate an initialized Arcade ${type === SPRITE_REFERENCE ? 'Sprite ' : ''}list.\\n", __FILE__, __LINE__);
    exit(EXIT_FAILURE);
}`,
            `const int32_t ${length} = game_list_length(${source});`,
            `for (int32_t ${index} = 0; ${index} < ${length}; ${index}++) ${loop}`
        ]);
    }

    function listMethod (form, scope) {
        const method = form.expression;
        if (!ts.isPropertyAccessExpression(method)) return null;
        const list = listExpression(method.expression, scope);
        if (!list) return null;
        if (method.questionDotToken) refuse(method, 'Update an Arcade list directly.');
        if (method.name.text === 'forEach') return listForEach(form, list, scope);
        if (method.name.text === 'indexOf') return '(void)' + listIndexOf(form, list, scope).code + ';';
        if (method.name.text === 'shift') {
            call(form, 0);
            return '(void)' + listShift(list, true) + ';';
        }
        if (method.name.text === '_pickRandom') {
            call(form, 0);
            return '(void)' + listPickRandom(list, true) + ';';
        }
        const insertion = method.name.text === 'insertAt';
        const prepend = method.name.text === 'unshift';
        if (insertion || prepend) {
            const args = call(form, insertion ? 2 : 1);
            const [index, item] = insertion ? args : [null, args[0]];
            const element = LIST_ELEMENTS.get(list.type);
            const nodes = [method.expression, ...(insertion ? [index] : []), item];
            const operands = [list, ...(insertion ? [{type: 'number', code: integerExpression(index, scope)}] : []),
                listElementValue(item, scope, element)];
            return sequence(nodes, operands, ordered => {
                const [target, offset, value] = insertion ? ordered : [ordered[0], '0', ordered[1]];
                if (list.type === TEXT_LIST) {
                    return `game_list_text_insert_at(${target}, ${offset}, ${value}, __FILE__, __LINE__)`;
                }
                return `game_list_insert_at(${target}, ${offset}, ${packListValue(element.field, value)}, __FILE__, __LINE__)`;
            }) + ';';
        }
        if (method.name.text === 'pop') {
            call(form, 0);
            return '(void)' + listPop(list, true) + ';';
        }
        if (method.name.text === 'splice') {
            const range = call(form, 2);
            return sequence([method.expression, ...range],
                [list, ...range.map(node => ({type: 'number', code: integerExpression(node, scope)}))],
                args => `game_list_splice(${args.join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        if (method.name.text === 'reverse') {
            call(form, 0);
            return `game_list_reverse(${list.code}, __FILE__, __LINE__);`;
        }
        if (method.name.text === 'removeAt') {
            const [index] = call(form, 1);
            const checked = [NUMBER_LIST, REAL_LIST, TILE_LOCATION_LIST, SPRITE_LIST].includes(list.type);
            return sequence([method.expression, index], [list, {type: 'number', code: integerExpression(index, scope)}],
                args => checked ? `game_list_remove_at(${args.join(', ')}, __FILE__, __LINE__)` :
                    `game_list_splice(${args.join(', ')}, 1, __FILE__, __LINE__)`) + ';';
        }
        if (method.name.text !== 'push') refuse(method, 'Use a supported method to update an Arcade list.');
        const [item] = call(form, 1);
        const element = LIST_ELEMENTS.get(list.type);
        return sequence([method.expression, item], [list, listElementValue(item, scope, element)], ([target, value]) =>
            list.type === TEXT_LIST ? `game_list_text_push(${target}, ${value}, __FILE__, __LINE__)` :
                `game_list_push(${target}, ${packListValue(element.field, value)}, __FILE__, __LINE__)`) + ';';
    }

    function spriteIdentity (node, scope) {
        if (ts.isParenthesizedExpression(node)) return spriteIdentity(node.expression, scope);
        const state = namespaceBinding(node, scope);
        if (state) return state.type === SPRITE_REFERENCE ? state.symbol : null;
        if (!ts.isIdentifier(node) && !ts.isElementAccessExpression(node) && !isPlayerSpriteLookup(node)) return null;
        const binding = ts.isIdentifier(node) ? scope.get(node.text) : null;
        if (binding) {
            if (binding.type === SPRITE_REFERENCE || binding.ref) return localSpriteRef(node, scope);
            if (binding.type === 'sprite' || binding.type === 'status') return `game_capture_sprite(${binding.symbol})`;
            return null;
        }
        const ref = managedSpriteRef(node, scope);
        if (ref) return ref;
        const slot = ts.isIdentifier(node) ? spriteSlot(node.text) : undefined;
        return slot === undefined ? null : `game_capture_sprite(${slot})`;
    }

    // A nested creation is one C expression, so it cannot use the statement form's local pixel array.
    function createdSpriteRef (node, scope) {
        if (!isSpriteInitializer(node)) return null;
        const arity = node.arguments.length;
        if (name(node.expression) !== 'sprites.create' || arity < 1 || arity > 2) {
            refuse(node, 'Assign this Arcade sprite to a variable before using it as a value.');
        }
        if (!canCreateInCallback(node)) refuse(node, 'This sprite creation is outside the callback subset.');
        const [image, kind] = call(node, arity);
        return sequence([image, kind], [
            {type: IMAGE_REFERENCE, code: imageReference(image, MAX_SPRITE_IMAGE, scope)},
            {type: 'number', code: kind ? integerExpression(kind, scope) : -1}
        ], args => `game_spawn_sprite_image(${args.join(', ')}, __FILE__, __LINE__)`);
    }

    function createdSpriteSlot (node, scope) {
        const ref = createdSpriteRef(unwrapHandler(node), scope);
        return ref && `game_resolve_sprite(${ref}, __FILE__, __LINE__)`;
    }

    function spriteArgument (node, scope) {
        if (ts.isParenthesizedExpression(node)) return spriteArgument(node.expression, scope);
        const ref = managedSpriteRef(node, scope) ?? createdSpriteRef(node, scope);
        if (ref) return ref;
        const slot = namedSprite(node, 'Pass a named Arcade Sprite to this procedure.', false, scope);
        return `game_capture_sprite(${slot})`;
    }
    const destroySprite = (key, allowNull) => {
        const actor = sprites.get(key);
        return actor?.managed && !callbackSprites.has(key) ?
            `game_destroy_ref(${actor.slot}, ${allowNull}, __FILE__, __LINE__);` : `game_destroy(${spriteSlot(key)});`;
    };
    const statusLookup = (node, scope) => {
        const [kind, actor] = call(node, 2);
        return `game_find_status(${integerExpression(kind, scope)}, ${namedSprite(actor, 'Find a status bar on a named Arcade sprite.', false, scope)})`;
    };
    const spriteMember = (node, scope) => {
        if (!ts.isPropertyAccessExpression(node) || node.questionDotToken) return null;
        const member = node.name.text;
        if (isStatusLookup(node.expression)) return {
            slot: `game_resolve_sprite(${statusLookup(node.expression, scope)}, __FILE__, __LINE__)`, member, status: true
        };
        if (isPlayerSpriteLookup(node.expression)) return {
            slot: `game_resolve_sprite(${playerSprite(node.expression, scope)}, __FILE__, __LINE__)`, member, status: false
        };
        const item = listItem(node.expression, scope, SPRITE_REFERENCE)?.code;
        if (item) return {slot: resolveSprite(item), member, status: false, local: true};
        const state = namespaceBinding(node.expression, scope);
        if (state?.type === SPRITE_REFERENCE) return {slot: resolveSprite(state.symbol), member, status: false, local: true};
        if (!ts.isIdentifier(node.expression)) return null;
        const key = node.expression.text;
        const local = scope.get(key);
        if (local?.type === SPRITE_REFERENCE) return {slot: resolveSprite(local.symbol), member, status: false, local: true};
        if (local && ['status', 'sprite'].includes(local.type)) return {slot: local.symbol, member, status: local.type === 'status', local: true};
        const slot = spriteSlot(key);
        const status = callbackSprites.has(key) ? statusCallbackNames.has(key) : statusBindingNames.has(key);
        return slot === undefined ? null : {slot, member, key, status};
    };
    const isLegacyTile = (form, scope) => {
        if (ts.isParenthesizedExpression(form)) return isLegacyTile(form.expression, scope);
        if (ts.isIdentifier(form)) return scope.get(form.text)?.type === LEGACY_TILE_LOCATION;
        if (listItemSource(form, scope)?.list.type === LEGACY_TILE_LIST) return true;
        if (!ts.isCallExpression(form)) return false;
        return (usesColorCodedTilemap && name(form.expression) === 'scene.getTile' &&
            !scope.has('scene') && !functions.has('scene.getTile')) ||
            functions.get(procedureId(form))?.resultType === LEGACY_TILE_LOCATION;
    };
    const legacyTileValue = (form, scope) =>
        values.requireType(form, values.expression(form, scope, LEGACY_TILE_LOCATION), LEGACY_TILE_LOCATION);
    const tileLocation = (form, scope) => values.requireType(form, values.expression(form, scope), TILE_LOCATION);
    const isLocation = (form, scope) => {
        if (ts.isParenthesizedExpression(form)) return isLocation(form.expression, scope);
        if (ts.isIdentifier(form)) return form.text === contact?.name || scope.get(form.text)?.type === TILE_LOCATION;
        if (listItemSource(form, scope)?.list.type === TILE_LOCATION_LIST) return true;
        if (!ts.isCallExpression(form)) return false;
        return functions.get(procedureId(form))?.resultType === TILE_LOCATION ||
            ['tiles.getTileLocation', 'tiles.getRandomTileByType', 'tiles.locationOfSprite'].includes(name(form.expression)) ||
            (ts.isPropertyAccessExpression(form.expression) && ['tilemapLocation', 'getNeighboringLocation'].includes(form.expression.name.text));
    };
    const imageRowsReference = rows => {
        const pixels = rows.map(row => Array.from(row, paletteIndex));
        const key = JSON.stringify(pixels);
        let image = emittedImages.get(key);
        if (!image) {
            const symbol = `arcade_tile_${emittedImages.size}`;
            const data = pixels.map(row => row.join(', ')).join(',\n    ');
            image = {
                symbol,
                declarations: [
                    `static const unsigned char ${symbol}_pixels[] = {\n    ${data}\n};`,
                    `static const struct arcade_image ${symbol} = {${rows[0].length}, ${rows.length}, ${symbol}_pixels};`
                ]
            };
            emittedImages.set(key, image);
        }
        return '&' + image.symbol;
    };
    const constantImage = (node, scope) => {
        if (isPackedImage(node)) return !scope.has('image');
        if (ts.isTaggedTemplateExpression(node)) return isImageInitializer(node);
        const key = imageAssetName(node);
        if (!key || scope.has(key.split('.')[0]) || namespaceBinding(node, scope)) return false;
        const namespace = ts.isIdentifier(node) && namespaceOf(node);
        return (namespace && imageAssets.has(namespace + '.' + key)) || imageAssets.has(key) || isSdkImage(key);
    };
    const authoredImageValue = (node, materialize = false) => {
        if (isEmptyImageTemplate(node)) return '&arcade_null_image';
        const seed = imageReference(node, MAX_SPRITE_IMAGE);
        if (!usesMutableImageAssets && !materialize && !mutableBackdrop(node)) return seed;
        const identity = authoredImageIdentity(node);
        const clone = `game_clone_image(${seed}, __FILE__, __LINE__)`;
        if (!imageAssets.has(identity)) return clone;
        if (!sourceImageBindings.has(identity)) {
            sourceImageBindings.set(identity, 'arcade_source_image_' + sourceImageBindings.size);
        }
        const symbol = sourceImageBindings.get(identity);
        return `(${symbol} ? ${symbol} : (${symbol} = ${clone}))`;
    };
    const namedActionAnimation = (node, scope) => ts.isIdentifier(node) && !scope.has(node.text) ?
        actionAnimations.get(node.text) : undefined;
    const actionAnimationBinding = (node, scope) => namedActionAnimation(node, scope)?.symbol;
    const nullActionAnimation = 'ARCADE_LEGACY_ANIMATION_LIMIT';
    function actionAnimationValue (node, scope) {
        if (!node || node.kind === ts.SyntaxKind.NullKeyword) return nullActionAnimation;
        if (isActionAnimation(node)) {
            const [action, interval] = call(node, 2);
            return sequence([action, interval], [
                {type: 'number', code: integerExpression(action, scope)},
                wideLiteral(interval) || {type: 'number', code: integerExpression(interval, scope)}
            ], args =>
                'game_create_action_animation(' + args.join(', ') + ', __FILE__, __LINE__)');
        }
        const symbol = actionAnimationBinding(unwrapHandler(node), scope);
        if (!symbol) refuse(node, 'Assign null, createAnimation, or a named Arcade action animation.');
        return symbol;
    }
    function assignActionAnimation (form, scope) {
        if (!ts.isBinaryExpression(form)) return null;
        const binding = namedActionAnimation(form.left, scope);
        if (!binding) return null;
        if (!binding.mutable || form.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
            refuse(form, 'Assign a mutable Arcade action animation with =.');
        }
        return binding.symbol + ' = ' + actionAnimationValue(form.right, scope) + ';';
    }
    const actionAnimationMember = (node, scope) => ts.isPropertyAccessExpression(node) ?
        actionAnimationBinding(node.expression, scope) : undefined;
    const hasImageValue = (node, scope) => {
        if (ts.isParenthesizedExpression(node)) return hasImageValue(node.expression, scope);
        if (isSpriteImageMember(node) && spriteMember(node, scope)) return true;
        if (namespaceBinding(node, scope)?.type === IMAGE_REFERENCE ||
            ts.isIdentifier(node) && scope.get(node.text)?.type === IMAGE_REFERENCE) return true;
        const list = listItemSource(node, scope);
        if (list && LIST_ELEMENTS.get(list.list.type).type === IMAGE_REFERENCE) return true;
        if (ts.isCallExpression(node)) {
            const member = node.expression;
            return constantImage(node, scope) || name(member) === 'image.create' ||
                TILE_IMAGE_CALLS.has(name(member)) && !scope.has('tiles') && !functions.has(name(member)) ||
                (name(member) === 'scene.backgroundImage' && !scope.has('scene') && !functions.has('scene.backgroundImage')) ||
                functions.get(procedureId(node))?.resultType === IMAGE_REFERENCE ||
                ts.isPropertyAccessExpression(member) && IMAGE_COPIES.has(member.name.text) && hasImageValue(member.expression, scope) ||
                actionAnimationMember(member, scope) !== undefined && member.name.text === 'getImage';
        }
        if (ts.isConditionalExpression(node)) return hasImageValue(node.whenTrue, scope) || hasImageValue(node.whenFalse, scope);
        if (ts.isBinaryExpression(node) && [ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken].includes(node.operatorToken.kind)) {
            return hasImageValue(node.left, scope) || hasImageValue(node.right, scope);
        }
        return constantImage(node, scope);
    };
    const checkedImage = (node, scope, maxWidth = MAX_SPRITE_IMAGE, maxHeight = maxWidth) =>
        `arcade_checked_image(${values.requireType(node, values.expression(node, scope, IMAGE_REFERENCE), IMAGE_REFERENCE)}, ${maxWidth}, ${maxHeight}, __FILE__, __LINE__)`;
    const imageReference = (node, maxSize = 32, scope = null) =>
        scope && hasImageValue(node, scope) && !constantImage(node, scope) ?
            checkedImage(node, scope, maxSize) : imageRowsReference(literalImage(node, maxSize, maxSize));
    const projectAnimation = node => {
        if (!ts.isNoSubstitutionTemplateLiteral(node.template)) refuse(node, 'Expected a literal Arcade project animation name.');
        const key = node.template.text.trim();
        const lookup = assetLookup(node);
        let resource;
        try {
            resource = lookup.animation(key);
        } catch (error) {
            refuse(node, `Invalid Arcade project animation “${key}”. ${error.message}`);
        }
        if (!resource) refuse(node, `Unknown Arcade project animation “${key}”.`);
        if (resource.width > MAX_ANIMATION_FRAME || resource.height > MAX_ANIMATION_FRAME) {
            refuse(node, `Expected Arcade animation frames up to ${MAX_ANIMATION_FRAME} × ${MAX_ANIMATION_FRAME} pixels.`);
        }
        return resource;
    };
    const emitAnimation = frames => {
        const symbol = `arcade_animation_${animationFrames.length}`;
        animationFrames.push(`static const struct arcade_image *const ${symbol}[] = {${frames.join(', ')}};`);
        return {symbol, count: frames.length};
    };
    const animationReference = node => {
        const resource = isProjectAnimation(node) ? projectAnimation(node) :
            ts.isIdentifier(node) ? namedAnimations.get(node.text) : null;
        if (resource) {
            if (!emittedAnimations.has(resource)) {
                emittedAnimations.set(resource, emitAnimation(resource.frames.map(({pixels}) =>
                    imageRowsReference(indexedRows({width: resource.width, height: resource.height, pixels})))));
            }
            return emittedAnimations.get(resource);
        }
        if (!ts.isArrayLiteralExpression(node) || !node.elements.length || node.elements.length > 32) {
            refuse(node, 'Expected a literal array of 1 through 32 Arcade image frames or a project animation.');
        }
        return emitAnimation(node.elements.map(image => imageReference(image, MAX_ANIMATION_FRAME)));
    };
    function isSpriteTileLocation (node, scope) {
        const form = unwrapHandler(node);
        if (!ts.isCallExpression(form) || form.questionDotToken || form.typeArguments) return false;
        const api = name(form.expression);
        return (api === 'tiles.locationOfSprite' && !scope.has('tiles') && !functions.has(api)) ||
            spriteMember(form.expression, scope)?.member === 'tilemapLocation';
    }

    // Locations keep "col" as the old name of "column".
    function locationField (node) {
        return node.name.text === 'col' ? 'column' : node.name.text;
    }

    function preciseTileAxis (node, scope) {
        return !node.questionDotToken && ['column', 'row'].includes(locationField(node)) &&
            name(node.expression) !== contact?.name && isLocation(node.expression, scope) &&
            !isSpriteTileLocation(node.expression, scope);
    }

    function isRealListRead (node, scope) {
        return listItemSource(node, scope)?.list.type === REAL_LIST;
    }

    function isRealVariable (node, scope) {
        return (namespaceBinding(node, scope) ?? (ts.isIdentifier(node) && scope.get(node.text)))?.type === 'real';
    }

    function coordinateOperand (node, scope) {
        if (ts.isParenthesizedExpression(node) || isAnyAssertion(ts, node)) return coordinateOperand(node.expression, scope);
        if (ts.isNumericLiteral(node)) return !Number.isInteger(Number(node.text));
        if (isRealListRead(node, scope)) return true;
        if (isRealVariable(node, scope)) return true;
        if (ts.isIdentifier(node)) return false;
        if (values.isUpdate(node)) return isRealVariable(node.operand, scope);
        if (ts.isPropertyAccessExpression(node)) {
            const target = spriteMember(node, scope);
            return isMathPi(node, scope) || preciseTileAxis(node, scope) || realSpriteMember(target?.member) ||
                (target?.status && ['value', 'max'].includes(target.member));
        }
        if (motionMath(node, scope) || realProcedureCall(node, scope) || isScrollOffsetCall(node, scope)) return true;
        if (ts.isConditionalExpression(node)) {
            return coordinateOperand(node.whenTrue, scope) || coordinateOperand(node.whenFalse, scope);
        }
        if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken) {
            return coordinateOperand(node.operand, scope);
        }
        if (!ts.isBinaryExpression(node)) return false;
        if (isDialogConcatenation(node, scope)) return false;
        const operator = name(node.operatorToken);
        return operator === '/' || operator === '**' || (operator === '||' || COORDINATE_ARITHMETIC.has(operator)) &&
            (coordinateOperand(node.left, scope) || coordinateOperand(node.right, scope));
    }

    function isMathPi (node, scope) {
        return !node.questionDotToken && node.name.text === 'PI' && ts.isIdentifier(node.expression) &&
            node.expression.text === 'Math' && !scope.has('Math') && !namespaceBinding(node, scope);
    }

    function motionMath (node, scope) {
        if (!ts.isCallExpression(node)) return null;
        const api = name(node.expression);
        if (scope.has(api.split('.')[0])) return null;
        const math = motionCalls.get(api);
        if (!math || functions.has(api)) return null;
        if (math.alwaysReal || node.arguments.some(argument => coordinateOperand(argument, scope))) return math;
        return null;
    }

    function realProcedureCall (node, scope) {
        return ts.isCallExpression(node) && !(ts.isIdentifier(node.expression) && scope.has(node.expression.text)) &&
            functions.get(procedureId(node))?.resultType === 'real';
    }

    function readsMotionValue (node, scope) {
        if (isRealListRead(node, scope)) return true;
        if (isScrollOffsetCall(node, scope)) return true;
        if (ts.isParenthesizedExpression(node) || isAnyAssertion(ts, node)) return readsMotionValue(node.expression, scope);
        if (isRealVariable(node, scope)) return true;
        if (ts.isIdentifier(node)) return false;
        if (values.isUpdate(node)) return isRealVariable(node.operand, scope);
        if (ts.isPropertyAccessExpression(node)) {
            const target = spriteMember(node, scope);
            return isMathPi(node, scope) || preciseTileAxis(node, scope) || realSpriteMember(target?.member) ||
                (target?.status && ['value', 'max'].includes(target.member));
        }
        if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken) {
            return readsMotionValue(node.operand, scope);
        }
        if (ts.isBinaryExpression(node)) {
            if ([ts.SyntaxKind.BarBarToken, ts.SyntaxKind.AsteriskAsteriskToken, ts.SyntaxKind.SlashToken].includes(node.operatorToken.kind)) {
                return coordinateOperand(node, scope);
            }
            if (!isDialogConcatenation(node, scope) && COORDINATE_ARITHMETIC.has(name(node.operatorToken))) {
                return readsMotionValue(node.left, scope) || readsMotionValue(node.right, scope);
            }
        }
        return Boolean(motionMath(node, scope) || realProcedureCall(node, scope));
    }

    function shimInteger (node, scope) {
        return coordinateOperand(node, scope) ?
            `game_to_int32(${coordinateExpression(node, scope)})` : integerExpression(node, scope);
    }

    function coordinateExpression (node, scope) {
        if (isScrollOffsetCall(node, scope)) return scrollOffset(node, scope);
        // A rounded number inside fractional arithmetic can exceed 32 bits or be NaN.
        const rounding = ts.isCallExpression(node) && /^Math\.(floor|ceil)$/.exec(name(node.expression))?.[1];
        if (rounding && !scope.has('Math') && !functions.has(name(node.expression)) && node.arguments.length === 1 &&
            coordinateOperand(node.arguments[0], scope)) {
            return `${rounding}(${coordinateExpression(node.arguments[0], scope)})`;
        }
        if (!coordinateOperand(node, scope)) return `(double)(${integerExpression(node, scope)})`;
        if (isRealListRead(node, scope)) return listItem(node, scope, 'real').code;
        if (isRealVariable(node, scope) || values.isUpdate(node) || realProcedureCall(node, scope)) {
            return values.requireType(node, values.expression(node, scope), 'real');
        }
        if (ts.isConditionalExpression(node)) {
            const test = booleanCondition(node.condition, scope);
            const yes = coordinateExpression(node.whenTrue, scope);
            const no = coordinateExpression(node.whenFalse, scope);
            return `((${test}) ? (${yes}) : (${no}))`;
        }
        const math = motionMath(node, scope);
        if (math) {
            const nodes = call(node, math.optional ? node.arguments.length : math.arity);
            if (math.prefix) {
                if (nodes.length > math.arity) refuse(node, `Expected up to ${math.arity} arguments.`);
                const step = nodes.length ? coordinateExpression(nodes[0], scope) : '100.0';
                return `${math.functionName}(${math.prefix}${step})`;
            }
            if (math.sprites) {
                const args = nodes.map(sprite => ({type: SPRITE_REFERENCE, code: spriteArgument(sprite, scope)}));
                return sequence(nodes, args, ordered => `${math.functionName}(${ordered.join(', ')}, __FILE__, __LINE__)`);
            }
            return orderedCoordinates(nodes, scope, args => `${math.functionName}(${args.join(', ')})`);
        }
        if (ts.isParenthesizedExpression(node) || isAnyAssertion(ts, node)) return coordinateExpression(node.expression, scope);
        if (ts.isNumericLiteral(node)) {
            const literal = Number(node.text);
            if (!Number.isFinite(literal)) refuse(node, 'Expected a finite Arcade number.');
            return String(literal);
        }
        if (ts.isPrefixUnaryExpression(node)) return `-(${coordinateExpression(node.operand, scope)})`;
        if (ts.isPropertyAccessExpression(node)) {
            if (isMathPi(node, scope)) return '3.141592653589793';
            if (preciseTileAxis(node, scope)) {
                return `game_tile_location_axis(${tileLocation(node.expression, scope)}, ${locationField(node) === 'column'}, __FILE__, __LINE__)`;
            }
            const {slot, member, status} = spriteMember(node, scope);
            if (status && ['value', 'max'].includes(member)) return `game_status_value(${slot}, ${member === 'max'})`;
            if (MOTION_RATES.has(member)) return `game_sprite_motion_rate(${slot}, ${member.endsWith('x')}, ${member.startsWith('f')})`;
            if (SCALE_PROPERTIES.has(member)) return `game_sprite_scale(${slot}, ${SCALE_PROPERTIES.get(member)})`;
            if (member === 'width' || member === 'height') return `game_sprite_scaled_size(${slot}, ${member === 'width'})`;
            return `game_sprite_coordinate(${slot}, ARCADE_COORD_${member.toUpperCase()})`;
        }
        const operator = name(node.operatorToken);
        if (operator === '**') {
            return orderedCoordinates([node.left, node.right], scope,
                args => `arcade_real_pow(${args.join(', ')})`);
        }
        if (operator === '||') {
            return values.numericFallback(coordinateExpression(node.left, scope), coordinateExpression(node.right, scope), 'real').code;
        }
        return orderedCoordinates([node.left, node.right], scope, ([left, right]) =>
            operator === '%' ? `fmod((${left}), (${right}))` : `((${left}) ${operator} (${right}))`);
    }

    function orderedCoordinates (nodes, scope, emit) {
        return sequence(nodes, nodes.map(node => ({type: 'real', code: coordinateExpression(node, scope)})), emit);
    }

    function movementSpeeds (nodes, scope, emit) {
        if (!nodes.some(node => node && coordinateOperand(node, scope))) return orderedIntegers(nodes, scope, emit, [100, 100]);
        return sequence(nodes, nodes.map(node => ({type: 'real', code: node ? coordinateExpression(node, scope) : '100.0'})), emit);
    }

    function coordinateCall (form, scope, integerCall, preciseCall) {
        const nodes = call(form, 2);
        return nodes.some(node => coordinateOperand(node, scope)) ?
            orderedCoordinates(nodes, scope, preciseCall) : orderedIntegers(nodes, scope, integerCall);
    }

    function tilemapDataValue (node, scope) {
        node = unwrapHandler(node);
        const binding = namespaceBinding(node, scope) ?? (ts.isIdentifier(node) ? scope.get(node.text) : null);
        if (binding) return binding.type === TILEMAP_DATA ? binding.symbol : null;
        const map = ts.isIdentifier(node) ? tilemaps.get(node.text) : null;
        if (map) {
            map.used = true;
            return `&${map.symbol}`;
        }
        if (isTilemapLiteral(node)) return copyTilemap(node);
        return listItem(node, scope, TILEMAP_DATA)?.code ?? null;
    }
    const requiredTilemap = map => map.startsWith('&') ? map : `game_require_tilemap(${map}, __FILE__, __LINE__)`;

    const spriteDataKeys = new Map();
    function spriteDataKey (node) {
        if (!ts.isStringLiteralLike(node) || (node.text && (node.text in Object.prototype || node.text.length > 64))) {
            refuse(node, 'Use an Arcade Sprite Data key literal of at most 64 characters outside the object prototype.');
        }
        if (!node.text) return -1;
        if (!spriteDataKeys.has(node.text)) {
            const capacity = Number(hostHeader.match(/^#define ARCADE_SPRITE_DATA_KEYS (\d+)$/m)[1]);
            if (spriteDataKeys.size === capacity) refuse(node, `Use at most ${capacity} distinct Arcade Sprite Data keys.`);
            spriteDataKeys.set(node.text, spriteDataKeys.size);
        }
        return spriteDataKeys.get(node.text);
    }
    const spriteDataOwner = (node, scope) => ts.isPropertyAccessExpression(node) && !node.questionDotToken &&
        node.name.text === 'data' ? spriteIdentity(node.expression, scope) : null;
    function spriteDataItem (node, scope) {
        if (!ts.isElementAccessExpression(node) || node.questionDotToken) return null;
        const owner = spriteDataOwner(node.expression, scope);
        if (!owner) return null;
        // The extension ignores an empty key, but a plain object stores it.
        if (ts.isStringLiteralLike(node.argumentExpression) && !node.argumentExpression.text) {
            refuse(node.argumentExpression, 'Name each Arcade sprite data item.');
        }
        return {owner: `game_required_sprite(${owner}, __FILE__, __LINE__)`, key: spriteDataKey(node.argumentExpression)};
    }
    // Every sprite has a data object. An item that was never set is false.
    function spriteDataCondition (node, scope) {
        const item = spriteDataItem(node, scope);
        if (item) return `(game_sprite_data_read(${item.owner}, ${item.key}, true, __FILE__, __LINE__) != 0)`;
        const owner = spriteDataOwner(node, scope);
        return owner && `(game_required_sprite(${owner}, __FILE__, __LINE__).generation != 0)`;
    }
    function assignSpriteData (operation, scope) {
        if (!ts.isBinaryExpression(operation)) return null;
        const item = spriteDataItem(operation.left, scope);
        if (!item) return null;
        if (operation.operatorToken.kind !== ts.SyntaxKind.EqualsToken) refuse(operation, 'Assign Arcade sprite data with =.');
        const value = values.expression(operation.right, scope);
        if (!['boolean', 'number', 'text'].includes(value.type)) {
            refuse(operation.right, 'Store an integer, Boolean or text in Arcade sprite data.');
        }
        return sequence([operation.left, operation.right], [{type: SPRITE_REFERENCE, code: item.owner}, value], ([owner, data]) =>
            value.type === 'text' ? `game_sprite_data_write_string(${owner}, ${item.key}, ${data}, __FILE__, __LINE__)` :
                `game_sprite_data_write(${owner}, ${item.key}, ${data}, ${value.type === 'boolean' ?
                    'ARCADE_DATA_BOOLEAN' : 'ARCADE_DATA_NUMBER'}, __FILE__, __LINE__)`) + ';';
    }
    function spriteDataCall (form, scope, read) {
        const api = name(form.expression);
        const operation = (/^sprites\.(readDataNumber|readDataBoolean|readDataString|setDataNumber|setDataBoolean|setDataString|changeDataNumberBy)$/).exec(api)?.[1];
        if (!operation || operation.startsWith('read') !== read || scope.has('sprites') || functions.has(api)) return null;
        if (!isArcadeSpriteDataDependency(projectDependencies?.['arcade-sprite-data'])) {
            refuse(form, 'Enable the pinned Arcade Sprite Data extension.');
        }
        const [sprite, key, value] = call(form, read ? 2 : 3);
        const index = spriteDataKey(key);
        const ref = {type: SPRITE_REFERENCE, code: spriteArgument(sprite, scope)};
        if (operation === 'readDataString') return {type: 'text',
            code: `game_sprite_data_read_string(${ref.code}, ${index}, __FILE__, __LINE__)`};
        if (operation === 'setDataString') {
            const payload = {type: 'text', code: values.requireType(value, values.expression(value, scope, 'text'), 'text')};
            return sequence([sprite, value], [ref, payload], ([actor, data]) =>
                `game_sprite_data_write_string(${actor}, ${index}, ${data}, __FILE__, __LINE__)`) + ';';
        }
        const boolean = operation.endsWith('Boolean');
        if (read) return {type: boolean ? 'boolean' : 'number',
            code: `game_sprite_data_read(${ref.code}, ${index}, ${boolean}, __FILE__, __LINE__)`};
        const payload = boolean ? {type: 'boolean', code: booleanValue(value, scope)} :
            {type: 'number', code: integerExpression(value, scope)};
        const mode = boolean ? 'ARCADE_DATA_BOOLEAN' :
            operation === 'changeDataNumberBy' ? 'ARCADE_DATA_INCREMENT' : 'ARCADE_DATA_NUMBER';
        return sequence([sprite, value], [ref, payload], ([actor, data]) =>
            `game_sprite_data_write(${actor}, ${index}, ${data}, ${mode}, __FILE__, __LINE__)`) + ';';
    }

    // A map keeps its named tile images, so reading one back gives the same object as its name does.
    function compareTileImage (form, scope) {
        if (!ts.isBinaryExpression(form) || usesMutableImageAssets) return null;
        const different = [ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken]
            .includes(form.operatorToken.kind);
        if (!different && ![ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken]
            .includes(form.operatorToken.kind)) return null;
        const readsTile = node => ts.isCallExpression(node) && !node.questionDotToken &&
            TILE_IMAGE_CALLS.has(name(node.expression)) && !scope.has('tiles') && !functions.has(name(node.expression));
        const named = node => constantImage(node, scope) && !isPackedImage(node) &&
            !(ts.isTaggedTemplateExpression(node) && name(node.tag) === 'img');
        const sides = [form.left, form.right].map(unwrapHandler);
        const tile = sides.find(readsTile), art = sides.find(named);
        if (!tile || !art) return null;
        const equal = `game_images_equal(${values.requireType(tile, values.expression(tile, scope), IMAGE_REFERENCE)}, ` +
            `${imageReference(art, 32, scope)})`;
        return {type: 'boolean', code: (different ? '!' : '') + equal};
    }

    function arcadeExpression (form, scope, expectedType) {
        const answer = promptAnswers.get(form);
        if (answer) return {type: answer.type, code: answer.symbol};
        const tileComparison = compareTileImage(form, scope);
        if (tileComparison) return tileComparison;
        if (ts.isCallExpression(form)) {
            const data = spriteDataCall(form, scope, true);
            if (data) return data;
        }
        if (!scope.has('color') && ts.isCallExpression(form) && !form.questionDotToken) {
            const api = name(form.expression);
            const colorRgb = api === 'color.rgb' && (usesColorExtension || projectDependencies?.color === '*');
            if ((colorRgb || api === 'color.__rgb' && usesColorExtension) && !functions.has(api)) {
                const args = call(form, 3);
                const operands = args.map(node => ({type: 'number', code: shimInteger(node, scope)}));
                return {type: 'number', code: sequence(args, operands, ([red, green, blue]) =>
                    `(((${red}) & 255) << 16 | ((${green}) & 255) << 8 | ((${blue}) & 255))`)};
            }
            if (usesColorExtension && (api === 'color.hexArrayToPalette' || api === 'color.currentPalette') &&
                    !functions.has(api)) {
                return {type: PALETTE_REFERENCE, code: 'game_create_palette(' + colorPaletteValue(form) + ', false)'};
            }
        }
        if (ts.isPropertyAccessExpression(form) && !form.questionDotToken) {
            const named = namedColorPalette(form, scope);
            if (named) return {type: PALETTE_REFERENCE, code: named.symbol};
            const palette = colorPaletteBinding(form.expression, scope);
            if (palette && form.name.text === 'length') {
                return {type: 'number', code: '(game_list_length(' + palette.symbol + ') / 3)'};
            }
        }
        if (ts.isCallExpression(form) && !form.questionDotToken &&
                ts.isPropertyAccessExpression(form.expression) && !form.expression.questionDotToken) {
            const palette = colorPaletteBinding(form.expression.expression, scope);
            if (palette && form.expression.name.text === 'color') {
                const [index] = call(form, 1);
                return {type: 'number', code: sequence([form.expression.expression, index], [
                    {type: PALETTE_REFERENCE, code: palette.symbol}, {type: 'number', code: integerExpression(index, scope)}
                ], args => 'game_palette_color(' + args.join(', ') + ')')};
            }
        }
        if (ts.isIdentifier(form) && scope.get(form.text)?.coordinateClosure) {
            refuse(form, 'Call this local Arcade coordinate function directly.');
        }
        if (ts.isCallExpression(form) && ts.isIdentifier(form.expression)) {
            const closure = scope.get(form.expression.text)?.coordinateClosure;
            if (closure) return callCoordinateClosure(form, closure, scope);
        }
        if (ts.isIdentifier(form)) {
            const animation = expectedType === 'boolean' && actionAnimationBinding(form, scope);
            if (animation) return {type: 'boolean', code: '(' + animation + ' != ' + nullActionAnimation + ')'};
        }
        const tilemapData = tilemapDataValue(form, scope);
        if (tilemapData) return {type: TILEMAP_DATA, code: tilemapData};
        if (ts.isPropertyAccessExpression(form) && !form.questionDotToken) {
            const map = tilemapDataValue(form.expression, scope);
            if (map) {
                const {text: field} = form.name;
                if (field === 'width' || field === 'height') return {type: 'number', code: `(${requiredTilemap(map)})->${field}`};
                if (field === 'scale') return {type: 'number', code: `game_tilemap_data_scale(${requiredTilemap(map)})`};
                refuse(form, 'Read width, height or scale from an Arcade TileMapData value.');
            }
        }
        const cameraCoordinate = cameraMember(form, scope);
        if (cameraCoordinate) return cameraCoordinate;
        if (isSceneCamera(form, scope)) refuse(form, 'Read a coordinate directly from the current Arcade camera.');
        if (isSceneKindIndex(form)) return {type: SCENE_KIND_INDEX, code: 'game_scene_kind_index()'};
        if (expectedType === 'boolean') {
            const present = indexedSpriteSet(form, scope, false);
            if (present) return {type: 'boolean', code: present};
        }
        if (isEntryPrompt(form)) {
            refuse(form, {
                'game.askForNumber': 'Use an Arcade number prompt directly in a numeric declaration, assignment or statement.',
                'game.askForString': 'Use an Arcade string prompt directly in a string declaration, assignment or statement.',
                'game.ask': 'Use an Arcade confirmation directly in a Boolean declaration, assignment or statement.'
            }[name(form.expression)]);
        }
        if (ts.isArrayLiteralExpression(form)) {
            return LIST_ELEMENTS.has(expectedType) ? listLiteral(form, scope, expectedType) : listExpression(form, scope);
        }
        if (ts.isElementAccessExpression(form) && !form.questionDotToken &&
            isTileSelection(form.expression, scope) && ts.isNumericLiteral(form.argumentExpression)) {
            const [image] = call(form.expression, 1);
            // The producer snapshots the tilemap before evaluating its index.
            // Admit literal indices without a second retained collection representation.
            const index = integer(form.argumentExpression, 0, 2147483647);
            return {type: TILE_LOCATION, code: `game_selected_tile_at(${imageReference(image, 32, scope)}, ${index})`};
        }
        const byte = bufferItem(form, scope);
        if (byte) return {type: 'number', code: byte};
        const collection = listItem(form, scope) ?? listExpression(form, scope);
        if (collection) return collection;
        if (ts.isStringLiteralLike(form) || ts.isTemplateExpression(form) || isDialogConcatenation(form, scope)) {
            return {type: 'text', code: textValue(form, scope)};
        }
        if (constantImage(form, scope)) {
            return {type: IMAGE_REFERENCE, code: authoredImageValue(form, expectedType === IMAGE_REFERENCE)};
        }
        if (ts.isBinaryExpression(form)) {
            const operator = name(form.operatorToken);
            if (operator === '|' && ts.isNumericLiteral(form.right) && Number(form.right.text) === 0) {
                return {type: 'number', code: `game_to_int32(${coordinateExpression(form.left, scope)})`};
            }
            if ((operator === '||' && coordinateOperand(form, scope)) ||
                (COORDINATE_ARITHMETIC.has(operator) && readsMotionValue(form, scope))) {
                return {type: 'real', code: coordinateExpression(form, scope)};
            }
            if (['<', '<=', '>', '>='].includes(operator)) {
                const terms = [form.left, form.right];
                const indexed = terms.map(term => numericListOrderingOperand(term, scope));
                if (indexed.some(Boolean)) {
                    const args = terms.map((term, index) => indexed[index] ??
                        {type: 'real', code: values.requireType(term, values.expression(term, scope, 'real'), 'real')});
                    return {type: 'boolean', code: sequence(terms, args, ([left, right]) =>
                        `((${left}) ${operator} (${right}))`)};
                }
            }
            const compare = COUNTDOWN_COMPARISONS.get(operator);
            if (compare === '==' || compare === '!=') {
                const left = unwrapHandler(form.left), right = unwrapHandler(form.right);
                const nullOnLeft = left.kind === ts.SyntaxKind.NullKeyword;
                const leftAnimation = nullOnLeft ? nullActionAnimation : actionAnimationBinding(left, scope);
                const rightAnimation = right.kind === ts.SyntaxKind.NullKeyword ? nullActionAnimation :
                    actionAnimationBinding(right, scope);
                if (leftAnimation && rightAnimation) {
                    return {type: 'boolean', code: '(' + leftAnimation + ' ' + compare + ' ' + rightAnimation + ')'};
                }
                const nodes = [form.left, form.right];
                const refs = nodes.map(node => spriteIdentity(node, scope));
                if (refs.some(Boolean)) {
                    const operands = nodes.map((node, index) => {
                        const ref = refs[index] || absentSprite(node, scope);
                        return {type: SPRITE_REFERENCE,
                            code: ref || values.requireType(node, values.expression(node, scope), SPRITE_REFERENCE)};
                    });
                    const strict = operator.length === 3;
                    const code = sequence(nodes, operands, ([left, right]) =>
                        `${compare === '!=' ? '!' : ''}game_same_sprite(${left}, ${right}, ${strict})`);
                    return {type: 'boolean', code};
                }
            }
            const comparison = COUNTDOWN_COMPARISONS.get(form.operatorToken.getText(file));
            if (!comparison) return null;
            const leftTimer = bareCountdown(form.left), rightTimer = bareCountdown(form.right);
            if (!leftTimer && !rightTimer) {
                const args = [form.left, form.right];
                if (!args.some(node => coordinateOperand(node, scope))) return null;
                return {type: 'boolean', code: orderedCoordinates(args, scope,
                    ([left, right]) => `((${left}) ${comparison} (${right}))`)};
            }
            const left = leftTimer ? 'game_info_countdown_ms()' : countdownMilliseconds(form.left, scope);
            const right = rightTimer ? 'game_info_countdown_ms()' : countdownMilliseconds(form.right, scope);
            return {type: 'boolean', code: sequence([form.left, form.right], [
                {type: 'real', code: left}, {type: 'real', code: right}
            ], ([a, b]) => `((${a}) ${comparison} (${b}))`)};
        }
        if (ts.isIdentifier(form)) {
            if (scope.get(form.text)?.type === 'player') refuse(form, 'Use the player as a multiplayer API argument.');
            return form.text === contact?.name ? {type: TILE_LOCATION,
                code: `(struct arcade_tile_location){${contact.prefix}_column, ${contact.prefix}_row, true}`} : null;
        }
        if (ts.isPropertyAccessExpression(form)) {
            if (isMathPi(form, scope)) return {type: 'real', code: coordinateExpression(form, scope)};
            if (!form.questionDotToken && hasImageValue(form.expression, scope)) {
                if (['width', 'height'].includes(form.name.text)) {
                    return {type: 'number', code: `${checkedImage(form.expression, scope)}->${form.name.text}`};
                }
                refuse(form, 'Read width, height or pixels from a read-only Arcade image.');
            }
            if (!form.questionDotToken && contact && name(form.expression) === contact.name) {
                if (['column', 'row'].includes(locationField(form))) {
                    return {type: 'number', code: `${contact.prefix}_${locationField(form)}`};
                }
                if (!['x', 'y'].includes(form.name.text)) refuse(form, `Use column or row, or x or y to read the ${contact.kind} location.`);
            }
            if (!form.questionDotToken && isLegacyTile(form.expression, scope)) {
                const field = ['x', 'y', 'tileSet'].indexOf(form.name.text);
                if (field < 0) refuse(form, 'Read x, y or tileSet from a color-coded Arcade tile.');
                return {type: 'number', code:
                    `game_legacy_tile_field(${legacyTileValue(form.expression, scope)}, ${field}, __FILE__, __LINE__)`};
            }
            if (!form.questionDotToken && isLocation(form.expression, scope)) {
                const field = locationField(form);
                const edge = EDGES.has(field);
                if (!edge && !['column', 'row', 'x', 'y'].includes(field)) {
                    refuse(form, 'Read column, row, x, y, or an edge of an Arcade tile location.');
                }
                if (edge) {
                    const horizontal = field === 'left' || field === 'right';
                    const far = field === 'right' || field === 'bottom';
                    return {type: 'number', code:
                        `game_tile_location_edge(${tileLocation(form.expression, scope)}, ${horizontal}, ${far}, __FILE__, __LINE__)`};
                }
                const axis = field === 'column' || field === 'row';
                const accessor = axis ? 'game_tile_location_axis' : 'game_tile_location_pixel';
                const code = `${accessor}(${tileLocation(form.expression, scope)}, ${field === 'column' || field === 'x'}, __FILE__, __LINE__)`;
                if (axis && isSpriteTileLocation(form.expression, scope)) {
                    return {type: 'number', code: `game_to_int32(${code})`};
                }
                return {type: axis ? 'real' : 'number', code};
            }
            const screenProperty = name(form);
            const controllerConnected = /^controller\.player([1-4])\.connected$/.exec(screenProperty);
            if (controllerConnected) return {type: 'boolean', code: `game_player_connected(${controllerConnected[1]})`};
            const playerLifeVisible = /^info\.player([1-4])\.showLife$/.exec(screenProperty);
            if (playerLifeVisible) return {type: 'boolean', code: `game_player_life_visible(${playerLifeVisible[1]})`};
            const playerNumber = /^info\.player([1-4])\.number$/.exec(screenProperty);
            if (playerNumber) return {type: 'number', code: playerNumber[1]};
            const enumMember = numericEnumMember(form, scope);
            if (enumMember !== undefined) return {type: 'number', code: enumMember};
            if (spriteKinds.has(screenProperty)) return {type: 'number', code: String(spriteKinds.get(screenProperty))};
            if (statusKinds.has(screenProperty)) return {type: 'number', code: String(statusKinds.get(screenProperty))};
            if (screenProperty === 'screen.width' || screenProperty === 'screen.height') {
                return {type: 'number', code: `game_screen_dimension(${screenProperty === 'screen.width'})`};
            }
            if (form.name.text === 'length' && !form.questionDotToken && ts.isCallExpression(form.expression)) {
                const producer = name(form.expression.expression);
                if (producer === 'sprites.allOfKind') {
                    const [kind] = call(form.expression, 1);
                    return {type: 'number', code: `game_count_sprites(${integerExpression(kind, scope)})`};
                }
                if (producer === 'tiles.getTilesByType') {
                    const [image] = call(form.expression, 1);
                    return {type: 'number', code: `game_tile_count(${imageReference(image, 32, scope)})`};
                }
            }
            if (form.name.text === 'length' && !form.questionDotToken) {
                if (isDialogString(form.expression, scope)) {
                    const value = values.expression(form.expression, scope, 'text');
                    return {type: 'number', code: `game_text_length(${value.code}, __FILE__, __LINE__)`};
                }
                const buffer = bufferOperand(form.expression, scope);
                if (buffer) return {type: 'number', code: `game_list_length(game_checked_buffer(${buffer.code}, __FILE__, __LINE__))`};
                const list = listExpression(form.expression, scope);
                if (list) return {type: 'number', code: `game_list_length(${list.code})`};
            }
            const target = spriteMember(form, scope);
            if (target?.member === 'image') {
                const {filename, line} = sourceLocation(form.getStart(file));
                return {type: IMAGE_REFERENCE, code: `game_sprite_image(${target.slot}, ${JSON.stringify(filename)}, ${line})`};
            }
            if (target?.status && ['value', 'max'].includes(target.member)) {
                return {type: 'real', code: `game_status_value(${target.slot}, ${target.member === 'max'})`};
            }
            const edge = EDGES.get(target?.member);
            if (edge) return {type: 'number', code: `game_sprite_edge(${target.slot}, ${edge}, __FILE__, __LINE__)`};
            if (target?.member === 'z') return {type: 'number', code: `game_sprite_z(${target.slot})`};
            if (target?.member === 'lifespan') {
                return {type: 'number', code: `game_sprite_lifespan(${target.slot}, __FILE__, __LINE__)`};
            }
            if (target?.member === 'vx' || target?.member === 'vy') {
                return {type: 'number', code: `game_sprite_velocity(${target.slot}, ${target.member === 'vx'}, __FILE__, __LINE__)`};
            }
            if (target?.member === 'x' || target?.member === 'y') {
                return {type: 'real', code: coordinateExpression(form, scope)};
            }
            if (MOTION_RATES.has(target?.member)) {
                return {type: 'real', code: coordinateExpression(form, scope)};
            }
            if (SCALE_PROPERTIES.has(target?.member) || scalesSprites && ['width', 'height'].includes(target?.member)) {
                return {type: 'real', code: coordinateExpression(form, scope)};
            }
            if (target?.member === 'width' || target?.member === 'height') {
                return {type: 'number', code: `game_sprite_size(${target.slot}, ${target.member === 'width'})`};
            }
            return null;
        }
        if (!ts.isCallExpression(form)) return null;
        const api = name(form.expression);
        const member = form.expression;
        if (isToStringCall(ts, form) && !functions.has(procedureId(form))) {
            call(form, 0);
            return {type: 'text',
                code: `game_text_number(${coordinateExpression(member.expression, scope)}, __FILE__, __LINE__)`};
        }
        if (isCharacterCodeCall(form, scope)) {
            const [value] = call(form, 1);
            return {type: 'text',
                code: `game_text_from_char_code(${coordinateExpression(value, scope)}, __FILE__, __LINE__)`};
        }
        if (ts.isPropertyAccessExpression(member) && member.name.text === 'replaceAll' &&
            isDialogString(member.expression, scope)) {
            if (member.questionDotToken) refuse(member, 'Replace text in an Arcade string directly.');
            const nodes = [member.expression, ...call(form, 2)];
            const args = nodes.map(node => ({type: 'text',
                code: values.requireType(node, values.expression(node, scope, 'text'), 'text')}));
            return {type: 'text', code: sequence(nodes, args, ([text, needle, replacement]) =>
                `game_text_replace_all(${text}, ${needle}, ${replacement}, __FILE__, __LINE__)`)};
        }
        if (ts.isPropertyAccessExpression(member) && ['charAt', 'charCodeAt'].includes(member.name.text) &&
            isDialogString(member.expression, scope)) {
            if (member.questionDotToken) refuse(member, 'Index Arcade text directly.');
            const [index] = call(form, 1);
            const receiver = values.expression(member.expression, scope, 'text');
            const args = [receiver, {type: 'real', code: coordinateExpression(index, scope)}];
            const numeric = member.name.text === 'charCodeAt';
            const method = numeric ? 'game_text_char_code_at' : 'game_text_char_at';
            return {type: numeric ? 'number' : 'text', code: sequence([member.expression, index], args,
                ([text, offset]) => `${method}(${text}, ${offset}, __FILE__, __LINE__)`)};
        }
        if (ts.isPropertyAccessExpression(member) && member.name.text === 'compare' &&
            isDialogString(member.expression, scope)) {
            if (member.questionDotToken) refuse(member, 'Compare Arcade text directly.');
            const [argument] = call(form, 1);
            const nodes = [member.expression, argument];
            const args = nodes.map(node => ({type: 'text',
                code: values.requireType(node, values.expression(node, scope, 'text'), 'text')}));
            return {type: 'number', code: sequence(nodes, args, ([left, right]) =>
                `game_text_compare(${left}, ${right}, __FILE__, __LINE__)`)};
        }
        if (api === 'spriteutils.isDestroyed' && usesSpriteUtil && !scope.has('spriteutils') && !functions.has(api)) {
            const [target] = call(form, 1);
            return {type: 'boolean', code: `game_sprite_is_destroyed(${spriteArgument(target, scope)})`};
        }
        if (api === FOLLOWING_QUERY) {
            return {type: 'boolean', code: `game_sprite_is_following(${spriteArgument(call(form, 1)[0], scope)})`};
        }
        const keyboardKey = browserKey(api, 'isPressed', scope, form);
        if (keyboardKey !== null) {
            call(form, 0);
            return {type: 'boolean', code: 'game_browser_key_pressed(' + keyboardKey + ')'};
        }
        if (api.startsWith('browserEvents.') && !scope.has('browserEvents')) {
            const field = pointerValues.get(api.slice('browserEvents.'.length));
            if (field !== undefined) {
                if (!usesBrowserEvents) refuse(form, 'Enable the bundled browser-events dependency for pointer input.');
                call(form, 0);
                return {type: 'number', code: 'game_pointer_value(' + field + ')'};
            }
            const button = /^browserEvents\.Mouse(\w+)\.isPressed$/.exec(api);
            if (button && pointerButtons.has(button[1])) {
                if (!usesBrowserEvents) refuse(form, 'Enable the bundled browser-events dependency for pointer input.');
                call(form, 0);
                return {type: 'boolean', code: 'game_pointer_pressed(' + pointerButtons.get(button[1]) + ')'};
            }
        }
        if (api.startsWith('sprites.') && scope.has('sprites')) {
            refuse(form, 'Use a supported Arcade Sprite list operation on the local sprites value.');
        }
        if (ts.isPropertyAccessExpression(member) && member.name.text === 'indexOf') {
            const list = listExpression(member.expression, scope);
            if (list) {
                if (member.questionDotToken) refuse(member, 'Search an Arcade list directly.');
                return listIndexOf(form, list, scope);
            }
        }
        if (ts.isPropertyAccessExpression(member) && ['some', 'every'].includes(member.name.text) && !member.questionDotToken) {
            const list = listExpression(member.expression, scope);
            if (list) return listQuery(form, list, scope);
        }
        if (motionMath(form, scope) || isScrollOffsetCall(form, scope)) return {type: 'real', code: coordinateExpression(form, scope)};
        if (api === 'scroller._backgroundLayer' && usesBackgroundScroll && !scope.has('scroller') && !functions.has(api)) {
            const [layer] = call(form, 1);
            return {type: 'number', code: scrollLayer(layer, scope)};
        }
        if (usesColorCodedTilemap && api === 'scene.getTile' && !scope.has('scene') && !functions.has(api)) {
            const nodes = call(form, 2);
            return {type: LEGACY_TILE_LOCATION, code: orderedIntegers(nodes, scope,
                args => `game_legacy_tile_at(${args.join(', ')}, __FILE__, __LINE__)`)};
        }
        const bufferNamespace = BUFFER_CONSTRUCTORS.has(api) && name(member.expression);
        if (bufferNamespace && !functions.has(api) && !scope.has(bufferNamespace) && !sprites.has(bufferNamespace) &&
            !callbackSprites.has(bufferNamespace) && !namespaceBinding(member.expression, scope)) {
            const [length] = call(form, 1);
            return {type: BUFFER_REFERENCE,
                code: `game_create_buffer(${integerExpression(length, scope)}, __FILE__, __LINE__)`};
        }
        if (api === 'image.create' && !functions.has(api) && !scope.has('image') && !sprites.has('image') &&
            !callbackSprites.has('image') && !namespaceBinding(member.expression, scope) && !imageAssets.has('image')) {
            const code = orderedIntegers(call(form, 2), scope, ([width, height]) =>
                `game_create_image(${width}, ${height}, __FILE__, __LINE__)`);
            return {type: IMAGE_REFERENCE, code};
        }
        if (ts.isPropertyAccessExpression(member) && hasImageValue(member.expression, scope)) {
            if (member.questionDotToken) refuse(member, 'Access an Arcade image directly.');
            if (IMAGE_COPIES.has(member.name.text)) {
                call(form, 0);
                const image = values.requireType(member.expression, values.expression(member.expression, scope), IMAGE_REFERENCE);
                return {type: IMAGE_REFERENCE, code: `${IMAGE_COPIES.get(member.name.text)(image)}, __FILE__, __LINE__)`};
            }
            if (member.name.text === 'blit') {
                const args = call(form, 11);
                const operands = [{type: IMAGE_REFERENCE, code: checkedImage(member.expression, scope)},
                    ...args.map((node, index) => {
                        if (index === 4) return {type: IMAGE_REFERENCE, code: checkedImage(node, scope)};
                        if (index >= 9) return {type: 'boolean', code: booleanValue(node, scope)};
                        return {type: 'number', code: integerExpression(node, scope)};
                    })];
                const code = sequence([member.expression, ...args], operands, ([dst, x, y, width, height, src, ...rest]) =>
                    `game_image_blit(${[dst, src, x, y, width, height, ...rest].join(', ')}, __FILE__, __LINE__)`);
                return {type: 'boolean', code};
            }
            if (member.name.text === 'equals') {
                const [other] = call(form, 1);
                const operand = other.kind === ts.SyntaxKind.NullKeyword ? 'NULL' :
                    hasImageValue(other, scope) && !constantImage(other, scope) ?
                        values.requireType(other, values.expression(other, scope, IMAGE_REFERENCE), IMAGE_REFERENCE) :
                        imageReference(other, MAX_SPRITE_IMAGE, scope);
                return {type: 'boolean', code: sequence([member.expression, other], [
                    {type: IMAGE_REFERENCE, code: checkedImage(member.expression, scope)},
                    {type: IMAGE_REFERENCE, code: operand}
                ], args => `game_images_equal(${args.join(', ')})`)};
            }
            if (member.name.text !== 'getPixel') refuse(member, 'Use getPixel, equals, blit or clone as an Arcade image expression.');
            const [x, y] = call(form, 2);
            const code = sequence([member.expression, x, y], [
                {type: IMAGE_REFERENCE, code: checkedImage(member.expression, scope)},
                {type: 'number', code: shimInteger(x, scope)},
                {type: 'number', code: shimInteger(y, scope)}
            ], args => `arcade_image_pixel(${args.join(', ')})`);
            return {type: 'number', code};
        }
        const actionAnimation = actionAnimationMember(member, scope);
        if (actionAnimation !== undefined && ['getAction', 'getInterval', 'getImage'].includes(member.name.text)) {
            if (member.questionDotToken) refuse(member, 'Read a named Arcade action animation directly.');
            call(form, 0);
            if (member.name.text === 'getImage') {
                return {type: IMAGE_REFERENCE, code: `game_action_animation_frame(${actionAnimation}, __FILE__, __LINE__)`};
            }
            return {type: 'number', code: `game_action_animation_value(${actionAnimation}, ${member.name.text === 'getInterval'}, __FILE__, __LINE__)`};
        }
        const procedure = functions.get(procedureId(form));
        if (procedure?.resultType) {
            const {nodes, args} = procedureArguments(form, procedure, scope);
            return {type: procedure.resultType, code: invokeProcedure(form, procedure, nodes, args)};
        }
        const infoValue = INFO_VALUE_CALLS.get(api);
        if (infoValue) {
            call(form, 0);
            const [functionName, field, type] = infoValue;
            return {type, code: functionName + '(ARCADE_INFO_' + field + ')'};
        }
        if (api === 'mp.getPlayerProperty') return {type: 'number', code: String(multiplayerProperty(form, scope, true))};
        if (api === 'mp.isConnected') {
            const [player] = call(form, 1);
            return {type: 'boolean', code: `game_player_connected(${readPlayer(player, scope)})`};
        }
        if (api === 'mp.isButtonPressed') {
            const [player, button] = call(form, 2);
            return {type: 'boolean', code: `game_player_button_pressed(${readPlayer(player, scope)}, ARCADE_BUTTON_${multiplayerButton(button).toUpperCase()})`};
        }
        if (api === 'mp.getPlayerState') {
            const [player, state] = call(form, 2);
            return {type: 'number', code: `game_player_${multiplayerState(state)}(${readPlayer(player, scope)})`};
        }
        const playerNumber = /^info\.player([1-4])\.id$/.exec(api);
        if (playerNumber) {
            call(form, 0);
            return {type: 'number', code: playerNumber[1]};
        }
        const playerInfo = /^info\.player([1-4])\.(score|life|hasScore|hasLife)$/.exec(api);
        if (playerInfo) {
            call(form, 0);
            const [, player, member] = playerInfo;
            const presence = member.startsWith('has');
            const method = presence ? 'has_' + member.slice(3).toLowerCase() : member;
            return {type: presence ? 'boolean' : 'number', code: `game_player_${method}(${player})`};
        }
        if (api === 'info.highScore') {
            call(form, 0);
            return {type: 'number', code: 'game_info_best_score()'};
        }
        const infoColor = /^info\.(border|background|font)Color$/.exec(api);
        if (infoColor) {
            call(form, 0);
            return {type: 'number', code: 'game_info_get_color(ARCADE_INFO_' + infoColor[1].toUpperCase() + ')'};
        }
        if (api === 'music.tempo') {
            call(form, 0);
            return {type: 'number', code: 'game_music_tempo()'};
        }
        if (api === 'music.beat') {
            const [fraction] = call(form, form.arguments.length ? 1 : 0);
            const key = !fraction || fraction.kind === ts.SyntaxKind.NullKeyword ? 'BeatFraction.Whole' : name(fraction);
            const ratio = key.startsWith('BeatFraction.') && BEAT_FRACTIONS.get(key.slice('BeatFraction.'.length));
            if (!ratio) refuse(fraction, 'Use a named Arcade BeatFraction.');
            return {type: 'number', code: `game_music_beat(${ratio.join(', ')})`};
        }
        if (api === 'SpriteKind.create' && !scope.has('SpriteKind') && !functions.has(api)) {
            call(form, 0);
            createsKindInline = true;
            return {type: 'number', code: 'arcade_next_sprite_kind++'};
        }
        if (api === 'music.volume') {
            call(form, 0);
            return {type: 'number', code: 'game_music_volume()'};
        }
        if (api === 'info.countdown') {
            call(form, 0);
            return {type: 'number', code: 'game_info_countdown(ARCADE_EXACT, __FILE__, __LINE__)'};
        }
        const target = spriteMember(form.expression, scope);
        if (target?.member === 'kind') {
            call(form, 0);
            return {type: 'number', code: 'game_sprite_kind(' + target.slot + ')'};
        }
        if (target?.member === 'tilemapLocation') {
            call(form, 0);
            return {type: TILE_LOCATION, code: `game_sprite_tile(${target.slot})`, newLocation: true};
        }
        if (ts.isPropertyAccessExpression(form.expression) && form.expression.name.text === 'getNeighboringLocation') {
            const [direction] = call(form, 1);
            const offsets = new Map([
                ['CollisionDirection.Left', '-1, 0'], ['CollisionDirection.Top', '0, -1'],
                ['CollisionDirection.Right', '1, 0'], ['CollisionDirection.Bottom', '0, 1']
            ]);
            const offset = offsets.get(name(direction));
            if (!offset) refuse(direction, 'Use a supported Arcade CollisionDirection.');
            return {type: TILE_LOCATION, code:
                `game_neighbor_tile(${tileLocation(form.expression.expression, scope)}, ${offset}, __FILE__, __LINE__)`};
        }
        if (api === 'scene.cameraProperty' || api === 'scene.cameraLeft' || api === 'scene.cameraTop') {
            let property = api === 'scene.cameraLeft' ? 'DRAW_LEFT' : 'DRAW_TOP';
            if (api === 'scene.cameraProperty') {
                const [argument] = call(form, 1);
                const match = /^CameraProperty\.(X|Y|Left|Right|Top|Bottom)$/.exec(name(argument));
                if (!match) refuse(argument, 'Use a supported Arcade CameraProperty.');
                property = match[1].toUpperCase();
            } else {
                call(form, 0);
            }
            return {type: 'number', code: `arcade_checked_number(game_camera_property(ARCADE_CAMERA_${property}), __FILE__, __LINE__)`};
        }
        if (api === 'tiles.getRandomTileByType') {
            const [image] = call(form, 1);
            return {type: TILE_LOCATION, code: `game_random_tile(${imageReference(image, 32, scope)})`};
        }
        if (api === 'Math.idiv') {
            const nodes = call(form, 2);
            const operands = nodes.map(node => ({type: 'number', code: shimInteger(node, scope)}));
            return {type: 'number', code: sequence(nodes, operands, args => `arcade_idiv(${args.join(', ')})`)};
        }
        if (INTEGER_MATH.has(api)) {
            const [helper, arity, diagnostic] = INTEGER_MATH.get(api);
            const nodes = call(form, arity);
            return {type: 'number', code: orderedIntegers(nodes, scope, args =>
                `${helper}(${[...args, ...(diagnostic ? ['__FILE__', '__LINE__'] : [])].join(', ')})`)};
        }
        if (api === 'Math.percentChance') {
            const [percentage] = call(form, 1);
            return {type: 'boolean', code: `game_percent_chance(${coordinateExpression(percentage, scope)})`};
        }
        if (api === 'Math.constrain') {
            return {type: 'number', code: orderedIntegers(call(form, 3), scope,
                args => `arcade_constrain(${args.join(', ')})`)};
        }
        if (api === 'randint' || api === 'Math.randomRange') {
            return {type: 'number', code: orderedIntegers(call(form, 2), scope, args => `game_randint(${args.join(', ')})`)};
        }
        if (api === 'scene.screenWidth' || api === 'scene.screenHeight') {
            call(form, 0);
            return {type: 'number', code: `game_screen_dimension(${api === 'scene.screenWidth'})`};
        }
        if (api === 'scene.backgroundImage' && !scope.has('scene') && !functions.has(api)) {
            call(form, 0);
            return {type: IMAGE_REFERENCE, code: 'game_background_image(__FILE__, __LINE__)'};
        }
        if (api === 'scene.backgroundColor') {
            call(form, 0);
            return {type: 'number', code: 'game_background_color()'};
        }
        if (api === 'tiles.tileWidth' || api === 'tiles.tilemapRows' || api === 'tiles.tilemapColumns') {
            requireArcadeTilemaps(form);
            call(form, 0);
            const dimension = api === 'tiles.tileWidth' ? 'game_tilemap_width()' :
                `game_tilemap_dimension(${api === 'tiles.tilemapColumns'})`;
            return {type: 'number', code: dimension};
        }
        if (api === 'tiles.locationOfSprite' || api === 'tiles.screenCoordinateToTile') {
            requireArcadeTilemaps(form);
            const [argument] = call(form, 1);
            if (api === 'tiles.screenCoordinateToTile') {
                return {type: 'number', code: 'game_screen_coordinate_tile(' + shimInteger(argument, scope) + ')'};
            }
            const slot = namedSprite(unwrapHandler(argument), 'Read the tile location of an Arcade Sprite.', false, scope);
            return {type: TILE_LOCATION, code: 'game_sprite_tile(' + slot + ')', newLocation: true};
        }
        if (TILE_IMAGE_CALLS.has(api) && !scope.has('tiles') && !functions.has(api)) {
            const emit = location => `game_tile_image_at(${location}, __FILE__, __LINE__)`;
            if (api === 'tiles.getTileAt') {
                const fromCoordinates = args => emit(`game_tile_location(${args.join(', ')})`);
                return {type: IMAGE_REFERENCE, code: coordinateCall(form, scope, fromCoordinates, fromCoordinates)};
            }
            const [location] = call(form, 1);
            return {type: IMAGE_REFERENCE, code: emit(tileLocation(location, scope))};
        }
        if (api === 'tiles.getTileLocation') {
            const emit = args => `game_tile_location(${args.join(', ')})`;
            return {type: TILE_LOCATION, code: coordinateCall(form, scope, emit, emit), newLocation: true};
        }
        if (api === 'tiles.tileAtLocationEquals') {
            const [location, image] = call(form, 2);
            const code = sequence([location, image], [
                {type: TILE_LOCATION, code: tileLocation(location, scope)},
                {type: IMAGE_REFERENCE, code: imageReference(image, 32, scope)}
            ], args => `game_tile_equals(${args.join(', ')})`);
            return {type: 'boolean', code};
        }
        if (api === 'tiles.tileAtLocationIsWall') {
            const [location] = call(form, 1);
            return {type: 'boolean', code: `game_tile_is_wall(${tileLocation(location, scope)})`};
        }
        const rounding = CENTER_ROUNDING.get(api);
        if (rounding) {
            const [coordinate] = call(form, 1);
            if (ts.isCallExpression(coordinate) && name(coordinate.expression) === 'info.countdown') {
                call(coordinate, 0);
                return {type: 'number', code: 'game_info_countdown(' + rounding + ', __FILE__, __LINE__)'};
            }
            const target = spriteMember(coordinate, scope);
            if (target?.member === 'vx' || target?.member === 'vy') {
                return {type: 'number', code:
                    `game_sprite_velocity_rounded(${target.slot}, ${target.member === 'vx'}, ${rounding})`};
            }
            const edge = EDGES.get(target?.member);
            if (edge) return {type: 'number', code: `game_sprite_edge_rounded(${target.slot}, ${edge}, ${rounding})`};
            if (target?.member !== 'x' && target?.member !== 'y') {
                return {type: 'number', code:
                    `game_number_round(${coordinateExpression(coordinate, scope)}, ${rounding}, __FILE__, __LINE__)`};
            }
            return {type: 'number', code:
                `game_sprite_center(${target.slot}, ${target.member === 'x'}, ${rounding})`};
        }
        if (api === 'game.runtime') {
            call(form, 0);
            return {type: 'number', code: 'arcade_checked_number(game_runtime_ms(), __FILE__, __LINE__)'};
        }
        if (api === 'control.millis') {
            call(form, 0);
            return {type: 'number', code: 'arcade_checked_number(game_control_millis(), __FILE__, __LINE__)'};
        }
        if (api === 'controller.acceleration') {
            const [dimension] = call(form, 1);
            return {type: 'number', code: `game_controller_acceleration(${integerExpression(dimension, scope)})`};
        }
        const controllerRead = /^controller\.player([1-4])\.isPressed$/.exec(api);
        if (controllerRead) {
            const [member] = call(form, 1);
            return readControllerButton(Number(controllerRead[1]), controllerButtonMember(member));
        }
        const targetButton = api.endsWith('.isPressed') && buttonTarget(api.slice(0, -'.isPressed'.length));
        if (targetButton) {
            call(form, 0);
            return readControllerButton(targetButton.player, targetButton.button);
        }
        if (target?.member === 'tileKindAt') {
            const [direction, image] = call(form, 2);
            const offset = TILE_OFFSETS.get(name(direction));
            if (!offset) refuse(direction, 'Use an Arcade TileDirection.');
            return {type: 'boolean', code: `game_sprite_tile_kind_at(${target.slot}, ${offset.join(', ')}, ${imageReference(image, 32, scope)})`};
        }
        if (target?.member === 'isHittingTile') {
            const [direction] = call(form, 1);
            const match = /^CollisionDirection\.(Left|Right|Top|Bottom)$/.exec(name(direction));
            if (!match) refuse(direction, 'Use an Arcade CollisionDirection for a tile collision query.');
            return {type: 'boolean', code: `game_is_hitting_tile(${target.slot}, ARCADE_EDGE_${match[1].toUpperCase()})`};
        }
        if (target?.member !== 'overlapsWith') return null;
        const [other] = call(form, 1);
        const slot = createdSpriteSlot(other, scope) ??
            namedSprite(other, 'Expected a named Arcade sprite to test for overlap.', false, scope);
        return {type: 'boolean', code: `game_overlaps(${target.slot}, ${slot})`};
    }
    function waitingStatusBody (callback, fiber, reference, kind, index) {
        const id = callback.parameters[0]?.name;
        if (!id || !ts.isIdentifier(id) || sprites.has(id.text) || globals.has(id.text)) {
            refuse(callback, 'Give the Arcade status-zero callback one unique status bar parameter.');
        }
        const actor = `game_resolve_contact_sprite(${reference}, __FILE__, __LINE__)`;
        const callerSprites = callbackSprites, callerStatus = statusCallbackNames;
        const callerCallback = inSpriteCallback, callerOverlap = inDeferredOverlap;
        const callerReturn = procedureReturn, callerActivation = intervalActivation;
        const end = 'arcade_status_zero_end_' + index;
        const parameterAlreadyReserved = reserved.has(id.text);
        reserved.add(id.text);
        callbackSprites = new Map([[id.text, actor]]);
        statusCallbackNames = new Set([id.text]);
        inSpriteCallback = true;
        inDeferredOverlap = false;
        activeWaitingStatusZero = {reference, kind};
        procedureReturn = {type: null, exit: `goto ${end};`};
        intervalActivation = null;
        let effects;
        try {
            effects = statements(callback.body, new Map(globals), true, false, false, fiber);
        } finally {
            callbackSprites = callerSprites;
            statusCallbackNames = callerStatus;
            inSpriteCallback = callerCallback;
            inDeferredOverlap = callerOverlap;
            procedureReturn = callerReturn;
            intervalActivation = callerActivation;
            activeWaitingStatusZero = null;
            if (!parameterAlreadyReserved) reserved.delete(id.text);
        }
        if (effects.some(line => line.includes(`goto ${end};`))) effects.push(`${end}:;`);
        return body(effects);
    }

    function waitingStatusWrite (operation, fiber, operands, candidates) {
        if (!fiber || fiber.frame || contact) refuse(operation, 'Write a status bar with a suspending zero callback from a resumable script.');
        const field = 'arcade_status_write_' + statusWriteCount++;
        const write = {symbol: field};
        persistFiberValue(fiber, write, 'struct arcade_status_write');
        (fiber.spriteFields ||= []).push(field + '.receiver');
        const handlers = candidates.map(({statement, callback}) => {
            const kind = statusKinds.get(name(statement.expression.arguments[0]));
            const effects = waitingStatusBody(callback, fiber, write.symbol + '.receiver', kind, statusWriteCount++);
            return `case ${waitingStatusIds.get(callback)}: ${effects} break;`;
        });
        return `switch (game_begin_status_write(&${write.symbol}, ${operands})) {
case 0: break;
${handlers.join('\n')}
default: fprintf(stderr, "The Arcade status-zero writer cannot run this callback.\\n"); exit(EXIT_FAILURE);
}
game_finish_status_write(&${write.symbol});
if (game_has_ended()) goto arcade_script_end;`;
    }

    // PXT checks tiles again after a scale change, so this handler would call itself until the stack overflows.
    const refuseRecursiveScale = (form, slot) => {
        if (contact?.kind === 'tile overlap' && String(slot) === String(contact.spriteSlot)) {
            refuse(form, 'Scale the overlapping Arcade sprite outside its tile callback.');
        }
    };

    const setSpriteProperty = (operation, scope, fiber = null, startup = false) => {
        if (!ts.isBinaryExpression(operation)) return null;
        const target = spriteMember(operation.left, scope);
        if (!target) return null;
        const operator = operation.operatorToken.kind;
        if (SCALE_PROPERTIES.has(target.member)) {
            if (target.status || !ASSIGN_MODE.has(operator) || contact?.kind === 'wall') {
                refuse(operation, 'Set an Arcade sprite scale with =, += or -= outside wall callbacks.');
            }
            refuseRecursiveScale(operation, target.slot);
            const mode = operator === ts.SyntaxKind.EqualsToken ? 'ARCADE_SCALE_TO' : 'ARCADE_SCALE_BY';
            const amount = coordinateExpression(operation.right, scope);
            const factor = operator === ts.SyntaxKind.MinusEqualsToken ? `-(${amount})` : amount;
            return `game_write_sprite_scale(${target.slot}, ${mode}, ${factor}, ${SCALE_PROPERTIES.get(target.member)}, 0, false, __FILE__, __LINE__);`;
        }
        if (target.status && ['value', 'max'].includes(target.member)) {
            if (!ASSIGN_MODE.has(operator)) refuse(operation, 'Assign or increment a status bar value with =, += or -=.');
            const rhs = coordinateOperand(operation.right, scope) ? coordinateExpression(operation.right, scope) :
                integerExpression(operation.right, scope);
            const operands = `${target.slot}, ${target.member === 'max'}, ${rhs}, ${ASSIGN_MODE.get(operator)}`;
            if (waitingStatusZero.length && !startup) {
                const receiver = operation.left.expression;
                const knownKind = isStatusLookup(receiver) ? statusKinds.get(name(receiver.arguments[0])) :
                    target.key && !scope.has(target.key) && !callbackSprites.has(target.key) ?
                        statusBindingKinds.get(target.key) : undefined;
                const positive = target.member === 'value' && operator === ts.SyntaxKind.EqualsToken &&
                    ts.isNumericLiteral(operation.right) && Number(operation.right.text) > 0;
                const candidates = waitingStatusZero.filter(({statement}) => {
                    const registeredKind = statusKinds.get(name(statement.expression.arguments[0]));
                    return !knownKind || !registeredKind || knownKind === registeredKind;
                });
                if (!positive && candidates.length) {
                    if (activeWaitingStatusZero) {
                        const zero = target.member === 'value' && operator === ts.SyntaxKind.EqualsToken &&
                            ts.isNumericLiteral(operation.right) && Number(operation.right.text) === 0;
                        const sameKind = knownKind && knownKind === activeWaitingStatusZero.kind &&
                            [...statusBindingKinds.values()].filter(kind => kind === knownKind).length === 1;
                        if (!zero || !(sameKind || statusCallbackNames.has(target.key))) {
                            refuse(operation, 'Keep status writes outside the suspending Arcade status-zero callback.');
                        }
                        return `game_reassert_status_zero(${target.slot}, ${activeWaitingStatusZero.reference}, __FILE__, __LINE__);`;
                    }
                    return waitingStatusWrite(operation, fiber, operands, candidates);
                }
            }
            return `game_write_status(${operands});`;
        }
        if (target.member === 'lifespan') {
            if (operator !== ts.SyntaxKind.EqualsToken) refuse(operation, 'Assign an integer Arcade sprite lifespan with =.');
            return `game_set_lifespan(${target.slot}, ${integerExpression(operation.right, scope)});`;
        }
        if (target.member === 'z' && operator === ts.SyntaxKind.EqualsToken) {
            return `game_z(${target.slot}, ${integerExpression(operation.right, scope)});`;
        }
        if (target.member === 'vx' || target.member === 'vy') {
            if (!ASSIGN_MODE.has(operator)) refuse(operation, 'Use =, += or -= to change this Arcade sprite velocity.');
            if (contact?.kind === 'wall' && operator === ts.SyntaxKind.EqualsToken) {
                const slot = wallMotionSlot(target.slot, operation, true);
                const amount = coordinateExpression(operation.right, scope);
                return body([`const struct arcade_sprite_ref velocity_target = game_capture_sprite(${slot});`,
                    `const double velocity_amount = ${amount};`,
                    `game_write_coordinate(${resolveSprite('velocity_target')}, ARCADE_COORD_${target.member.toUpperCase()}, velocity_amount, 0);`]);
            }
            if (operator === ts.SyntaxKind.EqualsToken && !coordinateOperand(operation.right, scope)) {
                return `game_set_velocity_axis(${target.slot}, ${target.member === 'vx'}, ${integerExpression(operation.right, scope)});`;
            }
            return writeCoordinate(target, operation, scope);
        }
        if (MOTION_RATES.has(target.member)) {
            if (!ASSIGN_MODE.has(operator)) refuse(operation, 'Use =, += or -= to change Arcade sprite acceleration or friction.');
            const axis = target.member.endsWith('x');
            const friction = target.member.startsWith('f');
            const rate = coordinateOperand(operation.right, scope) ?
                coordinateExpression(operation.right, scope) : integerExpression(operation.right, scope);
            if (operator === ts.SyntaxKind.EqualsToken) {
                return `game_set_motion_rate(${target.slot}, ${axis}, ${friction}, ${rate});`;
            }
            const sign = operator === ts.SyntaxKind.PlusEqualsToken ? '+' : '-';
            // Keep the receiver and its old rate before evaluating a callback-capable RHS.
            return body([`const struct arcade_sprite_ref motion_target = game_capture_sprite(${target.slot});`,
                `const double motion_before = game_sprite_motion_rate(motion_target.slot, ${axis}, ${friction});`,
                `const double motion_amount = ${rate};`,
                `game_set_motion_rate(${resolveSprite('motion_target')}, ${axis}, ${friction}, motion_before ${sign} motion_amount);`]);
        }
        const edge = EDGES.get(target.member);
        if (target.member !== 'x' && target.member !== 'y' && !edge) return null;
        if (contact?.kind === 'wall' && tileWaits) refuse(operation, 'Move sprites outside a wall callback while tile callbacks can wait.');
        if (operator !== ts.SyntaxKind.EqualsToken && operator !== ts.SyntaxKind.PlusEqualsToken &&
            operator !== ts.SyntaxKind.MinusEqualsToken) {
            refuse(operation, 'Use =, += or -= to change this Arcade sprite coordinate.');
        }
        if (coordinateOperand(operation.right, scope)) return writeCoordinate(target, operation, scope);
        const amount = integerExpression(operation.right, scope);
        const horizontal = ['x', 'left', 'right'].includes(target.member);
        if (operator === ts.SyntaxKind.EqualsToken) {
            return edge ? `game_set_edge(${target.slot}, ${edge}, ${amount});` :
                `game_set_axis(${target.slot}, ${horizontal}, ${amount});`;
        }
        const step = operator === ts.SyntaxKind.MinusEqualsToken ? `-(int64_t)(${amount})` : amount;
        return `game_move(${target.slot}, ${horizontal ? `${step}, 0` : `0, ${step}`});`;
    };
    const writeCoordinate = (target, operation, scope) =>
        `game_write_coordinate(${target.slot}, ARCADE_COORD_${target.member.toUpperCase()}, ${coordinateExpression(operation.right, scope)}, ${ASSIGN_MODE.get(operation.operatorToken.kind)});`;
    const projectTilemap = (form, fresh) => {
        if (!ts.isNoSubstitutionTemplateLiteral(form.template)) refuse(form, 'Expected a literal Arcade project tilemap name.');
        const key = form.template.text.trim();
        const lookup = assetLookup(form);
        if (lookup.unavailableTilemap(key)) refuse(form, `Arcade tilemap “${key}” has a nonfinite scale in its saved factory.`);
        const entry = lookup.tilemap(key);
        if (!entry) refuse(form, `Unknown Arcade project tilemap “${key}”.`);
        return lowerProjectTilemap(entry, form, mapDefinitions.length, lookup, refuse, fresh);
    };
    const createTilemap = (form, fresh = false) => {
        if (mapDefinitions.length === maxWorldMaps) {
            refuse(form, `This probe supports up to ${maxWorldMaps} tilemap instances.`);
        }
        const map = isProjectMap(form) ? projectTilemap(form, fresh) :
            lowerArcadeTilemap(ts, form, mapDefinitions.length, {name, call, refuse, literalImage});
        mapDefinitions.push(map);
        return map;
    };
    // A literal used as a value makes a new map each time it runs. The definition stays unmodified.
    const isTilemapLiteral = node => isProjectMap(node) ||
        (ts.isCallExpression(node) && name(node.expression) === 'tiles.createTilemap');
    const tilemapTemplates = new Map();
    function copyTilemap (form) {
        const lookup = isProjectMap(form) ? assetLookup(form) : null;
        const key = lookup && ts.isNoSubstitutionTemplateLiteral(form.template) ? form.template.text.trim() : form;
        if (!tilemapTemplates.has(lookup)) tilemapTemplates.set(lookup, new Map());
        const templates = tilemapTemplates.get(lookup);
        if (!templates.has(key)) templates.set(key, createTilemap(form));
        const map = templates.get(key);
        map.used = true;
        return `game_copy_tilemap(&${map.symbol}, __FILE__, __LINE__)`;
    }
    function requireArcadeTilemaps (form) {
        if (!arcadeTilemaps) refuse(form, 'Declare the pinned Tilemaps v1.12.0 dependency in pxt.json.');
    }

    const isWorldmap = form => form && ts.isCallExpression(form) &&
        ['tiles.createMap', 'tiles.createSmallMap'].includes(name(form.expression));
    const createWorldmap = (form, fresh) => {
        requireArcadeTilemaps(form);
        if (!isWorldmap(form)) refuse(form, 'Expected a declared tiles.WorldMap or an inline tiles.createMap or tiles.createSmallMap.');
        const [map] = call(form, 1);
        if (!ts.isIdentifier(map)) return createTilemap(map, fresh);
        const reference = tilemaps.get(map.text);
        if (!reference) refuse(map, 'Expected a declared Arcade tilemap.');
        return reference;
    };
    const initializeWorldmapList = (node, symbol) => {
        if (!node || !ts.isArrayLiteralExpression(node) || node.elements.length > maxWorldMaps) {
            refuse(node || file, `Use a WorldMap array literal with at most ${maxWorldMaps} entries.`);
        }
        if (!node.elements.length) return '';
        const entries = node.elements.map(element => {
            const map = ts.isIdentifier(element) ? worldmaps.get(element.text) : createWorldmap(element, false);
            if (!map) refuse(element, 'Expected a declared tiles.WorldMap as an array entry.');
            map.used = true;
            return `&${map.symbol}`;
        });
        const table = `arcade_worldmap_initial_${worldmapInitializers.length}`;
        worldmapInitializers.push(`static struct arcade_tilemap *const ${table}[] = {${entries.join(', ')}};`);
        return `game_init_worldmap_list(&${symbol}, ${table}, ${entries.length}, __FILE__, __LINE__);`;
    };
    const assignWorldmapList = operation => {
        if (!ts.isBinaryExpression(operation) || !ts.isIdentifier(operation.left)) return null;
        const binding = worldmapLists.get(operation.left.text);
        if (!binding) return null;
        if (!binding.mutable || operation.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
            refuse(operation, 'Initialize a mutable WorldMap array with = and a map list.');
        }
        if (ts.isArrayLiteralExpression(operation.right) && !operation.right.elements.length) {
            refuse(operation.right, 'Use an empty WorldMap array only in its declaration.');
        }
        return initializeWorldmapList(operation.right, binding.symbol);
    };
    const activateTilemap = reference => {
        reference.used = true;
        const {symbol, imageCount} = reference;
        return reference.fresh ?
            `game_set_fresh_tilemap(&${symbol}, ${symbol}_cells_initial, ${symbol}_walls_initial, ${imageCount});` :
            `game_set_tilemap(&${symbol});`;
    };

    function controllerButtonMember (node) {
        const match = /^ControllerButton\.([A-Za-z]+)$/.exec(name(node));
        const button = match && CONTROLLER_BUTTONS.get(match[1]);
        if (!button) refuse(node, 'Use an admitted Arcade ControllerButton member.');
        return button;
    }

    function readControllerButton (player, button) {
        if (button === 'any_button') return {type: 'boolean', code: 'game_any_button_pressed()'};
        const member = 'ARCADE_BUTTON_' + button.toUpperCase();
        return {type: 'boolean', code: player === 1 ? `game_button_pressed(${member})` :
            `game_player_button_pressed(${player}, ${member})`};
    }

    const effectKinds = new Map([
        ['none', 'NONE'], ['spray', 'SPRAY'], ['trail', 'TRAIL'], ['fountain', 'FOUNTAIN'],
        ['fire', 'FIRE'], ['warmRadial', 'WARM_RADIAL'], ['coolRadial', 'COOL_RADIAL'],
        ['halo', 'HALO'], ['ashes', 'ASHES'], ['disintegrate', 'DISINTEGRATE'], ['rings', 'RINGS'],
        ['confetti', 'CONFETTI'], ['hearts', 'HEARTS'], ['smiles', 'SMILES'], ['blizzard', 'BLIZZARD'],
        ['starField', 'STARS'], ['bubbles', 'BUBBLES'], ['clouds', 'CLOUDS']
    ]);
    const screenEffects = new Set(['none', 'confetti', 'hearts', 'smiles', 'blizzard', 'starField', 'bubbles', 'clouds']);
    const finishEffect = effect => {
        if (!effect || effect.kind === ts.SyntaxKind.NullKeyword) return 'ARCADE_EFFECT_NONE';
        const key = /^effects\.([a-zA-Z]+)$/.exec(name(effect))?.[1];
        if (key === 'melt') return 'ARCADE_EFFECT_MELT';
        if (key === 'dissolve') return 'ARCADE_EFFECT_DISSOLVE';
        if (key === 'slash') return 'ARCADE_EFFECT_SLASH';
        if (key === 'splatter') return 'ARCADE_EFFECT_SPLATTER';
        if (!screenEffects.has(key)) refuse(effect, 'Use an admitted MakeCode ending screen effect.');
        return 'ARCADE_EFFECT_' + effectKinds.get(key);
    };
    const particleActions = new Map([['particles.clearAll', 'CLEAR'], ['particles.disableAll', 'DISABLE'],
        ['particles.enableAll', 'ENABLE']]);
    const effectKind = (node, scope) => {
        const binding = ts.isIdentifier(node) && scope.get(node.text);
        if (binding?.type === PARTICLE_EFFECT) return binding.symbol;
        const match = /^effects\.([a-zA-Z]+)$/.exec(name(node));
        const kind = match && effectKinds.get(match[1]);
        if (!kind) refuse(node, 'Use an admitted MakeCode particle effect.');
        return 'ARCADE_EFFECT_' + kind;
    };
    const screenEffect = (form, api, scope) => {
        const match = /^effects\.([a-zA-Z]+)\.(startScreenEffect|endScreenEffect)$/.exec(api);
        if (!match) return null;
        const [, effect, method] = match;
        if (!screenEffects.has(effect)) refuse(form, 'Use an admitted MakeCode screen particle effect.');
        const kind = 'ARCADE_EFFECT_' + effectKinds.get(effect);
        if (method === 'endScreenEffect') {
            call(form, 0);
            return `game_end_screen_effect(${kind});`;
        }
        const [duration, rate] = call(form, Math.min(2, form.arguments.length));
        return orderedIntegers([duration, rate], scope,
            args => `game_start_effect(${kind}, 0, ${args.join(', ')}, true)`, [0, 0]) + ';';
    };
    function wallMotionSlot (slot, operation, velocity = false) {
        // A move can run tile callbacks. Only one that waits needs the contact to stay in place.
        if (contact?.kind !== 'wall' || !tileWaits) return slot;
        if (velocity && slot === contact.spriteSlot) return slot;
        if (slot === contact.spriteSlot || !velocity) {
            refuse(operation, 'Move sprites outside a wall callback while tile callbacks can wait.');
        }
        // Aliases and nested wall callbacks may reach an active collision sprite.
        return `game_require_other_wall_sprite(${slot}, __FILE__, __LINE__)`;
    }

    // Launching a projectile moves it, which can reach a tile callback that waits.
    const canCreateInCallback = initializer => {
        if (!inSpriteCallback || inDeferredOverlap || !tileWaits ||
            !name(initializer.expression).startsWith('sprites.createProjectile')) return true;
        const kinds = initializer.arguments.map(node => name(node)).filter(id => id.startsWith('SpriteKind.'));
        const usual = initializer.arguments.length === (name(initializer.expression) === 'sprites.createProjectileFromSprite' ? 4 : 3);
        const kind = kinds[0] ?? (usual ? 'SpriteKind.Projectile' : null);
        return kind !== null && !waitingTileKinds.some(id => !id.startsWith('SpriteKind.') || id === kind);
    };
    // The host clock advances in whole milliseconds, so a literal fraction
    // expires on the tick that reaches its next whole number.
    const timedDestroy = (slot, kind, duration, scope) => {
        const fraction = duration && ts.isNumericLiteral(duration) && !Number.isInteger(Number(duration.text)) &&
            Number(duration.text) < 2147483647 ? String(Math.ceil(Number(duration.text))) : null;
        const operation = args => `game_destroy_effect(${slot}, ${effectKind(kind, scope)}, ${args[0]});`;
        return fraction ? operation([fraction]) : orderedIntegers([duration], scope, operation, [0]);
    };
    const statusFlags = new Map([
        ['SmoothTransition', 'SMOOTH'], ['LabelAtEnd', 'LABEL_AT_END'], ['ConstrainAssignedValue', 'CLAMP'],
        ['InvertFillDirection', 'INVERT'], ['HideTargetPreview', 'HIDE_PREVIEW'], ['NoAutoDestroy', 'KEEP'],
        ['IgnoreValueEvents', 'IGNORE_EVENTS']
    ].map(([flag, native]) => ['StatusBarFlag.' + flag, 'ARCADE_STATUS_' + native]));
    const statusMethods = new Map([
        ['setBarBorder', 'game_status_border'], ['setOffsetPadding', 'game_status_padding']
    ]);
    const statusCall = (form, target, scope) => {
        const slot = target.slot;
        const method = target.member;
        if (method === 'setBarSize') {
            return orderedCoordinates(call(form, 2), scope,
                args => `game_status_size(${slot}, ${args.join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        const native = statusMethods.get(method);
        if (native) return orderedIntegers(call(form, 2), scope, args => `${native}(${slot}, ${args.join(', ')})`) + ';';
        if (method === 'setColor') {
            const [fill, background, drain] = call(form, Math.max(2, Math.min(3, form.arguments.length)));
            return orderedIntegers([fill, background, drain], scope,
                ([a, b, d]) => `game_status_colors(${slot}, ${a}, ${b}, ${Boolean(drain)}, ${d})`, [0, 0, 0]) + ';';
        }
        if (method === 'setLabel') {
            const [label, ink] = call(form, Math.max(1, Math.min(2, form.arguments.length)));
            if (!ts.isStringLiteralLike(label) || !/^[ -~]{0,20}$/.test(label.text)) {
                refuse(label, 'Use an ASCII status bar label of up to 20 characters.');
            }
            const text = JSON.stringify(label.text).replaceAll('?', String.raw`\?`);
            return `game_status_label(${slot}, ${text}, ${ink ? integerExpression(ink, scope) : 0});`;
        }
        if (method === 'attachToSprite') {
            const [actor, padding, offset] = call(form, Math.max(1, Math.min(3, form.arguments.length)));
            const attached = actor.kind === ts.SyntaxKind.NullKeyword ? -1 :
                namedSprite(actor, 'Attach a status bar to a named Arcade sprite or null.', true, scope);
            return orderedIntegers([padding, offset], scope,
                ([p, o]) => `game_attach_status(${slot}, ${attached}, ${Boolean(padding)}, ${p}, ${o})`, [0, 0]) + ';';
        }
        if (method === 'positionDirection') {
            const [direction] = call(form, 1);
            const match = /^CollisionDirection\.(Left|Right|Top|Bottom)$/.exec(name(direction));
            if (!match) refuse(direction, 'Use an Arcade CollisionDirection for a status bar.');
            return `game_status_direction(${slot}, ARCADE_EDGE_${match[1].toUpperCase()});`;
        }
        if (method === 'setStatusBarFlag') {
            const [flag, enabled] = call(form, 2);
            const constant = statusFlags.get(name(flag));
            if (!constant) refuse(flag, 'Use an admitted StatusBarFlag.');
            const value = values.requireType(enabled, values.expression(enabled, scope), 'boolean');
            return `game_status_flag(${slot}, ${constant}, ${value});`;
        }
        return null;
    };
    function lifecycleRegistration (form, scope) {
        if (inSpriteCallback) refuse(form, 'Register sprite lifecycle callbacks outside sprite callbacks.');
        const [kind, callback] = call(form, 2);
        if (!syncCallback(callback, Math.min(callback.parameters?.length ?? -1, 1))) refuse(callback, 'Expected a synchronous lifecycle callback with at most one sprite parameter.');
        const event = lifecycleEvent(form, callback, scope);
        const created = name(form.expression) === 'sprites.onCreated';
        return `game_register_sprite_event(${spriteKind(kind, scope)}, ${created}, ${event.symbol});`;
    }

    function lifecycleEvent (form, callback, scope) {
        const parameter = callback.parameters.length ? name(callback.parameters[0].name) : null;
        const capturesLocal = node => ts.isIdentifier(node) && node.text !== parameter &&
            !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node) &&
            scope.has(node.text) && scope.get(node.text) !== globals.get(node.text);
        if (containsOperation(callback.body, capturesLocal)) {
            refuse(callback, 'Use global state or the sprite parameter in a lifecycle callback.');
        }
        let event = spriteEvents.find(entry => entry.form === form);
        if (!event) {
            if (spriteEvents.length === 16) refuse(form, 'Use up to 16 Arcade lifecycle registrations.');
            event = {form, callback, symbol: 'arcade_sprite_event_' + spriteEvents.length, destroyed: isDestroyedRegistration(form)};
            spriteEvents.push(event);
        }
        return event;
    }


    function isScrollOffsetCall (node, scope) {
        if (!usesBackgroundScroll || !ts.isCallExpression(node) || scope.has('scroller')) return false;
        const api = name(node.expression);
        return SCROLL_OFFSETS.has(api) && !functions.has(api);
    }

    function scrollLayer (node, scope) {
        if (!node) return '0';
        const enumLayer = /^scroller\.BackgroundLayer\.Layer([0-4])$/.exec(name(node));
        return enumLayer ? enumLayer[1] : integerExpression(node, scope);
    }

    function scrollOffset (form, scope) {
        const [layer] = call(form, Math.min(1, form.arguments.length));
        return `game_scroll_offset(${scrollLayer(layer, scope)}, ${SCROLL_OFFSETS.get(name(form.expression))}, __FILE__, __LINE__)`;
    }

    function scrollCall (form, scope, api) {
        if (!usesBackgroundScroll) refuse(form, 'Enable the pinned Arcade Background Scroll v0.1.2 extension.');
        const parameters = SCROLL_PARAMETERS.get(api);
        if (parameters) {
            const [operation, minimum, fallback] = parameters;
            const args = call(form, Math.max(minimum, Math.min(3, form.arguments.length)));
            const [x, y, layer] = args;
            const operands = [
                ...[x, y].map(node => ({type: 'real', code: node ? coordinateExpression(node, scope) : String(fallback)})),
                {type: 'number', code: scrollLayer(layer, scope)}
            ];
            return sequence([x, y, layer], operands, values =>
                `game_scroll_parameters(${operation}, ${values.join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        if (api === 'scroller.scrollBackgroundWithCamera') {
            const [mode, layer] = call(form, Math.max(1, Math.min(2, form.arguments.length)));
            const direction = SCROLL_DIRECTIONS.get(name(mode));
            if (!direction) refuse(mode, 'Use an Arcade Background Scroll CameraScrollMode.');
            return `game_scroll_direction(${direction}, ${scrollLayer(layer, scope)}, __FILE__, __LINE__);`;
        }
        if (api === 'scroller.setLayerImage' || api === 'scroller.setLayerZIndex') {
            const [layer, value] = call(form, 2);
            const image = api === 'scroller.setLayerImage';
            const operand = image ? {type: IMAGE_REFERENCE, code: value.kind === ts.SyntaxKind.NullKeyword ?
                'NULL' : checkedImage(value, scope)} : {type: 'number', code: integerExpression(value, scope)};
            const method = image ? 'game_scroll_layer_image' : 'game_scroll_layer_z';
            return sequence([layer, value], [{type: 'number', code: scrollLayer(layer, scope)}, operand], values =>
                `${method}(${values.join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        return null;
    }

    function scaleCall (form, scope, target, api) {
        if (contact?.kind === 'wall' || target?.status) refuse(form, 'Scale an Arcade sprite outside wall callbacks.');
        const extension = !target;
        const [operation, divisor] = extension ? SCALE_CALLS.get(api) :
            [target.member === 'setScale' ? 'ARCADE_SCALE_TO' : 'ARCADE_SCALE_BY', 1];
        const pixels = operation.endsWith('_PIXELS');
        const args = call(form, form.arguments.length);
        const [sprite, value, direction, anchor, proportional] = extension ?
            args : [null, args[0], null, args[1], null];
        if (!value || args.length > (extension ? (pixels ? 5 : 4) : 2)) {
            refuse(form, 'Use an Arcade scale value with its supported optional direction, anchor, and proportion arguments.');
        }
        const axes = direction ? SCALE_AXES.get(name(direction)) : pixels ? 2 : 3;
        const pivot = anchor ? SCALE_ANCHORS.get(name(anchor)) : 0;
        if (axes === undefined) refuse(direction, 'Use an Arcade ScaleDirection value.');
        if (pivot === undefined) refuse(anchor, 'Use an Arcade ScaleAnchor value.');
        const slot = target?.slot ?? namedSprite(sprite, 'Scale a named Arcade Sprite.', false, scope);
        refuseRecursiveScale(form, slot);
        const amount = coordinateExpression(value, scope);
        const operands = [
            {type: 'number', code: slot},
            {type: 'real', code: `(${amount}) / ${divisor}.0`},
            {type: 'boolean', code: proportional ? booleanValue(proportional, scope) : String(pixels && axes === 3)}
        ];
        return sequence([sprite ?? form.expression.expression, value, proportional], operands,
            ([actor, factor, preserve]) =>
                `game_write_sprite_scale(${actor}, ${operation}, ${factor}, ${axes}, ${pivot}, ${preserve}, __FILE__, __LINE__)`) + ';';
    }

    function timeoutCall (form, scope) {
        const [callback, delay] = call(form, 2);
        if (!syncCallback(callback)) refuse(callback, 'Use a parameterless Arcade timeout callback block.');
        const captures = new Map();
        containsOperation(callback.body, node => {
            if (!isIntervalIdentifier(node)) return false;
            const value = scope.get(node.text);
            if (callbackSprites.has(node.text) || contact?.name === node.text) {
                refuse(node, 'Pass the Arcade event sprite through a Sprite parameter before scheduling a timeout.');
            }
            if (!value || value === globals.get(node.text) || captures.has(node.text)) return false;
            // A stable Sprite parameter can be copied into the worker without
            // changing PXT's lexical binding behavior. Mutable bindings need a
            // shared activation and must not silently use a stale copy.
            const parameter = value.spriteParameter;
            if (!parameter || containsOperation(parameter.parent.body, operation => {
                if (values.isUpdate(operation)) return ts.isIdentifier(operation.operand) && operation.operand.text === node.text;
                return ts.isBinaryExpression(operation) && ts.isIdentifier(operation.left) && operation.left.text === node.text &&
                    operation.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                    operation.operatorToken.kind <= ts.SyntaxKind.LastAssignment;
            })) refuse(node, 'Capture an unchanged Arcade Sprite parameter in a timeout.');
            captures.set(node.text, value);
            return false;
        });
        let entry = timerCallbacks.get(form);
        if (!entry) {
            entry = {callback, method: 'timeout', captures: [...captures.keys()].map(id => ({name: id, type: SPRITE_REFERENCE})), symbol: 'arcade_timer_' + timerCallbacks.size};
            timerCallbacks.set(form, entry);
        }
        const duration = coordinateExpression(delay, scope);
        return `${entry.symbol}_schedule(${[duration, ...entry.captures.map(({name: id}) => captures.get(id).symbol)].join(', ')});`;
    }

    function timerCall (form, scope, api) {
        if (api === 'setTimeout' && !scope.has('setTimeout') && !functions.has(procedureId(form))) return timeoutCall(form, scope);
        const method = /^timer\.(after|background|debounce|throttle)$/.exec(api)?.[1];
        if (!method) return null;
        if (projectDependencies?.Timers !== ARCADE_TIMERS_SPEC || scope.has('timer')) {
            refuse(form, 'Declare the pinned Arcade Timers v1.1.0 package to call timer methods.');
        }
        const keyed = method === 'debounce' || method === 'throttle';
        const args = call(form, keyed ? 3 : method === 'background' ? 1 : 2);
        const callback = args.at(-1);
        if (!syncCallback(callback)) refuse(callback, 'Use a parameterless Arcade timer callback block.');
        const delay = method === 'background' ? '0' : integerExpression(args.at(-2), scope);
        const key = keyed ? values.requireType(args[0], values.expression(args[0], scope, 'text'), 'text') : null;
        if (method === 'throttle') {
            if (containsOperation(callback.body, node => waitsInTileHandler(node) || nestedProcedureWait(node) ||
                (tileWaits && isExplicitMove(node)))) {
                refuse(callback, 'Use a throttle callback that completes without waiting.');
            }
            const site = spriteLocalCount++;
            const end = `arcade_throttle_return_${site}`;
            const previous = procedureReturn;
            procedureReturn = {type: null, exit: `goto ${end};`};
            let effects;
            try {
                // In the pinned package the callback runs before the hold
                // starts, so it can observe and change the caller's locals.
                effects = statements(callback.body, new Map(scope), true);
            } finally {
                procedureReturn = previous;
            }
            return body([
                `struct arcade_timer_key *timer_key = game_timer_key(${key});`,
                `int32_t timer_delay = ${delay};`,
                `if (game_throttle_ready(timer_key)) ${body([
                    ...effects,
                    ...(effects.some(effect => effect.includes(`goto ${end};`)) ? [`${end}:;`] : []),
                    'game_throttle_hold(timer_key, timer_delay);'
                ])}`
            ]);
        }
        let entry = timerCallbacks.get(form);
        if (!entry) {
            entry = {callback, method, symbol: 'arcade_timer_' + timerCallbacks.size};
            timerCallbacks.set(form, entry);
        }
        if (!keyed) {
            // The sprite and location of an event stay the same for its callback, so copies are exact.
            const captures = new Map();
            containsOperation(callback.body, node => {
                if (!isIntervalIdentifier(node) || scope.has(node.text) || captures.has(node.text)) return false;
                if (node.text === contact?.name) {
                    captures.set(node.text, {type: TILE_LOCATION, code: tileLocation(node, scope)});
                } else if (callbackSprites.has(node.text) && !statusCallbackNames.has(node.text)) {
                    captures.set(node.text, {type: SPRITE_REFERENCE, code: `game_capture_sprite(${callbackSprites.get(node.text)})`});
                }
                return false;
            });
            if (captures.size) {
                entry.captures = [...captures].map(([id, {type}]) => ({name: id, type}));
                return `${entry.symbol}_schedule(${[delay, ...[...captures.values()].map(({code}) => code)].join(', ')});`;
            }
        }
        if (!keyed) return `${entry.symbol}_schedule(${delay});`;
        return sequence(args.slice(0, 2), [{type: 'text', code: key}, {type: 'number', code: delay}],
            ([text, duration]) => `${entry.symbol}_schedule(${duration}, game_timer_key(${text}))`) + ';';
    }

    const imageWriters = new Map([
        ['fill', ['game_fill_image', 1]],
        ['setPixel', ['game_set_image_pixel', 3]],
        ['fillRect', ['game_fill_image_rect', 5]],
        ['replace', ['game_replace_image_color', 2]],
        ['flipX', ['game_flip_image', 0, true]],
        ['flipY', ['game_flip_image', 0, false]],
        ['drawRect', ['game_draw_image_rect', 5]],
        ['drawLine', ['game_draw_image_line', 5]],
        ['drawCircle', ['game_draw_image_circle', 4, false]],
        ['fillCircle', ['game_draw_image_circle', 4, true]],
        ['mapRect', ['game_map_image_rect', 5]],
        ['drawImage', ['game_draw_image', 3, true]],
        ['drawTransparentImage', ['game_draw_image', 3, false]]
    ]);
    function namedColorPalette (node, scope) {
        if (!usesColorExtension || scope.has('color') || !ts.isPropertyAccessExpression(node) ||
                node.questionDotToken || !ts.isIdentifier(node.expression) || node.expression.text !== 'color') return null;
        const key = node.name.text;
        if (functions.has('color.' + key)) return null;
        const colors = fixedColorPalettes.get(key);
        if (!colors && key !== 'originalPalette') return null;
        let preset = namedColorPaletteBindings.get(key);
        if (!preset) {
            const symbol = 'arcade_named_palette_' + namedColorPaletteBindings.size;
            const value = colors ? `(struct arcade_palette_value){ {${colors.join(', ')}}, ${colors.length} }` :
                'game_color_palette(true)';
            preset = {symbol, value};
            namedColorPaletteBindings.set(key, preset);
            namespaceStates.push(`static struct arcade_list *${symbol};`);
            namespaceListRoots.push(symbol);
        }
        return preset;
    }

    function colorPaletteBinding (node, scope) {
        node = unwrapHandler(node);
        const binding = ts.isIdentifier(node) && scope.get(node.text);
        return binding?.type === PALETTE_REFERENCE ? binding : namedColorPalette(node, scope);
    }

    function colorPaletteArgument (node, scope, symbol) {
        const binding = colorPaletteBinding(node, scope);
        if (binding) return {
            declaration: `struct arcade_list *${symbol} = ${binding.symbol};`,
            value: `game_read_palette(${symbol})`
        };
        return {
            declaration: `struct arcade_palette_value ${symbol} = ${colorPaletteValue(node)};`,
            value: symbol
        };
    }

    function colorPaletteValue (node) {
        node = unwrapHandler(node);
        let colors;
        if (ts.isCallExpression(node) && !node.questionDotToken) {
            const callee = name(node.expression);
            if (callee === 'color.currentPalette' && !functions.has(callee)) {
                call(node, 0);
                return 'game_color_palette(false)';
            }
            if (callee === 'color.hexArrayToPalette' && !functions.has(callee)) {
                const [array] = call(node, 1);
                if (!ts.isArrayLiteralExpression(array) || !array.elements.length || array.elements.length > 16) {
                    refuse(array, 'Use an array of 1 through 16 RGB literals for this Arcade palette.');
                }
                colors = array.elements.map(value => integer(value, 0, 0xffffff));
            }
        }
        if (!colors) refuse(node, 'Use a pinned Color Fading palette, a current palette snapshot, or an RGB literal array.');
        return '(struct arcade_palette_value){ {' + colors.join(', ') + '}, ' + colors.length + ' }';
    }

    function imagePrintFont (node, scope) {
        node = unwrapHandler(node);
        if (ts.isConditionalExpression(node)) {
            const condition = booleanCondition(node.condition, scope);
            return `((${condition}) ? ${imagePrintFont(node.whenTrue, scope)} : ${imagePrintFont(node.whenFalse, scope)})`;
        }
        const size = new Map([['image.font5', 5], ['image.font8', 8]]).get(name(node));
        if (size && !scope.has('image') && !namespaceBinding(node, scope)) return String(size);
        if (node.kind === ts.SyntaxKind.NullKeyword || values.undefinedValue(node, scope)) return '0';
        refuse(node, 'Use an Arcade SDK font, or a conditional choice of SDK fonts, for Image.print.');
    }

    function imagePrint (form, scope) {
        const member = form.expression;
        if (member.questionDotToken || form.arguments.length < 3 || form.arguments.length > 5) {
            refuse(form, 'Use Image.print(text, x, y, optional color, optional SDK font).');
        }
        const args = call(form, form.arguments.length);
        const [text, x, y, color, font] = args;
        const image = member.expression;
        if (!usesMutableImageAssets && !mutableBackdrop(image) && constantImage(image, scope)) {
            refuse(image, 'Clone the read-only Arcade image before changing its pixels.');
        }
        const operands = [
            {type: IMAGE_REFERENCE, code: values.requireType(image, values.expression(image, scope), IMAGE_REFERENCE)},
            {type: 'text', code: values.requireType(text, values.expression(text, scope, 'text'), 'text')},
            {type: 'number', code: shimInteger(x, scope)},
            {type: 'number', code: shimInteger(y, scope)},
            {type: 'real', code: color ? coordinateExpression(color, scope) : '1'},
            {type: 'number', code: font ? imagePrintFont(font, scope) : '0'}
        ];
        // PXT first evaluates conditional operands in source order. The
        // receiver and other operands then observe those completed choices.
        const nodes = [image, text, x, y, color, font];
        const choices = [];
        const argumentsInOrder = operands.map((operand, index) => {
            const node = nodes[index];
            if (!node || !ts.isConditionalExpression(unwrapHandler(node))) return operand;
            const slot = temporary(operand.type);
            choices.push(`(${slot} = (${operand.code}))`);
            nodes[index] = undefined;
            return {...operand, code: slot};
        });
        const invoke = sequence(nodes, argumentsInOrder, ordered =>
            `game_print_image(${ordered.join(', ')}, __FILE__, __LINE__)`);
        return choices.length ? `(${[...choices, invoke].join(', ')});` : invoke + ';';
    }

    const visualCall = (form, scope) => {
        const registration = nestedRegistration(form, scope);
        if (registration) return registration;
        const data = spriteDataCall(form, scope, false);
        if (data) return data;
        const nameOfCall = name(form.expression);
        if (!form.questionDotToken && ts.isPropertyAccessExpression(form.expression) && !form.expression.questionDotToken &&
                form.expression.name.text === 'setColor') {
            const palette = colorPaletteBinding(form.expression.expression, scope);
            if (palette) {
                const args = call(form, 2);
                return sequence([form.expression.expression, ...args], [{type: PALETTE_REFERENCE, code: palette.symbol},
                    ...args.map(node => ({type: 'number', code: integerExpression(node, scope)}))],
                values => 'game_palette_write_color(' + values.join(', ') + ', __FILE__, __LINE__)') + ';';
            }
        }
        if (nameOfCall === 'image.setPalette' && !scope.has('image') && !functions.has(nameOfCall)) {
            const [buffer] = call(form, 1);
            const bytes = values.requireType(buffer, values.expression(buffer, scope, BUFFER_REFERENCE), BUFFER_REFERENCE);
            return 'game_palette_set_buffer(' + bytes + ', __FILE__, __LINE__);';
        }
        if (usesColorExtension && !scope.has('color') && !functions.has(nameOfCall)) {
            if (nameOfCall === 'color.setColor') {
                if (colorExtension === ARCADE_COLOR_V013_SPEC && form.arguments.length > 2) {
                    refuse(form, 'Color Fading v0.1.3 sets a color without a duration. Use color.startFade to animate a palette.');
                }
                const args = call(form, form.arguments.length === 3 ? 3 : 2);
                return sequence(args, args.map(node => ({type: 'number', code: integerExpression(node, scope)})),
                    ([index, rgb, duration = '0']) => 'game_color_set(' + [index, rgb, duration].join(', ') + ')') + ';';
            }
            if (nameOfCall === 'color.resetColorsToDefault') {
                call(form, 0);
                return 'game_color_reset();';
            }
            if (nameOfCall === 'color.setPalette') {
                const arity = Math.max(1, Math.min(4, form.arguments.length));
                const [palette, ...parameters] = call(form, arity);
                if (!parameters.length && name(unwrapHandler(palette)) === 'color.originalPalette') {
                    return 'game_color_reset();';
                }
                const source = colorPaletteArgument(palette, scope, 'arcade_palette_source');
                const copy = sequence(parameters, parameters.map(node => ({type: 'number', code: integerExpression(node, scope)})),
                    ([start = '0', length = '0', offset = '0']) => `game_color_copy(${source.value}, ${start}, ${length}, ${offset})`);
                return `{ ${source.declaration} ${copy}; }`;
            }
            if (nameOfCall === 'color.startFade' || nameOfCall === 'color.startFadeFromCurrent') {
                const current = nameOfCall === 'color.startFadeFromCurrent';
                if (current && colorExtension !== ARCADE_COLOR_SPEC) {
                    refuse(form, 'Use color.startFade with both palettes on this Color Fading version.');
                }
                const required = current ? 1 : 2;
                const args = call(form, form.arguments.length === required + 1 ? required + 1 : required);
                const from = current ? null : colorPaletteArgument(args[0], scope, 'arcade_fade_from');
                const to = colorPaletteArgument(args[required - 1], scope, 'arcade_fade_to');
                const duration = args[required] ? integerExpression(args[required], scope) : '2000';
                const declarations = [
                    from?.declaration,
                    to.declaration,
                    `int32_t arcade_fade_duration = ${duration};`
                ].filter(Boolean);
                const begin = from ? `game_color_fade(${from.value}, ${to.value}, arcade_fade_duration)` :
                    `game_color_fade_current(${to.value}, arcade_fade_duration)`;
                return `{ ${declarations.join(' ')} ${begin}; }`;
            }
        }
        const updateList = listMethod(form, scope);
        if (updateList) return updateList;
        const member = form.expression;
        if (ts.isPropertyAccessExpression(member) && hasImageValue(member.expression, scope)) {
            if (member.name.text === 'print') return imagePrint(form, scope);
            if (['getRows', 'setRows'].includes(member.name.text)) {
                if (member.questionDotToken) refuse(member, 'Access an Arcade image directly.');
                const [column, buffer] = call(form, 2);
                const image = member.expression;
                const read = member.name.text === 'getRows';
                const operands = [
                    {type: IMAGE_REFERENCE, code: checkedImage(image, scope)},
                    {type: 'number', code: integerExpression(column, scope)},
                    {type: BUFFER_REFERENCE, code: values.requireType(buffer, values.expression(buffer, scope), BUFFER_REFERENCE)}
                ];
                return sequence([image, column, buffer], operands, args =>
                    `game_image_${read ? 'get' : 'set'}_rows(${args.join(', ')}, __FILE__, __LINE__)`) + ';';
            }
            const writer = imageWriters.get(member.name.text);
            if (!writer) return `(void)(${arcadeExpression(form, scope).code});`;
            if (member.questionDotToken) refuse(member, 'Update an Arcade image directly.');
            const image = member.expression;
            if (!usesMutableImageAssets && !mutableBackdrop(image) && constantImage(image, scope)) {
                refuse(image, 'Clone the read-only Arcade image before changing its pixels.');
            }
            const [method, arity, ...options] = writer;
            const args = call(form, arity);
            const art = values.requireType(image, values.expression(image, scope), IMAGE_REFERENCE);
            const operands = [{type: IMAGE_REFERENCE, code: art}, ...args.map((node, index) => {
                if (method === 'game_draw_image' && index === 0) {
                    return {type: IMAGE_REFERENCE, code: checkedImage(node, scope)};
                }
                if (method === 'game_map_image_rect' && index === 4) {
                    return {type: BUFFER_REFERENCE, code: values.requireType(node, values.expression(node, scope), BUFFER_REFERENCE)};
                }
                if (method === 'game_draw_image_rect' && index < 4) return {type: 'real', code: coordinateExpression(node, scope)};
                const pixelCoordinate = method === 'game_set_image_pixel' && index < 2 ||
                    method === 'game_fill_image_rect' && index < 4 ||
                    method === 'game_draw_image_line' && index < 4 ||
                    method === 'game_draw_image_circle' && index < 3;
                const code = pixelCoordinate ? shimInteger(node, scope) : integerExpression(node, scope);
                return {type: 'number', code};
            })];
            return sequence([image, ...args], operands, ordered =>
                `${method}(${[...ordered, ...options].join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        const api = name(form.expression);
        if (usesSpriteUtil && !scope.has('spriteutils') && !functions.has(api) &&
            (api === 'spriteutils.placeAngleFrom' || api === 'spriteutils.setVelocityAtAngle')) {
            const place = api === 'spriteutils.placeAngleFrom';
            const nodes = call(form, place ? 4 : 3);
            const operands = nodes.map((node, index) => index === 0 || index === 3 ?
                {type: SPRITE_REFERENCE, code: spriteArgument(node, scope)} :
                {type: 'real', code: coordinateExpression(node, scope)});
            const method = place ? 'game_place_sprite_at_angle' : 'game_set_sprite_velocity_at_angle';
            return sequence(nodes, operands, args => `${method}(${args.join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        if (api === 'spriteutils.drawTransparentImage' && usesSpriteUtil && !scope.has('spriteutils') &&
                !functions.has(api)) {
            const nodes = call(form, 4);
            const operands = nodes.map((node, index) => index < 2 ?
                {type: IMAGE_REFERENCE, code: values.requireType(node, values.expression(node, scope, IMAGE_REFERENCE), IMAGE_REFERENCE)} :
                {type: 'number', code: shimInteger(node, scope)});
            return sequence(nodes, operands, args =>
                `game_sprite_util_draw_image(${args.join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        if (api === 'console.log' && !scope.has('console') && !functions.has(api)) {
            const [message] = call(form, 1);
            const text = message.kind === ts.SyntaxKind.NullKeyword ? {code: 'u"null"'} :
                dialogArgument(message, scope, 'console_log', true, 128, false, textSpriteLiteral, Boolean(spriteIdentity(message, scope)));
            const invoke = `game_console_log(${text.code});`;
            return text.setup ? body([text.setup, invoke]) : invoke;
        }
        if (api === 'console.logValue' && !scope.has('console') && !functions.has(api)) {
            const [label, message] = call(form, 2).map((node, index) => node.kind === ts.SyntaxKind.NullKeyword ?
                {code: index ? 'u"null"' : 'NULL'} :
                dialogArgument(node, scope, index ? 'console_value' : 'console_name', true, 128, !index, textSpriteLiteral));
            const invoke = `game_console_log_value(${label.code}, ${message.code});`;
            const setup = [label.setup, message.setup].filter(Boolean);
            return setup.length ? body([...setup, invoke]) : invoke;
        }
        if (api === 'browserEvents.setCursorVisible' && !scope.has('browserEvents')) {
            if (!usesBrowserEvents) refuse(form, 'Enable the bundled browser-events dependency for pointer input.');
            const [visible] = call(form, 1);
            return 'game_pointer_cursor(' + booleanValue(visible, scope) + ');';
        }
        if (api.startsWith('scroller.') && !scope.has('scroller') && !functions.has(api)) {
            const scroll = scrollCall(form, scope, api);
            if (scroll) return scroll;
        }
        const removeKeyboardListener = browserKey(api, 'removeEventListener', scope, form);
        if (removeKeyboardListener !== null) {
            const [event, callback] = call(form, 2);
            return 'game_remove_browser_key_listener(' + [removeKeyboardListener, keyboardEventKind(event),
                namedKeyboardCallback(callback, scope)].join(', ') + ');';
        }
        if (api === 'browserEvents.setKeyboardRepeatDefault' && !scope.has('browserEvents')) {
            if (!usesBrowserEvents) refuse(form, 'Enable the bundled browser-events dependency for keyboard input.');
            const args = call(form, 2);
            return sequence(args, args.map(node => ({type: 'real', code: coordinateExpression(node, scope)})),
                ordered => 'game_browser_key_repeat_default(' + ordered.join(', ') + ')') + ';';
        }
        if (api === 'controller.setRepeatDefault' && !scope.has('controller') && !functions.has(api)) {
            const args = call(form, 2);
            return sequence(args, args.map(node => ({type: 'real', code: coordinateExpression(node, scope)})),
                ordered => `game_button_repeat_default(${ordered.join(', ')})`) + ';';
        }
        const renderable = api === 'scene.createRenderable';
        if ((renderable || api === 'game.onPaint' || api === 'game.onShade') && !scope.has(api.split('.')[0]) && !functions.has(api)) {
            const args = call(form, renderable ? 2 : 1), callback = args.at(-1);
            if ((form.parent.parent !== file && !intervalActivation) ||
                !syncCallback(callback, renderable && ts.isFunctionLike(callback) ? Math.min(2, callback.parameters.length) : 0)) {
                refuse(form, 'Register a parameterless Arcade paint callback at the top level or in a named setup procedure.');
            }
            const depth = renderable ? integerExpression(args[0], scope) :
                api === 'game.onShade' ? 'ARCADE_SHADE_Z' : 'ARCADE_PAINT_Z';
            if (renderCallbacks.length === 16) refuse(form, 'Use at most 16 Arcade paint callbacks.');
            const symbol = 'arcade_render_' + renderCallbacks.length;
            const capture = captureCallback(callback, scope);
            renderCallbacks.push({symbol, callback, capture});
            return `game_register_render_callback(${symbol}, ${depth}, ${capture ? capturePromotion(capture) : 'NULL'});`;
        }
        if (/^screen\.(?:fill|fillRect|mapRect|print|drawRect|drawLine|clearScreen|printString)$/.test(api) && !scope.has('screen') && !functions.has(api)) {
            drawsOutsidePaint ||= form;
            return screenDrawing(form, api, scope, 'game_screen()');
        }
        if (api === 'helpers.imageFillPolygon4' && !scope.has('helpers') && !functions.has(api)) {
            const nodes = call(form, 10);
            const [image, ...coordinates] = nodes;
            if (!usesMutableImageAssets && !mutableBackdrop(image) && constantImage(image, scope)) {
                refuse(image, 'Clone the read-only Arcade image before changing its pixels.');
            }
            const operands = [{type: IMAGE_REFERENCE, code: checkedImage(image, scope)},
                ...coordinates.map(node => ({type: 'number', code: shimInteger(node, scope)}))];
            return sequence(nodes, operands, ([target, ...points]) =>
                `game_fill_image_polygon4(${target}, (int32_t[8]){${points.slice(0, -1).join(', ')}}, ${points.at(-1)}, __FILE__, __LINE__)`) + ';';
        }
        if (frameRegistrations.has(form)) return registerFrameCallback(form, scope);
        if (isBackgroundRegistration(api)) return registerBackground(form, scope);
        const timer = timerCall(form, scope, api);
        if (timer) return timer;
        if (api === 'sprites.onCreated' || api === 'sprites.onDestroyed') return lifecycleRegistration(form, scope);
        const effect = screenEffect(form, api, scope);
        if (effect) return effect;
        if (particleActions.has(api)) {
            call(form, 0);
            return `game_particle_control(ARCADE_PARTICLES_${particleActions.get(api)});`;
        }
        if (api === 'effects.clearParticles') {
            const [actor] = call(form, 1);
            const slot = namedSprite(actor, 'Clear effects from a named Arcade sprite.', true, scope);
            return `game_clear_sprite_effects(${slot});`;
        }
        if (api === 'music.setTempo' || api === 'music.changeTempoBy') {
            const [bpm] = call(form, 1);
            return `game_set_music_tempo(${integerExpression(bpm, scope)}, ${api === 'music.changeTempoBy'});`;
        }
        if (api === 'music.setVolume') {
            const [ink] = call(form, 1);
            return `game_set_music_volume(${integerExpression(ink, scope)});`;
        }
        if (api === 'music.stopAllSounds') {
            call(form, 0);
            return 'game_stop_music();';
        }
        const played = music.emit(form, scope);
        if (played) return played;
        if (/^control\.simmessages\.(?:send|onReceived)$/.test(api) && !scope.has('control') && !functions.has(api)) {
            // The page hosting PXT's simulator exchanges these messages. A native program has no such page.
            const [channel, message] = call(form, 2);
            if (!ts.isStringLiteralLike(channel)) refuse(channel, 'Name a simulator message channel with a text literal.');
            if (api.endsWith('.onReceived') ? !ts.isFunctionLike(unwrapHandler(message)) : message.kind !== ts.SyntaxKind.NullKeyword) {
                refuse(message, 'Send null to a simulator message channel, or receive from it with an inline handler.');
            }
            return '(void)0;';
        }
        if ((api === 'control.reset' || api === 'game.reset') &&
            ts.isPropertyAccessExpression(member) && !member.questionDotToken &&
            !scope.has(name(member.expression)) && !functions.has(api)) {
            call(form, 0);
            return 'game_reset_program();';
        }
        if (api === 'game.gameOverPlayerWin' || api === 'mp.gameOverPlayerWin') {
            const [player] = call(form, 1);
            const number = api === 'mp.gameOverPlayerWin' ? selectedPlayer(player, scope, false) :
                ts.isNumericLiteral(player) ? integer(player, 1, 4) : integerExpression(player, scope);
            return `game_finish_player(${number}); goto arcade_script_end;`;
        }
        if (api === 'game.gameOver' || api === 'game.over') {
            const legacy = api === 'game.over';
            const [win, effect] = call(form, legacy ? Math.min(form.arguments.length, 2) : 1);
            const outcome = win ? booleanValue(win, scope) : 'false';
            return (legacy ? `game_finish_legacy(${outcome}, ${finishEffect(effect)});` : `game_finish(${outcome});`) +
                ' goto arcade_script_end;';
        }
        if (api === 'game.setGameOverPlayable' || api === 'game.setGameOverSound') {
            const legacy = api === 'game.setGameOverSound';
            const [win, item, loop] = call(form, legacy ? 2 : 3);
            const [score, volume] = music.finishScore(form, item, loop && loop.kind !== ts.SyntaxKind.FalseKeyword, legacy);
            const flags = [win, loop].map(argument => ({
                type: 'boolean', code: argument ? booleanValue(argument, scope) : 'false'
            }));
            return sequence([win, loop], flags, ([outcome, looping]) =>
                'game_set_finish_score(' + [outcome, score, volume, looping].join(', ') + ');');
        }
        if (api === 'game.setGameOverEffect') {
            const [win, effect] = call(form, 2);
            return `game_set_finish_effect(${booleanValue(win, scope)}, ${finishEffect(effect)});`;
        }
        if (api === 'game.setGameOverScoringType') {
            const [type] = call(form, 1);
            const modes = new Map([['game.ScoringType.HighScore', 'HIGH'], ['game.ScoringType.LowScore', 'LOW'],
                ['game.ScoringType.None', 'NONE']]);
            const mode = modes.get(name(type));
            if (!mode) refuse(type, 'Use a MakeCode game-over scoring mode.');
            return `game_set_finish_scoring(ARCADE_SCORE_${mode});`;
        }
        if (api === 'game.setGameOverMessage') {
            const [win, message] = call(form, 2);
            const condition = booleanValue(win, scope);
            const text = dialogArgument(message, scope, 'message', false, 120);
            if (!text.setup) return `game_set_finish_message(${condition}, ${text.code});`;
            return `{ const bool dialog_win = ${condition}; ${text.setup} game_set_finish_message(dialog_win, ${text.code}); }`;
        }
        if (api === 'game.setDialogTextColor') {
            const [ink] = call(form, 1);
            return `game_set_dialog_text_color(${integerExpression(ink, scope)});`;
        }
        if (api === 'game.setDialogFrame' || api === 'game.setDialogCursor') {
            const [image] = call(form, 1);
            const frame = api === 'game.setDialogFrame';
            const rows = literalImage(image, MAX_SPRITE_IMAGE, MAX_SPRITE_IMAGE);
            if (frame && rows[0].length < 3) {
                refuse(image, 'Use a dialog frame at least three pixels wide.');
            }
            return `game_set_dialog_art(${frame}, ${imageRowsReference(rows)});`;
        }
        const scenePlace = api === 'scene.place' && !scope.has('scene') && !functions.has(api);
        const tilePlace = ts.isPropertyAccessExpression(member) && member.name.text === 'place' &&
            isLegacyTile(member.expression, scope);
        if (scenePlace || tilePlace) {
            if (member.questionDotToken) refuse(form, 'Use an explicit null check before placing on an Arcade tile.');
            const args = call(form, scenePlace ? 2 : 1);
            const [location, sprite] = scenePlace ? args : [member.expression, args[0]];
            const slot = sprite.kind === ts.SyntaxKind.NullKeyword ? '-1' :
                namedSprite(sprite, 'Expected a sprite or null for a color-coded tile placement.', true, scope);
            const operands = [{type: LEGACY_TILE_LOCATION, code: legacyTileValue(location, scope)},
                {type: 'number', code: wallMotionSlot(slot, form)}];
            return sequence([location, sprite], operands, ([tile, actor]) =>
                `game_place_on_legacy_tile(${actor}, ${tile}, ${scenePlace}, __FILE__, __LINE__)`) + ';';
        }
        if (['scene.setTileMap', 'scene.setTile', 'scene.placeOnRandomTile'].includes(api) &&
                !scope.has('scene') && !functions.has(api)) {
            if (!usesColorCodedTilemap) refuse(form, 'Enable the bundled color-coded-tilemap dependency for legacy tile operations.');
            const args = call(form, form.arguments.length);
            if (api === 'scene.setTileMap') {
                const [image, scale] = args;
                if (!image || args.length > 2) refuse(form, 'Use scene.setTileMap(image, optional TileScale).');
                const sizes = {'TileScale.Four': 4, 'TileScale.Eight': 8, 'TileScale.Sixteen': 16, 'TileScale.ThirtyTwo': 32};
                const size = scale ? sizes[name(scale)] : 16;
                if (!size) refuse(scale, 'Use TileScale.Four, Eight, Sixteen or ThirtyTwo.');
                const art = image.kind === ts.SyntaxKind.NullKeyword ? 'NULL' : checkedImage(image, scope, 256);
                return `game_set_legacy_tilemap(${art}, ${size}, __FILE__, __LINE__);`;
            }
            if (api === 'scene.setTile') {
                const [index, image, wall] = args;
                if (!image || args.length > 3) refuse(form, 'Use scene.setTile(color, image, optional wall flag).');
                const operands = [
                    {type: 'number', code: integerExpression(index, scope)},
                    {type: IMAGE_REFERENCE, code: checkedImage(image, scope)},
                    {type: 'boolean', code: wall ? booleanValue(wall, scope) : 'false'}
                ];
                return sequence([index, image, wall], operands,
                    ordered => `game_define_legacy_tile(${ordered.join(', ')})`) + ';';
            }
            const [sprite, index] = call(form, 2);
            const slot = sprite.kind === ts.SyntaxKind.NullKeyword ? -1 :
                namedSprite(sprite, 'Expected a sprite or null for a color-coded tile placement.', true, scope);
            return sequence([sprite, index], [{type: 'number', code: wallMotionSlot(slot, form)},
                {type: 'number', code: integerExpression(index, scope)}],
                ordered => `game_place_on_legacy_color(${ordered.join(', ')})`) + ';';
        }
        if (api === 'tiles.setCurrentTilemap' || api === 'tiles.setTilemap') {
            const [map] = call(form, 1);
            if (map.kind === ts.SyntaxKind.NullKeyword) {
                if (contact) refuse(map, 'Clear the tilemap outside a tile or wall callback.');
                return 'game_set_tilemap(0);';
            }
            if (isTilemapLiteral(map)) return activateTilemap(createTilemap(map, true));
            const named = ts.isIdentifier(map) && !scope.has(map.text) && !namespaceBinding(map, scope) && tilemaps.get(map.text);
            if (named) return activateTilemap(named);
            const data = tilemapDataValue(map, scope) ?? (ts.isCallExpression(map) || ts.isConditionalExpression(map) ?
                values.requireType(map, values.expression(map, scope, TILEMAP_DATA), TILEMAP_DATA) : null);
            if (!data) refuse(map, 'Expected a declared Arcade tilemap.');
            // The overlap pass still reads the active map after its callback returns.
            return `game_set_tilemap(${contact ? requiredTilemap(data) : data});`;
        }
        if (api === 'tiles.loadMap') {
            requireArcadeTilemaps(form);
            const [map] = call(form, 1);
            const cleanup = `game_destroy_sprites(${coverSpriteKind});`;
            if (map.kind === ts.SyntaxKind.NullKeyword) refuse(map, 'Unloading a Tilemaps world can retain its rendered layer and is outside this profile.');
            if (ts.isElementAccessExpression(map) && ts.isIdentifier(map.expression) && worldmapLists.has(map.expression.text)) {
                if (map.questionDotToken) refuse(map, 'Use a plain index into an initialized WorldMap array.');
                const {symbol} = worldmapLists.get(map.expression.text);
                return `{ struct arcade_tilemap *next_map = game_worldmap_at(&${symbol}, ${integerExpression(map.argumentExpression, scope)}, __FILE__, __LINE__); ${cleanup} game_set_tilemap(next_map); }`;
            }
            const reference = ts.isIdentifier(map) ? worldmaps.get(map.text) : createWorldmap(map, true);
            if (!reference) refuse(map, 'Expected a declared tiles.WorldMap.');
            return cleanup + ' ' + activateTilemap(reference);
        }
        if (api === 'tiles.destroySpritesOfKind') {
            requireArcadeTilemaps(form);
            const [kind] = call(form, 1);
            return `game_destroy_sprites(${integerExpression(kind, scope)});`;
        }
        if (api === 'tiles.placeOnRandomTile') {
            const [sprite, image] = call(form, 2);
            const slot = wallMotionSlot(createdSpriteSlot(sprite, scope) ??
                nullableSpriteSlot(sprite, 'Expected a named Arcade sprite or null to place on a tile.', scope), form);
            return `game_place_on_random_tile(${slot}, ${imageReference(image, 32, scope)});`;
        }
        if (api === 'tiles.placeOnTile') {
            const [sprite, location] = call(form, 2);
            const slot = createdSpriteSlot(sprite, scope) ??
                nullableSpriteSlot(sprite, 'Expected a named Arcade sprite or null to place on a tile.', scope);
            const cell = tileLocation(location, scope);
            if (contact?.kind === 'wall' && tileWaits && slot !== contact.spriteSlot) {
                return sequence([sprite, location], [{type: 'number', code: slot}, {type: TILE_LOCATION, code: cell}],
                    ([target, tile]) => `game_place_on_tile_from_wall(${target}, ${tile}, __FILE__, __LINE__)`) + ';';
            }
            return sequence([sprite, location], [{type: 'number', code: wallMotionSlot(slot, form)}, {type: TILE_LOCATION, code: cell}],
                args => `game_place_on_tile(${args.join(', ')})`) + ';';
        }
        if (api === 'tiles.setTileAt' || api === 'tiles.setWallAt') {
            const [location, value] = call(form, 2);
            const cell = tileLocation(location, scope);
            if (api === 'tiles.setTileAt') {
                if (ts.isTaggedTemplateExpression(value) && name(value.tag) === 'assets.tile' &&
                    ts.isNoSubstitutionTemplateLiteral(value.template)) {
                    const key = value.template.text.trim();
                    const lookup = assetLookup(value);
                    // The pinned SDK rejects the wrong factory kind and setTileAt ignores its null.
                    if (!lookup.lookup('tile', key) && lookup.lookup('image', key)) return `(void)(${cell});`;
                }
                return sequence([location, value], [
                    {type: TILE_LOCATION, code: cell}, {type: IMAGE_REFERENCE, code: imageReference(value, 32, scope)}
                ], args => `game_set_tile(${args.join(', ')})`) + ';';
            }
            const on = values.requireType(value, values.expression(value, scope), 'boolean');
            return sequence([location, value], [{type: TILE_LOCATION, code: cell}, {type: 'boolean', code: on}],
                ([target, state]) => `game_set_wall(${target}, ${state})`) + ';';
        }
        const actionAnimation = actionAnimationMember(member, scope);
        if (actionAnimation !== undefined && ['addAnimationFrame', 'setInterval'].includes(member.name.text)) {
            if (member.questionDotToken) refuse(member, 'Update a named Arcade action animation directly.');
            const [argument] = call(form, 1);
            if (member.name.text === 'setInterval') {
                return `game_set_action_interval(${actionAnimation}, ${wideLiteral(argument)?.code ?? integerExpression(argument, scope)}, __FILE__, __LINE__);`;
            }
            return `game_add_action_frame(${actionAnimation}, ${imageReference(argument, MAX_ANIMATION_FRAME, scope)}, __FILE__, __LINE__);`;
        }
        if (api === 'animation.attachAnimation') {
            const [sprite, animation] = call(form, 2);
            const id = actionAnimationBinding(animation, scope);
            if (id === undefined) refuse(animation, 'Attach a named Arcade action animation.');
            return `game_attach_action_animation(${spriteArgument(sprite, scope)}, ${id}, __FILE__, __LINE__);`;
        }
        if (api === 'animation.setAction') {
            const [sprite, action] = call(form, 2);
            return sequence([sprite, action], [
                {type: SPRITE_REFERENCE, code: spriteArgument(sprite, scope)},
                {type: 'number', code: integerExpression(action, scope)}
            ], args => `game_set_sprite_action(${args.join(', ')}, __FILE__, __LINE__)`) + ';';
        }
        if (api === 'animation.runImageAnimation') {
            if (form.arguments.length < 2 || form.arguments.length > 4) {
                refuse(form, 'Expected a sprite, animation frames, and optional interval and loop settings.');
            }
            const [sprite, frames, interval, loop] = call(form, form.arguments.length);
            const ref = managedSpriteRef(sprite, scope);
            const slot = ref ?? namedSprite(sprite, 'Expected a named Arcade sprite to animate.', false, scope);
            const repeat = loop ? values.requireType(loop, values.expression(loop, scope), 'boolean') : 'false';
            // A literal frame table keeps the existing static animation route.
            const collection = ts.isArrayLiteralExpression(unwrapHandler(frames)) ? null : listExpression(frames, scope);
            if (collection?.type === IMAGE_LIST) {
                return sequence([sprite, frames, interval, loop], [
                    {type: SPRITE_REFERENCE, code: ref ?? `game_capture_sprite(${slot})`}, collection,
                    {type: 'number', code: interval ? integerExpression(interval, scope) : 500},
                    {type: 'boolean', code: repeat}
                ], args => `game_start_list_image_animation(${args.join(', ')}, __FILE__, __LINE__)`) + ';';
            }
            const {symbol, count} = animationReference(frames);
            const constant = !interval || /^-?\d+$/.test(interval.getText());
            const period = !interval ? 500 : constant ? integer(interval, 0, 60000) || 500 :
                `game_animation_interval(${integerExpression(interval, scope)}, __FILE__, __LINE__)`;
            if (!constant) {
                return sequence([sprite, interval, loop], [
                    {type: SPRITE_REFERENCE, code: ref ?? `game_capture_sprite(${slot})`},
                    {type: 'number', code: period}, {type: 'boolean', code: repeat}
                ], ([target, time, looping]) =>
                    `game_start_ref_image_animation(${target}, ${symbol}, ${count}, ${time}, ${looping}, __FILE__, __LINE__)`) + ';';
            }
            const args = [slot, symbol, count, period, repeat];
            return ref ? `game_start_ref_image_animation(${[...args, '__FILE__', '__LINE__'].join(', ')});` :
                `game_start_image_animation(${args.join(', ')});`;
        }
        if (api === 'animation.runMovementAnimation') {
            if (form.arguments.length < 3 || form.arguments.length > 4) {
                refuse(form, 'Expected a sprite, movement path, duration and optional loop setting.');
            }
            const [sprite, path, duration, loop] = call(form, form.arguments.length);
            const ref = managedSpriteRef(sprite, scope);
            const slot = ref ?? namedSprite(sprite, 'Expected a named Arcade sprite to animate.', false, scope);
            const nodes = lowerMovementPath(path, ts, {name, call, refuse});
            const symbol = `arcade_movement_${movementPaths.length}`;
            movementPaths.push(`static const struct arcade_path_node ${symbol}[] = {\n    ${nodes.join(',\n    ')}\n};`);
            const repeat = loop ? values.requireType(loop, values.expression(loop, scope), 'boolean') : 'false';
            return sequence([duration, loop], [
                {type: 'real', code: coordinateExpression(duration, scope)}, {type: 'boolean', code: repeat}
            ], ([period, looping]) => {
                const args = [slot, symbol, nodes.length, period, looping];
                return ref ? `game_start_ref_movement_animation(${[...args, '__FILE__', '__LINE__'].join(', ')})` :
                    `game_start_movement_animation(${args.join(', ')})`;
            }) + ';';
        }
        if (api === 'animation.stopAnimation') {
            const [type, sprite] = call(form, 2);
            const kinds = new Map([
                ['animation.AnimationTypes.ImageAnimation', ['image']],
                ['animation.AnimationTypes.MovementAnimation', ['movement']],
                ['animation.AnimationTypes.All', ['image', 'movement']]
            ]).get(name(type));
            if (!kinds) refuse(type, 'Use ImageAnimation, MovementAnimation or All to stop an Arcade animation.');
            const ref = sprite.kind === ts.SyntaxKind.NullKeyword ? '(struct arcade_sprite_ref){0}' : managedSpriteRef(sprite, scope);
            const slot = ref ?? namedSprite(sprite, 'Expected a named Arcade sprite to stop animating.', false, scope);
            return kinds.map(kind => {
                if (!ref) return `game_stop_${kind}_animation(${slot});`;
                const source = kind === 'image' ? ', __FILE__, __LINE__' : '';
                return `game_stop_ref_${kind}_animation(${ref}${source});`;
            }).join(' ');
        }
        if (api === 'mp.setPlayerSprite') {
            if (contact) refuse(form, 'Bind multiplayer sprites outside synchronous tile and wall callbacks.');
            const [player, sprite] = call(form, 2);
            const lookup = multiplayerLookup(player, scope);
            const setup = [];
            let id;
            if (lookup) {
                id = 'arcade_player_lookup_' + spriteLocalCount++;
                // Resolve the player before the replacement expression can create or rebind a sprite.
                setup.push(`const unsigned ${id} = ${lookup};`);
            } else {
                id = selectedPlayer(player, scope);
            }
            if (isSpriteInitializer(sprite)) {
                if (!canCreateInCallback(sprite)) refuse(sprite, 'This sprite creation is outside the callback subset.');
                const ref = 'arcade_player_binding_' + spriteLocalCount++;
                return body([...setup, `struct arcade_sprite_ref ${ref};`, createSprite(sprite, {managed: true, slot: ref}, scope),
                    `game_mp_bind_sprite(${id}, ${ref});`]);
            }
            const ref = managedSpriteRef(sprite, scope) ??
                `game_capture_sprite(${namedSprite(sprite, 'Bind a named Arcade sprite to a player.', false, scope)})`;
            const bind = `game_mp_bind_sprite(${id}, ${ref});`;
            return setup.length ? body([...setup, bind]) : bind;
        }
        if (api === 'mp.moveWithButtons') {
            if (contact) refuse(form, 'Change multiplayer movement outside synchronous tile and wall callbacks.');
            const [player, x, y] = call(form, Math.max(1, Math.min(3, form.arguments.length)));
            return afterSelectingPlayer(player, scope, id =>
                movementSpeeds([x, y], scope, args => `game_mp_move_with_buttons(${id}, ${args.join(', ')})`) + ';');
        }
        if (api === 'mp.setPlayerState' || api === 'mp.changePlayerStateBy') {
            const [player, state, value] = call(form, 3);
            return afterSelectingPlayer(player, scope, id =>
                `game_set_player_${multiplayerState(state)}(${id}, ${integerExpression(value, scope)}, ${api === 'mp.changePlayerStateBy'});`);
        }
        if (api === 'mp.setPlayerIndicatorsVisible') {
            const [visible] = call(form, 1);
            if (visible.kind !== ts.SyntaxKind.FalseKeyword) refuse(visible, 'The Linux Arcade runner supports hidden multiplayer indicators.');
            return '(void)0;';
        }
        const controllerMove = /^controller(?:\.player([1-4]))?\.moveSprite$/.exec(api);
        if (controllerMove) {
            if (form.arguments.length < 1 || form.arguments.length > 3) {
                refuse(form, 'Expected a sprite and optional horizontal and vertical speeds.');
            }
            const [sprite, x, y] = call(form, form.arguments.length);
            const slot = nullableSpriteSlot(sprite, 'Expected a named Arcade sprite for controller movement.', scope);
            const player = Number(controllerMove[1] || 1);
            const prefix = player === 1 ? 'game_control_sprite(' : `game_control_player_sprite(${player}, `;
            return movementSpeeds([x, y], scope, args => `${prefix}${slot}, ${args.join(', ')})`) + ';';
        }
        const stopController = /^controller\.player([1-4])\.stopControllingSprite$/.exec(api);
        if (stopController) {
            const [sprite] = call(form, 1);
            const slot = sprite.kind === ts.SyntaxKind.NullKeyword ? -1 :
                namedSprite(sprite, 'Expected a named Arcade sprite or null for controller movement.', true, scope);
            const player = Number(stopController[1]);
            return player === 1 ? `game_stop_control(${slot});` : `game_stop_player_control(${player}, ${slot});`;
        }
        if (api === 'sprites.destroyAllSpritesOfKind') {
            const [kind, animation, duration] = call(form, Math.max(1, Math.min(3, form.arguments.length)));
            if (animation) return orderedIntegers([kind, duration], scope,
                ([group, time]) => `game_destroy_sprites_effect(${group}, ${effectKind(animation, scope)}, ${time})`, [0, 0]) + ';';
            return `game_destroy_sprites(${integerExpression(kind, scope)});`;
        }
        const playerInfo = /^info\.player([1-4])\.(\w+)$/.exec(api);
        const infoWrite = INFO_VALUE_WRITES.get(playerInfo ? 'info.' + playerInfo[2] : api);
        if (infoWrite) {
            const [amount] = call(form, 1);
            const [field, relative] = infoWrite;
            if (coordinateOperand(amount, scope)) {
                return `game_info_set_real(ARCADE_INFO_${field}, ${playerInfo?.[1] ?? 1}, ${coordinateExpression(amount, scope)}, ${relative});`;
            }
            const value = !relative && bareCountdown(amount) ? 'game_info_countdown(ARCADE_TRUNC, __FILE__, __LINE__)' :
                integerExpression(amount, scope);
            if (playerInfo) return `game_set_player_${field.toLowerCase()}(${playerInfo[1]}, ${value}, ${relative});`;
            return 'game_info_set(ARCADE_INFO_' + field + ', ' + value + ', ' + relative + ');';
        }
        const infoShow = /^info\.show(Score|Life|Countdown)$/.exec(api);
        if (infoShow) {
            const [visible] = call(form, 1);
            const value = values.requireType(visible, values.expression(visible, scope), 'boolean');
            return 'game_info_show(ARCADE_INFO_' + infoShow[1].toUpperCase() + ', ' + value + ');';
        }
        const infoColor = /^info\.set(Border|Background|Font)Color$/.exec(api);
        if (infoColor) {
            const [ink] = call(form, 1);
            return 'game_info_color(ARCADE_INFO_' + infoColor[1].toUpperCase() + ', ' + integerExpression(ink, scope) + ');';
        }
        if (api === 'info.setLifeImage') {
            const [image] = call(form, 1);
            return 'game_info_heart(' + imageReference(image, 8, scope) + ');';
        }
        if (api === 'info.startCountdown' || api === 'info.changeCountdownBy') {
            const [seconds] = call(form, 1);
            if (coordinateOperand(seconds, scope) && !Number.isInteger(Number(seconds.getText(file)) * 1000)) {
                return `game_info_timer_real(${coordinateExpression(seconds, scope)}, ${api === 'info.changeCountdownBy'});`;
            }
            return 'game_info_timer(' + countdownMilliseconds(seconds, scope) + ', ' + (api === 'info.changeCountdownBy') + ');';
        }
        if (api === 'info.stopCountdown') {
            call(form, 0);
            return 'game_info_stop_timer();';
        }
        if (api === 'scene.setBackgroundColor') {
            const [color] = call(form, 1);
            if (ts.isNumericLiteral(color) || (ts.isPrefixUnaryExpression(color) && ts.isNumericLiteral(color.operand))) {
                return `game_background(${integer(color, -2147483648, 2147483647)});`;
            }
            return `game_background(${integerExpression(color, scope)});`;
        }
        if (api === 'scene.setBackgroundImage') {
            const [image] = call(form, 1);
            if ((usesLiveBackdrop || mutableBackdrop(image)) && !scope.has('scene') && !functions.has(api)) {
                const value = values.requireType(image, values.expression(image, scope, IMAGE_REFERENCE), IMAGE_REFERENCE);
                return `game_bind_backdrop(${value}, __FILE__, __LINE__);`;
            }
            return values.emptyImage(image, scope) ? 'game_backdrop(0, 0, 0);' :
                imageCall(image, 'game_backdrop', undefined, [], scope);
        }
        if (api === 'scene.centerCameraAt') {
            return coordinateCall(form, scope, args => `game_camera_at(${args.join(', ')})`,
                args => `game_camera_precise(${args.join(', ')})`) + ';';
        }
        if (api === 'scene.cameraShake') {
            if (form.arguments.length > 2) refuse(form, 'Expected optional Arcade camera shake amplitude and duration.');
            const [amplitude, duration] = call(form, form.arguments.length);
            return wideOperands([amplitude, duration], scope,
                args => `game_camera_shake(${args.join(', ')})`, [4, 500]) + ';';
        }
        if (api === 'scene.cameraFollowSprite') {
            const [argument] = call(form, 1);
            const slot = nullableSpriteSlot(argument, 'Expected a named Arcade sprite or null for camera follow.', scope);
            return `game_camera_follow(${slot});`;
        }
        if (api === 'scene.addBackgroundLayer') refuse(form, 'Register parallax background layers at startup.');
        const target = spriteMember(form.expression, scope);
        if (SCALE_CALLS.has(api) && !scope.has('scaling') && !functions.has(api)) {
            if (!usesScalingExtension) refuse(form, 'Enable the bundled sprite-scaling extension.');
            return scaleCall(form, scope, null, api);
        }
        if (target && ['setScale', 'changeScale'].includes(target.member)) return scaleCall(form, scope, target, api);
        if (target && TEXT_SPRITE_METHODS.has(target.member)) return textSpriteCall(form, target, scope);
        if (target?.status) {
            const statusOperation = statusCall(form, target, scope);
            if (statusOperation) return statusOperation;
        }
        if (target?.member === 'follow' || target?.member === 'unfollow') {
            if (target.member === 'unfollow') {
                call(form, 0);
                return `game_follow_sprite(${target.slot}, -1, 0, 0);`;
            }
            const [actor, speed, turn] = call(form, Math.max(1, Math.min(3, form.arguments.length)));
            const slot = actor.kind === ts.SyntaxKind.NullKeyword ? -1 :
                namedSprite(actor, 'Expected a named Arcade sprite or null to follow.', true, scope);
            const operands = [speed, turn];
            const defaults = [100, 400];
            const follow = args => `game_follow_sprite(${target.slot}, ${slot}, ${args.join(', ')})`;
            const update = operands.some(node => node && coordinateOperand(node, scope)) ?
                sequence(operands, operands.map((node, index) => ({
                    type: 'real', code: node ? coordinateExpression(node, scope) : String(defaults[index])
                })), follow) : orderedIntegers(operands, scope, follow, defaults);
            return update + ';';
        }
        if (target?.member === 'sayText') return speechCall(form, target, scope);
        if (target?.member === 'say') return legacySpeechCall(form, target, scope);
        if (target?.member === 'setKind') {
            const [kind] = call(form, 1);
            return 'game_set_sprite_kind(' + target.slot + ', ' + integerExpression(kind, scope) + ');';
        }
        if (isSpriteInitializer(form)) {
            if (!canCreateInCallback(form)) refuse(form, 'This sprite creation is outside the callback subset.');
            return createSprite(form, null, scope);
        }
        if (api === 'sprites.destroy') {
            const [sprite, kind, duration] = call(form, Math.max(1, Math.min(3, form.arguments.length)));
            if (sprite.kind === ts.SyntaxKind.NullKeyword) {
                if (kind) effectKind(kind, scope);
                return '(void)0;';
            }
            if (!kind) {
                const ref = managedSpriteRef(unwrapHandler(sprite), scope);
                if (ref) return `game_destroy_ref(${ref}, true, __FILE__, __LINE__);`;
            }
            const slot = namedSprite(sprite, 'Destroy a named Arcade sprite.', true, scope);
            return kind ? timedDestroy(slot, kind, duration, scope) : `game_destroy(${slot});`;
        }
        if (target?.member === 'setVelocity') {
            const slot = wallMotionSlot(target.slot, form, true);
            if (contact?.kind === 'wall') {
                const [x, y] = call(form, 2);
                return body([`const struct arcade_sprite_ref velocity_target = game_capture_sprite(${slot});`,
                    `const double velocity_x = ${coordinateExpression(x, scope)};`,
                    `const double velocity_y = ${coordinateExpression(y, scope)};`,
                    `game_velocity_precise(${resolveSprite('velocity_target')}, velocity_x, velocity_y);`]);
            }
            return coordinateCall(form, scope, args => `game_set_velocity(${slot}, ${args.join(', ')})`,
                args => `game_velocity_precise(${slot}, ${args.join(', ')})`) + ';';
        }
        if (target?.member === 'setPosition') {
            const slot = wallMotionSlot(target.slot, form);
            return coordinateCall(form, scope, args => `game_position(${slot}, ${args.join(', ')})`,
                args => `game_position_precise(${slot}, ${args.join(', ')})`) + ';';
        }
        if (target?.member === 'setImage') {
            const [image] = call(form, 1);
            return values.emptyImage(image, scope) ? `(void)(${target.slot});` :
                imageCall(image, 'game_image', target.slot, [], scope);
        }
        if (target?.member === 'setFlag' || target?.member === 'setStayInScreen' ||
            target?.member === 'setBounceOnWall') {
            let constant, enabled;
            if (target.member === 'setFlag') {
                const [flag, value] = call(form, 2);
                constant = SPRITE_FLAGS.get(name(flag));
                if (!constant) refuse(flag, 'Use a supported SpriteFlag.');
                enabled = value;
            } else {
                [enabled] = call(form, 1);
                constant = target.member === 'setStayInScreen' ? 'ARCADE_STAY_IN_SCREEN' : 'ARCADE_BOUNCE_ON_WALL';
            }
            const value = values.requireType(enabled, values.expression(enabled, scope), 'boolean');
            return `game_flag(${target.slot}, ${constant}, ${value});`;
        }
        if (target?.member === 'onDestroyed') {
            const [callback] = call(form, 1);
            if (!syncCallback(callback)) refuse(callback, 'Expected a synchronous parameterless callback for a destroyed sprite.');
            return `game_on_sprite_destroyed(${target.slot}, ${lifecycleEvent(form, callback, scope).symbol});`;
        }
        if (target?.member === 'startEffect') {
            const [kind, duration] = call(form, Math.max(1, Math.min(2, form.arguments.length)));
            return orderedIntegers([duration], scope,
                args => `game_start_effect(${effectKind(kind, scope)}, ${target.slot}, ${args[0]}, 0, false)`, [0]) + ';';
        }
        if (!form.questionDotToken && ts.isPropertyAccessExpression(form.expression) && !form.expression.questionDotToken &&
                form.expression.name.text === 'destroy' && !form.arguments.length) {
            const anchor = statusAnchorRef(unwrapHandler(form.expression.expression), scope);
            if (anchor) {
                call(form, 0);
                return `game_destroy_ref(${anchor}, false, __FILE__, __LINE__);`;
            }
        }
        if (target?.member === 'destroy') {
            const [kind, duration] = call(form, Math.min(2, form.arguments.length));
            if (kind) return timedDestroy(target.slot, kind, duration, scope);
            return target.local || !target.key ? `game_destroy(${target.slot});` : destroySprite(target.key, false);
        }
        return null;
    };
    function declareNamespaceState (member, declaration, namespace, packedImage = false) {
        const exported = Boolean(member.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword));
        if (!privateNamespaceState.has(declaration)) privateNamespaceState.set(declaration, new Map());
        const privateMembers = privateNamespaceState.get(declaration);
        const symbol = 'arcade_namespace_value_' + (namespaceStates.length + handlerSlots.length);
        const item = member.declarationList.declarations[0];
        let value;
        if (item.type && ts.isFunctionTypeNode(item.type)) {
            const type = values.handlerType(item.type);
            if (member.declarationList.declarations.length !== 1 || !ts.isIdentifier(item.name) ||
                !(member.declarationList.flags & ts.NodeFlags.Let) || item.exclamationToken || item.initializer ||
                member.modifiers?.some(modifier => modifier.kind !== ts.SyntaxKind.ExportKeyword)) {
                refuse(item, 'Declare one Arcade namespace handler with let and assign it separately.');
            }
            value = {name: item.name.text, symbol, type, mutable: true};
        } else value = values.stateDeclaration(member, globals, symbol, packedImage);
        const qualified = namespace + '.' + value.name;
        if (privateMembers.has(value.name) || namespacePrivate.get(declaration)?.has(value.name) ||
            publicNamespaceState.get(qualified)?.declaration === declaration ||
            (exported && (reserved.has(qualified) || functions.has(qualified)))) {
            refuse(member, 'Declare a unique Arcade namespace value.');
        }
        if (exported) {
            value.declaration = declaration;
            publicNamespaceState.set(qualified, value);
            reserved.add(qualified);
        } else privateMembers.set(value.name, value);
        if (value.type === IMAGE_REFERENCE) namespaceImageRoots.push(symbol);
        if (value.type === SPRITE_REFERENCE) spriteBindingRoots.push(`&${symbol}`);
        if (LIST_ELEMENTS.has(value.type)) namespaceListRoots.push(symbol);
        if (values.handlerArity(value.type)) handlerSlots.push(value);
        else namespaceStates.push(['text', IMAGE_REFERENCE, SPRITE_REFERENCE, TILEMAP_DATA].includes(value.type) || LIST_ELEMENTS.has(value.type) ? `static ${values.cType(value.type)} ${symbol};` :
            `static ${values.scalarStorage(value.type)} ${symbol};`);
        if (value.initializer) {
            start.push(located(member, value.initializer));
            if (value.inertInitializer) inertNamespaceStores++;
        }
    }

    const flowNext = 1;
    const flowReturn = 2;
    const flowBreak = 4;
    const flowContinue = 8;
    let nextSwitch = 0;
    const guardedEnumSwitches = new WeakSet();

    function statementListFlow (body) {
        let flow = flowNext;
        for (const statement of body) {
            if (!(flow & flowNext)) break;
            flow = (flow & ~flowNext) | statementFlow(statement);
        }
        return flow;
    }

    function statementFlow (statement) {
        if (ts.isReturnStatement(statement)) return flowReturn;
        if (ts.isBreakStatement(statement)) return flowBreak;
        if (ts.isContinueStatement(statement)) return flowContinue;
        if (ts.isBlock(statement)) return statementListFlow(statement.statements);
        if (ts.isIfStatement(statement)) {
            return statementFlow(statement.thenStatement) |
                (statement.elseStatement ? statementFlow(statement.elseStatement) : flowNext);
        }
        if (ts.isSwitchStatement(statement)) {
            let suffix = flowNext;
            let entries = 0;
            let hasDefault = false;
            for (const clause of [...statement.caseBlock.clauses].reverse()) {
                const flow = statementListFlow(clause.statements);
                suffix = (flow & ~flowNext) | (flow & flowNext ? suffix : 0);
                entries |= suffix;
                hasDefault ||= ts.isDefaultClause(clause);
            }
            if ((!hasDefault && !guardedEnumSwitches.has(statement)) || entries & flowBreak) entries |= flowNext;
            return entries & ~flowBreak;
        }
        return flowNext;
    }

    function alwaysReturns (statement) {
        return statementFlow(statement) === flowReturn;
    }
    function guardExhaustiveResultSwitch (procedure) {
        const {definition, namespace} = procedure;
        const [statement] = definition.body.statements;
        if (procedure.resultType !== 'number' || definition.body.statements.length !== 1 ||
            !ts.isSwitchStatement(statement)) return;
        const selector = unwrapHandler(statement.expression);
        if (!ts.isIdentifier(selector)) return;
        const parameter = definition.parameters.find(item => ts.isIdentifier(item.name) && item.name.text === selector.text);
        const annotation = parameter?.type && name(parameter.type);
        if (!annotation) return;
        const localEnum = namespace && namespace + '.' + annotation;
        const key = numericEnums.has(localEnum) ? localEnum : annotation;
        if (!numericEnums.has(key)) return;
        const members = new Set([...enumValues].filter(([member]) => member.startsWith(key + '.'))
            .map(([, value]) => value));
        if (!members.size) return;
        for (const clause of statement.caseBlock.clauses) {
            if (!ts.isCaseClause(clause)) return;
            members.delete(numericEnumMember(unwrapHandler(clause.expression), globals));
        }
        if (!members.size) guardedEnumSwitches.add(statement);
    }

    function declareProcedure (statement, namespace = null) {
        const procedure = procedureDeclarations.get(statement);
        const id = procedure?.id;
        if (!procedure || statement.asteriskToken || statement.typeParameters ||
            statement.modifiers?.some(modifier => !namespace || modifier.kind !== ts.SyntaxKind.ExportKeyword) ||
            reserved.has(id) || globals.has(id)) {
            refuse(statement, 'Declare a unique synchronous Arcade procedure.');
        }
        if (statement.type && statement.type.kind !== ts.SyntaxKind.VoidKeyword && !procedure.resultType) {
            refuse(statement.type, 'Use a void, number, boolean, string, Image, Sprite, tile location, TileMapData or typed list Arcade procedure result.');
        }
        if (procedure.unsupportedResult) refuse(procedure.unsupportedResult, 'Return compatible numbers, booleans, strings, images, tile locations, tilemap data or typed lists from this Arcade procedure.');
        if (procedure.resultType) {
            // A call statement can run any numeric or Boolean procedure. Calls that read the result are checked in place.
            if (!supportsSuspendingResult(procedure)) checkResultEffects(statement, procedure);
            if (!alwaysReturns(statement.body)) guardExhaustiveResultSwitch(procedure);
            if (!alwaysReturns(statement.body)) refuse(statement, 'Return a result on every Arcade procedure path.');
        }
        reserved.add(id);
    }
    const loopStep = 'arcade_loop_step(arcade_loop_budget, arcade_loop_budget == &arcade_startup_loop_budget, __FILE__, __LINE__);';

    // PXT runs top-level statements and namespace bodies alike, in file order.
    function startupStatement (statement) {
        if (usesStartupControl(statement)) {
            const canMove = afterTileRegistration(statement);
            if (containsOperation(statement, node => startupWait(node) || startupProcedure(node) ||
                (canMove && isExplicitMove(node)))) {
                startupScript(statement);
            } else start.push(...statements({statements: [statement]}, new Map(globals)));
            return;
        }
        const form = expression(statement);
        if (waitingValueAssignment(form) || waitingValueCall(form) || findPrompt(form)) {
            startupScript(statement);
            return;
        }
        const update = assignActionAnimation(form, globals) ?? listAssignment(form, globals) ?? assignWorldmapList(form) ?? assignHandler(form, globals) ?? assignNamespaceSprite(form, globals) ?? assignSpriteData(form, globals) ?? values.assignNamespace(form, globals) ?? values.update(form, globals);
        if (update) {
            start.push(located(statement, update));
            return;
        }
        const visibility = playerVisibility(form, globals) ?? statsSetting(form, globals);
        if (visibility) {
            start.push(located(statement, visibility));
            return;
        }
        const property = setSpriteProperty(form, globals, null, true);
        if (property) {
            if (statusMayWait(form) && property.startsWith('game_write_status(') && statement.pos > waitingStatusZero[0].statement.pos) {
                startupScript(statement);
                return;
            }
            startupMove(statement, form, property);
            return;
        }
        const repeatSetting = keyboardRepeatAssignment(form, globals);
        if (repeatSetting) {
            start.push(located(statement, repeatSetting));
            return;
        }
        if (ts.isBinaryExpression(form) && ts.isIdentifier(form.left)) {
            const key = form.left.text;
            if (pendingSprites.has(key)) {
                if (form.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
                    refuse(form, 'Initialize the named Arcade sprite with an assignment.');
                }
                declareSprite(statement, key, form.right, true, false);
                pendingSprites.delete(key);
                return;
            }
            if (sprites.has(key)) {
                start.push(located(statement, rebindSprite(form, sprites.get(key), globals)));
                return;
            }
            if (globals.has(key)) {
                start.push(located(statement, values.assignment(form, globals)));
                return;
            }
        }
        if (!ts.isCallExpression(form)) refuse(form, 'Expected an Arcade call or a supported sprite assignment.');
        const api = name(form.expression);
        // gate-shapes-allow: only a pre-filter; browserKey re-checks the whole name (browserEvents.<Key>.<method>, nothing more) and returns null otherwise.
        const keyboardMethod = api.split('.').at(-1);
        const keyboardKey = ['onEvent', 'addEventListener'].includes(keyboardMethod) ?
            browserKey(api, keyboardMethod, globals, form) : null;
        const preparesSong = music.preparesBackgroundSong(form);
        const handler = invokeHandler(form, globals);
        if (handler) {
            start.push(located(statement, handler));
        } else if (keyboardKey !== null) {
            const [event, callback] = call(form, 2);
            const kind = keyboardEventKind(event);
            if (keyboardRegistrations === 64) refuse(form, 'Use at most 64 browser keyboard registrations.');
            keyboardRegistrations++;
            let symbol;
            if (syncCallback(callback)) {
                symbol = 'arcade_keyboard_event_' + keyboardEvents.length;
                keyboardEvents.push({callback, symbol});
            } else {
                symbol = namedKeyboardCallback(callback, globals);
            }
            start.push(located(statement, 'game_register_browser_key(' + [keyboardKey, kind,
                keyboardMethod === 'addEventListener', symbol].join(', ') + ');'));
        } else if (startupProcedure(form) || blocksOnMusic(form) || isWaitingDestroy(form) || api === 'game.waitAnyButton') {
            startupScript(statement);
        } else if (preparesSong || isPauseUntil(form) || suspends(form)) {
            const resume = 'arcade_resume_start_' + startupWaits.length;
            const begin = preparesSong ? `game_after_frame_then(${resume});` :
                isPauseUntil(form) ? startupConditionWait(form, resume, globals) : suspensionCall(form, resume, globals);
            start.push(located(statement, begin));
            startupWaits.push({resume, next: start.length, beginScore: preparesSong ? located(statement, music.emit(form, globals)) : null});
        } else if (isBackgroundRegistration(api)) {
            start.push(located(statement, registerBackground(form, globals)));
        } else if (api.startsWith('browserEvents.') && !globals.has('browserEvents') &&
            (/^browserEvents\.Mouse\w+\.onEvent$/.test(api) ||
                ['browserEvents.onMouseMove', 'browserEvents.onWheel'].includes(api) ||
                api === 'browserEvents.onEvent' && pointerEvents.has(form.arguments[0] && name(form.arguments[0])))) {
            if (!usesBrowserEvents) refuse(form, 'Enable the bundled browser-events dependency for pointer input.');
            const mouse = /^browserEvents\.Mouse(\w+)\.onEvent$/.exec(api);
            const [first, second] = call(form, mouse || api === 'browserEvents.onEvent' ? 2 : 1);
            const callback = second ?? first;
            let event, button = 0, arity;
            if (mouse) {
                button = pointerButtons.get(mouse[1]);
                if (button === undefined) refuse(form, 'Use a bundled browser-events mouse button.');
                event = ['browserEvents.MouseButtonEvent.Pressed', 'browserEvents.MouseButtonEvent.Released'].indexOf(name(first));
                if (event < 0) refuse(first, 'Use a Pressed or Released mouse button event.');
                arity = 2;
            } else if (api === 'browserEvents.onEvent') {
                event = pointerEvents.get(name(first));
                arity = 0;
            } else {
                event = api === 'browserEvents.onMouseMove' ? 2 : 8;
                arity = event === 2 ? 2 : 3;
            }
            if (!syncCallback(callback, callback.parameters?.length ?? -1, false, true) ||
                callback.parameters.length > arity || callback.parameters.some(parameter =>
                    !ts.isIdentifier(parameter.name) || parameter.dotDotDotToken || parameter.questionToken ||
                    parameter.initializer || parameter.modifiers || (parameter.type && name(parameter.type) !== 'number'))) {
                refuse(callback, 'Use a synchronous browser-events callback with named numeric parameters.');
            }
            const symbol = 'arcade_pointer_event_' + pointerHandlers.length;
            pointerHandlers.push({callback, symbol});
            start.push(located(statement, [
                'game_register_pointer_event(', [event, button, mouse ? 'true' : 'false', symbol].join(', '), ');'
            ].join('')));
        } else if (api === 'mp.onButtonEvent' || api === 'mp.onControllerEvent') {
            const controllerEvent = api === 'mp.onControllerEvent';
            const [first, second, third] = call(form, controllerEvent ? 2 : 3);
            const handler = controllerEvent ? second : third;
            let event;
            if (controllerEvent) {
                event = /^ControllerEvent\.(Connected|Disconnected)$/.exec(name(first))?.[1]?.toLowerCase();
                if (!event) refuse(first, 'Use a Connected or Disconnected multiplayer controller event.');
            } else {
                const type = name(second);
                if (!['ControllerButtonEvent.Pressed', 'ControllerButtonEvent.Released'].includes(type)) {
                    refuse(second, 'Use a Pressed or Released multiplayer button event.');
                }
                event = multiplayerButton(first) + (type.endsWith('.Released') ? '_released' : '');
            }
            const arity = handler.parameters?.length ?? -1;
            if (arity > 1 || !syncCallback(handler, arity) ||
                handler.parameters.some(param => !ts.isIdentifier(param.name) || param.initializer ||
                    param.dotDotDotToken || param.questionToken || (param.type && name(param.type) !== 'mp.Player'))) {
                refuse(handler, 'Use a synchronous multiplayer callback with an optional player parameter.');
            }
            const parameter = handler.parameters[0]?.name;
            const ready = registerDispatch(statement);
            for (let player = 1; player <= 4; player++) {
                const registration = !controllerEvent && player === 1 ? event : `player${player}_${event}`;
                setControllerHandler(registration, {block: handler.body, ready, player, parameter}, true);
            }
        } else if (api === 'sprites.onOverlap') {
            if (overlaps.length === 32) refuse(form, 'Use up to 32 sprite overlap registrations.');
            const [a, b, callback] = call(form, 3);
            const kinds = [spriteKind(a), spriteKind(b)];
            if (!contactCallback(callback)) {
                refuse(callback, 'Expected a synchronous overlap callback with up to two named sprite parameters.');
            }
            const symbol = 'arcade_overlap_' + overlaps.length;
            const registration = located(statement, 'game_register_overlap(' + [...kinds, symbol].join(', ') + ');');
            if (startupMaySuspend) start.push(registration);
            overlaps.push({callback, symbol, registration});
        } else if (api === 'sprites.onCreated' || api === 'sprites.onDestroyed') {
            start.push(located(statement, lifecycleRegistration(form, globals)));
        } else if (api === 'statusbars.onZero' || api === 'statusbars.onStatusReached') {
            if (statusEvents.length === 32) refuse(form, 'Use up to 32 status bar event registrations.');
            const zero = api === 'statusbars.onZero';
            const args = call(form, zero ? 2 : 5);
            const callback = args.at(-1);
            if (!syncCallback(callback, 1)) refuse(callback, 'Use a synchronous status bar callback with one parameter.');
            const symbol = 'arcade_status_event_' + statusEvents.length;
            const waiting = waitingStatusIds.get(callback);
            statusEvents.push({callback, symbol, waiting});
            let comparison = 'ZERO', percentage = false, threshold = 0;
            if (!zero) {
                const match = /^statusbars\.StatusComparison\.(EQ|NEQ|LT|LTE|GT|GTE)$/.exec(name(args[1]));
                if (!match) refuse(args[1], 'Use a statusbars.StatusComparison member.');
                comparison = match[1];
                const type = name(args[2]);
                if (!['statusbars.ComparisonType.Percentage', 'statusbars.ComparisonType.Fixed'].includes(type)) {
                    refuse(args[2], 'Use Percentage or Fixed status bar comparison.');
                }
                percentage = type.endsWith('.Percentage');
                threshold = coordinateExpression(args[3], globals);
            }
            const kind = integerExpression(args[0], globals);
            if (waiting) start.push(located(statement, `game_register_waiting_status_zero(${kind}, ${waiting});`));
            else start.push(located(statement, `game_register_status(${kind}, ARCADE_STATUS_${comparison}, ${percentage}, ${threshold}, ${symbol});`));
        } else if (/^info\.(?:player[1-4]\.)?on(?:Score|LifeZero)$/.test(api) ||
                api === 'info.onCountdownEnd') {
            const player = /^info\.player([1-4])\./.exec(api)?.[1];
            const scoreEvent = api.endsWith('.onScore');
            const args = call(form, scoreEvent ? 2 : 1);
            const callback = args.at(-1);
            if (!syncCallback(callback)) refuse(callback, 'Expected a synchronous, parameterless Arcade HUD callback.');
            const symbol = 'arcade_info_event_' + infoEvents.length;
            infoEvents.push({callback, symbol, scoreEvent});
            const prefix = player ? `game_player_on_score(${player}, ` : 'game_info_on_score(';
            const registration = scoreEvent ? prefix + integerExpression(args[0], globals) :
                player ? `game_player_on_life_zero(${player}` : 'game_info_on_end(' + (api === 'info.onCountdownEnd');
            start.push(located(statement, registration + ', ' + symbol + ');'));
        } else if (api === 'scene.onHitTile') {
            if (!usesColorCodedTilemap) refuse(form, 'Enable the bundled color-coded-tilemap dependency for indexed wall callbacks.');
            if (wallHits.length === 16) refuse(form, 'Use up to 16 wall hit registrations.');
            const [kind, index, callback] = call(form, 3);
            if (!syncCallback(callback, 1)) refuse(callback, 'Use a synchronous color-coded wall callback with one Sprite parameter.');
            addContact(wallHits, 'legacy_wall_hit', spriteKind(kind), callback, statement, integerExpression(index, globals));
        } else if (api === 'scene.onHitWall') {
            if (wallHits.length === 16) refuse(form, 'Use up to 16 wall hit registrations.');
            const [kind, callback] = call(form, 2);
            if (!contactCallback(callback)) {
                refuse(callback, 'Expected a synchronous wall callback with sprite and location parameters.');
            }
            const kindValue = spriteKind(kind);
            // Wall callbacks belong to tilemap collisions. A screen edge by
            // itself cannot dispatch one, even for a projectile that bounces.
            if (!mayInstallTilemap && containsOperation(callback.body, blocksOnMusic)) return;
            addContact(wallHits, 'wall_hit', kindValue, callback, statement);
        } else if (api === 'scene.onOverlapTile') {
            if (tileOverlaps.length === maxTileOverlapHandlers) refuse(form, `Use up to ${maxTileOverlapHandlers} tile overlap registrations.`);
            const [kind, image, callback] = call(form, 3);
            if (!contactCallback(callback)) {
                refuse(callback, 'Expected a synchronous tile overlap callback with sprite and location parameters.');
            }
            addContact(tileOverlaps, 'tile_overlap', spriteKind(kind), callback, statement, imageReference(image));
        } else if (api === 'scene.addBackgroundLayer') {
            if (layerCount === 4) refuse(form, 'This probe supports up to four parallax background layers.');
            if (form.arguments.length < 1 || form.arguments.length > 3) {
                refuse(form, 'Expected a parallax image with optional distance and alignment.');
            }
            const [image, distance, alignment] = call(form, form.arguments.length);
            const amount = !distance ? 100 : Math.max(1, integer(distance, -2147483648, 2147483647) || 100);
            const edge = alignment ? LAYER_ALIGNMENTS.get(name(alignment)) : 'ARCADE_ALIGN_BOTTOM';
            if (!edge) refuse(alignment, 'Expected an Arcade background alignment.');
            start.push(located(statement, imageCall(image, 'game_parallax', undefined, [amount, edge], globals)));
            layerCount++;
        } else {
            const button = api.endsWith('.onEvent') && buttonTarget(api.slice(0, -'.onEvent'.length));
            const player = /^controller\.player([1-4])\.(onEvent|onButtonEvent)$/.exec(api);
            if (button || player) {
                registerControllerEvent(form, statement, button, player);
                return;
            }
            const operation = visualCall(form, globals);
            if (!operation) refuse(form, `Arcade operation ${api} is outside this probe.`);
            startupMove(statement, form, operation);
        }
    }

    prepareNestedRegistrations();
    const namespaces = new Set();
    for (const statement of file.statements) {
        if (ts.isEmptyStatement(statement)) continue;
        if (ts.isEnumDeclaration(statement)) {
            declareEnum(statement);
            continue;
        }
        if (ts.isFunctionDeclaration(statement)) {
            declareProcedure(statement);
            continue;
        }
        if (ts.isModuleDeclaration(statement)) {
            const dotted = dottedImageGallery(statement);
            if (dotted && !statement.modifiers) {
                for (const member of dotted.declarations) declareImage(member, dotted.name);
                continue;
            }
            if (statement.modifiers || !ts.isIdentifier(statement.name) || !statement.body ||
                !ts.isModuleBlock(statement.body)) refuse(statement, 'Declare an Arcade namespace with a body.');
            const namespace = statement.name.text;
            if (namespace === 'SpriteKind' || namespace === 'StatusBarKind') {
                declareSpriteKinds(statement, namespace === 'StatusBarKind');
                continue;
            }
            if (!namespaces.has(namespace)) {
                if ((namespace !== 'controller' && reserved.has(namespace)) || globals.has(namespace)) {
                    refuse(statement, 'Declare an Arcade namespace with a unique name.');
                }
                reserved.add(namespace);
                namespaces.add(namespace);
            }
            for (const member of statement.body.statements) {
                if (namespace === 'controller') {
                    if ((!ts.isEnumDeclaration(member) && !ts.isFunctionDeclaration(member)) ||
                        (member.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword) &&
                            SDK_CONTROLLER_MEMBERS.has(member.name?.text))) {
                        refuse(member, 'Extend Arcade controller with procedures or enums that do not replace SDK members.');
                    }
                }
                if (ts.isInterfaceDeclaration(member)) continue;
                if (ts.isFunctionDeclaration(member)) declareProcedure(member, namespace);
                else if (ts.isEnumDeclaration(member)) declareEnum(member, namespace);
                else if (ts.isVariableStatement(member)) {
                    const [item] = member.declarationList.declarations;
                    const constant = Boolean(member.declarationList.flags & ts.NodeFlags.Const);
                    const privatePackedImage = !member.modifiers?.length && constant &&
                        (!item.type || name(item.type) === 'Image') && isPackedImage(item.initializer);
                    if (constant && isStaticImageDeclaration(member) && !privatePackedImage) {
                        declareImage(member, namespace);
                    } else declareNamespaceState(member, statement, namespace, privatePackedImage);
                }
                else if (isStartupStatement(member)) startupStatement(member);
                else refuse(member, 'Use procedures, numeric enums, values or startup statements in an Arcade namespace.');
            }
            continue;
        }
        if (ts.isVariableStatement(statement)) {
            if (statement.declarationList.declarations.length !== 1) {
                refuse(statement, 'Declare each top-level Arcade value in its own statement.');
            }
            const [declaration] = statement.declarationList.declarations;
            const initializer = declaration.initializer;
            if (isStoredSound(declaration)) {
                music.check(initializer);
                continue;
            }
            if (initializer && ts.isCallExpression(initializer) && name(initializer.expression) === 'SpriteKind.create') {
                if (!(statement.declarationList.flags & ts.NodeFlags.Const)) {
                    refuse(statement, 'Declare a top-level Arcade sprite kind with const.');
                }
                call(initializer, 0);
                const kind = nextKind++;
                const value = values.declaration(statement, globals, {type: 'number', code: String(kind)});
                value.spriteKind = kind;
                start.push(located(statement, `${value.symbol} = ${value.initializer};`));
                continue;
            }
            const waitingCall = initializer && waitingValueCall(initializer);
            if (waitingCall) {
                const value = values.declaration(statement, globals, waitingValueInitializer(waitingCall));
                startupScript(statement, value);
                continue;
            }
            if (declaration.type && ts.isArrayTypeNode(declaration.type) &&
                name(declaration.type.elementType) === 'tiles.WorldMap') {
                requireArcadeTilemaps(declaration);
                const flags = statement.declarationList.flags;
                const id = declaration.name;
                if (statement.modifiers || statement.declarationList.declarations.length !== 1 || !ts.isIdentifier(id) ||
                    !(flags & (ts.NodeFlags.Const | ts.NodeFlags.Let)) || reserved.has(id.text) || globals.has(id.text)) {
                    refuse(statement, 'Declare one uniquely named top-level tiles.WorldMap[] binding with let or const.');
                }
                if (!initializer) refuse(declaration, 'Initialize the WorldMap array with a literal.');
                const symbol = `arcade_worldmap_list_${worldmapLists.size}`;
                worldmapLists.set(id.text, {symbol, mutable: Boolean(flags & ts.NodeFlags.Let)});
                reserved.add(id.text);
                // Keep empty initializers at their source position as well.
                start.push(located(statement, `${symbol} = (struct arcade_worldmap_list){0}; ${initializeWorldmapList(initializer, symbol)}`));
                continue;
            }
            if (isPlayerSelector(initializer) || isSpritePlayerSelector(initializer)) {
                const initialization = declarePlayer(statement, globals);
                if (initialization) start.push(initialization);
                continue;
            }
            if (isActionAnimationDeclaration(declaration)) {
                const id = declaration.name;
                if (statement.modifiers || statement.declarationList.declarations.length !== 1 || !ts.isIdentifier(id) ||
                    !(statement.declarationList.flags & (ts.NodeFlags.Let | ts.NodeFlags.Const)) ||
                    (declaration.type && name(declaration.type) !== 'animation.Animation') ||
                    reserved.has(id.text) || functions.has(id.text) || globals.has(id.text)) {
                    refuse(statement, 'Declare one uniquely named top-level Arcade action animation.');
                }
                if (actionAnimations.size === MAX_ACTION_ANIMATIONS) refuse(statement, `Declare up to ${MAX_ACTION_ANIMATIONS} Arcade action animations.`);
                const symbol = 'arcade_action_animation_' + actionAnimations.size;
                const mutable = Boolean(statement.declarationList.flags & ts.NodeFlags.Let);
                const create = actionAnimationValue(initializer, globals);
                actionAnimations.set(id.text, {symbol, mutable});
                reserved.add(id.text);
                if (initializer) {
                    start.push(located(statement, symbol + ' = ' + create + ';'));
                    if (create === nullActionAnimation) inertNamespaceStores++;
                }
                continue;
            }
            if (isStaticImageDeclaration(statement)) {
                declareImage(statement);
                continue;
            }
            if (statement.declarationList.declarations.some(item => isProjectAnimation(item.initializer))) {
                const type = declaration.type;
                if (statement.modifiers || !(statement.declarationList.flags & ts.NodeFlags.Const) ||
                    statement.declarationList.declarations.length !== 1 || !ts.isIdentifier(declaration.name) ||
                    (type && (!ts.isArrayTypeNode(type) || name(type.elementType) !== 'Image')) ||
                    reserved.has(declaration.name.text) || globals.has(declaration.name.text)) {
                    refuse(statement, 'Declare each named Arcade animation in its own const statement.');
                }
                const animationName = declaration.name.text;
                namedAnimations.set(animationName, projectAnimation(initializer));
                reserved.add(animationName);
                continue;
            }
            const initializesWorldmap = isWorldmap(initializer);
            const mutableTilemap = Boolean(statement.declarationList.flags & ts.NodeFlags.Let);
            if (initializesWorldmap || (initializer && isTilemapLiteral(initializer) && !mutableTilemap)) {
                if (statement.modifiers || !(statement.declarationList.flags & ts.NodeFlags.Const) ||
                    statement.declarationList.declarations.length !== 1 || !ts.isIdentifier(declaration.name) ||
                    (declaration.type && name(declaration.type) !== (initializesWorldmap ? 'tiles.WorldMap' : 'tiles.TileMapData')) ||
                    reserved.has(declaration.name.text) || globals.has(declaration.name.text)) {
                    refuse(statement, 'Declare each named tilemap in its own const statement.');
                }
                const mapName = declaration.name.text;
                if (initializesWorldmap) worldmaps.set(mapName, createWorldmap(initializer, false));
                else tilemaps.set(mapName, createTilemap(initializer));
                reserved.add(mapName);
                continue;
            }
            const playerLookup = isPlayerSpriteLookup(initializer);
            const spriteAlias = Boolean(startupSpriteAlias(initializer));
            const initializesSprite = playerLookup || spriteAlias || isSpriteInitializer(initializer);
            const type = declaration.type && name(declaration.type);
            const nullSprite = ['Sprite', 'StatusBarSprite', 'TextSprite'].includes(type) &&
                (!initializer || absentSprite(initializer, globals));
            if (!initializesSprite && !nullSprite) {
                const prompts = nestedPrompts(promptRoot(statement));
                if (prompts.length) {
                    const answers = prompts.map(prompt => promptAnswer(prompt));
                    startupScript(statement, values.declaration(statement, globals), answers);
                    continue;
                }
                const value = values.declaration(statement, globals);
                start.push(located(statement, `${value.symbol} = ${value.initializer};`));
                continue;
            }
            const flags = statement.declarationList.flags;
            const mutable = Boolean(flags & ts.NodeFlags.Let);
            if (statement.modifiers || (!mutable && (!(flags & ts.NodeFlags.Const) || nullSprite)) ||
                statement.declarationList.declarations.length !== 1 || !ts.isIdentifier(declaration.name) ||
                (type && !['Sprite', 'StatusBarSprite', 'TextSprite'].includes(type))) refuse(statement, 'Declare one named sprite with let or const.');
            const sprite = declaration.name.text;
            if (reserved.has(sprite) || globals.has(sprite)) refuse(declaration, 'Declare a unique sprite name.');
            reserved.add(sprite);
            const managed = playerLookup || spriteAlias || managedSpriteNames.has(sprite) || (nullSprite && !startupSpriteWrites.has(sprite));
            if (nullSprite && !managed) pendingSprites.add(sprite);
            else declareSprite(statement, sprite, initializer, mutable, managed);
            continue;
        }
        startupStatement(statement);
    }
    for (const [id, procedure] of functions) {
        procedure.scope = new Map(globals);
        const types = procedureParameterTypes(procedure);
        procedure.parameters = procedure.definition.parameters.map((node, index) =>
            values.parameter(node, procedure.scope, types[index], globals,
                ts.isIdentifier(node.name) &&
                    (functions.has(node.name.text) || (types[index] === SPRITE_REFERENCE && namespaces.has(node.name.text)) ||
                        (types[index] === 'number' && node.name.text !== 'SpriteKind' && numericEnums.has(node.name.text) &&
                            node.type && name(node.type) === node.name.text))));
        procedure.moves = tileWaits && procedureEffect.get(id).moves;
        procedure.waits = procedureEffect.get(id).waits;
        procedure.paints = procedureEffect.get(id).paints;
        if (procedure.paints && (procedure.waits || procedureEffect.get(id).finishes || procedure.resultType ||
            procedure.unsupportedResult || ![undefined, ts.SyntaxKind.VoidKeyword].includes(procedure.definition.type?.kind))) {
            refuse(procedure.definition, 'Use a void Arcade paint helper that completes without waiting or ending the game.');
        }
    }

    function supportsSuspendingResult (procedure) {
        return ['number', 'real', 'boolean'].includes(procedure.resultType);
    }

    function checkResultEffects (node, procedure, suspending = false) {
        const effects = procedureEffect.get(procedure.id);
        if (!suspending && (effects.waits || (tileWaits && effects.moves))) refuse(node, 'Use an Arcade result procedure that completes without waiting.');
        if (effects.finishes) refuse(node, 'End the game from a statement instead of an Arcade result procedure.');
    }

    function isReadOnlyTextListParameter (parameter, definition) {
        if (!ts.isIdentifier(parameter.name) || parameter.dotDotDotToken || parameter.initializer ||
            parameter.questionToken || parameter.modifiers?.length || !parameter.type ||
            !ts.isArrayTypeNode(parameter.type) || parameter.type.elementType.kind !== ts.SyntaxKind.AnyKeyword) {
            return false;
        }
        const textNames = new Set(definition.parameters.filter(item =>
            ts.isIdentifier(item.name) && item.type?.kind === ts.SyntaxKind.StringKeyword).map(item => item.name.text));
        let comparesText = false;
        const comparisons = new Set([ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken,
            ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken]);
        function check (part) {
            if (ts.isIdentifier(part) && part.text === parameter.name.text &&
                !(ts.isPropertyAccessExpression(part.parent) && part.parent.name === part)) {
                const access = part.parent;
                if (ts.isPropertyAccessExpression(access) && access.expression === part &&
                    access.name.text === 'length' && !access.questionDotToken) return true;
                if (!ts.isElementAccessExpression(access) || access.expression !== part || access.questionDotToken) return false;
                const comparison = access.parent;
                if (!ts.isBinaryExpression(comparison) || !comparisons.has(comparison.operatorToken.kind)) return false;
                const other = comparison.left === access ? comparison.right : comparison.left;
                if (!ts.isStringLiteralLike(other) && !(ts.isIdentifier(other) && textNames.has(other.text))) return false;
                comparesText = true;
            }
            return !ts.forEachChild(part, child => check(child) ? undefined : true);
        }
        // Every call still has to supply a typed string array. Do not box,
        // mutate, or pass through an any[] whose element type can escape.
        return check(definition.body) && comparesText;
    }

    // Arcade's TypeScript accepts a null argument for an annotated number.
    // The authored guard selects int64 storage with INT64_MIN outside the int32 value range.
    function comparesNumberParameterWithNull (node) {
        if (node.type?.kind !== ts.SyntaxKind.NumberKeyword || node.initializer || node.questionToken) return false;
        return containsOperation(node.parent.body, operation => {
            if (!ts.isBinaryExpression(operation) ||
                ![ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(operation.operatorToken.kind)) return false;
            const left = unwrapHandler(operation.left), right = unwrapHandler(operation.right);
            const candidate = left.kind === ts.SyntaxKind.NullKeyword ? right :
                right.kind === ts.SyntaxKind.NullKeyword ? left : null;
            return candidate && ts.isIdentifier(candidate) && candidate.text === node.name.text;
        });
    }

    function procedureParameterTypes (procedure) {
        return procedure.parameterTypes ??= procedure.definition.parameters.map(node => {
            const enumName = procedure.namespace && node.type && procedure.namespace + '.' + name(node.type);
            const type = isReadOnlyTextListParameter(node, procedure.definition) ?
                TEXT_LIST : values.parameterType(node, enumName);
            if (node.questionToken) {
                if (node.initializer || ![IMAGE_REFERENCE, SPRITE_REFERENCE, TILE_LOCATION, 'boolean'].includes(type)) {
                    refuse(node, 'Use an Image, Sprite, tiles.Location or Boolean for an optional Arcade parameter.');
                }
                return type === 'boolean' ? OPTIONAL_BOOLEAN : type;
            }
            if (comparesNumberParameterWithNull(node)) return NULLABLE_INTEGER;
            return type === 'number' && motionValues.has(node) ? 'real' : type;
        });
    }

    function procedureArguments (form, procedure, scope, prepare = null) {
        if (procedure.privateScope &&
            (!ts.isIdentifier(form.expression) || namespaceDeclaration(form) !== procedure.privateScope)) {
            refuse(form, 'Call a private Arcade procedure only inside its namespace.');
        }
        if (ts.isIdentifier(form.expression) && scope.has(form.expression.text)) {
            refuse(form, 'Call an Arcade procedure without shadowing its name.');
        }
        const types = procedureParameterTypes(procedure);
        const parameters = procedure.definition.parameters;
        const required = parameters.findLastIndex(parameter => !parameter.initializer && !parameter.questionToken) + 1;
        let nodes;
        if (required === types.length) {
            nodes = call(form, types.length);
        } else {
            if (form.questionDotToken || form.typeArguments || form.arguments.length < required ||
                form.arguments.length > types.length) {
                refuse(form, `Expected an Arcade call with ${required} to ${types.length} arguments.`);
            }
            nodes = parameters.map((parameter, index) => form.arguments[index]);
        }
        const args = nodes.map((node, index) => {
            const type = types[index];
            const parameter = parameters[index];
            const lower = () => {
                // Pinned PXT substitutes defaults for omitted arguments. An
                // authored undefined reaches the callee without substitution.
                if (!node && parameter.initializer) {
                    const value = parameter.initializer;
                    const numeric = type === 'number' || type === 'real';
                    const literal = (numeric && (ts.isNumericLiteral(value) || values.isNegativeNumberLiteral(value) ||
                        numericEnumMember(value, globals) !== undefined)) ||
                        (type === 'boolean' && [ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword].includes(value.kind)) ||
                        ((type === 'text' || type === IMAGE_REFERENCE) && value.kind === ts.SyntaxKind.NullKeyword);
                    if (!literal) refuse(value, 'Use a number or boolean literal or a null string or Image for an Arcade parameter default.');
                    return procedureArgument(value, type, globals);
                }
                if (parameter.questionToken) {
                    if (type === SPRITE_REFERENCE && !node) return {type, code: '(struct arcade_sprite_ref){0}'};
                    if (type === TILE_LOCATION && (!node || values.undefinedValue(node, scope))) {
                        return {type, code: '(struct arcade_tile_location){0}'};
                    }
                    if (type !== SPRITE_REFERENCE && (!node || values.undefinedValue(node, scope))) {
                        return {type, code: type === IMAGE_REFERENCE ? 'NULL' : 'ARCADE_BOOLEAN_MISSING'};
                    }
                }
                return procedureArgument(node, type, scope);
            };
            return prepare ? prepare(node, type, lower, index) : lower();
        });
        return {nodes, args};
    }

    function procedureArgument (node, type, scope) {
        if (type === NULLABLE_INTEGER) {
            node = unwrapHandler(node);
            if (node.kind === ts.SyntaxKind.NullKeyword) return {type, code: 'INT64_MIN'};
            const value = values.expression(node, scope, type);
            if (value.type === type) return value;
            if (value.type === 'real') return {type, code: `arcade_integer_argument(${value.code}, __FILE__, __LINE__)`};
            return {type, code: values.requireType(node, value, 'number')};
        }
        if (type === OPTIONAL_BOOLEAN) {
            const value = values.expression(node, scope, 'boolean');
            return {type, code: value.booleanCell ??
                `(${values.requireType(node, value, 'boolean')} ? ARCADE_BOOLEAN_TRUE : ARCADE_BOOLEAN_FALSE)`};
        }
        if (type === SPRITE_REFERENCE) return {type, code: absentSprite(node, scope) || spriteArgument(node, scope)};
        if (values.handlerArity(type)) return {type, code: handlerValue(node, type, scope)};
        if (type === BACKGROUND_WORKER) return {type, code: workerValue(node, scope)};
        if (type === PARTICLE_EFFECT) return {type, code: effectKind(unwrapHandler(node), scope)};
        return {type, code: values.requireType(node, values.expression(node, scope, type), type)};
    }

    function unwrapHandler (node) {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        return node;
    }

    function isIntervalIdentifier (node) {
        return ts.isIdentifier(node) && !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node);
    }

    function intervalBinding (value, region = intervalActivation?.region) {
        if (!region || !intervalActivation.candidates.has(value.name) ||
            !(['number', 'real', 'boolean', 'text', NULLABLE_INTEGER, SPRITE_REFERENCE, IMAGE_REFERENCE, BACKGROUND_WORKER].includes(value.type) ||
                value.type === 'player' && value.symbol || usesListStorage(value.type))) return false;
        // The same callback site can be reached from several inline call sites.
        value.intervalMember = 'field_' + region.fields.length;
        value.intervalRegion = region;
        region.fields.push({type: value.type, storage: storageType(value), member: value.intervalMember});
        value.symbol = `${region.context}->${value.intervalMember}`;
        return true;
    }

    function capturePromotion (capture) {
        const chain = [];
        for (let region = capture.region; region; region = region.parent) chain.unshift(region);
        return '(' + chain.flatMap(({parent, context, storage, type, promoted}) => [
            ...(parent ? [`(${context}->parent = ${parent.context})`] : []),
            promoted ? `(${promoted} ? ${promoted} : (${promoted} = game_promote_callback_locals(
                &${storage}, sizeof(${storage}), &${type}_roots), ${storage} = (struct ${type}){0}, ${promoted}))` :
                `(${context} == &${storage} ? (${context} = game_promote_callback_locals(${context}, sizeof(*${context}), &${type}_roots)) : ${context})`
        ]).join(', ') + ')';
    }

    function isBackgroundRegistration (api) {
        return FOREVER_CALLS.has(api) || api === 'control.runInParallel' || api === 'control.runInBackground';
    }

    function captureCallback (callback, scope) {
        const bindings = new Map();
        containsOperation(callback.body, child => {
            if (!isIntervalIdentifier(child)) return false;
            const value = scope.get(child.text);
            if (callbackSprites.has(child.text) || contact?.name === child.text ||
                value && value !== globals.get(child.text) && (!intervalActivation || !value.intervalRegion)) {
                refuse(child, 'Capture a number, Boolean, Sprite, Image or typed list local from a named Arcade setup procedure.');
            }
            if (value && value !== globals.get(child.text)) bindings.set(child.text, value);
            return false;
        });
        if (!bindings.size) return null;
        const capturedRegions = new Set([...bindings.values()].map(value => value.intervalRegion));
        const region = intervalActivation.regions.findLast(candidate => capturedRegions.has(candidate));
        for (let ancestor = region; ancestor; ancestor = ancestor.parent) ancestor.retained = true;
        return {region, type: region.type, bindings};
    }

    function declareBackground (key, block, capture, procedure = null, asValue = false) {
        let entry = backgroundFibers.get(key);
        if (!entry) {
            if (backgroundFibers.size === 16) refuse(key, 'Use up to 16 Arcade background callbacks.');
            entry = {block, capture, procedure, asValue, symbol: 'arcade_background_' + backgroundFibers.size};
            backgroundFibers.set(key, entry);
        }
        return entry.symbol;
    }

    function workerBlock (callback) {
        if (ts.isBlock(callback.body)) return callback.body;
        // A concise arrow's call is executed for its effects by a void worker.
        const expression = unwrapHandler(callback.body);
        const statement = ts.setTextRange(ts.factory.createExpressionStatement(expression), expression);
        return ts.setTextRange(ts.factory.createBlock([statement]), callback.body);
    }

    function workerValue (node, scope) {
        node = unwrapHandler(node);
        const bound = namespaceBinding(node, scope) ?? (ts.isIdentifier(node) && scope.get(node.text));
        if (bound?.type === BACKGROUND_WORKER) return bound.symbol;
        if (syncCallback(node, 0, true)) {
            const capture = captureCallback(node, scope);
            const symbol = declareBackground(node, workerBlock(node), capture, null, true);
            const context = capture ? capturePromotion(capture) : 'NULL';
            return `${symbol}_worker(${context})`;
        }
        const procedure = functions.get(procedureReference(node));
        const qualifier = ts.isPropertyAccessExpression(node) ? node.expression : node;
        if (!procedure || ts.isIdentifier(qualifier) && scope.has(qualifier.text) ||
            procedure.privateScope && (!ts.isIdentifier(node) || namespaceDeclaration(node) !== procedure.privateScope) ||
            procedure.paints || procedure.resultType || procedure.unsupportedResult || procedure.definition.parameters.length ||
            ![undefined, ts.SyntaxKind.VoidKeyword].includes(procedure.definition.type?.kind)) {
            refuse(node, 'Use a parameterless Arcade background callback with a void result.');
        }
        const symbol = declareBackground(procedure.definition, procedure.definition.body, null, procedure, true);
        return `${symbol}_worker(NULL)`;
    }

    function registerBackground (form, scope) {
        const [argument] = call(form, 1);
        const callback = unwrapHandler(argument);
        const repeat = FOREVER_CALLS.has(name(form.expression));
        if (!syncCallback(callback, 0, true)) {
            return `game_start_worker(${workerValue(callback, scope)}, ${repeat}, __FILE__, __LINE__);`;
        }
        const capture = captureCallback(callback, scope);
        const symbol = declareBackground(form, workerBlock(callback), capture);
        if (!capture) return `${symbol}_start(${repeat}, false);`;
        return `(void)${capturePromotion(capture)};\n${symbol}_start(${repeat}, ${capture.region.context});`;
    }

    function installCapturedBindings (scope, capture, storage) {
        for (const [name, value] of capture.bindings) {
            let access = storage;
            for (let region = capture.region; region !== value.intervalRegion; region = region.parent) {
                access = `((struct ${region.parent.type} *)${access}->parent)`;
            }
            scope.set(name, {...value, symbol: `${access}->${value.intervalMember}`});
        }
    }

    function registerFrameCallback (form, scope) {
        const registration = frameRegistrations.get(form);
        const {site, callback, procedure, period} = registration;
        if (procedure) {
            const receiver = ts.isPropertyAccessExpression(callback) ? callback.expression : callback;
            if (ts.isIdentifier(receiver) && scope.has(receiver.text)) {
                refuse(callback, 'Register an Arcade frame callback without shadowing its name.');
            }
        }
        const capture = procedure ? null : captureCallback(callback, scope);
        registration.emitted = true;
        registration.capture = capture;
        const api = period ? 'game_register_interval' : 'game_register_frame';
        const args = period ? [coordinateOperand(period, scope) ?
            coordinateExpression(period, scope) : integerExpression(period, scope), site] : [site];
        const start = args.join(', ');
        if (!capture) return `${api}(${start}, __FILE__, __LINE__);`;
        const {type, region} = capture;
        if (!region.parent && !region.fiber) {
            return `${region.context} = ${api}_context(${start}, ${region.context},
        ${region.context} == &${region.storage}, sizeof(struct ${type}), &${type}_roots, __FILE__, __LINE__);`;
        }
        const registrationArgs = `${site}, ${capturePromotion(capture)}, false, 0, NULL, __FILE__, __LINE__`;
        if (!period) return `game_register_frame_context(${registrationArgs});`;
        return body([
            `const double arcade_interval_period = ${args[0]};`,
            `if (!(arcade_interval_period < 0)) game_register_interval_context(arcade_interval_period, ${registrationArgs});`
        ]);
    }

    function handlerBinding (node, scope) {
        node = unwrapHandler(node);
        const value = namespaceBinding(node, scope) ?? (ts.isIdentifier(node) && scope.get(node.text));
        if (!values.handlerArity(value?.type)) return null;
        value.used = true;
        return value;
    }

    function handlerValue (node, type, scope) {
        node = unwrapHandler(node);
        const arity = values.handlerArity(type);
        const mismatch = `Use a synchronous Arcade handler with ${arity} required number argument(s) and a void result.`;
        const bound = handlerBinding(node, scope);
        if (bound) {
            if (bound.type !== type) refuse(node, mismatch);
            return bound.symbol;
        }
        if (syncCallback(node, arity, false, true)) {
            if (inlineHandlers.has(node)) return inlineHandlers.get(node).symbol;
            const ownNames = new Set(node.parameters.map(param => param.name.text));
            if (node.parameters.some(param => !ts.isIdentifier(param.name) || param.dotDotDotToken || param.modifiers ||
                param.initializer || param.questionToken || (param.type && param.type.kind !== ts.SyntaxKind.NumberKeyword))) {
                refuse(node, mismatch);
            }
            if (containsOperation(node.body, child => {
                if (!ts.isIdentifier(child) || ownNames.has(child.text) ||
                    ts.isPropertyAccessExpression(child.parent) && child.parent.name === child) return false;
                return (scope.has(child.text) && scope.get(child.text) !== globals.get(child.text)) ||
                    callbackSprites.has(child.text) || contact?.name === child.text;
            })) refuse(node, 'An Arcade namespace handler can retain globals and namespace state only.');
            if (containsOperation(node.body, child => {
                if (waitsInTileHandler(child) || isFinishCall(child) || (tileWaits && isExplicitMove(child))) return true;
                if (!ts.isCallExpression(child)) return false;
                const effects = procedureEffect.get(procedureId(child));
                return implicitFinishCalls.has(name(child.expression)) ||
                    effects && (effects.waits || effects.finishes || (tileWaits && effects.moves));
            })) refuse(node, 'Use an Arcade namespace handler that completes without waiting or ending the game.');
            const symbol = 'arcade_inline_handler_' + inlineHandlers.size;
            inlineHandlers.set(node, {symbol, definition: node, arity, resultType: null});
            return symbol;
        }

        const procedure = functions.get(procedureReference(node));
        const shadowed = ts.isIdentifier(node) && scope.has(node.text);
        if (!procedure || shadowed ||
            procedure.privateScope && (!ts.isIdentifier(node) || namespaceDeclaration(node) !== procedure.privateScope) ||
            procedure.paints || procedure.resultType || procedure.unsupportedResult ||
            ![undefined, ts.SyntaxKind.VoidKeyword].includes(procedure.definition.type?.kind) ||
            procedure.definition.parameters.some(parameter => parameter.initializer) ||
            procedure.definition.parameters.length !== arity ||
            procedureParameterTypes(procedure).some(type => type !== 'number')) {
            refuse(node, mismatch);
        }
        const effects = procedureEffect.get(procedure.id);
        if (effects.waits || effects.finishes || (tileWaits && effects.moves)) {
            refuse(node, 'Use an Arcade namespace handler that completes without waiting or ending the game.');
        }
        namedHandlerTargets.add(procedure);
        return procedure.symbol;
    }

    function assignHandler (node, scope) {
        if (!ts.isBinaryExpression(node)) return null;
        const target = handlerBinding(node.left, scope);
        if (!target) return null;
        if (node.operatorToken.kind !== ts.SyntaxKind.EqualsToken) refuse(node, 'Assign an Arcade namespace handler with =.');
        const reset = unwrapHandler(node.right);
        const value = ts.isIdentifier(reset) && reset.text === 'undefined' && !scope.has(reset.text) &&
            !namespaceBinding(reset, scope) ? 'NULL' : handlerValue(node.right, target.type, scope);
        return `${target.symbol} = ${value};`;
    }

    function invokeHandler (form, scope) {
        const target = unwrapHandler(form.expression);
        const either = ts.isBinaryExpression(target) && target.operatorToken.kind === ts.SyntaxKind.BarBarToken;
        const bound = handlerBinding(either ? target.left : target, scope);
        if (!bound) return null;
        const fallback = either ? handlerValue(target.right, bound.type, scope) : 'NULL';
        const args = call(form, values.handlerArity(bound.type)).map(node => integerExpression(node, scope));
        // Snapshot the callee before its arguments can assign a replacement.
        return body([
            `${bound.type} chosen = ${bound.symbol}; if (!chosen) chosen = ${fallback};`,
            ...args.map((code, index) => `int32_t argument_${index} = ${code};`),
            'arcade_begin_number_handler(chosen != NULL, __FILE__, __LINE__);',
            `chosen(${args.map((_, index) => 'argument_' + index).join(', ')});`,
            'arcade_end_number_handler();'
        ]);
    }

    function invokeProcedure (form, procedure, nodes, args, inPaint = emittingPaintHelper) {
        if (procedure.resultType && procedureEffect.get(procedure.id).waits) {
            refuse(form,
                'Store this suspending Arcade result in a binding before using it in an expression.');
        }
        if (procedure.resultType && !ts.isExpressionStatement(form.parent)) checkResultEffects(form, procedure);
        if (procedure.paints && !inPaint) drawsOutsidePaint ||= form;
        const target = procedure.paints ? [inPaint ? 'target' : 'game_screen()'] : [];
        return sequence(nodes, args, ordered => `${procedure.symbol}(${[...target, ...ordered].join(', ')})`);
    }

    function screenDrawing (form, api, scope, target) {
        const integers = nodes => nodes.map(node => ({type: 'number', code: shimInteger(node, scope)}));
        const draw = (method, nodes, operands = integers(nodes), suffix = '') =>
            sequence(nodes, operands, ordered => `${method}(${[target, ...ordered].join(', ')}${suffix})`) + ';';
        if (api === 'screen.fill') {
            const [color] = call(form, 1);
            return `game_render_fill(${target}, 0, 0, 160, 120, ${shimInteger(color, scope)});`;
        }
        if (api === 'screen.fillRect') return draw('game_render_fill', call(form, 5));
        if (api === 'screen.drawRect') return draw('game_render_rect', call(form, 5));
        if (api === 'screen.drawLine') return draw('game_render_line', call(form, 5));
        if (api === 'screen.mapRect') {
            const nodes = call(form, 5), buffer = nodes[4];
            const map = values.requireType(buffer, values.expression(buffer, scope), BUFFER_REFERENCE);
            return draw('game_map_screen_rect', nodes, [...integers(nodes.slice(0, 4)), {type: BUFFER_REFERENCE, code: map}],
                ', __FILE__, __LINE__');
        }
        if (api === 'screen.print' && form.arguments.length >= 3 && form.arguments.length <= 4) {
            const [message, ...position] = call(form, form.arguments.length);
            const text = textSpriteArgument(message, scope);
            const print = sequence(position, integers(position),
                ([x, y, color]) => `game_render_print(${target}, ${text.code}, ${x}, ${y}, ${color ?? 1})`) + ';';
            return text.setup ? body([text.setup, print]) : print;
        }
        refuse(form, 'Use screen.fill, screen.fillRect, screen.drawRect, screen.drawLine, screen.mapRect or screen.print with the default font.');
    }

    function registerControllerEvent (form, statement, direct, playerEvent) {
        let registration, handler, label;
        if (playerEvent?.[2] === 'onEvent') {
            const [event, callback] = call(form, 2);
            const type = /^ControllerEvent\.(Connected|Disconnected)$/.exec(name(event))?.[1];
            if (!type) refuse(event, 'Use an Arcade Connected or Disconnected controller event.');
            registration = `player${playerEvent[1]}_${type.toLowerCase()}`;
            label = type;
            handler = callback;
        } else {
            ({registration, handler, label} = controllerRegistration(form, direct, playerEvent));
        }
        if (!syncCallback(handler)) {
            refuse(form, `Use a synchronous ${label} callback for this controller event.`);
        }
        const nested = nestedButtonEvents.get(registration);
        if (nested) {
            nested.count++;
            const activate = `arcade_${registration}_active = ${nested.count};`;
            setControllerHandler(registration, {block: handler.body, active: nested.count}, false);
            if (statement) start.push(located(statement, activate));
            return activate;
        }
        setControllerHandler(registration, {block: handler.body, ready: registerDispatch(statement)}, false);
        return null;
    }

    // Nested registrations need their dispatch state before any statement is lowered.
    function prepareNestedRegistrations () {
        for (const [form, entry] of nestedRegistrations) {
            if (entry.button) nestedButtonEvents.set(controllerRegistration(form, entry.button).registration, {count: 0});
        }
        for (const [form, entry] of nestedRegistrations) {
            if (entry.button) entry.activate = registerControllerEvent(form, null, entry.button, null);
            else {
                if (overlaps.length === 32) refuse(form, 'Use up to 32 sprite overlap registrations.');
                entry.symbol = 'arcade_overlap_' + overlaps.length;
                overlaps.push({callback: entry.callback, symbol: entry.symbol, registration: null});
            }
        }
    }

    function controllerRegistration (form, direct, playerEvent) {
        const [member, event, handler] = direct ? [null, ...call(form, 2)] : call(form, 3);
        const player = direct?.player || Number(playerEvent[1]);
        const button = direct?.button || controllerButtonMember(member);
        const label = /^ControllerButtonEvent\.(Pressed|Released|Repeated)$/.exec(name(event))?.[1];
        if (!label) refuse(event, 'Use a Pressed, Released or Repeated controller event.');
        const suffix = label === 'Pressed' ? '' : '_' + label.toLowerCase();
        return {registration: (player === 1 ? '' : `player${player}_`) + button + suffix, handler, label};
    }

    function setControllerHandler (registration, handler, multiplayer) {
        const slots = handlers.get(registration) ?? [];
        // PXT installs the multiplayer wrapper on its first registration.
        // Later multiplayer calls only change what that wrapper invokes.
        const existing = multiplayer && slots.find(slot => slot.multiplayer);
        if (existing) existing.callbacks.push(handler);
        else slots.push({multiplayer, callbacks: [handler]});
        if (nestedButtonEvents.has(registration) && slots.some(slot => slot.multiplayer)) {
            refuse(handler.block, 'Register a button event with either controller or multiplayer handlers when one is nested.');
        }
        handlers.set(registration, slots);
    }

    function addContact (handlers, api, kind, callback, statement, image) {
        const symbol = `arcade_${api}_${handlers.length}`;
        const args = [kind, ...(image ? [image] : []), symbol];
        const registration = located(statement, `game_register_${api}(${args.join(', ')});`);
        if (startupMaySuspend) start.push(registration);
        handlers.push({callback, symbol, registration});
    }

    function suspends (form) {
        return isPause(form) || isColorFadeWait(form) || isDialog(form) || music.waits(form);
    }

    function suspensionCall (form, resume, scope) {
        if (isColorFadeWait(form, scope)) {
            call(form, 0);
            return 'game_color_wait_then(' + resume + ');';
        }
        if (isPause(form)) return `game_pause_then(${pauseMillis(form, scope)}, ${resume});`;
        return isDialog(form) ? dialogCall(form, resume, scope) : music.emit(form, scope, resume);
    }

    function isColorFadeWait (node, scope) {
        return usesColorExtension && ts.isCallExpression(node) &&
            name(node.expression) === 'color.pauseUntilFadeDone' &&
            !scope?.has('color') && !functions.has('color.pauseUntilFadeDone');
    }

    function isPause (node) {
        return ts.isCallExpression(node) && PAUSE_CALLS.has(name(node.expression));
    }

    function isPauseUntil (form) {
        return ts.isCallExpression(form) && name(form.expression) === 'pauseUntil';
    }

    function conditionWait (form, scope) {
        if (form.arguments.length < 1 || form.arguments.length > 2) {
            refuse(form, 'Use an Arcade pauseUntil predicate and optional timeout.');
        }
        const [callback, timeout] = call(form, form.arguments.length);
        if (!(ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) || callback.name ||
            callback.parameters.length || callback.modifiers || callback.asteriskToken || callback.typeParameters) {
            refuse(callback, 'Use a parameterless Boolean Arcade pauseUntil predicate.');
        }
        let condition = callback.body;
        if (ts.isBlock(condition)) {
            const [statement] = condition.statements;
            if (condition.statements.length !== 1 || !ts.isReturnStatement(statement) || !statement.expression) {
                refuse(condition, 'Return one Boolean expression from the Arcade pauseUntil predicate.');
            }
            condition = statement.expression;
        }
        if (drawsRandom(condition)) refuse(condition, 'Keep Arcade pauseUntil predicates free of random draws.');
        return [booleanValue(condition, scope), timeout ? integerExpression(timeout, scope) : 0];
    }

    function startupConditionWait (form, resume, scope) {
        const [condition, timeout] = conditionWait(form, scope);
        const predicate = resume + '_condition';
        startupPredicates.push(`static bool ${predicate}(const struct arcade_fiber *fiber) { (void)fiber; return ${condition}; }`);
        return `game_wait_until(${predicate}, ${timeout}, ${resume});`;
    }

    function pauseMillis (form, scope) {
        const [duration] = call(form, 1);
        // Resume at the first whole-millisecond tick at or after the duration.
        return coordinateOperand(duration, scope) ?
            `game_number_round(${coordinateExpression(duration, scope)}, ARCADE_CEIL, __FILE__, __LINE__)` :
            integerExpression(duration, scope);
    }

    function containsPause (node) {
        return containsOperation(node, isPause);
    }

    function isExplicitMove (node) {
        if (ts.isBinaryExpression(node) && ASSIGN_MODE.has(node.operatorToken.kind) && ts.isPropertyAccessExpression(node.left)) {
            const member = node.left.name.text;
            return member === 'x' || member === 'y' || EDGES.has(member);
        }
        if (!ts.isCallExpression(node)) return false;
        const api = name(node.expression);
        return api === 'tiles.placeOnTile' || api === 'tiles.placeOnRandomTile' || api === 'scene.placeOnRandomTile' || api === 'scene.place' ||
            (usesSpriteUtil && api === 'spriteutils.placeAngleFrom') ||
            (ts.isPropertyAccessExpression(node.expression) && ['setPosition', 'place'].includes(node.expression.name.text));
    }

    function maySuspendOnMotion (node) {
        return isExplicitMove(node) || (ts.isCallExpression(node) && functions.get(name(node.expression))?.moves);
    }

    function containsOperation (root, predicate) {
        // A handler registered inside another block runs later, in its own script.
        const contains = node => predicate(node) || Boolean(ts.forEachChild(node, child =>
            (root === file || !nestedCallbacks.has(child)) && contains(child) || undefined));
        return contains(root);
    }

    function isEntryPrompt (node) {
        return ts.isCallExpression(node) && ['game.askForNumber', 'game.askForString', 'game.ask'].includes(name(node.expression));
    }

    // List prompts nested in one expression. Each is asked before the rest of the
    // expression runs, so nothing that PXT evaluates earlier may depend on the wait.
    function nestedPrompts (root) {
        const prompts = [];
        let observed = false;
        function branch (node) {
            const prompt = findPrompt(node);
            if (prompt) refuse(prompt, 'Ask for an Arcade answer before a conditional expression.');
            observed = true;
        }
        function visit (node) {
            if (isEntryPrompt(node)) {
                if (observed) refuse(node, 'Ask for an Arcade answer before reading other values in this expression.');
                prompts.push(node);
                return;
            }
            if (ts.isFunctionLike(node)) return;
            if (ts.isConditionalExpression(node)) {
                visit(node.condition);
                branch(node.whenTrue);
                branch(node.whenFalse);
                return;
            }
            if (ts.isBinaryExpression(node)) {
                const operator = node.operatorToken.kind;
                if (operator !== ts.SyntaxKind.EqualsToken || !ts.isIdentifier(node.left)) visit(node.left);
                if ([ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken].includes(operator)) branch(node.right);
                else visit(node.right);
                return;
            }
            if (ts.isCallExpression(node)) {
                const callee = name(node.expression);
                if (callee !== 'convertToText' && !sdkNames.has(callee.split('.')[0]) &&
                    !functions.has(procedureId(node))) visit(node.expression);
                node.arguments.forEach(visit);
                observed = true;
                return;
            }
            if (ts.isIdentifier(node)) observed = true;
            ts.forEachChild(node, visit);
        }
        if (root && findPrompt(root)) visit(root);
        return prompts;
    }

    function findPrompt (node) {
        if (isEntryPrompt(node)) return node;
        return ts.isFunctionLike(node) ? null : ts.forEachChild(node, findPrompt) ?? null;
    }

    function promptRoot (statement) {
        if (ts.isIfStatement(statement)) return statement.expression;
        if (ts.isExpressionStatement(statement)) {
            const {expression: form} = statement;
            return waitingValueCall(form) || waitingValueAssignment(form) || speechPromptProcedure(form) ? null : form;
        }
        if (!ts.isVariableStatement(statement) || statement.declarationList.declarations.length !== 1) return null;
        const [{initializer}] = statement.declarationList.declarations;
        return initializer && !waitingValueCall(initializer) ? initializer : null;
    }

    // The answer is a continuation field, so its value survives a later prompt.
    function promptAnswer (prompt) {
        const answer = {type: promptInitializer(prompt).type, symbol: 'arcade_prompt_answer_' + promptCount++};
        const field = `${storageType(answer)} ${answer.symbol};`;
        answer.symbol = 'locals->' + answer.symbol;
        promptAnswers.set(prompt, answer);
        return {prompt, answer, field};
    }

    function askNestedPrompts (statement, scope, fiber, answers = null) {
        const pending = answers || nestedPrompts(promptRoot(statement)).map(prompt => {
            if (!fiber) refuse(prompt, 'Ask for an Arcade answer from a script that can suspend.');
            return promptAnswer(prompt);
        });
        return pending.map(({prompt, answer, field}) => {
            fiber.fields.push(field);
            return located(prompt, entryPromptEffect(prompt, scope, fiber, answer)) + '\n';
        }).join('');
    }

    function promptCall (node) {
        if (!node) return null;
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        return isEntryPrompt(node) ? node : null;
    }

    function waitingValueCall (node) {
        if (!node) return null;
        node = unwrapHandler(node);
        if (!ts.isCallExpression(node)) return null;
        if (isEntryPrompt(node)) return node;
        const effects = procedureEffect.get(procedureId(node));
        return effects?.waits && effects.returnsValue ? node : null;
    }

    function waitingValueAssignment (node) {
        return ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken ?
            waitingValueCall(node.right) : null;
    }

    function waitingValueInitializer (form) {
        if (isEntryPrompt(form)) return promptInitializer(form);
        return {type: functions.get(procedureId(form)).resultType, code: '0'};
    }

    function waitingValueEffect (form, scope, fiber, binding) {
        if (isEntryPrompt(form)) return entryPromptEffect(form, scope, fiber, binding);
        const procedure = functions.get(procedureId(form));
        if (!fiber || !supportsSuspendingResult(procedure)) {
            refuse(form, 'Use a suspending numeric or Boolean Arcade result procedure from a script that can suspend.');
        }
        if (!ts.isExpressionStatement(form.parent)) checkResultEffects(form, procedure, true);
        const {nodes, args} = procedureArguments(form, procedure, scope);
        const result = {type: procedure.resultType, symbol: 'arcade_procedure_result_' + procedureCallCount};
        persistFiberValue(fiber, result);
        const invoke = inlineProcedure(procedure, nodes, args, fiber, result, form);
        if (!binding) return invoke;
        const code = values.requireType(form, {type: result.type, code: result.symbol}, binding.type);
        return invoke + '\n' + values.writeBinding(binding, code);
    }

    function promptInitializer (form) {
        const api = name(form.expression);
        if (api === 'game.askForString') return {type: 'text', code: '(struct arcade_text_value){0}'};
        if (api === 'game.ask') return {type: 'boolean', code: 'false'};
        return {type: 'number', code: '0'};
    }

    function confirmPromptEffect (form, scope, fiber, binding) {
        if (binding && binding.type !== 'boolean') refuse(form, 'Store an Arcade confirmation in a Boolean binding.');
        if (form.arguments.length < 1 || form.arguments.length > 2) {
            refuse(form, 'Use an Arcade confirmation title and an optional subtitle.');
        }
        const [title, subtitle] = call(form, form.arguments.length);
        const first = dialogArgument(title, scope, 'confirm_title', false, 160);
        const second = subtitle ? dialogArgument(subtitle, scope, 'confirm_subtitle', false, 160, true) : {code: 'NULL'};
        const open = body([first.setup, second.setup, `game_dialog_confirm(${first.code}, ${second.code});`].filter(Boolean));
        const wait = waitCheckpoint(open, fiber, 'game_fiber_wait_for_dialog');
        return binding ? wait + '\n' + values.writeBinding(binding, '(game_fiber_number_answer(fiber) != 0)') : wait;
    }

    function entryPromptEffect (form, scope, fiber, binding) {
        const api = name(form.expression);
        const textAnswer = api === 'game.askForString';
        const kind = api === 'game.ask' ? 'confirmation' : textAnswer ? 'string' : 'number';
        if (!fiber || functions.has(api) || scope.has('game')) {
            refuse(form, `Ask for a ${kind} from an Arcade script that can suspend.`);
        }
        if (api === 'game.ask') return confirmPromptEffect(form, scope, fiber, binding);
        const types = textAnswer ? ['text'] : ['number', 'real'];
        if (binding && !types.includes(binding.type)) {
            refuse(form, textAnswer ? 'Store an Arcade string prompt answer in a string binding.' :
                'Store an Arcade number prompt answer in a numeric binding.');
        }
        if (form.arguments.length < 1 || form.arguments.length > 3) {
            refuse(form, `Use an Arcade ${kind} prompt message, optional length and optional keyboard flag.`);
        }
        const [message, length, keyboard] = call(form, form.arguments.length);
        const text = dialogArgument(message, scope, 'prompt', true, 160);
        const cells = length ? integerExpression(length, scope) : textAnswer ? 12 : 6;
        const onScreen = keyboard ? booleanValue(keyboard, scope) : 'false';
        const start = sequence([length, keyboard], [
            {type: 'number', code: cells}, {type: 'boolean', code: onScreen}
        ], ([size, flag]) => `game_dialog_${kind}(${text.code}, ${size}, ${flag})`) + ';';
        const open = text.setup ? body([text.setup, start]) : start;
        const wait = waitCheckpoint(open, fiber, 'game_fiber_wait_for_dialog');
        if (!binding) return wait;
        const answer = textAnswer ? 'game_fiber_text_answer(fiber)' :
            binding.type === 'real' ? 'game_fiber_number_answer(fiber)' :
                'game_fiber_integer_answer(fiber, __FILE__, __LINE__)';
        return wait + '\n' + values.writeBinding(binding, answer);
    }

    function legacySpeechCall (form, target, scope) {
        const [value, duration, foreground, background] = call(form, Math.max(1, Math.min(4, form.arguments.length)));
        const text = value.kind === ts.SyntaxKind.NullKeyword || (ts.isIdentifier(value) && value.text === 'undefined') ?
            {code: 'NULL'} : dialogArgument(value, scope, 'legacy_speech', true, 128, false, textSpriteLiteral);
        const omitted = node => !node || (ts.isIdentifier(node) && node.text === 'undefined');
        const nodes = [duration, foreground, background].map(node => omitted(node) ? null : node);
        const emit = args => `game_sprite_say_legacy(${target.slot}, ${text.code}, ${args.join(', ')})`;
        const defaults = ['INT32_MIN', 15, 1];
        const precise = nodes[0] && coordinateOperand(nodes[0], scope);
        const invoke = (precise ? sequence(nodes, [
            {type: 'real', code: coordinateExpression(nodes[0], scope)},
            ...nodes.slice(1).map((node, index) => ({type: 'number',
                code: node ? integerExpression(node, scope) : defaults[index + 1]}))
        ], emit) : orderedIntegers(nodes, scope, emit, defaults)) + ';';
        return text.setup ? body([text.setup, invoke]) : invoke;
    }

    function speechCall (form, target, scope, prepared = null) {
        const [value, duration, animated, foreground, background] = call(form, Math.max(1, Math.min(5, form.arguments.length)));
        const text = prepared || (value.kind === ts.SyntaxKind.NullKeyword ? {code: 'u""'} :
            dialogArgument(value, scope, 'speech', true, 128, false, textSpriteLiteral));
        let invoke;
        if (animated && animated.kind !== ts.SyntaxKind.FalseKeyword) {
            invoke = sequence([duration, animated, foreground, background], [
                {type: 'number', code: duration ? integerExpression(duration, scope) : -1},
                {type: 'boolean', code: booleanValue(animated, scope)},
                {type: 'number', code: foreground ? integerExpression(foreground, scope) : 15},
                {type: 'number', code: background ? integerExpression(background, scope) : 1}
            ], args => `game_sprite_say_text_with_animation(${target.slot}, ${text.code}, ${args.join(', ')})`);
        } else {
            invoke = orderedIntegers([duration, foreground, background], scope,
                args => `game_sprite_say_text(${target.slot}, ${text.code}, ${args.join(', ')})`, [-1, 15, 1]);
        }
        const operation = invoke + ';';
        return text.setup ? body([text.setup, operation]) : operation;
    }

    function speechPromptProcedure (form) {
        if (!ts.isCallExpression(form) || !ts.isPropertyAccessExpression(form.expression) ||
            form.expression.name.text !== 'sayText' || !form.arguments.length) return null;
        const argument = unwrapHandler(form.arguments[0]);
        return ts.isCallExpression(argument) && argument.arguments.some(promptCall) ? argument : null;
    }

    function speechAfterPrompts (form, callWithPrompts, scope, fiber) {
        const target = spriteMember(form.expression, scope);
        const procedure = functions.get(procedureId(callWithPrompts));
        if (!target || !fiber || procedure?.resultType !== 'text') {
            refuse(form, 'Use prompt arguments in a synchronous string procedure passed to Arcade sayText.');
        }
        checkResultEffects(callWithPrompts, procedure);
        const site = procedureCallCount++;
        const receiver = {symbol: 'arcade_speech_receiver_' + site, type: SPRITE_REFERENCE};
        persistFiberValue(fiber, receiver);
        const setup = [`${receiver.symbol} = game_capture_sprite(${target.slot});`];
        const {args} = procedureArguments(callWithPrompts, procedure, scope, (node, type, lower, index) => {
            const binding = {type, symbol: `arcade_speech_argument_${site}_${index}`};
            persistFiberValue(fiber, binding);
            const prompt = promptCall(node);
            setup.push(prompt ? entryPromptEffect(prompt, scope, fiber, binding) :
                `${binding.symbol} = ${lower().code};`);
            return {type, code: binding.symbol};
        });
        const message = 'arcade_speech_message_' + site;
        return body([
            ...setup,
            `const struct arcade_text_value ${message} = ${procedure.symbol}(${args.map(arg => arg.code).join(', ')});`,
            speechCall(form, {slot: resolveSprite(receiver.symbol)}, scope, {code: message + '.data'})
        ]);
    }

    function isDialog (node) {
        return ts.isCallExpression(node) && ['game.splash', 'game.showLongText'].includes(name(node.expression));
    }

    function isDialogConcatenation (node, scope) {
        return ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken &&
            (isDialogString(node.left, scope) || isDialogString(node.right, scope));
    }

    function isCharacterCodeCall (node, scope) {
        return ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
            !node.expression.questionDotToken && name(node.expression) === 'String.fromCharCode' &&
            !scope.has('String') && !namespaces.has('String') && !sprites.has('String') && !functions.has('String.fromCharCode');
    }

    function isDialogString (node, scope) {
        if (ts.isParenthesizedExpression(node) || isAnyAssertion(ts, node)) return isDialogString(node.expression, scope);
        if (ts.isBinaryExpression(node) &&
            [ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken].includes(node.operatorToken.kind)) {
            return isDialogString(node.left, scope) && isDialogString(node.right, scope);
        }
        return ts.isStringLiteralLike(node) || ts.isTemplateExpression(node) || isCharacterCodeCall(node, scope) ||
            (isToStringCall(ts, node) && !functions.has(procedureId(node))) || promptAnswers.get(node)?.type === 'text' ||
            (ts.isIdentifier(node) && scope.get(node.text)?.type === 'text' || namespaceBinding(node, scope)?.type === 'text') ||
            ts.isCallExpression(node) && (functions.get(procedureId(node))?.resultType === 'text' ||
                ts.isPropertyAccessExpression(node.expression) && ['charAt', 'replaceAll'].includes(node.expression.name.text) &&
                isDialogString(node.expression.expression, scope)) ||
            listItemSource(node, scope)?.list.type === TEXT_LIST || isDialogConcatenation(node, scope);
    }

    function textValue (node, scope) {
        function literal (part, text) {
            let data;
            if (/[\ud800-\udfff]/.test(text)) {
                textSpriteLiteral(part, text.replace(/[\ud800-\udfff]/g, ' '), true, 128);
                const units = text.split('').map(unit => '0x' + unit.charCodeAt(0).toString(16));
                data = `{${units.join(', ')}}`;
            } else data = textSpriteLiteral(part, text, true, 128);
            return `(struct arcade_text_value){.data = ${data}}`;
        }
        const join = (left, right) => `game_text_join(${left}, ${right}, __FILE__, __LINE__)`;
        function operand (part) {
            const type = coordinateOperand(part, scope) ? 'real' : 'text';
            const value = values.expression(part, scope, type);
            if (value.type === 'text') return value;
            if (value.type === 'boolean') return {type: 'text', code:
                `((${value.code}) ? (struct arcade_text_value){.data = u"true"} : (struct arcade_text_value){.data = u"false"})`};
            if (['number', 'real'].includes(value.type)) return {type: 'text', code:
                `game_text_number(${value.code}, __FILE__, __LINE__)`};
            refuse(part, 'Use text, numbers or booleans inside an Arcade string.');
        }
        if (ts.isStringLiteralLike(node)) return literal(node, node.text);
        if (ts.isBinaryExpression(node)) {
            const parts = [node.left, node.right];
            return sequence(parts, parts.map(operand), ([left, right]) => join(left, right));
        }
        let code = literal(node.head, node.head.text);
        for (const {expression, literal: suffix} of node.templateSpans) {
            code = sequence([node, expression], [{type: 'text', code}, operand(expression)],
                ([left, right]) => join(join(left, right), literal(suffix, suffix.text)));
        }
        return code;
    }

    function dialogArgument (node, scope, label, multiline, limit, optional = false, encode = dialogLiteral, inspectTitle = false) {
        if (ts.isStringLiteralLike(node)) return {code: encode(node, node.text, multiline, limit)};
        const data = `dialog_${label}`, buffer = data + '_buffer';
        const setup = [`char16_t ${data}[${limit + 1}] = {0};`,
            `struct arcade_dialog_buffer ${buffer} = {${data}, 0, ${limit + 1}};`];
        const appendText = code => setup.push(`game_dialog_append_text(&${buffer}, ${code}, __FILE__, __LINE__);`);
        const appendLiteral = (literal, text) => appendText(encode(literal, text, multiline, limit));
        let code = data;
        function append (part, testPresence = false, stringify = false) {
            if (ts.isParenthesizedExpression(part)) return append(part.expression, testPresence, stringify);
            if (ts.isStringLiteralLike(part)) return appendLiteral(part, part.text);
            if (ts.isTemplateExpression(part)) {
                appendLiteral(part.head, part.head.text);
                for (const span of part.templateSpans) {
                    append(span.expression, false, true);
                    appendLiteral(span.literal, span.literal.text);
                }
                return;
            }
            if (isDialogConcatenation(part, scope)) {
                append(part.left, false, true);
                append(part.right, false, true);
                return;
            }
            const sprite = stringify ? spriteIdentity(part, scope) : null;
            if (sprite) {
                setup.push(`game_dialog_append_sprite(&${buffer}, ${sprite}, __FILE__, __LINE__);`);
                return;
            }
            const value = coordinateOperand(part, scope) ?
                {type: 'real', code: coordinateExpression(part, scope)} : values.expression(part, scope, stringify ? 'text' : undefined);
            if (stringify && value.type === TILE_LOCATION) {
                appendText(`((${value.code}).valid ? u"[object Object]" : u"null")`);
                return;
            }
            if (value.type === 'text') {
                if (stringify) {
                    setup.push(`game_dialog_append_text_value(&${buffer}, ${value.code}, __FILE__, __LINE__);`);
                } else appendText(`(${value.code}).data`);
                if (testPresence) code = `(${data}[0] ? ${data} : NULL)`;
                return;
            }
            if (!['boolean', 'number', 'real'].includes(value.type)) {
                refuse(part, 'Use text, numbers or booleans in an Arcade dialog.');
            }
            let scalar = value.code;
            const boolean = value.type === 'boolean';
            if (testPresence) {
                scalar = data + '_value';
                setup.push(`const ${boolean ? 'bool' : 'double'} ${scalar} = ${value.code};`);
                code = boolean ? `(${scalar} ? ${data} : NULL)` : `(${scalar} != 0 && !isnan(${scalar}) ? ${data} : NULL)`;
            }
            if (boolean) appendText(`((${scalar}) ? u"true" : u"false")`);
            else setup.push(`game_dialog_append_number(&${buffer}, ${scalar}, __FILE__, __LINE__);`);
        }
        append(node, optional, inspectTitle);
        return {code, setup: setup.join(' ')};
    }

    function requireArcadeText (node) {
        if (!arcadeText) refuse(node, 'Declare the pinned Arcade Text v1.3.0 dependency in pxt.json.');
    }

    function textSpriteLiteral (node, text, _multiline, limit) {
        if (text.length > limit || !/^[\t\n\r\x20-\x7e\u00a0-\ud7ff\ue000-\ufffd]*$/.test(text)) {
            refuse(node, 'Use up to 128 basic multilingual plane characters in an Arcade text sprite.');
        }
        for (const char of text) if (char.charCodeAt(0) >= 32) dialogCodes.add(char.charCodeAt(0));
        return 'u' + JSON.stringify(text).replaceAll('?', '\\?').replace(/[\u00a0-\ufffd]/g,
            char => '\\u' + char.charCodeAt(0).toString(16).padStart(4, '0'));
    }

    function textSpriteArgument (node, scope, allowNull = false) {
        if (allowNull && node.kind === ts.SyntaxKind.NullKeyword) return {code: 'u""'};
        if (!isDialogString(node, scope)) refuse(node, 'Use an Arcade text literal, concatenation, template or string parameter.');
        return dialogArgument(node, scope, 'sprite_text', true, 128, false, textSpriteLiteral);
    }

    function textSpriteCall (form, {member, slot}, scope) {
        requireArcadeText(form);
        if (member === 'setText') {
            const [value] = call(form, 1);
            const text = textSpriteArgument(value, scope, true);
            const operation = `game_text_sprite_set_text(${slot}, ${text.code});`;
            return text.setup ? body([text.setup, operation]) : operation;
        }
        if (member === 'setIcon') {
            const [image] = call(form, 1);
            const icon = image.kind === ts.SyntaxKind.NullKeyword ? 'NULL' : imageReference(image, MAX_SPRITE_IMAGE, scope);
            return `game_text_sprite_set_icon(${slot}, ${icon});`;
        }
        if (member === 'setMaxFontHeight') {
            const [height] = call(form, 1);
            return `game_text_sprite_set_height(${slot}, ${integerExpression(height, scope)});`;
        }
        const border = member === 'setBorder';
        const [width, color, padding] = call(form, border ? Math.max(2, Math.min(3, form.arguments.length)) : 2);
        return orderedIntegers(border ? [width, color, padding] : [width, color], scope,
            args => `game_text_sprite_set_${border ? 'border' : 'outline'}(${[slot, ...args].join(', ')})`, [0, 0, 0]) + ';';
    }

    function dialogCall (form, resume, scope) {
        const splash = name(form.expression) === 'game.splash';
        const [first, second] = call(form, splash && form.arguments.length === 1 ? 1 : 2);
        const text = dialogArgument(first, scope, 'title', !splash, splash ? 160 : 2048, false, dialogLiteral, splash);
        let option;
        if (splash) option = second && !values.emptyImage(second, scope) ?
            dialogArgument(second, scope, 'subtitle', false, 160, true) : {code: 'NULL'};
        else {
            const layout = dialogLayouts.find(value => name(second) === 'DialogLayout.' + value);
            if (!layout) refuse(second, 'Use an Arcade DialogLayout member.');
            option = {code: 'ARCADE_DIALOG_' + layout.toUpperCase()};
        }
        const callDialog = `game_dialog_${splash ? 'splash' : 'text'}(${text.code}, ${option.code}, ${resume});`;
        const setup = [text.setup, option.setup].filter(Boolean).join(' ');
        return setup ? `{ ${setup} ${callDialog} }` : callDialog;
    }

    function syncCallback (node, parameterCount = 0, allowCall = false, allowExplicitVoid = false) {
        return (ts.isFunctionExpression(node) || ts.isArrowFunction(node)) &&
            node.parameters.length === parameterCount && !node.modifiers && !node.asteriskToken &&
            !node.typeParameters && (!node.type || allowExplicitVoid && node.type.kind === ts.SyntaxKind.VoidKeyword) &&
            (ts.isBlock(node.body) ||
                allowCall && ts.isArrowFunction(node) && ts.isCallExpression(unwrapHandler(node.body))) &&
            (!node.name || !containsOperation(node.body, child => ts.isIdentifier(child) && child.text === node.name.text));
    }

    // PXT passes both contact values and lets the callback name fewer of them.
    function contactCallback (node) {
        return syncCallback(node, Math.min(node.parameters?.length ?? -1, 2));
    }

    function isLoop (statement) {
        return ts.isForOfStatement(statement) || ts.isForStatement(statement) || ts.isWhileStatement(statement) || ts.isDoStatement(statement);
    }

    function booleanCondition (test, scope) {
        if (emittingPaintHelper) checkPaintUpdates(test, scope);
        return values.condition(test, scope);
    }

    function booleanValue (node, scope) {
        if (emittingPaintHelper) checkPaintUpdates(node, scope);
        return values.condition(node, scope, true);
    }

    function loopStatement (statement, parentScope, callback, fiber) {
        const parent = intervalActivation?.region;
        const index = intervalActivation?.regions.length;
        const region = parent && intervalRegion(`${parent.type}_loop_${index}`, `_loop_${index}`,
            intervalActivation.suffix, fiber, parent);
        if (region) {
            intervalActivation.regions.push(region);
            intervalActivation.region = region;
        }
        try {
            return lowerLoop(statement, parentScope, callback, fiber, region);
        } finally {
            if (region) intervalActivation.region = parent;
        }
    }

    function intervalRegion (type, suffix, callSite, fiber, parent = null) {
        const storageField = `interval${suffix}_storage${callSite}`;
        const promotedField = `interval${suffix}_promoted${callSite}`;
        const storage = fiber ? `locals->${storageField}` : storageField;
        const promoted = fiber ? `locals->${promotedField}` : null;
        const context = fiber ? `(${promoted} ? (struct ${type} *)${promoted} : &${storage})` : `interval${suffix}_context${callSite}`;
        return {type, fiber, parent, fields: [], storageField, promotedField, storage, promoted, context};
    }

    function usesIntervalStorage (region) {
        return region && (region.fields.length || region.retained);
    }

    function intervalStorage (region) {
        if (!usesIntervalStorage(region) || region.fiber) return [];
        const {type, storage, context} = region;
        return [`struct ${type} ${storage} = {0};`, `struct ${type} *${context} = &${storage};`];
    }

    function resetInterval (region) {
        if (!usesIntervalStorage(region)) return [];
        const {type, storage, context, promoted} = region;
        return [`${storage} = (struct ${type}){0};`, promoted ? `${promoted} = NULL;` : `${context} = &${storage};`];
    }

    function loopIteration (region, effects) {
        return body([...resetInterval(region), ...effects]);
    }

    function loopUpdate (node, scope) {
        node = unwrapHandler(node);
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.CommaToken) {
            return `${loopUpdate(node.left, scope)}, ${loopUpdate(node.right, scope)}`;
        }
        if (emittingPaintHelper) checkPaintUpdates(node, scope);
        const update = values.update(node, scope) || (ts.isBinaryExpression(node) && ts.isIdentifier(node.left) ?
            values.assignment(node, scope) : null);
        if (!update) refuse(node, 'Update a named Arcade integer in the for loop.');
        return update.slice(0, -1);
    }

    function loopBodyStatements (block, scope, callback, fiber) {
        return ts.isBlock(block) ? statements(block, scope, callback, false, true, fiber) :
            [braced(block, scope, callback, true, fiber)];
    }

    function lowerLoop (statement, parentScope, callback, fiber, region) {
        const scope = new Map(parentScope);
        const block = statement.statement;
        if (ts.isForOfStatement(statement)) {
            const iterable = unwrapHandler(statement.expression);
            const spriteLiteral = ts.isArrayLiteralExpression(iterable) && iterable.elements.length &&
                iterable.elements.every(item => spriteIdentity(item, scope));
            const list = spriteLiteral ? listLiteral(iterable, scope, SPRITE_LIST) :
                isLegacyTileSelection(iterable, scope) || isTileSelection(iterable, scope) ?
                    null : listExpression(statement.expression, scope);
            return list ? listForOf(statement, list, scope, callback, fiber, region) :
                tileForOf(statement, scope, callback, fiber, region);
        }
        const effects = () => [located(statement, loopStep), ...loopBodyStatements(block, scope, callback, fiber)];
        const withStorage = loop => {
            const storage = intervalStorage(region);
            const discard = fiber ? resetInterval(region) : [];
            return located(statement, storage.length || discard.length ? body([...storage, loop, ...discard]) : loop);
        };
        if (ts.isForStatement(statement)) {
            const {initializer, condition, incrementor} = statement;
            if (!initializer || !condition || !incrementor) {
                refuse(statement, 'Use a for loop with an initialized counter, a Boolean condition and an update.');
            }
            let setup;
            if (ts.isVariableDeclarationList(initializer)) {
                if (emittingPaintHelper) checkPaintUpdates(initializer, scope);
                const value = values.declare(initializer, scope);
                if (value.type !== 'number') refuse(initializer, 'Use an integer for-loop counter.');
                // MakeCode shares the initializer binding throughout a classic for loop.
                const captured = intervalBinding(value, region?.parent);
                if (fiber && !captured) persistFiberValue(fiber, value);
                const declaration = fiber || captured ? '' : 'int32_t ';
                setup = `${declaration}${value.symbol} = ${value.initializer}`;
            } else {
                const assignment = unwrapHandler(initializer);
                if (!ts.isBinaryExpression(assignment) || assignment.operatorToken.kind !== ts.SyntaxKind.EqualsToken ||
                        !ts.isIdentifier(assignment.left) || values.mutableValue(assignment.left, scope).type !== 'number') {
                    refuse(initializer, 'Assign an existing mutable integer for-loop counter.');
                }
                setup = loopUpdate(assignment, scope);
            }
            const test = booleanCondition(condition, scope);
            const update = loopUpdate(incrementor, scope);
            return withStorage(`for (${setup}; ${test}; ${update}) ${loopIteration(region, effects())}`);
        }
        const test = booleanCondition(statement.expression, scope);
        const loopBody = loopIteration(region, effects());
        if (ts.isDoStatement(statement)) {
            return withStorage(`do ${loopBody}
${located(statement.expression, `while (${test});`)}`);
        }
        return withStorage(`while (${test}) ${loopBody}`);
    }

    function listForOf (statement, list, scope, callback, fiber, region) {
        const {initializer, statement: block} = statement;
        if (statement.awaitModifier || !ts.isVariableDeclarationList(initializer)) {
            refuse(statement, 'Use for…of with a declared value and an Arcade list.');
        }
        const {type, field, annotation} = LIST_ELEMENTS.get(list.type);
        if (list.type === BOOLEAN_LIST) refuse(statement, 'Use indices for a sparse Arcade Boolean list.');
        const iterator = initializer.declarations[0]?.name;
        const key = iterator && ts.isIdentifier(iterator) ? iterator.text : null;
        const shadowsSprite = type === SPRITE_REFERENCE && sprites.has(key) &&
            !callbackSprites.has(key) && !statusBindingNames.has(key);
        const item = values.iteratorBinding(initializer, scope, type, annotation, true, shadowsSprite);
        const sequenceId = spriteLocalCount++;
        const source = {type: list.type, symbol: 'arcade_list_' + sequenceId};
        const index = {type: 'number', symbol: 'arcade_list_index_' + sequenceId};
        const bindings = intervalBinding(item) ? [source, index] : [source, index, item];
        const locals = fiber ? [] : bindings.map(binding => `${values.cType(binding.type)} ${binding.symbol};`);
        if (fiber) for (const binding of bindings) persistFiberValue(fiber, binding);
        const entry = readListItem(list.type, source.symbol, index.symbol, field);
        const load = `${item.symbol} = ${entry}; (void)${item.symbol};`;
        const loop = loopIteration(region, [
            located(statement, loopStep), load, ...loopBodyStatements(block, scope, callback, fiber)
        ]);
        return located(statement, body([
            ...locals,
            ...intervalStorage(region),
            `${source.symbol} = ${list.code};`,
            `for (${index.symbol} = 0; ${index.symbol} < game_list_length(${source.symbol}); ${index.symbol}++) ${loop}`,
            ...(fiber ? resetInterval(region) : [])
        ]));
    }

    function tileForOf (statement, scope, callback, fiber, region) {
        const {initializer, statement: block} = statement;
        const source = unwrapHandler(statement.expression);
        const legacy = isLegacyTileSelection(source, scope);
        if (statement.awaitModifier || !ts.isVariableDeclarationList(initializer) ||
            (!legacy && !isTileSelection(source, scope))) {
            refuse(statement, 'Use for…of with tiles.getTilesByType and a declared location.');
        }
        const [tile] = call(source, 1);
        const selection = {symbol: 'arcade_tile_selection_' + tileLoopCount++};
        const type = legacy ? LEGACY_TILE_LOCATION : TILE_LOCATION;
        const location = values.iteratorBinding(initializer, scope, type, legacy ? 'tiles.Tile' : 'tiles.Location');
        const selectionType = 'struct arcade_tile_selection';
        const locationType = values.cType(type);
        const selector = legacy ? 'game_select_legacy_tiles' : 'game_select_tiles';
        const selectionArgument = legacy ? integerExpression(tile, scope) : imageReference(tile);
        const locals = fiber ? [] : [`${selectionType} ${selection.symbol};`, `${locationType} ${location.symbol};`];
        if (fiber) {
            persistFiberValue(fiber, selection, selectionType);
            persistFiberValue(fiber, location);
        }
        const loop = loopIteration(region, [
            located(statement, loopStep),
            ...loopBodyStatements(block, scope, callback, fiber)
        ]);
        return located(statement, body([
            ...locals,
            ...intervalStorage(region),
            `${selector}(&${selection.symbol}, ${selectionArgument}${legacy ? ', __FILE__, __LINE__' : ''});`,
            `while ((${location.symbol} = game_next_selected_${legacy ? 'legacy_' : ''}tile(&${selection.symbol})).${legacy ? 'origin' : 'valid'}) ${loop}`,
            ...(fiber ? resetInterval(region) : [])
        ]));
    }

    function storageType (value) {
        if (value.type === 'player') return 'unsigned';
        return value.state ? values.scalarStorage(value.type) : values.cType(value.type);
    }

    function persistFiberValue (fiber, value, type = storageType(value)) {
        fiber.fields.push(`${type} ${value.symbol};`);
        if (type === 'struct arcade_sprite_ref') (fiber.spriteFields ||= []).push(value.symbol);
        if (value.type === IMAGE_REFERENCE) (fiber.imageFields ||= []).push(value.symbol);
        if (usesListStorage(value.type)) (fiber.listFields ||= []).push(value.symbol);
        if (value.type === BACKGROUND_WORKER) (fiber.workerFields ||= []).push(value.symbol);
        value.symbol = 'locals->' + value.symbol;
    }

    function waitCheckpoint (code, fiber, waitFunction, args = []) {
        const step = ++fiber.steps;
        return `${code ? code + '\n' : ''}if (${waitFunction}(fiber, ${[...args, step].join(', ')})) goto arcade_fiber_return;
arcade_resume_${step}:;
if (game_has_ended()) goto arcade_script_end;`;
    }

    function explicitMove (operation, code, fiber) {
        return fiber && tileWaits && isExplicitMove(operation) ?
            waitCheckpoint(code, fiber, 'game_fiber_wait_for_tile') : code;
    }

    let procedureCallCount = 0;
    const intervalRootKinds = [
        ['sprite', type => type === SPRITE_REFERENCE], ['image', type => type === IMAGE_REFERENCE],
        ['list', usesListStorage], ['worker', type => type === BACKGROUND_WORKER]
    ];

    function trackIntervalStorage (region) {
        if (!region.fiber || !usesIntervalStorage(region)) return;
        const {fiber, type, storageField, promotedField, fields} = region;
        fiber.fields.push(`struct ${type} ${storageField};`, `void *${promotedField};`);
        (fiber.contextFields ||= []).push(promotedField);
        for (const [kind, matches] of intervalRootKinds) {
            for (const field of fields.filter(field => matches(field.type))) {
                (fiber[kind + 'Fields'] ||= []).push(`${storageField}.${field.member}`);
            }
        }
    }

    function declareIntervalRegion (region) {
        const {type, fields, parent, retained} = region;
        if (!usesIntervalStorage(region)) return;
        const layout = JSON.stringify({fields, parent: parent?.type});
        const previous = intervalLayouts.get(type);
        if (previous && previous !== layout) throw new Error('Inconsistent Arcade callback environment for ' + type);
        if (previous) return;
        intervalLayouts.set(type, layout);
        // The host follows the first field of a promoted child during collection.
        const members = [...(parent ? ['void *parent;'] : []), ...fields.map(field => `${field.storage} ${field.member};`)];
        intervalDeclarations.push(`struct ${type} ${body(members.length ? members : ['unsigned char reserved;'])};`);
        if (!retained) return;
        const roots = parent ? ['.has_parent = true,'] : [];
        for (const [kind, matches] of intervalRootKinds) {
            const members = fields.filter(field => matches(field.type));
            if (!members.length) continue;
            const array = `${type}_${kind}_offsets`;
            const offsets = members.map(({member}) => `offsetof(struct ${type}, ${member})`).join(', ');
            intervalDeclarations.push(`static const size_t ${array}[] = {${offsets}};`);
            roots.push(`.${kind}_offsets = ${array}, .${kind}_count = ${members.length},`);
        }
        intervalDeclarations.push(`static const struct arcade_callback_roots ${type}_roots ${roots.length ?
            '= ' + body(roots) + ';' : '= {0};'}`);
    }

    function procedureStatements (procedure, scope, fiber, end, result) {
        const previous = procedureReturn, callerActivation = intervalActivation;
        const candidates = intervalOwners.get(procedure.definition);
        const type = `arcade_interval_context_${procedure.symbol}`;
        const suffix = end ? '_' + end : '';
        const root = intervalRegion(type, '', suffix, fiber);
        intervalActivation = candidates ? {candidates, region: root, regions: [root], suffix} : null;
        const copyParameters = [];
        if (intervalActivation) {
            for (const parameter of procedure.parameters) {
                const binding = {...scope.get(parameter.name)};
                const previousSymbol = binding.symbol;
                if (intervalBinding(binding)) {
                    scope.set(binding.name, binding);
                    copyParameters.push(`${binding.symbol} = ${previousSymbol};`);
                }
            }
        }
        const callerSprites = callbackSprites, callerStatus = statusCallbackNames, callerContact = contact;
        const callerParameters = [...callerSprites.keys()];
        if (callerContact?.name) callerParameters.push(callerContact.name);
        // Inline the C body in the caller's continuation, preserving the procedure's lexical scope.
        for (const key of callerParameters) reserved.delete(key);
        callbackSprites = new Map();
        statusCallbackNames = new Set();
        if (contact) contact = {...contact, name: null};
        procedureReturn = {type: procedure.resultType, exit: end ? `goto ${end};` : 'return;', result};
        try {
            const lines = statements(procedure.definition.body, scope, false, false, false, fiber);
            if (lines.some(line => line.includes('arcade_begin_number_handler('))) procedure.dispatchesHandler = true;
            if (end && lines.some(line => line.includes(`goto ${end};`))) lines.push(`${end}:;`);
            if (!intervalActivation) return lines;
            const regions = intervalActivation.regions;
            for (const region of regions) {
                trackIntervalStorage(region);
                declareIntervalRegion(region);
            }
            return [
                ...(fiber ? resetInterval(root) : intervalStorage(root)), ...copyParameters, ...lines,
                ...(fiber ? regions.flatMap(resetInterval) : [])
            ];
        } finally {
            intervalActivation = callerActivation;
            procedureReturn = previous;
            contact = callerContact;
            statusCallbackNames = callerStatus;
            callbackSprites = callerSprites;
            for (const key of callerParameters) reserved.add(key);
        }
    }

    // Procedures being inlined, outermost first.
    const activeInlines = [];
    const activeInline = (procedure, fiber) =>
        activeInlines.findLast(entry => entry.procedure === procedure && entry.fiber === fiber);

    // A waiting procedure that calls itself saves the script's locals, starts its inlined
    // body again, and restores them where the body ends.
    function repeatInline (form, entry, nodes, args, fiber, result) {
        const {procedure, site: target, bindings} = entry;
        if (result || entry.result) refuse(form, 'Use a void Arcade procedure when it waits and calls itself.');
        if (activeInlines.slice(activeInlines.indexOf(entry)).some(active => intervalOwners.get(active.procedure.definition))) {
            refuse(form, 'Register captured Arcade callbacks outside a waiting procedure that calls itself.');
        }
        const site = procedureCallCount++;
        entry.sites.push(site);
        if (!fiber.fields.length) fiber.fields.push('unsigned char reserved;');
        const repeated = bindings.map((binding, index) => ({...binding, argument: `argument_${site}_${index}`, code: args[index].code}));
        return body([
            body([
                ...repeated.map(({type, argument, code}, index) => located(nodes[index] || procedure.definition.parameters[index],
                    `const ${values.cType(type)} ${argument} = ${code};`)),
                located(form, `game_fiber_enter_call(fiber, ${target + 1}, ${site + 1}, sizeof(*locals), __FILE__, __LINE__);`),
                ...repeated.map(({symbol, argument}) => `${symbol} = ${argument};`)
            ]),
            `goto arcade_procedure_entry_${target};`,
            `arcade_procedure_resume_${site}:;`
        ]);
    }

    function inlineProcedure (procedure, nodes, args, fiber, result = null, form = procedure.definition) {
        const active = fiber && activeInline(procedure, fiber);
        if (active) return repeatInline(form, active, nodes, args, fiber, result);
        const scope = new Map(procedure.scope);
        const site = procedureCallCount++;
        const entry = {procedure, site, fiber, result, bindings: [], sites: []};
        const bindings = procedure.parameters.map((parameter, index) => {
            const value = {...parameter, symbol: `${parameter.symbol}_call_${site}`};
            if (fiber) persistFiberValue(fiber, value);
            entry.bindings.push(value);
            scope.set(value.name, value);
            const declaration = fiber ? '' : values.cType(value.type) + ' ';
            // An omitted argument has no node of its own; its default is in the declaration.
            return located(nodes[index] || procedure.definition.parameters[index], `${declaration}${value.symbol} = ${args[index].code}; (void)${value.symbol};`);
        });
        const end = `arcade_procedure_return_${site}`;
        // An inlined procedure keeps its own lexical view of global sprites.
        const shadowed = [...callbackSprites].filter(([key]) => sprites.has(key));
        for (const [key] of shadowed) callbackSprites.delete(key);
        activeInlines.push(entry);
        const effects = procedureStatements(procedure, scope, fiber, end, result);
        activeInlines.pop();
        for (const [key, slot] of shadowed) callbackSprites.set(key, slot);
        if (entry.sites.length) {
            effects.unshift(`arcade_procedure_entry_${site}:;`);
            effects.push(`switch (game_fiber_leave_call(fiber, ${site + 1})) ${body([
                ...entry.sites.map(call => `case ${call + 1}: goto arcade_procedure_resume_${call};`), 'default: break;'
            ])}`);
        }
        return body([...bindings, ...effects]);
    }

    function coordinateClosureOwner (node) {
        while (node.parent && !ts.isFunctionLike(node)) node = node.parent;
        return node;
    }

    function declareCoordinateClosure (bar, arrow, scope) {
        if (!(bar.parent.flags & ts.NodeFlags.Const) || !ts.isIdentifier(bar.name) || bar.type ||
            scope.has(bar.name.text) || reserved.has(bar.name.text) || arrow.modifiers?.length ||
            arrow.typeParameters?.length || arrow.type && arrow.type.kind !== ts.SyntaxKind.NumberKeyword) {
            refuse(bar, 'Declare an Arcade coordinate arrow as a uniquely named local const.');
        }
        const names = new Set([bar.name.text]);
        const parameters = arrow.parameters.map(parameter => {
            const type = parameter.type?.kind === ts.SyntaxKind.NumberKeyword ? 'number' :
                parameter.type?.kind === ts.SyntaxKind.BooleanKeyword ? 'boolean' : null;
            if (!type || !ts.isIdentifier(parameter.name) || names.has(parameter.name.text) ||
                reserved.has(parameter.name.text) || parameter.dotDotDotToken || parameter.modifiers?.length ||
                parameter.questionToken && (type !== 'boolean' || parameter.initializer)) {
                refuse(parameter, 'Give Arcade coordinate arrows named number or Boolean parameters.');
            }
            const fallback = parameter.initializer;
            if (fallback && (type === 'number' ? !ts.isNumericLiteral(fallback) :
                ![ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword].includes(fallback.kind))) {
                refuse(fallback, 'Use a number or Boolean literal for an Arcade coordinate default.');
            }
            const key = parameter.name.text;
            names.add(key);
            return {key, type, optional: Boolean(parameter.questionToken), fallback};
        });
        const optional = new Set(parameters.filter(parameter => parameter.optional).map(parameter => parameter.key));
        function check (node) {
            if (ts.isFunctionLike(node) || values.isUpdate(node) || ts.isBinaryExpression(node) &&
                node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && node.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
                refuse(node, 'Use a read-only expression in an Arcade coordinate arrow.');
            }
            if (ts.isCallExpression(node) && !(INTEGER_MATH.has(name(node.expression)) ||
                MOTION_MATH.has(name(node.expression)) || CENTER_ROUNDING.has(name(node.expression)))) {
                refuse(node, 'Use a supported numeric Math operation in an Arcade coordinate arrow.');
            }
            if (ts.isIdentifier(node) && optional.has(node.text)) {
                let condition = node;
                while (ts.isParenthesizedExpression(condition.parent)) condition = condition.parent;
                if (!ts.isConditionalExpression(condition.parent) || condition.parent.condition !== condition) {
                    refuse(node, 'Use an optional Arcade Boolean only as a conditional expression test.');
                }
            }
            ts.forEachChild(node, check);
        }
        check(arrow.body);
        const capture = new Map(scope);
        const owner = coordinateClosureOwner(bar);
        scope.set(bar.name.text, {name: bar.name.text, coordinateClosure: {arrow, parameters, capture, owner}});
        return '';
    }

    function callCoordinateClosure (form, closure, scope) {
        const {arrow, parameters, capture, owner} = closure;
        if (coordinateClosureOwner(form) !== owner) {
            refuse(form, 'Call this Arcade coordinate function within its declaring procedure or callback.');
        }
        const required = parameters.findLastIndex(parameter => !parameter.optional && !parameter.fallback) + 1;
        if (form.questionDotToken || form.typeArguments || form.arguments.length < required ||
            form.arguments.length > parameters.length) {
            refuse(form, `Expected an Arcade coordinate call with ${required} to ${parameters.length} arguments.`);
        }
        const local = new Map(capture);
        const bindings = parameters.map(({key, type, fallback}, index) => {
            const source = form.arguments[index];
            const code = source ? procedureArgument(source, type, scope).code :
                fallback ? procedureArgument(fallback, type, capture).code : 'false';
            const symbol = temporary(type);
            local.set(key, {name: key, type, symbol, mutable: false});
            return `(${symbol} = (${code}))`;
        });
        const result = values.requireType(arrow.body, values.expression(arrow.body, local), 'number');
        coordinateCalls.add(form);
        return {type: 'number', code: `(${[...bindings, result].join(', ')})`};
    }

    function localDeclaration (bar, statement, scope, fiber) {
        if (isStoredSound(bar)) {
            music.check(bar.initializer);
            return '';
        }
        if (emittingPaintHelper && bar.initializer) checkPaintUpdates(bar.initializer, scope);
        if (isSceneCamera(bar.initializer, scope)) {
            // Accessing the camera of the already-initialized scene has no effect.
            // An object reference can outlive that scene, so only erase an unused local.
            const block = statement.parent;
            if (!(statement.declarationList.flags & ts.NodeFlags.Const) || !ts.isBlock(block) ||
                !ts.isIdentifier(bar.name) || bar.type || scope.has(bar.name.text) || reserved.has(bar.name.text) ||
                containsOperation(block, node => ts.isIdentifier(node) && node !== bar.name &&
                    node.text === bar.name.text && !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node))) {
                refuse(bar, 'Read a coordinate directly from the current Arcade camera, or remove the unused local.');
            }
            return '';
        }
        const arrow = bar.initializer && unwrapHandler(bar.initializer);
        if (arrow && ts.isArrowFunction(arrow) && !ts.isBlock(arrow.body)) {
            return declareCoordinateClosure(bar, arrow, scope);
        }
        const source = statement.declarationList.declarations.length === 1 ? statement : bar;
        const waitingCall = bar.initializer && waitingValueCall(bar.initializer);
        if (waitingCall) {
            const initializerScope = new Map(scope);
            const value = values.declareBinding(bar, scope, waitingValueInitializer(waitingCall), true);
            if (fiber && !intervalBinding(value)) persistFiberValue(fiber, value);
            return located(source, waitingValueEffect(waitingCall, initializerScope, fiber, value));
        }
        if (isPlayerSelector(bar.initializer) || isSpritePlayerSelector(bar.initializer)) {
            if (statement.declarationList.declarations.length !== 1) {
                refuse(bar, 'Declare the Arcade player in its own statement.');
            }
            return declarePlayer(statement, scope, fiber);
        }
        if (bar.initializer && ts.isCallExpression(bar.initializer) && scope.has('sprites') &&
            SPRITE_CREATORS.has(name(bar.initializer.expression)) && name(bar.initializer.expression).startsWith('sprites.')) {
            refuse(bar.initializer, 'Use a supported Arcade Sprite list operation on the local sprites value.');
        }
        const returnsSprite = spriteResultCall(bar.initializer);
        const pendingSprite = bar.type && name(bar.type) === 'Sprite' &&
            (!bar.initializer || bar.initializer.kind === ts.SyntaxKind.NullKeyword);
        const listSprite = bar.type && name(bar.type) === 'Sprite' && bar.initializer &&
            listItem(bar.initializer, scope, SPRITE_REFERENCE);
        if (returnsSprite || pendingSprite || listSprite) {
            if (!ts.isIdentifier(bar.name) || scope.has(bar.name.text) || reserved.has(bar.name.text) ||
                bar.type && name(bar.type) !== 'Sprite' ||
                pendingSprite && !(statement.declarationList.flags & ts.NodeFlags.Let)) {
                refuse(bar, 'Declare one local Arcade Sprite result binding.');
            }
            const initial = returnsSprite || listSprite ? spriteArgument(bar.initializer, scope) :
                absentSprite(bar.initializer, scope) || '(struct arcade_sprite_ref){0}';
            const local = {name: bar.name.text, type: SPRITE_REFERENCE, pendingSprite,
                mutable: Boolean(statement.declarationList.flags & ts.NodeFlags.Let),
                symbol: 'arcade_local_sprite_' + spriteLocalCount++};
            const captured = intervalBinding(local);
            if (fiber && !captured) persistFiberValue(fiber, local);
            scope.set(local.name, local);
            return located(source, (fiber || captured ? '' : 'struct arcade_sprite_ref ') +
                `${local.symbol} = ${initial}; (void)${local.symbol};`);
        }
        const playerLookup = isPlayerSpriteLookup(bar.initializer);
        if (playerLookup || isStatusInitializer(bar.initializer) || isStatusLookup(bar.initializer) || isSpriteInitializer(bar.initializer)) {
            const status = isStatusInitializer(bar.initializer) || isStatusLookup(bar.initializer);
            if (!ts.isIdentifier(bar.name) ||
                scope.has(bar.name.text) || reserved.has(bar.name.text) ||
                bar.type && !['Sprite', status ? 'StatusBarSprite' : 'TextSprite'].includes(name(bar.type))) {
                refuse(statement, 'Declare one local Arcade sprite or status bar with a unique name.');
            }
            const storage = {name: bar.name.text, type: SPRITE_REFERENCE, mutable: false,
                symbol: (status ? 'arcade_local_status_' : 'arcade_local_sprite_') + spriteLocalCount++};
            const captured = !status && intervalBinding(storage);
            if (fiber && !captured) persistFiberValue(fiber, storage, 'struct arcade_sprite_ref');
            const id = storage.symbol;
            const lookup = playerLookup || isStatusLookup(bar.initializer);
            if (!lookup && !canCreateInCallback(bar.initializer)) {
                refuse(statement, 'This sprite creation is outside the callback subset.');
            }
            const symbol = `game_resolve_sprite(${id}, __FILE__, __LINE__)`;
            const init = lookup ? `${id} = ${playerLookup ? playerSprite(bar.initializer, scope) : statusLookup(bar.initializer, scope)};` :
                createSprite(bar.initializer, {managed: true, slot: id}, scope);
            scope.set(bar.name.text, captured ? storage :
                {name: bar.name.text, symbol, ref: id, type: status ? 'status' : 'sprite', mutable: false});
            const declaration = fiber || captured ? '' : lookup ? 'struct arcade_sprite_ref ' : `struct arcade_sprite_ref ${id}; `;
            return located(source, declaration + init + ` (void)${id};`);
        }
        const value = values.declareBinding(bar, scope, undefined, true);
        const type = storageType(value);
        const captured = intervalBinding(value);
        if (fiber && !captured) persistFiberValue(fiber, value);
        return located(source, `${fiber || captured ? '' : type + ' '}${value.symbol} = ${value.initializer}; (void)${value.symbol};`);
    }

    function requirePaintLocalUpdate (operation, scope) {
        const target = ts.isBinaryExpression(operation) ? operation.left : operation.operand;
        const local = target && ts.isIdentifier(target) && scope.get(target.text);
        if (!local || globals.get(local.name) === local && !paintsOnce(local)) {
            refuse(operation, 'Assign only local values in an Arcade paint helper.');
        }
    }

    // A dialog repaints the scene below it, so a painted counter would run ahead.
    function paintsOnce (value) {
        opensDialog ??= containsOperation(file, node => ts.isCallExpression(node) &&
            /^game\.(splash|showLongText|ask\w*)$/.test(name(node.expression)));
        return !opensDialog && ['number', 'real', 'boolean'].includes(value.type);
    }

    // Scalar assignments cannot disturb the sprites or images of the scene being drawn.
    function assignsOnlyScalars (procedure) {
        const {definition} = procedure;
        return !definition.parameters.length && !procedure.resultType && Boolean(definition.body) &&
            definition.body.statements.every(statement => {
                const operation = ts.isExpressionStatement(statement) && statement.expression;
                const target = operation && ts.isBinaryExpression(operation) && ts.isIdentifier(operation.left) &&
                    operation.operatorToken.kind === ts.SyntaxKind.EqualsToken && procedure.scope.get(operation.left.text);
                return target && globals.get(target.name) === target && paintsOnce(target) &&
                    !containsOperation(operation.right, node => ts.isCallExpression(node) &&
                        !['control.millis', 'game.runtime'].includes(name(node.expression)));
            });
    }

    function checkPaintUpdates (node, scope) {
        containsOperation(node, child => {
            if (values.isUpdate(child) || ts.isBinaryExpression(child) &&
                child.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                child.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
                requirePaintLocalUpdate(child, scope);
            }
            return false;
        });
    }

    function statements (block, scope, callback = false, allowTone = false, inLoop = false, fiber = null, inSwitch = false) {
        // The supported game-over operation ends the script. A branch gets its own block.
        const finish = block.statements.findIndex(statement =>
            ts.isExpressionStatement(statement) && isFinishCall(statement.expression));
        const reachable = finish < 0 ? block.statements : block.statements.slice(0, finish + 1);
        const lower = (statement, index) => {
            if (ts.isVariableStatement(statement)) {
                if (statement.modifiers) refuse(statement, 'Declare local Arcade values with let or const.');
                return statement.declarationList.declarations.map(node => localDeclaration(node, statement, scope, fiber)).join('\n');
            }
            if (isLoop(statement)) {
                if (emittingPaintHelper && ts.isForOfStatement(statement)) {
                    refuse(statement, 'Use an indexed loop in an Arcade paint helper.');
                }
                return loopStatement(statement, scope, callback, fiber);
            }
            if (ts.isReturnStatement(statement)) {
                const value = statement.expression;
                if (procedureReturn?.type) {
                    if (!value) refuse(statement, 'Return a value from this Arcade result procedure.');
                    const waitingCall = procedureReturn.result && waitingValueCall(value);
                    if (waitingCall) {
                        const {result, exit} = procedureReturn;
                        return located(statement, waitingValueEffect(waitingCall, scope, fiber, result) + '\n' + exit);
                    }
                    const result = procedureReturn.type === SPRITE_REFERENCE ? absentSprite(value, scope) ?? spriteArgument(value, scope) :
                        values.requireType(value, values.expression(value, scope, procedureReturn.type), procedureReturn.type);
                    if (procedureReturn.result) {
                        const assignment = values.writeBinding(procedureReturn.result, result);
                        return located(statement, assignment + '\n' + procedureReturn.exit);
                    }
                    return located(statement, `return ${result};`);
                }
                if (!value && procedureReturn) return located(statement, procedureReturn.exit);
                if (!value && fiber && !fiber.frame && !fiber.startup) return located(statement, 'goto arcade_script_end;');
                refuse(statement, 'Return a value only from an Arcade result procedure.');
            }
            if (ts.isBreakStatement(statement)) {
                if ((!inLoop && !inSwitch) || statement.label) refuse(statement, 'Use an unlabelled break inside an Arcade loop or switch.');
                return located(statement, 'break;');
            }
            if (ts.isContinueStatement(statement)) {
                if (!inLoop || statement.label) refuse(statement, 'Use an unlabelled continue inside an Arcade loop.');
                return located(statement, 'continue;');
            }
            if (ts.isBlock(statement)) return braced(statement, scope, callback, inLoop, fiber, inSwitch);
            if (ts.isIfStatement(statement)) {
                const condition = booleanCondition(statement.expression, scope);
                const then = braced(statement.thenStatement, scope, callback, inLoop, fiber, inSwitch);
                const otherwise = statement.elseStatement ?
                    ' else ' + braced(statement.elseStatement, scope, callback, inLoop, fiber, inSwitch) : '';
                return located(statement, `if (${condition}) ${then}${otherwise}`);
            }
            if (ts.isSwitchStatement(statement)) return switchStatement(statement, scope, callback, inLoop, fiber);
            const operation = expression(statement);
            if (emittingPaintHelper) {
                if (ts.isCallExpression(operation)) return renderStatement(statement, scope);
                checkPaintUpdates(operation, scope);
                const effect = values.update(operation, scope) ??
                    (ts.isBinaryExpression(operation) && values.assignment(operation, scope));
                if (!effect) refuse(operation, 'Assign a local value or draw from an Arcade paint helper.');
                return located(statement, effect);
            }
            const assignedCall = waitingValueAssignment(operation);
            if (assignedCall) return located(statement,
                waitingValueEffect(assignedCall, scope, fiber, values.mutableValue(operation.left, scope)));
            const waitingCall = waitingValueCall(operation);
            if (waitingCall) return located(statement, waitingValueEffect(waitingCall, scope, fiber));
            const speechProcedure = speechPromptProcedure(operation);
            if (speechProcedure) return located(statement, speechAfterPrompts(operation, speechProcedure, scope, fiber));
            const update = keyboardRepeatAssignment(operation, scope) ??
                assignActionAnimation(operation, scope) ?? listAssignment(operation, scope) ?? assignWorldmapList(operation) ?? assignHandler(operation, scope) ?? assignNamespaceSprite(operation, scope) ?? assignSpriteData(operation, scope) ?? values.assignNamespace(operation, scope) ?? values.update(operation, scope);
            if (update) return located(statement, update);
            if (ts.isBinaryExpression(operation)) {
                const visibility = playerVisibility(operation, scope) ?? statsSetting(operation, scope);
                if (visibility) return located(statement, visibility);
                const property = setSpriteProperty(operation, scope, fiber);
                if (property) return located(statement, explicitMove(operation, property, fiber));
                if (ts.isIdentifier(operation.left)) {
                    if (operation.left.text === contact?.name) refuse(operation.left, 'Keep the callback tile location binding unchanged.');
                    const local = scope.get(operation.left.text);
                    if (local?.type === SPRITE_REFERENCE) {
                        if (!local.mutable || operation.operatorToken.kind !== ts.SyntaxKind.EqualsToken) {
                            refuse(operation, 'Assign a mutable Arcade Sprite parameter with =.');
                        }
                        const right = unwrapHandler(operation.right);
                        if (local.pendingSprite && isSpriteInitializer(right)) {
                            if (!canCreateInCallback(right)) refuse(right, 'This sprite creation is outside the callback subset.');
                            return located(statement, createSprite(right, {managed: true, slot: local.symbol}, scope));
                        }
                        return located(statement, `${local.symbol} = ${spriteArgument(right, scope)};`);
                    }
                    const actor = sprites.get(operation.left.text);
                    const safeRebind = !isSpriteInitializer(operation.right) || canCreateInCallback(operation.right);
                    if (callbackSprites.has(operation.left.text) ||
                        (actor && inSpriteCallback && !(actor.managed && (inDeferredOverlap || safeRebind)))) {
                        refuse(operation, 'A collision callback can change a sprite in place but cannot replace its binding.');
                    }
                    if (actor) {
                        if (!actor.mutable) refuse(operation.left, 'A const sprite binding cannot be reassigned.');
                        if (!actor.managed && !precedingDestroy(block.statements[index - 1], operation.left.text)) {
                            refuse(operation, 'Recreate a fixed-slot Arcade sprite immediately after destroying it.');
                        }
                        return located(statement, rebindSprite(operation, actor, scope));
                    }
                    return located(statement, values.assignment(operation, scope));
                }
            }
            if (ts.isCallExpression(operation)) {
                if (isPause(operation)) {
                    if (!fiber) refuse(operation, 'Pause is supported in startup, controller, background and overlap scripts.');
                    if (name(operation.expression) === 'game.waitAnyButton') {
                        call(operation, 0);
                        return located(statement, waitCheckpoint('', fiber, 'game_fiber_wait_for_button'));
                    }
                    const step = ++fiber.steps;
                    return located(statement, `game_fiber_pause(fiber, ${pauseMillis(operation, scope)}, ${step}); goto arcade_fiber_return;
arcade_resume_${step}:;`);
                }
                if (isColorFadeWait(operation, scope)) {
                    call(operation, 0);
                    if (!fiber) refuse(operation, 'Wait for an Arcade color fade in a resumable script.');
                    return located(statement, waitCheckpoint('', fiber, 'game_fiber_wait_for_color'));
                }
                if (fiber && !fiber.frame && isPauseUntil(operation)) {
                    const [condition, timeout] = conditionWait(operation, scope);
                    const predicate = 'arcade_fiber_condition_' + conditionCount++;
                    (fiber.predicates ??= []).push({predicate, condition});
                    return located(statement, waitCheckpoint('', fiber, 'game_fiber_wait_until', [predicate, timeout]));
                }
                if (fiber && isDialog(operation)) {
                    const open = dialogCall(operation, 'NULL', scope);
                    return located(statement, waitCheckpoint(open, fiber, 'game_fiber_wait_for_dialog'));
                }
                if (fiber && blocksOnMusic(operation)) {
                    const step = ++fiber.steps;
                    let playback;
                    if (isMusicRest(operation)) {
                        const [duration] = call(operation, 1);
                        playback = `game_fiber_play_tone(fiber, 0, arcade_max(20, ${integerExpression(duration, scope)}), ${step}, __FILE__, __LINE__);`;
                    } else if (isLegacyTone(operation)) {
                        playback = orderedIntegers(call(operation, 2), scope, args =>
                            `game_fiber_play_tone(fiber, ${args.join(', ')}, ${step}, __FILE__, __LINE__);`);
                    } else playback = music.emit(operation, scope, null, step, Boolean(fiber.musicUnderDialog));
                    return located(statement, `${playback} goto arcade_fiber_return;
arcade_resume_${step}:;`);
                }
                const handler = invokeHandler(operation, scope);
                if (handler) return located(statement, handler);
                const visual = visualCall(operation, scope);
                if (visual && fiber && isWaitingDestroy(operation)) {
                    return waitCheckpoint(located(statement, visual), fiber, 'game_fiber_wait_for_lifecycle');
                }
                if (visual) return located(statement, explicitMove(operation, visual, fiber));
                const api = name(operation.expression);
                if (api === 'music.playTone') {
                    if (!allowTone || index !== reachable.length - 1) {
                        refuse(operation, 'Play a blocking tone from an Arcade script that can suspend.');
                    }
                    const [pitch, duration] = call(operation, 2);
                    return located(statement, `game_tone(${integer(pitch, 100, 4000)}, ${integer(duration, 1, 200)});`);
                }
                const procedure = functions.get(procedureId(operation));
                if (procedure) {
                    if (procedure.waits && !fiber) refuse(operation, 'Call a suspending Arcade procedure from a supported script.');
                    const {nodes, args} = procedureArguments(operation, procedure, scope);
                    const suspends = procedure.waits || (fiber && procedure.moves);
                    if (suspends && !procedure.waits && supportsSuspendingResult(procedure)) {
                        // The moves can start a waiting tile handler, although nothing reads the result.
                        return located(statement, waitingValueEffect(operation, scope, fiber, null));
                    }
                    // The first inlined body has already followed the callback's creation rules.
                    const repeats = !suspends && activeInline(procedure, fiber);
                    if (procedure.resultType === SPRITE_REFERENCE && inSpriteCallback && !inDeferredOverlap && !procedure.waits && !repeats) {
                        // Inline a discarded result so its body follows the callback's creation rules.
                        const result = {type: SPRITE_REFERENCE, symbol: 'arcade_discarded_sprite_' + procedureCallCount};
                        const effects = inlineProcedure(procedure, nodes, args, fiber, result);
                        return located(statement, body([`struct arcade_sprite_ref ${result.symbol};`, effects, `(void)${result.symbol};`]));
                    }
                    if (!procedure.resultType && (suspends || inSpriteCallback) && !repeats) {
                        return located(statement, inlineProcedure(procedure, nodes, args, fiber, null, operation));
                    }
                    const invocation = invokeProcedure(operation, procedure, nodes, args);
                    return located(statement, invocation + '; if (game_has_ended()) goto arcade_script_end;');
                }
            }
            refuse(operation, 'A callback can move the sprite and end with one literal tone. This Arcade operation is outside the value subset.');
        };
        return reachable.map((statement, index) => askNestedPrompts(statement, scope, fiber) + lower(statement, index));
    }

    function switchStatement (statement, scope, callback, inLoop, fiber) {
        const labels = new Set();
        const switchId = nextSwitch++;
        // Text selects the number of its first equal case.
        const texts = statement.caseBlock.clauses.filter(clause => ts.isCaseClause(clause) &&
            ts.isStringLiteralLike(unwrapHandler(clause.expression))).map(clause => unwrapHandler(clause.expression));
        const textSymbol = `arcade_switch_text_${switchId}`;
        const discriminant = texts.length ? texts.map((term, index) =>
            `game_text_equal(${textSymbol}, ${textValue(term, scope)}) ? ${index} : `).join('') + '-1' :
            integerExpression(statement.expression, scope);
        const clauseLabel = index => `arcade_switch_${switchId}_${index}`;
        const clauses = statement.caseBlock.clauses.map((clause, index, list) => {
            let label = 'default';
            if (ts.isCaseClause(clause)) {
                const term = unwrapHandler(clause.expression);
                const negative = ts.isPrefixUnaryExpression(term) && term.operator === ts.SyntaxKind.MinusToken &&
                    ts.isNumericLiteral(term.operand);
                const number = texts.length ? (texts.includes(term) ? texts.findIndex(item => item.text === term.text) : undefined) :
                    ts.isNumericLiteral(term) || negative ? integer(term, -2147483648, 2147483647) :
                    numericEnumMember(term, scope);
                if (number === undefined) refuse(term, 'Use a signed integer literal, numeric enum member or string literal as an Arcade case.');
                label = 'case ' + (number === -2147483648 ? 'INT32_MIN' : number);
            }
            const duplicate = labels.has(label);
            if (duplicate && label === 'default') refuse(clause, 'Use at most one Arcade switch default.');
            labels.add(label);
            const declaration = clause.statements.find(ts.isVariableStatement);
            if (declaration) refuse(declaration, 'Place an Arcade switch case declaration inside braces.');
            const effects = statements(clause, new Map(scope), callback, false, inLoop, fiber, true);
            // Give fallthrough an explicit destination so C compilers can retain source lines
            // on both sides of the edge without treating it as accidental fallthrough.
            if (index && (statementListFlow(list[index - 1].statements) & flowNext)) {
                effects.unshift(`${clauseLabel(index)}:;`);
            }
            if (index + 1 < list.length && (statementListFlow(clause.statements) & flowNext)) {
                effects.push(`goto ${clauseLabel(index + 1)};`);
            }
            // The first equivalent case wins dispatch. Later bodies still
            // execute if the previous clause falls through to them.
            return located(clause, (duplicate ? '' : label + ': ') + body(effects));
        });
        if (guardedEnumSwitches.has(statement)) clauses.push('default: arcade_invalid_enum_case(__FILE__, __LINE__);');
        const selection = `switch (${discriminant}) ${body(clauses)}`;
        if (!texts.length) return located(statement, selection);
        const text = values.requireType(statement.expression, values.expression(statement.expression, scope, 'text'), 'text');
        return located(statement, `{ const struct arcade_text_value ${textSymbol} = ${text}; ${selection} }`);
    }

    function braced (block, scope, callback, inLoop, fiber, inSwitch = false) {
        const branch = ts.isBlock(block) ? block : {statements: [block]};
        return body(statements(branch, new Map(scope), callback, false, inLoop, fiber, inSwitch));
    }

    function body (lines) {
        return `{\n${lines.map(line => '    ' + line).join('\n')}\n}`;
    }
    const cleanup = lines => lines.some(line => /goto arcade_script_end;\s*(?:\n|$)/.test(line)) ? ['arcade_script_end:;'] : [];
    // Startup work shares a counter across pauses. An event dispatched from startup gets its own counter.
    const beginLoopBudget = (startup = false) => [
        'unsigned *arcade_previous_loop_budget = arcade_loop_budget;',
        ...(startup ? ['arcade_loop_budget = &arcade_startup_loop_budget;'] : [
            'unsigned arcade_event_loop_budget = ARCADE_LOOP_LIMIT;',
            'if (!arcade_loop_budget || arcade_loop_budget == &arcade_startup_loop_budget) arcade_loop_budget = &arcade_event_loop_budget;'
        ])
    ];
    const restoreLoopBudget = 'arcade_loop_budget = arcade_previous_loop_budget;';
    const dispatch = (lines, startup = false) => [
        'if (game_has_ended()) return;',
        ...beginLoopBudget(startup),
        ...lines,
        ...cleanup(lines),
        restoreLoopBudget
    ];
    // A bare return leaves through dispatch, which restores the caller's loop budget.
    const callbackStatements = (block, scope, allowTone = false) => {
        const previous = procedureReturn;
        procedureReturn = {type: null, exit: 'goto arcade_script_end;'};
        try {
            return statements(block, scope, true, allowTone);
        } finally {
            procedureReturn = previous;
        }
    };
    const functionSignature = (name, parameters, resultType, declaration = false, paints = false) => {
        const types = [
            ...(paints ? [declaration ? 'void *' : 'void *target'] : []),
            ...parameters.map(({type, symbol}) => declaration ? values.cType(type) : `${values.cType(type)} ${symbol}`)
        ];
        return `${resultType ? values.cType(resultType) : 'void'} ${name}(${types.join(', ') || 'void'})`;
    };
    const functionCode = (name, lines, parameters = [], resultType = null, paints = false) =>
        `${functionSignature(name, parameters, resultType, false, paints)} ${body(lines)}`;
    const declared = [...globals.values()].filter(value => value.type !== 'player' || value.symbol)
        .map(value => `static ${value.type === 'player' ? 'unsigned' : values.cType(value.type)} ${value.symbol};`);
    const synchronousProcedures = [...procedureEffect.keys()].map(id => functions.get(id)).filter(procedure => !procedure.waits);
    const procedureSignatures = synchronousProcedures.map(({symbol, parameters, resultType, paints}) =>
        `${functionSignature(symbol, parameters, resultType, true, paints)};`);
    const procedures = synchronousProcedures.map(procedure => {
        let effects;
        emittingPaintHelper = procedure.paints;
        try {
            effects = procedureStatements(procedure, new Map(procedure.scope));
        } finally {
            emittingPaintHelper = false;
        }
        const end = cleanup(effects);
        if (end.length && procedure.resultType) {
            const type = procedure.resultType;
            const fallback = type === 'boolean' ? 'false' :
                type === 'text' ? '(struct arcade_text_value){0}' :
                    type === SPRITE_REFERENCE ? '(struct arcade_sprite_ref){0}' :
                        type === IMAGE_REFERENCE || usesListStorage(type) ? 'NULL' : '0';
            end.push(`return ${fallback};`);
        }
        const lines = [...procedure.parameters.map(value => `(void)${value.symbol};`), ...effects, ...end];
        if (!procedureEffect.get(procedure.id).recursive) {
            return functionCode(procedure.symbol, lines, procedure.parameters, procedure.resultType, procedure.paints);
        }
        // Each nested call needs its own argument temporaries.
        const used = new Set(lines.join('\n').match(/\barcade_argument_\d+\b/g));
        for (const entry of sequenceSlots) {
            if (!used.has(entry.slot)) continue;
            entry.automatic = true;
            lines.unshift(`${entry.declaration} = {0};`);
        }
        const nested = procedure.symbol + '_nested';
        const args = [...(procedure.paints ? ['target'] : []), ...procedure.parameters.map(({symbol}) => symbol)].join(', ');
        const result = procedure.resultType;
        return [
            'static ' + functionCode(nested, lines, procedure.parameters, result, procedure.paints),
            functionCode(procedure.symbol, [
                located(procedure.definition, 'arcade_check_call_depth(++arcade_call_depth, __FILE__, __LINE__);'),
                `${result ? `const ${values.cType(result)} result = ` : ''}${nested}(${args});`,
                'arcade_call_depth--;', ...(result ? ['return result;'] : [])
            ], procedure.parameters, result, procedure.paints)
        ].join('\n\n');
    });
    if (synchronousProcedures.some(({id}) => procedureEffect.get(id).recursive)) procedureSignatures.unshift('static unsigned arcade_call_depth;');

    const modalCompatibleCalls = new Set([
        'music.tonePlayable', 'music.melodyPlayable', 'music.createSong', 'music.createSoundEffect',
        'scene.backgroundColor', 'scene.setBackgroundColor', 'scene.setBackgroundImage', 'scene.addBackgroundLayer',
        'scene.centerCameraAt', 'scene.cameraFollowSprite', 'scene.cameraProperty', 'scene.cameraLeft', 'scene.cameraTop',
        'scene.cameraShake',
        'animation.runImageAnimation', 'animation.runMovementAnimation', 'animation.animationPresets', 'animation.stopAnimation',
        'sprites.onCreated', 'sprites.onDestroyed', 'sprites.allOfKind',
        'game.setDialogTextColor', 'game.setDialogFrame', 'game.setDialogCursor'
    ]);

    // A PXT dialog substitutes the current scene while keeping the parent
    // visible. Only allow effects whose dialog-scene ownership is modeled.
    function canResumeMusicUnderDialog (blocks) {
        if (authoredFinish || changesTilemap || wallHits.length || tileOverlaps.length || overlaps.length ||
            statusEvents.length || infoEvents.length || pointerHandlers.length || keyboardEvents.length) return false;
        return blocks.every(block => !containsOperation(block, node => {
            if (ts.isCallExpression(node)) {
                const api = name(node.expression);
                if (SPRITE_CREATORS.has(api) && api !== 'statusbars.create') {
                    const parent = node.parent;
                    const initializer = ts.isVariableDeclaration(parent) && parent.initializer === node;
                    const assignment = ts.isBinaryExpression(parent) && parent.right === node &&
                        parent.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isIdentifier(parent.left);
                    return !ts.isExpressionStatement(parent) && !initializer && !assignment;
                }
                if (api === 'sprites.destroyAllSpritesOfKind' || api === 'sprites.destroy') return node.arguments.length !== 1;
                if (api === 'mp.getPlayerSprite' || api === 'mp.getPlayerProperty') {
                    const [player] = node.arguments;
                    return !player || !ts.isIdentifier(player) || !globals.get(player.text)?.rootScene;
                }
                if (ts.isPropertyAccessExpression(node.expression)) {
                    const member = node.expression.name.text;
                    if (member === 'setPosition' || member === 'setKind') return false;
                    if (member === 'destroy') return node.arguments.length !== 0;
                }
                return !isDialog(node) && !blocksOnMusic(node) && !modalCompatibleCalls.has(api);
            }
            if (!ts.isBinaryExpression(node) || !ASSIGN_MODE.has(node.operatorToken.kind) ||
                !ts.isPropertyAccessExpression(node.left)) return false;
            return !['x', 'y'].includes(node.left.name.text);
        }));
    }

    const frameBlocks = [...frameRegistrations.values()].map(({block}) => block);
    const frameCanSuspend = frameBlocks.some(block =>
        containsOperation(block, node => isEntryPrompt(node) || isDialog(node) || isPause(node) || isColorFadeWait(node) ||
            blocksOnMusic(node) || isWaitingDestroy(node) || nestedProcedureWait(node) || (tileWaits && maySuspendOnMotion(node))));
    const framesPause = frameBlocks.some(block => containsOperation(block, node => isPause(node) || isColorFadeWait(node) ||
        ts.isCallExpression(node) && Boolean(procedureEffect.get(procedureId(node))?.pauses)));
    const tileHandlersPause = waitingTileHandlers.some(statement => containsOperation(tileHandlerBodies.get(statement),
        node => isPause(node) || ts.isCallExpression(node) && Boolean(procedureEffect.get(procedureId(node))?.pauses)));
    const frameFiber = frameCanSuspend ? {fields: [], steps: 0, frame: true,
        musicUnderDialog: canResumeMusicUnderDialog(frameBlocks)} : null;
    const frameCursor = {symbol: 'frame_cursor'};
    if (frameFiber && frameRegistrations.size) persistFiberValue(frameFiber, frameCursor, 'unsigned');
    const frameBranches = new Map();
    function lowerFrameBranch ({site, block, procedure, capture}) {
        if (procedure) return `case ${site}: ${body([inlineProcedure(procedure, [], [], frameFiber), 'break;'])}`;
        const scope = new Map(globals), setup = [];
        if (capture) {
            const context = {symbol: `interval_context_${site}`};
            const type = `struct ${capture.type} *`;
            if (frameFiber) persistFiberValue(frameFiber, context, type);
            setup.push(`${frameFiber ? '' : type}${context.symbol} = game_frame_callback_locals(${frameCursor.symbol});`);
            installCapturedBindings(scope, capture, context.symbol);
        }
        const previous = procedureReturn, end = `arcade_frame_callback_return_${site}`;
        procedureReturn = {type: null, exit: `goto ${end};`};
        let lines;
        try {
            lines = statements(block, scope, true, false, false, frameFiber);
        } finally {
            procedureReturn = previous;
        }
        if (lines.some(line => line.includes(`goto ${end};`))) lines.push(`${end}:;`);
        return `case ${site}: ${body([...setup, ...lines, 'break;'])}`;
    }

    const fiberStep = (fiber, symbol, effects, setup = []) => {
        const locals = `${symbol}_locals`;
        const steps = Array.from({length: fiber.steps}, (_, index) =>
            `case ${index + 1}: goto arcade_resume_${index + 1};`);
        return [
            ...(fiber.fields.length ? [`struct ${locals} ${body(fiber.fields)};`] : []),
            ...(fiber.predicates || []).map(({predicate, condition}) =>
                `static bool ${predicate}(const struct arcade_fiber *fiber) ${body([
                    ...(condition.includes('locals->') ?
                        [`const struct ${locals} *locals = game_fiber_locals(fiber);`] : ['(void)fiber;']),
                    ...(condition.includes('capture->') ? setup : []),
                    `return ${condition};`
                ])}`),
            `static void ${symbol}_step(struct arcade_fiber *fiber) ${body([
                ...setup,
                ...(fiber.fields.length ? [`struct ${locals} *locals = game_fiber_locals(fiber); (void)locals;`] : []),
                ...(fiber.spriteFields ? [
                    `static const size_t sprite_offsets[] = {${fiber.spriteFields.map(field => `offsetof(struct ${locals}, ${field})`).join(', ')}};`,
                    `game_track_fiber_sprites(fiber, sprite_offsets, ${fiber.spriteFields.length});`
                ] : []),
                ...(fiber.imageFields ? [
                    `static const size_t image_offsets[] = {${fiber.imageFields.map(field => `offsetof(struct ${locals}, ${field})`).join(', ')}};`,
                    `game_track_fiber_images(fiber, image_offsets, ${fiber.imageFields.length});`
                ] : []),
                ...(fiber.listFields ? [
                    `static const size_t list_offsets[] = {${fiber.listFields.map(field => `offsetof(struct ${locals}, ${field})`).join(', ')}};`,
                    `game_track_fiber_lists(fiber, list_offsets, ${fiber.listFields.length});`
                ] : []),
                ...(fiber.workerFields ? [
                    `static const size_t worker_offsets[] = {${fiber.workerFields.map(field => `offsetof(struct ${locals}, ${field})`).join(', ')}};`,
                    `game_track_fiber_workers(fiber, worker_offsets, ${fiber.workerFields.length});`
                ] : []),
                ...(fiber.contextFields ? [
                    `static const size_t context_offsets[] = {${fiber.contextFields.map(field => `offsetof(struct ${locals}, ${field})`).join(', ')}};`,
                    `game_track_fiber_contexts(fiber, context_offsets, ${fiber.contextFields.length});`
                ] : []),
                ...beginLoopBudget(fiber.startup),
                ...(steps.length ? [`switch (game_fiber_step(fiber)) ${body([...steps, 'default: break;'])}`] : []),
                ...effects,
                ...(effects.some(line => line.includes('goto arcade_script_end;')) ? ['arcade_script_end:;'] : []),
                restoreLoopBudget,
                'game_fiber_complete(fiber);',
                ...(steps.length ? ['return;', 'arcade_fiber_return:;', restoreLoopBudget] : [])
            ])}`
        ];
    };
    const generatedFrame = () => {
        const branches = [...frameRegistrations.values()].filter(({site}) => frameBranches.has(site))
            .map(({site}) => frameBranches.get(site));
        const frame = branches.length ? [
            `${frameFiber ? '' : 'unsigned '}${frameCursor.symbol} = 0;`,
            `for (;;) ${body([`switch (game_next_frame_callback(&${frameCursor.symbol}, millis)) ${body([
                ...branches, 'default: goto arcade_frame_callbacks_done;'
            ])}`])}`,
            'arcade_frame_callbacks_done:;'
        ] : ['(void)millis;'];
        if (!frameFiber) return [`void arcade_tick(uint64_t millis) ${body(dispatch(frame))}`];
        const withLocals = frameFiber.fields.length > 0;
        return [
            ...fiberStep(frameFiber, 'arcade_frame', frame, ['const uint64_t millis = game_runtime_ms();']),
            `void arcade_tick(uint64_t millis) ${body([
                '(void)millis;',
                ...(withLocals ? [
                    'static struct arcade_frame_locals locals;',
                    'locals = (struct arcade_frame_locals){0};'
                ] : []),
                `game_start_frame_script(arcade_frame_step, ${withLocals ? '&locals' : 'NULL'});`
            ])}`
        ];
    };
    const lowerFiber = (block, symbol, allowTone, scope = globals) => {
        const fiber = {fields: [], steps: 0, musicUnderDialog: canResumeMusicUnderDialog([block])};
        const effects = statements(block, new Map(scope), true, allowTone, false, fiber);
        return [
            ...fiberStep(fiber, symbol, effects),
            `static void ${symbol}_start(bool repeat, bool immediate) ${body([
                `game_start_fiber(${symbol}_step, ${fiber.fields.length ? 'sizeof(struct ' + symbol + '_locals)' : 0}, repeat, immediate);`
            ])}`
        ];
    };
    const generatedBackground = [], backgroundDeclarations = [];
    function lowerBackground ({block, symbol, capture, procedure, asValue}) {
        const fiber = {fields: [], steps: 0, musicUnderDialog: canResumeMusicUnderDialog([block])};
        const scope = new Map(globals), setup = [];
        if (capture) {
            installCapturedBindings(scope, capture, 'capture');
            setup.push(`struct ${capture.type} *capture = game_fiber_callback_locals(fiber);`);
        }
        const previous = procedureReturn;
        procedureReturn = {type: null, exit: 'goto arcade_script_end;'};
        let effects;
        try {
            effects = procedure ?
                [procedure.waits || procedure.moves ? inlineProcedure(procedure, [], [], fiber) : `${procedure.symbol}();`] :
                statements(block, scope, true, false, false, fiber);
        } finally {
            procedureReturn = previous;
        }
        const size = fiber.fields.length ? `sizeof(struct ${symbol}_locals)` : '0';
        if (asValue) {
            backgroundDeclarations.push(`static struct arcade_worker ${symbol}_worker(void *capture);`);
            generatedBackground.push(...fiberStep(fiber, symbol, effects, setup),
                `static struct arcade_worker ${symbol}_worker(void *capture) {
    return (struct arcade_worker){.run = ${symbol}_step, .local_size = ${size}, .capture = capture};
}`);
            return;
        }
        const params = capture ? 'bool repeat, void *capture' : 'bool repeat, bool immediate';
        const start = capture ? `game_start_captured_fiber(${symbol}_step, ${size}, repeat, capture);` :
            `game_start_fiber(${symbol}_step, ${size}, repeat, immediate);`;
        backgroundDeclarations.push(`static void ${symbol}_start(${params});`);
        generatedBackground.push(...fiberStep(fiber, symbol, effects, setup),
            `static void ${symbol}_start(${params}) ${body([start])}`);
    }
    const lowerControllerCallback = (handler, symbol) => {
        const scope = new Map(globals);
        if (handler.parameter) {
            if (scope.has(handler.parameter.text) || reserved.has(handler.parameter.text)) {
                refuse(handler.parameter, 'Choose a unique multiplayer callback player name.');
            }
            scope.set(handler.parameter.text, {type: 'player', player: handler.player});
        }
        const last = handler.block.statements.at(-1);
        const finalCall = last && ts.isExpressionStatement(last) ? last.expression : null;
        // A short literal final tone retains the original direct playback path.
        const terminalTone = finalCall && isLegacyTone(finalCall) && finalCall.arguments.length === 2 &&
            finalCall.arguments.every(ts.isNumericLiteral) &&
            Number(finalCall.arguments[0].text) >= 100 && Number(finalCall.arguments[0].text) <= 4000 &&
            Number(finalCall.arguments[1].text) >= 1 && Number(finalCall.arguments[1].text) <= 200 ? finalCall : null;
        const explicitMotion = tileWaits && containsOperation(handler.block, maySuspendOnMotion);
        const dialogInBranch = node => !ts.isFunctionLike(node) &&
            (isDialog(node) || Boolean(ts.forEachChild(node, child => dialogInBranch(child) || undefined)));
        const conditionalDialog = handler.block.statements.some(statement =>
            ts.isIfStatement(statement) && dialogInBranch(statement));
        if (containsPause(handler.block) || containsOperation(handler.block, isPauseUntil) || containsOperation(handler.block, isEntryPrompt) || explicitMotion || conditionalDialog ||
            containsOperation(handler.block, node => isColorFadeWait(node, scope) || (node !== terminalTone && blocksOnMusic(node)) || isWaitingDestroy(node) || nestedProcedureWait(node) || statusMayWait(node))) {
            const internal = symbol + '_fiber';
            return [...lowerFiber(handler.block, internal, true, scope), functionCode(symbol, [
                'if (game_has_ended()) return;',
                ...(handler.ready ? [`if (!${handler.ready}) return;`] : []),
                `${internal}_start(false, true);`
            ])];
        }
        const segments = [];
        let current = [];
        for (const statement of handler.block.statements) {
            if (ts.isExpressionStatement(statement) && ts.isCallExpression(statement.expression) && suspends(statement.expression)) {
                if (current.some(ts.isVariableStatement)) {
                    refuse(statement, 'Declare button callback locals after a blocking dialog, or use global state.');
                }
                const resume = symbol + '_resume_' + segments.length;
                segments.push({current, resume, statement});
                current = [];
            } else current.push(statement);
        }
        const effects = (list, allowTone) => statements({statements: list}, new Map(scope), true, allowTone);
        const active = handler.ready ? [`if (!${handler.ready}) return;`] : [];
        if (!segments.length) {
            return [functionCode(symbol, [...active,
                ...dispatch(callbackStatements({statements: current}, new Map(scope), true))])];
        }
        const entry = symbol + '_entry';
        const queue = symbol + '_queue';
        const code = [
            `static struct arcade_button_queue ${queue};`,
            `static void ${entry}(void);`,
            'static ' + functionCode(segments.at(-1).resume, [
                ...dispatch(effects(current, true)),
                `if (game_button_event_continue(&${queue})) ${entry}();`
            ])
        ];
        for (let index = segments.length - 1; index >= 0; index--) {
            const {current: preceding, resume, statement} = segments[index];
            code.push('static ' + functionCode(segments[index - 1]?.resume || entry, dispatch([
                ...effects(preceding, false), located(statement, suspensionCall(statement.expression, resume, scope))
            ])));
        }
        code.push(functionCode(symbol, [...active, `if (game_button_event_enter(&${queue})) ${entry}();`]));
        return code;
    };
    const lowerButton = event => {
        const symbol = 'arcade_' + event;
        const slots = handlers.get(event);
        if (!slots) return [functionCode(symbol, [])];
        if (nestedButtonEvents.has(event)) {
            const variants = slots.flatMap(({callbacks}) => callbacks);
            return [...variants.flatMap(handler => lowerControllerCallback(handler, `${symbol}_handler_${handler.active}`)),
                functionCode(symbol, variants.map(({active}) =>
                    `if (${symbol}_active == ${active}) { ${symbol}_handler_${active}(); return; }`))];
        }
        const latest = slots.at(-1).callbacks;
        if (!startupMaySuspend || (slots.length === 1 && latest.length === 1)) {
            return lowerControllerCallback(latest.at(-1), symbol);
        }
        const definitions = [], branches = [];
        for (const {callbacks} of [...slots].reverse()) {
            for (const handler of [...callbacks].reverse()) {
                const variant = symbol + '_handler_' + branches.length;
                definitions.push(...lowerControllerCallback({...handler, ready: null}, variant));
                branches.push(`if (${handler.ready}) { ${variant}(); return; }`);
            }
        }
        return [...definitions, functionCode(symbol, branches)];
    };
    const primaryEvents = [...BUTTONS.values()].flatMap(button => [button, button + '_released'])
        .filter(event => !['menu', 'menu_released'].includes(event) || handlers.has(event));
    const playerEvents = [...handlers.keys()].filter(event => event.startsWith('player'));
    const primaryRepeats = [...BUTTONS.values()].map(button => button + '_repeated')
        .filter(event => handlers.has(event));
    const controllerHandlers = [...primaryEvents, ...primaryRepeats, ...playerEvents].flatMap(lowerButton);
    const playerRows = [];
    for (let player = 1; player <= 4; player++) {
        const prefix = `player${player}_`;
        const fields = [];
        for (const [field, suffix] of [['pressed', ''], ['released', '_released'], ['repeated', '_repeated']]) {
            const buttonPrefix = player === 1 && field === 'repeated' ? '' : prefix;
            const events = [...CONTROLLER_BUTTONS.values()].filter(button => handlers.has(buttonPrefix + button + suffix));
            const entries = events.map(button => `[ARCADE_BUTTON_${button.toUpperCase()}] = arcade_${buttonPrefix + button + suffix}`);
            if (player === 1 && handlers.has('menu' + suffix)) {
                entries.push(`[ARCADE_BUTTON_MENU] = arcade_menu${suffix}`);
            }
            if (entries.length) fields.push(`.${field} = {${entries.join(', ')}}`);
        }
        if (player === 1 && handlers.has('any_button_repeated')) fields.push('.any_repeated = arcade_any_button_repeated');
        for (const event of ['connected', 'disconnected']) {
            if (handlers.has(prefix + event)) fields.push(`.${event} = arcade_${prefix + event}`);
        }
        if (fields.length) playerRows.push(`    [${player - 1}] = {${fields.join(', ')}}`);
    }
    const controllerTable = playerRows.length ? `{\n${playerRows.join(',\n')}\n}` : '{0}';
    const conflictingCallbackName = (key, sprite) =>
        callbackSprites.has(key) || globals.has(key) || (reserved.has(key) && !(sprite && sprites.has(key)));
    const clearCallbackSprites = () => {
        for (const key of callbackSprites.keys()) {
            if (!sprites.has(key)) reserved.delete(key);
        }
        callbackSprites.clear();
    };
    const spriteCallback = (definition, symbol, deferred = false, status = false, destroyed = false) => {
        const resumes = (deferred || destroyed) && containsOperation(definition.body, node =>
            isPause(node) || isPauseUntil(node) || isEntryPrompt(node) || isDialog(node) || blocksOnMusic(node) ||
            isWaitingDestroy(node) || nestedProcedureWait(node) || statusMayWait(node) || (tileWaits && maySuspendOnMotion(node)));
        const fiber = resumes ? {fields: [], steps: 0, musicUnderDialog: canResumeMusicUnderDialog([definition.body])} : null;
        const slots = deferred ? ['actor_0', 'actor_1'] : ['actor_0'];
        definition.parameters.forEach((parameter, index) => {
            const id = parameter.name;
            if (!ts.isIdentifier(id) || parameter.dotDotDotToken || parameter.questionToken ||
                parameter.initializer || parameter.modifiers || (parameter.type && name(parameter.type) !== (status ? 'StatusBarSprite' : 'Sprite')) ||
                conflictingCallbackName(id.text, true)) {
                refuse(parameter, 'Give each callback parameter a unique sprite name.');
            }
            reserved.add(id.text);
            callbackSprites.set(id.text, !resumes ? slots[index] :
                destroyed ? 'game_lifecycle_actor(fiber)' : `game_overlap_actor(fiber, ${index})`);
            if (status) statusCallbackNames.add(id.text);
        });
        inSpriteCallback = true;
        inDeferredOverlap = deferred || resumes;
        const effects = fiber ? statements(definition.body, new Map(globals), true, false, false, fiber) :
            callbackStatements(definition.body, new Map(globals));
        inDeferredOverlap = false;
        inSpriteCallback = false;
        clearCallbackSprites();
        statusCallbackNames.clear();
        const header = 'static void ' + symbol + '(' + slots.map(slot => 'unsigned ' + slot).join(', ') + ') ';
        if (!resumes) return [header + body(dispatch([...slots.map(slot => '(void)' + slot + ';'), ...effects]))];
        const size = fiber.fields.length ? `sizeof(struct ${symbol}_locals)` : 0;
        return [...fiberStep(fiber, symbol, effects),
            header + body([`game_start_${destroyed ? 'lifecycle' : 'overlap'}_script(${symbol}_step, ${size}, ${slots.join(', ')});`])];
    };
    const handlerMayWait = block => containsOperation(block, node => isPause(node) || isPauseUntil(node) || isEntryPrompt(node) || isDialog(node) ||
        isColorFadeWait(node) || blocksOnMusic(node) || isWaitingDestroy(node) || nestedProcedureWait(node) || statusMayWait(node));
    // A waiting handler holds the later handlers of its own browser event.
    const inputScript = (symbol, fiber, effects, parameters = []) => {
        const locals = `${symbol}_locals`, withLocals = fiber.fields.length > 0;
        return [...fiberStep(fiber, symbol, effects), 'static ' + functionCode(symbol, [
            ...parameters.filter(({field}) => !field).map(parameter => `(void)${parameter.symbol};`),
            ...(withLocals ? [`const struct ${locals} locals = {${parameters.filter(({field}) => field)
                .map(({field, symbol: value}) => `.${field} = ${value}`).join(', ') || '0'}};`] : []),
            `game_start_input_script(${symbol}_step, ${withLocals ? '&locals, sizeof locals' : 'NULL, 0'});`
        ], parameters)];
    };
    let inputHandlersWait = false;
    // A dialog or sound in a zero handler ends between frame slots.
    const statusHandlersWait = waitingStatusZero.some(({callback}) =>
        containsOperation(callback.body, node => isDialog(node) || blocksOnMusic(node)));
    const inputFiber = (callback, block) => {
        inputHandlersWait = true;
        if (tileWaits && containsOperation(block, maySuspendOnMotion)) {
            refuse(callback, 'Move sprites with waiting tile callbacks outside a waiting browser input callback.');
        }
        return {fields: [], steps: 0, musicUnderDialog: canResumeMusicUnderDialog([block])};
    };
    const keyboardHandlers = keyboardEvents.flatMap(({callback, symbol, procedure}) => {
        if (procedure) {
            const fiber = inputFiber(callback, procedure.definition.body);
            return inputScript(symbol, fiber, [inlineProcedure(procedure, [], [], fiber)]);
        }
        if (!handlerMayWait(callback.body)) {
            return ['static ' + functionCode(symbol, dispatch(callbackStatements(callback.body, new Map(globals))))];
        }
        const fiber = inputFiber(callback, callback.body);
        return inputScript(symbol, fiber, statements(callback.body, new Map(globals), true, false, false, fiber));
    });
    let hudHandlersWait = false;
    const hudHandlers = infoEvents.flatMap(({callback, symbol, scoreEvent}) => {
        const block = callback.body;
        // Score events run inside the score write. The other HUD events run inside the frame.
        if (scoreEvent || !handlerMayWait(block)) {
            return ['static ' + functionCode(symbol, dispatch(callbackStatements(block, new Map(globals))))];
        }
        if (tileWaits && containsOperation(block, maySuspendOnMotion)) {
            refuse(callback, 'Move sprites with waiting tile callbacks outside a waiting Arcade HUD callback.');
        }
        const fiber = {fields: [], steps: 0, musicUnderDialog: false};
        const effects = statements(block, new Map(globals), true, false, false, fiber);
        const locals = `${symbol}_state`, withLocals = fiber.fields.length > 0;
        hudHandlersWait = true;
        return [...fiberStep(fiber, symbol, effects), 'static ' + functionCode(symbol, [
            ...(withLocals ? [
                `static struct ${symbol}_locals ${locals};`,
                `${locals} = (struct ${symbol}_locals){0};`
            ] : []),
            `game_start_hud_script(${symbol}_step, ${withLocals ? '&' + locals : 'NULL'});`
        ])];
    });
    const compiledPointerHandlers = pointerHandlers.flatMap(({callback, symbol}) => {
        const scope = new Map(globals);
        const parameters = callback.parameters.map(parameter => values.parameter(parameter, scope, 'number', globals));
        const addUnused = list => {
            while (list.length < 3) list.push({type: 'number', symbol: 'unused_pointer_' + list.length});
            return list;
        };
        if (handlerMayWait(callback.body)) {
            const fiber = inputFiber(callback, callback.body);
            const values = addUnused(parameters.map(parameter => {
                const value = {type: 'number', symbol: 'pointer_' + parameter.symbol, field: parameter.symbol};
                persistFiberValue(fiber, parameter);
                return value;
            }));
            return inputScript(symbol, fiber, statements(callback.body, scope, true, false, false, fiber), values);
        }
        addUnused(parameters);
        return ['static ' + functionCode(symbol, dispatch([
            ...parameters.map(parameter => '(void)' + parameter.symbol + ';'),
            ...callbackStatements(callback.body, scope)
        ]), parameters)];
    });
    const statusHandlers = statusEvents.flatMap(({callback, symbol, waiting}) =>
        waiting ? [] : spriteCallback(callback, symbol, false, true));
    const overlapHandlers = overlaps.flatMap(({callback, symbol, registration}) => {
        if (registration && !startupMaySuspend) start.push(registration);
        return spriteCallback(callback, symbol, true);
    });
    const locationCallback = (handler, kind, prefix, slot, fiber = null) => {
        contact = {kind, prefix, spriteSlot: slot};
        for (const [index, parameter] of handler.callback.parameters.entries()) {
            const id = parameter.name;
            const type = index === 0 ? 'Sprite' : 'tiles.Location';
            if (!ts.isIdentifier(id) || parameter.dotDotDotToken || parameter.questionToken ||
                parameter.initializer || parameter.modifiers || (parameter.type && name(parameter.type) !== type) ||
                conflictingCallbackName(id.text, index === 0)) {
                refuse(parameter, `Give the ${kind} sprite and location distinct parameter names.`);
            }
            reserved.add(id.text);
            if (index === 0) callbackSprites.set(id.text, slot);
            else contact.name = id.text;
        }
        inSpriteCallback = true;
        const scope = new Map(globals);
        const effects = fiber ? statements(handler.callback.body, scope, true, false, false, fiber) :
            callbackStatements(handler.callback.body, scope);
        inSpriteCallback = false;
        if (contact.name) reserved.delete(contact.name);
        clearCallbackSprites();
        contact = null;
        return effects;
    };
    const contactHandlers = (handlers, kind, prefix) => handlers.flatMap(handler => {
        if (!startupMaySuspend) start.push(handler.registration);
        const {symbol} = handler;
        const [slot, column, row] = ['slot', 'column', 'row'].map(member => `${prefix}_${member}`);
        const header = `static void ${symbol}(unsigned ${slot}, int32_t ${column}, int32_t ${row})`;
        const block = handler.callback.body;
        if (kind !== 'tile overlap' ||
            !containsOperation(block, node => waitsInTileHandler(node) || nestedProcedureWait(node) ||
                (tileWaits && maySuspendOnMotion(node)))) {
            const effects = locationCallback(handler, kind, prefix, slot);
            return [header + ' ' + body(dispatch([
                `(void)${slot};`, `(void)${column};`, `(void)${row};`, ...effects
            ]))];
        }

        const fiber = {
            tile: true, symbol, predicates: [],
            fields: ['struct arcade_sprite_ref contact_sprite;', 'int32_t contact_column;', 'int32_t contact_row;'],
            spriteFields: ['contact_sprite'],
            steps: 0
        };
        const actor = 'game_resolve_contact_sprite(locals->contact_sprite, __FILE__, __LINE__)';
        const effects = locationCallback(handler, kind, 'locals->contact', actor, fiber);
        const locals = `${symbol}_locals`;
        return [
            ...fiberStep(fiber, symbol, effects),
            header + ' ' + body([
                `const struct ${locals} locals = {`,
                `    .contact_sprite = game_capture_sprite(${slot}), .contact_column = ${column}, .contact_row = ${row}`,
                '};',
                `game_start_tile_script(${symbol}_step, &locals, sizeof locals);`
            ])
        ];
    });
    const wallHandlers = contactHandlers(wallHits, 'wall', 'wall');
    const tileHandlers = contactHandlers(tileOverlaps, 'tile overlap', 'tile');
    const startupContinuationSafety = new Map();
    if (startupWaits.some(wait => wait.script)) {
        let safe = true;
        for (let index = programStatements.length - 1; index >= 0; index--) {
            const statement = programStatements[index];
            startupContinuationSafety.set(statement, safe);
            if (!ts.isFunctionDeclaration(statement) && !ts.isModuleDeclaration(statement)) {
                safe = safe && canResumeMusicUnderDialog([statement]);
            }
        }
    }
    const startup = startupWaits.map(({resume, next, beginScore, script}, index) => {
        const code = ['static ' + functionCode(resume, dispatch([
            ...(beginScore ? [beginScore] : []),
            ...start.slice(next, startupWaits[index + 1]?.next)
        ], true))];
        if (script) {
            const {symbol, statement, scope, binding, answers} = script;
            const continueUnderDialog = startupContinuationSafety.get(statement);
            const fiber = {fields: [], steps: 0, startup: true, symbol, predicates: [],
                musicUnderDialog: canResumeMusicUnderDialog([statement])};
            const effects = answers ? [askNestedPrompts(statement, scope, fiber, answers) +
                located(statement, `${binding.symbol} = ${binding.initializer};`)] : binding ? [located(statement, waitingValueEffect(
                waitingValueCall(statement.declarationList.declarations[0].initializer), scope, fiber, binding))] :
                statements({statements: [statement]}, scope, true, false, false, fiber);
            const locals = `${symbol}_locals`;
            code.push(...fiberStep(fiber, symbol, effects), 'static ' + functionCode(symbol + '_start', [
                ...(fiber.fields.length ? [
                    `static struct ${locals} locals;`,
                    `locals = (struct ${locals}){0};`
                ] : []),
                `game_start_startup_script(${symbol}_step, ${fiber.fields.length ? '&locals' : 'NULL'}, ${resume}, ${continueUnderDialog});`
            ]));
        }
        return code;
    }).reverse().flat();
    const lifecycleHandlers = [], timerDeclarations = [], timerCode = [];
    const compiledHandlers = new Map();
    const compiledTimers = new Set();
    // Lowering one callback may discover another registration.
    const backgroundEntries = backgroundFibers.values();
    for (let nextLifecycle = 0, nextBackground = 0;;) {
        if (nextBackground < backgroundFibers.size) {
            lowerBackground(backgroundEntries.next().value);
            nextBackground++;
            continue;
        }
        if (nextLifecycle < spriteEvents.length) {
            const {callback, symbol, destroyed} = spriteEvents[nextLifecycle++];
            lifecycleHandlers.push(...spriteCallback(callback, symbol, false, false, destroyed && destroyWaits));
            continue;
        }
        const interval = [...frameRegistrations.values()].find(entry => entry.emitted && !frameBranches.has(entry.site));
        if (interval) {
            frameBranches.set(interval.site, lowerFrameBranch(interval));
            continue;
        }
        const timer = [...timerCallbacks.values()].find(candidate => !compiledTimers.has(candidate));
        if (!timer) {
            const handler = [...inlineHandlers.values()].find(candidate => !compiledHandlers.has(candidate.symbol));
            if (!handler) break;
            const scope = new Map(globals);
            const params = handler.definition.parameters.map(param => values.parameter(param, scope, 'number', globals));
            const lines = procedureStatements(handler, scope);
            compiledHandlers.set(handler.symbol, 'static ' + functionCode(handler.symbol, [
                ...params.map(param => `(void)${param.symbol};`), ...lines, ...cleanup(lines)
            ], params));
            continue;
        }
        compiledTimers.add(timer);
        const {callback, method, symbol} = timer;
        const fiber = {fields: [], steps: 0, musicUnderDialog: true};
        if (method === 'timeout' || timer.captures) {
            const scope = new Map(globals);
            const context = symbol + '_capture';
            const captures = timer.captures.map(({name: id, type}, index) => {
                const sprite = type === SPRITE_REFERENCE;
                const field = (sprite ? 'sprite_' : 'location_') + index;
                scope.set(id, {name: id, type, symbol: 'capture->' + field, mutable: false});
                return {field, sprite, declaration: `struct ${sprite ? 'arcade_sprite_ref' : 'arcade_tile_location'} ${field}`};
            });
            const sprites = captures.filter(({sprite}) => sprite);
            const setup = captures.length ?
                [`const struct ${context} *capture = game_fiber_callback_locals(fiber);`] : [];
            const effects = statements(callback.body, scope, true, false, false, fiber);
            const size = fiber.fields.length ? `sizeof(struct ${symbol}_locals)` : '0';
            const timeout = method === 'timeout';
            const params = [`${timeout ? 'double' : 'int32_t'} delay`, ...captures.map(({declaration}) => declaration)].join(', ');
            const schedule = timeout ? 'game_schedule_timeout' : 'game_schedule_captured_timer';
            timerDeclarations.push(`static void ${symbol}_schedule(${params});`);
            const captureDefinitions = captures.length ? [
                `struct ${context} ${body(captures.map(({declaration}) => declaration + ';'))};`,
                ...(sprites.length ? [`static const size_t ${context}_offsets[] = {${sprites.map(({field}) => `offsetof(struct ${context}, ${field})`).join(', ')}};`] : []),
                `static const struct arcade_callback_roots ${context}_roots = {${sprites.length ?
                    `.sprite_offsets = ${context}_offsets, .sprite_count = ${sprites.length}` : '0'}};`
            ] : [];
            timerCode.push(...captureDefinitions, ...fiberStep(fiber, symbol, effects, setup),
                `static void ${symbol}_schedule(${params}) ${body([
                    ...(captures.length ? [`struct ${context} capture = {${captures.map(({field}) => field).join(', ')}};`] : []),
                    `${schedule}(${symbol}_step, ${size}, delay, ${captures.length ?
                        `&capture, sizeof(capture), &${context}_roots` : 'NULL, 0, NULL'});`
                ])}`);
            continue;
        }
        const effects = statements(callback.body, new Map(globals), true, false, false, fiber);
        const debounce = method === 'debounce';
        const params = debounce ? 'int32_t delay, struct arcade_timer_key *key' : 'int32_t delay';
        const size = fiber.fields.length ? 'sizeof(struct ' + symbol + '_locals)' : '0';
        const schedule = debounce ? 'game_schedule_debounce' : 'game_schedule_timer';
        timerDeclarations.push(`static void ${symbol}_schedule(${params});`);
        timerCode.push(...fiberStep(fiber, symbol, effects), `static void ${symbol}_schedule(${params}) ${body([
            `${schedule}(${symbol}_step, ${size}, delay${debounce ? ', key' : ''});`
        ])}`);
    }
    const frameCode = generatedFrame();
    const lifecycleDeclarations = spriteEvents.map(({symbol}) => `static void ${symbol}(unsigned);`);
    function renderStatement (node, scope) {
        const readOnly = expression => {
            if (containsOperation(expression, child => ts.isCallExpression(child) &&
                browserKey(name(child.expression), 'isPressed', scope, child) === null &&
                !(ts.isPropertyAccessExpression(child.parent) && child.parent.expression === child && isSceneCamera(child.parent, scope)) ||
                values.isUpdate(child) || ts.isBinaryExpression(child) &&
                child.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                child.operatorToken.kind <= ts.SyntaxKind.LastAssignment)) {
                refuse(expression, 'Use side-effect-free Arcade paint expressions.');
            }
        };
        if (ts.isBlock(node)) return body(node.statements.map(statement => renderStatement(statement, scope)));
        if (ts.isIfStatement(node)) {
            readOnly(node.expression);
            const test = booleanCondition(node.expression, scope);
            return `if (${test}) ${body([renderStatement(node.thenStatement, scope)])}` +
                (node.elseStatement ? ` else ${body([renderStatement(node.elseStatement, scope)])}` : '');
        }
        if (!ts.isExpressionStatement(node) || !ts.isCallExpression(node.expression)) {
            refuse(node, 'Draw with screen.fill, screen.fillRect, screen.mapRect or screen.print inside an Arcade paint callback.');
        }
        const form = node.expression;
        const api = paintTarget && name(form.expression).startsWith(paintTarget + '.') ?
            'screen' + name(form.expression).slice(paintTarget.length) : name(form.expression);
        const procedure = functions.get(procedureId(form));
        if (procedure?.paints) {
            for (const operand of form.arguments) readOnly(operand);
            const {nodes, args} = procedureArguments(form, procedure, scope);
            return located(node, invokeProcedure(form, procedure, nodes, args, true) + ';');
        }
        if (procedure && assignsOnlyScalars(procedure)) {
            const {nodes, args} = procedureArguments(form, procedure, scope);
            return located(node, invokeProcedure(form, procedure, nodes, args, true) + ';');
        }
        if (scope.has('screen')) refuse(form, 'Draw with the Arcade compositor screen in an Arcade paint callback.');
        for (const operand of form.arguments) readOnly(operand);
        return located(node, screenDrawing(form, api, scope, 'target'));
    }
    const renderDefinitions = renderCallbacks.map(({symbol, callback, capture}) => {
        const scope = new Map(globals);
        const setup = ['(void)target;', '(void)captured;'];
        if (capture) {
            setup.push(`struct ${capture.type} *capture = captured;`);
            installCapturedBindings(scope, capture, 'capture');
        }
        paintTarget = callback.parameters.length ? name(callback.parameters[0].name) : null;
        const usesLocals = containsOperation(callback.body, node => ts.isVariableStatement(node) || isLoop(node) ||
            ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken);
        let render;
        emittingPaintHelper = usesLocals;
        try {
            if (usesLocals) {
                const effects = callbackStatements(callback.body, scope);
                render = body([...effects, ...cleanup(effects)]);
            } else render = renderStatement(callback.body, scope);
        } finally {
            emittingPaintHelper = false;
        }
        paintTarget = null;
        const usesHelper = usesLocals || containsOperation(callback.body, node =>
            ts.isCallExpression(node) && functions.get(procedureId(node))?.paints);
        if (usesHelper) return `static void ${symbol}(void *target, void *captured) ${body([
            ...setup, ...beginLoopBudget(), render, restoreLoopBudget
        ])}`;
        return `static void ${symbol}(void *target, void *captured) ${body([...setup, render])}`;
    });
    const glyphs = emitDialogGlyphs(dialogCodes);
    const registerGlyphs = glyphs ?
        ['game_set_dialog_glyphs(arcade_dialog_glyphs, sizeof(arcade_dialog_glyphs) / sizeof(*arcade_dialog_glyphs));'] : [];
    const trackSpriteBindings = spriteBindingRoots.length ?
        [`static const struct arcade_sprite_ref *const sprite_bindings[] = {${spriteBindingRoots.join(', ')}};`,
            `game_track_sprite_bindings(sprite_bindings, ${spriteBindingRoots.length});`] : [];
    const imageRoots = [...namespaceImageRoots,
        ...[...globals.values()].filter(value => value.type === IMAGE_REFERENCE).map(value => value.symbol),
        ...sourceImageBindings.values()];
    const trackImageBindings = imageRoots.length ? [
        `static const struct arcade_image *const *const image_bindings[] = {${imageRoots.map(symbol => '&' + symbol).join(', ')}};`,
        `game_track_image_bindings(image_bindings, ${imageRoots.length});`
    ] : [];
    const listRoots = [...namespaceListRoots,
        ...[...globals.values()].filter(value => usesListStorage(value.type)).map(value => value.symbol)];
    const trackLists = listRoots.length ? [
        `static struct arcade_list *const *const lists[] = {${listRoots.map(symbol => '&' + symbol).join(', ')}};`,
        `game_track_lists(lists, ${listRoots.length});`
    ] : [];
    const finishDefaults = authoredFinish || hasImplicitFinish(file) ? music.finishDefaults(file) : [];
    startup.push(functionCode('arcade_start', dispatch([
        'arcade_startup_loop_budget = ARCADE_STARTUP_LOOP_LIMIT;',
        ...(projectPalette ? ['game_install_project_palette((const uint32_t[16]){' +
            projectPalette.map(color => '0x' + color.slice(1)).join(', ') + '});'] : []),
        ...[...browserKeysUsed].map(key => 'game_enable_browser_key(' + key + ');'),
        ...trackSpriteBindings, ...trackImageBindings, ...trackLists,
        ...[...namedColorPaletteBindings.values()].map(({symbol, value}) =>
            `${symbol} = game_create_palette(${value}, true);`),
        ...registerGlyphs, ...finishDefaults, ...start.slice(0, startupWaits[0]?.next)
    ], true)));
    const hasEntryPoint = Boolean(start.length > inertNamespaceStores || handlers.size ||
        overlaps.length || wallHits.length || tileOverlaps.length || statusEvents.length || infoEvents.length || pointerHandlers.length || keyboardEvents.length);
    // A handler may replace its slot. Dispatching another handler could re-enter a
    // procedure while its generated argument temporaries are still live.
    const handlerDispatchers = new Set([...functions.values()].filter(procedure => procedure.dispatchesHandler));
    for (const id of procedureEffect.keys()) {
        const procedure = functions.get(id);
        procedure.dispatchesHandler ||= [...reachableProcedures(id)].some(callee => handlerDispatchers.has(functions.get(callee)));
    }
    const rejectNestedHandlerDispatch = procedure => {
        if (procedure.dispatchesHandler) refuse(procedure.definition, 'An Arcade namespace handler cannot dispatch another handler.');
    };
    for (const procedure of namedHandlerTargets) rejectNestedHandlerDispatch(procedure);
    for (const handler of inlineHandlers.values()) {
        handler.dispatchesHandler ||= containsOperation(handler.definition.body, node =>
            ts.isCallExpression(node) && functions.get(procedureId(node))?.dispatchesHandler);
        rejectNestedHandlerDispatch(handler);
    }
    if (drawsOutsidePaint && hudHandlersWait) {
        refuse(drawsOutsidePaint, 'Draw to the Arcade screen inside game.onPaint or game.onShade while an info callback waits.');
    }
    const handlerParameters = arity => Array(arity).fill('int32_t').join(', ');
    const handlerDeclarations = [
        ...handlerSlots.filter(slot => slot.used).map(slot => `static ${slot.type} ${slot.symbol};`),
        ...[...inlineHandlers.values()].map(({symbol, arity}) => `static void ${symbol}(${handlerParameters(arity)});`)
    ];
    const handlerTypes = [...values.handlerTypes].map(([type, arity]) =>
        `typedef void (*${type})(${handlerParameters(arity)});`);
    const nestedDeclarations = [
        ...[...nestedButtonEvents.keys()].map(event => `static unsigned arcade_${event}_active;`),
        ...[...nestedRegistrations.values()].filter(({button}) => !button)
            .map(({symbol}) => `static void ${symbol}(unsigned, unsigned);`)
    ];
    const declarations = ['#include "host.h"\n#include "values.h"', ...handlerTypes, `const char arcade_score_id[65] = "${scoreId}";`,
        `const bool arcade_hud_handlers_wait = ${hudHandlersWait};`,
        `const bool arcade_destroyed_handlers_wait = ${destroyWaits};`,
        `const bool arcade_exact_schedule = ${framesPause || tileHandlersPause || inputHandlersWait ||
            statusHandlersWait || destroyWaits};`,
        ...(glyphs ? [glyphs] : []), ...mapDefinitions.filter(map => map.used).flatMap(map => map.declarations),
        ...[...worldmapLists.values()].map(({symbol}) => `static struct arcade_worldmap_list ${symbol};`),
        ...worldmapInitializers, ...[...emittedImages.values()].flatMap(image => image.declarations),
        ...[...sourceImageBindings.values()].map(symbol => `static const struct arcade_image *${symbol};`),
        ...(createsKindInline ? [`static int32_t arcade_next_sprite_kind = ${nextKind};`] : []),
        ...animationFrames, ...movementPaths, ...music.declarations, ...registrationFlags, ...nestedDeclarations, ...intervalDeclarations,
        ...listQueries.map(filter => filter.prototype),
        ...renderCallbacks.map(({symbol}) => `static void ${symbol}(void *, void *);`),
        'static unsigned *arcade_loop_budget, arcade_startup_loop_budget;'
    ];
    const definitions = [
        ...spriteBindings, ...declared, ...namespaceStates, ...handlerDeclarations, ...lifecycleDeclarations,
        ...[...actionAnimations.values()].map(({symbol}) => 'static unsigned ' + symbol + ' = ' + nullActionAnimation + ';'),
        ...timerDeclarations, ...backgroundDeclarations, ...procedureSignatures, ...procedures, ...listQueries.map(filter => filter.definition), ...compiledHandlers.values(), ...hudHandlers, ...keyboardHandlers, ...compiledPointerHandlers,
        ...lifecycleHandlers, ...statusHandlers, ...overlapHandlers, ...wallHandlers, ...tileHandlers,
        ...generatedBackground, ...startupPredicates, ...renderDefinitions, ...startup, ...frameCode, ...timerCode, ...controllerHandlers,
        `const struct arcade_player_input arcade_player_inputs[ARCADE_PLAYERS] = ${controllerTable};`
    ].join('\n\n');
    // Operand inspection can reserve a temporary while deciding how to
    // lower an expression. Declare only the temporaries used by emitted C.
    const referenced = new Set(definitions.match(/\barcade_argument_\d+\b/g));
    const temporaries = sequenceSlots.filter(({slot, automatic}) => referenced.has(slot) && !automatic)
        .map(({declaration}) => `static ${declaration};`);
    const code = [...declarations, ...temporaries, definitions].join('\n\n') + '\n';
    return {code, hasEntryPoint};
}
