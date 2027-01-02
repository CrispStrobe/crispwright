# Compiled BASIC and Logo consoles with FTLC, and ACK kept offline

**Status: DONE**

Claude. Follow-up to `2026-12-28-assets-manager.md`.

- BASIC: a profile that compiles CrispBASIC's wasm32-wasi C with the FTLC pack,
  beside the one that uses Clang. No default changes.
- Logo: a console profile that compiles logoc's C99 output with FTLC. It adds
  lists, decimals and random numbers to what Compact Logo on ACK accepts.
  Turtle graphics and keyboard input stay with Berkeley Logo.
- Assets Manager: an entry that keeps the packaged ACK compiler on the device
  for use without a connection. It fills the service worker's own cache, checked
  against ACK's manifest, and is offered only where that worker runs. It covers
  compiling and the EM consoles. CP/M, DOS and the boards also need the
  simulator (about 65 more files), which is kept after its first use.

Checks: `scripts/verify-ftlc-languages.mjs --built`,
`scripts/verify-ack-offline.mjs`, `test/ftlc-generated.test.mjs`,
`test/ack-offline.test.mjs`.

Not listed in the Assets Manager: the AArch64/i386 CrispLLVM pack. It is in the
package inventory, but no part of the app uses it yet.

Owns the FTLC parts of `overlay/scratch-gui/src/lib/ftlc-wasm/`,
`logo-compact-compiler.js`, `llvm-wasm/llvm-basic.js`, the BASIC and Logo console
run actions in the Code importer, and `asset-packs/`. The CrispBASIC, CrispLogo,
ACK and FTLC pins do not change.
