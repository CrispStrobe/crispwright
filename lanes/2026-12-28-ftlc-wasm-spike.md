# FTLC wasm32-wasi experiment

Claude. Evaluate FTLC built for wasm32-wasi as an optional C/C++ console engine
beside CrispLLVM. Owns `tools/ftlc-wasm/` only: a pinned build script, an
in-memory WASI host, an adapter with CrispLLVM's request shape and a Chromium
comparison. No app, package, inventory or workflow change.

Status: measured; results in `tools/ftlc-wasm/README.md`. Adoption as a pack and
a Code route is not claimed here.
