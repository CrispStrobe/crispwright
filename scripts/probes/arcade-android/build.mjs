// SPDX-License-Identifier: MPL-2.0
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildAndroid as exportAndroid} from 'crisp-arcade/android';
import {configureArcade} from '../arcade-web/sdk.mjs';

export async function buildAndroid (input, output, id) {
    configureArcade();
    return exportAndroid(input, output, id);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    if (process.argv.length < 4 || process.argv.length > 5) {
        throw new Error('Usage: node build.mjs <game.ts|game.py|pxt.json> output.apk [application.id]');
    }
    console.log(JSON.stringify(await buildAndroid(...process.argv.slice(2))));
}
