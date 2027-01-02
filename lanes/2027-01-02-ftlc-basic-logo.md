# Compiled BASIC and Logo consoles with FTLC, and ACK kept offline

**Status: ACTIVE**

Claude. Follow-up to `2026-12-28-assets-manager.md`.

- BASIC: a profile that compiles CrispBASIC's wasm32-wasi C with the FTLC pack,
  beside the one that uses Clang. No default changes.
- Logo: a console profile that compiles logoc's C99 output with FTLC. It adds
  lists, decimals and random numbers to what Compact Logo on ACK accepts.
  Turtle graphics and keyboard input stay with Berkeley Logo.
- Assets Manager: an entry that keeps the packaged ACK compiler on the device
  for use without a connection.

Owns the FTLC parts of `overlay/scratch-gui/src/lib/ftlc-wasm/`,
`logo-compact-compiler.js`, `llvm-wasm/llvm-basic.js`, the BASIC and Logo console
run actions in the Code importer, and `asset-packs/`. The CrispBASIC, CrispLogo,
ACK and FTLC pins do not change.
