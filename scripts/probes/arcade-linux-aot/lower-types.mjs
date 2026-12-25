// SPDX-License-Identifier: BSD-3-Clause
// Name the type of each variable that a program declares without one. Pinned PXT
// infers these types; the value lowering reads them from the declaration.

// The part of the Arcade API whose results reach such a variable.
export const PRELUDE = `
interface Array<T> {
    length: number; [index: number]: T;
    push(item: T): void; pop(): T; shift(): T; unshift(item: T): number; insertAt(index: number, item: T): void;
    removeAt(index: number): T; removeElement(item: T): boolean; indexOf(item: T, from?: number): number;
    slice(start?: number, end?: number): T[]; concat(other: T[]): T[]; reverse(): void; _pickRandom(): T;
    filter(test: (item: T, index: number) => boolean): T[]; map<U>(change: (item: T, index: number) => U): U[];
    some(test: (item: T, index: number) => boolean): boolean; every(test: (item: T, index: number) => boolean): boolean;
}
interface String { length: number; charAt(index: number): string; substr(start: number, length?: number): string; split(by: string): string[]; }
interface Number { toString(): string; }
interface Boolean {} interface Function {} interface CallableFunction {} interface NewableFunction {}
type int8 = number; type uint8 = number; type int16 = number; type uint16 = number; type int32 = number; type uint32 = number;
interface IArguments {} interface Object {} interface RegExp {} interface TemplateStringsArray {}
interface Image { width: number; height: number; clone(): Image; getPixel(x: number, y: number): number; __image: void; }
interface Sprite { x: number; y: number; vx: number; vy: number; ax: number; ay: number; z: number; width: number; height: number;
    left: number; right: number; top: number; bottom: number; lifespan: number; scale: number; image: Image;
    kind(): number; tileKindAt(direction: number, tile: Image): boolean; overlapsWith(other: Sprite): boolean; __sprite: void; }
declare namespace tiles {
    class Location { column: number; row: number; x: number; y: number; private location: void; }
    function getTileLocation(column: number, row: number): Location;
    function getTilesByType(tile: Image): Location[];
}
declare namespace sprites {
    function create(image: Image, kind?: number): Sprite;
    function createProjectileFromSprite(image: Image, sprite: Sprite, vx: number, vy: number): Sprite;
    function createProjectileFromSide(image: Image, vx: number, vy: number): Sprite;
    function allOfKind(kind: number): Sprite[];
}
declare namespace image { function create(width: number, height: number): Image; }
declare namespace assets { function image(text: TemplateStringsArray): Image; function tile(text: TemplateStringsArray): Image; }
declare function img(text: TemplateStringsArray): Image;
declare function randint(low: number, high: number): number;
declare namespace Math {
    function abs(x: number): number; function floor(x: number): number; function round(x: number): number;
    function min(a: number, b: number): number; function max(a: number, b: number): number;
    function randomRange(low: number, high: number): number; function pickRandom<T>(list: T[]): T; function percentChance(percent: number): boolean;
}
`;
const NAMED_TYPE = /^(?:number|string|boolean|Sprite|Image|tiles\.Location)((?:\[\])*)$/;
const MAX_ROUNDS = 8;

export function nameInferredTypes (ts, file) {
    const emptyList = node => ts.isArrayLiteralExpression(node) && !node.elements.length;
    const rows = node => ts.isArrayLiteralExpression(node) && node.elements.length > 0 &&
        node.elements.every(ts.isArrayLiteralExpression);
    // A list of calculated numbers has no literal that shows its element type.
    const calculated = node => ts.isArrayLiteralExpression(node) && node.elements.some(ts.isBinaryExpression);
    const candidates = [];
    const collect = node => {
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && !node.type &&
            ts.isVariableStatement(node.parent.parent) &&
            (!node.initializer || emptyList(node.initializer) || rows(node.initializer) || calculated(node.initializer))) candidates.push(node.name);
        ts.forEachChild(node, collect);
    };
    collect(file);
    if (!candidates.length) return [];

    const prelude = ts.createSourceFile('prelude.d.ts', PRELUDE, ts.ScriptTarget.Latest, true);
    const named = new Map();
    // One variable can take its type from another, so repeat until no type is new.
    for (let round = 0; round < MAX_ROUNDS && named.size < candidates.length; round++) {
        let text = '', offset = 0;
        for (const id of candidates) {
            if (!named.has(id)) continue;
            text += file.text.slice(offset, id.end) + ': ' + named.get(id);
            offset = id.end;
        }
        const typed = ts.createSourceFile('project.ts', text + file.text.slice(offset), ts.ScriptTarget.Latest, true);
        const sources = new Map([['prelude.d.ts', prelude], ['project.ts', typed]]);
        const checker = ts.createProgram([...sources.keys()], {noLib: true, noResolve: true, types: [], noImplicitAny: true}, {
            getSourceFile: id => sources.get(id),
            getDefaultLibFileName: () => 'lib.d.ts',
            writeFile: () => {},
            getCurrentDirectory: () => '',
            getCanonicalFileName: id => id,
            useCaseSensitiveFileNames: () => true,
            getNewLine: () => '\n',
            fileExists: id => sources.has(id),
            readFile: id => sources.get(id)?.text
        }).getTypeChecker();
        const typeName = (node, suffix = '') => {
            const id = checker.typeToString(checker.getBaseTypeOfLiteralType(checker.getTypeAtLocation(node))) + suffix;
            return NAMED_TYPE.test(id) ? id : null;
        };
        const writes = new Map();
        const write = (target, type) => {
            const symbol = checker.getSymbolAtLocation(target);
            if (symbol && type) writes.set(symbol, (writes.get(symbol) ?? new Set()).add(type));
        };
        const visit = node => {
            if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
                if (ts.isIdentifier(node.left)) write(node.left, typeName(node.right));
                else if (ts.isElementAccessExpression(node.left)) write(node.left.expression, typeName(node.right, '[]'));
            }
            if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
                const {name, expression} = node.expression;
                const item = {push: 0, unshift: 0, insertAt: 1}[name.text];
                if (node.arguments[item]) write(expression, typeName(node.arguments[item], '[]'));
            }
            ts.forEachChild(node, visit);
        };
        visit(typed);
        const names = [];
        const declarations = node => {
            if (ts.isVariableDeclaration(node)) names.push(node);
            ts.forEachChild(node, declarations);
        };
        declarations(typed);
        const positions = new Map(names.map(node => [node.name.getStart(typed), node]));
        let changed = false, shift = 0;
        for (const id of candidates) {
            const declaration = positions.get(id.getStart(file) + shift);
            if (named.has(id)) {
                shift += named.get(id).length + 2;
                continue;
            }
            const initializer = declaration.initializer;
            const types = initializer && (rows(initializer) || calculated(initializer)) ? new Set([typeName(declaration.name)]) :
                writes.get(checker.getSymbolAtLocation(declaration.name)) ?? new Set();
            const [type] = types;
            if (types.size !== 1 || !type) continue;
            named.set(id, type);
            changed = true;
        }
        if (!changed) break;
    }
    // The lowering already gives a variable without a type or a value a number.
    return [...named].filter(([id, type]) => id.parent.initializer || type.endsWith('[]'))
        .map(([id, type]) => ({start: id.end, end: id.end, text: ': ' + type}));
}
