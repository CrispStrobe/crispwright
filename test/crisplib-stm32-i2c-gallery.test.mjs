// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {circuitGalleryExample, resolveExampleBench} from '../overlay/scratch-gui/src/lib/example-bench.js';
import {crispLibExampleGallery, resolveCrispLibGalleryChoice} from '../overlay/scratch-gui/src/lib/crisplib-example-gallery.js';
import {codeExampleAcceptsTarget, describeCircuitFirmware} from '../overlay/scratch-gui/src/lib/code-example-library.js';
import {crispLibCircuitExamples} from '../overlay/scratch-gui/src/lib/code-example-stage.js';

test('Circuit and Code choose all 50 STM32 firmware and bench pairs and keep editable Pico routes', async () => {
    const root = new URL('../overlay/scratch-gui/native-examples/', import.meta.url);
    const index = JSON.parse(await readFile(new URL('index.json', root), 'utf8'));
    const cards = crispLibExampleGallery(index.map(circuitGalleryExample).filter(Boolean), crispLibCircuitExamples());
    const languages = new Map([
        ['CrispBASIC', 'crispbasic'], ['ACK EM BASIC', 'ack-basic'], ['CrispLogo', 'logo'],
        ['Cowgol', 'cowgol'], ['ACK Pascal', 'pascal']
    ]);
    let routes = 0;
    for (const part of ['ds1307', 'mcp23017', 'ds1621', 'adxl345', 'sht3x']) {
        const id = 'crisplib-' + part;
        const matches = cards.filter(candidate => candidate.id === id);
        assert.equal(matches.length, 1, id);
        const [card] = matches;
        for (const [label, rom] of languages) {
            const variant = card.variants.find(candidate => candidate.label === label);
            assert.ok(variant?.codeExample, id + ' ' + label);
            assert.equal(resolveCrispLibGalleryChoice(card, {device: 'pico', variant: variant.id}).example, card);
            for (const [device, prefix] of [['stm32f030', 'stm32'], ['stm32g030', 'stm32g030']]) {
                const result = resolveCrispLibGalleryChoice(card, {device, variant: variant.id});
                assert.ifError(result.error);
                const {example} = result;
                const directory = 'crisplib-' + prefix + '-' + part + '/';
                assert.equal(example.files.rom, directory + rom + '.bin');
                assert.equal(resolveExampleBench(example, device).path, directory + 'circuit.json');
                const code = describeCircuitFirmware(example);
                assert.equal(code.groupId, id);
                assert.equal(code.firmwareLabel, label);
                assert.ok(codeExampleAcceptsTarget(code, device));
                const bench = JSON.parse(await readFile(new URL(example.files.circuit, root), 'utf8'));
                const controller = bench.parts.find(candidate => candidate.id === 'stm32');
                assert.equal(controller.params.device || controller.kind, device);
                assert.ok(bench.parts.some(candidate => candidate.kind === part));
                const bytes = await readFile(new URL(example.files.rom, root));
                assert.ok(bytes.length > 8 && bytes.length <= (device === 'stm32f030' ? 16 : 32) * 1024);
                assert.equal(bytes.readUInt32LE(4) >>> 24, 8, 'Reset vector must point to on-chip flash');
                ++routes;
            }
        }
    }
    assert.equal(routes, 50);
});
