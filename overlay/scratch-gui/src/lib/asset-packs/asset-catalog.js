// SPDX-License-Identifier: BSD-3-Clause
/**
 * Every pack the Assets Manager offers, behind one interface, and the page's
 * download queue over them. The Code tab and the manager share this queue, so a
 * download started in one shows in the other.
 */
import inventory from '../runtime-package-inventory.mjs';
import {remoteToolchainsAllowed} from '../distribution-policy.js';
import {ackWasmRevision} from '../bw-lang/ack-packaged-profiles.js';
import {ackOfflineAvailable, inspectAckOffline, installAckOffline, removeAckOffline} from './ack-offline.js';
import {createDownloadQueue} from './download-queue.js';
import {PackError, deletePack, discardPartialPack} from './pack-store.js';
import {FTLC_PACKAGE_ID, inspectFtlcPack, installFtlcPack} from '../ftlc-wasm/ftlc-pack.js';
import {LLVM_PACKAGE_ID, inspectLlvmPack, installLlvmPack, removeLlvmPack} from '../llvm-wasm/llvm-pack.js';
import {MOS_ID} from '../llvm-wasm/llvm-mos.js';
import {GPL_TOOLCHAIN_ORIGIN, inspectToolchain, primeToolchainCache, removeToolchain, setToolchainMode}
    from '../sdcc-wasm/toolchain-source.js';

const record = id => inventory.packages.find(pkg => pkg.id === id);

// A finished download must also pass the pack's own offline inspection.
const checked = async (install, inspect) => {
    await install();
    if (!(await inspect()).complete) throw new PackError('integrity', 'The installed pack did not pass its check.');
};

const llvmPack = id => ({
    inspect: () => inspectLlvmPack({record: record(id)}),
    install: options => checked(() => installLlvmPack({record: record(id), ...options}), () => inspectLlvmPack({record: record(id)})),
    discard: () => discardPartialPack(record(id).cacheName),
    remove: () => removeLlvmPack({record: record(id)})
});

const sdcc = record('sdcc-wasm');
const sdccSizes = Object.fromEntries(sdcc.files.map(name => [name, sdcc.integrity.artifacts[name].bytes]));
const sdccBytes = Object.values(sdccSizes).reduce((sum, bytes) => sum + bytes, 0);
const inspectSdcc = async () => {
    const state = await inspectToolchain();
    return {...state, installed: state.present.length > 0};
};

const pack = (id, details, actions) => {
    const {name, version, compilerLicense} = record(id);
    return Object.freeze({id, name, version, license: compilerLicense.declaredSpdx, licenseUrl: compilerLicense.licenseUrl,
        sourceUrl: compilerLicense.sourceUrl, ...details, ...actions});
};

/** `downloadBytes` is about what travels (servers compress); `bytes` is the space on the device. */
export const ASSET_PACKS = Object.freeze([
    pack(FTLC_PACKAGE_ID, {
        name: 'FTLC', downloadBytes: 7171728, bytes: 7171728,
        about: {en: 'Small, fast C23 and C++23 compiler for console programs.',
            de: 'Kleiner, schneller C23- und C++23-Compiler für Konsolenprogramme.'}
    }, {
        inspect: () => inspectFtlcPack(),
        install: options => checked(() => installFtlcPack(options), inspectFtlcPack),
        discard: () => discardPartialPack(record(FTLC_PACKAGE_ID).cacheName),
        remove: () => deletePack(record(FTLC_PACKAGE_ID).cacheName)
    }),
    pack(LLVM_PACKAGE_ID, {
        name: 'Clang (CrispLLVM)', downloadBytes: 36231539, bytes: 105396260,
        about: {en: 'C and C++20 for WebAssembly and many boards, with completion and syntax checks.',
            de: 'C und C++20 für WebAssembly und viele Boards, mit Vervollständigung und Syntaxprüfung.'}
    }, llvmPack(LLVM_PACKAGE_ID)),
    pack(MOS_ID, {
        name: 'LLVM-MOS', downloadBytes: 26200000, bytes: 70981450,
        about: {en: 'C for the Ben Eater 6502 computer (W65C02).', de: 'C für den 6502-Computer von Ben Eater (W65C02).'}
    }, llvmPack(MOS_ID)),
    pack('sdcc-wasm', {
        name: 'SDCC', downloadBytes: 1697996, bytes: sdccBytes,
        about: {en: 'C for 8051 boards without a connection. Without it, the compiler service builds these programs.',
            de: 'C für 8051-Boards ohne Verbindung. Sonst übersetzt der Compiler-Dienst diese Programme.'}
    }, {
        inspect: inspectSdcc,
        // Whole files only: the largest is 3 MB, so a pause repeats at most one.
        install: async ({signal, onProgress}) => {
            await primeToolchainCache(GPL_TOOLCHAIN_ORIGIN, {signal, sizes: sdccSizes, totalBytes: sdccBytes,
                onProgress: ({name, bytesDone, totalBytes}) => onProgress({file: name, bytes: bytesDone, totalBytes})});
            setToolchainMode('local'); // downloading it is a request to use it
        },
        discard: async () => { if (!(await inspectSdcc()).complete) await removeToolchain(); },
        remove: async () => {
            await removeToolchain();
            setToolchainMode('online'); // or every 8051 build would fail
        }
    }),
    // Part of the app, unlike the packs above: this only keeps it for offline use.
    // Not the simulator that CP/M, DOS and the boards run in: that is most of the app.
    Object.freeze({
        id: 'ack-offline', name: 'ACK', version: ackWasmRevision.slice(0, 9), available: ackOfflineAvailable,
        license: 'BSD-3-Clause', licenseUrl: 'static/ack-wasm-cpm/ACK-Copyright.txt',
        sourceUrl: `https://github.com/CrispStrobe/ack/tree/${ackWasmRevision}`,
        downloadBytes: 17400000, bytes: 57300000,
        about: {en: 'Keeps ACK (C, Pascal, Modula-2, BASIC, Fortran, Occam and Algol 68S) and its EM consoles ready without a connection. ' +
                'CP/M, DOS and boards also need the simulator, which is kept once you have used it.',
            de: 'Hält ACK (C, Pascal, Modula-2, BASIC, Fortran, Occam und Algol 68S) und seine EM-Konsolen ohne Verbindung bereit. ' +
                'CP/M, DOS und Boards brauchen auch den Simulator; er bleibt nach der ersten Nutzung erhalten.'},
        inspect: inspectAckOffline, install: options => checked(() => installAckOffline(options), inspectAckOffline),
        discard: removeAckOffline, remove: removeAckOffline
    })
]);
/** The packs that make sense where this page runs. */
export const offeredPacks = () => ASSET_PACKS.filter(({available}) => !available || available());
export const assetPack = id => ASSET_PACKS.find(item => item.id === id) || null;

/** Dispatched on window with {id} after a pack was installed or removed. */
export const ASSET_PACK_CHANGED = 'bw-asset-pack-changed';
const changed = id => globalThis.window?.dispatchEvent(new CustomEvent(ASSET_PACK_CHANGED, {detail: {id}}));

let queue = null;
export const assetDownloads = () => {
    if (!queue) {
        queue = createDownloadQueue({packOf: id => remoteToolchainsAllowed() ? assetPack(id) : null, onInstalled: changed});
        globalThis.window?.addEventListener('storage', event => { if (event.key === 'bw-asset-queue') queue.reload(); });
    }
    return queue;
};

/** Take a pack off this device, and out of the queue. */
export async function removeAssetPack (id) {
    await assetDownloads().remove(id);
    await assetPack(id).remove();
    changed(id);
}

const FAVOURITES = 'bw-asset-favourites';
export const favouritePacks = (storage = globalThis.localStorage) => {
    try {
        const saved = JSON.parse(storage.getItem(FAVOURITES) || '[]');
        return Array.isArray(saved) ? saved.filter(id => assetPack(id)) : [];
    } catch { return []; }
};
export const setFavouritePack = (id, favourite, storage = globalThis.localStorage) => {
    const next = [...favouritePacks(storage).filter(other => other !== id), ...(favourite ? [id] : [])];
    try { storage.setItem(FAVOURITES, JSON.stringify(next)); } catch { /* kept for this page only */ }
    return next;
};
