// SPDX-License-Identifier: MPL-2.0
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildWeb as exportWeb} from 'crisp-arcade/web';
import {configureArcade} from './sdk.mjs';

export async function buildWeb (input, output) {
    configureArcade();
    return exportWeb(input, output);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    if (process.argv.length !== 4) throw new Error('Usage: node build.mjs <game.ts|game.py|pxt.json> output.html');
    console.log(JSON.stringify(await buildWeb(...process.argv.slice(2))));
}
