# MakeCode Arcade as one offline HTML file

This experimental exporter builds one game for a browser. It uses pinned
PXT, the compiled [Linux Arcade backend](ARCADE-LINUX-AOT-PROBE.md) and
the Emscripten SDK selected by CrispBASIC. No editor, emulator service,
CDN, build server, shared memory or cross-origin isolation headers are needed
at play time.

## Build and play

Use the repository's Node 22 environment with the Scratch GUI dependencies
and pinned Arcade target available. Install Emscripten 3.1.64 as for
[CrispBASIC SDL](../packages/crisp-basic/SDL-WEB.md). Activate the SDK or
set `EMCC` to its `emcc` executable. For projects with external extensions,
prepare the same local hash-checked extension cache as for Linux.

```sh
web=scripts/probes/arcade-web
mkdir -p out
node "$web/build.mjs" "$web/demo/pxt.json" out/Star-Ferry.html
```

Open the file or serve that directory with
`python3 -m http.server 8000 --bind 127.0.0.1 --directory out` and visit
[Star Ferry](http://127.0.0.1:8000/Star-Ferry.html).
Press **Start**, steer with the arrows and collect twelve stars while
avoiding rocks. Hold **Z** or **A** on the touch pad to boost.
The general controls include WASD, Z/Space for A, X/Enter for B and
backtick for Menu. Use the same origin for durable browser saves.
A local file is handy for a quick game, but browser storage rules for
file URLs vary.

Supply a project's `pxt.json` to include its manifest, declared assets,
extensions and test files. A single `.ts` or `.py` file uses the Linux
single-file project defaults. Choose a new output file. The command prints
the PXT target, compiler version, program digest, Wasm digest and HTML file
size and digest. Compare the HTML SHA-256 after copying it. Replacing the
file updates the whole game without a service worker or sidecar cache.
An HTTP page needs a connection to load it again. Keep the HTML locally
for offline launches.

Use trusted project inputs and review redistribution rights for the game,
assets and dependencies. The document includes the runtime license, SDK
and extension information from Linux packaging and the hash-checked
Emscripten notices. An extension pin alone does not grant distribution
rights. This tool is a development exporter, with no release signing.

## What carries over from SDL

| Existing work | Arcade web application |
| --- | --- |
| [CrispBASIC SDL](CRISPBASIC-SDL.md) runs its compiled guest in a worker and sends VDU bytes to BBCSDL. | A dedicated worker runs the Arcade compiler's own runtime. It already draws pixels. Canvas receives copies of its framebuffer directly. |
| CrispBASIC uses a gesture for sound, replaces the worker on restart and checks its offline document on the wire. | Start unlocks Web Audio. Stop terminates the worker and stops queued sound. Restart creates a new Wasm instance. The browser test imports the same offline document observer. |
| BASIC queues character input. Linux Arcade maps key codes and sends button edges to the game. | The browser uses Arcade's key mapping. Concurrent keys and pointers can hold the same button. The last release ends the press. Blur, capture loss and pointer cancellation release controls. |
| Linux supplies the clock, presents frames, queues PCM, saves settings and replaces the process for reset. | The worker drives the same C entry points. A new worker replaces process restart on the web. |

The runtime is C11. The generated translation unit alone uses C++17 with
C linkage so widened function values can be initialized on wasm32. The
Wasm and loader are embedded as data. A dedicated worker loads the bytes
from the page. A site policy must allow the inline bootstrap, blob workers
and WebAssembly compilation.

One animation request at a time advances the game to the worker's
monotonic clock. Hidden pages pause that clock. The worker copies each
new frame before transferring its 32-bit pixels, with RGB in the low 24
bits, width and height. The page supplies opaque alpha. Sound uses copies
of signed 16-bit mono samples at 44,100 Hz in blocks of 441, targeting
50 ms of queued audio. The worker reads settings before starting the game
and sends changes from the in-memory filesystem to the page after input
and ticks, including before a game-requested reset. Local storage uses the
same project digest as Linux. Changed project files get a fresh save.
With storage denied or full, the page warns and retains settings in memory
for that page session. Stop can discard work still in flight.

## Reproduce the checks

```sh
node --test test/arcade-web-app.test.mjs
node "$web/build.mjs" "$web/check.ts" out/check.html
node "$web/verify.mjs" out/check.html
```

The last command needs Playwright Chromium, Firefox and WebKit, plus an
audio output device or a working virtual sink. It serves only the document,
disables networking after load and requires a single HTTP GET. As in
CrispBASIC, the WebKit check blocks HTTP and WebSockets individually
because Playwright's offline switch also blocks blob workers there.
It checks exact center pixels on a 160 × 120 screen, held keyboard chords,
blur, pointer capture, touch reset, nonzero scheduled PCM, stop, restart
and retained launch counts through a fresh navigation. The audio check
measures samples submitted to Web Audio. Speaker output and latency remain
unmeasured.

The fixture covers the browser adapter. Scripted framebuffer comparisons
using a separate deterministic probe do not qualify every game in this
interactive host. Browser mouse extensions, text prompts, physical
gamepads, device sensors and multiplayer input beyond keyboard mappings
remain unqualified. Mobile browsers need device testing. Android and iOS
native packages also need platform event loops, app storage and lifecycle
tests. The Linux process-replacement restart needs a fresh runtime or
equivalent reset there. This page produces neither an APK nor an IPA.
