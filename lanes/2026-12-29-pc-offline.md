# Offline 386 player

Status DONE. Codex in /private/tmp/cw-portable-pc-1229 based on 0d3dfe16c65b174ee70dc05650c25abf2a718c70.
Extend #3088 to the functional PC. Own scripts/package-portable-players.mjs,
scripts/lib/installed-emulator.mjs, scripts/verify-portable-pc.mjs and
test/portable-player-assets.test.mjs plus the CPU packaging and verifier
refactor and docs/REUSABLE-EMULATORS.md under the existing CPU lane.

Twelve staging tests passed with both package directories. Both CLI and
staged worker executed the protected-mode fixture with matching registers,
including 300 WASM instructions on the accelerated path. All three CPU
countdowns passed. Restoring the default PC pin verified 97 asset hashes
using 20 replacement files from the original revision. No browser build.
