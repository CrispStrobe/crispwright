# FTLC console route

Claude. Offer the FTLC compiler measured in `tools/ftlc-wasm/` as two optional
Code routes, C23 and C++23 console, listed after Clang. Owns
`overlay/scratch-gui/src/lib/ftlc-wasm/`,
`test/ftlc-wasm.test.mjs`, `scripts/verify-ftlc-*.mjs`, the `ftlcProfile` field
of a saved C document, and the FTLC rows in the Code tab, route matrix, examples,
notices and docs. Clang stays the default and
keeps boards, freestanding Wasm and editor services. The compiler is an optional
pack (`2026-12-28-assets-manager.md`). No CrispLLVM or workflow change.

Qualification: `test/ftlc-wasm.test.mjs` with the pinned compiler,
`scripts/verify-ftlc-route.mjs --built` in Chromium, and
`scripts/verify-ftlc-engine.mjs` in Chromium, Firefox and WebKitGTK. The two
browser scripts are run by hand.
