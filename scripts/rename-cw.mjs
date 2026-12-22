#!/usr/bin/env node
/**
 * RENAME-CW: the crispwright-side rewrite for the GitHub renames
 * brickwright -> crispwright, bw-board -> cw-board, bw-circuit-ui -> cw-circuit-ui,
 * brickwright-bridges -> crispwright-bridges and bw-parts -> cw-parts.
 * notes/rename-cw.md records the classification and every decision.
 *
 *   node scripts/rename-cw.mjs            apply every rule (idempotent)
 *   node scripts/rename-cw.mjs --check    list what a rule would still change;
 *                                         exit 1 if anything is left
 *   node scripts/rename-cw.mjs --report   count the remaining old-name occurrences
 *                                         by KEPT / DEFERRED class (no writes)
 *
 * The sweep is split into ordered phases so it can land while other PRs keep
 * merging. Only the phases in APPLIED are rules; the rest are DEFERRED classes
 * that `--report` counts and notes/rename-cw.md schedules. A later phase moves a
 * class from DEFERRED into RULES. Re-run the script after a rebase or merge
 * instead of resolving rename conflicts by hand.
 *
 * Files under EXCLUDED are never touched: historical records (HISTORY.md, lanes/,
 * receipts and validation evidence, some of it digest-sealed), vendored and built
 * assets, license texts, lockfiles and generated output.
 */
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Paths never rewritten, with the reason recorded in notes/rename-cw.md. */
export const EXCLUDED = [
    // historical records stay as written
    /^HISTORY\.md$/,
    /^lanes\//,
    /^docs\/receipts\//,
    /^docs\/validation\//,
    /^docs\/evidence\//,
    /^docs\/generated\//,
    /(^|\/)validation\//,
    /^test\/fixtures\//,
    /^docs\/REPOSITORY-RENAME\.md$/,
    /(^|[/_-])20\d\d-?[01]\d-?[0-3]\d([/_.-]|$)/, // dated reports and snapshots
    // repository identity and the rename tooling itself
    /^scripts\/lib\/brickwright-repository\.mjs$/,
    /^scripts\/check-brickwright-rename-readiness\.mjs$/,
    /^scripts\/rename-cw\.mjs$/,
    /^test\/rename-cw\.test\.mjs$/,
    /^notes\/rename-cw\.md$/,
    // vendored, built and legal texts
    // overlay examples are synced from sb3-creator (scripts/sync-examples.mjs, vendor-freshness):
    // renaming them here makes them stale; the rename belongs upstream in sb3-creator
    /^(overlay|packages)\/scratch-gui\/examples\//,
    // sealed completed studies (test/pin-move-chain.test.mjs SEALED_STUDY_FILES): their bytes are
    // the consumed experiment; any change needs a reviewed reverse hunk, not a rename
    /^\.github\/workflows\/(reference-qualified-instruments|circuit-instrument-regression)\.yml$/,
    /^scripts\/lib\/(reference-qualified-circuits|instrument-regression-cases)\.mjs$/,
    /^scripts\/read-reference-qualified-instruments\.py$/,
    /^(scripts|test)\/reference-qualified-instrument-study(\.test)?\.mjs$/, // keyed by the sealed SOURCES
    // historical-evidence machinery: frozen readers, reviewed inverse hunks and the pin-move
    // chain bind historical bytes and historical package keys (bw-circuit-ui) by design
    /^test\/helpers\/reviewed-/,
    /^test\/pin-move-chain\.test\.mjs$/,
    /^test\/(i80386-hdd-gui-actual|x86-v10-cui-witness-pin)\.test\.mjs$/,
    /^scripts\/(run-i80386-hdd-gui-actual|read-i80386-hdd-gui-originals)\.py$/,
    // tests whose old names are the subject under test (former URLs that must be refused, the
    // vendored crispbasic catalog, fixture fetch lines, identity forms of the bw-board key):
    // edited by hand where the rename reaches them
    /^test\/(arcade-numeric-provenance|arcade-official-authoring-provenance|crispbasic-board-target-identity|fetch-pinning|package-provenance)\.test\.mjs$/,
    // vendored or generated: flasher.js is stc-compiler's file at its pin (scripts/sync-flasher.mjs,
    // flasher-source-provenance); pascual-translator-pins.js is generated against its lock
    // (scripts/package-pascual-translator.mjs)
    /^(overlay|packages)\/scratch-gui\/src\/lib\/flasher\.js$/,
    /^(overlay|packages)\/scratch-gui\/src\/lib\/bw-lang\/pascual-translator-pins\.js$/,
    // hash-approved: the x86 HDD workflow (test/fixtures/i80386-repository-identity-review.json).
    // (The native benchmark proof is renamed; its approved hash moved with a reviewed note in
    // scripts/lib/native-benchmark-fetch-pin.mjs.)
    /^\.github\/workflows\/i80386-hdd-gui-actual\.yml$/,
    // byte-held by test/i80386-hdd-gui-actual.test.mjs (internal V8 tag isolation); comments only
    /^\.github\/workflows\/(ack-z80-cpm|basic-oracle|makecode-arcade-bases|pascal-ack-image|target-performance)\.yml$/,
    // sealed study: the README is one of the source files its workflow binds (run.py SOURCE)
    /^scripts\/i80386-native-font-selection\//,
    /^packages\/crisp-basic\//, // CrispStrobe/crispbasic at the pin, blob-identical (crispbasic-vendor-identity)
    /^docs\/app-store-metadata\.md$/, // store listing text: the app's store name is an owner decision
    /^(overlay|packages)\/scratch-gui\/static\//,
    /(^|\/)dist\//,
    /(^|\/)(LICENSE|COPYING|NOTICE)[^/]*$/,
    /^licenses\//,
    /^THIRD-PARTY-NOTICES\.md$/,
    // lockfiles and JSON data (evidence, manifests, pinned provenance)
    /(^|\/)package-lock\.json$/,
    /\.json$/
];

const OWNER = '[Cc]risp[Ss]trobe';
const HOSTS = '(?:https?:\\/\\/)?(?:www\\.)?(?:github\\.com|api\\.github\\.com\\/repos|raw\\.githubusercontent\\.com|codeload\\.github\\.com)';

const isMarkdown = file => /\.md$/i.test(file);

/** Phases whose rules are applied (and enforced by --check). */
export const APPLIED = ['A', 'B', 'C'];

export const RULES = [
    {
        id: 'A1-repo-url',
        phase: 'A',
        what: 'GitHub URLs of this repository under its old names (brickwright, brickwright-lite), in Markdown',
        files: isMarkdown,
        pattern: new RegExp(`(${HOSTS}\\/${OWNER})\\/brickwright(?:-lite)?(?![\\w-])`, 'g'),
        replace: '$1/crispwright'
    },
    {
        id: 'A2-sibling-slug',
        phase: 'A',
        what: 'owner/repo slugs (and URLs) of the renamed sibling repositories, in Markdown',
        files: isMarkdown,
        pattern: new RegExp(`(\\b${OWNER})\\/(bw-board|bw-circuit-ui|bw-parts|brickwright-bridges)(?![\\w-])`, 'g'),
        replace: (_m, owner, repo) => `${owner}/${SIBLINGS[repo]}`
    },
    {
        id: 'A3-prose-name',
        phase: 'A',
        what: 'the product name as a standalone word in Markdown prose',
        files: isMarkdown,
        // Not part of a path, identifier, hyphenated name, file name or `code span`.
        pattern: /(?<![\w/.\-@#$\\`])Brick[Ww]right(?![\w\-/\\]|\.[\w]| Legacy)/g,
        replace: 'CrispWright'
    },
    {
        id: 'B1-repo-url',
        phase: 'B',
        what: 'A1 outside Markdown: code, tests, workflows',
        files: file => !isMarkdown(file),
        pattern: new RegExp(`(${HOSTS}\\/${OWNER})\\/brickwright(?:-lite)?(?![\\w-])`, 'g'),
        replace: '$1/crispwright'
    },
    {
        id: 'B2-sibling-slug',
        phase: 'B',
        what: 'A2 outside Markdown: code, tests, workflows',
        files: file => !isMarkdown(file),
        pattern: new RegExp(`(\\b${OWNER})\\/(bw-board|bw-circuit-ui|bw-parts|brickwright-bridges)(?![\\w-])`, 'g'),
        replace: (_m, owner, repo) => `${owner}/${SIBLINGS[repo]}`
    },
    {
        id: 'C1-package-cw-circuit-ui',
        phase: 'C',
        what: 'the circuit designer package key: imports, node_modules paths, pins, CI outputs, notices',
        files: () => true,
        pattern: /(?<![\w])bw-circuit-ui(?![\w])/g,
        replace: 'cw-circuit-ui'
    },
    {
        id: 'B3-package-cw-board',
        phase: 'B',
        what: 'the engine package key bw-board: imports, node_modules paths, pins, CI outputs, notices',
        files: () => true,
        // Not a longer name: bw-boards (module prefix), bw-board-ready (event), --bw-board-dir (flag).
        pattern: /(?<![\w])bw-board(?![\w-])/g,
        replace: 'cw-board'
    },
    {
        id: 'B4-moved-paths',
        phase: 'B',
        what: 'in-repo files and directories named after bw-board and bw-parts (moved with git mv)',
        files: () => true,
        pattern: /(?<![\w])bw-(board-census|board-ci|board-strip|board-rp2040-bootrom-flash-funcs|parts-conformance|parts)(?![\w])/g,
        replace: 'cw-$1'
    }
];

const SIBLINGS = {
    'bw-board': 'cw-board',
    'bw-circuit-ui': 'cw-circuit-ui',
    'bw-parts': 'cw-parts',
    'brickwright-bridges': 'crispwright-bridges'
};

/**
 * Old-name occurrences that intentionally remain. Every span matched here is
 * masked before --report classifies the rest. Keep reasons in notes/rename-cw.md.
 */
export const KEPT = [
    {id: 'vercel-host', pattern: /brickwright(?:-lite|-legacy)?\.vercel\.app/gi},
    {id: 'version-json', pattern: /brickwright-version\.json/g},
    {id: 'pages-urls', pattern: /crispstrobe\.github\.io\/[\w/.-]*brickwright[\w-]*/gi},
    {id: 'other-repos', pattern: new RegExp(`${OWNER}\\/brickwright-(?:cad|media-lab|spike-prime-fw|legacy)\\b`, 'g')},
    {id: 'historical-slugs', pattern: new RegExp(`(?<!(?:github\\.com|githubusercontent\\.com|\\/repos)\\/)${OWNER}\\/brickwright(?:-lite)?(?![\\w-])`, 'g')},
    {id: 'persisted-keys', pattern: /brickwright\.(?:trial|[a-z]+)\.[\w.-]*|brickwright[-_](?:state|sync|design)\b/g},
    {id: 'wasm-target', pattern: /wasm32-brickwright/g},
    {id: 'bundle-id', pattern: /com\.crispstrobe\.brickwright[\w.-]*/g},
    // packages/crisp-basic's own source directory (vendored from crispbasic, renamed upstream)
    {id: 'crispbasic-assembler-dir', pattern: /assembler\/bw-board\b/g},
    {id: 'legacy-product', pattern: /Brick[Ww]right Legacy/g},
    {id: 'license-holder', pattern: /(?:[Cc]opyright (?:\(c\) )?\d{4}(?:-\d{4})?,?\s+)?Brick[Ww]right\s+contributors|[Cc]opyright (?:\(c\) )?\d{4}(?:-\d{4})?,?\s+Brick[Ww]right/g}
];

/** Classes scheduled for later phases (see notes/rename-cw.md). */
export const DEFERRED = [
    {id: 'D-bw-board-identifier', phase: 'D', pattern: /bw-board/gi},
    {id: 'D-identifier', phase: 'D', pattern: /brick-?wright/gi}
];

const RESIDUE = /brick-?wright|bw-board|bw-circuit-ui|bw-parts/gi;

/**
 * Files copied from sb3-creator by scripts/sync-sb3creator.mjs (sb3-creator-vendor-identity,
 * vendor-freshness): their rename happens upstream and arrives with the next sync.
 */
export const SB3_CREATOR_SYNCED = (() => {
    try {
        const sync = readFileSync(path.join(ROOT, 'scripts/sync-sb3creator.mjs'), 'utf8');
        return new Set([...sync.matchAll(/path\.join\(lib, '([^']+)'\)/g)]
            .flatMap(([, name]) => [`overlay/scratch-gui/src/lib/${name}`, `packages/scratch-gui/src/lib/${name}`]));
    } catch {
        return new Set();
    }
})();

/** Extension bundles vendored byte-for-byte from CrispStrobe/extensions (bundled-extensions-match-upstream). */
const {MAP: UPSTREAM_BUNDLES} = await import('./spike/bundled-upstream.mjs');
export const EXTENSIONS_VENDORED = new Set(Object.keys(UPSTREAM_BUNDLES)
    .map(id => `overlay/scratch-vm/src/extensions/crispstrobe/${id}/index.js`));

export const isExcluded = file => SB3_CREATOR_SYNCED.has(file) || EXTENSIONS_VENDORED.has(file) ||
    EXCLUDED.some(re => re.test(file));

function trackedFiles(root) {
    return execFileSync('git', ['ls-files', '-z'], {cwd: root, maxBuffer: 1 << 28, encoding: 'utf8'})
        .split('\0').filter(Boolean);
}

function readText(root, file) {
    let buffer;
    try {
        buffer = readFileSync(path.join(root, file));
    } catch {
        return null; // deleted in the working tree, or a submodule
    }
    if (buffer.length > 8 * 1024 * 1024) return null;
    if (buffer.subarray(0, 8192).includes(0)) return null;
    return buffer.toString('utf8');
}

const activeRules = () => RULES.filter(rule => APPLIED.includes(rule.phase));

const keptSpans = text => KEPT.flatMap(keep => [...text.matchAll(keep.pattern)]
    .map(m => [m.index, m.index + m[0].length]));

/** Apply the active rules to one text. Returns {text, hits: [{rule, line, match}]}. */
export function rewrite(file, text) {
    const hits = [];
    let out = text;
    for (const rule of activeRules()) {
        if (!rule.files(file)) continue;
        rule.pattern.lastIndex = 0;
        const kept = keptSpans(out);
        out = out.replace(rule.pattern, (...args) => {
            const match = args[0];
            const offset = args[args.length - 2];
            const source = args[args.length - 1];
            // A KEPT identifier is never rewritten, whichever rule would reach it.
            if (kept.some(([start, end]) => offset < end && offset + match.length > start)) return match;
            hits.push({rule: rule.id, line: source.slice(0, offset).split('\n').length, match});
            return typeof rule.replace === 'function' ? rule.replace(...args) : match.replace(
                new RegExp(rule.pattern.source, rule.pattern.flags.replace('g', '')), rule.replace);
        });
    }
    return {text: out, hits};
}

/** Count residue occurrences by KEPT / DEFERRED class. */
export function classify(text) {
    const counts = {};
    let masked = text;
    for (const keep of KEPT) {
        keep.pattern.lastIndex = 0;
        masked = masked.replace(keep.pattern, m => {
            if (RESIDUE.test(m)) counts[`kept:${keep.id}`] = (counts[`kept:${keep.id}`] || 0) + 1;
            RESIDUE.lastIndex = 0;
            return ' '.repeat(m.length);
        });
    }
    for (const match of masked.matchAll(RESIDUE)) {
        const cls = DEFERRED.find(d => {
            d.pattern.lastIndex = 0;
            return d.pattern.test(match[0]);
        });
        const key = cls ? `deferred:${cls.id}` : 'unclassified';
        counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
}

export function run({root = ROOT, mode = 'apply', log = console.log} = {}) {
    const files = trackedFiles(root);
    const changed = [];
    const totals = {};
    let excludedResidue = 0;
    for (const file of files) {
        const text = readText(root, file);
        // gate-shapes-allow: null is a binary file, which has no prose to rename.
        if (text === null) continue;
        if (isExcluded(file)) {
            if (mode === 'report') excludedResidue += (text.match(RESIDUE) || []).length;
            continue;
        }
        const {text: next, hits} = rewrite(file, text);
        if (hits.length) {
            changed.push({file, hits});
            if (mode === 'apply') writeFileSync(path.join(root, file), next);
        }
        if (mode === 'report') {
            for (const [key, n] of Object.entries(classify(next))) totals[key] = (totals[key] || 0) + n;
        }
    }
    if (mode === 'check') {
        for (const {file, hits} of changed) {
            for (const hit of hits) log(`${file}:${hit.line}: [${hit.rule}] ${hit.match}`);
        }
        log(changed.length
            ? `rename-cw --check: ${changed.reduce((n, c) => n + c.hits.length, 0)} old-name occurrence(s) in ${changed.length} file(s); run node scripts/rename-cw.mjs`
            : `rename-cw --check: OK (phases ${APPLIED.join(',')} applied)`);
    } else if (mode === 'apply') {
        log(`rename-cw: rewrote ${changed.reduce((n, c) => n + c.hits.length, 0)} occurrence(s) in ${changed.length} file(s)`);
    } else {
        totals['excluded-paths'] = excludedResidue;
        log(JSON.stringify(Object.fromEntries(Object.entries(totals).sort()), null, 2));
    }
    return {changed, totals};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const args = process.argv.slice(2);
    const mode = args.includes('--check') ? 'check' : args.includes('--report') ? 'report' : 'apply';
    const {changed} = run({mode});
    if (mode === 'check' && changed.length) process.exitCode = 1;
}
