// SPDX-License-Identifier: BSD-3-Clause
import {defaultImageFetcher, sha256Hex} from './activate.js';
import {createFreedosGuest, dosText} from './freedos-guest.js';
import {decodeZipImplode} from './zip-implode.js';
import {readGuestFileBytes} from './guest-file-bytes.js';
import {readDosFloppyFiles, writeDosFloppyFiles} from './kim1-xkim-fat.js';
import {pcXtFloppy} from './local-floppy.js';

export const berkeleyLogoProjectUrl = 'https://people.eecs.berkeley.edu/~bh/logo.html';
export const berkeleyLogoDosUrl = 'https://people.eecs.berkeley.edu/~bh/downloads/blogo.exe';
const release = {
    url: berkeleyLogoDosUrl,
    size: 1116327,
    sha256: '5016ea9530e9645a67360945c3408083c01970a55ea83f5ee3c4691af70e426d'
};

// Offsets refer to the exact INSTALLU.EXE inside the SHA-256 pinned outer ZIP.
const members = [
    {name: 'BL.EXE', offset: 137845, packed: 107296, size: 229626, flags: 0,
        sha256: '55fc8d1e65019f9147909ca92eba0d795441c8e2eb0a27e57ed1d0894fbaf444'},
    {name: 'GPL', offset: 245182, packed: 7250, size: 18317, flags: 6,
        sha256: '4cba25dfea9f5cf0454c4cfee27091740f8e556196330c010d1fbe35235dc59e'},
    {name: 'README', offset: 252476, packed: 2696, size: 5208, flags: 0,
        sha256: '020f258870dcd87fd58a7cee23ca14370e9d0475c6478a01bc8fe2859fbadef0'}
];

const extendedMembers = [
    {name: 'UCBLOGO.EXE', offset: 15561, packed: 122240, size: 252430, flags: 0,
        sha256: '6d0ac14561cdbc5456d7449b3f8ef178fa347fb5b0bb8acf12445126b75c38f7'},
    {name: 'ZPM.EXE', offset: 255313, packed: 58326, size: 93142, flags: 0,
        sha256: '5981ef33a313907f6e2c47bfab3a4eb7dd8f1816d2e702b03a897d8de913ea9c'},
    {name: 'MESSAGES', offset: 1055240, packed: 1490, size: 2581, flags: 0,
        sha256: '314bd6339b415a8afaadf25459e89fc18a4d319a54187dbeb1112415e2b135ec'}
];

async function unpackLogoFiles (bytes, entries, signal) {
    signal?.throwIfAborted();
    const {default: JSZip} = await import('jszip');
    signal?.throwIfAborted();
    const outer = await JSZip.loadAsync(bytes);
    signal?.throwIfAborted();
    const installer = await outer.file('INSTALLU.EXE').async('uint8array');
    const files = [];
    for (const {name, offset, packed, size, flags, sha256} of entries) {
        signal?.throwIfAborted();
        const contents = decodeZipImplode(installer.subarray(offset, offset + packed), size, flags);
        const hash = await sha256Hex(contents);
        signal?.throwIfAborted();
        if (hash !== sha256) throw new Error(`Berkeley Logo ${name} checksum differs.`);
        files.push({name, bytes: contents});
    }
    return files;
}

const sourceFile = 'SQUARE.LGO';
const square = [
    'to square :side',
    '  repeat 4 [fd :side rt 90]',
    'end'
];
export const logoStarter = [...square, '', 'cs square 60 ht', ''].join('\n');

function logoProgram (source) {
    if (typeof source !== 'string' || !source.trim() || source.length > 48 * 1024 || /[^\x20-\x7e\t\r\n]/.test(source)) {
        throw new Error('Enter a nonempty ASCII Logo program of at most 48 KiB.');
    }
    const lines = source.replace(/\r\n?/g, '\n').split('\n');
    if (lines.at(-1) === '') lines.pop();
    return {name: sourceFile, bytes: dosText(lines)};
}

const logoStartup = runSource => ['SET FG_DISPLAY=CGAHIRES', runSource ? `BL ${sourceFile}` : 'BL'];

function enableSourceExport (media) {
    media.config.widgets[0].config.floppyExportFile = sourceFile;
    return media;
}

async function downloadLogoInterpreter (signal) {
    const {bytes} = await defaultImageFetcher({url: release.url, bytes: release.size, sha256: release.sha256}, {signal});
    return unpackLogoFiles(bytes, members, signal);
}

export async function createBerkeleyLogoMachine (floppy, signal, source, readInterpreter = downloadLogoInterpreter) {
    signal?.throwIfAborted();
    const program = logoProgram(source === undefined ? square.join('\n') : source);
    const media = await createFreedosGuest(floppy, {
        title: 'Berkeley Logo 3.6',
        machine: 'i8086',
        floppyFormat: '120m',
        readFiles: async () => [...await readInterpreter(signal), program],
        startup: logoStartup(source !== undefined)
    }, signal);
    signal?.throwIfAborted();
    return enableSourceExport(media);
}

async function openSavedLogo (floppy, signal) {
    const size = 1200 * 1024;
    if (floppy?.size !== size) return null;
    const bytes = await readGuestFileBytes(floppy, size, 'Berkeley Logo floppy', signal);
    let files;
    try {
        files = readDosFloppyFiles(bytes);
    } catch {
        // The original boot media reader reports invalid or damaged inputs.
        return null;
    }
    const source = files.find(file => file.name === sourceFile);
    if (!source) return null;
    const interpreter = files.find(file => file.name === members[0].name);
    const checksum = interpreter && await sha256Hex(interpreter.bytes);
    signal?.throwIfAborted();
    if (checksum !== members[0].sha256) {
        throw new Error('The saved Berkeley Logo floppy is missing the verified BL.EXE interpreter.');
    }
    const text = new TextDecoder().decode(source.bytes).replace(/\r\n?/g, '\n');
    logoProgram(text);
    return {bytes, text};
}

export function readBerkeleyLogoCode (floppy) {
    let interpreter;
    const readInterpreter = async signal => {
        if (!interpreter) interpreter = await downloadLogoInterpreter(signal);
        return interpreter;
    };
    return {
        language: 'logo', machine: 'i8086', title: 'Berkeley Logo (DOS)', text: logoStarter,
        rebuild: (source, signal) => createBerkeleyLogoMachine(floppy, signal, source, readInterpreter)
    };
}

export async function openBerkeleyLogoCode (floppy, signal) {
    signal?.throwIfAborted();
    const saved = await openSavedLogo(floppy, signal);
    if (!saved) return readBerkeleyLogoCode(floppy);
    return {
        language: 'logo', machine: 'i8086', title: 'Berkeley Logo (DOS)', text: saved.text,
        rebuild: (source, rebuildSignal) => {
            rebuildSignal?.throwIfAborted();
            const bytes = writeDosFloppyFiles(saved.bytes, [logoProgram(source),
                {name: 'FDAUTO.BAT', bytes: dosText(['@ECHO OFF', ...logoStartup(true)])}]);
            return enableSourceExport(pcXtFloppy({title: 'Berkeley Logo 3.6', bytes, cylinders: 80, sectors: 15,
                provenance: {source: 'local-berkeley-logo-workspace'}}));
        }
    };
}

export async function createBerkeleyLogo53Machine (floppy, signal, archive) {
    signal?.throwIfAborted();
    if (archive?.size !== release.size) throw new Error('Choose the official Berkeley Logo DOS blogo.exe archive.');
    const bytes = await readGuestFileBytes(archive, release.size, 'Berkeley Logo DOS archive', signal);
    signal?.throwIfAborted();
    const hash = await sha256Hex(bytes);
    signal?.throwIfAborted();
    if (hash !== release.sha256) {
        throw new Error('The Berkeley Logo DOS archive checksum differs.');
    }
    return createFreedosGuest(floppy, {
        title: 'Berkeley Logo 5.3',
        readFiles: () => unpackLogoFiles(bytes, extendedMembers, signal),
        startup: ['PATH A:\\', 'SET LOGOLIB=A:\\', 'SET FG_DISPLAY=VGA13', 'UCBLOGO']
    }, signal);
}
