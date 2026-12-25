// SPDX-License-Identifier: BSD-3-Clause
// Names, limits and host constants of the pinned Arcade SDK that the lowerer looks up.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {BUFFER_REFERENCE, LIST_ELEMENTS, PALETTE_REFERENCE} from './lower-values.mjs';

const requireGui = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url));
const ts = requireGui('typescript');

export const hostHeader = readFileSync(new URL('./host.h', import.meta.url), 'utf8');
export const maxTileOverlapHandlers = Number(hostHeader.match(/^#define ARCADE_MAX_TILE_OVERLAP_HANDLERS (\d+)$/m)[1]);
export const maxWorldMaps = Number(hostHeader.match(/^#define ARCADE_MAX_WORLD_MAPS (\d+)$/m)[1]);
export const fixedSpriteCapacity = Number(hostHeader.match(/\bARCADE_NAMED_SPRITES = (\d+)/)[1]);

// The pinned sevenseg SDK module only constructs segment tables at import time.
export const SEVENSEG_SDK_IDENTIFIERS = new Set([
    'sevenseg', 'SevenSegDigit', 'DigitCounter', 'DigitRadix', 'SegmentCharacter', 'SegmentScale', 'SegmentStyle'
]);

// Exported controller members in the pinned MakeCode Arcade target bundle.
export const SDK_CONTROLLER_MEMBERS = new Set([
    'A', 'B', 'Button', 'ButtonEventHandlerState', 'ButtonHandler', 'ControlledSprite',
    'Controller', 'ControllerSceneState', 'CustomGestureHandler', '__update', '_moveSprites',
    '_player1', '_setUserEventsEnabled', 'acceleration', 'anyButton', 'configureRepeatEventDefaults',
    'crankPosition', 'down', 'dx', 'dy', 'left', 'lightLevel', 'menu', 'moveSprite',
    'onCustomGesture', 'onGesture', 'onLightConditionChanged', 'pauseUntilAnyButtonIsPressed',
    'player1', 'player2', 'player3', 'player4', 'players', 'right', 'sceneState', 'serialize',
    'setCrankPins', 'setRepeatDefault', 'startLightAnimation', 'startLightPulse', 'temperature',
    'up', 'vibrate'
]);

export const PAUSE_CALLS = new Set(['pause', 'basic.pause', 'loops.pause', 'game.waitAnyButton']);
export const FOREVER_CALLS = new Set(['forever', 'basic.forever', 'game.forever']);
export const BUTTONS = new Map(
    [...['left', 'right', 'A', 'up', 'down', 'B'].map(button => ['controller.' + button, button.toLowerCase()]),
        ['controller.menu', 'menu'], ['controller.anyButton', 'any_button']]
);

export const CONTROLLER_BUTTONS = new Map([
    ['Left', 'left'], ['Right', 'right'], ['Up', 'up'], ['Down', 'down'], ['A', 'a'], ['B', 'b']
]);

export function buttonTarget (path) {
    if (BUTTONS.has(path)) return {player: 1, button: BUTTONS.get(path)};
    const match = /^controller\.player([1-4])\.(left|right|up|down|A|B)$/.exec(path);
    return match && {player: Number(match[1]), button: match[2].toLowerCase()};
}

export const SCALE_AXES = new Map([
    ['ScaleDirection.Vertically', 1], ['ScaleDirection.Horizontally', 2], ['ScaleDirection.Uniformly', 3]
]);
export const SCALE_ANCHORS = new Map([
    ['ScaleAnchor.Middle', 0], ['ScaleAnchor.Top', 1], ['ScaleAnchor.Left', 2], ['ScaleAnchor.Right', 4],
    ['ScaleAnchor.Bottom', 8], ['ScaleAnchor.TopLeft', 3], ['ScaleAnchor.TopRight', 5],
    ['ScaleAnchor.BottomLeft', 10], ['ScaleAnchor.BottomRight', 12]
]);
export const SCALE_PROPERTIES = new Map([['sx', 2], ['sy', 1], ['scale', 3]]);
export const SCALE_CALLS = new Map([
    ['scaling.scaleToPercent', ['ARCADE_SCALE_TO', 100]],
    ['scaling.scaleByPercent', ['ARCADE_SCALE_BY', 100]],
    ['scaling.scaleToPixels', ['ARCADE_SCALE_TO_PIXELS', 1]],
    ['scaling.scaleByPixels', ['ARCADE_SCALE_BY_PIXELS', 1]]
]);

export const SCROLL_PARAMETERS = new Map([
    ['scroller.scrollBackgroundWithSpeed', ['ARCADE_SCROLL_SPEED', 2, 0]],
    ['scroller.setCameraScrollingMultipliers', ['ARCADE_SCROLL_MULTIPLIERS', 0, 1]],
    ['scroller.setBackgroundScrollOffset', ['ARCADE_SCROLL_OFFSET', 2, 0]]
]);
export const SCROLL_DIRECTIONS = new Map([
    ['scroller.CameraScrollMode.OnlyHorizontal', 'ARCADE_SCROLL_HORIZONTAL'],
    ['scroller.CameraScrollMode.OnlyVertical', 'ARCADE_SCROLL_VERTICAL'],
    ['scroller.CameraScrollMode.BothDirections', 'ARCADE_SCROLL_BOTH']
]);
export const SCROLL_OFFSETS = new Map([['scroller.getBackgroundXOffset', 'true'], ['scroller.getBackgroundYOffset', 'false']]);

export const BUFFER_CONSTRUCTORS = new Set(['pins.createBuffer', 'control.createBuffer']);
export const usesListStorage = type => type === BUFFER_REFERENCE || type === PALETTE_REFERENCE || LIST_ELEMENTS.has(type);

export const CENTER_ROUNDING = new Map([
    ['Math.floor', 'ARCADE_FLOOR'], ['Math.ceil', 'ARCADE_CEIL'], ['Math.round', 'ARCADE_ROUND'],
    ['Math.trunc', 'ARCADE_TRUNC']
]);

export const EDGES = new Map([
    ['left', 'ARCADE_EDGE_LEFT'], ['right', 'ARCADE_EDGE_RIGHT'],
    ['top', 'ARCADE_EDGE_TOP'], ['bottom', 'ARCADE_EDGE_BOTTOM']
]);
export const TILE_OFFSETS = new Map([
    ['TileDirection.Left', [-1, 0]], ['TileDirection.Right', [1, 0]], ['TileDirection.Top', [0, -1]],
    ['TileDirection.Bottom', [0, 1]], ['TileDirection.Center', [0, 0]]
]);
export const BEAT_FRACTIONS = new Map([
    ['Whole', [1, 1]], ['Half', [1, 2]], ['Quarter', [1, 4]], ['Eighth', [1, 8]],
    ['Sixteenth', [1, 16]], ['Double', [2, 1]], ['Breve', [4, 1]], ['Triplet', [1, 3]]
]);
export const COORDINATES = new Set(['x', 'y', 'left', 'right', 'top', 'bottom', 'vx', 'vy']);
export const MOTION_RATES = new Set(['ax', 'ay', 'fx', 'fy']);
export const COORDINATE_ARITHMETIC = new Set(['+', '-', '*', '/', '%', '**']);
export const ASSIGN_MODE = new Map([
    [ts.SyntaxKind.EqualsToken, 0], [ts.SyntaxKind.PlusEqualsToken, 1], [ts.SyntaxKind.MinusEqualsToken, -1]
]);
export const INTEGER_MATH = new Map([
    ['Math.abs', ['arcade_abs', 1, true]],
    ['Math.clamp', ['arcade_clamp', 3, false]],
    ['Math.idiv', ['arcade_idiv', 2, false]],
    ['Math.sign', ['arcade_sign', 1, false]],
    ['Math.min', ['arcade_min', 2, false]],
    ['Math.max', ['arcade_max', 2, false]]
]);

export const RANDOM_CALLS = new Set(['randint', 'Math.random', 'Math.randomRange', 'Math.percentChance', 'tiles.getRandomTileByType', 'tiles.placeOnRandomTile']);

export const INFO_VALUE_CALLS = new Map([
    ['info.score', ['game_info_value', 'SCORE', 'number']], ['info.life', ['game_info_value', 'LIFE', 'number']],
    ['info.hasScore', ['game_info_has', 'SCORE', 'boolean']], ['info.hasLife', ['game_info_has', 'LIFE', 'boolean']]
]);
export const INFO_VALUE_WRITES = new Map([
    ['info.setScore', ['SCORE', false]], ['info.changeScoreBy', ['SCORE', true]],
    ['info.setLife', ['LIFE', false]], ['info.changeLifeBy', ['LIFE', true]]
]);

export const COUNTDOWN_COMPARISONS = new Map([
    ['<', '<'], ['<=', '<='], ['>', '>'], ['>=', '>='],
    ['==', '=='], ['===', '=='], ['!=', '!='], ['!==', '!=']
]);

export const SPRITE_KINDS = new Map([
    ['SpriteKind.Player', 1000], ['SpriteKind.Projectile', 1], ['SpriteKind.Food', 1001], ['SpriteKind.Enemy', 1002]
]);
export const SYNCHRONOUS_SPRITE_EVENTS = new Set(['scene.onHitWall', 'sprites.onCreated', 'sprites.onDestroyed',
    'statusbars.onZero', 'statusbars.onStatusReached']);
export const NAMED_HANDLER_EVENTS = new Set(['sprites.onOverlap', 'scene.onOverlapTile', ...SYNCHRONOUS_SPRITE_EVENTS]);
export const SPRITE_CREATORS = new Set([
    'sprites.create', 'sprites.createProjectile', 'sprites.createProjectileFromSide', 'sprites.createProjectileFromSprite', 'statusbars.create', 'textsprite.create'
]);
export const TEXT_SPRITE_METHODS = new Set(['setText', 'setMaxFontHeight', 'setIcon', 'setOutline', 'setBorder']);
export const MAX_SPRITE_IMAGE = Number(hostHeader.match(/\bARCADE_MAX_SPRITE_IMAGE = (\d+)/)[1]);
export const MAX_ANIMATION_FRAME = MAX_SPRITE_IMAGE;
// Pinned img templates also accept the palette characters of older editors.
export const OLDER_PALETTE = new Map(Object.entries({'#': 1, T: 2, t: 3, N: 4, n: 5, G: 6, g: 7, R: 10, P: 11, p: 12, O: 13, Y: 14, W: 15}));
export const MAX_ACTION_ANIMATIONS = 32;

export const IMAGE_COPIES = new Map([
    ['clone', image => `game_clone_image(${image}`],
    ['doubled', image => `game_double_image(${image}, true, true`],
    ['doubledX', image => `game_double_image(${image}, true, false`],
    ['doubledY', image => `game_double_image(${image}, false, true`]
]);

export const SPRITE_FLAGS = new Map([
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

export const LAYER_ALIGNMENTS = new Map([
    ['BackgroundAlignment.Left', 'ARCADE_ALIGN_LEFT'], ['BackgroundAlignment.Right', 'ARCADE_ALIGN_RIGHT'],
    ['BackgroundAlignment.Top', 'ARCADE_ALIGN_TOP'], ['BackgroundAlignment.Bottom', 'ARCADE_ALIGN_BOTTOM'],
    ['BackgroundAlignment.Center', 'ARCADE_ALIGN_CENTER']
]);
