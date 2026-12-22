// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const [archive, destination] = process.argv.slice(2);
if (!archive || !destination || process.argv.length !== 4) {
    throw new Error('Usage: node verify-more-math.mjs archive-files.json output-directory');
}
process.argv.splice(2, 1);
const original = JSON.parse(await readFile(archive, 'utf8'));
const sortedFiles = Object.fromEntries(Object.keys(original).sort().map(key => [key, original[key]]));
const archiveSha256 = createHash('sha256').update(JSON.stringify(sortedFiles)).digest('hex');
assert.equal(archiveSha256, '6fe90a708c13a32d3e8259611194b9b7d6ab614559ecc3fe2def6e8a52f87a34');

const source = `
scene.setBackgroundColor(8)
let marker = sprites.create(img\`3\`, SpriteKind.Player)
marker.setPosition(10, 10)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (moreMath.scientificNotation(2.6) === "2" &&
        moreMath.scientificNotation(123) === "1.23*10E2" &&
        moreMath.scientificNotation(-1250.5) === "-1.25*10E3" &&
        moreMath.lengthOf(-5.25) === 3 && moreMath.lengthOf(1e-8) === 3 &&
        moreMath.slope(0, 0, 4, 17) === 4.25) {
        marker.setPosition(28, 35)
        scene.setBackgroundColor(3)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (moreMath.exponent(-2, 3) === -8 && moreMath.exponent(8, 0) === 0 &&
        moreMath.exponent(2.5, 2) === 6.25 && moreMath.exponent(3, -2) === 3 &&
        moreMath.geometricSequences(2.5, 3, 0.5) === 0.3125 &&
        moreMath.geometricSequences(3.75, 0, -2) === 3.75 &&
        moreMath.slopePointAtX(-1.25, 4.5, 2) === 2 &&
        moreMath.slopetodecimal(5.9, -2.9) === -2.5 &&
        moreMath.multiplyByFraction(3, 8, 12) === 4.5) {
        marker.setPosition(60, 55)
        scene.setBackgroundColor(7)
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    let pos = moreMath.slope(0, 0, 0, 1)
    let neg = moreMath.slopetodecimal(-1.5, 0.8)
    let missing = moreMath.multiplyByFraction(3, 0, 0)
    if (pos.toString() === "Infinity" && neg.toString() === "-Infinity" &&
        missing.toString() === "NaN" && missing !== missing && (missing || 12) === 12 &&
        moreMath.lengthOf(pos) === 8 && moreMath.lengthOf(missing) === 3) {
        marker.setPosition(105, 82)
        scene.setBackgroundColor(6)
    }
})
`;
// Exercise the archived extension unchanged with an authored entry point.
const manifest = JSON.parse(original['pxt.json']);
manifest.testFiles = [];
const files = {...original, 'main.ts': source, 'pxt.json': JSON.stringify(manifest)};
delete files['test.ts'];
assert.throws(() => lowerArcadeProbe('const n = 12\nconsole.log(n.toString(16))'), /with 0 argument/);

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('more-math-archived-exports', source, 17,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b', 12: '+left', 14: '-left'}, [0, 3, 5, 8, 12, 16], files);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 4);
await writeFile(join(output, 'receipt.json'), JSON.stringify({archiveSha256, result}, null, 2) + '\n');
