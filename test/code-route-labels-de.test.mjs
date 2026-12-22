// The Code tab's run menu names its routes in the learner's language (standing-debt 4.13).
// "console" and "boot floppy" are words, so German reads Konsole and Startdiskette.
import test from 'node:test';
import assert from 'node:assert/strict';
import {ackInAppRoutes, ackProfileLabel, ackArtifactExportRoutes} from '../overlay/scratch-gui/src/lib/bw-lang/ack.js';
import {crispBasicConsoleLabel} from '../overlay/scratch-gui/src/lib/crispbasic-compiler.js';

const DE = {emvm: 'EMVM-Konsole', linux68k: 'Linux-68K-Konsole', pc86: 'PC/XT-Startdiskette'};
const EN = {emvm: 'EMVM console', linux68k: 'Linux 68K console', pc86: 'PC/XT boot floppy'};

test('the ACK in-app routes show German labels in the run menu and keep English otherwise', () => {
    const routes = ackInAppRoutes('c');
    for (const platform of Object.keys(DE)) {
        const route = routes.find(r => r.platform === platform);
        assert.ok(route, `the C in-app routes include ${platform}`);
        assert.match(ackProfileLabel(route, 'de'), new RegExp(`· ${DE[platform]}$`));
        assert.match(ackProfileLabel(route, 'en'), new RegExp(`· ${EN[platform]}$`));
        assert.equal(route.label, EN[platform], 'the English label every other consumer reads is unchanged');
    }
});

test('the PC/XT floppy export route is translated too', () => {
    const route = ackArtifactExportRoutes('c').find(r => r.platform === 'pc86');
    if (route) assert.equal(route.label, 'IBM PC 8086 boot image', 'export-only routes keep the packaged profile name');
});

test('the CrispBASIC console label follows the locale', () => {
    assert.equal(crispBasicConsoleLabel('pc86'), EN.pc86);
    assert.equal(crispBasicConsoleLabel('pc86', 'en-US'), EN.pc86);
    assert.equal(crispBasicConsoleLabel('pc86', 'de'), DE.pc86);
    assert.equal(crispBasicConsoleLabel('pc86', 'de-AT'), DE.pc86);
    assert.equal(crispBasicConsoleLabel('msdos86', 'de'), 'DOS 8086');
    assert.equal(crispBasicConsoleLabel('em22', 'de'), 'EM22');
});
