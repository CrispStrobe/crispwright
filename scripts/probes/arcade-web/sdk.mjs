// SPDX-License-Identifier: MPL-2.0
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

// Reuse the integrated editor's SDK. The compiler checks all four files
// against its own hashes before running PXT. Never download during a build.
export function configureArcade () {
    const root = new URL('../../../', import.meta.url);
    const sdk = new URL('packages/scratch-gui/static/makecode/arcade', root);
    if (existsSync(sdk)) process.env.CRISP_ARCADE_SDK ??= fileURLToPath(sdk);
    process.env.BW_ARCADE_EXTENSION_CACHE ??= fileURLToPath(new URL('.cache/arcade-extensions', root));
}
