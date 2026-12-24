// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {circuitGalleryExample, resolveExampleBench} from '../overlay/scratch-gui/src/lib/example-bench.js';
import {crispLibExampleGallery, resolveCrispLibGalleryChoice} from '../overlay/scratch-gui/src/lib/crisplib-example-gallery.js';
import {codeExampleAcceptsTarget, describeCircuitFirmware} from '../overlay/scratch-gui/src/lib/code-example-library.js';
import {crispLibCircuitExamples} from '../overlay/scratch-gui/src/lib/code-example-stage.js';

const nativeRoot = new URL('../overlay/scratch-gui/native-examples/', import.meta.url);
const codeRoot = new URL('../overlay/scratch-gui/static/code-examples/', import.meta.url);
const readJson = async (path, root) => JSON.parse(await readFile(new URL(path, root)));
test('all 50 Uno and Nano I2C choices load their matching circuits and firmware', async () => {
    const nativeIndex = await readJson('index.json', nativeRoot);
    const editable = crispLibCircuitExamples();
    const cards = crispLibExampleGallery(nativeIndex.map(circuitGalleryExample).filter(Boolean), editable);
    const languages = new Map([
        ['CrispBASIC', 'crispbasic'], ['ACK EM BASIC', 'ack-basic'], ['CrispLogo', 'logo'],
        ['Cowgol', 'cowgol'], ['ACK Pascal', 'ack-pascal']
    ]);
    let routes = 0;
    for (const part of ['ds1307', 'mcp23017', 'ds1621', 'adxl345', 'sht3x']) {
        const id = 'crisplib-' + part;
        const source = editable.find(candidate => candidate.id === id);
        const card = cards.find(candidate => candidate.id === id);
        assert.ok(source?.artworkSource && card?.targets.includes('pico'), id);
        assert.equal(cards.filter(candidate => candidate.id === id).length, 1, id);
        const bench = await readJson(id + '-bench.json', codeRoot);
        for (const [label, rom] of languages) {
            const variant = card.variants.find(candidate => candidate.label === label);
            assert.ok(variant?.codeExample, id + ' ' + label);
            assert.ok(codeExampleAcceptsTarget(variant.codeExample, 'pico'));
            for (const profile of ['uno', 'nano']) {
                const device = 'arduino-' + profile;
                const result = resolveCrispLibGalleryChoice(card, {device, variant: variant.id});
                assert.equal(result.error, undefined);
                const {example} = result;
                const prefix = 'crisplib-avr-' + part + '/';
                assert.equal(example.files.rom, prefix + rom + '.hex');
                const codeEdition = describeCircuitFirmware(example);
                assert.equal(codeEdition.groupId, id);
                assert.equal(codeEdition.firmwareLabel, label);
                assert.ok(codeExampleAcceptsTarget(codeEdition, device));
                const selection = resolveExampleBench(example, device);
                assert.equal(selection.path, prefix + profile + '.json');
                const seat = structuredClone(bench);
                const controller = seat.parts.find(candidate => candidate.id === 'uno');
                Object.assign(controller, {id: 'avr', kind: 'arduino_' + profile});
                for (const wire of seat.wires) {
                    for (const end of [wire.from, wire.to]) if (end.part === 'uno') end.part = 'avr';
                }
                assert.deepEqual(await readJson(selection.path, nativeRoot), seat);
                assert.match(await readFile(new URL(example.files.rom, nativeRoot), 'ascii'), /^:[\da-f]+\r?\n/i);
                ++routes;
            }
        }
    }
    assert.equal(routes, 50);
});
