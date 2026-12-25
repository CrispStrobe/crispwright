// SPDX-License-Identifier: BSD-3-Clause
// Compare namespaces that extend the SDK, nest or have dotted names with pinned PXT.
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
namespace Math {
    let seed = 3
    export function double(n: number): number { return Math.abs(n) * 2 + seed }
    export enum Mode { A = 1 << 2, B = A | 1, C = ~B, D = (B + 3) * 2, E }
}
namespace sprites {
    function helper(n: number): number { return n + 1 }
    export function bump(s: Sprite): void { s.x = helper(s.x); hidden = hidden + 1 }
    let hidden = 0
    export namespace deep {
        export let count = 0
        export function add(n: number): void { count += helper(n); hidden = hidden + 1 }
    }
    export function total(): number { return deep.count + hidden }
}
namespace tiles {
    export function columnOf(s: Sprite): number { return Math.idiv(s.x, 16) }
}
namespace my.tools {
    export let calls = 0
    export function twice(n: number): number { calls++; return n * 2 }
}
namespace my.tools {
    export function thrice(n: number): number { return twice(n) + n }
}
// Only the second method of Board uses \`paint\`, whose scale has no written type.
enum Scale { Half = 2, Full }
namespace boards {
    export interface Board { picture: Image; scale: Scale }
    export function make(scale = Scale.Half): Board { return { picture: image.create(8, 8), scale: scale } }
    export function paint(board: Board, x: number, size = Scale.Full): void {
        board.picture.setPixel(x, board.scale + size, 5)
    }
    export function unusedPaint(value: any) { value.nothing() }
}
class Display {
    private board: boards.Board
    constructor() { this.board = boards.make() }
    public first(): void { this.board = boards.make(Scale.Full) }
    public second(s: Sprite): void {
        boards.paint(this.board, 1)
        boards.paint(this.board, 3, Scale.Half)
        s.setImage(this.board.picture)
    }
    public unusedMethod(): void { boards.unusedPaint(this) }
}
namespace unused.weird {
    export function show(value: any) { value.nothing() }
}
scene.setBackgroundColor(8)
let marker = sprites.create(img\`7 7\`, SpriteKind.Player)
marker.setPosition(10, 20)
let other = sprites.create(img\`3\`, SpriteKind.Food)
console.log(marker)
let display = new Display()
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    sprites.bump(marker)
    sprites.deep.add(4)
    display.second(other)
    marker.y += Math.double(-4) + Math.Mode.A
    other.x = my.tools.thrice(sprites.total()) + my.tools.calls + Math.Mode.B
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    sprites.bump(marker)
    display.first()
    display.second(other)
    marker.x += tiles.columnOf(other) + Math.Mode.E
    other.y = 30 - Math.Mode.C + Math.Mode.D
})
`;
assert.throws(() => lowerArcadeProbe(`namespace sprites { export function create(n: number): number { return n } }
let shown = sprites.create(3)
`), /Extend an Arcade SDK namespace with names that the SDK does not declare/);
const {output, replay} = await createGameplayReplay('verify-namespace-names.mjs');
const result = await replay('namespace-names', source, 24, {3: '+a', 4: '-a', 8: '+a', 9: '-a', 13: '+b', 14: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
