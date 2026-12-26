// SPDX-License-Identifier: BSD-3-Clause
import {readFile, realpath} from 'node:fs/promises';
import {dirname, isAbsolute, join, relative, sep} from 'node:path';
import {createRequire} from 'node:module';
import {createAssetKindLookup} from '../../../overlay/scratch-gui/src/lib/bw-makecode/asset-kind-lookup.js';
import {parseAnimationJres} from '../../../overlay/scratch-gui/src/lib/bw-makecode/arcade-animation-assets.js';
import {ANIMATION_JRES_MIME} from '../../../overlay/scratch-gui/src/lib/bw-makecode/animation-jres.js';
import {ARCADE_PALETTE, decodeMkcdImage} from '../../../overlay/scratch-gui/src/lib/bw-makecode/arcade-assets.js';
import {BUILTIN_IMAGES} from '../../../overlay/scratch-gui/src/lib/bw-makecode/arcade-builtin-images.js';
import {projectDependencies} from '../../../overlay/scratch-gui/src/lib/bw-makecode/extension-fetch.js';
import {parseTileAssetEntries} from '../../../overlay/scratch-gui/src/lib/bw-makecode/tile-assets.js';
import {createFixedImageResourceMaterializer} from '../../../overlay/scratch-gui/src/lib/bw-makecode/fixed-jres-images.js';
import {EXTENSION_DIRECTORY, isArcadeIgnoredPackage, isArcadeSourceExtension, lockedExtensionOptions, resolveArcadeExtensions} from './extensions.mjs';
import {toImgLiteral} from '../../../overlay/scratch-gui/src/lib/bw-makecode/pixel-image.js';

const requireGui = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url));
const ts = requireGui('typescript');

const SOURCE = /^(?:(?!pxt_modules\/)[A-Za-z0-9_][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_][A-Za-z0-9_.-]*\.ts$/;
const pythonLocation = Symbol('pythonLocation');
const legacyGallerySources = Symbol('legacyGallerySources');
const authoredManifest = Symbol('authoredManifest');
const isExtensionFile = name => name.startsWith(EXTENSION_DIRECTORY);
const PYTHON_SOURCE = /^[A-Za-z0-9][A-Za-z0-9_.-]*\.py$/;
const COMPANION = /\.g\.ts$/;
const GALLERY = /^[A-Za-z0-9][A-Za-z0-9_.-]*\.jres$/;
const GENERATED_GALLERY = /\.g\.jres$/;
const FIXED_IMAGE_FACTORY = /image\s*\.\s*ofBuffer\s*\(\s*hex``\s*\)/g;
const BUILTIN_DEPENDENCIES = new Set(['device', 'color', 'animation', 'controller', 'multiplayer', 'color-coded-tilemap', 'sprite-scaling', 'browser-events', 'darts']);
export const ARCADE_TIMERS_SPEC = 'github:microsoft/arcade-timers#v1.1.0';
export const ARCADE_TILEMAPS_SPEC = 'github:microsoft/pxt-tilemaps#v1.12.0';
export const isArcadeTilemapsDependency = (name, spec) => (name === 'tilemaps' || name === 'pxt-tilemaps') &&
    (spec === ARCADE_TILEMAPS_SPEC || spec === 'github:microsoft/pxt-tilemaps' || spec === 'github:microsoft/pxt-tilemaps/');
export const ARCADE_BACKGROUND_SCROLL_SPEC = 'github:microsoft/arcade-background-scroll#v0.1.2';
const BACKGROUND_SCROLL_ALIAS = 'github:microsoft/arcade-background-scroll/';
export const isArcadeBackgroundScrollDependency = spec =>
    spec === ARCADE_BACKGROUND_SCROLL_SPEC || spec === BACKGROUND_SCROLL_ALIAS;
export const ARCADE_TEXT_SPEC = 'github:microsoft/arcade-text#v1.3.0';
export const ARCADE_COLOR_SPEC = 'github:jwunderl/pxt-color#v0.2.3';
export const ARCADE_COLOR_V013_SPEC = 'github:jwunderl/pxt-color#v0.1.3';
export const ARCADE_COLOR_V021_SPEC = 'github:jwunderl/pxt-color#v0.2.1';
export const isArcadeColorDependency = spec =>
    spec === ARCADE_COLOR_SPEC || spec === ARCADE_COLOR_V013_SPEC || spec === ARCADE_COLOR_V021_SPEC;
export const ARCADE_SPRITE_UTIL_SPEC = 'github:jwunderl/arcade-sprite-util#v0.4.1';
export const ARCADE_SPRITE_UTIL_LEGACY_SPECS = [
    'github:jwunderl/arcade-sprite-util#v0.2.0',
    'github:jwunderl/arcade-sprite-util#v0.2.4'
];
export const isArcadeSpriteUtilDependency = spec =>
    spec === ARCADE_SPRITE_UTIL_SPEC || ARCADE_SPRITE_UTIL_LEGACY_SPECS.includes(spec);
export const ARCADE_SPRITE_DATA_SPEC = 'github:microsoft/arcade-sprite-data#v0.2.1';
export const ARCADE_SPRITE_DATA_LEGACY_SPEC = 'github:microsoft/arcade-sprite-data#v0.1.0';
export const isArcadeSpriteDataDependency = spec =>
    spec === ARCADE_SPRITE_DATA_SPEC || spec === ARCADE_SPRITE_DATA_LEGACY_SPEC;
const LEGACY_STATUS_BAR_VERSIONS = new Set(['v0.2.10', '6177e118b46167166c62804308b1d6336266a17f']);
const statusBarVersion = spec => /^github:jwunderl\/pxt-status-bar#(.+)$/i.exec(spec)?.[1];
export const usesLegacyArcadeStatusBar = spec => LEGACY_STATUS_BAR_VERSIONS.has(statusBarVersion(spec));
const STATUS_BAR_VERSIONS = new Set([...LEGACY_STATUS_BAR_VERSIONS, 'v0.4.1', 'v0.4.2',
    'efcd376357ae7215e65616a11283e03bceaa7fa2', '917b24b4a9b61b581734b2d44cd418f211a55586']);
export const isArcadeHostDependency = (name, version) => {
    if (BUILTIN_DEPENDENCIES.has(name) || name === 'sevenseg') return version === '*';
    if (name === 'Color Fading') return isArcadeColorDependency(version);
    if (name === 'Timers') return version === ARCADE_TIMERS_SPEC;
    if (isArcadeTilemapsDependency(name, version)) return true;
    if (name === 'arcade-text') return version === ARCADE_TEXT_SPEC;
    if (name === 'arcade-sprite-data') return isArcadeSpriteDataDependency(version);
    if (name === 'arcade-sprite-util') return isArcadeSpriteUtilDependency(version);
    if (name === 'arcade-background-scroll') return isArcadeBackgroundScrollDependency(version);
    if (name !== 'pxt-status-bar' || typeof version !== 'string') return false;
    return STATUS_BAR_VERSIONS.has(statusBarVersion(version));
};
const PROJECT_METADATA = new Set(['pxt.json', 'main.blocks', 'assets.json', 'tsconfig.json', 'tutorial-info-cache.json', '_history']);
const MARKDOWN = /^(?:[A-Za-z0-9_][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_][A-Za-z0-9_.-]*\.md$/;

function readRecord (text, filename) {
    let record;
    try {
        record = JSON.parse(text);
    } catch (error) {
        throw new Error(`${filename}: ${error.message}`, {cause: error});
    }
    if (!record || typeof record !== 'object' || Array.isArray(record)) {
        throw new Error(`${filename}: Expected a JSON object.`);
    }
    return record;
}

const EMPTY_FACTORY = /^helpers\._registerFactory\(\s*"(?:song|json)"\s*,\s*function\s*\(\s*name\s*:\s*string\s*\)\s*\{\s*switch\s*\(\s*helpers\.stringTrim\(name\)\s*\)\s*\{\s*\}\s*return\s+null\s*;\s*\}\s*\)\s*;?$/;
const EMPTY_IMAGE_FACTORY = new RegExp(EMPTY_FACTORY.source.replace('song|json', 'song|json|animation'));
const TILE_FACTORY = /^helpers\._registerFactory\(\s*"tile"\s*,/;

function omitGeneratedFactories (source, pattern, namespace) {
    const file = ts.createSourceFile('generated.ts', source, ts.ScriptTarget.Latest, true);
    if (file.parseDiagnostics.length) return source;
    const spans = [];
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body) ||
            namespace && statement.name.getText(file) !== namespace) continue;
        for (const member of statement.body.statements) {
            if (ts.isExpressionStatement(member) && pattern.test(member.getText(file))) {
                spans.push([member.getStart(file), member.getEnd()]);
            }
        }
    }
    for (const [start, end] of spans.reverse()) source = source.slice(0, start) + source.slice(end);
    return source;
}

// Arcade 1.2.9 registered map lookups with a dedicated helper. Rewrite
// only its generated call and return terminators before comparing every
// other token against the JRES-derived companion.
function normalizeLegacyTilemapFactory (source) {
    const unchanged = {source, missingTileFactory: false};
    if (typeof source !== 'string' || !source.includes('registerTilemapFactory')) return unchanged;
    const file = ts.createSourceFile('tilemap.g.ts', source, ts.ScriptTarget.Latest, true);
    if (file.parseDiagnostics.length) return unchanged;
    const modules = file.statements.filter(statement =>
        ts.isModuleDeclaration(statement) && statement.name.getText(file) === 'myTiles' &&
        statement.body && ts.isModuleBlock(statement.body));
    if (modules.length !== 1) return unchanged;
    const members = modules[0].body.statements;
    const registrations = members.filter(member => ts.isExpressionStatement(member) &&
        ts.isCallExpression(member.expression) && member.expression.expression.getText(file) === 'helpers.registerTilemapFactory');
    if (registrations.length !== 1) return unchanged;
    const {expression: register, arguments: args} = registrations[0].expression;
    if (args.length !== 1 || !ts.isFunctionExpression(args[0])) return unchanged;
    const [callback] = args;
    const replacements = [
        [register.getStart(file), register.end, 'helpers._registerFactory'],
        [callback.getStart(file), callback.getStart(file), '"tilemap", ']
    ];
    for (const branch of callback.body.statements) {
        if (!ts.isSwitchStatement(branch)) continue;
        for (const clause of branch.caseBlock.clauses) {
            const [result] = clause.statements;
            if (ts.isCaseClause(clause) && clause.statements.length === 1 && ts.isReturnStatement(result) &&
                result.expression && ts.isCallExpression(result.expression) &&
                result.expression.expression.getText(file) === 'tiles.createTilemap' && result.end === result.expression.end) {
                replacements.push([result.end, result.end, ';']);
            }
        }
    }
    const missingTileFactory = !members.some(member => ts.isExpressionStatement(member) &&
        TILE_FACTORY.test(member.getText(file)));
    for (const [start, end, text] of replacements.reverse()) {
        source = source.slice(0, start) + text + source.slice(end);
    }
    return {source, missingTileFactory};
}

function legacyFixedTileGallery (gallery) {
    const entry = gallery.transparency16;
    if (gallery['*']?.namespace !== 'myTiles' ||
        entry?.tilemapTile !== true || typeof entry.data !== 'string') return false;
    const transparency = decodeMkcdImage(entry.data);
    if (transparency?.width !== 16 || transparency.height !== 16 ||
        transparency.pixels.some(pixel => pixel !== 0)) return false;
    return Object.entries(gallery).every(([key, tile]) => key === '*' ||
        (/^[a-zA-Z_$][\w$]*$/.test(key) && tile?.tilemapTile === true && tile.mimeType === 'image/x-mkcd-f4' &&
            typeof tile.data === 'string' && !tile.id && !tile.namespace && !tile.displayName));
}

// Older PXT generators wrote -Infinity for factory entries with an empty
// tile table. Their unused definitions can be compared to the fresh factory,
// but that scale has different runtime behavior if a listing selects the map.
function legacyEmptyTilemaps (source) {
    const names = new Set();
    if (typeof source !== 'string' || !source.includes('-Infinity')) return {source, names};
    const file = ts.createSourceFile('tilemap.g.ts', source, ts.ScriptTarget.Latest, true);
    if (file.parseDiagnostics.length) return {source, names};
    const replacements = [];
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (!ts.isExpressionStatement(member) || !ts.isCallExpression(member.expression)) continue;
            const factory = member.expression;
            const [kind, callback] = factory.arguments;
            if (factory.expression.getText(file) !== 'helpers._registerFactory' || factory.arguments.length !== 2 ||
                !ts.isStringLiteral(kind) || kind.text !== 'tilemap' || !ts.isFunctionExpression(callback)) continue;
            for (const branch of callback.body.statements) {
                if (!ts.isSwitchStatement(branch)) continue;
                let aliases = [];
                for (const clause of branch.caseBlock.clauses) {
                    if (ts.isCaseClause(clause) && ts.isStringLiteral(clause.expression)) aliases.push(clause.expression.text);
                    const [result] = clause.statements;
                    if (!result && ts.isCaseClause(clause)) continue;
                    if (ts.isCaseClause(clause) && aliases.length && clause.statements.length === 1 &&
                        ts.isReturnStatement(result) && result.expression && ts.isCallExpression(result.expression)) {
                        const call = result.expression;
                        const [, , tiles, scale] = call.arguments;
                        if (call.expression.getText(file) === 'tiles.createTilemap' && call.arguments.length === 4 &&
                            ts.isArrayLiteralExpression(tiles) && !tiles.elements.length && scale.getText(file) === '-Infinity') {
                            for (const name of aliases) names.add(name);
                            replacements.push([scale.getStart(file), scale.getEnd()]);
                        }
                    }
                    aliases = [];
                }
            }
        }
    }
    for (const [start, end] of replacements.reverse()) {
        source = source.slice(0, start) + 'TileScale.Sixteen' + source.slice(end);
    }
    return {source, names};
}

// Some PXT versions also registered every project tile as an image, in a first
// myImages namespace of the tilemap companion. Return those images by name and
// the remaining companion when each one is a tile of the gallery.
function legacyTileImages (source, tiles) {
    const unchanged = {source, images: new Map()};
    if (!tiles.length || typeof source !== 'string' || !source.includes('namespace myImages')) return unchanged;
    const file = ts.createSourceFile('tilemap.g.ts', source, ts.ScriptTarget.Latest, true);
    const [block] = file.statements;
    if (file.parseDiagnostics.length || !block || !ts.isModuleDeclaration(block) || block.name.getText(file) !== 'myImages' ||
        !block.body || !ts.isModuleBlock(block.body)) return unchanged;
    const [factory, ...others] = block.body.statements;
    if (!factory || !ts.isExpressionStatement(factory) || !ts.isCallExpression(factory.expression) ||
        !others.every(member => EMPTY_IMAGE_FACTORY.test(member.getText(file)))) return unchanged;
    const [kind, callback] = factory.expression.arguments;
    if (factory.expression.expression.getText(file) !== 'helpers._registerFactory' || factory.expression.arguments.length !== 2 ||
        !ts.isStringLiteral(kind) || kind.text !== 'image' || !ts.isFunctionExpression(callback)) return unchanged;
    const [branch, last] = callback.body.statements;
    if (callback.body.statements.length !== 2 || !ts.isSwitchStatement(branch) ||
        branch.expression.getText(file) !== 'helpers.stringTrim(name)' || last.getText(file) !== 'return null;') return unchanged;
    const images = new Map(), remaining = [...tiles];
    let names = [];
    for (const clause of branch.caseBlock.clauses) {
        if (!ts.isCaseClause(clause) || !ts.isStringLiteral(clause.expression) || clause.statements.length > 1) return unchanged;
        names.push(clause.expression.text);
        const [result] = clause.statements;
        if (!result) continue;
        const art = ts.isReturnStatement(result) && result.expression;
        if (!art || !ts.isTaggedTemplateExpression(art) || art.tag.getText(file) !== 'img' ||
            !ts.isNoSubstitutionTemplateLiteral(art.template)) return unchanged;
        const pixels = art.template.text.replace(/\s/g, '').replace(/\./g, '0');
        const index = remaining.findIndex(({tile, names: expected}) => expected.length === names.length &&
            expected.every(id => names.includes(id)) &&
            Array.from(tile.pixels, pixel => pixel.toString(16)).join('') === pixels);
        if (index < 0) return unchanged;
        for (const id of names) images.set(id, remaining[index].tile);
        remaining.splice(index, 1);
        names = [];
    }
    if (names.length || remaining.length) return unchanged;
    return {source: source.slice(block.end), images};
}

function galleryTiles (source) {
    const gallery = JSON.parse(source);
    return parseTileAssetEntries(source).map(({key, tile}) => ({tile,
        names: [...new Set([gallery[key].id ?? key, gallery[key].displayName].filter(Boolean))]}));
}

function matchesGeneratedCompanion (saved, expected, gallery) {
    if (typeof expected !== 'string') return false;
    const legacy = normalizeLegacyTilemapFactory(legacyTileImages(saved, galleryTiles(JSON.stringify(gallery))).source);
    const normalized = generatedTokens(omitGeneratedFactories(legacyEmptyTilemaps(legacy.source).source, EMPTY_FACTORY));
    const canonical = omitGeneratedFactories(expected, EMPTY_FACTORY);
    if (normalized === generatedTokens(canonical)) return true;
    if (legacy.missingTileFactory &&
        normalized === generatedTokens(omitGeneratedFactories(canonical, TILE_FACTORY, 'myTiles'))) return true;
    // Older image-only companions declare fixed tile members without a tagged
    // template factory. Compare all remaining code against the pinned output.
    return legacyFixedTileGallery(gallery) &&
        normalized === generatedTokens(omitGeneratedFactories(canonical, TILE_FACTORY, 'myTiles'));
}

function generatedTokens (source) {
    const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, ts.LanguageVariant.Standard, source.replace(/\r\n/g, '\n'));
    const tokens = [];
    let lineBreak = false;
    for (let kind = scanner.scan(); kind !== ts.SyntaxKind.EndOfFileToken; kind = scanner.scan()) {
        const text = scanner.getTokenText();
        if (kind === ts.SyntaxKind.WhitespaceTrivia) continue;
        if (kind === ts.SyntaxKind.NewLineTrivia) {
            lineBreak = tokens.length > 0;
            continue;
        }
        if (kind === ts.SyntaxKind.SingleLineCommentTrivia && !/^\/\/\s*(?:[%/@#])/.test(text)) continue;
        // PXT image literals ignore the padding spaces the gallery emitter adds.
        const previous = tokens.at(-1);
        const image = kind === ts.SyntaxKind.NoSubstitutionTemplateLiteral &&
            previous?.[1] === ts.SyntaxKind.Identifier && previous[2] === 'img';
        // A line break can change TypeScript's automatic semicolon insertion.
        tokens.push([lineBreak, kind, image ? text.replace(/[ \t]+(?=\n)/g, '') : text.trimEnd()]);
        lineBreak = false;
    }
    return JSON.stringify(tokens);
}

// Keep verified fixed images at their authored declaration positions. Packed
// initializers preserve source lines and use the same decoder as packed artwork.
function packedLegacySource (source, {source: materialized, resources}) {
    let rewritten = '';
    let originalEnd = 0, materializedEnd = 0, index = 0;
    for (const match of source.matchAll(FIXED_IMAGE_FACTORY)) {
        const preceding = source.slice(originalEnd, match.index);
        if (!materialized.startsWith(preceding, materializedEnd)) throw new Error('Legacy gallery source mapping differs.');
        materializedEnd += preceding.length;
        rewritten += preceding;
        if (materialized.startsWith(match[0], materializedEnd)) {
            materializedEnd += match[0].length;
            rewritten += match[0];
        } else {
            const resource = resources[index++];
            const literal = resource && toImgLiteral(resource);
            if (!literal || !materialized.startsWith(literal, materializedEnd)) {
                throw new Error('Legacy gallery resource mapping differs.');
            }
            const bytes = Buffer.from(resource.resource.data, 'base64').toString('hex');
            // Preserve any line breaks inside a multiline factory expression.
            const padding = match[0].replace(/[^\r\n]/g, '');
            rewritten += 'image.ofBuffer(hex`' + bytes + '`)' + padding;
            materializedEnd += literal.length;
        }
        originalEnd = match.index + match[0].length;
    }
    const tail = source.slice(originalEnd);
    if (index !== resources.length || materialized.slice(materializedEnd) !== tail) {
        throw new Error('Legacy gallery source mapping is incomplete.');
    }
    return rewritten + tail;
}

async function prepareLegacyGalleries (manifestPath, projectFiles) {
    const config = JSON.parse(projectFiles['pxt.json']);
    if (!config.files.some(name => GALLERY.test(name) && !GENERATED_GALLERY.test(name))) return;
    const helpers = config.files.filter(name => SOURCE.test(name) && !COMPANION.test(name) &&
        projectFiles[name].search(FIXED_IMAGE_FACTORY) >= 0);
    if (!helpers.length) return;
    const original = {...projectFiles, 'pxt.json': JSON.stringify({...config, testFiles: []})};
    const {resolveProjectInputs} = await import('../../lib/pxt-node.mjs');
    const resolved = await resolveProjectInputs('arcade', original, lockedExtensionOptions);
    if (!resolved.runtimeConfig.palette || resolved.runtimeConfig.palette.length !== ARCADE_PALETTE.length ||
        resolved.runtimeConfig.palette.some((color, index) => index > 0 && color.toLowerCase() !== ARCADE_PALETTE[index])) {
        throw new Error(`${manifestPath}: Legacy Arcade galleries require the default Arcade palette.`);
    }
    const materialize = createFixedImageResourceMaterializer(original, resolved);
    const sources = new Map();
    for (const name of helpers) {
        try {
            const source = projectFiles[name];
            const prepared = materialize(null, name, source);
            if (prepared.resources.length) sources.set(name, packedLegacySource(source, prepared));
        } catch (error) {
            throw new Error(`${join(dirname(manifestPath), name)}: ${error.message}`, {cause: error});
        }
    }
    projectFiles[legacyGallerySources] = sources;
}

async function projectReader (manifestPath) {
    const root = await realpath(dirname(manifestPath));
    return async path => {
        const resolved = await realpath(path);
        const local = relative(root, resolved);
        if (isAbsolute(local) || local === '..' || local.startsWith('..' + sep)) {
            throw new Error(`${path}: Project file must stay under its manifest directory.`);
        }
        return readFile(resolved, 'utf8');
    };
}

/** A project's manifest and declared files as written, for pinned PXT to judge. */
export async function readAuthoredProject (manifestPath) {
    const readSource = await projectReader(manifestPath);
    const files = {'pxt.json': await readSource(manifestPath)};
    const {files: names = [], testFiles = []} = readRecord(files['pxt.json'], manifestPath);
    for (const name of [...names, ...testFiles]) {
        files[name] = await readSource(join(dirname(manifestPath), name));
    }
    return files;
}

/** Whether loading a source file does something, beyond declaring names and constants. */
function runsCode (statements) {
    const K = ts.SyntaxKind;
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

const anyRuns = (files, names) => names.some(name => typeof name === 'string' && name.endsWith('.ts') && !/\.[dg]\.ts$/.test(name) &&
    typeof files[name] === 'string' && runsCode(ts.createSourceFile(name, files[name], ts.ScriptTarget.ES5, true).statements));

/** Whether the test files start anything. PXT runs them with the project it opens; extensions keep a demo there. */
export const testFilesRun = files => anyRuns(files, JSON.parse(files['pxt.json']).testFiles || []);

/** Whether a project's own sources start anything. A library alone is not a program. */
export function hasEntryPoint (files) {
    const {files: names = [], preferredEditor} = JSON.parse(files['pxt.json']);
    if (testFilesRun(files)) return true;
    if (preferredEditor === 'pyprj') return /^\s*[^\s#]/m.test(files['main.py'] || '');
    return anyRuns(files, names);
}

export async function readArcadeProbeInput (manifestPath, readSource) {
    readSource ??= await projectReader(manifestPath);
    const raw = await readSource(manifestPath);
    const config = readRecord(raw, manifestPath);
    const files = config.files;
    const activePython = config.preferredEditor === 'pyprj';
    const inactivePython = config.preferredEditor === 'tsprj' || config.preferredEditor === 'blocksprj';
    const entry = activePython ? 'main.py' : 'main.ts';
    if (!Array.isArray(files) || !files.includes(entry) || new Set(files).size !== files.length) {
        throw new Error(`${manifestPath}: List ${entry} and each project file exactly once.`);
    }
    const dependencies = config.testDependencies ? projectDependencies(config) : config.dependencies ?? {};
    if (typeof dependencies !== 'object' || Array.isArray(dependencies)) {
        throw new Error(`${manifestPath}: Expected an Arcade dependencies object.`);
    }
    const unsupportedDependencies = Object.entries(dependencies)
        .filter(([name, version]) => !isArcadeHostDependency(name, version) &&
        !isArcadeIgnoredPackage(name, version) && !isArcadeSourceExtension(name, version));
    const extensions = unsupportedDependencies.length ? null : resolveArcadeExtensions(dependencies, isArcadeHostDependency);
    unsupportedDependencies.push(...extensions?.unsupported ?? []);
    if (unsupportedDependencies.length) {
        const unsupported = unsupportedDependencies.map(([name, version]) =>
            `${JSON.stringify(name)} ${JSON.stringify(version)}`).join(', ');
        throw Object.assign(new Error(`${manifestPath}: The Linux Arcade probe supports only the pinned bundled dependencies (${[...BUILTIN_DEPENDENCIES].join(', ')}), unused sevenseg imports, pinned pxt-status-bar versions, Arcade Text v1.3.0, Tilemaps v1.12.0, Timers v1.1.0, Background Scroll v0.1.2, Sprite Utils v0.2.0, v0.2.4 or v0.4.1, Sprite Data v0.1.0 or v0.2.1, Color Fading v0.1.3, v0.2.1 or v0.2.3, and the extensions in extension-lock.json. Unsupported dependencies: ${unsupported}.`),
            {unsupportedDependencies});
    }
    const tests = {'pxt.json': raw};
    for (const name of (config.testFiles || []).filter(name => typeof name === 'string' && SOURCE.test(name))) {
        // The source lowerer never needed these files, and one that is missing runs nothing.
        tests[name] = await Promise.resolve(join(dirname(manifestPath), name)).then(readSource).catch(() => '');
    }
    if (testFilesRun(tests)) {
        throw new Error(`${manifestPath}: MakeCode runs this project's test files too. Only the compiled backend builds them.`);
    }
    const projectFiles = Object.create(null);
    for (const name of files) {
        const validName = typeof name === 'string';
        const imageResource = validName && GALLERY.test(name);
        const authoredSource = validName && SOURCE.test(name) && !name.endsWith('.d.ts') &&
            (!COMPANION.test(name) || !name.includes('/'));
        const pythonSource = validName && PYTHON_SOURCE.test(name) &&
            (inactivePython || (activePython && name === 'main.py'));
        const metadata = PROJECT_METADATA.has(name) || (validName && MARKDOWN.test(name));
        if (!imageResource && !authoredSource && !pythonSource && !metadata) {
            throw new Error(`${manifestPath}: Unsupported Linux Arcade project file ${JSON.stringify(name)}.`);
        }
        if (name === 'pxt.json') continue; // gate-shapes-allow (SILENT-SKIP): the manifest is already read and checked above.
        const path = join(dirname(manifestPath), name);
        if ((authoredSource || pythonSource) && config.fileDependencies && Object.hasOwn(config.fileDependencies, name)) {
            throw new Error(`${path}: Conditional project source requires resolved package file dependencies.`);
        }
        const text = await readSource(path);
        if (imageResource) readRecord(text, path);
        projectFiles[name] = text;
    }
    projectFiles['pxt.json'] = raw;
    if (activePython) {
        const pythonConfig = {...config, testFiles: [], files: files.includes('main.ts') ? files : [...files, 'main.ts']};
        const {compile} = await import('../../lib/pxt-node.mjs');
        // PXT overwrites the placeholder. The saved TypeScript companion may
        // describe a different program and must never reach the native backend.
        const python = projectFiles['main.py'].replace(/\r\n?/g, '\n');
        const result = await compile('arcade', {...projectFiles, 'pxt.json': JSON.stringify(pythonConfig),
            'main.py': python, 'main.ts': ''}, lockedExtensionOptions);
        // PXT emits just binary.js for whitespace-only Python. Preserve the
        // empty entry without falling back to the saved TypeScript companion.
        const generated = result.outfiles?.['main.ts'] ?? (python.trim() ? undefined : '');
        if (!result.success || typeof generated !== 'string') {
            const details = (result.diagnostics || []).map(({file, line, column, message}) =>
                `${file || 'main.py'}${Number.isInteger(line) ? `:${line + 1}:${(column ?? 0) + 1}` : ''}: ${message}`);
            throw new Error(`${manifestPath}: Pinned Arcade Python translation failed.${details.length ? '\n' + details.join('\n') : ''}`);
        }
        projectFiles['main.ts'] = generated;
        const validRange = (range, length) => Number.isInteger(range?.startPos) && Number.isInteger(range.endPos) &&
            range.startPos >= 0 && range.startPos < range.endPos && range.endPos <= length;
        const mappings = (Array.isArray(result.sourceMap) ? result.sourceMap : [])
            .filter(mapping => validRange(mapping?.py, python.length) && validRange(mapping.ts, generated.length))
            .sort((a, b) => (a.ts.endPos - a.ts.startPos) - (b.ts.endPos - b.ts.startPos));
        const sourceFile = ts.createSourceFile('main.py', python, ts.ScriptTarget.Latest);
        const sourcePath = join(dirname(manifestPath), 'main.py');
        projectFiles[pythonLocation] = (offset, filename = sourcePath) => {
            const match = mappings.find(({ts: range}) => range.startPos <= offset && offset < range.endPos);
            if (!match) return null;
            const {line, character} = sourceFile.getLineAndCharacterOfPosition(match.py.startPos);
            return {filename, line: line + 1, column: character + 1};
        };
        projectFiles['pxt.json'] = JSON.stringify({...pythonConfig, preferredEditor: 'tsprj',
            files: pythonConfig.files.filter(name => name !== 'main.py')});
    }
    await prepareLegacyGalleries(manifestPath, projectFiles);
    if (extensions.order.length) {
        // PXT compiles each package before the packages that use it, then the project.
        const authored = JSON.parse(projectFiles['pxt.json']);
        projectFiles[authoredManifest] = projectFiles['pxt.json'];
        Object.assign(projectFiles, extensions.files);
        projectFiles['pxt.json'] = JSON.stringify({...extensions.palette && {palette: extensions.palette}, ...authored, files: [...extensions.order, ...authored.files],
            dependencies: {...extensions.hostDependencies, ...authored.dependencies}});
    }
    return projectFiles;
}

export async function readArcadeProbeProject (manifestPath, readSource) {
    const projectFiles = await readArcadeProbeInput(manifestPath, readSource);
    await verifyArcadeProbeCompanions(manifestPath, projectFiles);
    return projectFiles;
}

export async function verifyArcadeProbeCompanions (manifestPath, projectFiles) {
    const config = JSON.parse(projectFiles[authoredManifest] ?? projectFiles['pxt.json']);
    const files = config.files;
    const companions = files.filter(name => COMPANION.test(name));
    if (companions.length) {
        for (const name of companions) {
            if (!Object.hasOwn(projectFiles, name.replace(/\.ts$/, '.jres'))) {
                throw new Error(`${manifestPath}: Generated companion ${name} needs a declared matching JRES file.`);
            }
        }
        const original = Object.fromEntries(Object.entries(projectFiles).filter(([name]) => !isExtensionFile(name)));
        for (const name of companions) delete original[name];
        // The native application reads the production file list. An old PXT
        // target tries to patch absent test files before returning generated
        // resources if their names are carried into this derived manifest.
        original['pxt.json'] = JSON.stringify({...config, testFiles: [], files: files.filter(name => !COMPANION.test(name))});
        const {resolveProjectInputs} = await import('../../lib/pxt-node.mjs');
        const {generatedRootFiles} = await resolveProjectInputs('arcade', original, lockedExtensionOptions);
        for (const name of companions) {
            const galleryName = name.replace(/\.ts$/, '.jres');
            const gallery = readRecord(projectFiles[galleryName], join(dirname(manifestPath), galleryName));
            if (!matchesGeneratedCompanion(projectFiles[name], generatedRootFiles?.[name], gallery)) {
                throw new Error(`${join(dirname(manifestPath), name)}: Generated companion differs from pinned MakeCode output.`);
            }
        }
        return Object.fromEntries(companions.map(name => [name, generatedRootFiles[name]]));
    }
    return {};
}

export function preparedArcadeLegacySources (projectFiles) {
    return Object.fromEntries(projectFiles[legacyGallerySources] ?? []);
}

export function arcadeProjectSources (source, filename, projectFiles) {
    if (!projectFiles) return [{source, filename}];
    const {files} = JSON.parse(projectFiles['pxt.json'] || '{"files":["main.ts"]}');
    // The pinned Arcade compiler places main.ts after the helper scripts.
    const helpers = files.filter(name => name !== 'main.ts' && (SOURCE.test(name) || isExtensionFile(name) && name.endsWith('.ts')) &&
        !COMPANION.test(name));
    const python = projectFiles[pythonLocation];
    const barePython = python && filename.endsWith('.py');
    const legacy = projectFiles[legacyGallerySources];
    return [...helpers.map(name => ({source: legacy?.get(name) ?? projectFiles[name], filename: name})), {
        source: source === projectFiles['main.ts'] ? legacy?.get('main.ts') ?? source : source,
        filename: barePython ? filename + ' (generated TypeScript)' : filename,
        authoredLocation: barePython ? offset => python(offset, filename) : python
    }];
}

export function arcadeProjectAssetLookup (projectFiles) {
    const galleries = Object.create(null);
    const animationGalleries = [];
    const tileImages = new Map();
    const mapGalleries = Object.create(null);
    const tilemaps = new Map(), tiles = new Map(), unavailableTilemaps = new Set();
    const order = projectFiles?.['pxt.json'] ? JSON.parse(projectFiles['pxt.json']).files : Object.keys(projectFiles || {});
    const galleriesInOrder = [
        ...order.filter(name => GALLERY.test(name) && GENERATED_GALLERY.test(name) && !order.includes(name.replace(/\.jres$/, '.ts'))),
        ...order.filter(name => COMPANION.test(name)).map(name => name.replace(/\.ts$/, '.jres'))
    ];
    for (const filename of galleriesInOrder) {
        const source = projectFiles[filename];
        const gallery = readRecord(source, filename);
        const maps = Object.values(gallery).filter(entry => entry?.mimeType === 'application/mkcd-tilemap');
        const companion = projectFiles[filename.replace(/\.jres$/, '.ts')];
        const older = legacyTileImages(companion, galleryTiles(source));
        for (const [name, image] of older.images) tileImages.set(name, image);
        const legacy = normalizeLegacyTilemapFactory(older.source);
        if (maps.length) {
            const {names} = legacyEmptyTilemaps(legacy.source);
            for (const name of names) unavailableTilemaps.add(name);
            for (const map of maps) {
                for (const key of [map.displayName, map.id]) {
                    if (typeof key === 'string' && key && !tilemaps.has(key)) tilemaps.set(key, map);
                }
            }
        }
        const entries = parseTileAssetEntries(source);
        if (entries.length) {
            const omittedFactory = legacy.missingTileFactory || (typeof companion === 'string' && legacyFixedTileGallery(gallery) &&
                companion === omitGeneratedFactories(companion, TILE_FACTORY, 'myTiles'));
            if (!omittedFactory) mapGalleries[filename] = source;
            for (const {key, tile} of entries) {
                // gate-shapes-allow: PXT names a project tile myTiles.<last segment>; the duplicate check is over that generated member name.
                const member = `myTiles.${key.split('.').at(-1)}`;
                if (tiles.has(member)) throw new Error(`${filename}: Duplicate project tile member ${member}.`);
                tiles.set(member, tile);
            }
        }
        // The PXT project loader emits an image factory for the conventional
        // image gallery or another generated gallery that carries image metadata.
        if (filename === 'images.g.jres' || Object.entries(gallery).some(([id, entry]) =>
            id !== '*' && entry && !entry.tilemapTile && entry.mimeType && entry.mimeType !== 'application/mkcd-tilemap')) {
            galleries[filename] = source;
            // PXT emits animation factories for explicitly typed entries.
            const entries = Object.entries(gallery).filter(([id, entry]) => id === '*' || entry?.mimeType === ANIMATION_JRES_MIME);
            if (entries.some(([id]) => id !== '*')) animationGalleries.push(Object.fromEntries(entries));
        }
    }
    const images = createAssetKindLookup(galleries);
    const tileFactories = createAssetKindLookup(mapGalleries);
    let animations;
    const diagnostics = [];
    return {
        animation(key) {
            if (!animations) {
                animations = new Map();
                for (const gallery of animationGalleries) {
                    const result = parseAnimationJres(JSON.stringify(gallery));
                    diagnostics.push(...result.unsupported);
                    for (const resource of result.animations) {
                        for (const alias of resource.aliases) {
                            if (!animations.has(alias)) animations.set(alias, resource);
                        }
                    }
                }
            }
            const asset = animations.get(key);
            if (!asset && diagnostics.length) throw new Error(diagnostics.join(' '));
            return asset;
        },
        lookup(kind, key) {
            if (kind === 'tile') return tileFactories.lookup(kind, key);
            const image = images.lookup(kind, key), tile = tileImages.get(key);
            // Which of two factories answers depends on their authored order.
            return image && tile ? null : image || tile || null;
        },
        tilemap: key => tilemaps.get(key),
        unavailableTilemap: key => unavailableTilemaps.has(key),
        tileImage: id => tiles.get(id) || (Object.hasOwn(BUILTIN_IMAGES, id) ? decodeMkcdImage(BUILTIN_IMAGES[id]) : null)
    };
}
