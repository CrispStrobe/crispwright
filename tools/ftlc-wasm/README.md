# FTLC as a browser C/C++ engine: experiment

Question: can [FTLC](https://github.com/rysana-os/ftlc) (MIT, C23/C++23), built
for `wasm32-wasi`, be a smaller and faster compile-and-run engine beside
[CrispLLVM](https://github.com/CrispStrobe/CrispLLVM)?

**Answer (28 December 2026, FTLC 0.4.28): yes for console C and C++, as an
optional second engine. It does not replace CrispLLVM.** The Code tab now offers
it as two console routes ([how to use them](../../docs/COMPILER-WORKFLOWS.md#run-c-and-c-quickly-with-ftlc)).

## Results

Same Chromium (`report.chromium` in the JSON), 4-core Linux VM, each compiler in
a Worker, against the CrispLLVM 0.7.1 release archive. Compile times are the
median of five warm builds; "Lua" is 27 units of Lua 5.4.7, 25.8k lines.

| | FTLC | CrispLLVM |
| --- | --- | --- |
| Files needed for WASI C/C++ | 1 | 272 |
| Size, raw / Brotli 9 | 22.8 / 5.3 MB | 103.7 / 29.3 MB |
| Compiler ready (loopback; CrispLLVM after install) | 0.1 s | 0.6 s |
| `hello.c` `-O0` / `-O2` | 39 / 71 ms | 115 / 93 ms |
| `kernels.c` `-O0` / `-O2` | 36 / 90 ms | 157 / 217 ms |
| `words.cpp` (vector, string, algorithm) `-O0` / `-O2` | 39 / 69 ms | 1144 / 1426 ms |
| Lua `-O0` / `-O2` | 176 / 503 ms | 1813 / 5105 ms |
| Compiler memory, `hello.c` / Lua `-O2` | 92 / 185 MiB | 148 / 148 MiB |
| `kernels.c` `-O2` run time, best of 3 | 241 ms | 538 ms |
| Lua `-O2` run time, best of 3 | 168 ms | 157 ms |
| Lua `-O2` module | 519 kB | 273 kB |

Most of the `kernels.c` difference is the library's `qsort` (128 against
400 ms). FTLC also vectorises with simd128; the pack does not pass `-msimd128`.

Correctness of the Wasm-hosted compiler:

- It emits the same bytes as FTLC's native cross compiler: 147 of 147 builds of
  FTLC's own sample programs that WASI supports, once source paths match.
- 155 random csmith programs at `-O0` and `-O2`: 310 of 310 match GCC 14.
- c-testsuite: 218 of 220, the same score as CrispLLVM. One miss needs a file
  system, the other is the `long` size below.
- CrispLLVM's own WASI, C++ and libc++ acceptance programs all produce the
  expected output. (The libc++ fixture needed its `#error` guard removed.)
- 240 truncated or damaged sources: no trap, and a diagnostic for every rejection.

It also covers what CrispLLVM's C++ profiles leave out: exceptions, RTTI,
`<iostream>`, `<map>`, `<format>` and the rest of the C++23 library.

## Limits

- **WASI only.** No AVR, ARM, RISC-V, 6502 or Z80, and no import-free module, so
  the `wasm32-freestanding` route stays with Clang.
- **No editor services.** Diagnostics are JSON with fix-its, but there is no
  completion, signature help, hover or definition.
- **Unusual ABI.** `long` and `size_t` are 8 bytes, pointers 4. Clang's
  `wasm32` has 4 for all three. Do not mix objects or assume ILP32.
- **Newer engines only.** `ftlc.wasm` itself uses tail calls and `try_table`
  exceptions; [MDN's data](https://caniuse.com/wf-wasm-exnref-exceptions) gives
  Chrome 137 and Safari 18.4 for the latter. Built programs need `try_table` only
  for `setjmp`, and simd128 when a loop is vectorised.
  `scripts/verify-ftlc-engine.mjs` passes in Chromium 159, Firefox 162 and
  WebKitGTK 2.52.6; Safari itself has not been tried.
- **CrispLLVM's runner refuses its programs.** Every module imports 28 WASI
  functions, eight more than `runWasiConsole` offers, so the route has its own host.
- No threads, `dup`, processes, `<wasi/api.h>` or debug information.
- **Very new.** First public release 25 December 2026, seven releases in three
  days, and upstream calls the WebAssembly target experimental. No published
  Wasm binary, so we build it and offer it as an optional pack.
- Upstream asks that modified versions use another name.

`node:wasi` in Node 22 crashes on `path_open` during a garbage collection. Use
the app's `wasi-host.js` or Node 24.

## Reproduce

```sh
tools/ftlc-wasm/build.sh /tmp/ftlc-build            # g++-14, a few minutes
node tools/ftlc-wasm/bench.mjs /tmp/ftlc-build/ftlc.wasm /path/to/crispllvm-pack \
  --suite /path/to/c-testsuite --project /path/to/c-project --json out.json
```

`build.sh` pins the commit and checks the SHA-256 of the result. The bootstrap
was also checked against upstream: the native compiler built from this source
with GCC has the SHA-256 published for `ftlc-x64-linux`. For Lua, copy the core and the base,
string, table and math libraries with a small `main.c`, and define `l_signalT`
and `l_randomizePivot`, because the pack has no `<signal.h>` or `clock()`.

- `ftlc-worker.mjs`, `bench.mjs`, `programs/`: the comparison.
- The app's modules are in `overlay/scratch-gui/src/lib/ftlc-wasm/`, and the
  benchmark uses the same ones: `wasi-host.js` (WASI preview 1 over an in-memory
  file tree; every file needs its own inode, because FTLC uses it to recognise
  headers it has read) and `ftlc-compiler.js` (CrispLLVM's request and result
  shape for one target).

## Update the pack

1. Change `commit` and `expected` in `build.sh`, and build.
2. In [ftlc-wasm](https://github.com/CrispStrobe/ftlc-wasm), which GitHub Pages
   serves, add `packs/<version>/` with `ftlc.wasm.gz`, FTLC's `LICENSE` (as
   `LICENSE.txt`) and `docs/apache-2.0.txt`. Never change a published folder.
3. Update the `ftlc-wasm` record (origin, version, sizes, SHA-256) in
   `overlay/scratch-gui/src/lib/runtime-package-inventory.json` and run
   `node scripts/generate-runtime-package-inventory.mjs`. Update `FTLC_PIN` in
   `ftlc-route.js`, `THIRD-PARTY-NOTICES.md` and the version in the docs.
4. Run `node --test test/ftlc-wasm.test.mjs` and `scripts/verify-ftlc-route.mjs`.
