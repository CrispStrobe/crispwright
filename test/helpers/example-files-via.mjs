// SPDX-License-Identifier: BSD-3-Clause
// Tests that run extracted Circuit methods inject their own fetch stub. The app now reads
// example circuits through fetchExampleFile (src/lib/example-files.js, packed per folder);
// in these sandboxes it is the same stub at the same URL the method used to fetch.
export const exampleFilesVia = fetch => (path, init) =>
    fetch(`examples/${String(path).replace(/^examples\//, '')}`, init);
