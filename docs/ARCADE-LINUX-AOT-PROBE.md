# Linux Arcade AOT probe

The [NA-02 roadmap](NATIVE-APP-COMPILATION-ROADMAP.md#na-02--select-arcade-lowering-and-sdl-reuse-with-a-vertical-probe)
calls for one graphical Linux executable with compiled user logic. The
[probe source](../scripts/probes/arcade-linux-aot/game.ts) uses one indexed
sprite, three controller callbacks, pixel movement and a tone.

| Verified output | Result |
| --- | --- |
| Linux x86-64 ELF | 18,320 bytes, generated C linked with SDL 2.30.0 using Ubuntu GCC 13.3.0 |
| Pinned MakeCode Arcade simulator | PXT 13.2.1 and Arcade 4.2.1 ran the same TypeScript with the same button order |
| SAMD51 firmware | PXT emitted a 517,120-byte UF2 in family `0x55114460`; the probe checks its numbered blocks |
| Graphics and input | All four SDL RGB frames matched PXT byte for byte at 160 × 120. Positions were (30, 60), (38, 60), (38, 52) and (30, 52). |
| Audio | A queued 3,840 non-silent PCM samples at 48 kHz through SDL. The probe checks the 440 Hz tone duration, amplitude, crossings and queue length. |

SDL input went through its event queue. The original PXT simulator ran in
headless Chromium. The test samples the two engines after each input has
settled. It records exact pixel hashes and the generated program hash.
The firmware artifact has compile and format evidence. Physical SAMD51
execution and playback through speakers remain open.

## Reproduce

From an integrated CrispWright checkout with the pinned MakeCode assets,
Node, a shared Chromium, a Linux C compiler, binutils and SDL2 development
headers:

```sh
npm run integrate
npm run sync:makecode
node --test test/arcade-linux-aot-probe.test.mjs
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot
```

The output path must be new. Use `BW_PXT_CLOCK_BROWSER_EXECUTABLE` for the
shared Chromium and `BW_ARCADE_PROBE_SDL_PREFIX` for an extracted Ubuntu SDL2
development package that matches the installed SDL2 library. Otherwise the
probe obtains SDL flags from `pkg-config`. The output contains `game.c`,
`arcade-probe`, `samd51.uf2`, four raw RGB frames and `receipt.json`. To try
the ELF on Linux, open `arcade-probe` and use Left, Right and Space. Escape
closes it. The normal SDL window also rendered and accepted X11 keyboard
input under Xvfb.

The Linux host maps the arrow keys to direction buttons, Space to A and X
to B. Authored code can use one synchronous `Pressed` and one synchronous
`Released` callback per button, and query `isPressed()` while a button is held.
The probe accepts a named button for a tap and `+BUTTON` or `-BUTTON` for an
individual edge.

To compile an edited listing in the admitted subset, run:

```sh
node scripts/probes/arcade-linux-aot/build.mjs game.ts /tmp/my-arcade-aot
```

This command writes the C and Linux ELF from the supplied listing. Its build dependencies are Node, a C compiler and SDL2. Changing the movement from 8 to 13 pixels and
the tone from 440 Hz for 80 ms to 660 Hz for 45 ms changed the result in
the rebuilt ELF, using the same SDL host.

A project manifest is built from the program PXT compiles. If PXT or the
translator refuses the project, the command prints the reason and lowers its
source directly. Add `--backend=source` or `--backend=compiled` to use only one
of the two. See [Second backend](#second-backend-the-program-pxt-compiles).

For MakeCode Python, pass a standalone listing or a project manifest:

```sh
node scripts/probes/arcade-linux-aot/build.mjs main.py /tmp/my-arcade-python
node scripts/probes/arcade-linux-aot/build.mjs path/to/pxt.json /tmp/my-arcade-project
node scripts/probes/arcade-linux-aot/verify-python.mjs /tmp/arcade-python-replay
node scripts/probes/arcade-linux-aot/verify-returned-number-prompts.mjs /tmp/arcade-number-results
```

With `preferredEditor: "pyprj"`, the probe compiles the declared `main.py`
with pinned PXT and feeds its fresh TypeScript into the same C backend.
The standalone form uses the bundled `device` package. A project can use
the probe's supported dependencies and asset files. The loader preserves
the Python text, ignores a saved TypeScript companion when compiling
Python, and uses the selected TypeScript while retaining Python attachments
in explicit Blocks and TypeScript projects. Unresolved conditional files
and additional active Python modules produce a diagnostic.

Named synchronous SDK callbacks lower when they do not reference their own
binding. PXT source spans map generated-C line directives and lowering errors
back to `main.py` where a span exists. Unmapped locations use the generated
TypeScript. The replay compares an authored Python project with stale
TypeScript against the original PXT simulator, including A-button press
and release. Application archive packaging still accepts standalone
TypeScript.

For `animation.stopAnimation`, pinned MakeCode allows a null sprite in the
movement-only mode. The `ImageAnimation` and `All` modes write the sprite's
action field and fail on null. The native runner matches that distinction.

## Locked extensions

A project can use the GitHub extensions in
[`extension-lock.json`](../scripts/probes/arcade-linux-aot/extension-lock.json).
Each entry holds a commit, the licence and a SHA-256 for every file. Builds read
the sources from `.cache/arcade-extensions` and never use the network. Fill the
cache once, or lock another extension:

```sh
node scripts/probes/arcade-linux-aot/update-extensions.mjs --fetch
node scripts/probes/arcade-linux-aot/update-extensions.mjs github:owner/repo#v1.0.0
```

`BW_ARCADE_EXTENSION_CACHE` names another cache directory. The sources are
compiled in PXT's order, each package before the packages that use it. A
missing or changed file stops the build, and an extension outside the lock is
refused by name. PXT gets the same files, so both compile the same program.

The repository holds hashes, not the extension sources. `"licence": null` marks
the 49 extensions whose repository states no licence. A built program contains
the code of its extensions, so check their licences before passing it on.

## Corpus qualification

The corpus audit accepts the local documentation manifest and the Cycle 112
JSONL manifest with its extracted `projects/*/files.json` maps. The audit
checks each project's existing manifest and dependency contract. Generated
companions undergo pinned PXT verification before a candidate becomes an ELF.
It records the first failure per entry, or RGB hashes for startup, four
button presses and 200 ms of updates. Use `--pxt-passing` for an independent
offline MakeCode compile of native smoke passes. Use `--pxt` to compile
every entry with MakeCode.

```sh
node scripts/probes/arcade-linux-aot/audit-corpus.mjs path/to/corpus.jsonl /tmp/arcade-corpus-report.json --pxt-passing
```

A project that direct lowering refuses is built from the program PXT compiles.
Each of these takes up to a minute. `--jobs=4` builds four at a time and gives
the same report.

The report represents a bounded smoke run. Gameplay and pixel parity are
qualified by focused differential fixtures with authored inputs. The
documentation corpus contains snippets as well as examples, and the Cycle 112
metadata leaves application versus extension classification undetermined.
Use `--screen` for fast manifest and source triage. The screen does not run
ELFs. Projects lowering to the same executable body as an empty program
are reported separately. Raw package and provenance data remain on the VPS.

### First Cycle 112 results

The audit used dataset revision
`7eff4a435f500d3fcf11b5476f8a5c438a0d4727`. All 1,202 archived file maps
matched their recorded hashes, including 1,199 entries identified as Arcade.
Of those Arcade entries, 42 produced Linux ELFs that passed the smoke
schedule. Seven changed RGB frames during the schedule and those seven also
compiled with pinned MakeCode. The other results
were 155 empty programs, 462 project or asset preparation refusals, and
540 source-lowering refusals. The bundled dependency change reduced first
dependency refusals from 338 to 278 on the same snapshot. Of the remaining
project refusals, 137 first encountered `main.py`.

The report and grouped first blockers are saved under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-14-cycle112-*`
on the VPS. The same run against the older documentation corpus found five
Linux smoke passes across 184 snippets and examples. A comparison of the
staged documentation copy lowered five sources up from one on the prior
branch. The collected documentation manifest has 15 source hash mismatches
and the native report records their observed hashes.


### Cycle 112 after the sprite batch

The same 1,199 archived Arcade entries produced 53 Linux smoke passes.
All 42 earlier passes still pass. The 11 newly admitted projects showed
static output under the audit schedule. Oversize artwork as the first
blocker fell from 50 entries to five. Project or asset checks blocked 464
entries, source lowering blocked 527, and 155 were empty programs.

The current per-project verdicts and the before-and-after transitions are
in `2026-12-14-cycle112-sprite-lifecycle.json` and
`2026-12-14-cycle112-sprite-lifecycle-delta.json` under
`/mnt/storage/brickwright-corpora/native-linux-audit` on the VPS.

### Cycle 112 after the HUD batch

On the same 1,199 archived Arcade entries, the probe now records 56 Linux
smoke passes. All 53 previous passes still pass with identical sampled RGB
frames. The three additions compile with pinned MakeCode. One shows a
visible response under the audit schedule. That archived project matched
nine additional full RGB frames and sprite poses against pinned PXT using
Right, A and B input. Its VPS receipt is in
`/tmp/bw-arcade-hud-corpus-project-qualified-2/receipt.json`.
The remaining verdicts are 465
project or asset refusals, 523 lowering refusals and 155 empty programs.

Previously, 112 entries stopped on one of the score, life or countdown
operations added here. Their first diagnostics now point elsewhere or the
program runs. The per-project verdicts and transitions are saved on the VPS
under `/mnt/storage/brickwright-corpora/native-linux-audit` with the
`2026-12-14-cycle112-gameplay-hud` prefix.

### Cycle 112 after dialogs and game-over

Using the same 1,199 archived Arcade entries, 58 pass the Linux smoke
schedule. All 56 previous passes retain their sampled RGB hashes. Two
projects were newly admitted, one with a startup splash and one that
immediately ends in a win. An additional replay dismissed the archived
splash, used B to score and reached countdown expiry. The second project
displayed its win panel and held it across further input. The other results
are 465 project or asset refusals, 521 lowering refusals and 155 empty
programs. Project validation still refuses 278 entries first for unsupported
dependencies and 137 first for `main.py`.

The headless replay compared 16 full RGB frames with pinned PXT across
startup, button callbacks, pagination and all six layouts. Five native
terminal-outcome traces cover explicit wins, legacy losses, termination
inside a score callback, life zero and countdown expiry. Twenty-one earlier
fixtures reproduced all 203 recorded frames. The full audit, focused replay,
archive replay and regression receipt are stored in
`/mnt/storage/brickwright-corpora/native-linux-audit` on the VPS.

### Cycle 112 after ordered evaluation and legacy galleries

The same 1,199 archived Arcade projects now yield 80 Linux smoke passes.
All 58 prior passes reproduce their sampled RGB hashes. All 22 additions
also compile with pinned MakeCode. Sixteen previously stopped at the random
evaluation guard and six at generated
gallery preparation or comparison. The remaining outcomes are 460 project
or asset refusals, 504 lowering refusals and 155 empty programs. The
33 former random-order verdicts now pass or identify a different blocker.

The gallery checker still compares every generated resource and nonempty
factory with pinned MakeCode. It accepts an older export that omits an
empty song or JSON factory. Project tests are outside the production file
list used during gallery preparation. The retained replay demonstrates both
formats and rejects changed image names and modified factory output.

The corpus report and per-project transition report are saved under
`/mnt/storage/brickwright-corpora/native-linux-audit` on the VPS with the
`2026-12-14-cycle112-ordered-latin-legacy` prefix.

### Cycle 112 after runtime sprites and larger maps

The same 1,199 archived Arcade projects now yield 93 Linux smoke passes.
The 80 earlier passes retain the same sampled frame hashes. All 13 additions
also compile with pinned MakeCode. They reach the smoke run after enabling
runtime sprite assignments,
nullable controller registration, and expanded map and tileset limits.
There are 460 project or asset refusals, 490 lowering refusals, 155 empty
programs and one runtime error. The runtime error reports an archived call
to stop an image animation on a null sprite at its authored line.

The corpus and delta reports are under
`/mnt/storage/brickwright-corpora/native-linux-audit` on the VPS with the
`2026-12-14-cycle112-spawn-and-maps` prefix.

### Cycle 112 after Arcade music

The same 1,199 archived Arcade projects now yield 107 Linux smoke passes.
The previous 93 reproduce their sampled frame hashes. All 14 additions
compile with pinned MakeCode. Three archived programs reached audible PCM
in an extended replay covering an embedded song, a looping editor melody,
and a short sound sweep. There are 460 project or
asset refusals, 476 lowering refusals, 155 empty programs and the existing
runtime error in the archive that stops an animation on a null sprite.

The corpus report and per-project transition report are under
`/mnt/storage/brickwright-corpora/native-linux-audit` on the VPS with the
`2026-12-14-cycle112-arcade-music` prefix.

### Corpus follow-up

Use the fixed Cycle 112 manifest for every comparison. The manifest marks
all 1,199 Arcade entries as unclassified, so report archive entries until
we have checked which ones are standalone games. A smoke pass records
startup and input handling. A separate differential replay establishes
behavior on an authored input schedule.

1. **Keep the count reproducible.** Run the native audit with one headless
   worker and compare it to the last full audit with
   `compare-corpus.mjs before.json after.json delta.json`. Preserve the input
   hashes and commands. Review every lost pass and changed frame before
   advancing the baseline. Compile newly admitted applications with pinned
   PXT and retain the audit and comparison receipts.
2. **Qualify common dependencies by version and actual API usage.** Start
   with the bundled multiplayer services, then Arcade Text and Tilemaps.
   Inventory the calls in projects blocked solely by each dependency.
   Extend the existing controller, score, life, font and tile implementations
   where they match the pinned contracts. A dependency qualifies when
   archived programs that call it reproduce the relevant PXT input, output
   and lifecycle behavior and the full audit records the attributable gains.
3. **Qualify Python coverage.** The compiler uses the selected editor and
   the pinned Python frontend. Retain the stale-companion replay and split
   the corpus by explicit editor. Record separate stage counts for PXT
   translation failures, generated TypeScript lowering failures, and
   native runtime failures. For projects with multiple active Python
   files, qualify PXT source order, per-file mapping and a test where helpers
   collide with saved TypeScript companions. A native package should
   preserve the authored Python, source map and generated TypeScript as
   distinct payloads, with an independently rebuildable ELF and updated
   verifier provenance.
4. **Reduce source-lowering gaps by construct.** Separate reusable
   libraries and generated asset namespaces from actual application
   helpers. Of the prior 103 namespace blockers, 36 first occurred in
   `main.ts`; the other 67 need screening for reusable packages and
   generated code. For actual application helpers, qualify namespaced
   calls, return values and init order with a real game. In the 75-expression
   cohort, 41 first-blocked lines contain an array declaration. Split by
   element type and qualify empty creation, append, indexing and bounds
   behavior through PXT replays. Preserve authored locations for refusals
   and measure stage changes after each group lands.
5. **Raise the gameplay bar.** For newly passing interactive games, replay
   an intentional input sequence through meaningful gameplay, including
   transitions or an ending when feasible. Compare pixels, positions and
   event order against PXT. Record smoke coverage and verified gameplay
   coverage separately, with input scripts and receipts that another
   contributor can reproduce.

#### Bundled multiplayer

The Linux probe admits the exact bundled dependency `multiplayer: "*"`.
It supports fixed selectors for players 1–4, constant player bindings, and
the player argument of local callbacks. Sprite bindings follow the
generation of the assigned sprite. Movement speeds carry over when a
player receives a replacement sprite. Supported operations also include
player index and number, button and connection queries, pressed and
released events, connection callbacks, score and life, and explicit
player wins. The current subset leaves indicators hidden. Custom state,
arbitrary player collections and numbers, repeated events, and online
multiplayer remain outside the admitted subset.

```sh
node scripts/probes/arcade-linux-aot/verify-multiplayer.mjs /tmp/arcade-multiplayer
```

Set `BW_ARCADE_MULTIPLAYER_ARCHIVE_PROJECT` to the Cycle 112 file map
`projects/b5fc8c9a63486b6cce3d5712/files.json` for the extra archived
two-player replay. Both sides use the saved project. The schedule moves
player two, releases the direction buttons, then presses A. It compares
complete RGB frames and sprite positions in the pinned PXT simulator and
the Linux ELF.

#### Arcade Text v1.3.0

A manifest can select the vendored package as
`"arcade-text": "github:microsoft/arcade-text#v1.3.0"`. Text sprites use
the existing sprite physics and render priority, with the original
font-selection and outline rules. The admitted operations are
`textsprite.create`, `setText`, `setMaxFontHeight`, `setBorder`,
`setOutline`, and `setIcon` with a literal or project image, or null.
Text arguments accept literals, templates and concatenations with
numeric or Boolean values. Rasters are bounded to 512 × 512 pixels,
labels to 128 basic multilingual plane characters, and maximum font
height to 64 pixels. Build the project manifest to a native SDL
executable with `build.mjs`. The single-file archive packager cannot
carry extension declarations.

```sh
node scripts/probes/arcade-linux-aot/build.mjs path/to/pxt.json /tmp/arcade-text-build
node scripts/probes/arcade-linux-aot/verify-arcade-text.mjs /tmp/arcade-text-replay
```

Set `BW_ARCADE_TEXT_ARCHIVE_PROJECT` to the Cycle 112 file map
`projects/063acee0b2c7048d8b82fd72/files.json` to include the archived
`darzu/test-arcade-text-2` replay. The comparisons use the same pinned
PXT simulator and native SDL host. They cover scaled outlines, fixed and
assigned positions, glyph fallback, live text updates, border and icon
changes, sprite retirement, and a wave counter following the camera.

The full `miskexx/dinoverse` replay still needs nullable image variables
and image arrays, sprite following, and qualification of their use in
callbacks. First prove storing null, assigning a literal or asset image,
and reading a constant array element into `setImage`; then test the
game's enemy-follow path against the pinned simulator. The next
dependency work continues in the Tilemaps section below.

#### Tilemaps v1.12.0

CrispWright vendors Microsoft's `pxt-tilemaps` from commit
`cbf18fad3ff0542b4d2c43eaf4b4b743f3e50fff` for offline MakeCode
compilation and simulator comparisons. The Linux probe accepts the
explicit `"tilemaps": "github:microsoft/pxt-tilemaps#v1.12.0"` dependency.

The Linux subset supports `tiles.createMap`, `tiles.createSmallMap`,
and `tiles.loadMap` with an inline constructor or a top-level
`const tiles.WorldMap` binding. Wrapping a declared TileMapData shares
its data. Named world maps keep their tile edits when revisited.
Loading removes sprites of the extension's cover kind. The probe also
supports `tiles.destroySpritesOfKind`, `tiles.tileWidth`,
`tiles.tilemapRows`, and `tiles.tilemapColumns`.

```sh
node scripts/probes/arcade-linux-aot/verify-tilemaps-extension.mjs /tmp/arcade-worldmaps
```

Set `BW_ARCADE_TILEMAPS_ARCHIVE_PROJECT` to the Cycle 112 file map
`projects/00980c197774a2a5300d552c/files.json` to add the archived
`arseniIPF/test` replay. The authored test checks movement across a changed
tile, cover-sprite cleanup, a switch to an 8-pixel map, dimension reads, and
reloading the edited map.

A top-level `tiles.WorldMap[]` array can be initialized with named maps or
inline constructors and read using a computed index in `tiles.loadMap`.
An initially empty `let` array can receive its map list in a startup
procedure. The profile admits one nonempty initialization per array and
up to 32 static map instances when the extension is selected. An invalid
index or second initialization stops execution with a source-location
diagnostic. Selecting an existing array entry retains tile edits.

The probe admits 64 tile-overlap registrations. A suspended handler
retains the original list of matching callbacks and resumes them in
registration order after the wait, including handlers above index 31.
Use `verify-tile-handler-waits.mjs` to reproduce the suspended-handler
replay at the limit.

Tile-overlap callbacks can retune sprite velocities, update controller
movement speeds, move sprites with coordinate writes or `setPosition`,
and use `tiles.placeOnTile` and `tiles.placeOnRandomTile` for portals.
A short move can trigger another contact before returning. A longer move
can defer the destination contact to a later frame. If an immediate
destination callback waits, the initiating move and its caller resume
after that callback finishes.

A tile-overlap callback can switch maps with the core tilemap setter
or the extension's indexed `tiles.loadMap`. The current cell keeps its
preselected handlers. Subsequent contacts already located for the move
read their tiles from the new map, including when a wait precedes the
switch. The replays cover adjacent and distant portals, a waiting
destination, and map switches before and after a wait.

```sh
node scripts/probes/arcade-linux-aot/verify-tile-transitions.mjs /tmp/arcade-tile-transitions
```

Tile-overlap callbacks can destroy the contacting sprite or another
named sprite and create a replacement with `sprites.create`. This also
works in a procedure called from the callback. The callback keeps its
original sprite argument across a pause and across later handlers already
selected for that contact. Procedures keep their declaration scope when
inlined, including when a local tile variable has the same name as a
callback parameter. The timed-destruction replay disables emission to
isolate the lifetime of the old sprite. Active fire particles still
differ in the collision-triggered case, although the sprites occupy
the same positions and retire on the same sampled frame.

WorldMap connections and load/unload listeners still need dedicated
qualification. `tiles.loadMap(null)` produces a positioned diagnostic
because the pinned simulator clears the active map while leaving its old
render layer visible.

### Cycle 112 after the particle batch

The 1,199 archived Arcade projects yielded 130 Linux smoke passes. All 107
previous passes retained their RGB hashes. Of the 23 additional passes, 21
changed the framebuffer during the smoke schedule. Two archived projects
also matched 40 full RGB frames and sprite positions in extended pinned
MakeCode replays. The remaining verdicts were 467 project or asset refusals,
446 source-lowering refusals, 155 empty programs and one runtime failure.

The corpus report, grouped first blockers, and archived replay receipts are
under `/mnt/storage/brickwright-corpora/native-linux-audit` on the VPS.


### Cycle 112 after status bars

The same 1,199 archived Arcade projects yielded 131 smoke passes with all
130 earlier frame sequences unchanged. The two qualified status-bar releases
cleared project admission for 16 more entries. One passed smoke and pinned
MakeCode compilation, one lowered to an empty program, and 14 reached source
operations outside the native subset. Cat Simulator, the newly passing
project, carries the dependency without calling it. Dedicated status-bar
programs supplied the end-to-end rendering and behavior checks.


### Cycle 112 after cooperative scripts

The run reached 136 of the 1,199 archived Arcade projects, up from 131.
Every previous pass retained its sampled RGB hashes. All five additions
compiled with pinned MakeCode. The remaining verdicts were 452 project
or asset refusals, 454 source-lowering refusals, 156 empty programs and
one runtime failure. These are bounded smoke checks.

### Cycle 112 rebaseline

The full Linux run at `cb5be56b` passed **200 of 1,199 archived
entries (16.7%)**, up from 170 in the previous December 15 full audit.
Every source hash matched, and all 30 additions compiled with the pinned
offline MakeCode engine. All 170 earlier passes still complete the smoke run. Of the 200 passes, 95 changed their sampled display and 105
kept it static. The comparison flags one earlier pass whose sampled
pixels changed. That project immediately calls `game.gameOver(true)`
and still completes the smoke run. Its frame parity remains unverified.

| Outcome | Previous audit | Current audit |
| --- | ---: | ---: |
| Completed Linux smoke replay | 170 | 200 |
| Project admission refusal | 439 | 439 |
| Source lowering refusal | 432 | 402 |
| Empty program | 157 | 157 |
| Runtime failure | 1 | 1 |

The largest admission blockers are dependency policy (258) and the
presence of `main.py` (141). Of the latter, 44 report Python as the
preferred editor and 97 report Blocks or TypeScript. Eighty-nine of those
97 carry nonempty TypeScript. Check the source of truth before accepting
any companion. Among source refusals, 103 first hit namespace-member
restrictions, 75 hit expressions, and 43 hit variable types.

Twenty-eight entries declare bundled multiplayer. An offline admission
probe removed just that declaration in memory to find the next blocker.
Sixteen still hit a project refusal, ten hit lowering, one lowered without
calling the multiplayer API, and one was empty. Prioritize a game that
actually uses player bindings, such as `TimTheEnchanter/racquetball`.
Its collision registration also needs dynamic player-kind selection.
That is an explicit part of qualifying the first multiplayer game.

Full evidence is on the VPS under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-corpus-rebaseline/`.

### Cycle 112 after Python source selection

The full 1,199-entry run completed **238 Linux smoke replays (19.8%)**,
up 38. Fourteen additions use PXT-translated Python, 20 use the
TypeScript saved by Blocks projects, and four use explicitly selected
TypeScript. Both TypeScript groups carry inactive Python. All 38
additions compiled with pinned PXT. All 200 previous passes retained
their sampled RGB hashes. The archive input hashes all matched. The
replay sampled a display change in 114 of the 238 passes.

The full run and a follow-up check of all 12 whitespace-only Python
entries give 302 project refusals, 491 lowering refusals, 166 empty
programs and two runtime failures. Of the 59 entries declaring the
Python editor, 14 passed, 24 reached the native lowering limit and 14
were blocked by a dependency. The other seven include five empty
programs, one missing `main.py`, and one Python program using an
undeclared `adventure` API. PXT emits no TypeScript for whitespace-only
Python. The probe treats that successful translation as an empty entry.

Both runtime reports trace to null accesses in the original listings.
`MiroTotev/demo_arcade` stops image animation on a null sprite.
`issue4th/untitled` assigns `statusbar.value` during startup and creates
that status bar later inside an interval. Keep these records visible in
the corpus. Qualify runtime success using valid source.

Dependency policy still blocks 258 entries. The largest source cohorts
now include 105 namespace-member refusals and 97 expression refusals.
The separate integer replay verifies `Math.clamp` and `Math.sign`, including
inverted clamp bounds. All eight archived entries that mention either API
still meet an earlier project or lowering blocker.

The audit and replay receipts are on the VPS under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-python-qualification/`.

### Cycle 112 after bundled multiplayer

The full 1,199-entry run and follow-up checks of all nine historical
tilemap factories reached **244 Linux smoke replays (20.4%)**, up six.
All six additions also compiled with pinned PXT. All 238 earlier
passes retained their sampled RGB hashes. Every archive input hash
matched. The replay sampled 116 passes with a changing display.

Bundled multiplayer covers six new passes across its 28-entry cohort.
The archived two-player template by MarcelRoquet matches the pinned
simulator through movement and projectile input. A native Racquetball
replay connects two controllers, clears the splash, moves each paddle,
and serves the ball. A focused PXT comparison awards player two the
explicit win while retaining both players' scores, including player
three's higher score.

Two additions contained generated factories with a legacy nonfinite
scale on unused maps. The verifier still checks every other generated
token against pinned PXT. Selecting either alias of an affected map
produces a positioned diagnostic.

The full corpus now has 285 project refusals, 501 lowering refusals,
167 empty programs and the same two runtime failures. Dependencies
still block 240 entries. Namespace members and expressions remain
the largest source cohorts at 105 and 100 first refusals respectively.

The audit and replay receipts are on the VPS under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-multiplayer-qualification/`.

### Cycle 112 after Arcade Text

The same 1,199 archived projects yielded **249 Linux smoke replays
(20.8%)**, up five. All 244 previous passes retained their sampled RGB
hashes. The new passes are four projects using Arcade Text v1.3.0 and
`qgqqq/catch`, which uses the combined `SpriteFlag.Ghost` flag. All five
compiled with pinned PXT. The 19-project Arcade Text cohort had nine
refusals for other dependencies
and six source-lowering refusals. The archived text demo matched six RGB
frames against pinned PXT. Two focused replays matched 11 more frames,
including live label and camera updates.

The full corpus has 275 project refusals, 506 lowering refusals, 167 empty
programs and the same two runtime failures. Dependency admission remains
the first blocker for 230 projects. The replay sampled 119 passes with
a changing display.

The full corpus report, previous-baseline comparison and replay receipts
are under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-text-qualification/`
on the VPS.

### Cycle 112 after the Tilemaps extension

The same 1,199 archived projects yielded **250 Linux smoke passes
(20.9%)**. All 249 previous passes retained their sampled frame hashes.
The new pass, `arseniIPF/test`, also compiled offline with pinned PXT and
matched five RGB frames and sprite positions in an extended replay.
The authored WorldMap switch test matched six more frames.

Of the 13 v1.12.0 projects, four still require other extensions and eight
stop at source-lowering gaps. Across the full corpus there are 266
project refusals, 514 lowering refusals, 167 empty programs and the
same two runtime failures. The replay sampled 120 passes with a changing
display.

The audit and checksummed receipts are under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-tilemaps-extension-qualification/`
on the VPS.

### Cycle 112 after controller repeats and indexed WorldMaps

The full 1,199-entry replay retained **250 Linux smoke passes
(20.9%)**. All 250 earlier passes preserved their sampled RGB frame
hashes, and ten projects advanced to different diagnostics. The
21-project targeted audit includes the Tilemaps v1.12.0 cohort and
projects whose first refusal was repeated input or the earlier registration
limit. There are still 266 project refusals, 514 source-lowering
refusals, 167 empty programs and two runtime failures.

The differential checks matched 88 controller frames, 17 WorldMap frames
and 50 tile-contact frames. The controller replay includes simultaneous
wildcard and named handlers. The tile-contact replay exercises the
64-handler mask across a suspended callback.

The audit and checksummed receipts are under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-controller-repeat-qualification/`
on the VPS.

### Cycle 112 after nested procedures

Linux Arcade now reaches **252 headless smoke passes (21.0%)** across the
1,199 archived projects. All 250 previous passes kept their sampled RGB
hashes. The new passes, `mrlilholt/easydif-choice-at-the-beginning` and
`Hsu-hao-tsu/ddd`, also compiled with pinned PXT. The difficulty-choice
replay matched seven RGB frames through the branch transition.

There are 266 project refusals, 511 lowering refusals, 167 empty programs
and three runtime failures. The new runtime verdict, `GustavLK/sep1-spil`,
reaches a preexisting project fault. Right calls `Spiller.setVelocity`
while `Spiller` is null before A starts the game. Pinned MakeCode reports
the same null sprite access. The differential recorder now captures these
simulator-reported guest exceptions as well as browser page errors.

The audit, transition comparison, and RGB and exception receipts are
under
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-nested-procedure-qualification/`
on the VPS.

### Cycle 112 after tile transitions

Linux Arcade now reaches **261 headless smoke passes (21.8%)** across the
1,199 archived projects. All 252 prior passes kept their sampled RGB
hashes. The nine new passes, including `issue4th/on-the-run`, also
compiled with pinned MakeCode. Ten transition and wait replays matched 96
sampled RGB frames and their sprite positions. There are 502 lowering
refusals, 266 project refusals, 167 empty programs and three runtime
failures. The runtime failure set is unchanged.

The audited manifest, comparison and replay receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-tile-transition-qualification/`
on the VPS.

### Cycle 112 after sprite lifetime changes

Linux Arcade now reaches **263 headless smoke passes (21.9%)** across the
1,199 archived projects. All 261 prior passes kept their sampled RGB
hashes. The two new passes, `stephanie733/PrincessRoad` and
`TOpGAmes-one/One_game`, also compiled with pinned MakeCode. Thirteen
replays matched 125 sampled RGB frames and their sprite positions,
including immediate, paused and timed retirement cases. The remaining
verdicts are 500 lowering refusals, 266 project refusals, 167 empty
programs and the same three runtime failures.

The full audit, comparison, and replay receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-tile-sprite-lifetime-qualification/`
on the VPS. The active-fire pixel differences are in
`effect-observation.json`.

### Sprite speech and following

`sprite.sayText` supports text, numeric and Boolean values, palette colors,
and an optional duration. The bubble follows the sprite's viewport
coordinates, wraps at the SDK's 100-pixel text width, respects
camera-relative sprites and clears on an empty string or null. The
animation flag can be a Boolean expression. Animated bubbles reveal
characters, pause at page boundaries and expire using the pinned
simulator's integer timing. The app renderer and native host both truncate
the character interval before dividing elapsed time.

`sprite.follow` sets speed and turning rate for a named target. It runs
between controller input and physics, keeps its target by sprite
generation, and stops on `unfollow()`, a null target, zero speed or
destruction. A close-range snap can trigger a tile handler and wait for
it before completing position changes.

```sh
node scripts/probes/arcade-linux-aot/verify-follow-speech.mjs /tmp/arcade-follow-speech
node scripts/probes/arcade-linux-aot/verify-animated-speech.mjs /tmp/arcade-animated-speech
```

### Cycle 112 after sprite speech and following

Linux Arcade now reaches **301 headless smoke passes (25.1%)** across the
1,199 archived projects. All 263 previous passes kept their sampled RGB
hashes. The 38 new passes include `issue4th/makecode-car-racer` and
`Leeme42/-coding-project-maze-chase`. All 38 also compiled with pinned
MakeCode. Six new replays matched 94 sampled
frames and sprite positions. All 205 unit tests and the five existing
tile-wait replays passed.

The other verdicts are 461 lowering refusals, 266 project refusals, 167
empty programs and four runtime failures. The new runtime verdict,
`ItIsIEli/i-can-jump`, reaches the spawned-sprite limit during startup.
Pinned MakeCode starts the same project and reaches 96 sprites in the
headless capture.

The full corpus comparison, MakeCode compile results, and replay receipts
are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-follow-speech-qualification/`
on the VPS.

### Sprite capacity

The Linux host supports 128 live sprites, with eight fixed slots and
120 spawned slots. Sprite slots above 63 participate in lifecycle
callbacks, tile contacts, and sprite overlaps. Generation checks keep an
old reference from addressing a replacement. A callback can read its
borrowed sprite until it returns, including across a supported tile
wait.

The overlap grid indexes sparse occupied cells and visits them in their
original insertion order. Its storage and callback queue grow with
actual use. The queue stays bounded by the maximum unique sprite pairs
and registered handlers per frame. The saturation fixture fills all
128 slots and dispatches 130,048 callbacks across 16 handlers. The
moderate-scene memory comparison uses the same generated game and input
schedule on both hosts. Its pixels and trace match, and the host
object's zero-initialized storage drops from 5,179,560 bytes to 806,408
bytes. The saturation fixture also passes UndefinedBehaviorSanitizer.

```sh
node scripts/probes/arcade-linux-aot/verify-spawn-and-maps.mjs /tmp/arcade-spawn-and-maps
node scripts/probes/arcade-linux-aot/verify-tile-transitions.mjs /tmp/arcade-tile-transitions
```

### Cycle 112 after the sprite capacity increase

Linux Arcade now reaches **302 headless smoke passes (25.2%)** across the
1,199 archived projects. All 301 previous passes kept their sampled RGB
hashes. The new pass, `ItIsIEli/i-can-jump`, also compiled with pinned
MakeCode. An extended jump-and-move replay reached 96 sprites in both
engines and matched all 25 sampled RGB frames and sprite positions.
All 205 unit tests passed.

The other verdicts are 461 lowering refusals, 266 project refusals, 167
empty programs and three runtime failures. The full audit, sprite-slot
stress tests, memory measurements and replays are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-sprite-capacity-qualification/`
on the VPS.

### Cycle 112 after animated speech

Linux Arcade now reaches **305 headless smoke passes (25.4%)** across the
1,199 archived projects. All 302 previous passes kept their sampled RGB
hashes. Pinned MakeCode also compiled all three new passes,
`kiddfu/hello-world`, `parkysobin/first` and `Gussewest/sep-1-lringsspil`.

The five animated-speech fixtures match 68 sampled RGB frames, covering
timing, page changes, replacement, clearing and expiration beneath a dialog
after its opening transition. The existing speech, following and tile-handler
fixtures match another 144 frames. All 211 unit tests passed.
An archived `kiddfu/hello-world` replay also matches 13 sampled frames.

The audit, comparison and replay receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-16-arcade-animated-speech-qualification/` on the VPS.

### Cycle 112 after project input fixes

Linux Arcade now reaches **307 headless smoke passes (25.6%)**
across the 1,199 archived projects. All 305 prior passes kept their
sampled RGB hashes. Pinned MakeCode compiled both new passes,
`jwunderl/dedup-tutorial-ext` and `MattLivingston/codeforce-coin-tutorial`.

The project loader accepts declared root and nested Markdown files and
MakeCode editor history as metadata. It also loads declared TypeScript
helpers in subdirectories and keeps their order ahead of `main.ts`.
The archive loader retains relative paths, including when a root file
and a nested file share a filename. The local loader checks each resolved
path against the project's manifest directory.

The focused audit covered 32 metadata refusals. It found two smoke
passes, 11 lowering refusals and 19 empty programs. The seven helper paths in
`thomasqbrady/CamelCityTimeJam` now load. Its first remaining issue is in
the image namespace in `src/images.ts`.

Pinned MakeCode emitted identical simulator JavaScript with and without
the test metadata. A nested-helper replay matched 10 sampled RGB frames,
and an archived coin tutorial matched another 13. All 211 unit tests
passed.

The audit records exact unsupported package specifications per project
and ranks them by affected project count in `unsupportedDependencyCounts`.
It found 122 distinct specifications across 221 projects.

```sh
node scripts/probes/arcade-linux-aot/verify-project-inputs.mjs /tmp/arcade-project-inputs
```

The audit, comparison and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-project-input-qualification/` on the VPS.

### Cycle 112 after Arcade Timers

Linux Arcade accepts Arcade Timers v1.1.0 at commit
`f378fb8b9b7fadb4ad1a38ca91ada5f9b4efdf4c`. It schedules `timer.after`
and `timer.background` independently of the caller. `timer.debounce`
replaces a pending callback for the same literal key. `timer.throttle`
runs its callback synchronously and suppresses calls with the same literal
key until the delay expires. Timer bodies use the existing callback subset
and global state. Throttle bodies must complete without waiting.

Literal and named backdrop images can reach 160 × 160 pixels. The
renderer keeps their original pixels and clips them at the viewport edge.
Five replays matched 98 sampled RGB frames against pinned MakeCode.
They cover callback order, cancellation and nested scheduling, delays
under a dialog, and backdrop clipping. Existing speech and tile-handler
replays matched another 118 frames. All 212
probe tests and 4 vendoring checks passed.

The full corpus finished with **308 headless smoke passes out of 1,199**.
All 307 prior passes kept their sampled RGB hashes.
Of 18 projects that declare this Timers version, 7
now reach source lowering and 11 still require other
packages. The 160 × 160 Timers case now reaches a scroller call. Pinned MakeCode
also reports an undeclared scroller in that archived manifest.
Pinned MakeCode also compiled the new smoke pass,
`adriens/MakeCodeOPTGame`, which uses a backdrop taller than the display.

```sh
node scripts/probes/arcade-linux-aot/verify-timers.mjs /tmp/arcade-timers
```

The audit, comparison and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-timers-qualification/` on the VPS.

### Cycle 112 after namespace procedures

The native compiler resolves direct calls to exported namespace procedures
and unqualified calls to their private helpers. It accepts exported
numeric enums and namespaced constant images. A required `Sprite`
parameter carries a generation-tracked reference through a pause, even
when another callback reassigns the caller's sprite binding.

The focused audit revisited 54 projects. Two contain only accepted
extension declarations. The other 52 now report their next lowering
blocker. Sprite Basics reaches a Boolean-returning procedure in its
extension source.

The full corpus has **308 headless smoke passes out of 1,199**.
`JamesPBurke/platty-template` now runs using a `Sprite` parameter in its
tile-placement helper. It compiled in pinned MakeCode and its archived
replay matched 13 sampled RGB frames. `jwunderl/dedup-tutorial-ext` was
reclassified as an empty program because its only source statement
declares an unused function. All 307 continuing passes kept their
previous sampled frame hashes.

Both namespace fixtures matched 28 sampled RGB frames. The pause
fixture compares frames on either side of resumption. All 214 probe
tests passed, along with the nested-procedure and timer regressions.

```sh
node scripts/probes/arcade-linux-aot/verify-namespace-procedures.mjs /tmp/arcade-namespace
```

The audit and replay receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-namespace-procedure-qualification/`
on the VPS.

### Cycle 112 after scalar procedure results

The Linux compiler now accepts synchronous procedures with explicit
`number` or `boolean` results. It checks each return's type and requires
a return on every terminating path. Startup code and callbacks can
consume results in nested expressions, with left-to-right argument and
operand evaluation. Namespaces can span files. Private helpers remain
scoped to their own namespace declaration, and exported procedures can
call each other across declarations.

The focused audit advanced all ten original scalar-result blockers.
Nine projects reached a subsequent lowering blocker.
`UnsignedArduino/ColorBlock` is an extension with an empty entry
program. Its original helper matched 14 MakeCode frames when called
from a small test program. The unchanged archival project remains
classified as empty.

The full corpus remains at **308 headless smoke passes out of 1,199**.
All 308 kept their previous sampled RGB hashes. Three scalar replays
matched 46 frames, and the namespace and nested-procedure regression
replays matched another 42. All 217 tests passed.

```sh
node scripts/probes/arcade-linux-aot/verify-scalar-procedures.mjs /tmp/arcade-scalar
```

The audit and replay receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-scalar-procedure-qualification/`
on the VPS.

### Cycle 112 after namespace state

The native compiler supports private and exported numeric and Boolean
namespace variables. Initializers execute in source order. Private
values belong to their own namespace declaration, while exports are
shared across reopened declarations. State preserves `undefined`
separately from zero and false. Read a value after checking or assigning
it. Prefix and postfix updates preserve their result and left-to-right
evaluation inside expressions.

Three focused replays matched 69 sampled MakeCode frames. They
cover lazy kind allocation, split namespace visibility, declaration
order, and Boolean reset and increment behavior. The scalar and
namespace procedure regressions matched another 74 frames.
All 219 tests passed.

The audit revisited 30 archived snapshots and changed 27 verdicts. There are 26
lowering refusals, 2 empty programs and
2 project refusals in that cohort.
Conway's and Inventory now pass the namespace counter declarations. The
next Conway's blocker is its function-valued state. Inventory next needs
an inferred scalar result for its custom-kind factory.
`greglamb/mkc-arcade-dev-template` declares only a literal debug flag
and has an empty main program.

The full corpus has **308 headless smoke passes out of 1,199**.
All 308 continuing passes kept their
previous sampled RGB hashes.

```sh
node scripts/probes/arcade-linux-aot/verify-namespace-state.mjs /tmp/arcade-namespace-state
```

The audit and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-namespace-state-qualification/` on the VPS.

### Cycle 112 after inferred scalar procedure results

A procedure can omit its result annotation when its return expressions
resolve to one supported scalar type. Inference follows authored calls
before lowering startup and the callers. Result procedures still require
a value on every path and use the existing signed 32-bit and Boolean
checks. A return inside a nested callback belongs to that callback.

A 24-frame MakeCode replay covers a lazy namespace counter called from a
constant initializer, a nested inferred call, Boolean results and an
argument that reads the counter before a later argument updates it.
The earlier scalar and namespace replays matched another 143 frames.
All 206 tests in the Linux Arcade probe suite passed.

Inventory now lowers `ItemKind.Thing = create()`. Its next blocker is
`getSpritesWithin`, which returns a filtered sprite array or an empty
array. Six targeted archive snapshots still stop during lowering.

The full corpus has **308 headless smoke passes out of 1,199**.
All continuing passes retained their sampled RGB hashes. First blocker
messages changed for 20 archives.

```sh
node scripts/probes/arcade-linux-aot/verify-inferred-procedures.mjs /tmp/arcade-inferred-procedures
```

The audit and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-inferred-procedure-qualification/` on the VPS.

### Cycle 112 after namespace handler state

Namespaced code can keep a synchronous handler with two required number
arguments and a void result. A typed procedure parameter can install a
named routine or an inline callback. Inline callbacks can retain globals
and namespace state. The compiler rejects stack captures, suspension,
and nested handler dispatch. A slot begins unassigned and can be cleared
with `undefined`.

For `(handler || fallback)(column, row)`, the native compiler selects the
callee before evaluating either argument. The selected routine finishes
its current call if it assigns a replacement into the slot. Separate
declarations of a reopened namespace each own their private slots.

All 208 probe tests passed. Two MakeCode replays matched 54 sampled
frames covering fallback selection, ordered argument side effects,
replacement during a call, retained namespace state, and private slots
across files.

The focused audit re-ran 58 archive snapshots. Conway's now lowers its
callback slot and reaches `_lifeImage`, a helper that returns its
`Image` parameter. This snapshot still stops during lowering. The full
corpus has **308 headless smoke passes out of 1,199**, with identical
sampled RGB hashes for all continuing passes.

```sh
node scripts/probes/arcade-linux-aot/verify-namespace-handlers.mjs /tmp/arcade-namespace-handlers
```

The audit and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-namespace-handler-qualification/` on the VPS.

### Cycle 112 after read-only Image procedure values

A procedure can accept an `Image` and return a read-only reference to
a literal or project-gallery image. Image results can be explicit or
inferred, and callers can choose between references with a conditional.
The native code can read `width`, `height`, and integer pixels, and can
use a result for a sprite or a scene backdrop. Each consumer still
checks its dimension limits. A sprite image update captures the
receiver before an image argument can change its binding.

These references use immutable program-lifetime storage. Null values,
image allocation, clone, mutation, and identity comparisons are outside
this route.

All 210 probe tests passed. A 24-frame MakeCode replay covers helpers
in a separate source file, a project-gallery asset, conditional image
results, ordered pixel reads, out-of-bounds reads, and rebinding the
sprite variable during an image update.

A focused audit re-ran 91 snapshots. Conway's gets through
`_lifeImage` and now reaches its `boolean[][][]` generation buffers.
The first blocker in 23 other snapshots is now a declaration
initialized with `null`, including multiple Falling Duck versions.

The full corpus has **308 headless smoke passes out of 1,199**.
All continuing passes retained their sampled RGB hashes. First blocker
diagnostics changed for 58 snapshots, including 27 wording updates.

```sh
node scripts/probes/arcade-linux-aot/verify-image-procedures.mjs /tmp/arcade-image-procedures
```

The audit and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-image-procedure-qualification/` on the VPS.

### Cycle 112 after nullable Image values

An `Image` binding can start empty, hold a read-only image, and return
to an empty value. Required Image parameters and image results can
carry either `null` or `undefined`. Strict comparisons distinguish the
two values, while loose comparisons and Boolean guards treat both as
empty. Image selection with `||` evaluates its first operand once.
Empty backdrops clear the current image. Reading dimensions or pixels
through an empty reference reports the authored source position.

All 212 probe tests passed. A 26-frame MakeCode replay covers local and
namespace bindings, strict and loose comparisons, guarded image reads,
short-circuit fallback, and backdrop replacement and clearing.

All 23 snapshots in the nullable-image cohort passed their previous
declaration. Seven now reach legacy action animations and 11 reach
typed image or sprite lists. The focused run included Conway's and
Inventory for 25 snapshots total.

The full corpus has **308 headless smoke passes out of 1,199**.
All continuing passes retained their sampled RGB hashes. In 33 other
snapshots, type validation now reports an unsupported annotation
before reaching that declaration's initializer.

```sh
node scripts/probes/arcade-linux-aot/verify-nullable-images.mjs /tmp/arcade-nullable-images
```

The audit and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-nullable-image-qualification/` on the VPS.

### Cycle 112 after legacy action animations

Named top-level `animation.createAnimation` objects support
`addAnimationFrame`, `attachAnimation`, `setAction`, and interval and
frame queries. One clock advances each animation even while none of
its attached sprites selects that action. Switching or repeating an
action leaves the clock running. The animation displays its current
frame on the next animation update, while an unmatched action leaves
the sprite's current image in place.

Attachments track sprite generations. Destroyed sprites are pruned and
a sprite that reuses a slot needs its own attachment. Legacy and modern
animation dispatchers run in scene registration order.
`stopAnimation` clears the legacy action when stopping image
animations. A modal scene covers the root dispatcher until the scene
resumes.

All 213 probe tests passed. Four replays matched 116 MakeCode frames
across action switching, registration order, sprite slot reuse, and a
modal pause. Each of the seven Falling Duck snapshots passed its legacy
animation setup and now reaches `image.create(2, scene.screenHeight())`
in the repeating obstacle script.

The full corpus has **308 headless smoke passes out of 1,199**.
All continuing passes retained their sampled RGB hashes.

```sh
node scripts/probes/arcade-linux-aot/verify-action-animations.mjs /tmp/arcade-action-animations
```

The audit and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-action-animation-qualification/` on the VPS.

### Cycle 112 after mutable runtime images

`image.create` allocates a transparent runtime image with dimensions
from 0 through 160 pixels. Runtime images support `fill`, clipped
`fillRect` and `setPixel`, and independent copies through `clone`.
Use a clone to edit a literal or gallery image. The native palette
accepts color indices 0 through 15.

Image aliases observe the same edits. Sprites that use an edited image
refresh their opaque bounds. Frame-boundary collection keeps references
from globals, suspended scripts, live sprites, backdrops, HUD icons and
legacy animation frames. A bounded heap reports a source diagnostic if
allocation within one frame exceeds its capacity.

The MakeCode replays compare 70 frames covering aliasing, independent
clones, clipping, hitbox updates, suspended local images, legacy frame
ownership, and a zero-height sprite. A 360-frame replacement run
allocates 723 images and keeps at most three allocated at once.
AddressSanitizer and UndefinedBehaviorSanitizer produced the same
replay and allocation receipts with leak checking disabled.

All 214 probe tests passed. Seven Falling Duck snapshots now pass
native smoke execution and compile in pinned MakeCode, including the
variant that creates a zero-height obstacle image. A separate
106-frame native run of `Alim12586/falling-duck` observes the hidden
gap sprite at startup and again when the interval fires at 1,500 ms.
The full corpus is at **315 headless smoke passes out of 1,199**, up
from 308. All 308 continuing passes retained their sampled RGB hashes.

```sh
node scripts/probes/arcade-linux-aot/verify-mutable-images.mjs /tmp/arcade-mutable-images
```

The audit and replay receipts are at `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-mutable-image-qualification/` on the VPS.

### Cycle 112 after packed images and parameter scoping

The full audit remains at **315 native smoke passes out of 1,199**.
All continuing passes retained each sampled RGB hash. All 217 probe
tests passed. The two new differential fixtures matched 34 frames,
and a replay built from all eight exported packed images in
`BioShrimpCoding/duckie` matched another 10 frames. The existing gallery and
mutable-image replays also matched 76 frames and the gallery fixture
produced a SAMD51 UF2.

The original Duckie snapshot now reaches its `Buffer[]` lighting state.
`thrashman2015/blocky-boss-battle` reaches arithmetic on fractional
sprite centers. The archived Python measurement converter now resolves
its `choice` parameter and reports a separate collision with its
`value()` function. `JonWoessner/jumpy-platformer` now reports the
invalid packed payload in `apple.ts` at the image literal.

The full corpus comparison, focused audit and headless receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-17-arcade-packed-images-scope-qualification/`
on the VPS.

### Cycle 112 after fractional motion and projectile launches

The full audit increased from 315 to **316 native smoke passes out of
1,199**. Every continuing pass retained all six sampled RGB hashes.
`harui2019/SCP173sDailyClear` now uses fractional absolute distance
checks and compiles in pinned MakeCode. Its original project matched 25
frames, including sprite positions, under the recorded input schedule.
All 220 probe tests passed. The new motion and projectile replays matched
78 frames, and the existing velocity and projectile replays matched 13
more. Both existing fixtures also produced SAMD51 UF2 images.

`thrashman2015/blocky-boss-battle` now lowers the motion calculation and
projectile launch. It reaches the fractional angle passed into
`shootBulletFromSprite`. `jakoblexis/2dshooter` now reaches the dissolve
ending effect. Pinned MakeCode rejects the static `Sprite.setVelocity`
call in `3Y215/anikkaraine` with a type error.

The audit and replay receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-fractional-motion-qualification/`
on the VPS.

### Cycle 112 after fractional procedure signatures

All 223 probe tests passed. The full audit remains at **316 native smoke
passes out of 1,199**, with all six frame hashes retained for every
continuing pass. The original `meeeeeeeep1/distance-between` helper lowers
successfully and its main script is empty. `thrashman2015/blocky-boss-battle`
reaches a blocking tone in its overlap handler. `Quarequin/snes-mode7`
reaches numeric fallback with `||`.

The two new procedure replays match 48 sampled frames against pinned PXT.
That includes 11 checkpoints before and after a paused callback resumes.
An additional check at the transition observed MakeCode resuming before
the corresponding Linux sample. The timing receipt records the difference.
The previous motion and projectile fixtures match all 78 frames. A
test caller around the unchanged archived distance helper matches 15
more frames, including a call with a fractional input.

The audit and replay receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-fractional-procedures-qualification/`
on the VPS.

### Cycle 112 after blocking tones in overlap scripts

All 224 probe tests passed. The full audit rose from 316 to **324 native
smoke passes out of 1,199**. Every continuing pass retained all six
sampled RGB hashes. Blocky Boss Battle and seven Delivery snapshots
newly pass native smoke execution and compile in pinned MakeCode.

The new replays match 29 RGB samples and capture the reference tone
instructions. Native SDL PCM matches the expected 208 Hz waveform
through the ends of the 62 ms and 75 ms notes. A separate replay mixes
two notes with independent frequencies, then stops the audio while
both callbacks finish their scheduled waits. The existing music suite
matches another 20 visual samples. A longer run of the original
Blocky Boss Battle archive reaches a boss hit in both runtimes. Native
audio matches the first PCM block for the pinned 208 Hz, 62 ms tone.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-overlap-tone-qualification/`
on the VPS.

### Cycle 112 after music rests and dissolve endings

All 226 probe tests passed. The full audit rose from 324 to **330 native
smoke passes out of 1,199**. Every continuing pass retained all six
sampled RGB hashes. Five new passes previously stopped at the dissolve
ending, and `akvamor/creation-of-hatred` previously stopped at a music
rest. An assembler launch failed during the first sweep. A retry of
that same input recovered all six baseline frame hashes.

The rest replay confirms the 20 ms minimum, a 62 ms beat-based wait
and exact native PCM while a second script plays an audible note.
It samples stable frames on each side of the pause boundaries.
One earlier transition sample differed between the two frame clocks
and is preserved in the receipts. The audio and ending replays matched
284 visual samples. The native restart checks passed for both score
modes and for a dissolve ending. The unchanged Creation of Hatred
archive matched 80 native PCM blocks against the tempo, pitches and
durations in the pinned note instructions, including its 150 ms rest.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-rest-dissolve-qualification/`
on the VPS.

### Cycle 112 after procedure-based interval registration

The native audit rose from 330 to **331 smoke passes out of 1,199**.
All 330 continuing passes retained their six sampled RGB hashes. The
original `jakoblexis/2dshooter` project cleared the named interval call
in its setup procedure and compiled with pinned PXT without network
access. All 228 probe tests passed.

The interval replays matched 63 RGB samples against PXT. They cover
registration order, reusing a setup procedure without sharing a deadline,
registering from a running interval, and resuming a blocked named
callback with its place in the frame intact. The four existing
frame-music replays and the timed SDL and SAMD51 fixture also passed.
After the opening dialogs and melody, the original game produced matching
crosshair, enemy and power-up positions in both runtimes. Both spawned
the second enemy 1,000 ms after the first.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-registered-intervals-qualification/`
on the VPS.

### Cycle 112 after computed periodic intervals

The native audit rose from 331 to **332 smoke passes out of 1,199**.
All continuing passes retained their six sampled RGB hashes. The new
pass, `LefyMate/Diet`, also built offline with pinned PXT. After
dismissing its opening splash, both runtimes spawned projectiles at
identical positions at 660 ms and 1,160 ms. The eight projects previously flagged in the interval scan now reach other
blockers, including state captured by callbacks and image size limits.
`PomPomMom/base-code-conditionals` reaches execution and reports an
empty sprite binding when its A-button handler reads `mySprite3`.

All 227 probe tests passed. The six interval replays matched 113 RGB
samples against pinned PXT, including repeated setup with different
computed periods, registration from a callback, zero and negative
periods, fractional delays, and the active Python editor path.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-computed-intervals-qualification/`
on the VPS.

### Cycle 112 after interval closure captures

The native audit stayed at **332 smoke passes out of 1,199**.
All 332 previous passes retained their six sampled RGB hashes. The
original `NeverStopTheCoder/Crazy-effect-extension` advanced past the
capture diagnostic to `sprite.image.clone()` in `scanlineOverlay`.

All 227 probe tests passed. The three capture replays matched 43 RGB
samples against pinned PXT. They verify shared writes within one
setup call, independent setup calls, a retained sprite after scene
removal, and a suspended callback resuming with its original state.
The native restart check matched its first four frames on both runs.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-interval-captures-qualification/`
on the VPS.

### Cycle 112 after sprite image reads and drawing

The native audit stayed at **332 smoke passes out of 1,199**.
All 332 previous passes retained their six sampled RGB hashes.
`NeverStopTheCoder/Crazy-effect-extension` advanced to the
`game.onUpdate` registration inside `screenShake`.

All 228 probe tests passed. Five new replays matched 67 RGB samples
against pinned PXT. They cover shared images, independent literals and
gallery lookups, retained images after replacement and destruction,
clipped drawing, and self-blits. The waiting-script replay compares
stable frames on both sides of the resume boundary. Its earlier
transition sample is retained in the receipts. Three existing
mutable-image replays also matched 70 frames, and the native heap
and expired-binding checks passed.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-sprite-images-qualification/`
on the VPS.

### Cycle 112 after bitmap flips and outlines

The native audit rose from 332 to **336 smoke passes out of 1,199**.
All 332 previous passes retained their six sampled RGB hashes.
Pinned offline PXT also compiled `StewH123/happy-flower-stewart-huddleston`, `chudave1/my-donkey-kong-`, `Galigomez30/take-me-home`, `Bethellu/platformer`.

All 229 probe tests passed. Three replays matched 39 RGB samples
against pinned PXT. They cover shared bitmaps, odd and even dimensions,
two flips restoring the image, clipped and reversed rectangle edges,
and a collision caused by an opaque pixel moving to the opposite side.
The five existing sprite-image replays also matched 67 frames.

The original `happy-flower-stewart-huddleston` snapshot matched
opaque projectile pixels across 5 spawns in
native SDL and pinned PXT, including the horizontally flipped artwork.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-flips-outlines-qualification/`
on the VPS.

### Cycle 112 after numeric event kinds and slash endings

The native audit rose from 336 to **339 smoke passes out of 1,199**.
All 336 previous passes retained their six sampled RGB hashes.
Pinned offline PXT also compiled `HelloKittyLover22/HaterDodge`, `emoltz/30-minute-game`, `ahilrahaman12-cloud/the-rise-of-the-hungry-kitty`.
`ripkinz/under-the-under-the-undertale` advanced to a text procedure
parameter. `Usershame/platformer` advanced to validation of its generated
tilemap companion.

All 231 probe tests passed. Four new replays matched 60 frames against
pinned PXT, covering same-value enum aliases, both ending APIs, and a
numeric kind that triggers the slash effect on tile contact. The
tile-contact replay compares stable frames between effect steps.
Its earlier transition sample is recorded with the matching previous
native frame. A native restart reproduced the initial slash artwork.
The existing melt, splatter, and dissolve replays matched 48 frames.

The audit and playback receipts are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-enum-slash-qualification/`
on the VPS.

### Text parameters and procedure defaults

Procedures accept string arguments from literals, concatenations, templates,
and other string parameters. Text can go through Arcade Text sprites, dialogs,
and assignments to parameters. The generated C stores up to 128 BMP characters
by value, including across a suspended procedure. Number and boolean
interpolation reuses the dialog formatter. Explicit arguments are evaluated
left to right before the callee runs.

Calls may omit trailing parameters that have number or boolean literal defaults.
An explicit argument overrides the default. The probe infers the type for
unannotated defaults of those two kinds. Pinned MakeCode rejects string literals
and computed expressions when used as omitted defaults. Bare optional parameters
and the other MakeCode default forms remain outside this probe slice.

The Cycle112 audit now has **341 of 1,199 projects passing native smoke**.
The two additions are `CherylLu/bouncing-game` and
`ripkinz/under-the-under-the-undertale`. Both archives also compile with pinned
offline MakeCode. All 339 previous native passes retained the same smoke frame
hashes. The procedure and dialog fixtures matched 20 RGB frames. The original
archives matched 18 sampled frames, including Undertale's first bone wave.
The probe suite passed all 232 tests.

Receipts and the blocker delta are stored on the VPS at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-text-procedure-qualification/`.

### Arcade 1.2.9 generated tilemap companions

The Linux probe accepts the legacy `myTiles` map registration emitted by
Arcade 1.2.9. It compares the saved companion with the pinned compiler's
output from the declared JRES after accounting for the older registration
call, implicit map-return semicolons, and the absent tile-name lookup.
The program can still use its `myTiles` members and `tilemap` templates.
An `assets.tile` name from a gallery without a tile factory remains
unavailable.

The validator still checks saved tile cells, wall masks, tile order, scale,
and executable statements. The unchanged `Usershame/platformer` snapshot
passes native smoke and pinned MakeCode compilation. The Cycle112 audit now
has **342 of 1,199 native smoke passes**, with identical frames for all 341
prior passes. All 233 probe tests passed.

The legacy companion fixture matched 12 RGB frames through a tile-triggered
slash ending. The unchanged archive reaches its slash tile at native frame
170. Eight sampled ending frames match pinned MakeCode. Moving sprites first
diverge after the last startup splash at frame 49, where the pinned
MakeCode poses match native frame 50. The timeline receipt preserves both matching and differing
frames. The replay runner now gives the native probe a larger output buffer
for maps with many live sprites.

Evidence on the VPS is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-legacy-tilemap-qualification/`.

### Frame timing after chained startup dialogs

A top-level dialog opened by a startup continuation inherits the condition
poll that woke it. MakeCode frame callbacks run every 20 ms and its
condition queue polls every 50 ms, so the restored scene can run 10 ms
later within the same render slot. The native host evaluates the dialog
close and continuation against that frame phase while preserving the
scene's physics step. Four reduced replays matched 47 RGB frames with
accelerated and following sprites after single and chained splashes.

The unchanged `Usershame/platformer` archive now matches the previous
sprite divergence at frame 49 and the subsequent sampled movement
through contact with the slash tile. Twenty-five sampled frames match
exactly. That audit recorded a slash image step advancing early at
native frame 194. The tile-contact ending qualification below follows up
on that transition.

All 233 probe tests passed. The Cycle112 audit preserved all 342 native
smoke passes and their frame hashes across 1,199 archived projects.

Evidence on the VPS is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-startup-dialog-phase-qualification/`.

### Tile-contact game-over image effects

A game-over request from a tile callback retains the captured playfield
for the callback frame. The replacement scene presents the first image
effect step on its next frame. The image worker then uses the elapsed
time since the transition. Ending panels and particle effects keep their
own timing.

The reduced ordinary and shifted slash runs matched 137 and 115
consecutive frames from game-over onward. The unchanged
`Usershame/platformer` archive matched all 110 ending frames, including
the previously divergent frame 194. That replay also isolated an
earlier splash-to-splash handoff at native frame 7.

The tile-effect fixtures matched 544 RGB samples across slash, melt,
splatter, and dissolve, including every sample in each ending and a
slash triggered after two splashes. All 233 probe tests passed. The
Cycle112 audit preserved all 342 native smoke passes and their frame
hashes across 1,199 archived projects.

The pre-fix and corrected frame traces and the replay script are at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-tile-ending-phase-qualification/`
on the VPS.

### Draw a startup splash at the condition poll

A direct startup continuation can open the next splash between scene
frames. The SDL loop now wakes for that poll and draws the new modal
then. A continuation that returns to the root scene leaves its current
frame on screen. Sprites created by the continuation start moving on the
next regular frame.

The probe's `poll=MILLISECONDS` step observes the waiting startup
continuation between frames. The MakeCode verifier uses `poll=10`
after each 20 ms frame slot. It matched sprite positions and RGB at all
120 samples in the single-splash and chained-splash fixtures. The
unchanged `Usershame/platformer` archive matched all 280 samples,
including the handoff at frame 7 and every frame of the slash ending.
All 233 probe tests passed. The full Cycle112 audit preserved all 342
native smoke passes and their frame hashes across 1,199 projects.

VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-dialog-handoff-qualification/`.

### Register live frame callbacks from setup procedures

The Linux Arcade compiler can register ordinary and periodic frame callbacks
from top-level code and non-suspending setup procedures in the root scene.
It accepts named parameterless procedures and block-bodied closures. Each
setup call has its own captured locals. Callbacks registered by that call
share their captured state, including live sprites and images. A callback
can suspend and resume with its captured state intact.

The SDL host runs periodic callbacks before ordinary updates and preserves
registration order within each priority. It follows PXT's live callback
list when code registers another handler during a frame. The compiler also
supports signed 32-bit `&`, `|`, `^`, `~`, `<<`, and `>>` with
MakeCode coercion, masked shift counts, and left-to-right evaluation.

Five differential fixtures matched 89 RGB frames across shared captures,
live registration, a suspended callback, image retention and signed
bitwise operations. The unchanged
`NeverStopTheCoder/Crazy-effect-extension` now lowers past
`screenShake` and `screenCollapse`. Its first blocking diagnostic is
the local `Sprite[]` declaration in `temporalEcho` at `Uu.ts:343`.
The full Cycle112 audit preserved all 342 Linux smoke passes and their
frame hashes across 1,199 archived projects.

VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-frame-callback-qualification/`.

### Typed lists, sprite snapshots and live animation frames

The Linux Arcade compiler supports `Sprite[]`, `Image[]` and signed
integer `number[]` bindings, including empty and populated literals,
aliasing and reassignment. It supports `length`, in-range indexed reads
and writes, ordered `for...of`, `push` and `shift`. Each list keeps its
own identity. `sprites.allOfKind` gives a fresh list in scene membership
order. A sprite saved in a list keeps its identity and image after
destruction until the list releases it.

Lists can be held by globals, setup callback captures and suspended
scripts. The host collects unreachable lists at frame boundaries.
`animation.runImageAnimation` accepts a live `Image[]` and retains it
while the animation is active. The animation observes subsequent writes,
appends and removals, including frames added after an empty start.
There is a limit of 4,096 live lists and 4,096 entries per list. Out-of-range
indexed access reports an error at the authored location.

The six MakeCode replays matched 129 RGB samples. The native stress run
created 6,400 transient snapshots while retaining three live sprites. The
unchanged `League-Microbit/bunny-hop` reached Linux smoke execution.
All seven wire projects now reach `game.askForNumber`.
`Crazy-effect-extension` now reaches the `endTime` callback capture
within `corruptSprite`; the two-activation echo replay covers the
`Sprite[]` operations from `temporalEcho`.

The full Cycle112 audit increased Linux smoke coverage from 342 to 349 of
1,199 archived projects and preserved every previously recorded frame
hash. The new passes include Bunny Hop, both Memory projects, and
`usmanras1/ra1-pr01-retro-game` through the Python source route. All seven
compiled offline in pinned PXT. The unchanged Bunny Hop archive also
matched the first 24 RGB frames. VPS qualification evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-typed-lists-qualification/`.

### Numeric input and wire-game play-throughs

Linux Arcade accepts `game.askForNumber(message, answerLength, useOnScreenKeyboard)`
in a numeric declaration, assignment, or standalone statement. The calling
script suspends while the prompt owns input and then resumes with its own
answer. A numeric procedure can return the answer directly or store it
in a local, compute a result, and return it later. Call a suspending
procedure as a complete initializer, assignment, or return value from a
script with a continuation. Evaluate it into a binding before using the
number in a larger expression. Each invocation retains its own locals
and arguments across the dialog. The keypad shows up to ten characters. Use the directional
buttons to select a key, A to enter it, and B to delete. SDL also accepts
digits, minus, a decimal point, Backspace and Enter. Escape switches
physical entry to keypad-only mode. The third argument can select
keypad-only mode immediately.

The compiler checks signed 32-bit integer destinations and accepts
fractional results for real-valued bindings. A numeric list entry can be
tested directly for nonzero. Typed list iterators may shadow an
outer local, and runtime image bindings and lists can keep writable
copies of image literals. The wire projects use all three operations
after the prompt returns.

The keypad matched MakeCode in 29 RGB samples across retry, wrapped
prompt text, deletion, and confirmation. SDL text entry also covered
length limits, Backspace, integer assignment, and a negative decimal.
The archived wire-game qualification enters a rejected wire count,
selects a supported count, changes a wire color, and requests the game's
cut recommendation. Six projects use the four-wire and serial-digit
path. The seventh project exposes a three-wire solve action.

The full Cycle112 audit increased Linux smoke coverage from 349 to 360 of
1,199 archived projects and preserved every previously recorded frame
hash. VPS qualification evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-number-prompt-qualification/`.

### Captured background callbacks registered by setup code

A synchronous setup procedure can register a block-bodied
`control.runInParallel` worker or `forever` callback. Its captured
numbers, booleans, sprites, images and typed lists belong to that setup
call. A background worker and the frame callbacks registered by the
same call share the changes to those bindings. The worker keeps the
bindings across a wait, and frame-boundary collection releases the
activation after its last owner finishes. A repeating worker keeps its
captures across iterations.

The compiler also evaluates `Math.PI` in real-valued expressions.
An empty inline image literal (`` img`` ``) evaluates to null, as it
does in the pinned MakeCode simulator. Passing it to `Sprite.setImage`
keeps the current image.

The four focused replays matched 52 RGB frames. They covered two
independent setup calls, a retained sprite destroyed during a wait,
repeating workers, and trigonometry with the null image literal. A
native stress run released all 85 worker-only activations after their
scripts finished. `NeverStopTheCoder/Crazy-effect-extension` now
lowers as an extension with an empty entry point. Two caller replays
loaded the archive's unchanged `Uu.ts` and matched 144 RGB frames
across the fade, collapse, and temporal echo effects, including a run
with random corruption enabled. The Cycle112 audit
preserved all 360 Linux smoke passes and their frame hashes across
1,199 archived snapshots. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-background-capture-qualification/`.

### Named and forwarded background callbacks

Linux Arcade accepts a named zero-argument void procedure in
`control.runInParallel` and `forever`, including an exported namespace
procedure. Each registration starts an independent continuation with its
own locals. Synchronous procedures can forward a callback through
explicit `() => void` parameters. A concise arrow can call a supported
procedure, and captures from a synchronous setup procedure remain live
through nested workers and forwarding procedures that pause. The
callback context is released when its last owner finishes. Callback
values currently flow through typed parameters and background
registration. Calling them directly or storing them in lists remains
outside this scope.

The focused audit recorded these first remaining blockers in the
unchanged Cycle112 snapshots.

| Archived project | First remaining blocker |
| --- | --- |
| `UnsignedArduino/ArcadeMIDI` | Namespace declarations outside the supported procedure, enum and image forms |
| `sargedev/control` | Procedure result outside supported void, number, boolean and read-only image forms |
| `Chemthunder/coil` | Procedure result outside those same forms |
| `Quarequin/idx-font` | Unsupported integer or Boolean expression |
| `felixtsu/pxt-spritelife` | Unsupported integer or Boolean expression |

Three focused replays matched 36 sampled RGB frames against pinned PXT,
using stable samples around the worker wakes. The delayed forwarding
trace kept two setup contexts and two forwarding contexts live until
their workers completed, then reclaimed all four. The full Cycle112 audit
preserved all 360 existing smoke passes and their frame hashes. Nine of
the 1,199 archived snapshots reached a different first diagnostic.
VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-forwarded-worker-qualification/`.

### Procedure results and corpus sprite failures

Procedures that complete synchronously can return a string or a typed
list of numbers, images or sprites. A string result can be passed to
another procedure, composed with template expressions or concatenation,
or displayed in an Arcade text sprite or a dialog. String results use
the existing 128-character text value. Returned lists can be indexed
directly, assigned to a binding or passed to another supported list
operation. The list and its elements retain their existing identity and
lifetime rules across frames.

Pinned MakeCode reproduced the four native empty-sprite failures in the
unchanged Cycle112 originals. `MiroTotev/demo_arcade` and
`issue4th/untitled` fail during startup with or without input.
`PomPomMom/base-code-conditionals` and `GustavLK/sep1-spil` run
idle and fail after the early A and Right inputs, respectively.
The PXT replay used the smoke test's button order with 20 ms between
presses and captured a separate idle run for each project.

The result replays matched 20 sampled RGB frames against pinned PXT.
The full audit retained all 360 existing smoke passes out of 1,199 and
all of their frame hashes. Eleven projects reached a different first
blocker beyond changes to diagnostic wording. For example, the
`CamelCityTimeJam` image-frame procedure advanced to a UI expression,
and `Chemthunder/coil` advanced from a string result to a later
unsupported result type. Evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-procedure-result-qualification/`.

### Named sprites and larger sprite images

Global sprite names beyond the eight fixed slots use generation-checked
references in the existing spawned pool. These bindings preserve
authored creation order, work as projectile origins, and keep the
current object reachable when a scene changes. Recreating a sprite
after destruction gives the replacement a fresh generation.
Global names initialized to null use no live sprite slot.

Sprite images can be up to 512 × 512 pixels. The compiler and native
host share the image limit. The framebuffer remains 160 × 120, with
normal sprite clipping and image replacement. Both sprite regressions
run with `verify-named-sprites.mjs` and compare pixels and positions to
pinned MakeCode.

The full audit increased from 360 to 362 native smoke passes out of
1,199. All 360 prior passes preserved their frame hashes. The newly
passing `BLEXTO/corre-o-te-moris` and
`pslib-cz/2020p2web-makecode-project-mireknovakP2` also compiled in
pinned MakeCode. In longer playback, `BLEXTO/corre-o-te-moris` created
its 16 × 199 wall at 1,000 ms and entered the loss screen. The first
four samples matched. The loss screen differed at the 1,030 ms
MakeCode sample. The evidence includes both frames and the native trace.
The change adds 184,000 bytes of zero-initialized storage to the Linux
host object for tile contacts. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-18-arcade-named-sprite-qualification/`.

### Confirmation and text prompts

Linux Arcade accepts `game.ask` in Boolean declarations, assignments
and standalone statements. A confirms and B cancels after the lockout.
A held button must be released before its next press can answer.
`game.askForString` accepts up to 24 characters. Its on-screen keyboard
provides movement, case switching, deletion and confirmation. SDL also
accepts ASCII keyboard entry, Backspace and Enter. Escape switches to
on-screen entry.

A synchronous string procedure used by `sprite.sayText` can now take a
direct confirmation, string or number prompt as an argument. The
compiler captures the receiver once, evaluates arguments in source
order, and stores each result in the current continuation across waits.
An observed startup presentation offset in PXT limits the confirmation
frame comparisons to samples after the first screen flush.

A prompt can also be part of a larger expression in a declaration,
assignment, `if` condition or call argument, such as
`if (!game.ask("Leave?"))`, `game.askForNumber("Size", 2) * 10` or
`game.splash(game.askForString("Name"))`. The compiler asks each prompt
first and keeps its answer in the continuation. An `else if` prompt
opens only when its condition is reached. The compiler refuses a prompt
that follows another value in the same expression, or sits on the right
of `&&` or `||`, because the wait would change the order of evaluation.
Store the answer in a variable there, and in a loop condition. An integer
expression stops with a source location if the player enters a decimal.

`info.setScore`, `info.changeScoreBy`, `info.setLife` and
`info.changeLifeBy` accept fractional amounts. As in PXT, the total is
truncated after the change is added, so changing three lives by
-0.000006 leaves two.

`verify-prompt-values.mjs` compares ten programs with pinned PXT in 453
frames. PXT presents a confirmation on its next 200 ms flush and closes
an answered prompt on a separate poll, so those frames are left out. In
them, and in every other frame, each nested prompt draws the same native
pixels as the program that stores its answer first.

The unchanged `J-Han69/adventure-Nickle` source advances past its two
prompts to the unannotated image array at line 598.

The four prompt replays matched 37 sampled RGB frames. The numeric
prompt regression matched 29 more. The full audit increased from 362
to 363 native smoke passes out of 1,199 with every prior frame hash
preserved. The unchanged `virtual-mad-libs` also compiled in pinned
MakeCode. Native desktop input completed its five questions and
displayed the first story screen. Default keyboard mode showed
different prompt pixels in MakeCode and SDL. The evidence includes
both prompt frames and the native trace at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-string-prompt-qualification/`.

### Image-list inference and random picks

A nonempty array of supported image values can infer `Image[]` in
declarations, indexes and procedure results. The list stores the
original image references so a mutation remains visible through other
bindings. Clones remain independent. Direct literal animation frames
keep their static frame table. Empty and mixed arrays still require
a supported type or element set.

`list._pickRandom()` uses the same deterministic stream as other Arcade
random operations. The receiver is evaluated once, and multiple picks
are evaluated left to right. An empty image or sprite list returns a
missing reference and advances the stream as the pinned PXT helper
does. A numeric pick from an empty list reports an out-of-bounds
diagnostic because the numeric representation has no undefined value.

The unchanged `J-Han69/adventure-Nickle` passes a native smoke run.
An extended native replay confirmed the startup question and entered
the name before moving the player.

The full audit increased from 363 to 380 native smoke passes out of
1,199 archived snapshots. All prior frame hashes matched. The two
targeted replays matched 29 sampled RGB frames against pinned PXT.
`RandyCHS/arrays-challenge-1-demo` advanced from a lowering failure
to the native coordinate guard at a division by zero. Pinned PXT
continued to animate the original sprite. The audit and replay
evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-inferred-list-qualification/`.

### Sprite coordinate and image index boundaries

`setPosition` leaves an axis in place when its requested coordinate is
nonfinite. The pinned PXT method converts the delta for that axis to
Fx8 zero. Coordinate properties convert the destination edge itself
to Fx8 zero instead. Finite coordinates and velocities outside the
native fixed-point range still report a runtime error.

An initialized `Image[]` returns a missing image at an out-of-range
index. `setImage` then keeps the current image, and a fallback can
supply a replacement. A write at the end extends the list. A write
further on also works in a sprite list, but in a number list it reports a bounds
error, where PXT leaves a gap. Numeric reads and uninitialized list receivers still
use the checked path.

The unchanged `RandyCHS/arrays-challenge-1-demo` now passes its native
smoke run and compiles in pinned MakeCode.

The focused replays matched 30 RGB frames against pinned PXT. The
archived original matched 21 additional samples across forward and
reverse passes through the image list, including both upper-bound
reads. The full audit increased from 380 to 381 native smoke passes
out of 1,199 with every prior frame hash preserved. Evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-coordinate-boundary-qualification/`.

### Namespace lists and numeric tables

Private and exported Arcade namespace bindings can hold typed number,
image and sprite lists. Namespace lists initialize in source order.
The compiler resolves private references inside their declaring
namespace and respects local shadowing. Replacing a mutable binding
keeps any aliases to the previous list. A const list can still have
its elements updated.

Explicit `number[][]` declarations support indexing, replacing and
iterating rows. Namespace, global and continuation list roots keep
reachable rows and images alive across frame boundaries. Pure
namespace list declarations in an extension add no runnable entry
point on their own.

`Quarequin/betterimage` now lowers both its `mt4: Image[]` list and
`DirT: number[][]` direction table. Its first remaining diagnostic
is the enum switch in `ImgSize` at line 161.

The new replays matched 36 RGB frames against pinned PXT. The
full Cycle112 audit preserved all 381 native smoke passes and their
frame hashes across 1,199 archived snapshots. `betterimage` was the
one snapshot that reached a different first diagnostic. VPS evidence
is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-namespace-list-qualification/`.

### Numeric and enum switches

Linux Arcade accepts switches on signed integer expressions and numeric
enums. Each switch evaluates its discriminant once. Grouped labels,
default clauses in any position, fallthrough, break and continue in an
enclosing loop keep their MakeCode semantics. A case body can suspend
and resume in place. Put case-local declarations inside a braced
block. The compiler reports duplicate cases, unsupported case
expressions and reachable paths that leave a result procedure without
returning.

The archived, unmodified `Quarequin/betterimage` extension compiles in
pinned MakeCode and gets past `ImgSize` in Linux Arcade. Its first
remaining diagnostic is `let xi, yi = 0` in `stampImage` at line 122.
`Quarequin/datetime` gets past its enum switch in `gettype` and now
stops on an inferred list return in `getdateindex` at line 102.

Both switch replays matched pinned MakeCode across 27 RGB frames.
Three namespace-list regression replays matched another 36 frames,
and all 252 probe tests passed. The full Cycle112 audit preserved
all 381 native smoke passes and their frame hashes across 1,199
snapshots. The two extensions above are the only changed first
diagnostics. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-switch-qualification/`.

### Ordered locals and numeric list results

Local `let` and `const` groups evaluate each initializer in source
order. Later initializers see earlier bindings. An uninitialized local
`let` in the integer subset starts undefined. An explicit `boolean`
annotation also supports undefined. Assignment makes the value
available to subsequent reads, including after a pause or from a
captured interval callback. Direct reads of undefined scalars report
the authored source location.

Homogeneous nonempty list literals in procedure returns can infer a
result type. Numeric, text and image lists support
`indexOf(value, fromIndex?)` with first-match order, negative offsets
relative to the list end, and `-1` for misses or a start past the end.
Text is compared by value and images by reference identity. Text lists
also support `insertAt` and `unshift`, including through aliases.
The original `kairom316/CSPCT` archive now passes the Linux smoke
and offline pinned MakeCode compilation. The typed-list replay checks
that identical-looking images can occupy distinct positions and that
a text list can be searched after mutation through an alias.

The archived `Quarequin/betterimage` source now lowers as a library.
The replay runs its original `ReColor` and `stampImage` functions
through an authored caller and matches the pinned MakeCode display.
Run `verify-ordered-locals.mjs` with `BW_ARCADE_BETTERIMAGE_FILES`
set to the archived `files.json` to include that consumer case.
`Quarequin/datetime` gets through `getdateindex` and reaches the
seven-number callback signature in `getdateinzone` at line 118.
Both unchanged archive snapshots compile in pinned MakeCode.

The four new replays matched 55 RGB frames against pinned MakeCode.
The prior switch replays matched another 27 frames, and all 254 probe
tests passed. The full audit preserved all 381 native smoke passes
and their frame hashes across 1,199 archived snapshots. The diagnostic
in `marcelliusweave/exp` now identifies the unsupported `TileMap`
annotation at line 3.
VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-ordered-locals-qualification/`.

### Typed numeric callbacks

Synchronous callbacks with required numeric parameters and a void
result retain their arity through namespace slots, typed parameters,
and calls forwarded through a second procedure. The generated C
selects one typed function pointer before evaluating the arguments
from left to right. Calls report signature mismatches at the authored
site. The runtime guards unassigned and re-entrant calls.

`Quarequin/datetime` now lowers, compiles, and enters its native
startup code. The original source stops at line 62 while filling
its date table because a row reaches the 4,096-entry limit. Pinned
MakeCode compiles the unchanged snapshot.

The three callback replays matched 78 RGB frames with pinned
MakeCode. The ordered-local and list regression replays matched
another 55 frames, and all 255 probe tests passed. The full audit
preserved all 381 native smoke passes and frame hashes across 1,199
snapshots. The other changed diagnostic still names the unsupported
callback signature in `jwunderl/arcade-github-pages-messages`.
VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-numeric-handler-qualification/`.

### Compact numeric lists

Numeric lists store signed 32-bit entries. Typed constructors
identify numeric, image, sprite, and row lists so the collector
can follow the references in each kind. Numeric allocations have
a limit of 2,097,152 entries per list and 64 MiB of total allocated
numeric capacity.

The native storage stress test builds seven rows with 1,825,520
entries each. It checks row aliases, indexed reads and writes,
negative search offsets, shift, and the diagnostic from a request
over the aggregate allocation budget. The unchanged `datetime`
snapshot gets past the old row limit. It reaches the per-event
loop budget at line 58 during startup.

The stress run used about 57 MiB peak resident memory. All 255
probe tests passed, and the namespace-list and ordered-local
replays matched 91 MakeCode frames. The 1,199-snapshot audit
preserved all 381 native smoke passes and their frame hashes.
`datetime` was the only changed diagnostic. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-compact-list-qualification/`.

### Bounded startup for large Arcade tables

Standalone startup has one allowance of 2,000,000 loop iterations,
shared by the initial script, its synchronous procedure calls, and
its continuations across pauses. Ordinary events use a separate
10,000-iteration allowance, including events dispatched during
startup. The SDL host checks for a quit request every 4,096 startup
iterations and leaves pending game input in the event queue.

The unchanged `Quarequin/datetime` snapshot now completes its native
smoke run. A native consumer verifies all seven rows have 1,825,520
entries and receives `[1, 1, 3, 7, 7, 1, 1]` and
`[31, 12, 5000, 1, 1, 377, 1890492]` from the first and last
seven-argument callbacks. Pinned MakeCode compiles the original
snapshot. The differential replay uses a 35-year table and
checks both callbacks against MakeCode across 18 RGB frames.
On the VPS the full native consumer took 0.58 seconds at about
57 MiB peak resident memory.

Run `verify-startup-budget.mjs` to exercise startup exhaustion
across a pause, ordinary event exhaustion, and a quit request
during initialization. Set `BW_ARCADE_DATETIME_FILES` to the
archive's `files.json` to include the date-table consumer checks.

All 255 probe tests passed. Startup regression replays matched
144 additional MakeCode frames across pauses, conditions, and
dialog chains. The 1,199-snapshot audit increased from 381 to
382 native smoke passes with every prior frame hash preserved.
VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-startup-budget-qualification/`.

### Loop bindings in registered callbacks

A synchronous setup procedure can register frame, interval and
background callbacks from a loop. Bindings declared in a loop body
have fresh storage on each iteration. A list `for…of` binding also
has per-iteration storage. The classic `for` initializer binding
is shared across that loop, as it is in pinned MakeCode. Callbacks
from the same iteration see writes to the same binding, and
callbacks from different iterations can share an enclosing local.

Escaping loop contexts retain their parent environments. The
collector follows those links to keep sprites, images, lists and
workers reachable. The replays cover nested loops, mutation
after registration, `continue`, a destroyed sprite held by a
callback, and a fresh set of contexts after an in-app restart.

All 256 probe tests passed. Interval and worker replays matched
140 RGB frames with pinned MakeCode. The loop worker test
reclaimed both iteration contexts and their shared parent after
the workers completed. The full audit preserved all 382 native
smoke passes and their frame hashes across 1,199 archived
snapshots. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-loop-capture-qualification/`.

### Captures across setup suspension

Named setup procedures retain their parameters and local bindings
across pauses, including bindings from each iteration of a loop.
Each invocation has its own environment. The callback and any
resumed setup code share the promoted binding, so a write after
a pause is visible to an earlier registration.

The native collector traces both the unpromoted fields in live
fiber storage and any promoted callback environments the setup
still needs. On return it releases the setup's references, while
the registered callbacks retain their own. Frame callbacks
registered from inlined sprite events and background workers use
the same binding layout as callbacks registered during startup.

Five new replays matched 58 MakeCode frames. They cover separate
and concurrent setup calls, waits inside loops, overlap-driven
registration, and a setup that reads captured state after its
worker completes. The native trace confirms that the last
environment is collected once the setup returns.

All 257 probe tests passed, and the previous loop and worker
replays matched another 140 MakeCode frames. The 1,199-snapshot
audit preserved all 382 native smoke passes and their frame
hashes. The new lowering order reports a different first
diagnostic in two unsupported projects. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-suspending-capture-qualification/`.

### Numeric fallback, Sprite references and procedure scope

Numeric `||` keeps the first truthy numeric value, evaluates its left
operand once and evaluates the right operand only if necessary. The replay
compares integers, fractional results, signed zero, NaN and infinities.
In `Quarequin/snes-mode7` both fallbacks now lower. At that checkpoint the first refusal was the
fractional constant `390625e-8`.

Procedures can return `Sprite[]` through inferred results, including an
empty branch. `Sprite[].filter` preserves scene order and supports local
captures. Direct indexing of a filter result reuses its emitted helper.
The Inventory archive (`darzu/arcade-inventory`) still needs its private
`game.currentScene().spritesByKind` access. Public `sprites.allOfKind` and
the filter result are covered by replay.

Sprite equality compares sprite identity across fixed actors, parameters,
and generation-tracked references. A destroyed sprite remains distinct
from its replacement. The fighting-game archive
(`lithawk007/fighting-game`) now passes the attacker comparison and reaches
an unsupported callback operation. The archived source also has pinned
MakeCode compilation errors.

A procedure parameter can shadow an outer procedure name. Numeric and
handler parameters resolve lexically in TypeScript and Python-normalized
source. A call to a scalar parameter reports a diagnostic at the call site.
The Python measurement converter
(`diegoarteagaITB/mp15-uf1-ta03-conversor-de-mesura-c-f-diego-arteaga-quevedo`)
uses two suspending numeric procedures at startup. The generated
Linux program requests both values before running the selected conversion
and uses the pinned Arcade semantics for `Math.roundWithPrecision`.
The original Python source positions are retained in the generated C.

Legacy `sprite.say` creates a ghost sprite that keeps its position,
depth and lifetime behavior in its owning scene. Four headless replays
matched 41 MakeCode frames across creation, repeated calls, replacement,
expiry, scrolling, camera edges and a covered scene. The native run and
pinned PXT compilation pass for `mjcipriano/makecode-testfourplayer` and
`pslib-cz/2020p2web-makecode-project-filcast019`. `GiovanniPanaino/spritekind`
passes speech lowering and reaches a callback parameter naming restriction.

The combined qualification ran 264 unit tests and matched 121 RGB frames
across nine headless replays. The 1,199-snapshot corpus audit found
388 native smoke passes and preserved the frame hashes of all 382
previous passes. Pinned offline PXT compiled all 6 new native
passes. Audit evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-parallel-qualification/`.

### Fractional local literals and sprite event scope

A fractional scientific-notation literal in a local declaration uses
double storage through numeric procedures and motion. Integer-only calls
still need an explicit projection. `Quarequin/snes-mode7` passes its
`390625e-8` declaration and reaches `pins.createBuffer`.

Sprite parameters in overlap, lifecycle, status, tile and wall callbacks
can shadow an authored sprite name. Callback mutations use the event's
sprite, while separately authored procedures still resolve the outer
sprite when inlined across a pause. Six headless replays matched 69
frames. The unchanged `GiovanniPanaino/spritekind` snapshot passed
native smoke and compiled under pinned MakeCode. Its replay matched 38
frames through both startup splashes, movement and shooting.

The 1,199-snapshot corpus audit found
392 native smoke passes and preserved the frame hashes of all
388 previous passes. Pinned offline PXT compiled all
4 new passes. All 266 probe unit tests passed.
VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-local-scope-qualification/`.

### Managed replacements during sprite callbacks

Synchronous lifecycle and contact callbacks can install a new
`sprites.create` result in a managed global binding or clear it.
Creation callbacks observe the previous binding until the new sprite
returns. During a wall hit, each handler keeps the original participant
even if an earlier handler destroys it and allocates another sprite.
The Snake Remastered snapshot passed native smoke and pinned MakeCode
compilation. The Bloby snapshot reached the wall callback movement guard.

### Buffers, sprite lists and legacy galleries

The Linux probe supports bounded fixed-length `Buffer` values, byte
assignments and column-major image row reads and writes. The image
blitter preserves clipping, nearest-neighbor scaling, transparency,
self-copy order and the matching simulator's overlap-check behavior.
Fractional local quotients, two-argument extrema and comma-separated
`for` increments cover additional graphics calculations. The unchanged
`Quarequin/snes-mode7` extension compiles in pinned MakeCode. Its native
lowering reaches the nested block's `color` declaration. The image
replays exercise the new APIs in standalone runnable projects.

The Inventory route can read previous membership in a scene's sprite-kind
index, snapshot sprites in order, and filter by squared distance. A
`Sprite[].forEach` callback shares lexical captures and uses the list's
initial length. `darzu/arcade-inventory` compiles in pinned MakeCode and
now reaches the fractional follow speed passed to `Sprite.follow`.

Legacy fixed resource helpers resolve through the pinned MakeCode
project loader and retain their authored order, including underscore
helper filenames and dotted static image namespaces. Existing generated
resource companions keep their verification. Three of the six archived
legacy galleries are resource-only projects. Circle advances to member
call resolution. Bomberman lacks a resource required by pinned PXT.
Bigger Tilemaps reaches the `tsconfig.json` manifest entry.

All 269 Arcade unit tests passed. Nine headless replays matched 116
MakeCode frames. The 1,199-snapshot corpus audit found
395 native smoke passes and preserved the frame hashes of all
392 prior passes. Pinned offline PXT compiled all
3 new passes. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-buffer-inventory-gallery-sprint/`.

### Scoped graphics routines, fractional follow and wall replacements

Nested scalar declarations in a procedure can shadow an outer local of
the same scalar family while retaining distinct storage across loop
iterations and callback resumption. Compound conditions short-circuit
numeric operands against zero and NaN. `Quarequin/snes-mode7` compiles
with pinned MakeCode and its native lowering reaches two local
coordinate functions with an optional parameter.

`Sprite.follow` now preserves fractional speed and turn rates. Inventory
passes that step and reaches its `setTimeout` closure. A wall callback
can position and launch a replacement while later wall callbacks still
see the original participant. The runtime guards aliases to an active
collision sprite. Synchronous placement remains guarded when a tile
callback can suspend. The unchanged `cioffstix/bloby-bloblob-lobby` passed
native smoke and compiled under pinned MakeCode.

The project loader accepts root `tsconfig.json` as MakeCode metadata.
Member dispatch respects a Sprite parameter shadowing an authored
namespace. Both larger legacy-gallery projects compile with pinned
MakeCode. Circle reaches a class-valued result. Bigger Tilemaps reaches
a result switch whose five enum cases lack a fallback path.

All 271 Arcade unit tests passed. Fifteen headless replays matched 223
MakeCode frames. The 1,199-snapshot corpus audit found
397 native smoke passes and preserved the frame hashes of all
395 prior passes. Pinned offline PXT compiled all
2 new passes. VPS evidence is at
`/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-19-arcade-scope-motion-gallery-followup/`.

### Linux Arcade raster, timer, and tilemap support

The full audit covered 1,199 archived projects with verified inputs. Native six-frame smoke passed for 398, including one new pass. All 397 previous passes retained their frame hashes. Offline pinned PXT compiled each new native pass.

- Local numeric coordinate helpers can use expression-bodied `const` arrows,
  typed parameters, literal defaults, and an omitted Boolean tested as a
  condition. Calls observe the lexical bindings, including the current loop
  coordinates, and evaluate arguments once in source order. The Mode 7 archive
  compiles as a library and the authored replay invokes its unchanged normal,
  perspective, and distortion methods. All 15 frames match pinned MakeCode.
- `helpers.imageFillPolygon4` writes palette pixels into a mutable image.
  Clipping, integer conversion, degenerate edges, color-zero writes, and
  updates to sprites using that image agree with MakeCode in the 12-frame
  polygon replay. The 48-shape fixture and input-triggered writes include
  effectful coordinate calls and a transparent cut.
- `setTimeout` registers one asynchronous callback per call. Stable Sprite
  parameters, including `Sprite[].forEach` items, retain their generation
  identity. The focused replay exercises distinct pickups and destroyed
  items, and checks negative, zero, and fractional delays at sampled frames.
  In nine replay frames using the unchanged Inventory extension, two items
  enter pickup range and disappear separately while a third stays outside.
  The original Inventory snapshot passes native smoke. Its inventory-test
  companion compiles in pinned PXT and yields an empty native program.
- Synchronous procedures have typed C forward declarations. Calls inside
  inline sprite iteration participate in effect and recursion checks. This
  allows the Inventory helper to compile. Recursive calls stop with a
  diagnostic past 100 nested calls.
- `tiles.TileMapData` parameters, results, aliases and `width`, `height`,
  and `scale` reads work on active and inactive maps. Numeric procedures can
  return from a sole switch that covers every value in the annotated enum
  parameter. Out-of-enum values get a source-located native diagnostic.
  The fixture matches 12 frames and checks incomplete switches and invalid
  selectors. The unchanged Bigger Tilemaps archive compiles in pinned PXT
  and now reaches its first namespace class at `state.ts:2:5`.

### Linux Arcade legacy tilemaps, buffers, and screen drawing

The full audit covered 1,199 archived projects with verified inputs. Native
six-frame smoke passed for 403, including 5 new passes. All 398 previous
passes retained their frame hashes. Offline pinned PXT compiled each new
native pass.

- The bundled `color-coded-tilemap` dependency now lowers map image and
  tileset operations. Map images and exact-size tile art remain live.
  Size-adjusted art retains the pinned renderer's cache behavior. Numeric
  colors supply the default art, tile definitions survive map clears and
  replacements, and collision flags apply to all cells of the defined
  color. Indexed wall callbacks run before general wall callbacks.
- Color-coded tile searches can place a sprite on a random match or
  iterate a column-major snapshot using `for…of` and `scene.place`.
  Standalone legacy `tiles.Tile` objects and the full mutable `Tile[]`
  interface remain outside this subset.
- Modern tile locations retain fractional columns and rows. Consumers
  distinguish raw coordinates, bounds tests, and conversion to signed
  pixel positions. Older image-only companions may supply validated
  direct `myTiles` members without an `assets.tile` lookup factory.
  The original Summoner archive compiles offline and reaches native smoke.
- `Buffer[]` reuses managed list storage. The replay covers aliases,
  byte access, list replacement and capture across a wait. Namespaces
  accept private packed image constants and interface declarations
  whose uses require no emitted code. The exact Duckie archive compiles
  in pinned MakeCode and reaches its first unsupported class,
  `LightSource` at line 47, during native lowering.
- `game.onPaint` and `game.onShade` can draw with the active `screen`
  image. Filled rectangles clip to the framebuffer. Normal-font text
  accepts dynamic strings and the default color. The paint replay
  checks callback order, scene depth and clipping. The original fighting-game archive
  fails pinned MakeCode compilation at six calls to absent
  `screen.printString` and `screen.clearScreen` APIs. A temporary copy
  using supported paint and screen APIs compiles and runs the smoke schedule.
- Newly exported Linux archives include every C include needed to
  rebuild their generated program outside the repository. The compiler
  receipt includes the motion-value lowerer, and the verifier still
  recognizes earlier archive layouts.

### Linux Arcade scaling, legacy tiles, and data models

The full audit covered 1,199 archived projects with verified inputs. Native
six-frame smoke passed for 413, including 10 new passes. All 403 previous
passes retained their frame hashes. Offline pinned PXT compiled each new
native pass.

- The bundled `sprite-scaling` package supports setting and changing a
  sprite's scale by percentage or pixels. The sprite APIs also support
  `setScale`, `changeScale`, and the `sx`, `sy`, and `scale` properties.
  The replay exercises anchors, proportional single-axis scaling, live
  image edits, image replacement, fractional size reads and sprite
  opacity overlaps. The Linux renderer keeps the source image separate
  from its display raster. The runtime guards scaled sprites at 200
  pixels per axis.
- Standalone legacy `tiles.Tile` handles carry their originating map.
  They can be saved, aliased, compared with null, queried for coordinates
  and tile color, and passed to sprite placement. Handles track map
  replacement and scale changes in their legacy map object. The
  unchanged CaptainChicky archive compiles offline and passes six-frame
  native smoke. Its authored reference fixture separately verifies
  changing frames and sprite placement.
- Nested Boolean generation arrays preserve sparse slots, false values,
  and aliases to planes and generations across replacement and a pause.
  The unchanged Conway archive now reaches the optional procedure
  parameters at line 276 in native lowering. Fourteen sampled frames
  verify the generation swaps and reset. The fixture excludes one
  pause-boundary observation where the two runtimes sample at different
  phases.
- Guarded namespace classes support distinct instances with initialized
  integer fields, constructors, synchronous methods, and reference
  aliases. Storage is bounded to 4096 allocated slots per class during a
  process. The Duckie and Circle archives reach their first unsupported
  reference-valued fields, `LightSource.anchor` and `Circle._sprite`.
  Compiled Linux archives retain the class lowerer's compiler identity.

### Linux Arcade scrolling, retained lists, and reference fields

The full audit covered 1,199 archived projects with verified inputs. Native
six-frame smoke passed for 417, including 4 new passes. All 413 previous
passes retained their frame hashes. Offline pinned PXT compiled each new
native pass.

- The Linux compiler admits the vendored Microsoft Arcade Background
  Scroll v0.1.2 package at commit `941e0a3afee4cd4097c1f9853a9ee7299622c7e5`
  (MIT). Its root-scene layers support speed, camera tracking and
  multipliers, offset reads and writes, live image references and
  z-order. The host wraps positions inside the image dimensions and
  composites the same clipped copies as the pinned extension. The two
  focused replays compare speed and camera behavior, and a third replay
  covers an inline backdrop larger than the screen. The exact pinned
  package admits inline backdrops up to 512 pixels per axis.
- Legacy `scene.getTilesByType` results can be retained as bounded
  editable `Tile[]` lists. Aliases, indexing, assignment, shift, push,
  and iteration preserve the originating tile handles and observe a
  later change in map scale. Direct selection loops retain their packed
  snapshot path. The unchanged Delivery 1 archive compiles offline and
  passes six-frame native smoke.
- Managed class fields can store nullable Sprite and Image references and
  Boolean values. Read-only field getters preserve reference identity
  through aliases and scene yields. The Circle archive compiles offline
  and now reaches its first string field, `_dataText`, in native lowering.
- Native procedures can accept optional Image and Boolean parameters.
  Omission, explicit undefined, null, and default expressions follow the
  pinned compiler's argument rules. `scene.backgroundImage()` exposes a
  shared live image, and its null sentinel has one identity across the
  host and generated code. Duplicate case values dispatch to the first
  matching case and preserve authored fallthrough. Single-statement
  loop bodies use the existing bounded loop lowering. The unchanged
  Conway archive compiles offline and lowers as a library with no
  startup entry.

### Linux Arcade desktop input, palette operations, and text fields

The full native smoke audit verified all 1,199 archived inputs. The 417
existing passes retained every sampled frame hash, and this slice added no
new corpus passes. Of the 16 projects previously blocked on
`browser-events`, 12 now reach compilation or an empty-program result,
and four still need other extensions. The focused fixtures exercise the
new operations directly.

- The compiler admits the pinned bundled `browser-events: "*"` package.
  SDL keyboard input supplies named key state, press, release and repeat.
  Top-level registrations support a replaceable primary callback and
  additional listeners. The runtime keeps the Arcade controller mapping
  active on the same physical keyboard. A pinned MakeCode replay compares
  24 exact RGB frames with key state, callback ordering and repeat timing.
  A standalone TypeScript listing can use the same built-in input APIs
  through the native package builder. Project builds require the bundled
  dependency declaration in `pxt.json`.
- SDL mouse input uses framebuffer coordinates from the active logical
  viewport. Programs can observe pointer transitions, buttons and wheel
  deltas, and set cursor visibility. The replay compares 18 exact RGB
  frames with a letterboxed viewport, two buttons, an ignored wheel
  event inside the throttle window and exit and reentry.
- `Image.mapRect` remaps a clipped mutable-image rectangle through its
  palette lookup buffer. `screen.mapRect` applies the same mapping at its
  place in paint and shade order. The pinned replay compares 12 RGB frames,
  including short maps and separate palette entries that both render black.
- Managed classes support string fields, constructor defaults and ordinary
  setters paired with direct-field getters. Aliased instances share the
  same managed field state. Explicit `string[]` lists support the existing
  typed list operations. The two replays compare 20 RGB frames in pinned
  MakeCode.

The unchanged Cursor Menu archive reaches class inheritance. Mag Beta
reaches multiplayer controller event registration. The unchanged Duckie
archive reaches its structure-valued `LightSource.anchor` field. The
Circle library reaches a nested `Circle[]` field after compiling its
string fields and setters. These are first compiler diagnostics for the
original inputs.

### Linux Arcade project packages, controller replacement, and inheritance

The native smoke audit verified all 1,199 archived inputs. It passed
419 projects. Every one of the 417 previous passes retained all sampled
frame hashes. The unchanged Mag Beta and Moving Ducks 1 Player Complete
archives also compiled offline in pinned MakeCode. Four focused replays
matched 74 frames against the reference. The integrated test gates passed
278 targeted tests and six Linux package tests.

- The standalone Linux package builder accepts an authored TypeScript
  `pxt.json` project, including its declared production sources and native
  generated resource data. The verified archive stores original UTF-8
  source in `source/project.json`, with stable paths in generated C.
  Packaged applications run with the system SDL2 runtime.
- Direct controller handlers and multiplayer callbacks can replace earlier
  registrations. A second multiplayer registration updates its original
  wrapper while preserving a direct handler that subsequently took over
  that player's button. Startup delays preserve each binding's installation
  point. The unchanged Mag Beta archive now compiles in pinned MakeCode
  and passes native smoke.
- Nullable legacy action-animation bindings accept later construction in
  source order. The exact Moving Ducks 1 Player Complete archive passes
  native smoke and pinned MakeCode compilation. Hero Run reaches the
  remaining decimal gravity expression.
- Authored scalar classes can extend a named class in the same namespace
  and inherit its fields, accessors and methods. Explicit and implicit
  constructor forwarding preserve base instance state. Base aliases and
  `super` method calls use the same live object. Cursor Menu still
  requires inheritance from the SDK Sprite type.
- Image pixel reads and writes convert real coordinates to signed 32-bit
  values at the runtime boundary. Positive and negative fractions follow
  the pinned simulator's truncation and clipping. The unchanged 2D array
  of life project reaches real-coordinate storage in its number list.

### Linux Arcade Python packages, Menu input, and expanded gameplay

The native smoke audit verified the hashes of all 1,199 archived inputs.
It passed 427 projects, including eight new passes. All 419 previous
passes retained every sampled frame hash. Five new passes use fractional
values in pizza cost examples, two use Menu input, and one uses expanded
overlap registration. Pinned MakeCode compiled all eight original inputs
offline. The focused and regression replays matched 154 RGB samples,
and the integrated gates passed 278 targeted tests and eight package tests.

- The standalone Linux packager accepts an active Python project through
  `pxt.json`. The archive keeps the original Python and companion text,
  the authoritative pinned MakeCode translation in `generated/main.ts`,
  and the generator identities. The relocated Linux executable runs the
  translated Python. Independent builds produced identical archives.
  Verification rejects an altered translation, and malformed Python
  fails before publication. The command accepts either language through
  `node scripts/probes/arcade-linux-aot/package.mjs path/to/pxt.json output.tar.gz`.
- Authored `controller.menu` callbacks receive SDL Backtick and primary
  gamepad Start input, including press, release, repeat and held state.
  The headless replay compares 47 RGB samples with pinned MakeCode.
- The overlap dispatcher tracks up to 32 ordered registrations. A
  pinned MakeCode replay uses the low and high halves of the overlap
  mask on the same pair of sprites and compares 15 RGB samples across
  contact, sustained overlap and separation.
- Explicit and inferred numeric bindings can retain fractional values
  from their initializer or assignment. Sprite acceleration and
  friction preserve the pinned MakeCode Fx8 conversion at their motion
  boundary. Literal indexing into `tiles.getTilesByType` follows packed
  snapshot order and keeps the originating map with the selected location.
  Legacy speech preserves fractional durations through scrolling and expiry.
  The replay covers two bubbles whose durations straddle the same frame
  boundary.
- Managed classes support initialized Buffer fields, Buffer getter
  results and method parameters, and public constructor parameter
  properties. TypeScript `implements` annotations compile as metadata.
  The headless replay compares 12 RGB frames using aliased Buffer
  writes and constructor field initialization. Duckie still reaches
  `LightSource.anchor`, which can hold a live Sprite or a point object.

### Linux Arcade scheduler, collections, and verified resource packages

The native smoke audit verified all 1,199 archived inputs. It passed
440 projects, including 13 new passes. Every one of the 427 previous
passes retained its sampled frame hashes. All 13 original inputs compiled
offline in pinned MakeCode. Ten are Hero Run variants. The other three
are 2D array of life, Su Oyunu, and Meowbit Cat Game.

The focused and regression replays matched 131 RGB samples. The complete
integrated gates passed 279 targeted tests and nine package tests.

- Fractional `pause()` durations resume on the first eligible whole
  millisecond while preserving the bounded scheduler. The replay covers
  startup, a button callback, and repeated sprite overlap.
- Core tilemap projects use the shared 32-instance limit. Synchronous tile
  overlaps can set sprite acceleration and friction, including on a sprite
  created during the callback. These changes are qualified across map
  switches and the first motion frames after contact.
- Custom dialog frames use MakeCode's floor-of-width-divided-by-three
  sampling. Remainder pixels are cropped, and missing rows read as
  transparent. The fixtures cover a 16-by-16 frame and a short rectangle.
- Real-backed typed number lists preserve fractional coordinates through
  aliases, indexing, resets and mutation. Integer-only lists retain packed
  integer storage. The original 2D array of life project passes native
  smoke and compiles in pinned MakeCode.
- Nominal class reference fields retain alias and subclass identity and
  accept nullable links. Constructor properties, getters and setters can
  carry these links. Duckie's structural reference and Circle's typed
  class arrays still need their own representations.
- Standalone Linux Arcade packages retain the original MakeCode resource
  companions and verify their regeneration with pinned compiler inputs.
  The relocated app executes generated tilemap code, and the package
  verifier checks its source, regeneration and output bindings.

### Linux Arcade dialog cursors, nominal lists, and legacy packages

The native smoke audit verified all 1,199 archived inputs. It passed
452 projects, including 12 new passes. All 440 previous passes kept their
sampled frame hashes. All 12 new passes also compiled offline with pinned
MakeCode. Focused replays matched 110 RGB frames. The integrated gates
passed 279 unit tests and ten Linux package tests.

- Custom dialog cursors accept rectangular images through 64 by 64 pixels.
  SDL rendering clips the artwork to the dialog and follows the pinned
  simulator's horizontal cursor phase. The large bottom-dialog and clipped
  center-dialog fixtures compare 60 RGB frames. The original Jumpy
  Platformer Prova archive passes the native smoke run and pinned
  MakeCode compilation.
- Authored inferred string bindings retain UTF-16 values through literal
  assignment, templates, concatenation and equality comparisons. The
  differential fixture covers a sequence of function calls with side effects,
  matching content from distinct expressions, and Unicode text.
- The standalone Linux packager retains original legacy JRES project
  files and records the actual prepared TypeScript in a separate hashed
  payload. The Linux tests verify deterministic relocation, decoded
  gallery pixels, tamper detection and a missing-resource failure.
- Authored fields can own bounded arrays of nominal class references.
  Independent instances get independent defaults. Derived instances,
  aliases, null entries, writes, reads, index lookup, push and reverse
  are covered by the pinned replay. The original Circle archive now
  reaches a value-returning `removeAt` call. Duckie still requires a
  structural `LightAnchor` that accepts a Sprite or a point.
- The Darts package allowlist admits its bundled version. Three vector
  helpers and clipped `Image.drawLine` match pinned MakeCode pixels.
  Plain `console.log` preserves the native probe's JSON output and sends
  program messages to stderr.

### Linux Arcade startup dialog polls and typed class references

The native smoke audit verified all 1,199 archived inputs. It passed
453 projects, including Space Rocks as the new pass. All 452 previous
passes retained their sampled frame hashes. Space Rocks also compiled
offline in pinned MakeCode. The integrated gates passed 281 unit tests
and ten Linux package tests.

- Startup fibers waiting on a dialog resume at the condition poll,
  including polls between scene frames. The focused chained-dialog
  fixture matches 36 pinned MakeCode frames. The original Hero Run
  archive matches 33 frames through all three introduction dialogs and
  the first movement input. At 670 ms it has matching sprite positions
  and a difference of 19 pixels near the right edge.
- Sprite `for…of` loops accept named sprites in inline arrays, including
  duplicates and parenthesized arrays. The replay verifies element order,
  single evaluation of an existing typed list producer, and a sprite
  destroyed during iteration. The unchanged Space Rocks project passes
  native smoke and pinned MakeCode compilation.
- Authored class arrays support value-returning `removeAt`, `insertAt`
  and `unshift`. Nullable class results retain identity. A procedure can
  take a class parameter whose name shadows its namespace, and omitted
  numeric arguments can use signed literal defaults. Circle reaches
  division in its constructor at `main.ts:41`.
- Coordinate anchors can store a live Sprite or an inline coordinate
  point. The replay covers separate instance state, alias reads on a
  moving Sprite, copied point coordinates and a null Sprite guard.
  Duckie advances to its uninitialized Buffer field at `main.ts:49`.

### Linux Arcade Buffer field initialization

An authored class can declare a Buffer field without an initializer. The
field holds undefined until its first assignment. The replay compares
two independently constructed instances, a later allocation, and two
aliases writing through the same Buffer. Native access to an unset
Buffer reports the authored source position. The verified Duckie
archive now reaches its uninitialized numeric field on line 50.
Four focused Buffer replays matched 48 RGB frames. The targeted
qualification passed 281 unit tests and four Linux package tests.

### Linux Arcade numeric fields, image circles, and text ordering

The native smoke audit verified all 1,199 archived inputs. It passed
457 projects, including four new passes. All 453 previous passes
retained their sampled frame hashes. The four new passes compiled offline
with pinned MakeCode. Focused replays matched 235 frames. The integrated
gates passed 281 unit tests and four Linux package tests.

- Initially unset numeric fields keep an independent missing state for
  each class instance. The replay covers zero, alias writes, clearing
  a field, and a source-located error for a numeric read of an unset
  field. Duckie now reaches the protected `LightSource[]` field on
  line 124.
- Compiler-generated numeric class storage retains fractional division
  results. Mutable images support outline and filled circles through
  the pinned raster semantics. The unchanged Circle archive passes
  native smoke and pinned MakeCode compilation. Two client replays
  check 24 frames, including a driver using the original library source.
- Inferred string arrays, text ordering, `string.compare`, and bounded
  `String.fromCharCode` are available in the Linux path. The character
  conversion uses MakeCode's UTF-16 code unit conversion and reports a
  source-located error for unrepresentable characters. Two original
  name-search archives pass after these additions. The Python
  Guess the Letter archive now reaches `control.reset`.
- Packed integer and fractional lists support `insertAt` and `unshift`.
  Relational comparisons follow MakeCode when an index is missing.
  The replay covers aliases, clamped and negative insertion indices,
  source evaluation order, fractional elements, and missing indices.
- The restored scene retains MakeCode's particle clock phase after a
  dialog. The exact Hero Run archive now matches 85 RGB frames and
  sprite positions through the introduction, movement, jump and landing
  inputs. The 670 ms cloud-particle divergence is resolved.

### Linux Arcade restart, protected fields, and Sprite Utils

The audit verified all 1,199 archived inputs. Linux smoke passed
465 projects, eight more than the preceding run. All 457 prior
passes retained their sampled frame hashes. Six new passes use program
reset and two use Sprite Utils v0.4.1. All eight compiled offline
with pinned MakeCode. The integrated gates passed 289 unit tests and
four Linux package tests.

- The Linux application handles both `control.reset()` and `game.reset()`.
  Reset ends the active script and restarts the installed executable
  with its original arguments, reinitializing sprites, timers, dialogs,
  and audio. A deterministic replay of the exact Python Guess the
  Letter archive returns to the same entry prompt after winning.
  Qualification covers direct and relocated Linux packages.
- Classes support protected per-instance class-array fields and explicit
  public constructors and methods. The focused replay matches 13 RGB
  frames against pinned MakeCode. The compiler rejects external access,
  access through an ineligible receiver, and observable reads before
  initialization.
- The probe admits the exact bundled Arcade Sprite Utils v0.4.1 release.
  Sprite-based angle and distance calculations, degree/radian conversion,
  placement and velocity by angle, destruction checks, and distance
  queries by kind match pinned MakeCode in a 17-frame fixture. Distance
  queries preserve the original kind order for ties. Tile locations and
  structural point arguments remain outside the qualified subset.
- In the exact Hero Run archive, the first and second enemy contacts
  remove lives at 2,910 and 3,510 ms in both runtimes. Their heart HUD
  crops agree through both hits. A right-edge pixel first differs at
  1,730 ms, and a distant bumper's position first differs at 2,190 ms.

### Linux Arcade class references, numeric ranges, and particle order

The audit verified all 1,199 archived inputs. Linux smoke passed
468 projects, up from 465. All prior passes retained their sampled
frame hashes. The three newly runnable archives use fractional or
computed random bounds and all three compiled offline with pinned
MakeCode. The integrated gate passed 289 unit tests and four Linux
package tests.

- Protected static class references and public static methods support
  shared singleton state. A private constructor can be called within
  its own class. The replay covers repeated lookup, shared mutation,
  slot zero, and access restrictions.
- Authored class arrays and numeric arrays can be passed to supported
  procedures and methods. Class arrays retain their nominal element
  type when indexed or iterated with `for…of`. Mutation through a
  parameter is visible to the caller. A class-reference field may take
  its initial value from an unconditional, same-type constructor
  parameter assignment before `this` is observed.
- An initially unset Boolean field has a distinct missing state for
  each instance. Truth tests and comparisons to `undefined` preserve the
  difference between unset and assigned false. Empty semicolon members
  in class declarations are ignored.
- Fractional `randint` and `Math.randomRange` bounds follow pinned
  MakeCode's continuous range. Integral bounds still include both
  ends. Equal bounds consume no random draw, and the compiler
  evaluates bound expressions in source order. `Math.constrain`
  accepts fractional sprite motion values without truncation.
- Legacy numeric `SpriteKind` enums preserve their explicit and
  implicit values alongside the built-in kinds. The original
  `vadim-goryunov/testmakecode` archive advances to its tile-location
  array declaration at `main.ts:13`.
- Hero Run runs its particle update before the prerender camera
  update. The 200-frame replay reduces differing RGB samples from
  114 to 84 and retains both contact times. The early edge-pixel
  difference and the cloud frame at 2,170 ms match the reference.

### Linux Arcade render captures, tile locations, and math results

The audit verified all 1,199 archived inputs. Linux smoke passed
470 projects, up from 468, with every prior pass retaining its sampled
frame hashes. Both new passes use retained tile-location arrays and
compiled offline with pinned MakeCode. The integrated gate passed
289 unit tests and four Linux package tests.

- Named class setup methods can register paint and shade handlers with
  lexical access to the owning instance. The runtime keeps render
  callback contexts alive while registered. A replay uses two objects
  with separate lights and a timer and shader sharing state.
- Typed class-array `forEach` callbacks visit the original length,
  accept a class element and optional index, and preserve the PXT
  receiver inside an ordinary callback. The bounded lowering requires
  a synchronous statement block without early exits.
- Retained `tiles.Location[]` selections preserve tile order, support
  aliasing, indexing, iteration, push, shift, and value-returning
  removal. A selection retains its saved coordinates after its tile
  cells change. Location edges follow the active map scale, and
  synchronous procedures can return a location.
- Math power uses MakeCode number behavior including its NaN cases,
  and composes with square root and bitwise coercion. Inferred numeric
  class field results preserve fractional values.
- Closed applications omit unused mixed-result class exports. Calls
  and other references still require a supported result representation.
  The unchanged Vector2 archive now reaches the `axis` parameter
  that shares its name with the enum at `vectors.ts:294`.
- An exact Dino replay includes between-frame dialog polling. It
  verifies both projectiles at 250 ms, matches 62 startup frames,
  and matches 51 frames with an additional thrust input.

### Linux Arcade input timing, numeric locals, and loop scopes

The audit verified all 1,199 archived inputs. Linux smoke passed
471 projects, up from 470. Every prior pass retained its sampled
frame hashes. The newly passing Unit 4 archive compiled offline
with pinned MakeCode. All 289 unit tests and four Linux package
tests passed.

- SDL input-triggered particles and camera shake use the event's
  arrival time. The update still uses the render frame time. Dino's
  exact replay matches 62 startup and 64 later-thrust RGB and sprite
  frames, including the periodic spawn at 1,030 ms.
- The exact 200-frame Hero Run replay matches RGB throughout and
  sprite positions outside dialogs. It retains both hit times and the
  600 ms cooldown. Camera damping at 1,990 ms and the later bumper
  reversal now match pinned MakeCode.
- An initially unset local can acquire a fractional numeric type from
  later assignments while preserving the guard on reads before
  initialization. A classic for loop can initialize an existing
  mutable integer counter, or use a scoped counter whose spelling
  matches an outer scalar. The replays preserve the outer binding in
  the latter case.
- A numeric enum parameter can have the same spelling as its enum
  type. Constructor-assigned numeric fields preserve fractional input
  when assigned unconditionally before being observed. Vector2 now
  reaches `controller.acceleration` at `vectors.ts:351`.
- Read-only `any[]` parameters used for text comparisons accept typed
  string arrays. Nontext arguments, mutation, and aliasing are
  refused. The exact Unit 4 archive passes native smoke and pinned
  MakeCode compilation.

### Linux Arcade typed lists, camera coordinates, and simulated tilt

The full 1,199-project audit verified all archive hashes. Linux smoke
passed 473 projects, up from 471. All previous passes retained their
sampled frame hashes. CSPCT and Vector2 also passed offline pinned
MakeCode compilation. The branch passed 289 source tests and four
Linux package tests.

- The typed-list replay matches 18 RGB frames and sprite positions in
  pinned MakeCode. It exercises duplicate text, text insertion through
  aliases, negative and out-of-range starts, and identical-looking
  images with different reference identities. The unchanged CSPCT
  archive now passes Linux smoke and offline MakeCode compilation.
- Direct current-scene camera coordinate and draw-offset reads match
  12 complete RGB frames and sprite positions while following an actor.
  An unused local camera reference may be skipped. Retaining the camera
  across scenes requires a separate object lifetime model. Duckie now
  reaches its lighting helper's `screen.fillRect` at `main.ts:86:13`.
- `controller.acceleration` reports signed simulated mouse tilt and
  strength in milli-g. The headless SDL and pinned PXT replay matches
  10 whole RGB frames, with readings encoded in sprite positions. It
  covers both tilt signs, corner saturation, clicks, decay and rest.
  The original Vector2 library archive passes Linux smoke and offline
  pinned MakeCode compilation.
- The unchanged Unit 4 archive accepts `moon` through the default
  keyboard route and requests a reset in both runtimes. The Linux probe
  and a relocated Linux package both relaunch and reproduce the startup
  splash byte for byte. Of 17 RGB checkpoints, 12 match pinned PXT.
  The first difference is the keyboard prompt at 5,300 ms. The native
  reset request arrives 60 ms after the pinned PXT request.

### Linux Arcade paint helpers, display palettes, and text input

The complete 1,199-project audit verified all archive hashes. Linux
smoke increased from 473 to 476, with no lost passes. The unchanged
Duckie, test_assets, and under-world archives also compiled in pinned
MakeCode offline. Of the earlier smoke passes, 470 retained the same
sampled RGB. Three archives changed at their default text-entry prompt.
All 289 source tests and four Linux package tests passed.

- Paint and shade callbacks can invoke bounded void helpers that pass the
  compositor target through nested calls. The two-light replay matches
  12 complete RGB frames and sprite positions in pinned MakeCode across
  loop-local updates, seeded jitter, palette mapping, and camera motion.
  The original Duckie archive now passes native smoke and pinned MakeCode
  compilation. Two unchanged-project schedules match 21 RGB frames on
  startup and 90 RGB frames through the first obstacle spawn.
- The display uses the 16 authored project colors and applies RGB changes
  from `image.setPalette`. Indexed paint and captured ending images retain
  their color indices even when two entries have equal RGB values. The
  raw-palette replay matches 21 whole RGB frames. Color Fading v0.2.3 is
  bundled at its exact revision. Immediate `color.setColor` and restoration
  through `color.originalPalette` or `color.resetColorsToDefault` match
  31 further RGB frames.
- Unit 4 now matches all 17 selected RGB checkpoints, including the default
  keyboard prompt. Both Linux executables restart and reproduce the splash.
  The pinned prompt fixture covers explicit controller alphabet mode and
  Escape from keyboard mode while retaining input. The Linux reset request
  still occurs 60 ms after pinned MakeCode in the original replay.
- The four archived runtime failures all reproduced in pinned MakeCode.
  Two fault on startup and two fault only on their triggering button.
  Linux now reports null sprite references separately from expired handles
  and includes the authored location in both diagnostics.

### Linux Arcade ending capture, startup timing, and keyboard settings

The complete 1,199-project audit verified all archive hashes. All 476
earlier Linux smoke passes retained their sampled RGB frame hashes.
All 289 source tests and four Linux package tests passed.

- A loss triggered after drawing now captures the fully shaded frame.
  Duckie matches all 140 RGB frames and sprite positions in its exact
  ending schedule, including the first obstacle spawn, loss, and settled
  result panel. The separate 12-frame paint fixture and 21-frame Duckie
  startup replay still match pinned MakeCode.
- Explicit startup pauses preserve the scheduled deadline when resumed
  within one render period. The unchanged Unit 4 replay requests reset
  at 12,460 ms in both runtimes. All 17 established RGB checkpoints
  match, and both the direct executable and relocated Linux package
  relaunch and reproduce the opening splash. An unknown name reopens
  input and the correct name works on retry. Five of six additional
  RGB checkpoints match. Linux reveals the accepted outline one frame
  later at the remaining retry boundary.
- Individual browser keys support repeat-delay and repeat-interval
  overrides. Setting either field to `undefined` restores the default
  for that field. Named synchronous listeners can be removed without
  affecting the primary handler or other listeners. The 33-frame replay
  covers different repeat settings for two held keys, restoration of
  defaults, and removal of duplicate registrations during delivery.
- Timed `color.setColor` uses the pinned Color Fading worker cadence,
  per-channel rounding, and replacement ordering. Startup and controller
  schedules match 32 full RGB frames. The PXT recorder captures the palette
  that produced the displayed pixels even when the next palette update
  has already run.

### Linux Arcade authored packages, fade waits, and desktop pointer state

- The shared Linux provider accepts an authored Arcade TypeScript project
  when its snapshot declares `pxt.json` and the CLI receives the matching
  files via `--assets`. It checks asset digests, retains the original
  project files and verifies regenerated companions. A relocated package
  launches its ELF and responds to input in the headless provider test.
- `color.pauseUntilFadeDone` completes inline when the current scene has
  no active fade. An active waiter follows the fade it observed, including
  when a replacement starts and establishes a separate deadline. The
  pinned comparison matches 12 startup and 24 replacement RGB frames.
- Native focus loss clears pointer and keyboard state before callbacks.
  A delayed mouse-up from the cancelled press no longer fires a release.
  Fresh presses and releases outside the logical viewport through SDL
  capture still work. Both letterbox orientations pass the native focus
  fixture, and resolved pointer positions and wheel events match 18
  MakeCode frames at each viewport.
- Dino matches 325 consecutive exact original RGB frames and sprite
  positions after the startup schedules. Its extended replay checks the
  2,550 ms and 6,350 ms spawns and the removal of one projectile with
  score 1 at 5,970 ms. The two shorter schedules still match all 126
  frames. Expired particles are pruned before their update and when
  their source ends.
- The archived `vadim-goryunov/testmakecode` has an empty `assets.json`
  and only the image `myImage` in its image resource map. Native
  lowering identifies missing `trainHead` on line 40. Pinned MakeCode
  compiles this archive, then faults before its first sample while
  reading the width of the undefined sprite image.

- The offline audit verified all 1,199 Arcade inputs. 476 passed
  the native smoke schedule with zero prior passes lost.
  171 were blocked at project preparation, 344
  at lowering, 4 at runtime, and 204 had
  no runnable source.

### Linux Arcade Python projects, class fields, and level transitions

- The shared Linux CLI accepts active `pyprj` projects with digest-bound
  assets. It retains the exact authored Python and original companions,
  translates `main.py` with pinned MakeCode, and verifies the regenerated
  TypeScript and resources. The relocated ELF renders the tile map and
  responds to input. Authored diagnostics and supported statement anchors
  identify the original Python line.
- Scalar classes accept public and private instance fields. Constructor
  parameters can declare private or protected fields. Access checks
  preserve class visibility through inheritance and getters. Initialized
  number, Boolean and string literals can supply the field type. Two
  13-frame replays match pinned MakeCode and cover field independence,
  direct getters, parameter visibility and inherited access.
- The archived untagged Background Scroll spelling resolves to the
  existing pinned implementation. The 45-frame comparison exercises
  both spellings. The original `Garrett916/animate-it-game-mods` passes
  the native smoke schedule and compiles in pinned MakeCode offline.
- Status Bar v0.2.10 is pinned by tag and commit. Native status bars
  apply that version's default smooth transition, with 15 exact RGB
  frames and matching sprite positions. Two original archives compile
  offline in PXT and reach native lowering. Both need support for a
  nullable sprite reference used directly as a condition.

- The original `kevmcdonk/cubby-platformer` archive uses `fireGoal` as a
  tile even though its resource is an image. Pinned MakeCode leaves the
  existing tile in place. Linux now preserves that behavior and still
  evaluates the location argument. The original archive passes its
  smoke schedule and matches 40 pinned RGB frames and sprite poses.
- `verify-hero-level-transition.mjs` extends the archived
  `sam47933/jumpy-platformer` replay to the second map. It matches
  255 of 385 full RGB frames, including the 18-frame unlock splash,
  the initial four next-map frames, and 43 enemy poses and crops.
  The HUD matches through 7,210 ms.
- The combined source suite passed 290 checks. The offline audit verified
  1,199 archived projects and recorded 478 native smoke passes,
  with 2 new passes and zero prior passes lost. The
  remaining projects were 167 at preparation, 346
  at lowering, 4 at runtime, and 204 empty.

### Linux Arcade archive coverage and modal pointer state

- The camera accepts a declared sprite that is still null before its first
  assignment. The initial call leaves the camera unfollowed. The 15-frame
  MakeCode comparison covers the delayed assignment and an explicit later
  follow. Three unchanged archives pass the native smoke schedule.
- Division by a nonzero signed integer literal keeps fractional values
  through scalar declarations and assignments. The 13-frame area example
  covers both positive and negative divisors. Four unchanged trapezoid
  projects pass the native smoke schedule and compile in pinned MakeCode.
- Projects can extend the Arcade `controller` namespace with procedures
  and enums without replacing SDK members. The 37-frame replay exercises
  authored and SDK calls together. The original `abnomal-pixel/dino` fork
  now passes its six-frame native smoke schedule.
- Sprite conditions test whether the object reference is present through
  destruction and slot reuse. Status bar callbacks can pass their
  generation-tagged attached sprite as an argument. The two replays match
  34 frames. Both unchanged darzu shooter archives pass their smoke
  schedules. A full power-up replay remains open.
- SDL updates physical pointer state during dialogs while suppressing
  callbacks from the covered scene. The modal replay matches 36 full RGB
  and sprite-pose samples, and the focus and capture replay still passes
  at both viewport sizes. Seven dismissal-window frames remain open.

- The combined source suite passed 290 checks. The offline audit verified
  1,199 archived projects and recorded 491 native smoke passes,
  with 13 new passes and zero prior passes lost. The
  remaining projects were 167 at preparation, 332
  at lowering, 4 at runtime, and 205 empty.

### Linux Arcade Tilemaps, palette operations, and wall jumps

- The untagged Arcade Tilemaps dependency resolves to the existing
  v1.12.0 pin. The upstream default adds only SECURITY.md over that tag.
  Both tagged and archived dependency names pass the world-map replay.
  Three original Avoid the Fans archives pass native smoke checks.
- Controller calls with a sprite that is still null leave movement
  unattached until an explicit later call. Both speed expressions are
  still evaluated. The two-player replay matches 22 frames and sprite
  poses, and the original Mickey Cheese Fight archive passes its smoke
  schedule. The four existing runtime faults still reproduce in pinned
  MakeCode at their recorded triggers.
- Top-level `const` declarations can allocate custom sprite kinds.
  The 15-frame replay distinguishes two top-level kinds from a namespace
  kind and verifies that the overlap callbacks only fire for their kinds.
  The unchanged Dani and Adam project now reaches its Sprite return
  annotation, which remains outside the admitted procedure result types.
- Pinned Color Fading supports bounded fixed, constructed and current
  palettes, partial copy offsets, and full and short fades. It matches 30
  RGB samples and preserves the 36 existing waiter samples. Both prior
  smoke passes among nine original Color Fading archives retain all six
  frame hashes.
- A wall callback can move a different sprite directly to a tile when a
  tile handler can suspend. The 16-frame replay matches the jump, wait,
  next wall handler and resumed motion. Short nested placements remain
  guarded because the first resumed step differs by four pixels.

- The combined source suite passed 290 checks. The offline audit verified
  1,199 archived projects and recorded 495 native smoke passes,
  with 4 new passes and zero prior passes lost. The
  remaining projects were 164 at preparation, 331
  at lowering, 4 at runtime, and 205 empty.

### Linux Arcade Sprite Data, palette aliases, and splash dismissal

- The pinned Sprite Data v0.2.1 path stores named signed integers and
  Boolean values on separate sprite instances. The 20-frame replay
  covers increment from an absent key, null access, and a replacement
  sprite starting without the destroyed sprite's data. The unchanged
  `mrlilholt/demoforcodereview2` archive passes its native smoke schedule.
- Constructed and current Palette values now share mutable RGB storage
  when assigned through aliases. Reassignment leaves older aliases
  intact. Palette fades clone their endpoints, so later alias writes
  preserve the running fade. The alias replay matches 24 frames, and
  the prior 30 palette and 36 waiter frames still match.
- Synchronous procedures with explicit Sprite results pass a
  generation-tagged reference through locals, calls and Sprite lists.
  The replay matches 21 frames and sprite poses across null results,
  expiry and slot reuse. The unchanged Dani and Adam archive now
  reaches a separate nullable numeric comparison at line 195.
- In Hero Run, the root HUD can redraw while a suspended tile handler
  still owns the previous splash pixels. The two dismissal frames now
  match, raising the exact continuation count from 255 to 257 of 385.
  Tight HUD panel comparisons match all 73 next-map samples. The
  remaining differences include scene/cloud pixels outside the HUD.

- The combined source suite passed 291 checks. The full audit and targeted rerun verified
  1,199 archived projects and recorded 496 native smoke passes,
  with one new pass and zero prior passes lost.
  The initial audit found an early read of procedure return context. The
  patched build reran all 11 affected archives and restored all eight
  previous passes. The
  remaining projects were 163 at preparation, 331
  at lowering, 4 at runtime, and 205 empty.

### Linux Arcade Sprite Data text, nullable coordinates, and guarded placement

- Sprite Data retains strings per sprite and applies MakeCode truthiness
  when read as a Boolean. Numeric and text overwrites remain distinct.
  The replay matches 26 frames on each pinned package version, v0.1.0 and
  v0.2.1, including text copying and retirement of the owning sprite.
- Explicit Sprite-producing procedures accept bounded nullable integer
  coordinates. The 13-frame replay distinguishes null, zero, signed
  coordinates, and argument evaluation order.
- Synchronous button handlers support a bare early return. The replay
  matches 20 frames including a disabled second press and a later re-enabled press. The
  generator still requires a supported result context for value returns.
- Short wall placements are admitted when the replacement sprite cannot
  dispatch nested callbacks. Three schedules match 48 frames and poses
  across ordinary jumps, unrelated tile kinds, and ghost sprites.
  Matching tile and wall handlers still trigger the authored guard.
- Named Palette presets can be read through aliases and used to copy and
  fade. The replay matches 24 frames and poses. Both runtimes refuse
  writes through a rebound preset alias with the read-only buffer fault.
- The original Arcade Hades project advances from dependency preparation to
  the computed timer key at line 149. The nine Color Fading projects retain
  their prior smoke outcomes and the two passing projects retain their hashes.

- The combined source suite passed 291 checks. The offline audit verified
  1,199 archived projects and recorded 496 native smoke passes,
  with 0 new passes and zero prior passes lost. The
  remaining projects were 162 at preparation, 332
  at lowering, 4 at runtime, and 205 empty.

### Linux Arcade timer keys, Sprite Utils versions, and display values

- Pinned Sprite Utils v0.2.0 and v0.2.4 at their verified source commits.
  The native adapter copies nonzero pixels with clipping and ignores an
  absent source or destination. Geometry and transparent copies match 32
  RGB frames and poses on each of three versions, including v0.4.1.
  The original Inventory archive advances to SDK Sprite inheritance.
- Computed debounce and throttle keys share state by text across literal
  and computed calls. Synchronous throttle closures can update local
  values. Six timer schedules match 126 pinned MakeCode frames and poses.
  The Hades archive now reaches the deferred Sprite from its wall callback.
- Status bars can be resized using computed whole-pixel values. The
  24-frame replay follows four projectile contacts and the zero-life
  transition. Fractional sizes report the authored line.
- Default and project palettes can be read through `color.originalPalette`
  aliases. Both replay variants match 48 RGB frames and poses in total.
  Pinned MakeCode and the native runner report the same read-only fault.
- A Sprite binding can be cleared to `undefined` when authored uses only
  inspect its truthiness, access its properties, or assign it. The compiler
  still rejects identity comparisons and escaping uses on that path.
  Twenty selected replay frames match pinned MakeCode across two clear and
  recreate cycles. Expiry itself still differs by one sampled frame.

The two remaining modal fade reproductions isolate covered parallel
fibers and scene-local fade timing. Their commands and first divergent
frames are preserved alongside the corpus evidence.

- All 291 combined source checks passed. The audit verified all
  1,199 archived projects and recorded 497
  native smoke passes, with 1 new passes and
  0 prior passes lost. 0
  previously passing projects changed frame hashes.
- Pinned offline PXT compiled each new native smoke pass.
  - `mirusz9/dani-and-adam-project`

### Linux Arcade modal clocks, wall timers, and SDK Sprite drawables

- One-shot `control.runInParallel` workers resume after a timed pause while
  a dialog is active. The 36-frame replay compares two pauses, modal
  backdrop changes, and the original sprite after dismissal.
- Color Fading uses the active scene clock for modal and parent palettes
  and for fade waiters. The modal replay matches 70 frames through
  dismissal and waiter resumption. The agent reran 32 ordinary fade frames
  and 36 waiter frames.
- Native capture of a wall callback's Sprite by `timer.background` keeps
  the correct generation and runs after the wall response. The two
  replays match 32 frames through both bounce axes and after destruction
  with a replacement Sprite present.
- Direct SDK Sprite subclasses can be created as drawables using a
  first-statement `super(image)`. The 18-frame replay checks distinct
  instance storage, inherited position and image methods, scene kind
  membership, destruction, and the SDK's separation of drawables from
  factory creation and physics.
- Color Fading v0.1.3 and v0.2.1 are pinned by commit. The packed RGB
  adapter preserves the SDK's eight-bit channel wrapping and evaluation
  order. The three version replays match 78 frames through palette
  changes, an explicit fade and later palette restoration.

The combined one-shot parallel and scene-clock changes also match all 40
frames of the previous modal palette reproduction. The integrated tile
handler wait replay passed after the host cherry-pick conflict was resolved.

- All 291 source checks passed. The audit verified 1,199
  archived projects and recorded 498 native smoke passes,
  with 1 new passes and 0 prior
  passes lost. 0 previous passes changed frame hashes.
- Pinned offline PXT built every new native smoke pass.
  - `darzu/arcade-hades`

### Linux Arcade backdrop drawing, constructor fields, and timed callbacks

- Bundled Arcade `color` resolves the pinned SDK RGB operation. Directly
  drawn, named backdrop images keep their pixels when loaded from a
  companion source. A 21-frame differential compares byte order,
  clipped lines, and the installed image after pixel writes.
- Constructor fields typed as string, Image, and Sprite can be initialized
  by proven straight-line assignments. Two instances match 15 frames
  across independent field reads and writes.
- Authored enum values work as typed class method parameters. The 19-frame
  replay covers both loose and strict enum equality and separate instances.
- Due fade steps become visible before waiting code resumes. The 310 ms
  palette restoration matches 78 frames across all three pinned versions.
- Due initial setTimeout callbacks run on observation-only samples and
  preserve the last rendered pixels. The two clear/recreate expiries are
  included in the 24-frame Dani and Adam comparison.

- All 291 source checks passed. The audit verified 1,199
  archived projects and recorded 499 native smoke passes,
  with 1 new passes and 0 prior
  passes lost. 0 previous passes changed frame hashes.
- Pinned offline PXT built every new native smoke pass.
  - `SPH-ICD2OR-2-2324/rst-keypad-m4dz0`

### Linux Arcade class accessors, Sprite lists, and conditional dialogs

- Explicit public getters and scalar setters now lower in authored classes.
  A two-instance replay matches 19 frames.
- Same-element-type class array setters share the existing list storage.
  The 15-frame replay checks two owners, aliasing after assignment, and the guard
  against assigning an unrelated class array.
- Sprite list prepend keeps element identity, aliasing, and argument order.
  Its pinned replay matches 15 frames.
- A multiplayer Sprite setter can look up a player by Sprite identity.
  The 13-frame replay covers first-player priority, the lookup before
  evaluation of the assigned Sprite, and an unbound selector.
- Conditional button dialogs use the existing continuation. The replay
  compares 20 frames across both branches and the original local after
  resumption. It excludes a single dismissal poll where MakeCode resumes
  at 250 ms and the native probe resumes at the next draw.

Rebased onto e6733b8e108f828f7f768c22b549530f4187ab64. The merged tree matched the expected result and the Arcade source suite passed.

- All 291 combined source checks passed. The audit verified 1,199
  archived projects and recorded 503 native smoke passes,
  including 4 new. It lost 0 prior
  passes and changed 0 prior frame hash sets.
- Pinned offline PXT built each new native smoke pass.
  - `tgboutz/stuff`
  - `StudentCHS/seaweedlifev2`
  - `JoshyGamer12347/jbeachy-catchy`
  - `SPH-ICD2OR-1-2324/rst-keypad-VictorSZETO1`

### Linux Arcade missing Sprite values, dismissal timing, and waiting results

- Controller dialogs opened from a queued button edge resume at the
  source-time poll and repaint without advancing physics. All 21
  samples now match pinned MakeCode, including dismissal at 250 ms.
- The 24-frame Sprite clear and recreate sequence still matches. An
  18-frame replay checks strict null and undefined distinction, loose
  comparison, omitted and explicit procedure arguments, and identity
  after destruction and replacement.
- Two 15-frame class replays cover a private method with an Image, text,
  coordinates and Boolean arguments, and per-instance Sprite subclass
  text accessors. Calls from outside the declaring class still refuse
  private methods. The unchanged Inventory archive reaches its Toolbar
  constructor array assignment at inventory.ts:163:9.
- A numeric Arcade procedure can suspend for input and return its result
  to a resumable caller. The unchanged Python measurement converter
  builds to Linux ELF and runs both Celsius and Fahrenheit branches.
  The source map retains Python lines and the rounded output uses
  Arcade's precision rounding. The SDL fixture checks startup and callback
  result storage, including a saved local and nested numeric result.

- All 291 combined source checks passed. The audit verified 1,199
  archived projects and recorded 504 native smoke passes,
  including 1 new. It lost 0 prior
  passes and changed 0 prior frame hash sets.
- Pinned offline PXT built each new native smoke pass.
  - `diegoarteagaITB/mp15-uf1-ta03-conversor-de-mesura-c-f-diego-arteaga-quevedo`

### Linux Arcade class results, multiplayer lookups, and startup keypad timing

- Sprite-to-player lookups now work for Sprite, property, input and
  score/life reads. The replay covers first-player priority, explicit null
  and unset Sprite bindings, and the zero, false and undefined results
  when a Sprite belongs to no player. It preserves the setter replay,
  including evaluation of the replacement Sprite after selection.
- Arcade constructors preserve an incoming authored class array's identity
  through field assignment, including after the Sprite superclass is
  initialized. The Inventory archive proceeds to later item accessors.
- Startup number-keypad confirmation uses the timestamp of the input edge.
  The modal remains visible through the condition poll, and the next
  authored frame is drawn without an extra simulation step.
- String results inferred from authored class fields and getters retain
  their string type through class lowering. The unchanged Inventory archive
  now reaches its Image-returning Item.get_image accessor at inventory.ts:135:20.
- An unused bundled sevenseg dependency is admitted for projects using the
  pinned SDK. Source still reports a diagnostic for actual seven-segment
  references and unqualified package versions.

- All 291 combined source checks passed. The audit verified 1,199
  archived projects and recorded 505 native smoke passes,
  including 1 new. It lost 0 prior
  passes and changed 0 prior frame hash sets.
- Pinned offline PXT built each new native smoke pass.
  - `gilbertalgordo/make`

### Linux Arcade Image results, stored players, and custom kind identifiers

- Unannotated Arcade class methods infer Image from declared Image fields.
  The 13-frame replay covers mutation through returned aliases and separation
  between instances. The original Inventory archive advances to the
  Item[] result of Toolbar.get_items at inventory.ts:214:20.
- A saved Sprite-selected player survives rebinding within its owning scene.
  The 13-frame replay covers startup, controller-local bindings, and an
  interval registered from a named setup procedure. Stored selections across
  modal scene changes remain outside the admitted subset.
- Sprite-selected movement, score and life operations resolve the player
  before evaluating later arguments. The 17-frame replay covers rebinding
  during argument evaluation and evaluation of side effects on a missing
  player.
- Custom Arcade Sprite and status kinds accept Unicode and dollar-prefixed
  names. The 13-frame replay verifies both forms. Four archived projects advance beyond their custom-kind declarations.

- All 291 combined source checks passed. The audit verified 1,199
  archived projects and recorded 506 native smoke passes,
  including 1 new. It lost 0 prior
  passes and changed 0 prior frame hash sets.
- Pinned offline PXT built each new native smoke pass.
  - `jingmiao99/happy-pig-xd-yaaa`

### Linux Arcade class results, modal Player reads, and motion writes

- Arcade class methods preserve nominal array results and infer numeric
  getter returns. The focused replays verify alias mutation, independent
  owners and mixed-type refusals. The unchanged Inventory archive reaches
  the string parameter default at inventory.ts:69:71.
- Root-owned stored players can supply Sprite and property reads while
  a modal covers their scene. A background continuation reads the root
  Sprite under cover and a restored callback moves it. Local modal
  captures and scene-sensitive state operations retain diagnostic refusals.
- Acceleration and friction support compound addition and subtraction.
  The native write keeps the original receiver and rate across RHS effects.
- Procedures infer a numeric return from typed list lengths, including
  the guarded read-only text array parameter. The original task archive
  advances to a dynamic exponent.
- Plain sprites.destroy accepts Sprite results such as status.spriteAttachedTo().
  The replay covers both live and empty attachments. The original hyper
  spaceship archive advances to a pause inside its status-zero callback.

- All 291 combined source checks passed. The audit verified 1,199
  archived projects and recorded 508 native smoke passes,
  including 2 new. It lost 0 prior
  passes and changed 0 prior frame hash sets.
- Pinned offline PXT built each new native smoke pass.
  - `minango/action-game`
  - `spaceballtwo/agame`

### Native string defaults, numeric expressions and tile coordinates

- Native exponentiation evaluates dynamic operands in order. `Math.idiv`
  converts each operand to int32 before division. Numeric values retain
  their fractional part when concatenated into text.
- Class calls preserve the distinction between omitted, null, undefined
  and empty strings, including comparisons and text interpolation in
  dialogs. Default expressions are validated at a call that omits an
  argument. A call that supplies the class-reference array can compile
  with its SDK-valid declaration intact. The original Inventory snapshot
  advances to text length in right-aligned printing.
- Tile lookups support `tiles.locationOfSprite` and
  `tiles.screenCoordinateToTile`. The PXT comparison covers the standard
  and small tile sizes and signed fractional input. The original Things to
  Do When You’re Bored snapshot advances to tile-image lookup.
- The independent status-bar oracle confirms that two concurrent zero
  callbacks each resume before their threshold and caller. The native
  diagnostic remains intentional until the write can suspend correctly.

291 integrated tests passed. 49 exact RGB and sprite-pose
samples matched across five pinned MakeCode replays. The corpus audit
rechecked 1,199 original archives with zero hash mismatches.
Native smoke passes went from 508 to 508, with
0 prior passes lost and
0 prior frame-hash sets changed.

Production commit tested at `0cc1ea171ca96ea48f2975ab4e31f307936d6c1f`.

### Native viewport backdrops, string indexing, tile images and status waits

- Static `scene.setBackgroundImage` accepts rectangular images up to
  512 × 512 pixels. Rendering clips before walking the pixel buffer.
  The replay covers a 400 × 200 image, transparent pixels, camera movement,
  and replacement with a small image.
- String length and indexing count UTF-16 code units. The differential
  checks surrogate halves, out-of-range values and operand order, and both
  runtimes reject missing receivers. Inventory now reaches its image text
  print call.
- `tiles.tileImageAtLocation`, `tiles.getTileImage` and `tiles.getTileAt`
  resolve against the active map at lookup time. Retained image values,
  blank and out-of-bounds tiles, and missing locations match the pinned
  replay. Things to Do When You’re Bored advances to a velocity write in
  a synchronous wall callback.
- The lowerer infers a local empty numeric list from numeric writes, and
  `reverse()` mutates numeric lists in place. The replay covers an empty
  typed list, loop population, aliasing and fractional elements. The
  original GPA calculator runs unchanged. Uppercase prompt input now
  runs through the SDL keyboard path in the headless verifier. The
  one-A and A-plus-pass cases both produce 4.00 and match the pinned
  simulator's final splash pixels.
- A supported suspending status-zero callback runs in the writing fiber.
  Two independent writers can wait, resume and finish in order. Other
  status crossings and the caller continuation follow the zero callback.
  The unchanged hyper spaceship now lowers. The replay matches the
  sampled states before and after each resume and leaves two clock-offset
  boundary samples open.

291 integrated tests passed. 28 exact RGB and sprite-pose
samples matched across five pinned MakeCode replays. The corpus audit
rechecked 1,199 original archives with zero hash mismatches.
Native smoke passes went from 508 to 513, with
0 prior passes lost and
0 prior frame-hash sets changed.

Pinned offline PXT built each new native smoke pass.

- `bndouglas/bellabriangame`
- `WrenMCarter/create-performance-task`
- `Chiara-Anna/sadfdjfsa`
- `RCamp101/lab-24`
- `valgolei/hyper-spaceship`

Production commit tested at `655086157008b6f026f3ac9f4acbdcd770adef50`.

### Image text, wall velocity, waiting status registrations and numeric values

- Native `Image.print` supports the pinned default, font5 and font8 fonts,
  clipping, line breaks and transparent backgrounds. The unchanged
  Inventory extension lowers successfully, and its selection and redraw
  matched four pinned MakeCode frames when loaded with a small harness.
- A synchronous wall callback can set another sprite's horizontal or
  vertical velocity, including a fractional velocity. A runtime guard
  rejects aliases to the active collision sprite. Things to Do When You’re
  Bored passes the unchanged startup smoke schedule.
- Waiting status-zero registrations select their callback when the write
  begins. Two different kinds and concurrent writers matched pinned
  MakeCode. A separate shared-clock replay matched live poses on both
  sides of both 100 ms deadlines. Nested writes and the original vaisseau
  attached-sprite method remain open.
- Scalar division, including `/=`, preserves fractional values across
  local bindings, calls and numeric lists. The replay verifies operand
  order, zero divisors and the saved value across a side-effectful divisor.
- Scalar `as any` assertions preserve the underlying numeric, Boolean or
  string value. Calls are evaluated once in source order.

290 integrated tests passed. 50 exact RGB and sprite-pose
samples matched across the integrated focused replays. The corpus audit
rechecked 1,199 original archives with zero hash mismatches.
Native smoke passes went from 513 to 516, with
0 prior passes lost and
0 prior frame-hash sets changed.

Pinned offline PXT built each new native smoke pass.

- `Jullyaneq/abc`
- `microsoft/arcade-tutorial-extensions`
- `issue4th/things-to-do-when-your-bored`

Production commit tested at `8efcdfa0a0fc9b6216508490c1c5f17850841b8c`.

### Tempo-driven audio, scalar text and original Crossy Road gameplay

- Inline tone playables accept bounded runtime pitch and duration,
  including `music.beat` after tempo changes. The replay compares
  argument order, exact pinned note frequencies and durations, overlapping
  playback and the loop stop. The original dance game advances to a
  blocking melody inside a synchronous wall callback.
- Direct Sprite tile-location access supplies integer coordinates for
  ordinary scalar assignment. Retained general tile locations keep
  fractional coordinates. The focused replay checks small tiles and both
  direct access forms.
- Numeric `toString()` uses the pinned decimal format. Literal string
  `replaceAll()` matches PXT's UTF-16 split-and-join behavior. More-math
  lowers completely as an extension without a runnable entry. An authored
  harness matched four pinned frames using the unchanged library's
  scientificNotation, lengthOf and slope exports.
- Status-attached Sprite destruction matches the method's missing-receiver
  error and the free function's no-op. A pending status callback can
  reassert zero on the same live, still-zeroed bar. Refill and replacement
  remain guarded. The original vaisseau advances to its fractional Health
  update.
- The unchanged Things to Do When You’re Bored archive matched 120 Crossy
  Road frames, including five traffic wall callbacks, plus 180 Geometry
  Dash approach and handoff frames. Crossy Road uses asset `myTile7`,
  JRES key `myTiles.tile9` at (7,3).

290 integrated tests passed. 341 exact RGB and sprite-pose
samples matched across the focused and original-project replays. The corpus
audit rechecked 1,199 original archives with zero hash
mismatches. Native smoke passes went from 516 to 518, with
0 prior passes lost and
0 prior frame-hash sets changed.

Pinned offline PXT built each new native smoke pass.

- `ItsYUGAMES/test`
- `oliver12943/game`

Production commit tested at `c65b7280429cd20bb009e43a7f147501746377ed`.

### Missing text, fractional status and Crossy Road collisions

- The native string comparison route preserves MakeCode's UTF-16 order for
  two strings and its numeric comparisons with a null operand. Undefined
  does not order against a string or another undefined value. A missing
  receiver of `String.compare` fails with its source location. The existing
  strict and loose equality routes retain distinct behavior.
- `game.splash` renders a missing title as `null` or `undefined` and omits a
  missing subtitle. The verifier checks 14 exact frames and sprite poses
  and both missing-receiver failures against pinned PXT.
- Status bars retain fractional current values, maxima, and thresholds
  through clamping, smoothing, callbacks and zero reassertion. The original
  `valgolei/vaisseau` also uses an inner sprite-list loop that shadows an
  outer binding. The native loop now gives its iteration variable its own
  scope and retains the containing binding.
- A wall registration with a blocking body can compile in a project that
  cannot install a tilemap. MakeCode keeps the callback inert in that
  case. The unchanged `IagoMar/dancce_game` uses that route and passes native
  smoke. The mapped PXT timeline records when physics and the life-zero
  transition resume after the melody. The mapped native route still
  needs a suspension and resumption implementation.
- The unchanged Things to Do When You’re Bored archive now matches the
  Crossy Road approach, collision with a car, reset to the start,
  and a retry through the first lane. The final replay covers 260 exact
  Crossy Road frames and retains the original 180 Geometry Dash frames.
  Its level12 tileset lacks the unique asset used by the
  win trigger. A playable completion fixture therefore needs an explicit
  project variant with that asset added.

The native audit rechecked 1,199 archived projects and verified every input hash. Smoke passes increased from 518 to 520, with zero previous passes lost. 0 prior smoke frame-hash sets changed.

Pinned offline PXT built each new native smoke pass.

- `IagoMar/dancce_game`
- `valgolei/vaisseau`

The integrated suite passed 291 tests. Five replay scripts checked 477 exact RGB and sprite-pose samples and the two missing string receiver failures. The mapped wall-melody timeline was recorded in PXT to guide the remaining native continuation.

Tested source `c368e623ec00357c9d4253f2c64ca82771f91f9d`.

### Image argument order, wall velocity and ending cadence

- `Image.print` evaluates direct conditional arguments in source order
  before the remaining receiver and arguments, as pinned MakeCode does.
  The replay covers nested font choices and a conditional position
  followed by a conditional font. It also checks the fixed and implicit
  font paths with side-effectful arguments.
- Wall callbacks can set the active collision sprite's velocity by
  assigning either axis or calling `setVelocity`. Both arguments are
  evaluated once in order. The callback value takes precedence over
  the default collision response. Aliased position changes and blocking
  music on a tile-wall hit still need dedicated handling.
- Tile-triggered win effects now follow the pinned frame cadence.
  The Crossy Road completion variant adds one goal at tile (11,8) in
  level12 without changing the archive. It reaches the win at 5,090 ms
  and matches 395 frames through the win panel. The unchanged Crossy
  Road and Geometry Dash replays retain 440 frame hashes.
- The authored harness exercises all eight exports from the unchanged
  More Math extension, including fractional and zero-divisor results.
  Decimal string output and the radix rejection remain covered.
- The original Vaisseau replay now covers one-health mode, energy
  exhaustion, ship and bar removal at zero, and eventual loss. Title
  exit and zero are 40 ms earlier in native. Both runtimes take exactly
  4,000 ms from title exit to zero.

The audit verified all 1,199 archived input hashes. Native smoke passed
for 521 projects, with no prior pass lost and 0 prior smoke
frame-hash sets changed. Pinned offline PXT built each new native pass.

- `ekenes/walrus-penny-collector`

Production source tested at `4ab0dac4515c45a32159cfe2b4bc6ffb98761ea8`.

### Waiting life-zero and countdown handlers

- `info.onLifeZero`, `info.playerN.onLifeZero` and `info.onCountdownEnd`
  callbacks can call `pause`, blocking music, `game.splash`,
  `game.showLongText`, `game.ask` and procedures that wait.
- Pinned MakeCode runs these callbacks while it draws the HUD. During a
  `pause`, the last finished frame stays on screen, scene physics and the
  countdown stand still, and independent scripts and button handlers
  continue. A dialog draws over the unfinished frame.
- After the wait, any later players and the countdown get their turn. The
  sprites above the HUD are then drawn and the frame is shown. The next frame
  covers the elapsed time.
- `info.onScore` callbacks that wait suspend the script that changed the score
  (see [score waits](#score-waits-and-single-gaps-audit)). Sprite movement that
  waits on a tile callback is still refused inside a waiting HUD callback.
- MakeCode first shows `game.ask` on its next 200 ms screen flush. The
  native host shows it at once. The confirmation replay skips those frames.

`verify-waiting-info-handlers.mjs` compares 529 full RGB frames in 11 cases
with pinned offline PXT. `BW_ARCADE_HUD_WAIT_CASE` selects one case.

The audit verified all 1,199 archived input hashes. Native smoke passed
for 528 projects, with no prior pass lost and 0 prior smoke
frame-hash sets changed. Pinned offline PXT built each new native pass.

- `Seif2008/space-game`
- `DainialPadraig/cardiotachometer`
- `khushilad/jassi_bday`
- `andygeers/psalm-27-stronghold`
- `BenMarcelSaar/toon-strae-version-16-`
- `githubberx/Arcade-game`
- `BayneIsCoder/fart-holding-simulator`

Three more projects moved to a later blocker.

- `wannesdr/food-fight` now builds and stops at run time. Its B handler
  animates `mySprite` while the startup melody still blocks, before the
  sprite exists. Pinned PXT also faults on that input order.
- `juliahooper/final-project` needs `info.setLife(info.score() / 10)`.
- `crazyboy1243/block-craft` needs `game.ask` as a `game.splash` argument.

### Next Linux Arcade capabilities

- **Hero Run after the first level transition.** Preserve the exact
  200-frame enemy-contact replay, the unlock splash, and the two newly
  matched splash-dismissal frames. Compare the remaining full-scene
  differences with the same 385-frame schedule. Check the first
  divergent effect pixels, camera state, sprite poses, and the tight
  HUD panel crops against pinned MakeCode.
- **Versioned package gaps.** Rank the exact dependency and version groups
  in `unsupportedDependencyCounts`. Distinguish unsupported packages from
  unqualified versions of already integrated packages. For each admitted
  version, record its resolved source and license, compare the APIs
  exercised by archived projects against pinned PXT, and add differential
  fixtures for the supported API. Keep other versions outside the
  allowlist. Re-audit the projects that use the version and confirm PXT
  compilation for each new Linux pass.
- **Desktop browser events across modal scenes.** Keep the 36 exact
  root-scene, splash, and settled-restoration samples and the two-viewport
  focus replay. Extend the differential fixture to the seven excluded
  dismissal samples. Compare the first restored frame and held-key repeat
  deadlines on both sides of that boundary. Add a modal-only listener and
  verify its registration, delivery and disposal while the parent listener
  retains its identity and receives fresh input after restoration.
- **Status bar shooter power-ups.** Use both original darzu shooter archives
  that now pass the smoke schedule. Enter the double-fire power-up path and
  exercise its active and expired checks, status bar callbacks, and slot reuse.
  Compare shots and sprite poses through expiry in pinned MakeCode. Verify
  the observed lifespan and attachment behavior before extending stale
  sprite member reads.
- **Cursor Menu boxed values.** Use the original Cursor Menu archive.
  Qualify boxed String fields before widening class storage. Compare
  callable state, expressions before super, menu redraw, cursor movement,
  and selection after a scene transition against pinned MakeCode.
- **Blocking music on tile-wall hits.** Preserve the mapless replay and
  use the mapped fixture in `verify-wall-melody.mjs` as the reference for
  continuation. Retain the hit sprite's generation, the active axis and
  the remaining handlers across suspension. Compare the stopped scene
  physics, independently running fibers, final life transition, and first
  resumed frame. Enable this route after native matches the mapped PXT
  timeline and the nonblocking wall replays.
- **Sprite absence in SDK API calls.** Preserve strict and loose equality,
  the original clear and recreate sequence, and comparisons before and
  after destroying and replacing a sprite. Compare aliasing through
  procedure results and nullable SDK arguments against pinned PXT before
  widening admission. Include no attached status Sprite and an unbound
  multiplayer slot, and distinguish missing from expired references.
- **Scene-sensitive multiplayer operations.** Preserve the root Sprite
  and property reads under modal cover. Compare retained parent and modal
  Player handles for controller input, state updates and Sprite writes.
  Include modal-local captures and a post-pop callback. Verify SDK owner,
  lifetime and frame output before admitting each operation.
- **Original status-bar lifecycle timing.** Use the unchanged Vaisseau
  replay to keep the title exit at the same time as PXT, and the loss transition.
  Keep the matching 4,000 ms from title exit to zero, the removal of the
  ship and three bars, and the five aligned pose and damage-color samples.
  Drive unchanged `valgolei/hyper-spaceship` through its zero handler
  separately and compare attachment, callback order, and rendered frames.
- **GPA calculator branch coverage.** Preserve the original calculator's
  A and A-plus-pass results and matching final splash. Add two distinct
  numeric grades and a long grade-entry session. Compare class count,
  divisor changes, final GPA and final splash pixels. Include one cleared
  or re-entered grade before submission and verify keyboard behavior and
  dialog restoration against pinned PXT.
- **Compound wall writes and active-sprite position.** Preserve direct
  velocity assignments and `setVelocity` during both axes of a wall hit,
  the checked guard for aliased active sprites, the unchanged traffic
  replay and the separate Crossy Road completion fixture. Compare
  compound writes and active position changes against nested collision
  and resumed-step ordering. Mutable oversized tile replacement and
  tileset retention remain separate gaps.
- **Arcade Hades beyond the smoke timetable.** Preserve the original
  archive smoke run and the 32-frame authored wall replay. Drive the
  original game through a horizontal bounce, a vertical bounce and a
  rebound near a destroyed sprite. Record wall callback order, bounce
  state, velocity and generation with pinned MakeCode. Verify rendered
  frames across the first affected transition before qualifying that
  gameplay route.
- **Short nested tile contacts during wall replacement motion.** Preserve
  the 48-frame comparison for ordinary jumps, unrelated tile kinds, and
  ghost sprites. Compare the unsupported short placement with matching
  handlers through the nested suspension and the first resumed step,
  where MakeCode reaches x24 and native reaches x20. Admit that path when
  the catch-up pixels, collision sprite state, and following wall callback
  match. Cover active collision sprite aliases in the comparison.
- **Fighting-game interaction qualification.** Preserve the archive
  unchanged and use the explicit supported-screen migration for local
  replay. Compare attack hit, miss, knockback, and changing health over
  time against pinned MakeCode. Verify that paint ordering and frame
  ownership remain correct during button and physics events.
- **Mixed legacy and modern map ownership.** Qualify transitions
  in both directions while a `tiles.Tile` or `tiles.Location` is live.
  Compare handle identity, saved lists, scale, and placement across
  transitions in pinned PXT before re-auditing the unchanged archives.
- **Remaining suspending procedure results.** Preserve the Python
  measurement converter and numeric prompt replays. Inventory archived
  nonnumeric waiting results by result type and caller expression. Prove
  left-to-right argument effects, nested waits and independently active
  continuations before extending Boolean, string or reference results.
  Compare dialog and resumed frames against pinned PXT and re-audit the
  unchanged original projects.
- **Modal input across confirmation and scene restoration.** Preserve
  the exact keypad retry samples at the 750 ms poll and restored frame,
  keyboard and decimal input, and both original converter branches.
  Compare held and rapid input across consecutive prompts in pinned
  PXT, including parent scene listeners and a second independent callback.
- **Bigger Tilemaps classes.** Reuse the qualified division, mutable
  image and per-instance class storage. Exercise independent map states,
  connections, and custom rendering in the original Bigger Tilemaps
  archive. Bomberman still lacks the resource named in its pinned
  compiler diagnostic.
- **Unit 4 retry outline.** Preserve the valid-name run at 12,460 ms
  and the six new rejected-name checkpoints in `verify-unit4-replay.mjs`.
  Compare the first frame of the accepted outline after entering `moon`
  on retry. Match the 6,380 ms pinned boundary and preserve both
  direct and relocated Linux executable restarts.
- **Stateful Darts sprites.** Start with the `Dart` binding on line 83 of
  `meltedelement/darts`. Use the bundled PXT Darts implementation to
  qualify construction, Sprite subtype identity, flight, landing and
  cleanup on scene change. Replay the original project's inputs and
  check sprites and exact pixels against pinned MakeCode. Preserve the
  existing vector and mutable-image fixture.
- **Timer captures and scheduler boundaries.** Qualify mutable lexical
  captures before admitting them. Compare exact before, at, and after
  samples for fractional delays and equal-deadline workers, including a
  callback that schedules another timer. Preserve shared binding semantics
  and require deterministic observations from both runtimes.


## Backend decision

Retain direct lowering as the first AOT implementation candidate and use
PXT as the reference for Arcade behavior. The probe parses TypeScript
syntax and admits a narrow set of calls. It emits ordinary C functions for
startup and input callbacks. The SDL host receives drawing and audio calls
from those functions. The checked ELF contains the compiled functions and
links to SDL2. This slice uses integer coordinates, one literal image,
one player sprite and pressed callbacks. A callback can move the sprite
and finish with one tone. The host queues that tone asynchronously.
Unknown operations fail at their source location.

The pinned Arcade bundle already contains substantial SDK implementations.
The `game` package has TypeScript scenes, sprite state, controller events
and drawing order. The `device` package includes built-in image and sound
resources. The `base` package contains scheduling, control and garbage
collection code, and `screen`, `mixer` and `settings` mix TypeScript
interfaces with C++ shims. SAMD51 supplies separate screen, mixer and
board packages. Porting the full PXT typed-IR route would require keeping
those packages, generated shims, resources, fiber semantics and memory
management consistent. The pinned runtime sync retains the PXT core and
Arcade MIT notices.

The upstream bundle also contains `hw---vm/sdlmain.cpp`, the VM loader and
scheduler in `core---vm`, and the separate Raspberry Pi Linux target. These
are pinned source inputs. An explicit compile using `hw---vm` reported
`NO_BASE_HEX` for that package set. The current evidence covers the
browser simulator, SAMD51 firmware build and CrispWright's native SDL
probe. The upstream desktop VM remains a separate compatibility path.

### Second backend: the program PXT compiles

Direct lowering needs a rule for every language form and SDK function. The
last refusals in the corpus are mostly one-offs, so a second backend covers
them another way. Pinned PXT compiles a project, its extensions and the whole
SDK into `binary.js`, which uses a small, fixed set of statement forms.
[`compiled/translate.mjs`](../scripts/probes/arcade-linux-aot/compiled/translate.mjs)
turns that program into C. It links with a C version of the simulator's
runtime: fibers, events and the clock (`core.c`), images (`images.c`), sound,
settings and text prompts (`media.c`), mouse, date, sensors, pins, buses and
radio (`input.c`) and an SDL2 host (`host.c`).

- **It is the default.** `build.mjs` builds a `pxt.json` project or a single source
  file this way, and uses direct lowering where PXT or the translator refuses it.
  The build command says when it changes over.
- **You can choose.** `--backend=source` uses direct lowering only: the build is
  two to three times as fast and the program a quarter of the size, but some
  projects draw a few frames differently from MakeCode. `--backend=compiled` uses
  this backend only. Neither changes over.
  `audit-corpus.mjs` takes the same option, and each audit record names its backend.
- **Nothing is guessed.** A statement form or runtime function without a
  translation is refused by name.
- **PXT must accept the project.** Extensions come only from the locked cache.
- It needs the pinned MakeCode assets at build time.
- The program contains the whole SDK. The generated C is a few megabytes and
  takes about a minute to compile.
- **Packages follow the same rule.** `package.mjs path/to/pxt.json output.tar.gz` packages
  the compiled program and takes the same `--backend` option. The manifest records the
  backend, the MakeCode program's hash, each extension's commit and the licences, which
  are in `generated/makecode-licenses.txt`. That file names every extension whose
  repository states no licence; check those before you share a package.
- **Three things run faster than a literal translation.** Reading a field or a
  getter that only calculates makes no call. Small objects come from blocks of equal
  cells. PXT's sort compares every pair of sprites, so a game that keeps creating
  sprites slowed down without limit. The sort and the comparison are recognized by a
  hash of PXT's own code and done on numbers read once; other code runs PXT's sort.
  PXT lets other parts of a program run by counting function entries, jumps and
  returns, so both shortcuts add what the calls they save would have counted. When
  the clock is due within those steps, the calls are made.
- **A function of more than 20,000 lines of C is not optimized.** One corpus project
  has a drawing block with 87,000, and optimizing it took 4 GB of memory.
- Settings and high scores are kept in the SDL preference directory, in a file
  named after the project's contents.

Known differences: the device serial number is fixed, a custom sound that
repeats without end is refused, and radio packets go nowhere because no other
console is in range. The accelerometer follows the mouse, as in the
simulator: 200,000 seeded mouse steps gave the same readings and gestures.

**Hardware packages** answer as the MakeCode simulator does with nothing
connected. Light, sound and temperature stay at the middle of their range, so
no threshold is crossed. Serial devices and I2C read nothing, a rotary encoder
stays at 0, a pulse lasts 500 microseconds, and a servo only remembers its
angle. A program that raises such an event itself reaches its handler. An
authored program that uses eight of these packages gives the same picture as
pinned PXT on 300 frames.

Of the 280 runtime functions the bundled packages name, 23 have no
translation. Fifteen of them are compiler markers or are absent from the
simulator too. The other eight are the on-screen push buttons of `buttons` and
the program list of the Raspberry Pi and VM boards.
A program that uses one is refused by name.

## Arcade music

The Linux probe can play fixed MakeCode melodies by name, editor melody
strings, literal tones, and packed version-zero Arcade songs. Packed songs
can come from a `hex` literal or a declared JRES `assets.song` resource.
The renderer mixes melodic chords and drum steps, including gain and
pitch envelopes. Sound sweeps support linear, curved and logarithmic
interpolation with no effect, `Vibrato`, `Tremolo` or `Warble`. A sound
effect can be kept in a variable, and `music.randomizeSound` accepts one.
`Tremolo` together with `music.setVolume` stays unsupported. Native
does not apply the simulator's half gain to waves 11 through 15.

`music.play` accepts `InBackground`, `LoopingInBackground`, and
`UntilDone`. A blocking call can appear directly at startup or in a
button handler. It suspends that script while the scene keeps running.
A handler registered after a startup wait becomes active when the
startup continuation reaches it. Keep button callback locals after a
blocking call, or store persistent state in a global binding. Blocking
music uses script continuations in startup, controller, background,
frame and supported overlap handlers.

At startup, a packed song played in either background mode lets the scene
present its current frame while the sequencer initializes. The song starts
and the following startup statements run after that draw. Interval and
controller registrations reached by the continuation follow the same
source order as registrations reached after a timed pause.

`music.playMelody`, fixed-melody `play`, `loop` and `playUntilDone`,
`music.setVolume`, `music.volume`, and `music.stopAllSounds` use the same
host playback. There are up to eight simultaneous scores, 16 tracks per
packed song, and 16 notes per song event. A score can last up to two
minutes. Stopping a score clears queued audio and releases scripts waiting
on that score. A volume of zero mutes the output.

`music.playTone(hz, milliseconds)` also suspends its caller. The Linux
path accepts integer frequencies from 0 to 20,000 Hz and durations from
1 through 2,000 milliseconds. Zero frequency is a silent wait. Each
audible note has its own mixer slot, phase and duration. Stopping the
sound clears the audio while the tone's script still waits for the
requested duration. Short literal tones at the end of a button
handler also have a direct playback path.

`music.tempo()` starts at 120 beats per minute. Change it with
`music.setTempo` or `music.changeTempoBy`. `music.beat()` returns the
whole beat in milliseconds and accepts named `BeatFraction` values.
The duration is read when a tone starts, so tempo changes apply to
the next note. Overlap handlers retain their sprite references across
the wait. `music.rest(milliseconds)` suspends the same scripts, with a
minimum wait of 20 ms and a supported range through 2,000 ms. It accepts
`music.beat(...)` and leaves concurrent audio playing.

```sh
node scripts/probes/arcade-linux-aot/verify-overlap-tones.mjs /tmp/arcade-overlap-tones
```

The Linux mixer sends 48 kHz mono PCM to SDL. The replay verifies
pinned MakeCode note and duration instructions, screen timing while
music is active, and native PCM through notes, rests, loop boundaries,
and cancellation. Linux uses its own simplified oscillator shapes.
Randomized sound
effects, arbitrary Playable objects, and effect modulation such as
vibrato, tremolo, and warble remain separate.

```sh
node scripts/probes/arcade-linux-aot/verify-music.mjs /tmp/arcade-music
```

A top-level variable can hold a song, melody or sound effect that is played later,
and the program can replace it or test it for null. The sound is chosen where it
plays. Its arguments must be written out: a tempo held in a variable or a random
number stays refused.

```sh
node scripts/probes/arcade-linux-aot/verify-stored-sounds.mjs /tmp/arcade-stored-sounds
```

## Particle effects

Screen effects support star field, confetti, hearts, smiles, blizzard, bubbles
and clouds. Call `startScreenEffect()` with an optional duration and rate and
`endScreenEffect()` to stop emitting. Already emitted particles continue to
animate until they expire. Sprite effects also support spray, trail, fountain,
fire, warm and cool radial, halo, rings, ashes and disintegrate. Screen-capable
effects can be attached to a sprite as well.

Use a built-in effect with `sprite.startEffect`, `sprite.destroy`,
`sprites.destroy` or `sprites.destroyAllSpritesOfKind`. An effect-equipped
destruction disables contacts immediately and keeps the sprite visible until
its lifespan expires. `effects.clearParticles(sprite)` stops attached
emitters. `particles.clearAll()` removes emitted particles, and
`particles.disableAll()` and `particles.enableAll()` control emission.

The SDL host resolves palette colors and composites emitters with the
sprites, tilemap and HUD. Custom factories, image effects invoked directly,
and `game.setGameOverEffect` remain outside the Linux route. Replay uses
pinned MakeCode and fixed random seeds with comparisons of the full 160 × 120
RGB frame and sprite positions.

```sh
node scripts/probes/arcade-linux-aot/verify-particles.mjs /tmp/arcade-particles
```

## Status bars

Linux projects can declare `pxt-status-bar` from `jwunderl/pxt-status-bar`
at v0.4.1 or v0.4.2, including their pinned commit spellings. Both compile
offline with the bundled MakeCode compiler. The native route supports
named and callback-local status bars, built-in and custom kinds, reads
and writes of integer `value` and `max`, and lookup by kind and attached
sprite. Bars follow a moving sprite and can be retained when it is
destroyed. They share the Arcade sprite compositor and respect camera
position and depth.

Use `setColor`, `setBarBorder`, `setBarSize`, `setLabel`,
`positionDirection` and `setOffsetPadding` to style a bar. Bars support
the package's rendering and lifecycle flags, including smooth transitions
and reverse fill. `onZero` and `onStatusReached` accept synchronous
callbacks with one bar parameter. Use percentage or fixed thresholds.

Labels accept up to 20 ASCII characters. The bar itself is at most 160 ×
120 pixels. Display-image callbacks, collection results, user-defined
status classes and other package releases remain outside this route.

```sh
node scripts/probes/arcade-linux-aot/verify-status-bars.mjs /tmp/arcade-status-bars
```

## Cooperative scripts

`pause`, `basic.pause` and `loops.pause` wait without stopping rendering,
controller input, audio or sprite movement. Top-level pauses resume the
startup statements in source order. The controller registers handlers when
startup reaches their registrations.

Use `forever`, `basic.forever` or `game.forever` for repeated background
callbacks and `control.runInParallel` for a one-shot background callback.
A paused loop stays suspended until its deadline. Each controller handler
queues repeated events until its current invocation ends. Different handlers
can run independently, and each invocation gets fresh local state. Pauses inside `if`, `for`, `while` and
`do` blocks preserve the current iteration, sprite references and local
values. Background callbacks can use a parameterless early return.

The Linux scheduler runs against the render clock. Deadlines are served at
the next tick. The scheduler supports up to 16 background registrations and
64 live cooperative fibers. Pauses inside synchronous frame, interval,
collision and lifecycle callbacks remain outside this subset. Existing
startup and direct button dialogs and blocking music retain their qualified
routes. Use nonblocking audio in cooperative callbacks.

```sh
node scripts/probes/arcade-linux-aot/verify-fibers.mjs /tmp/arcade-fibers
```

### Startup conditions

`pauseUntil(() => controller.anyButton.isPressed())` waits at startup
while rendering, audio and earlier registrations keep running. A
parameterless predicate supplies one Boolean expression, with an optional
integer timeout in milliseconds. An already true predicate continues
immediately. A pending wait polls every 50 ms and a positive timeout is
checked at the next poll past that deadline. Linux serves overdue polls
on the next available frame. Random draws are outside the predicate
subset.

```sh
node scripts/probes/arcade-linux-aot/verify-startup-timing.mjs /tmp/arcade-startup-timing
```

## Gameplay expressions

Sprite centers, edges and velocities can appear in comparisons, position
and velocity writes, and camera targets. These contexts admit decimal
literals and arithmetic over native Fx8 values. For example, use
`if (player.y > 119.5)`, `marker.x = player.right + 3.5` and
`player.vy -= 1.25`. Coordinate calculations retain subpixel precision
until the sprite or camera applies its own rounding.

Use `Math.floor`, `Math.ceil`, `Math.round` or `expression | 0` to produce
an integer explicitly. The native compiler continues to check ordinary
integer variables and bindings. `Math.constrain` clamps integer values.
`Math.percentChance` uses Arcade's random stream and preserves the
short-circuit behavior of Boolean expressions.

Sprites can query recorded wall contacts with
`isHittingTile(CollisionDirection.Bottom)` and the other directions.
Conditional statements can use one statement per branch or a braced
block, including chained `else if` clauses.

When a button handler waits for music or a dialog, repeat events for
that handler queue up to Arcade's six-event limit. Other button handlers
can continue while it waits.

```sh
node scripts/probes/arcade-linux-aot/verify-gameplay-expressions.mjs /tmp/arcade-gameplay-expressions
```

## Tile iteration and controller input

Use `for (const cell of tiles.getTilesByType(image))` to take a snapshot of
matching locations in column order. Editing tiles during the loop leaves
that selection intact. `break`, `continue`, and pauses in cooperative
callbacks preserve the loop's remaining work. Local sprites can be created
inside the loop and placed with `tiles.placeOnTile(piece, cell)`. They
remain alive in the scene after their local bindings go out of scope.

`sprite.tileKindAt(TileDirection.Center, image)` compares the center cell's
tile image. Left, Right, Top and Bottom query the corresponding neighbors.
Use `controller.anyButton` for Pressed and Released events from the six
native game controls or to see whether at least one is currently held.

Top-level numeric enums admit implicit values and signed integer literal
initializers. Their members can initialize or update a typed numeric
binding. Fractional sprite-coordinate expressions also support remainder.

```sh
node scripts/probes/arcade-linux-aot/verify-tile-iteration.mjs /tmp/arcade-tile-iteration
```

## Integer values and conditional procedures

The [values fixture](../scripts/probes/arcade-linux-aot/values-game.ts)
uses global mutable state, lexical locals, and a typed procedure called by
button handlers. The supported arithmetic is signed 32-bit integer addition,
subtraction, multiplication and negation. Overflow stops the executable and
identifies the authored file and line. Comparisons and short-circuit Boolean
expressions can select a branch. Procedures can call other procedures
with typed arguments. Forward calls are resolved before emitting the C
definitions. Procedures can call themselves up to 100 calls deep.
A bare `return` exits the current procedure. A game ending stops the
entire call chain. For supported script contexts, the caller retains its
parameters and locals across a nested pause, dialog, or tile movement
that suspends. Procedure calls that return a value remain outside the
subset.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-values values
node scripts/probes/arcade-linux-aot/verify-nested-procedures.mjs /tmp/arcade-nested-procedures
```

Set `BW_ARCADE_PROCEDURE_ARCHIVE_PROJECT` to the Cycle 112 file map
`projects/9a0664c9c63e609d9040f3e9/files.json` to also replay
`mrlilholt/easydif-choice-at-the-beginning` through its difficulty choice.

The values check compares all six frames with pinned PXT. Left, Right, A, Right
and Left move the sprite through (22, 60), (30, 60), (30, 52), (46, 52)
and (30, 52) from (30, 60). The A button plays a 440 Hz tone and changes
the distance of subsequent horizontal moves. The receipt includes the
SAMD51 UF2 format checks and verifies that a second ELF stops at the
authored addition when the counter starts at the integer maximum.

## Loops and integer operations

Authored programs can use braced `for`, `while` and `do … while` loops
during startup and in handlers. A `for` loop takes one initialized
integer binding, a Boolean condition and an update. Use unlabelled `break`
and `continue` to control the nearest loop. The Linux probe allows 10,000
combined loop iterations per startup, frame dispatch, or input or collision
handler. A procedure shares its caller's budget. A program that exhausts it
exits with the file and line of the active loop.

Use standalone prefix or postfix `++` and `--` on mutable integer bindings.
`*=` uses checked multiplication. `%` and `%=` preserve the dividend's
sign and report division by zero at the authored line. `Math.idiv` uses
MakeCode's signed 32-bit rule, truncates toward zero and returns zero for
a zero divisor. `Math.min`, `Math.max` and `Math.abs` work on integers.
An `abs` result outside that range is diagnosed. The typed conditional
expression `condition ? yes : no` evaluates only the selected branch.

The [fixture](../scripts/probes/arcade-linux-aot/loops-game.ts) compares SDL
frames and sprite positions with pinned PXT and checks the positioned native
diagnostics for a stalled loop, zero remainder divisor and overflow.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-loops loops
```

## Single-player score, life and countdown

Use `info.setScore`, `info.changeScoreBy`, `info.setLife` and
`info.changeLifeBy` with signed 32-bit integers. `info.score()` lazily
initializes to zero and `info.life()` to three. Reading either value can
change the corresponding `hasScore()` or `hasLife()` result. Set or change a
value to display its HUD unless `showScore` or `showLife` has already set
its visibility. HUD colors, color getters and custom life images up to
8 × 8 pixels follow the pinned single-player layout.

`info.onScore` registers up to sixteen distinct thresholds. The latest
registration for a threshold wins. A write triggers each crossed threshold
in either direction, in registration order. Life zero dispatches once
during HUD drawing and a later `setLife` can revive the player. Score,
life and countdown callbacks run synchronously. An unhandled life-zero or
countdown event ends the Linux gameplay run and shows the Linux result
panel.

`info.startCountdown` and `info.changeCountdownBy` accept integer seconds
and decimal literals that represent whole milliseconds. `info.stopCountdown`
clears the deadline. `info.showCountdown(false)` hides the display and
defers expiry dispatch while the timer keeps counting. Direct comparisons
preserve millisecond precision. Passing `info.countdown()` directly to
`setScore` or `setLife` truncates toward zero. For general integer
expressions, use `Math.floor`, `Math.ceil` or `Math.round` on fractional
countdown reads.
Life-zero and countdown callbacks can also wait, as described in
[waiting life-zero and countdown handlers](#waiting-life-zero-and-countdown-handlers).
Starting a new countdown from `info.onCountdownEnd` preserves the new
deadline. The renderer uses the pinned seconds, hundredths and minutes
layouts and the pinned final-seconds color alternation.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/arcade-score-life scoreLifeHud
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/arcade-countdown countdownHud
```

### Modal dialogs and terminal outcomes

`game.splash(title[, subtitle])` and `game.showLongText(text, DialogLayout.*)`
pause the authored startup script or the button callback that opened them.
The Linux host keeps the underlying scene visible and consumes input while
the dialog is open. A advances or dismisses either dialog. Down advances
long text and Up returns to the previous page. The dismissal press and its
release are consumed before gameplay receives another press. Long text
supports all six layouts, explicit newlines and the pinned word wrapping.
Use literal text with the pinned font’s ASCII, Latin-1 or Latin Extended-A glyphs.
Title and subtitle are limited to 160
characters each, and long text to 2,048 characters. Declare direct button
callback locals after a blocking dialog or put persistent state in a global
binding. A dialog inside a loop, conditional, procedure or periodic
callback is still refused at its source.

`game.setDialogTextColor`, `game.setDialogFrame` and `game.setDialogCursor`
configure subsequent long text dialogs. Splash uses the pinned splash frame
and white text, and shares the cursor. Custom frames and cursors can be up
to 512 pixels per axis, and a frame needs at least three columns. A frame
larger than its layout is clipped as in PXT, which also keeps earlier text
and cursor pixels on a border up to 12 pixels wide.
The default font, art and all six layouts are checked against the pinned
PXT renderer at the fixture sample points. Splash marquee timing for long
titles and cursor animation between samples remain unqualified.

`game.gameOver(win)` and the older `game.over([win])` freeze the last
composited scene. The result panel appears after 400 ms and accepts a new
button press after 900 ms. That press restarts the Linux application.
A countdown or life reaching zero uses the same loss sequence when no
handler is registered.

The panel shows the current score when present and also shows the game's
best score on a scored win. `game.setGameOverScoringType` selects high
score, low score or no ranking. `game.setGameOverMessage` customizes the
result message. `game.setGameOverPlayable` selects an inline melody, tone,
song or supported sound effect and can loop it until restart. Pass
`null` to silence that outcome. `game.setGameOverSound` also accepts
the pinned melody presets. The default win and loss melodies play
automatically. Modern wins default to confetti and modern losses melt
the captured screen in 15 passes. `game.setGameOverEffect` selects an
admitted screen effect, including `effects.melt`, `effects.splatter`,
`effects.dissolve`, `effects.slash` and `effects.none`. Splatter stamps the
pinned seven masks onto the captured screen in 15 passes. Dissolve
erases seeded rectangle outlines in 15 passes spaced 100 ms apart.
Slash draws 12 seeded white strokes per pass, with 15 passes spaced
125 ms apart. The legacy
`game.over([win[, effect]])` uses its optional effect, or a static
background if it was omitted. An explicit `game.setGameOverEffect`
setting takes precedence over that legacy argument.

Previous-scene particles stop when the ending begins. Only their pixels
from the captured frame remain visible. Ending effects run in screen
coordinates, independent of the previous scene's camera.

Ranked wins save the best score across restarts and separate launches.
`info.highScore()` reads that record and returns zero before a record
exists. High-score and low-score modes compare against the same record,
as in MakeCode. Losses and unranked runs leave it alone.

Linux stores one score per authored game in the SDL preferences directory
under `Brickwright/Arcade`, using `$XDG_DATA_HOME` or the user's local data
directory. Moving or rebuilding an unchanged game retains its score.
Source or asset changes start a new score record. The runner locks and
replaces each record atomically so concurrent wins keep the better score.
If storage is unavailable, the best score remains available during the
session.

Use `info.player1` through `info.player4` to set, change and read scores
or register a score threshold. Scores for players 2 through 4 activate
the corner score banners. `showScore` and
`showPlayer` control the banner and marker separately. Hidden scores
still take part in the results.

The result panel shows up to four scores in player order. For a ranked
win, equal scores go to the lowest-numbered player. The winner's score
updates the saved best. `game.gameOverPlayerWin(player)` gives the
trophy to the selected player, even without a score, and leaves the
saved best unchanged. Win messages can use the SDK's winner tokens.
Player-specific input comes from the same numbered controllers described
in the controller section below.

Each player also supports `life()`, `hasLife()`, `setLife()`,
`changeLifeBy()`, `onLifeZero()` and the `showLife` property. A first
read starts that player at three lives. In multiplayer, reaching zero
clears the live value and fires the player's callback once. The HUD
continues to show zero while `hasLife()` returns false. Call `setLife()`
to revive the player. When several players reach zero in one frame,
callbacks run in player order. A handler that waits delays the players
after it. Register life-zero handlers at startup. Hiding a life count leaves its callback active. An unhandled multiplayer elimination leaves the match running.
Player 1 retains the single-player automatic loss when the game uses
the single-player HUD.

Run the dedicated proofs with the SDL2 and pinned Chromium environment
used by the other replays:

```sh
node scripts/probes/arcade-linux-aot/verify-dialogs.mjs /tmp/arcade-linux-dialogs-proof
node scripts/probes/arcade-linux-aot/verify-ending.mjs /tmp/arcade-linux-ending-proof
node scripts/probes/arcade-linux-aot/verify-ending-effects.mjs /tmp/arcade-linux-ending-effects-proof
node scripts/probes/arcade-linux-aot/verify-persistent-scores.mjs /tmp/arcade-linux-scores-proof
node scripts/probes/arcade-linux-aot/verify-multiplayer-results.mjs /tmp/arcade-linux-multiplayer-proof
node scripts/probes/arcade-linux-aot/verify-player-lives.mjs /tmp/arcade-linux-player-lives-proof
```

## Periodic updates

The [timed fixture](../scripts/probes/arcade-linux-aot/timed-game.ts)
uses two `game.onUpdateInterval` callbacks and one button callback.
The probe accepts up to 64 authored sites and 64 active registrations
in the root scene. A period is a numeric expression in milliseconds.
It is evaluated once in the registering scope. A negative period skips
registration, a zero period fires once per frame, and positive fractional
periods retain their precision. Callbacks can use inline bodies or named
parameterless procedures. Inline callbacks can retain globals, namespace
state, and number, Boolean or Sprite bindings from a synchronous setup
procedure. Registrations from one call share captured bindings. Separate
calls keep independent bindings. Captured Sprite references remain
usable after destruction removes them from the scene. The runtime
releases captured state on exit or restart.

Registration takes effect when its statement runs, including inside
a setup procedure or another interval callback. Repeated calls create
independent deadlines. Capturing per-iteration locals or locals from a
suspending or inlined setup procedure is outside this subset.

Each registration fires on its first eligible update, then at most once
per frame. Due callbacks run in registration order before ordinary frame
updates. A late frame schedules the next update from the current time
and skips missed firings. The replay compares the first firing, repeated
registration, registration from a callback, and resuming a blocked
callback against pinned PXT.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-timed timed
node scripts/probes/arcade-linux-aot/verify-computed-intervals.mjs /tmp/brickwright-arcade-computed-intervals
node scripts/probes/arcade-linux-aot/verify-interval-captures.mjs /tmp/brickwright-arcade-interval-captures
```

The check compares seven complete SDL frames against pinned PXT, including
the movement caused by a Right press between periodic updates. A separate
native replay advances the clock by five seconds in one frame, then checks
both deadlines and confirms input still responds. The ordinary SDL loop
uses SDL's monotonic clock. For deterministic runs, `--probe DIR wait=150
right wait=200` advances the clock and sends input through SDL events. Each
action saves one frame in an existing output directory.

### Per-frame callbacks and the scene clock

The [frame update fixture](../scripts/probes/arcade-linux-aot/frame-update-game.ts)
uses two synchronous `game.onUpdate` callbacks and a periodic callback.
Periodic callbacks run first. Frame callbacks then run in registration order,
before camera update and rendering. `game.runtime()` reads the scene's
latest frame time, starting at zero. The SDL loop targets one frame per
20 ms and runs each callback once when a frame is late.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-frame-updates updates
```

The verifier samples between the pinned simulator's frame edges and checks
sprite poses and all 160 × 120 pixels. A separate five-second delay in the
Linux replay checks that missed frames and intervals do not fire in a burst.
The probe accepts up to eight synchronous, parameterless frame callbacks
registered at startup.


### Sprite values

A `Sprite` variable can take a procedure result, a list item, or the value
removed by `shift` or `removeAt`. `sprites.create` also works inside a list
literal, as an argument, as a `push` value and as a return value. Removing
past the end of a Sprite list gives a missing Sprite, as in PXT. A procedure
without a result annotation can return a Sprite or `null`.

Assign projectiles and other created Sprites to a variable before using them
as values. A synchronous collision callback can call a procedure that returns
an existing Sprite. A result that creates one is refused there with a source
location.

```sh
node scripts/probes/arcade-linux-aot/verify-sprite-values.mjs /tmp/arcade-sprite-values
```

### Sprite image animation

`animation.runImageAnimation` accepts a named sprite and a literal array of
one to 32 inline or named images. Each frame can be up to 512 × 512 pixels.
The interval defaults to 500 ms and looping is optional. Image frames advance
using elapsed scene time before `game.onUpdate`. A one-shot animation stops after its final frame interval and retains
the image it last displayed. A later image animation replaces the current one.
Use `animation.stopAnimation` with `ImageAnimation` or `All` to hold
the current image.

The [fixture](../scripts/probes/arcade-linux-aot/image-animation-game.ts)
checks a wider frame that preserves the sprite's top-left corner, a manual
image change between frames, stop and replacement, and destruction followed
by recreation. A delayed native replay checks that animation advances by
scene time across a late frame.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-image-animation animation
```


## Sprite lifetime and layering

The [lifetime fixture](../scripts/probes/arcade-linux-aot/lifetime-game.ts)
uses two named sprites and changes their order through destruction and
recreation. The host has eight fixed slots and 120 reusable slots shared
by additional named sprites and runtime spawns. Inline sprite artwork
can be up to 512 × 512 pixels. Live sprites draw in creation order at
each depth. Zero pixels show what is underneath, and odd image dimensions
retain Arcade's half-pixel center when the sprite starts at its default
position.

A mutable global sprite can start at `null`, receive a sprite or projectile
in a button or update handler, and later be assigned a fresh sprite or
`null`. Reassigning the variable leaves its former sprite in the scene.
Use `destroy()` to remove that sprite, or let its lifespan or offscreen
flag retire it. The standalone sprite and projectile creation calls use the
same pool. A recycled slot has a new generation, so a stale binding cannot
destroy or move its replacement. A stale position read or write reports
the authored location. `sprites.destroy(null)` and
`controller.moveSprite(null)` have no effect.

General sprite aliases and destruction effects require broader runtime
support. Tile contacts, wall hits and lifecycle callbacks still use
borrowed sprite arguments and refuse creation. A deferred sprite-overlap
callback can spawn or assign a pooled sprite while preserving both borrowed
arguments through the end of the callback.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-lifetime lifetime
```

The check compares six complete SDL frames, ordered sprite poses and
image dimensions with pinned PXT. It also checks two exact color samples
per frame, including the empty scene after both sprites are destroyed.
A native stress replay replaces a sprite 24 times and checks that every
replacement leaves exactly two live sprites and that the first and last
replacement draw the same pixels.

## Live kinds and projectiles

Use `sprite.kind()` to read the current kind and `sprite.setKind(kind)` to
change it. Overlap, wall and tile handlers follow the live kind. Sprite kind
names include the bundled kinds and top-level `SpriteKind.create()`
declarations. Creating a sprite without a kind leaves it unclassified.

Register `sprites.onCreated` and `sprites.onDestroyed` at startup. They run
synchronously in registration order and receive the participating sprite.
Creation callbacks run before the constructor returns its binding, so use the
callback argument to access the new sprite. A destroyed handler can wait: the
script that destroyed the sprite continues after all handlers finish. When a
lifespan or `game.onUpdate` destroys the sprite, the whole frame waits. Nested
callbacks share their caller's loop budget. `sprites.destroy(sprite)` removes a named sprite and
`sprites.destroyAllSpritesOfKind(kind)` uses a snapshot of kind membership.

Use `sprites.createProjectileFromSide`, `sprites.createProjectileFromSprite`
or `sprites.createProjectile` for named startup sprites or explicit slot
recreation. These projectiles use Arcade's screen-edge or origin-sprite
placement and auto-destroy offscreen or at a wall. Arbitrary spawning from
inside callbacks still needs dynamic sprite bindings.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/arcade-live-kinds spriteLifecycle
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/arcade-projectiles projectiles
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/arcade-live-tile-kind tilesAfterKindChange
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/arcade-live-wall-kind wallsAfterKindChange
```

## Sprite image changes and overlap

The [collision fixture](../scripts/probes/arcade-linux-aot/collision-game.ts)
uses `setImage` with literal images and the Boolean query
`sprite.overlapsWith(otherSprite)`. Replacing a literal image preserves
the sprite's top-left position and drawing order. The new image can have
different dimensions within the sprite image limit. The overlap query first
compares opaque bounds at full coordinate precision and then checks image
pixels using the truncated relative offset, as pinned MakeCode Arcade does.

The overlap query compares two live named sprites. A sprite compared with
itself, an entirely transparent sprite, or a destroyed sprite gives false.
The query uses game coordinates, including when both sprites lie beyond the
visible screen.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-collision collision
```

The check compares nine SDL frames with pinned PXT, including the Boolean
result rendered as an indicator. The sequence exercises overlapping
bounding boxes with disjoint opaque pixels, resizing, half-pixel
separation, an empty image, and overlap outside the visible screen. It
also verifies that an image update cannot bring a destroyed sprite back.

## Sprite overlap events

The [overlap fixture](../scripts/probes/arcade-linux-aot/overlap-game.ts)
uses a top-level `sprites.onOverlap(kindA, kindB, handler)` registration.
The probe accepts up to 16 registrations. A registration can match several
sprites of a kind, two sprites of the same kind, or a kind with no members
at registration time. Multiple registrations can observe the same pair. The arguments follow each registration's kind
order, and handlers for the same pair run in registration order.
Callbacks can update values, modify or destroy the participating sprites,
and create new pooled sprites. Borrowed callback parameters cannot be
reassigned. Authored procedures run with the same sprite-effect
restrictions as the calling handler. A supported pause or dialog can
suspend a deferred overlap handler while preserving its sprite bindings.

The host checks contact after each movement substep, so a pair that
touches and separates within one frame can still trigger the callback.
Only the first contact for each pair queues its handlers for that frame.
When multiple pairs touch in the same substep, the probe follows the
pinned Arcade spatial bucket traversal order. The host runs periodic
callbacks, draws the frame, and dispatches the queued handlers. The
receipt records the sprites after dispatch and the pixels drawn before
it. If an interval or a preceding handler destroys, replaces, or ghosts
either participant, any pending callbacks involving that sprite are
discarded. A new contact is checked on the next frame.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-events events
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-phase phase
```

The events fixture compares nine frames through repeated contact, removal
and recreation. The [phase fixture](../scripts/probes/arcade-linux-aot/overlap-phase-game.ts)
compares three frames when an interval replaces the overlapping sprite
before dispatch. The [moving fixture](../scripts/probes/arcade-linux-aot/moving-overlap-game.ts)
checks two sprites that cross between frames, a ghosted crossing, and a
later callback that destroys one of the moving sprites. The fixtures
check sprite positions and exact pixels against pinned PXT.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-moving-overlap movingOverlap
```

The [registration fixture](../scripts/probes/arcade-linux-aot/overlap-registrations-game.ts)
checks simultaneous pairs, reversed kind arguments, and cancellation
of a pending callback when an earlier handler destroys its sprite.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-overlap-registrations overlapRegistrations
```

## Backdrops, layers and sprite flags

The [composition fixture](../scripts/probes/arcade-linux-aot/compositor-game.ts)
uses `scene.setBackgroundImage` with literal images up to 160 × 120.
The image starts at the top-left and draws over `scene.setBackgroundColor`.
Palette index zero lets the background color show through.
`scene.setBackgroundImage(null)` removes the image. Both background
calls are available during initialization and in callbacks.

Assign a signed integer to `sprite.z` to change the sprite's drawing
layer. Lower layers draw first and sprites in the same layer draw in
creation order. The order used to check contact remains tied to sprite
creation. `sprite.setFlag` accepts a Boolean expression for two flags.
`Invisible` hides the sprite while retaining its overlap behavior.
`GhostThroughSprites` stops overlap queries and events while the sprite
can still render.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-compositor compositor
```

The check compares seven SDL frames with pinned PXT, including equal-layer
ties, ordered sprite properties, visibility, ghost flags, and background
transparency, replacement and removal.

## Camera and parallax

The [camera fixture](../scripts/probes/arcade-linux-aot/camera-game.ts)
uses `scene.centerCameraAt(x, y)` with integer coordinates and
`scene.cameraFollowSprite(sprite)` with a named sprite. Centering manually
stops following. Passing `null` to `cameraFollowSprite` keeps the
current camera position and stops following. Replacing a followed sprite
keeps the previous sprite's last position until another target is selected.

`SpriteFlag.RelativeToCamera` keeps a sprite in screen coordinates and
excludes it from sprite overlap checks. Regular sprites continue to use
world coordinates for movement and contact. The frame receipt reports the
camera's rendered left and top offsets.

Register up to four `scene.addBackgroundLayer` images at startup. Each
uses a literal image up to 160 × 120, an optional integer distance, and a
built-in alignment. The renderer draws layers from far to near and follows
pinned Arcade's distance rounding, wrapping, and opaque drawing rules.
The ordinary backdrop remains fixed behind the parallax layers.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-camera camera
```

The check compares eight camera frames with pinned PXT, including
manual centering, odd-sized follow targets, a fixed HUD, and replacing
the followed sprite before selecting it again. A separate four-frame
replay checks the other alignments and detaching at a fractional
parallax offset.

## Literal tilemaps

The [tilemap fixture](../scripts/probes/arcade-linux-aot/tilemap-game.ts)
uses `tiles.setCurrentTilemap` with literal `tiles.createTilemap` data.
Declare reusable maps with `const` or `let`, keep them in a list, or
construct a map in the call.
The hexadecimal buffer begins with little-endian 16-bit width and height,
then holds one tile index for each cell in row order. The wall-mask image
matches the map dimensions and uses palette index 2 for solid walls.
Palette index zero leaves a cell open. An inline, project or color-coded map
supports up to 256 tiles on either axis. PXT's generated code reads a
project map axis of exactly 256 tiles as one tile, and the native build
does the same. Use 255 tiles or fewer in project maps. Inline and project
maps can use up to 256 tile images. The four built-in
tile sizes are 4, 8, 16, and 32 pixels.
Tile images may be smaller than their cells.

`tiles.TileMapData` variables can start as `null`, be reassigned and be
compared with `==` or `!=`. `tiles.TileMapData[]` lists can be typed or
inferred from `tilemap` templates, and support indexing, `length`, `push`,
`shift` and `_pickRandom`. Each evaluation of a template makes a separate map,
as in PXT, so tile edits stay with that value. Selecting a null map clears the
scene. Reading `width`, `height` or `scale` from one stops with a
source-located diagnostic. Retained map values share a 64 MB limit.

A `Sprite` variable can start as `null`, or without a value, in a handler, a
procedure or a namespace.

```sh
node scripts/probes/arcade-linux-aot/verify-map-sprite-state.mjs /tmp/arcade-map-sprite-state
```

The dedicated replay exercises reassignment, projectile expiry, overlapping
spawned sprites, controller registration, a 128-column JRES map with tile
index 255 and a 128-row inline map. It also checks the pool's capacity and
stale-reference diagnostics.

```sh
node scripts/probes/arcade-linux-aot/verify-spawn-and-maps.mjs /tmp/arcade-spawn-and-maps
```

The map draws over the background and beneath sprites on layers above
`-1`. Sprites on layer `-1` draw in creation order relative to the
tilemap renderer. Tile pixel zero is transparent. Camera centering and
sprite following clamp to the current map. Replacing a map keeps a
manually parked camera at its current position until the next camera
command. To place a sprite, pass a named sprite and a
`tiles.getTileLocation(column, row)` call to `tiles.placeOnTile`.
Arcade centers the sprite at that location using the current tile size.
Pass `null` to `tiles.setCurrentTilemap` to remove the map.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-tilemap tilemap
```

The check compares six SDL frames with pinned PXT through a map swap,
removal, and return to the original map. It also checks camera limits,
the fixed HUD, and sprite ordering around the map layer. A four-frame
boundary replay covers the smallest and largest tile sizes, tile zero
outside the map edge, and manual camera repositioning after a map swap.

## Computed sprite coordinates

Pass integer or fractional values to `sprite.setPosition(x, y)`. Change one
axis with `=`, `+=` or `-=`. Positions are in world coordinates and may be
outside the viewport. An axis assignment preserves the other axis, including
its fractional position after an image resize. `sprite.width` and
`sprite.height` read the current image dimensions.

A sprite coordinate can flow through initialized `let` or `const` bindings,
including a binding initialized to zero and assigned later. The compiler
preserves the fractional value in arithmetic, comparisons and `Math.abs`.
`Math.sqrt`, `Math.sin`, `Math.cos` and `Math.atan2` also produce fractional
numeric values. Program-level numeric bindings, local values and
procedure signatures carry fractional values when a supported call,
return or assignment can supply them. Calls can mix integer and fractional
arguments, including through nested procedures. Integer-only signatures
keep checked 32-bit arithmetic. Use `Math.floor`, `Math.ceil`, `Math.round`
or `| 0` before passing a fractional value to an integer-only API. Movement
checks the guarded fixed-point range before changing sprite state.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-coordinates coordinates
```

The [fixture](../scripts/probes/arcade-linux-aot/coordinate-game.ts) compares
negative centers, resizing, single-axis motion and camera offsets at negative
and off-screen world positions. The verifier also runs invalid absolute
positions, axis assignments and a subtractive move with a signed-limit
operand against the native coordinate guard.


## Sprite velocity

Use `sprite.setVelocity(vx, vy)` or assign `sprite.vx` and `sprite.vy`
in pixels per second. Fractional velocities use the same fixed-point
conversion as inline coordinate expressions. A nonfinite velocity from
a zero-duration calculation becomes zero on that axis, as in pinned PXT.
Physics updates positions before authored frame callbacks and retains the
Arcade Fx8 precision of 1/256 pixel. The step uses the Arcade speed limit
of 500 pixels per second per axis and caps elapsed physics time at 100 ms.

Velocity can cross an open tilemap or stop at a wall. Wall contact stops
the blocked axis and lets the other axis continue. The wall callback can
inspect the incoming velocity. It can also change velocity, position, tiles
and the current tilemap. See the handler effects audit for the forms that
stay refused.

The [fixture](../scripts/probes/arcade-linux-aot/velocity-game.ts) reads and
reverses horizontal speed, changes both axes, then stops the sprite. Its late
frame replay checks the elapsed-time cap and rejects values outside the
guarded fixed-point range.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-velocity velocity
```


The three projectile constructors accept fractional launch components,
including a launch aimed with `atan2`, `sin` and `cos`. The pinned replays
cover signed sprite movement, stored components, a rounded result, and
zero-over-zero and nonzero-over-zero velocities. They also cover launches
from a sprite, from the edge and with an explicit kind and origin.

```sh
node scripts/probes/arcade-linux-aot/verify-fractional-motion.mjs /tmp/brickwright-arcade-aot-fractional-motion
```

The procedure replay qualifies mixed calls, named and inferred return
types, left-to-right argument evaluation, parameter mutation and retained
fractional arguments across a pause. The pause replay compares stable
checkpoints before and after the callbacks resume.

```sh
node scripts/probes/arcade-linux-aot/verify-fractional-procedures.mjs /tmp/brickwright-arcade-aot-fractional-procedures
```

### Held-button sprite movement

`controller.moveSprite(sprite, vx, vy)` applies the player-one direction
buttons before physics. Both speeds default to 100 pixels per second. A zero
speed leaves that axis available to authored movement. Opposing directions
cancel. Diagonal movement uses Arcade's fixed-point normalization and the
same wall response as other sprite velocity.

Use `Math.floor(sprite.vx)`, `Math.ceil(sprite.vx)`, or
`Math.round(sprite.vx)` to read fractional speed in an integer expression.
The same projections work for `vy`. An unrounded read is available when the
velocity is an integer.

The [fixture](../scripts/probes/arcade-linux-aot/controller-movement-game.ts)
uses a wall, opposing buttons, diagonal movement, keyboard and virtual
gamepad input, and re-enables steering after disabling both axes. Probe
inputs such as `+right@20` hold a direction and advance the clock by
20 milliseconds in the same frame. Use `pad:+right@20` for the virtual
gamepad.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-steering steering
```


### Velocity on tilemaps

The [wall fixture](../scripts/probes/arcade-linux-aot/velocity-walls-game.ts)
checks a diagonal wall hit, motion along the free axis, continued movement
after the passage opens, collection during a physics substep and a final
floor hit. The wall callback reads the incoming speed. The frame callback
sees the stopped axis and can safely change speed for the next update.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-velocity-walls velocityWalls
```


### Sprite acceleration and friction

Assign integer values to `ax` and `ay` for acceleration or to `fx` and
`fy` for friction. The same properties read back the configured rates.
Acceleration takes precedence over friction per axis. Friction slows
either direction to zero, and assigning negative friction sets it to zero.
The SDL host carries the same Fx8 movement through tile collisions and
controller steering. Rates are bounded to 83,886 pixels/s² in magnitude.

The [fixture](../scripts/probes/arcade-linux-aot/acceleration-game.ts)
checks motion from rest, braking through the final substep, direction
changes, the speed cap, a tile-wall bounce and a held controller button.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-acceleration acceleration
```


### Screen containment, bounce and cleanup

Use `setStayInScreen(true)` or `SpriteFlag.StayInScreen` to constrain the
sprite's hitbox to the viewport during physics. In a scene without a tilemap,
`setBounceOnWall(true)` or `SpriteFlag.BounceOnWall` reflects velocity at a
screen edge and uses the rest of the substep.

`SpriteFlag.AutoDestroy` removes a sprite once its full image leaves the
viewport. The cleanup runs after authored frame callbacks and the camera
update. A sprite flagged as relative to the camera uses screen coordinates.

The [fixture](../scripts/probes/arcade-linux-aot/screen-edges-game.ts)
checks a sprite with transparent edges, a bounce with fractional movement
remaining, a camera pan and separate world- and screen-space cleanup.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-screen-edges screenEdges
```


### Tilemap wall bounce and destruction

With a tilemap, `setBounceOnWall(true)` and `SpriteFlag.BounceOnWall` reflect
velocity on the axis that runs into a solid tile. `SpriteFlag.DestroyOnWall`
removes the sprite at impact and takes precedence over bounce. Wall-hit
handlers see the incoming velocity before either response. A sprite flagged
with `GhostThroughWalls` passes through solid tiles without either response.

The [fixture](../scripts/probes/arcade-linux-aot/tile-wall-response-game.ts)
checks horizontal and vertical impacts at substep speeds. It also checks a
projectile with both response flags and a ghost crossing the same barrier.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-tile-wall-response tileWallResponse
```


## Project image galleries

Build a MakeCode Arcade project by passing its manifest.

```sh
node scripts/probes/arcade-linux-aot/build.mjs /path/to/project/pxt.json /tmp/my-arcade-aot
```

The manifest declares `main.ts`, the project's `*.g.jres` artwork, and
the bundled dependencies it needs. The Linux probe accepts `device`, `animation` and `controller`. The compiler resolves `assets.image`
templates by the image's factory name or display name. Use them directly
in sprite and background calls, in animation frames, or as image
constants. The same size and palette rules apply as for `img` literals.
A missing image reports the source location.

Projects can declare several root TypeScript files in the shared Arcade
script scope. Helper scripts run in manifest order before `main.ts`, as
they do in MakeCode. Error messages identify the original file and line. This route covers
the supported Arcade TypeScript subset and its bundled dependencies.

When a project includes a MakeCode-generated `*.g.ts` companion, the
builder regenerates the source from the paired `*.g.jres` with pinned PXT
and checks its tokens and compiler annotations. Pinned MakeCode generates
tile companions for galleries containing only tile artwork as well as
galleries containing maps. Linux can use their named tiles and registered
`assets.tile` entries as sprite or background artwork.

Some old Arcade exports declare only the transparent 16 × 16 tile and
omit the factory. The validator accepts that specific generated form and
keeps the fixed image member available. Tagged lookup still follows the
factories registered by the project. Stale declarations, changed aliases
and handwritten code in generated companions report the affected file.

Install the integrated, pinned MakeCode runtime for the companion check.
Standalone `build.mjs game.ts` accepts inline artwork without that runtime.

The [fixture](../scripts/probes/arcade-linux-aot/project-images/pxt.json)
uses asymmetric transparent artwork from a real image gallery. The replay
compares its sprites, animation and backdrop against pinned PXT and records
a hash for every project file.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-project-images projectImages
```


## Project animation galleries

Use `assets.animation` directly in `animation.runImageAnimation`, or
assign the template to a top-level `const` and pass that name as the
frame array. The compiler resolves MakeCode's factory name or display
name from the project's `*.g.jres` files. Gallery animations can contain
up to 64 frames, each up to 512 × 512 pixels.

The template supplies the frames. Playback uses the interval in the
`animation.runImageAnimation` call, with the Arcade default of 500 ms
when the interval is omitted or zero. Sprites that use the same gallery
animation keep their own playback position, timing and loop settings.

The [fixture](../scripts/probes/arcade-linux-aot/project-animations/pxt.json)
uses a gallery animation by display name and factory name. Its replay
checks independent timing, a stop and restart, a one-shot ending,
and default cadence.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-project-animations projectAnimations
```


## Project tilemaps and tiles

Include `tilemap.g.jres` in the project manifest alongside `main.ts`.
Use a `tilemap` tagged template with the map's display name or ID. The
compiler reads the cells, wall mask, and tileset from the gallery. The
tileset can use project tiles and images from the pinned Arcade catalog.
Use an `assets.tile` template to refer to a project tile by name, including
when replacing a tile at runtime.

A top-level `const` assigned a map template keeps its edited cells and
walls when you leave and re-enter it. An inline template in
`tiles.setCurrentTilemap` or `tiles.setTilemap` loads a fresh copy each
time. The same map dimensions and tile sizes apply as for inline maps.

The [fixture](../scripts/probes/arcade-linux-aot/project-tilemaps/pxt.json)
loads project and built-in terrain, opens a wall, switches levels, then
re-enters both the edited map and a fresh copy.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-project-tilemaps projectTilemaps
```


## Project gameplay helpers

Use a direct `myTiles` member from a loaded project gallery, or a built-in
`sprites` artwork reference from the pinned Arcade catalog. Both can
initialize a constant or appear directly in an image-taking operation.

A tile location exposes its current-map pixel center as `x` and `y`.
Use `getNeighboringLocation(CollisionDirection.Right)` and the other
cardinal directions to navigate from a location. Use
`sprite.tilemapLocation()` to find the cell containing the sprite's center.
`tiles.placeOnRandomTile(sprite, image)` chooses a matching cell on the
current map. A sprite stays put when the map has no matching tile.

`scene.cameraProperty` reads the camera center or an edge of the logical
viewport. The older `scene.cameraLeft()` and `scene.cameraTop()` calls
read the rendered offsets, including shake. Assign a duration in
milliseconds to `sprite.lifespan` to remove it when the countdown expires.

The [combined fixture](../scripts/probes/arcade-linux-aot/project-gameplay-batch/pxt.json)
uses two authored files, verified image and tile companions, both kinds
of artwork references, tile navigation, randomized placement, a camera
query and two independently expiring sprites.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-gameplay-batch projectGameplayBatch
```


## Sprite and tile queries

`scene.screenWidth()` and `scene.screenHeight()` return the active viewport
dimensions. Sprite `left`, `right`, `top` and `bottom` can be read or assigned.
Use `Math.floor`, `Math.ceil` or `Math.round` when an edge can be fractional.
The probe also reads sprite `z` and the remaining lifespan of a sprite with a
finite lifespan.

Sprite creation, `setKind`, and sprite and tile event registration
agree on the numeric value of a declared enum member. Two members
with the same value share the same kind, including value zero.

Use `sprites.allOfKind(kind).length` to count live sprites of a kind.
`sprites.destroyAllSpritesOfKind(kind)` destroys those sprites without effects.
`tiles.getTilesByType(image).length` counts matching cells in the current map.
These two count expressions operate directly on the sprite or tile state.
`tiles.getRandomTileByType(image)` returns a location usable with the existing
location operations, or a null location when there are no matches.

`randint` and `Math.randomRange` use the shared seeded random stream with
inclusive integer bounds. Reversed bounds are sorted and equal bounds return
without advancing the stream. Supported expressions evaluate random draws in
authored left-to-right order, including arithmetic, comparisons, nested
random bounds, procedure calls, motion, projectiles and tile coordinates.
Boolean short-circuiting and conditional expressions still skip untaken
branches. Camera and tile state reads can occur in the same expression as a
draw. `scene.setBackgroundColor` accepts calculated integers from 0 to 15 and
`scene.backgroundColor()` reads the current palette index.

Run the seeded replay against pinned MakeCode and select two C compilers if
both are installed:

```sh
BW_ARCADE_EVALUATION_COMPILERS=gcc,clang node scripts/probes/arcade-linux-aot/verify-evaluation.mjs /tmp/arcade-evaluation
```

Run the fixture against the pinned MakeCode Arcade simulator on Linux to
check the sprite poses and full RGB frames.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-sprite-tile-queries spriteTileQueries
```

## Named image constants

The Linux compiler accepts a top-level `const` assigned a literal `img`,
or an `export const` image inside a named namespace such as `myTiles`.
Reference the image by name in sprite creation and image changes,
backgrounds and parallax layers, tilesets, and tile writes and comparisons.
Size checks use the consuming API's dimensions. Named literal images,
inline sprite images and project sprite assets can be up to 512 × 512
pixels when used by sprites. Backdrops can be up to 160 × 160 pixels
and parallax layers can be up to 160 × 120 pixels.

The [fixture](../scripts/probes/arcade-linux-aot/named-images-game.ts)
uses a named background, sprite, and tileset and compares live tile editing
with pinned MakeCode Arcade. This subset covers immutable image constants
declared in the authored TypeScript.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-named-images namedImages
```


## Sprite image references

`sprite.image` provides an `Image` value for ordinary, managed and
captured Sprite bindings. Taking the image keeps it available after
`setImage` or sprite destruction while a live binding still refers to
the image. Mutating shared artwork updates the opaque bounds of each
sprite that still uses it. `clone()` creates an independent image.
`replace(from, to)` changes every occurrence of the source palette index.
`drawImage` clears its clipped destination rectangle before drawing.
`drawTransparentImage` preserves the destination at transparent pixels.
Both match MakeCode's row order when the source and destination share
the same image.
`flipX()` and `flipY()` edit the bitmap in place and refresh sprite
collision bounds. `drawRect(x, y, width, height, color)` clips outline
edges to the image and follows MakeCode's endpoint calculation for
negative dimensions and one-pixel sides.

When a project uses `sprite.image`, the compiler materializes authored
artwork in the bounded image heap. Named image bindings retain their
shared image. Each evaluation of an inline literal or direct gallery
lookup yields an independent image. Existing runtime Image values
keep their identity when assigned to a sprite.

```sh
node scripts/probes/arcade-linux-aot/verify-sprite-images.mjs /tmp/arcade-sprite-images
node scripts/probes/arcade-linux-aot/verify-image-flips-outlines.mjs /tmp/arcade-flips-outlines
```

## Image templates and literal limits

`img` templates follow the pinned editor. Blank lines are skipped, short rows
are padded with transparent pixels, and the older palette characters
(`# T t N n G g R P p O Y W`) keep their colors. Any other character is
refused at its source.

`scene.setBackgroundColor` keeps the whole number and draws its low four bits.
Melody tempos can be up to 15,000 beats per minute, where a sixteenth note
lasts one millisecond. Action animation intervals accept whole literals beyond
32 bits. A fractional literal duration in `sprite.destroy` ends on the next
whole millisecond, which is when the scene clock first passes it.

```sh
node scripts/probes/arcade-linux-aot/verify-literal-bounds.mjs /tmp/arcade-literal-bounds-proof
```

The replay compares sprites, animations, dialogs, cursors, backgrounds, camera
shake, melodies and timed destruction with pinned PXT. Its 31 cases skip the
samples where a waiting handler resumes or the dialog cursor blinks, because the
two clocks can be one frame apart there. `BW_ARCADE_LITERAL_CASE` selects cases
by name prefix.

The audit verified all 1,199 archived input hashes. Native smoke passed
for 539 projects, with no prior pass lost. Pinned offline PXT built each new
native pass.

- `thorpej-utel/catman`
- `ZmeiGorynych/gitas-games`
- `TrevorMcGarrah/galga-tutorial-python`
- `mrlilholt/lilholtsavestheday`
- `minango/kusoge-`
- `minango/sensou`
- `Retnuhnerek/circuit-clash`
- `subforgery/pxt-arcade-menu`
- `shasso/hasssar-makecode-arcade`
- `ggoodwin1-droid/look-for-the-button`
- `infinite-stupidity/meteor-mayhem`

One prior frame-hash set changed. `adrianaches-svg/jumpy-platformer-prova` opens
a dialog with a 33 × 33 frame and a 32 × 32 cursor. The previous host drew it
differently from pinned PXT, and the current one matches.

Nine more projects moved to a later blocker.

- `vicstup/randomfall` builds and stops at run time on an acceleration of
  100,000,000, outside the guarded fixed-point range.
- `marcus-for-KCHS/snake---copy` builds and stops at run time because its source
  sets the velocity of a sprite that it never creates.
- `mrlilholt/capturethememes` and
  `mrlilholt/lilholtisinvincible-invincibility-explained` use a sprite result
  inside a collision callback.
- `giulia1709/progettovideo`, `YoeDiaz90/delivery`, `billybobpm/deliverypt2`,
  `gongitygongitygong/digital-escape` and
  `fstrx/codewaffles-ecoexplorer-updated` each stop at a different unsupported
  form.

### Tilemap list and Sprite variable audit

The audit verified all 1,199 archived input hashes. Native smoke passed
for 546 projects. No prior pass was lost and all 539 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `King-Yakin/Game`
- `jeremy-hunt/multi-platformer`
- `DaneMaldonado/arkanoid`
- `allegrabosio/dungeon1`
- `Luciano0921/dungeon-proyect`
- `j-tech2011/red-dead-redemption-iid`
- `chujiamo/realmap-space`

Nine more projects moved to a later blocker.

- `jimenadg09-prog/videoxogo-game-ja_catalinajimena` and
  `Lumosity51/god-of-war` build and stop at run time because they read a Sprite
  that is still null. The pinned SDK source also throws there.
- `NeverStopTheCoder/toggle`, `NeverStopTheCoder/buttons` and
  `NeverStopTheCoder/enchating-table-extension` run statements inside a namespace.
- `j-tech2011/stpaddddddy`, `Luciano0921/dungeon-proyect-reloaded`,
  `bman-prog/akanoid-project` and `tohohogis/speed-run-makecode` each stop at a
  different unsupported form.

### Sprite value audit

The audit verified all 1,199 archived input hashes. Native smoke passed
for 551 projects. No prior pass was lost and all 546 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `willamstowers-code/jjs`
- `mrlilholt/capturethememes`
- `mrlilholt/lilholtisinvincible-invincibility-explained`
- `kcockrell2028-maker/spacerace`
- `jtsus2019/final-project-lucas-juan-`

Five more projects moved to a later blocker.

- `MrDGuy/robot` runs statements inside a namespace.
- `Devon-Grder/arkanoid-project` adds a fraction to an integer variable.
- `C64HexCoder/space-invaders_MakeCode` plays a sound with an unsupported effect.
- `Luciano0921/dungeon-proyect-reloaded` replaces a Sprite binding from a
  collision callback.
- `AustinMara/DuckGame` calls `console.logValue`.

`JEFFKO6909/doom` still stops where it assigns a Sprite returned by its raycast
package.

### Prompt value audit

The audit verified all 1,199 archived input hashes. Native smoke passed
for 558 projects. No prior pass was lost and all 551 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `CataGenovese/conversor_rural_make_arcade_code`
- `giulia1709/progettovideo`
- `dig-up/dottor-sunshine`
- `AS-Developer15/crushed-io`
- `Lannaap/jogo`
- `MartinaCosta1/nuovo--martina`
- `scythemeep/project`

Four more projects moved to a later blocker.

- `Noahscratch493/timer` opens a dialog in a callback that cannot wait.
- `juliahooper/final-project` compares two tile locations.
- `crazyboy1243/block-craft` pauses in an unsupported callback.
- `GoldManeitor/proyecto-taller-profe` removes an item from an Image list.

### Namespace startup and list method audit

The audit verified all 1,199 archived input hashes. Native smoke passed
for 562 projects. No prior pass was lost and all 558 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `j-tech2011/stpaddddddy`
- `GoldManeitor/proyecto-taller-profe`
- `cle-spec/weather-extension`
- `ecarter-kvhs/impossible-game---js-only`

Fifteen more projects moved to a later blocker.

- `pelikhan/arcade-webcam` and `NeverStopTheCoder/toggle` use a callback
  operation outside the value subset.
- `pelikhan/arcade-browser` and `SzucsKar/treasurehunter` need an unsupported
  explicit type.
- `NeverStopTheCoder/level-extension` captures an unsupported type.
- `MrDGuy/robot`, `NeverStopTheCoder/array-stats`, `Viha123/sprite-visibility`,
  `lbayerl/pxt-ludwig-assets` and `NeverStopTheCoder/enchating-table-extension`
  use unsupported expressions.
- `NeverStopTheCoder/buttons` passes an unnamed Sprite to a procedure.
- `AbnormalMatrix/chip-8-emulator` calls `game.pushScene`.
- `ruby168/ruby` places a newly created sprite.
- `Yumberries/rpg_V2` calls `Image.equals`.
- `kojima/pxt-2d-action-pack` declares an unsupported namespace member.

### Value conversion audit

The audit verified all 1,199 archived input hashes. Native smoke passed
for 575 projects. No prior pass was lost and all 562 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `CaptainChicky/Microsoft-MakeCode-Archive`
- `Discordbot301/nothing-2-verison-2`
- `awdriggs/gp2-01-demo`
- `jasonc1025-333/26-1616-0740-elecfreak_retro_controller-textgrahics_multipage`
- `cjarro-uky/supermartinbro`
- `Devon-Grder/thanksgiving-game-project`
- `tohohogis/speed-run-makecode`
- `ruby168/ruby`
- `juliahooper/final-project`
- `AeriaVelocity/a-sword-hell-game`
- `ticopi87/esoosa`
- `AustinMara/DuckGame`
- `ChihHsiangChien/Mario_arcade_game`

Ten more projects moved to a later blocker.

- `JamesPBurke/sinistar_arcade`, `Devon-Grder/arkanoid-project` and
  `cpagan4/microman-testcristina` pause in an unsupported callback.
- `Yumberries/rpg_V2` and `bman-prog/akanoid-project` destroy a sprite in a
  synchronous tile callback.
- `BroccoliSurprise/spillmaker-2025-gi-gass-tutorial` and
  `billybobpm/deliverypt2` use an unsupported integer or Boolean expression.
- `Yu-Hayate/Yu-hayates_Mouse` needs an unsupported explicit type.
- `Soon-pyt/Jogoecogrupomelhor` plays melody notes outside the supported range.
- `alex-kulcsar/jubilant-couscous` uses an expression outside the value subset.

### Waiting handler audit

`pause` in a `game.onUpdate` or `game.onUpdateInterval` handler holds the whole
frame loop, as in PXT, while controller and background scripts continue. The next
frame starts 20 ms after the last one started, or 1 ms after a longer one ends.
Browser-events handlers and `statusbars.onZero` handlers may also wait. Events
for the same key or button queue behind a waiting handler. Overlap, tile overlap
and wall handlers may name fewer parameters than the event provides.

Programs with such waits also restart `forever` handlers as PXT does. One worker
polls every 20 ms from the first `forever`. A handler whose last pause was queued
before the worker's restarts on the tick where it finishes, otherwise on the next.
The Vaisseau game over now comes 3,040 ms after its health reaches zero, as in
PXT. It was 20 ms late before, and `verify-vaisseau-lifecycle.mjs` had expected
that delay.

The audit verified all 1,199 archived input hashes. Native smoke passed
for 586 projects. No prior pass was lost and all 575 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `adamwolf/makecode-arcade-bouncing-dvd`
- `otajisan/kusoge`
- `cpagan4/microman-testcristina`
- `mrklingon/spacestation`
- `zabrodsk/cs`
- `notme-makerofpoop/fnf`
- `Bandit8238/Zeralyth`
- `vicstup/tank-game-take-2---copy`
- `chowa18-star/flappybird`
- `kcoster14-tech/nothing`
- `JamesPBurke/sinistar_arcade`

`Devon-Grder/arkanoid-project` now lowers and stops at run time. It reads
`image` and `kind()` from sprites it has already destroyed. PXT keeps the object
readable. The native host reports an expired reference.

### Handler effects audit

A wall handler can change tiles, walls and the current tilemap, create or destroy
sprites, move them and change their velocity. The rest of the contact step then
reads the live map, as in PXT. A tile overlap handler can also destroy all sprites
of a kind and scale other sprites. Either can assign a new sprite or status bar to
a global.

A handler, procedure or condition can register overlap and controller handlers.
Each overlap registration adds a handler. A controller registration replaces the
earlier one. A declared function can be passed by name. `timer.after` and
`timer.background` can use the sprite and location of the event around them.
`SpriteKind.create()` can appear where a kind is expected, and `Math.map` returns
a fraction.

Sound effects follow PXT's step order and truncation, so each step has the same
wave, frequencies, length and volumes. They were about four times too loud before,
and `Noise` played as a square wave. Programs with sound effects therefore produce
different audio than in earlier audits.

Sprite scales and coordinate writes now keep the half pixel of an odd scaled
extent and round where PXT does.

The audit verified all 1,199 archived input hashes. Native smoke passed
for 603 projects. No prior pass was lost and all 586 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `harshita-priya/wbc-rescue---battle-in-the-bloodstream_v1`
- `gongitygongitygong/digital-escape`
- `Mirror83/space-shooter`
- `JulieKristine/sep1`
- `BroccoliSurprise/spillmaker-2025-gi-gass-tutorial`
- `Yumberries/rpg_V2`
- `angelRJ08/computer_science_project`
- `bman-prog/akanoid-project`
- `gustavxmj/mario--rabbits-sparks-of-hope`
- `notcardi/simple`
- `C64HexCoder/space-invaders_MakeCode`
- `Luciano0921/dungeon-proyect-reloaded`
- `muhammad-roman/motor-dash-arcade`
- `mrlilholt/bdaydemo-bagelboy`
- `Oliveira1004/nike-em-busca-de-acabar-com-o-boss`
- `tsolakidis8/SpaceInvadersRipoff`
- `mohbad228/aventura-de-oro`

These forms stay refused with an exact diagnostic:

- clearing the tilemap in a contact handler
- moving a sprite in a wall handler, or creating a projectile in a handler, when a
  tile handler that could apply to it can wait
- scaling a sprite in a wall handler, or the overlapping sprite in its own tile
  handler, where PXT calls the handler again until the stack overflows
- using a local variable of the outer handler in a nested one
- waits in `sprites.onDestroyed` and `sprites.onCreated` handlers
- `Tremolo` together with `music.setVolume`
- more than 32 distinct overlap handlers

### Recursion and unused code audit

A procedure can call itself, directly or through others, with parameters, results
and waits. Native stops at the authored line when more than 100 such calls are
nested. PXT reports a stack overflow at a similar depth, but it counts every call
and native counts only those in a recursive cycle.

A program with startup code leaves out the functions, classes, methods and
constant globals that it never uses, as PXT does. Unsupported code there no longer
stops the build. Native still refuses an unknown or repeated name there. PXT also
checks types in unused code and native does not. The known SDK names are in
`sdk-names.json`, which `update-sdk-names.mjs` regenerates from the pinned target.
A library without startup code is still lowered in full.

Programs can also use:

- a local name that is already a top-level one, and a top-level alias of a sprite
- `game.onGameOver`, `controller.setRepeatDefault` and `SpriteFlag.ShowPhysics`
- `music.randomizeSound`, with the sound settings written as literals
- a sprite or tile location in dialog and speech text
- `sprite.data["key"]`, and `image.doubled()`, `doubledX()` and `doubledY()`
- `tiles.placeOnTile` and `placeOnRandomTile` before the sprite exists, which do
  nothing

The audit verified all 1,199 archived input hashes. Native smoke passed
for 621 projects. No prior pass was lost and all 603 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `bluekiwidev/basic-coin-game`
- `Yu-Hayate/Yu-hayates_Mouse`
- `Rolypollys123/snake-clicker`
- `zach-s-app/wooo`
- `mpot05/cookie-clicker-mkc`
- `yandod/singularity`
- `fireninjaro/the-pigeon`
- `MiaomiaoWang0129/mini-mazegame-miaomiao`
- `cycomachead/makecode`
- `billybobpm/deliverypt2`
- `catguy92/platformer`
- `catguy92/dino-run`
- `Gokuei12/YOUCANCOPY`
- `NeverStopTheCoder/enchating-table-extension`
- `25183791/A2dogfetchmania`
- `SarahSidAhmed/space-alien`
- `issue4th/walkways-2`
- `alex-kulcsar/jubilant-couscous`

These forms stay refused with an exact diagnostic:

- a recursive procedure that both waits and returns a value, or that waits and
  registers a handler using its local variables
- more than one `game.onGameOver` handler, one registered inside another function,
  or one in a multiplayer game
- startup code that waits or ends the game before `game.onGameOver`
- a randomized sound kept in a variable

### Score waits and single gaps audit

An `info.onScore` handler can pause, show a dialog or play blocking music. The
script that changed the score waits until the handler returns, as in PXT. Crossed
thresholds run in registration order, and a second handler for the same threshold
replaces the first in place.

Programs can also use:

- `pauseUntil` in procedures that a handler calls, `game.waitAnyButton`, and a call
  that waits as the argument of another call
- `scene.createRenderable`, and locals, loops and built text in paint callbacks
- `sprite.onDestroyed` for one sprite
- class references that start as `null` or are tested as a condition
- `effects.ParticleEffect` and optional `tiles.Location` parameters
- an animation interval from any number
- `assets.tilemap` names, and an invalid packed image that is never used
- editor melody notes with an octave, and song notes with a velocity
- an emoji in dialog text, which takes the blank space that PXT leaves
- `game.stats`, `control.simmessages`, and a namespace parameter with the name of a
  later global
- a Python class that only holds numbers

The audit verified all 1,199 archived input hashes. Native smoke passed
for 637 projects. No prior pass was lost and all 621 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `Lalithprashu/rally-master`
- `DeveloperTryingToCodeLikeOtherOfThem/rotating-sprites-positions`
- `clampert/galga`
- `Kikketer/arcade-testshare`
- `firewolfz5/space-project`
- `llyorshch/jumpy-platformer-base`
- `SzucsKar/treasurehunter`
- `EdwardTheLegend/jumpy-platformer`
- `mrgrindnonstop/bleh---copy`
- `Soon-pyt/Jogoecogrupomelhor`
- `JollyGreenFrogs/make_code_playing-around`
- `JonWoessner/jumpy-platformer`
- `killercraft-thecoder/confusing`
- `wangkekekexili/SpaceShooter`
- `niky19/celsius-to-farenheit`
- `frederkt/flappy`

These forms stay refused with an exact diagnostic:

- waits in `sprites.onDestroyed`, `sprites.onCreated` and `sprite.onDestroyed`
  handlers
- drawing on `screen` outside a paint callback
- a handler registered repeatedly in a loop that uses that loop's local variables
- `assets.image` names from a saved companion file in the older image format

### Nested lists and lifecycle waits audit

`sprites.onDestroyed` and `sprite.onDestroyed` handlers can pause, show a dialog or
play blocking music. A program can still read and change a destroyed sprite while a
variable, list or callback refers to it.

Programs can also use:

- lists of lists, `filter`, `map`, `some` and `every`, and `++` or `+=` on a list
  element
- lists of number tuples. Pinned PXT stops when a program indexes such a tuple
  directly, but native does not
- variables whose type comes from a later assignment
- several declarations in one statement, private enums and sprites in a namespace,
  and a function called where it is written
- procedures that wait and return a Boolean, inside an `if`
- fractional countdowns, `control.millis()`, `control.runInBackground` and player
  score colors
- up to 256 tilemaps
- very large accelerations and frictions, which wrap to 32 bits as in PXT

The audit verified all 1,199 archived input hashes. Native smoke passed
for 648 projects. No prior pass was lost and 636 of the 637 prior
frame-hash sets matched. `Luciano0921/dungeon-proyect` changed and now gives the
same first and last smoke frames as PXT, because a program whose tile handler waits
runs a frame every 20 ms. Pinned offline PXT built each new native pass.

- `pslib-cz/2020p2web-makecode-project-olirezn019`
- `calavia-org/penguins`
- `Noahscratch493/timer`
- `IanOstrom/arkanoid-clone`
- `valgolei/plateforme`
- `jch/monkey-madness--ghouls--ghosts`
- `crazyboy1243/block-craft`
- `RotomReploid/hey-now-here-is-my-song`
- `felixtsu/arcade-reversi`
- `vicstup/randomfall`
- `Devon-Grder/arkanoid-project`

`sellorm/xmas_adventure` now builds and stops on a null sprite when a button is
pressed during its startup pause. Pinned PXT stops there too.

The original Vaisseau now leaves its title and reaches zero health at the same time
as PXT. It was 40 ms early before.

These differ from PXT or stay refused:

- `sprites.onCreated` handlers that wait
- native reports a contact in the first frame, one frame before PXT
- two tiles with the same pixels count as the same tile

### Records and unset class fields audit

An object with a fixed set of fields can be stored in a variable, list, class field
or procedure argument. Its type can be an interface, a type alias or an inline type,
or come from the literal. Two types with the same fields can stand for each other.

Programs can also use:

- `readonly` and enum class fields, and class fields that hold lists of numbers,
  text, sprites or images
- Sprite, Image, list and class fields that start unset, and class variables that
  start without a value; a program that reads through one before setting it stops,
  as it does in PXT
- a class that is never created, whose constructor is then left out without being
  checked
- calls on the class objects that a method or a list element returns
- lists whose elements are calculated, without a written type
- `uint8` and the other integer type names, `Math.tan`, and `switch` on text
- paint callbacks that change a number or Boolean variable, directly or in a
  procedure, in programs without dialogs
- calculated sizes in `drawRect` and `fillRect`

The audit verified all 1,199 archived input hashes. Native smoke passed
for 654 projects. No prior pass was lost and all 648 prior frame-hash sets
matched. Pinned offline PXT built each new native pass.

- `NeverStopTheCoder/image-letter-extension`
- `Spageetus/arcade-moving-platforms`
- `MrRogersOG/bathroom-trainer`
- `alex-kulcsar/algorithm-demo`
- `alex-kulcsar/football-launcher-demo`
- `mooman/snake`

These forms stay refused with an exact diagnostic:

- a record literal that leaves out a field, unless the field is an optional Sprite
  or Image
- a record used as text, or where the expected type has other fields
- `===` or `!==` with null or undefined, in a program with a reference that can be
  unset
- a constructor parameter that is only `readonly`, which pinned PXT also refuses
- fractions in a list of number lists, or in a number field that starts unset
- objects with a string index, such as `{[key: string]: number}`

### Screen drawing audit

A program can draw to `screen` outside a paint callback: at startup, after a
`pause`, and in `game.onUpdate`, `forever` and button handlers. Most of this drawing
is never visible, because the next frame repaints the screen. It shows when:

- a `game.onUpdate` callback draws and then waits. The display keeps the old picture
  until the next 200 ms refresh, as in PXT.
- `game.over` runs right after drawing. The drawing becomes the ending background.

Programs can also use:

- a function stored in a constant, such as `const step = (by: number) => { … }`, at
  the top level or in a namespace
- a list of plain numbers in a namespace, without a written type
- a check whether a sprite is following another, written with
  `game.currentScene().followingSprites` and `some`
- project tiles read through `assets.image`, when an older MakeCode version saved
  them as images in `tilemap.g.ts`

The audit verified all 1,199 archived input hashes. Native smoke passed
for 657 projects. No prior pass was lost and all 654 prior frame-hash sets
matched. Pinned offline PXT built each new native pass, and each matched
native on all 159 frames of a longer comparison.

- `Mrsiigma/benjamin-netanyahu`
- `calavia-org/quail-hatching`
- `AlexanderEveland-DeWan/capstone-project-for-unit-6-final-project`

These forms stay refused with an exact diagnostic:

- `screen.print` with a font other than the default
- drawing outside a paint callback in a program with an `info` callback that waits
- a paint callback that waits, ends the game or returns a value
- a stored function that startup code can call before its declaration
- an image or tile name that the project does not contain; pinned PXT reads it
  as null, and three corpus projects stop at startup for that reason
- procedures added to an SDK namespace such as `Math` or `sprites`

### Compiled backend audit

Two changes landed together: locked extension packages with stored sounds, and the
compiled backend for projects that the source lowerer refuses.

The audit verified all 1,199 archived input hashes. Native smoke passed for 840
projects: 673 through the source lowerer and 167 through the compiled backend. No
prior pass was lost and all 657 prior frame-hash sets matched. 295 projects are empty
programs, which do not count as passes. 64 still fail: 36 in lowering, 9 while the
project is read and 19 at run time. Nearly all of the 36 are projects that pinned PXT
rejects as well.

The 183 new passes were also played for 300 frames over six seconds with 10 button
presses, next to pinned offline PXT. A comparison ends where a program calls
`control.reset()`, because the PXT test page does not start again.

Through the compiled backend, 178 of the 183 matched PXT on every compared frame:

- `my-company-my/Patatas` and `Elko-Utopia/boss-rush-v1-0-17` differ in the first
  frame only.
- `clampert/create-a-music-player` crashes the PXT test page, so there is no comparison.
- `Ferni-45/github-repository` stops in PXT after one frame with a null error.
- The South Hills battleship game stops with the same kind of error in both, after
  100 frames.

16 of the 183 use the source lowerer when built normally. Seven matched on every
compared frame, and `clampert/create-a-music-player` has no comparison. The other
eight have known differences:

- Six show different decimals in the countdown on most frames after it starts:
  five copies of Chase the Pizza and `clampert/time-flies`. The two clocks are a few
  milliseconds apart. Up to eight frames per project also change one frame early or
  late.
- `moniqx4/wakanda-forever` differs in three frames: a dialog closes and its cursor
  blinks one frame apart.
- `WeCodeMakeCode/breathing-circles-good` passes the smoke test, but matched no frame.
  Its opening question appears on the white background that the program just set; PXT
  still shows black there. The program then stops when its instructions open, because
  the source lowerer limits a string to 128 characters.

### Compiled-first audit

Projects now build from PXT's compiled program first, and one rule decides in both
backends whether a project starts anything. The same 1,199 inputs give **831 passes**,
all through the compiled backend. 300 projects are empty programs. 68 fail: 36 in
lowering, 8 while the project is read and 24 at run time.

The count was 840 before. Ten projects no longer pass and one is new
(`teosman/dignagit`, which uses the radio):

- Five start nothing, so they never were programs: `RealTannerVoltage/T-OS`,
  `Quarequin/idx-font`, `Sonicblaston62/Sprite-Walls`,
  `EugeneRedwing8/arcade-sprite-basics` and `RevIsPro/story-game-v1`.
- Five stop on a missing sprite or image, and MakeCode itself stops there with the same
  error. The source lowerer ran past it: `adriens/MakeCodeOPTGame`, `owen972/ahhhhh`,
  `Ferni-45/github-repository`, `catguy92/platformer` and `thomasimmich/cat-jump`.

333 prior frame-hash sets changed, because those projects use the other backend now.
Every pass was therefore compared with pinned offline PXT, over 300 frames with 10
button presses, or until the program restarts:

- 828 match on every compared frame.
- Three have no full comparison: `clampert/create-a-music-player` crashes the PXT test
  page, `ruby168/ruby` loops without a wait, and the South Hills battleship game stops
  with an error in both after 100 matching frames.

The first comparison gave 811, with 17 projects differing in some frames. For 14 of them,
all with songs, the recording was at fault. PXT takes a song's ticks from a Web Worker,
whose timers follow real time and not the paused clock of the test page. Two PXT
recordings of the same program then differ from each other, as they did for 8 of the 9
projects checked.
The `songClock` option of `recordOriginal` runs the simulator's own worker source on the
page's clock. With it, all 17 match. The other three
(`kcoster14-tech/nothing`, `my-company-my/Patatas` and `Elko-Utopia/boss-rush-v1-0-17`)
had differed in the first frame only; that did not happen again, and its cause is not
known. The 811 were not compared again with the option.

`verify-compiled.mjs <output-dir> [project.json ...]` repeats this comparison for given
projects, or for a small authored program that waits for a song.

A compiled build took about 33 seconds instead of 12 to 15 in two timed projects, and
the program is about 1.7 MB instead of 0.5 MB.

### What is left of the 68 failures

Almost all of them also fail in pinned PXT, so they are not gaps in the native compiler:

- All 36 lowering failures are projects PXT refuses to compile.
- All 24 run-time failures also stop in PXT, with the same or an equivalent error. In
  `phatistic/code128-barcode` a list grows for ever: PXT stops with `Invalid array length`,
  the native program runs into the audit's time limit.
- Of the 8 projects that fail while they are read, PXT refuses two (`bomberman-assets` and
  `cassowaryadventure`). Four have inputs that are broken or not available offline.
- The last two ask for one package in two versions. PXT does not always refuse that: the
  package it loaded first stays if one of the two is a `file:` reference, or if both are the
  same repository and the loaded one is not older. The importer now has the same rule
  (`keepsLoadedVersion` in `pxt-runtime.js`) and reads packages in PXT's order, depth first.
  `sargedev/7segment` then builds, runs and matches PXT on 300 frames.
  `eanders-ms/microcode` mixes `file:` packages and is refused by PXT for a missing name,
  `tiles`.

With 7segment the count is 832. That project was run on its own; the other projects have no
version conflict, and the corpus was not run again.

### Demo programs of extensions

MakeCode compiles the `testFiles` of the project it opens together with its `files`, and an
extension usually keeps its demo there. The compiled backend always did the same, but the audit
looked at `files` only when it decided whether a project starts anything. 24 extensions with a
running demo were therefore counted as empty programs.

`hasEntryPoint` in `project.mjs` now reads the test files too, and the same 1,199 inputs give
**854 passes**. 276 projects are empty programs. 69 fail: 36 in lowering, 8 while the project is
read and 25 at run time. No earlier pass was lost and no earlier frame hash changed.

Of the 24, 22 pass, and each matches pinned PXT on all 300 compared frames.
`beeneyn/mkcd-passive-text` stops with the same error in both. `felixtsu/myfighter-dlc-tesla`
needs `cubicbird/fightextension`, which is not among the locked extensions.

The source lowerer reads production files only. It now refuses a project whose test files start
something, instead of building a different program. Test files that hold only comments or
declarations change nothing.

### Long play

The corpus audit compares six seconds with little input. Longer play is compared separately:
each passing project runs for 30 seconds with directions, A and B pressed on a fixed varied
schedule, and all 1,500 frames are compared with pinned PXT.

The first run found four projects that differed. Three shared causes were fixed:

- A garbage collection could free pins, bus devices and property names that were still in use.
- Work done in a promise callback was not counted as part of the timer tick that caused it, so
  a following wait ended one frame late.
- Return frames of calls that were never made stayed in memory. Some projects needed gigabytes.

With the fixes, all 1,058,260 compared frames of the 854 projects match. A second native run
collects garbage after every 256 KB and overwrites freed memory. Its frames equal those of the
normal run. The corpus audit still gives 854 passes, with no changed frame hash.

Eight projects did not play to the end:

- Three stop with the same error in the same frame as in PXT.
- Five ran into the time limit of ten minutes. Four of them match up to there (763 to 1,382
  frames). `amathew4538/carnivalavinrac-carnival-2` was recorded again without its last 20
  seconds, because the page of PXT crashed: its first 480 frames match. After them each new bottle
  overlaps the one before and adds another.

Frames after a restart are not part of these numbers. They were compared separately:

- 230 projects restart in the 30 seconds. All 335,591 compared frames match, 206,905 of them after
  one of 756 restarts. Every compared restart comes in the same frame as in PXT.
- 23 projects restart so often that the comparison stopped after ten lives.
- `ruby168/ruby` runs an endless loop in its fourth life. Its first three lives match (407 frames);
  the 93 frames of the fourth were not compared, because the loop also blocks the page of PXT.

A game that calls `control.reset()` starts again with its saved settings. The probe does the same,
and 40 projects with menus, a second player or a mouse were also played with those inputs: all
57,453 compared frames match, and the three games that restart do so in the same frame as in PXT.

Known limits:

- `jch/monkey-madness--ghouls--ghosts` needs about 42 ms for a frame in the last ten seconds, and
  the budget is 20 ms. Its number of sprites keeps growing, and the time goes to its own
  collision checks.
- `UnsignedArduino/3d-Test` draws 3D in game code and needs about 180 ms for a frame.
- `Mr-R-Smith/github-sample`, `Foxy9898/assets_ed_steve` and `DannyPyPy/the-game` keep adding
  sprites and never remove one, so each frame is slower than the one before. Since 2026-12-27
  they play the 30 seconds in 21 to 33 seconds.

Compiling the most frequent helpers in place everywhere (`always_inline`) made these games 6 to 17%
faster, but building took 20 to 80% longer. It did not bring any of them within the budget, so it was
not kept.

### Speed of compiled programs, 2026-12-27

The unchanged corpus gives **856 passes**, 270 empty programs and 73 failures: 36 in lowering, 29 at
runtime and 8 while the project is read. No earlier pass or frame changed. All 1,060,166 compared
frames of 30 seconds of play equal pinned PXT. Two programs do not finish that in 10 minutes:
`UnsignedArduino/3d-Test`, whose 688 frames are equal, and `amathew4538/carnivalavinrac-carnival-2`,
on which PXT's page crashes too. All programs together took 2,862 seconds, before this change 4,837,
compiled without optimization on shared machines.

## Packed image literals and procedure parameters

`image.ofBuffer(hex…)` accepts literal packed Arcade artwork. The Linux
compiler reads legacy `E1` and `E4` headers and current `87` headers
for 1-bit and 4-bit art through the same column decoder as gallery assets.
Palette index zero is transparent. Partial bytes and column padding never
become pixels. Use contiguous byte pairs for legacy headers. Current headers
also accept spaces and dots between byte pairs. The compiler reports the
authored location for malformed literals, unsupported headers, incorrect
payload sizes, or images larger than the consuming API allows. The
result follows the existing read-only image constant rules. Call
`.clone()` before editing its pixels.

A typed procedure parameter can share a global variable's name. Reads,
writes and nested blocks in the procedure use the parameter's own
binding. The caller retains the global value. Duplicate parameter names
still report an error at the second declaration.

The replay compares packed images, transparency, clone edits and
repeated procedure calls against the pinned MakeCode Arcade simulator.

```sh
node scripts/probes/arcade-linux-aot/verify-packed-images-and-scope.mjs /tmp/brickwright-arcade-aot-packed-scope
```

## Live tile and wall edits

Pass a stored location or `tiles.getTileLocation(column, row)` to `tiles.setTileAt`,
`tiles.setWallAt`, `tiles.tileAtLocationEquals`, and
`tiles.tileAtLocationIsWall`. Use a literal `img` or a named image constant for image edits and
comparisons. Arcade matches images by dimensions and pixel content. Each
declared map retains its edited cells, walls and tileset when another map
becomes active. Image and collision state can be edited independently.

The [fixture](../scripts/probes/arcade-linux-aot/tile-edit-game.ts) blocks the
player at a closed gate, changes the image and removes the wall, then passes
through the gate. It also checks map switches, a wall added to an initially
empty mask, and out-of-map queries. The native stress replay fills all 256
tile slots and checks the boundary and reuse of a registered image.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-tile-edits tileEdits
```

Schedule tile writes outside synchronous wall-hit callbacks, where collision
processing is still in progress.


## Camera shake

Call `scene.cameraShake(amplitude, duration)` with an integer pixel
amplitude and a duration in milliseconds. The defaults are 4 pixels
and 500 milliseconds. A new shake replaces the active one. A
nonpositive amplitude or duration cancels it. The shake applies to
world sprites, the tilemap and parallax layers. Whole literals beyond 32
bits are accepted for both arguments. Screen-relative sprites stay in
place, and physics continues to use the logical camera bounds.

The [fixture](../scripts/probes/arcade-linux-aot/camera-shake-game.ts)
uses a seeded replay to compare exact offsets and pixels with pinned
Arcade through damping, expiry, replacement and cancellation. The
interactive Linux executable seeds the shake stream when it starts.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-camera-shake cameraShake
```


## Stored tile locations

Save a `tiles.Location` in a `let` or `const`, assign it to another
location variable, or pass it to a synchronous procedure. Wall-hit and
tile-overlap callbacks can save the location they receive. Read
`column` and `row` as integers, and check optional locations with
`=== null` or `!== null`.

A stored location keeps its column and row across a map switch. Tile
queries, edits and sprite placement use those coordinates on the current
map. Before any tilemap is installed, `tiles.getTileLocation` returns
`null`. Queries on a null location return false and edits or placement
have no effect. Reading a field of a null location stops with a source
line diagnostic.

The [fixture](../scripts/probes/arcade-linux-aot/stored-tile-locations-game.ts)
saves a pickup location, switches to a map with a smaller tile size, and
uses the stored value to edit and place a sprite on the new map.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-stored-tile-locations storedLocations
```


## Tile overlap events

Register up to 16 synchronous `scene.onOverlapTile(kind, image, handler)`
callbacks. Each receives whichever live sprite of the registered kind
touches the matching tile. Use a literal or named image for the tile. The
handler can read `location.column` and `location.row` and pass the location
directly to tile queries and edits. The host selects handlers for a
location before invoking them in registration order. Replacing the tile
during the first handler leaves the rest of that contact's handlers
selected and prevents another pickup from the old tile. Schedule sprite
movement, destruction and map changes outside this callback.

The [fixture](../scripts/probes/arcade-linux-aot/tile-contact-game.ts)
collects two coins while moving. It restores a coin under a stationary
sprite, verifies that `GhostThroughTiles` suppresses contact, then collects
it when the flag clears. `GhostThroughWalls` lets the sprite collect a tile
behind a wall. The score marker confirms the contact effects before drawing.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-tile-contact tileContact
```

The [registration fixture](../scripts/probes/arcade-linux-aot/tile-registrations-game.ts)
checks two players collecting different coins, another sprite kind
triggering its own handler, two handlers seeing the same contact after an
edit, and a ghosted sprite leaving a coin in place.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-tile-registrations tileRegistrations
```


## Walls and hit callbacks

The [wall fixture](../scripts/probes/arcade-linux-aot/wall-game.ts) moves a
sprite with a transparent border into a wall. Movement uses the opaque
bounds. As in pinned Arcade, authored moves that round to at most four
pixels per axis check the leading edge for a wall. A larger position change
checks and resolves clipping at its destination. It can cross walls
between those positions. Map edges are solid.

Set `SpriteFlag.GhostThroughWalls` to let a sprite pass walls. This flag
is independent of sprite-to-sprite overlap. Register up to 16 synchronous
`scene.onHitWall` handlers. Each receives the sprite of the registered
kind that hit the wall and a location with integer `column` and `row`
fields. Handlers for a hit run in registration order. A handler can read
the pre-impact velocity, apply visual effects, or destroy the sprite.
Destroying it ends later contacts while leaving the remaining handlers for
the current hit eligible. Movement and map changes happen outside the
callback. Touching several cells with the same tile index gives one hit
for that tile index on the checked axis.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-walls walls
```

The [wall registration fixture](../scripts/probes/arcade-linux-aot/wall-registrations-game.ts)
checks separate impacts by sprites of the same kind, handler order,
callback effects after destruction, and a sprite that ghosts through
the same wall.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-wall-registrations wallRegistrations
```

Ten frames compare blocked movement, hit colors, ghosting, and large jumps
with pinned PXT. Another three frames check deduplication by tile index,
callback order and the wall at the map edge.

Installable platform packages remain roadmap work.


## Controller edges and held state

The [controller fixture](../scripts/probes/arcade-linux-aot/controller-game.ts)
uses all six buttons. Up and B register release callbacks, and B moves the
sprite a different distance when Up is held. The fixture checks released
state from the B release handler. Idle time, a repeated down edge and an
unmatched up edge leave the sprite in place.

```sh
node scripts/probes/arcade-linux-aot/verify.mjs /tmp/brickwright-arcade-aot-controller controller
```

The verifier compares Linux SDL frames and sprite poses with pinned PXT and
checks the expected positions from the authored handlers. Unsupported
controller events, duplicate registrations and invalid replay buttons produce
diagnostics.

The Linux runner accepts up to four SDL-mapped gamepads. The first
available slot takes a newly connected gamepad. Connected gamepads retain
their slots when another is unplugged. Use the directional pad or left
stick and the A and B face buttons. The stick sends digital directions
with separate press and release thresholds. The keyboard shares Player
1's slot. Releasing one input source keeps a button pressed if another
source still holds it. Losing window focus clears keyboard state.

`controller.player1` through `controller.player4` support button reads,
Pressed and Released handlers, connection callbacks, and sprite control
with `moveSprite` and `stopControllingSprite`. Named buttons also support
Repeated handlers with the pinned MakeCode defaults of 500 ms delay and
30 ms interval. Each player's controls time repeats independently. The
repeat replay covers a short tap, staged holds, release, and re-press
through the named-button and `onButtonEvent` entry points. Simultaneous
repeats notify `anyButton` before running the named callbacks. Custom
repeat timings remain outside the native profile. Multiple players can steer
the same sprite in player order. Player 1 dismisses shared dialogs. Any
player can request a restart from the result panel.

The headless verifier runs SDL virtual gamepads through the same input
handler as physical devices. Use `pad:` or `pad1:` for Player 1, and
`pad2:` through `pad4:` for other players. Commands such as
`pad3:+right@20`, `pad3:x=18000@20` and `pad3:disconnect` exercise
button edges, analog axes and hotplug.

```sh
node scripts/probes/arcade-linux-aot/verify-player-controllers.mjs /tmp/arcade-linux-player-controls-proof
node scripts/probes/arcade-linux-aot/verify-controller-repeats.mjs /tmp/arcade-controller-repeat-proof
```
