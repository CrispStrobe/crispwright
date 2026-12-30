// SPDX-License-Identifier: BSD-3-Clause
// The FTLC compiler pack: an optional user download, never bundled.
import inventory from '../runtime-package-inventory.mjs';
import {remoteToolchainsAllowed} from '../distribution-policy.js';
import {PackError, installPack, openInstallation} from '../asset-packs/pack-store.js';

export const FTLC_PACKAGE_ID = 'ftlc-wasm';
export const FTLC_COMPILER = 'ftlc.wasm.gz';

export const ftlcPackRecord = () => inventory.packages.find(pkg => pkg.id === FTLC_PACKAGE_ID);

/** Offline state: whether the pinned version is on this device. The Worker verifies the bytes it loads. */
export async function inspectFtlcPack ({record = ftlcPackRecord(), openStore = openInstallation} = {}) {
    const installation = await openStore(record.cacheName);
    if (!installation) return {installed: false, complete: false};
    try {
        const pin = record.integrity.artifacts[FTLC_COMPILER];
        const stale = installation.record?.sha256 !== pin.sha256;
        const size = stale ? 0 : (await installation.read(FTLC_COMPILER))?.length;
        return {installed: true, stale, complete: size === pin.bytes, bytes: installation.record?.installedBytes};
    } finally {
        installation.close();
    }
}

/** Download, verify and activate the pinned pack. Stopping (signal) keeps any existing installation. */
export async function installFtlcPack ({record = ftlcPackRecord(), ...options} = {}) {
    if (!remoteToolchainsAllowed()) {
        throw new PackError('unavailable', 'Optional remote compiler packs are disabled in this store build.');
    }
    const {artifacts} = record.integrity;
    const {sha256} = artifacts[FTLC_COMPILER];
    return installPack({name: record.cacheName, generation: `bw-${sha256.slice(0, 16)}`,
        members: record.files.map(path => ({path, url: new URL(path, record.origin).href, ...artifacts[path]})),
        record: {version: record.version, sha256, source: record.origin}, ...options});
}
