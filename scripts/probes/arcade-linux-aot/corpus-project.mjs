// SPDX-License-Identifier: BSD-3-Clause
import {createHash} from 'node:crypto';

// File maps are identified by their sorted keys, independent of JSON layout.
export function readCorpusProject (bytes) {
    const files = JSON.parse(bytes.toString('utf8'));
    if (!files || typeof files !== 'object' || Array.isArray(files) ||
        Object.values(files).some(text => typeof text !== 'string')) {
        throw new Error('Expected a MakeCode project file map.');
    }
    const sorted = Object.fromEntries(Object.keys(files).sort().map(key => [key, files[key]]));
    const sha256 = createHash('sha256').update(JSON.stringify(sorted)).digest('hex');
    return {files, sha256};
}
