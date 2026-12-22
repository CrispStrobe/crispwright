// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {circuitGalleryExample, resolveExampleBench} from '../overlay/scratch-gui/src/lib/example-bench.js';
import {crispLibExampleGallery, resolveCrispLibGalleryChoice} from '../overlay/scratch-gui/src/lib/crisplib-example-gallery.js';
import {codeExampleAcceptsTarget, describeCircuitFirmware} from '../overlay/scratch-gui/src/lib/code-example-library.js';
import {circuitExamplesWithArtwork, galleryArtworkUrl} from '../overlay/scratch-gui/src/lib/gallery-artwork.js';
import {crispLibCircuitExamples} from '../overlay/scratch-gui/src/lib/code-example-stage.js';

test('Circuit and Code choose all 125 STM32, micro:bit, Pico and Pico 2 firmware pairs and keep editable routes', async () => {
    const root = new URL('../overlay/scratch-gui/native-examples/', import.meta.url);
    const index = JSON.parse(await readFile(new URL('index.json', root), 'utf8'));
    const artworkRoot = new URL('../overlay/scratch-gui/static/thumbnails/gallery-artwork/', import.meta.url);
    const manifest = JSON.parse(await readFile(new URL('manifest.json', artworkRoot), 'utf8'));
    const records = Object.fromEntries(Object.entries(manifest.circuits).map(([id, record]) =>
        [id, [record.source, record.artwork]]));
    const editable = circuitExamplesWithArtwork(crispLibCircuitExamples(), records);
    const cards = crispLibExampleGallery(index.map(circuitGalleryExample).filter(Boolean), editable);
    const languages = new Map([
        ['CrispBASIC', 'crispbasic'], ['ACK EM BASIC', 'ack-basic'], ['CrispLogo', 'logo'],
        ['Cowgol', 'cowgol'], ['ACK Pascal', 'pascal']
    ]);
    const targets = [
        ['stm32f030', 'stm32', '.bin', 'stm32'],
        ['stm32g030', 'stm32g030', '.bin', 'stm32'],
        ['microbit', 'microbit-v2', '.hex', 'mcu'],
        ['pico', 'pico', '.uf2', 'pico'],
        ['pico2', 'pico2', '.elf', 'pico']
    ];
    let routes = 0;
    for (const part of ['ds1307', 'mcp23017', 'ds1621', 'adxl345', 'sht3x']) {
        const id = 'crisplib-' + part;
        const matches = cards.filter(candidate => candidate.id === id);
        assert.equal(matches.length, 1, id);
        const [card] = matches;
        const artwork = manifest.circuits[id]?.artwork;
        assert.ok(artwork, id + ' is missing its schematic');
        assert.equal(card.artworkUrl, galleryArtworkUrl(artwork));
        const svg = await readFile(new URL(artwork, artworkRoot), 'utf8');
        assert.match(svg, /<svg/);
        for (const [label, rom] of languages) {
            const variant = card.variants.find(candidate => candidate.label === label);
            assert.ok(variant?.codeExample, id + ' ' + label);
            assert.ok(codeExampleAcceptsTarget(variant.codeExample, 'pico'));
            assert.equal(resolveCrispLibGalleryChoice(card, {device: 'attiny88', variant: variant.id}).example, card);
            for (const [device, prefix, extension, controllerId] of targets) {
                const result = resolveCrispLibGalleryChoice(card, {device, variant: variant.id});
                assert.ifError(result.error);
                const {example} = result;
                const directory = 'crisplib-' + prefix + '-' + part + '/';
                assert.equal(example.files.rom, directory + rom + extension);
                assert.equal(resolveExampleBench(example, device).path, directory + 'circuit.json');
                const code = describeCircuitFirmware(example);
                assert.equal(code.groupId, id);
                assert.equal(code.firmwareLabel, label);
                assert.ok(codeExampleAcceptsTarget(code, device));
                const bench = JSON.parse(await readFile(new URL(example.files.circuit, root), 'utf8'));
                const controller = bench.parts.find(candidate => candidate.id === controllerId);
                const controllerType = controller.params.device || controller.params.variant || controller.kind;
                assert.equal(controllerType, device === 'microbit' ? 'microbit_breakout' : device === 'pico' ? 'pi_pico' : device);
                assert.ok(bench.parts.some(candidate => candidate.kind === part));
                const bytes = await readFile(new URL(example.files.rom, root));
                if (extension === '.hex') {
                    const image = bytes.toString('ascii').trim();
                    assert.match(image, /^:[a-f0-9]+\r?\n/i);
                    assert.ok(image.endsWith(':00000001FF'), 'Expected an Intel HEX end-of-file record');
                } else if (extension === '.uf2') {
                    assert.equal(bytes.length % 512, 0);
                    assert.equal(bytes.readUInt32LE(0), 0x0a324655, 'Expected a UF2 block');
                    assert.equal(bytes.readUInt32LE(28), 0xe48bff56, 'Expected the RP2040 UF2 family');
                } else if (extension === '.elf') {
                    assert.equal(example.firmwareChip, 'rp2350');
                    assert.deepEqual([...bytes.subarray(0, 6)], [0x7f, 0x45, 0x4c, 0x46, 1, 1]);
                    assert.equal(bytes.readUInt16LE(18), 0x28, 'Expected an ARM executable');
                } else {
                    assert.ok(bytes.length > 8 && bytes.length <= (device === 'stm32f030' ? 16 : 32) * 1024);
                    assert.equal(bytes.readUInt32LE(4) >>> 24, 8, 'Reset vector must point to on-chip flash');
                }
                ++routes;
            }
        }
    }
    assert.equal(routes, 125);
});
