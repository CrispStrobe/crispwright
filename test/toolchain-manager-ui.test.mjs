/**
 * The Toolchains dialog chooses how 8051 programs are built; the Assets Manager
 * downloads, pauses and removes the compiler. These assert what makes the pair a
 * manager rather than a toggle, and the one thing that makes it lawful: the
 * licence is disclosed where the download is decided.
 *
 * Source-level. The queue and the storage behind it have their own tests
 * (asset-download-queue, asset-pack-store); scripts/verify-asset-manager.mjs
 * drives the window in a browser.
 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = p => readFileSync(p, 'utf8');
const MANAGER = 'overlay/scratch-gui/src/lib/toolchain-manager.js';
const MIRROR = 'packages/scratch-gui/src/lib/toolchain-manager.js';
const ASSETS = 'overlay/scratch-gui/src/components/asset-manager/asset-manager.jsx';
const CATALOG = 'overlay/scratch-gui/src/lib/asset-packs/asset-catalog.js';
const MENU = 'overlay/scratch-gui/src/components/menu-bar/settings-menu.jsx';
const BOOT = 'overlay/scratch-gui/src/playground/render-gui.jsx';

test('the manager is reachable from the Settings menu, not only from a URL', () => {
    const menu = read(MENU);
    assert.match(menu, /emit\('bw-open-toolchain-manager'\)/,
        'no Settings entry opens the manager — the switch would still be console-only');
    const boot = read(BOOT);
    assert.match(boot, /initToolchainManager/,
        'the listener is never registered, so the menu item would do nothing');
    assert.match(read(MANAGER), /addEventListener\('bw-open-toolchain-manager'/);
    assert.match(menu, /emit\('bw-open-asset-manager'\)/);
    assert.match(menu, /<AssetManager \/>/);
    assert.match(read(ASSETS), /addEventListener\('bw-open-asset-manager'/);
});

test('it offers both routes and says what each COSTS, not just its name', () => {
    const src = read(MANAGER);
    assert.match(src, /bw-toolchain-mode-online/);
    assert.match(src, /bw-toolchain-mode-local/);
    // A label that only names a mode leaves the user to guess the consequence.
    assert.match(src, /sent to the compiler service/i, 'the online row must say where the program goes');
    assert.match(src, /offline/i, 'the local row must say what it buys');
    assert.match(src, /1\.7 MB/, 'and what it costs to download');
});

test('THE LICENCE IS DISCLOSED WHERE THE DOWNLOAD IS DECIDED', () => {
    const src = read(MANAGER);
    assert.match(src, /GPL-2\.0-or-later/, 'the licence must be named, not implied');
    assert.match(src, /SDCC \(Small Device C Compiler\) 4\.5\.0/, 'and the software and version named');
    assert.match(src, /not the licence of this application/i,
        'the point is the DIFFERENCE from this app, which is why it downloads separately');
    assert.match(src, /github\.com\/CrispStrobe\/sdcc-wasm/,
        'the written offer of source must be reachable from here');
    assert.match(src, /bw-toolchain-licence/, 'and findable by a gate');
    assert.match(read(ASSETS), /href=\{licenseUrl\}/, 'the row with the Download button links the licence');
    assert.match(read(ASSETS), /href=\{sourceUrl\}/, 'and the source');
});

test('it is a manager: every pack can be queued, paused, stopped, moved, starred and removed', () => {
    const src = read(ASSETS);
    for (const what of ['pause', 'resume', 'stop', 'up', 'down', 'dequeue']) {
        assert.match(src, new RegExp(`action\\('${what}'`), `a queued download has no ${what} control`);
    }
    for (const id of ['bw-asset-add-', 'bw-asset-remove-', 'bw-asset-favourite-']) assert.ok(src.includes(id), id);
    assert.match(src, /<progress/);
    assert.match(read(MANAGER), /bw-open-asset-manager/, 'the 8051 dialog leads there');
    // Weighted, because two of nine files are 62% of the wire.
    assert.match(read(CATALOG), /bytesDone/, 'progress must be by bytes, or the bar stalls on the big file');
});

test('the two settings cannot disagree after an action', () => {
    const src = read(CATALOG);
    // Downloading it is a request to use it; removing it means it cannot be used.
    assert.match(src, /setToolchainMode\('local'\)/,
        'a completed download must select the local route, or the download was pointless');
    assert.match(src, /setToolchainMode\('online'\)/,
        'removing it must leave the online route, or every build fails with the toolchain absent');
});

test('closing the window does not cancel a download', () => {
    const src = read(ASSETS);
    const close = src.slice(src.indexOf('handleClose = '), src.indexOf('handleKeyDown = '));
    assert.match(close, /open: false/);
    assert.doesNotMatch(close, /assetDownloads|abort/,
        'closing a dialog is not a decision about the download');
});

test('the overlay and its tracked mirror agree', () => {
    assert.equal(read(MANAGER), read(MIRROR),
        'integrate.mjs copies overlay -> packages; a fix to one only survives until the next integrate');
});
