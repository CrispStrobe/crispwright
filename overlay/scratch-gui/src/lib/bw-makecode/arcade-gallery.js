// SPDX-License-Identifier: BSD-3-Clause
const schema = 'crispwright/arcade-gallery/v1';
const digest = /^[a-f0-9]{64}$/;
const permissiveLicenses = new Set(['MIT', 'BSD-2-Clause', 'BSD-3-Clause', 'Apache-2.0', 'CC0-1.0', 'ISC', 'Zlib']);
const root = baseUrl => new URL('static/arcade-gallery/', baseUrl);

async function galleryFile(url, signal, fetcher) {
    const response = await fetcher(url.href, {signal});
    if (!response.ok) throw new Error('Arcade gallery file could not be loaded');
    return response;
}

export async function readArcadeGallery(baseUrl, {signal, fetcher = globalThis.fetch} = {}) {
    const directory = root(baseUrl);
    const response = await galleryFile(new URL('catalog.json', directory), signal, fetcher);
    const catalog = await response.json();
    if (catalog.schema !== schema || !Array.isArray(catalog.entries)) throw new Error('Invalid Arcade gallery');
    const seen = new Set();
    return catalog.entries.map(entry => {
        if (!/^[a-z0-9-]+$/.test(entry.id) || seen.has(entry.id) || entry.tier !== 'A' || !permissiveLicenses.has(entry.license) ||
            typeof entry.title !== 'string' || typeof entry.instructions !== 'string' ||
            entry.source !== entry.id + '.ts' || entry.screenshot !== entry.id + '.png' ||
            !/^LICENSE-[a-zA-Z0-9.-]+\.txt$/.test(entry.notice) || !digest.test(entry.sourceSha256) ||
            !/^https:\/\//.test(entry.sourceUrl)) {
            throw new Error('Invalid Arcade gallery entry');
        }
        seen.add(entry.id);
        return {...entry, screenshotUrl: new URL(entry.screenshot, directory).href,
            noticeUrl: new URL(entry.notice, directory).href};
    });
}

export async function readArcadeGalleryProject(entry, baseUrl, {signal, fetcher = globalThis.fetch} = {}) {
    if (!/^[a-z0-9-]+$/.test(entry.id) || entry.source !== entry.id + '.ts' || !digest.test(entry.sourceSha256))
        throw new Error('Invalid Arcade gallery source');
    const response = await galleryFile(new URL(entry.source, root(baseUrl)), signal, fetcher);
    const bytes = await response.arrayBuffer();
    const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))]
        .map(byte => byte.toString(16).padStart(2, '0')).join('');
    if (hash !== entry.sourceSha256) throw new Error('Arcade gallery source checksum differs');
    return {
        'pxt.json': JSON.stringify({name: entry.title, files: ['main.ts'], dependencies: {device: '*'}}),
        'main.ts': new TextDecoder().decode(bytes)
    };
}
