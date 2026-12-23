# RENAME-CW: Brickwright → CrispWright, bw-* → cw-*

The GitHub repositories are already renamed and redirect from their old names
(checked 2026-12-22 with `gh api repos/CrispStrobe/<old>`):

| Old name | Current repository | Notes |
| --- | --- | --- |
| `brickwright`, `brickwright-lite` | `CrispStrobe/crispwright` (ID 1291854269) | both old names redirect |
| `bw-board` | `CrispStrobe/cw-board` | package `name` already `cw-board` |
| `bw-circuit-ui` | `CrispStrobe/cw-circuit-ui` | package `name` still `bw-circuit-ui` until cw-circuit-ui#299 merges |
| `brickwright-bridges` | `CrispStrobe/crispwright-bridges` | |
| `bw-parts` | `CrispStrobe/cw-parts` | |
| `brickwright-cad` | `CrispStrobe/CrispCAD` | separate project, not part of this sweep |
| `brickwright-media-lab`, `brickwright-spike-prime-fw`, `brickwright-legacy` | unchanged | still their real names |

`scripts/rename-cw.mjs` performs the crispwright-side rewrite. It is idempotent.
`--check` lists every file:line an applied rule would still change, and
`test/rename-cw.test.mjs` runs it, so a regression fails by name. `--report`
counts what is left by class. After a rebase or merge, re-run the script; do
not resolve rename conflicts by hand.

## Counts (tracked files, 2026-12-22, origin/main 0cb84bce95 + this PR)

| | before | after phase A |
| --- | --- | --- |
| files mentioning `brickwright` (any case) | 3,626 | see PR |
| occurrences of `brickwright` (any case) | 21,174 | see PR |
| files mentioning `bw-board\|bw-circuit-ui\|brickwright-bridges\|bw-parts` | 1,845 | see PR |
| occurrences of those | 8,213 | see PR |

Most of the remainder sits in paths that stay unchanged on purpose: historical
records, sealed evidence and vendored trees hold about 17,000 of the
occurrences (`--report`: `excluded-paths`).

## Classification

| Class | Where | Decision |
| --- | --- | --- |
| Historical records | `HISTORY.md`, `lanes/`, `docs/receipts/`, `docs/validation/`, `docs/evidence/`, `**/validation/`, dated reports (`*-2026-11-27.md`, `*-20261128/`), `docs/REPOSITORY-RENAME.md` | Unchanged. They record what was true when written. |
| Sealed or vendored trees | `packages/crisp-basic/` (blob-identical to CrispStrobe/crispbasic at the pin; `crispbasic-vendor-identity`), `*/static/` (vendored built assets, ROMs, license copies), `**/dist/`, `test/fixtures/` | Unchanged here. Upstream renames first, then a re-sync. |
| Legal texts | `LICENSE`, `licenses/`, `COPYING`, `NOTICE*`, `THIRD-PARTY-NOTICES.md`, "Copyright (c) 2026 Brickwright contributors" (about 700 source headers) | Unchanged. Owner decision: renaming a copyright holder line. |
| Data | `*.json`, lockfiles, `docs/generated/` | Unchanged by rules. Generated files follow their generators; lockfiles move only with phase B/C pin moves. |
| Markdown prose: product name, repository URLs, sibling repo slugs | living docs (`README.md`, `PLAN.md`, `notes/`, `docs/`, package READMEs) | **Phase A (this PR)**: rules A1–A3. |
| Repo URLs and slugs in code, tests and workflows | `scripts/`, `test/`, `.github/`, overlay | Phase B. Several workflow and test sources are sealed against historical hashes; each changed sealed hunk needs a reviewed reverse hunk, as #2872 did in `test/helpers/reviewed-cw-repo-slugs.mjs`. |
| Package key `bw-board`, root package `brickwright` | `package.json`, `package-lock.json`, `vendor-pins.json` keys, `PACKAGES` in `scripts/pin-packages.mjs`, `node_modules/bw-board` imports and paths, `steps.vendor_pins.outputs.bw-board` | Phase B. Changes the worktree-deps store key (one new store install). The CLI bin gets `crispwright` as well; `brickwright` stays as an alias. |
| Package key `bw-circuit-ui` | same files | Phase C, after cw-circuit-ui#299 merges and the pin moves. `package-provenance.mjs` accepts the manifest name being the key or the repo name, so the pin can move before the key does. |
| In-repo directories and files named `bw-board`, `bw-parts`, `brickwright-*` | `overlay/scratch-gui/src/lib/bw-parts`, `src/components/bw-board-strip`, `scripts/gen-bw-board-census.mjs`, `scripts/verify-bw-board-ci.mjs`, tests | Phase B (with `git mv`), mirrored under `packages/scratch-gui`. The `bw-*` module prefix in general (`bw-sim`, `bw-lang`, …) is a code-style prefix, not a repository name, and is not part of RENAME-CW. |
| Code identifiers and UI strings (`Brickwright` in the GUI, `__brickwrightStore`, `attachBrickwrightState`, …) | overlay, apps, scripts, tests | Phase D. `__brickwrightStore` and similar globals are used by browser proofs and native qualification scripts; rename both sides in one commit. |
| CI job and artifact names (`brickwright-ios-ipa`, `brickwright-${{ matrix.os }}`, `Deploy current BrickWright Lite`) | `.github/workflows/` | Kept until an owner decision: artifact names are read by downstream jobs and by release download scripts; required-check names are referenced by branch protection. |

## Kept identifiers (persisted, external or published)

These stay as they are. Renaming any of them breaks users, saved data,
published URLs or store identity. `KEPT` in `scripts/rename-cw.mjs` masks them.

- Vercel hosts `brickwright.vercel.app`, `brickwright-lite.vercel.app`,
  `brickwright-legacy.vercel.app` and `brickwright-version.json`
  (deploy-daily.yml). `crispwright.vercel.app` returned 404 /
  DEPLOYMENT_NOT_FOUND on 2026-12-22.
- GitHub Pages paths `crispstrobe.github.io/brickwright-lite`,
  `/brickwright-legacy`, `/brickwright-migration-check`,
  `/brickwright-privacy.html` (both `/brickwright-lite/` and `/crispwright/`
  return 200).
- Repository slugs `CrispStrobe/brickwright` and `CrispStrobe/brickwright-lite`
  as identity literals in sealed studies, provenance checks and
  `scripts/lib/brickwright-repository.mjs` (the repository ID is the identity).
- Other repositories under their real names: `brickwright-media-lab`,
  `brickwright-spike-prime-fw`, `brickwright-legacy`, and `brickwright-cad`
  URLs (pinned data; GitHub redirects them to CrispCAD).
- localStorage keys `brickwright.trial.prose.v1`, `brickwright.trial.code.v1`.
- Paths inside saved projects and exports: `brickwright/state.json`,
  `brickwright/layers/…`, `brickwright-media.json`.
- MIME type `application/vnd.brickwright.cad+json` (CAD export, from the CAD SDK).
- Evidence schema IDs `brickwright.installed-asset-*.v1/.v2`; Rust log target
  `brickwright_diagnostics`.
- Native-shell events `brickwright-camera-input` (Objective-C ↔ web): phase D at
  the earliest, and both sides together.
- Apple bundle ID `com.crispstrobe.brickwright…` (App Store identity; never changes).
- Compiler target `wasm32-brickwright`, the Linux binary `brickwright-tauri`,
  CI keychain `brickwright-build.keychain-db`.
- "Brickwright Legacy" (the TurboWarp application still has that name).
- cw-circuit-ui's fabrication-preflight `generator: 'bw-circuit-ui'` (written
  into exported data).
- Store listing text `docs/app-store-metadata.md`.

## Owner decisions (2026-12-22, delegated to the coordinator)

1. In-app display name: "CrispWright", in phase D.
2. Store listings (`docs/app-store-metadata.md`): change at the next release, not here.
3. "Brickwright contributors" copyright lines: kept.
4. No `crispwright.vercel.app` for now; every production URL stays `brickwright.vercel.app`.
5. CI artifact and job names: kept.
6. `reference-qualified-instruments.yml` gated on
   `github.repository == 'CrispStrobe/brickwright-lite'` (false since the rename): fixed in
   phase B by the repository ID, with reviewed reverse hunks
   (`test/helpers/reviewed-study-repository-identity.mjs`), because the workflow is a sealed
   completed study (`SEALED_STUDY_FILES` in `test/pin-move-chain.test.mjs`).

## Phases

- **A (#2957, in carrier #2948):** script, test, notes; Markdown prose and links in `docs/`,
  `notes/` and the root.
- **B, first part (with C):** rules A1–A3 also cover the READMEs under `services/`, `apps/`,
  `tools/`, `scripts/`, `firmware/`, `examples/`, `curriculum/`, `overlay/`, `packages/`;
  B1/B2 rewrite this repository's old GitHub URLs and the sibling repo slugs in code, tests
  and workflows; the root package is `crispwright` (CLI `crispwright`, with `brickwright` and
  `bwlite` kept as aliases); the study identity gate above.
- **C (with B):** `bw-circuit-ui` pinned to cw-circuit-ui `a9aa985bce` (#299, the package
  rename) and its dependency key renamed to `cw-circuit-ui` everywhere: `package.json`,
  both lockfiles (lockfile-only), `vendor-pins.json`, `vendor-pin-fingerprints.json`,
  build.yml's fingerprint check, `PACKAGES`, imports, `node_modules/` paths, CI
  `steps.*.outputs.cw-circuit-ui`, the upstream notice file `cw-circuit-ui.MPL-2.0.txt`.
- **B, second part (after cw-circuit-ui#300, merged at `e69385887e`):** cw-circuit-ui pinned to
  `e69385887e` (its engine dependency is now `cw-board`) and crispwright's key `bw-board` →
  `cw-board` in the same move (rule B3): both `package.json` files and lockfiles (lockfile-only),
  `vendor-pins.json`, `vendor-pin-fingerprints.json`, build.yml's fingerprint check, imports,
  `node_modules/` paths, CI outputs, notices. Rule B4 moved the in-repo paths named after the
  packages: `scripts/gen-cw-board-census.mjs`, `scripts/verify-cw-board-ci.mjs`,
  `docs/generated/cw-board-census.json`, `docs/cw-board-rp2040-bootrom-flash-funcs.patch`,
  `overlay/scratch-gui/src/components/cw-board-strip/`, `overlay/scratch-gui/src/lib/cw-parts/`,
  and the census, CI-evidence and parts-conformance tests. Kept: `bw-boards` (module prefix),
  `bw-board-ready` and similar event names (phase D), the `--bw-board-dir` flag, `BW_BOARD*`
  environment variables, the npm script `verify:bwboard-ci`, and `packages/crisp-basic`'s own
  `pins.json` key and catalog provenance (vendored from crispbasic, renamed upstream).
  Also excluded in this step, because their bytes are approved by hash: the native benchmark
  proof (`overlay/scratch-gui/src/lib/bw-native-benchmarks/`), the x86 HDD workflow and the five
  workflows the HDD test byte-holds (`ack-z80-cpm`, `basic-oracle`, `makecode-arcade-bases`,
  `pascal-ack-image`, `target-performance`; only comments named `bw-board` there). Shipped ROM
  manifests keep the package name they were built from, so the notices census treats both
  `bw-*` and `cw-*` names as own code. **Open:** the sealed x86 HDD actual workflow
  (`i80386-hdd-gui-actual.yml`, four steps) still passes `node_modules/bw-board` to its owned-HDD
  step; it is a retired, label-gated qualification, and re-running it after the rename needs one
  more reviewed reverse hunk in `test/fixtures/i80386-repository-identity-review.json`'s chain.
  After the first `ci:full` round (2026-12-23):
  - `bw-native-benchmarks/index.js` is part of the GUI bundle, so it must import `cw-board`. Its
    two import specifiers changed and the approved hash in
    `scripts/lib/native-benchmark-fetch-pin.mjs` moved with a reviewed note (that hash is the
    review gate for this file); the directory is no longer excluded.
  - `overlay/scratch-gui/examples/*/check-extract.mjs` is synced from sb3-creator and still
    imports the old key; `test/retro-6502-workbench.test.mjs` runs it through `BW_BOARD_DIR`
    and runs the bare specifier once sb3-creator renames it (an sb3-creator change, then a sync).
  - Excluded as vendored or generated: `src/lib/flasher.js` (stc-compiler at its pin) and
    `src/lib/bw-lang/pascual-translator-pins.js` (generated against its lock).
  - The MakeCode emu-bases release URL now names `crispwright`: the bytes are pinned by sha256
    and GitHub redirects release downloads after a rename; the test follows.
  - `test/rename-cw.test.mjs` also fails if any tracked JS source imports a key this tree no
    longer installs, excluded or not, and if an old key is installed beside the new one.
- **D:** product name in UI strings and code identifiers.

Kept by phases B/C, beside the list above:
- Sealed completed studies are excluded from the script: `reference-qualified-instruments.yml`,
  `circuit-instrument-regression.yml`, `scripts/lib/reference-qualified-circuits.mjs`
  (its `SOURCES` keep the key `bw-circuit-ui`), `scripts/lib/instrument-regression-cases.mjs`,
  `scripts/read-reference-qualified-instruments.py`, and the study script and test keyed by
  those `SOURCES`. Their checkout paths such as `admitted-sources/bw-circuit-ui` are only
  directory names.
- Historical pin records keyed `bw-circuit-ui` inside sealed or dated evidence.
- Historical-evidence machinery, excluded from the script and edited by hand only where a
  current pin or key reaches it: `test/pin-move-chain.test.mjs` (reads the current
  `cw-circuit-ui` key as the same repo as every former `bw-circuit-ui` pin,
  `PIN_KEY_ALIASES`), `test/helpers/reviewed-*.mjs`, the frozen x86 HDD producer and reader
  (`scripts/run-i80386-hdd-gui-actual.py`, `scripts/read-i80386-hdd-gui-originals.py`) with
  `test/i80386-hdd-gui-actual.test.mjs`, and `test/x86-v10-cui-witness-pin.test.mjs`.
- Tests whose old names are what they test: the Arcade provenance tests (former repository
  URLs must be refused), `fetch-pinning` (fixture fetch lines), `package-provenance`
  (identity forms of the still-current `bw-board` key) and `crispbasic-board-target-identity`
  (the vendored crispbasic catalog).
- Files vendored from elsewhere, read from their sync definitions: the sb3-creator copies
  listed in `scripts/sync-sb3creator.mjs` and the extension bundles mapped in
  `scripts/spike/bundled-upstream.mjs`. Their rename happens upstream.
- `THIRD-PARTY-NOTICES.md`: only the cw-circuit-ui section follows the key (heading,
  installed paths, upstream URL, notice file); the rest of the file is unchanged.

Each phase moves its class from `DEFERRED` to `RULES` and adds the phase to
`APPLIED`, so `--check` enforces it from then on.

## Synced examples (added 2026-12-22)

`overlay/scratch-gui/examples/` is a copy of sb3-creator's examples kept current by
`scripts/sync-examples.mjs` and checked by the vendor-freshness workflow. Phase A first
rewrote 28 of its Markdown files and vendor-freshness reported them stale, so the tree is now
in EXCLUDED. Its rename happens upstream in sb3-creator and arrives with the next sync.

## Phase A scope narrowed (2026-12-22)

Phase A first also rewrote 21 READMEs under `services/`, `apps/`, `tools/`, `scripts/`,
`firmware/`, `examples/`, `curriculum/` and `overlay/`. Each of those trees starts its own
path-filtered workflow, so the prose-only change queued about fifteen extra workflows on the
free-tier runners. Phase A now covers `docs/`, `notes/` and the root Markdown files; those
trees are renamed with their code in phase B.
