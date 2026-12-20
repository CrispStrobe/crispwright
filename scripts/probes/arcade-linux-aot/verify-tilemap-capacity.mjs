// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const map = color => 'tiles.createTilemap(hex`0100010000`, img`.`, [img`' + color + '`], TileScale.Eight)';
const source = [
    'scene.setBackgroundColor(8)',
    ...Array.from({length: 12}, (_, index) => {
        const color = (index + 2).toString(16);
        return 'tiles.setCurrentTilemap(' + map(color) + ')\npause(60)';
    }),
    'tiles.setCurrentTilemap(' + map('e') + ')'
].join('\n');
const result = await replay('thirteen-tilemap-instances', source, 39,
    {}, [0, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34, 37, 38]);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
