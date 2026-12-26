// SPDX-License-Identifier: BSD-3-Clause
/**
 * One fallback for pinned GitHub raw downloads.
 *
 * GitHub's raw host can refuse a file with 429 or 5xx for minutes while it serves
 * the rest, and it refused CI runners for hours on 25 and 26 December 2026.
 * jsDelivr serves the same repository at the same commit. Use the copy only for
 * bytes the caller verifies (a SHA-256 or git blob pin): the pin, not the host,
 * decides what is accepted. A URL at a branch or tag is never mirrored, and a
 * missing file (4xx other than 408 and 429) is not asked of the mirror.
 *
 * test/raw-mirror.test.mjs holds the census of fetch sites that must use this.
 */
export const RAW_COMMIT = /^https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/([0-9a-f]{40})\/([^?#]+)$/;

/** The jsDelivr URL for a raw URL at a full commit sha, or null. */
export const rawMirrorUrl = url => {
    const match = RAW_COMMIT.exec(String(url));
    return match ? `https://cdn.jsdelivr.net/gh/${match[1]}@${match[2]}/${match[3]}` : null;
};

/** Answers that pass: a later or other request may succeed. */
export const passingStatus = status => status === 408 || status === 429 || status >= 500;

const discard = response => {
    try { response?.body?.cancel?.()?.catch?.(() => {}); } catch (_) { /* nothing to release */ }
};

/**
 * Fetch a raw URL whose bytes the caller verifies; on a passing failure ask jsDelivr
 * at the same commit. Returns the first good response, else the original answer or
 * throws the original error. An aborted signal is never retried elsewhere.
 */
export async function fetchVerifiedRaw (url, fetchImpl, options) {
    const mirror = rawMirrorUrl(url);
    let response, failure;
    try {
        response = await fetchImpl(url, options);
    } catch (error) {
        failure = error;
    }
    if (mirror && !options?.signal?.aborted && (failure || (!response.ok && passingStatus(response.status)))) {
        const copy = await Promise.resolve().then(() => fetchImpl(mirror, options)).catch(() => null);
        if (copy?.ok) {
            discard(response);
            return copy;
        }
        discard(copy);
    }
    if (failure) throw failure;
    return response;
}
