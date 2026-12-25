// SPDX-License-Identifier: BSD-3-Clause
// Tests that run extracted Circuit methods inject their own fetch stub. The app now reads
// example circuits through fetchExampleFile (src/lib/example-files.js, packed per folder);
// in these sandboxes it is the same stub at the same URL the method used to fetch.
export const exampleFilesVia = fetch => (path, init) =>
    fetch(`examples/${String(path).replace(/^examples\//, '')}`, init);

// A served pack for tests that read example files from the source tree: the build's
// `examples/<dir>/circuits.json`, built from that folder's circuit*.json files.
import {readdirSync, readFileSync} from 'node:fs';
export const circuitPackOf = (examplesRoot, dir) => Object.fromEntries(
    readdirSync(new URL(`${dir}/`, examplesRoot)).filter(name => /^circuit[^/]*\.json$/.test(name) &&
        name !== 'circuits.json').sort()
        .map(name => [name, JSON.parse(readFileSync(new URL(`${dir}/${name}`, examplesRoot), 'utf8'))]));
