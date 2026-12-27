# MakeCode Arcade compilation completeness

Use the MC lanes in [PLAN.md](../PLAN.md) and claim only the active lane or file
envelope through [the lane protocol](../LANES.md). Read the current
[capability roadmap](../docs/ARCADE-LINUX-AOT-PROBE.md#next-linux-arcade-capabilities)
for the previous decisions and outstanding semantic details.

## Baseline and inputs

The [extension demo audit](../docs/ARCADE-LINUX-AOT-PROBE.md#demo-programs-of-extensions)
at `afe5327ef7e3` (#3017) recorded 854 smoke passes among 1,199 archived
projects. A further 25 linked but failed during execution. This establishes
at least 879 Linux builds. The audit skipped 276 projects as empty and
reported 36 lowering failures and eight project failures.

The dependency startup check uses the files selected by pinned PXT. It looks
for direct, top-level Arcade event registrations in GitHub packages, including
transitive packages. It ignores asset packs, generated files, library namespaces
and uncalled functions. Indirect registrations can still escape this check.
Use the build-only audit to cover all inputs regardless of startup.

In a focused follow-up, all 1,199 file maps matched the manifest. Of the 276
skipped projects, 27 declared GitHub dependencies. Six contained game handlers.
All six linked. Two passed the smoke schedule. `EzequielGaribotto/zomb` matched
all 300 simulator frames, and `ARandomJuyOnGitHub/PHANTOMS-Personal` stopped
on a missing sprite image in both engines during longer play. The other four
also stopped in both engines. These are targeted results. Keep the last full
report as the comparison baseline until the next complete run.

Native reports a contact in a frame where no time has passed, one frame before PXT.
No claim covers this yet.

- Corpus input is the staged cycle112 `corpus.jsonl` with its neighboring
  `projects/*/files.json` tree. Use the existing VPS staging tree at
  `/tmp/bw-arcade-cycle112-7eff4a4`. Its manifest SHA-256 is
  `3f8cfaa82fa56daa34989d560de7d32309322e4a4c995a54d0d0dedfae2e22b5`.
  A readable copy of the exact manifest can sit beside it. The auditor resolves
  project paths relative to the manifest and checks the sorted file-map hash
  against each manifest entry.
- Use the archived demo audit's `out/current.json` and verify it against
  `SHA256SUMS`. Its SHA-256 is
  `05183f7cf23666f50b0071cb43609b76ede1f753928065dfba645ace36168222`.
  Alternatively regenerate the baseline at the merged commit above in an
  isolated checkout with the same corpus and pins. Record its origin.
- Use the checkout's pinned PXT compiler, static Arcade simulator and checked-in
  project adapters. Keep TypeScript and active Python project handling, entry
  points, companion assets, declared dependencies, and extension versions in
  the audited input. Report source, build, and runtime limits separately.

## Review the standalone program set

Use a separate manifest for the question “can Linux run this program?”
Keep the original audit, including extension demos and all failures. The
filter consumes a reviewed JSONL file. It never uses a Linux result to
decide membership.

```bash
probe=scripts/probes/arcade-linux-aot
node "$probe/filter-corpus.mjs" "$manifest" "$review" "$out/programs"
node "$probe/audit-corpus.mjs" "$out/programs/corpus.jsonl" "$out/programs.json" --backend=compiled
```

Use a new directory. Each review line has four fields, with the original
`filesPath` and `filesSha256` in `file` and `sha256`. For example,

```json
{"file":"projects/example/files.json","sha256":"<64 lowercase hex digits>","reason":"pxt-compile","evidence":"Pinned PXT, main.ts line 9, unknown identifier"}
```

| Reason | Evidence to review |
| --- | --- |
| `template` | Blank or starter project. Check active Python, test files and imported game startup first. |
| `library` | Reusable package or asset collection. Keep extension demos as separate build and replay tests. |
| `pxt-compile` | Pinned MakeCode rejects the unchanged project or its input format. Resolve missing dependencies before attributing an error to the project. |
| `pxt-runtime` | MakeCode's own simulator encounters a program error. Record the error and input schedule. A browser crash or timeout is inconclusive. |
| `arcade` | A project with no target has verified Arcade startup. Set the target in the derived manifest and keep the original file map. |

Review the evidence itself before using this tool. It verifies identities
and requires a reason and evidence for each decision. It does not interpret
error text. Unreviewed Arcade projects stay in, including native failures.
An unclassified row needs an explicit decision. Changed file maps, duplicate
paths, stale decisions and paths outside the source tree stop the run.

The output includes the review, input and output hashes in `summary.json`,
and byte-for-byte copies of the retained file maps. Keep the review and
project files with the private corpus. Compare later Linux reports against
the same selection. If a project changes or a reference error is fixed,
review it again and record a new baseline.

### Cycle 112 review

The full manifest contains 1,202 archives. The historical Arcade filter
selected 1,199. All three other archives have controller handlers and
Arcade game code. With their exact dependency references locked, all three
linked. Two passed smoke and each matched all 300 simulator frames.
The third stopped on a null sprite on the first
right press, also reproduced in MakeCode. A fourth new lock lets a previously
blocked extension demo run. Its 300 compared frames match the simulator.
The lock stores hashes and metadata. Two of these dependencies have no
established redistribution licence.

The review kept 758 standalone programs. The other 444 have one reason
each. A confirmed MakeCode failure takes precedence over a library or
template designation.

| Review result | Archives |
| --- | ---: |
| Standalone program | 758 |
| Template or empty project | 176 |
| Library, extension demo or asset collection | 192 |
| MakeCode input or compiler error | 42 |
| MakeCode simulator program error | 34 |

All 758 retained file maps match the original bytes. Linux build and smoke
evidence covers 755 from the archived full audit, one from the imported
game follow-up and two from this review. These are combined results from
three runs. Four retained programs reached a time limit in earlier long
replays. The smoke count does not establish full gameplay parity.

The derived manifest SHA-256 is
`73146858c240cb87cf19e6f46519fa4ead3a74f5bb6f4ae3d37665e7a8410159`.
The corresponding review SHA-256 is
`78e34c01bb50d9fdd6f06a87d16572db9b276cb7d5a985e9a61364942f4a2153`.

### Additional games and physics examples

Keep the cycle 112 manifest stable. We checked 21 more public GitHub
projects at their recorded commits and 32 examples from Microsoft's
[Arcade documentation](https://github.com/microsoft/pxt-arcade/tree/8ae4f42df2b2f4a0472b0da04c3cdcd3438dbb02/docs).
The latter came from `blocks-games`, `javascript-games` and `physics-tests`.
We kept the source fences, package declarations and tutorial assets,
including all three separate examples in the tile collision test. Two
further examples duplicated existing source and were set aside.

| Input | File maps | Linux links | Linux smoke | Added to standalone set |
| --- | ---: | ---: | ---: | ---: |
| GitHub projects | 21 | 18 | 16 | 14 |
| Microsoft game examples | 19 | 19 | 19 | 19 |
| Microsoft physics tests | 13 | 13 | 13 | 0 |

All 53 file hashes matched. The compiled backend used the pinned offline
compiler, Clang and the standard six-frame smoke schedule. The three
compiler rejections also occurred in MakeCode. Its simulator reproduced
both startup failures at sample zero (panic 911 and an uninitialized
array). One empty splash and one extension demo passed smoke. Keep those
as controls and the 13 physics tests as a separate suite.

The expanded standalone manifest retains the previous 758 entries in order
and appends 33. All 791 have recorded smoke passes across the audits. This
is a combined count. A single smoke run covers only startup and brief input.
The expanded manifest SHA-256 is
`57fbdb66a22c12ae07c081b8c794be0c94ff836cc9775e6a68289c59b649d2ec`.
The six additional extension pins record commits and hashes for 38 files.
No previous pin moved. The redistribution licence for `pxt-countup`
is undetermined. The lock contains no extension source.

The updated compiled runtime was replayed against the pinned simulator
for six seconds of scheduled input at 50 Hz on all 33 additions and 13
physics examples. All 9,282 comparable game frames and all 3,900 physics
frames matched in RGB. Four games had no simulator image for their first
14 samples. Six requested a restart, at the same simulated millisecond in
both engines. Comparisons stop before the restart frame. The 56 undrawn
samples and 562 samples at or after restart are outside the RGB count.

### Slow scene replays

When a scene appends a sprite every update, the SDK can compare every pair
each time even if no sprite moves in the draw order. The compiled runtime
checks for an already ordered list only for the pinned sort, comparator
and plain layer getter. It accounts for their skipped scheduler steps.
An inversion, unknown getter, invalid key or pending yield keeps the
original loop. Short arrays store their first allocation with the array
itself to reduce allocation work for small matrices.

We revisited the four earlier 600-second native timeouts with the same
input sequence at 50 samples per second. Three unchanged games finished.
Their 4,500 RGB frames matched pinned MakeCode. The two sprite-heavy
programs also matched all 3,000 frames with collection every 256 KiB and
freed storage overwritten. The 3D example showed 1,500 distinct frames.
The timing evidence covers replay completion on the test host only.

The fourth game still has an unresolved bottle-stacking route. The earlier
MakeCode browser crashed during that run. Its first 480 frames now match
in a bounded comparison. Changing just the first right press and release
to left selects a different minigame. That route and an idle run each
match all 1,500 frames. Neither counts as a pass on the original sequence.

## Run the audit

1. Fetch current `main`, read open PRs and claims that touch your path envelope,
   and record the clean baseline and candidate SHAs. Create an isolated working
   branch, link existing dependencies and prepare the integrated Scratch GUI
   library and pinned MakeCode assets. An integration-prerequisite error
   invalidates the run. Resolve it before counting projects.
2. On the VPS check `uptime`, `free -h` and `df -h`. Reuse the installed Linux
   SDL2 prefix and existing headless Chromium. Use one low-priority worker for the
   full sweep. At sustained high load, start with inspection or a small targeted
   replay and wait before another heavy job. Keep scratch outside the checkout.
   The full sweep can also run on an offline CPU worker that carries the pinned
   toolchain, sources and corpus. First reproduce a few known project reports
   there, and reject any report with an `ENOENT` diagnostic. A missing input file
   otherwise looks like a lost pass.
3. Choose the audit that answers the question. The default counts smoke
   passes and reports `nativeBuilds` for every linked program, including
   runtime failures. Only compare smoke reports with the same manifest and
   input schedule. Run the other modes separately as needed.

   | Option | Evidence |
   | --- | --- |
   | `--screen` | Legacy source lowering, without a native build |
   | `--screen --backend=compiled` | Pinned PXT and translation to C for every input, including libraries |
   | `--build-only` | Compile and link each input through the compiled backend, without execution or source fallback. Count `build-passed` separately from smoke passes. |

   ```bash
   probe=scripts/probes/arcade-linux-aot
   # Set manifest, out, and baseline to paths on the VPS before running.
   export BW_ARCADE_PROBE_SDL_PREFIX=/tmp/bw-arcade-controller-sdl
   export BW_PXT_CLOCK_BROWSER_EXECUTABLE=/opt/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell
   nice -n 8 node "$probe/audit-corpus.mjs" "$manifest" "$out/current.json" >"$out/audit.log" 2>&1
   node "$probe/compare-corpus.mjs" "$baseline" "$out/current.json" "$out/delta.json"
   jq '{count, manifestSha256, commands, hashMismatches, nativeBuilds, native}' "$out/current.json"
   jq '{newPasses, lostPasses, changedFrames}' "$out/delta.json"
   ```

   The native runner compiles a shared SDL host once, lowers each project,
   launches the candidate with dummy SDL video/audio, and hashes six frames
   from the fixed startup/right/A/left/B/wait schedule. Each project has its
   own build directory, which the runner removes after sampling.
4. For each new native pass, compile its unchanged file map with
   `compile('arcade', files, lockedExtensionOptions)` from `scripts/lib/pxt-node.mjs`
   with the offline options from the probe's `extensions.mjs`. Write the project
   path, input hash, success, diagnostics and `netAttempts` into a receipt.
   Require success and zero network attempts. Alternatively use
   `audit-corpus.mjs <subset.jsonl> <report.json> --pxt-passing` on a small
   manifest beside the original manifest. The `--pxt` mode also tries PXT for
   native failures. Save it for targeted source and dependency classification.
5. Check every lost pass or changed frame against the baseline. Restore prior
   behavior or provide a pinned-PXT replay explaining an intentional correction.
   Reject a comparison with missing inputs, different manifest or schedule, or
   failed integration. Archive both report and delta with the candidate SHA,
   pinned tool inputs, test commands, focused replay receipts and SHA256SUMS.
   Keep the evidence and remove only the owned temporary builds or worktrees.

## From a first blocker to a shipped route

**MC-AUDIT.** Rank the first diagnostic per unchanged project. Separate invalid
or incomplete archives, non-runnable libraries, missing or unsupported pinned
dependencies, unsupported compiler features, compiler crashes, and runtime
mismatches. A project can move from one blocker to another. Record the new
blocker and preserve that progress without counting a smoke pass.

**MC-LOWER.** Take one shared diagnostic family plus one or two original projects.
Compare against pinned PXT before admitting the behavior. Preserve source
location and left-to-right evaluation, object lifetimes, scene ownership and
failure behavior where applicable. When otherwise blocked by project intake,
qualify the exact SDK version or asset shape with its license and matching
runtime companions. Never repair an archived project to increase the smoke
count. Authored harnesses and named asset variants provide separate evidence.

**MC-WALL.** Start with `verify-wall-melody.mjs`,
`verify-wall-velocity-assignment.mjs` and the pending wall lane in the capability
roadmap. Implement a continuation that retains sprite generation, collision
axis, remaining handlers and the post-contact life check. Prove the stopped
physics, independently running fibers, audio completion, last-life transition
and first resumed frame. Preserve the prior default bounce, active velocity,
mapless and nonblocking paths.

**MC-GAME.** Run `verify-vaisseau-lifecycle.mjs` with the original archive. Native
reaches the title exit, zero health and the loss at the same absolute times as PXT.
Next, exercise the original Hyper Spaceship zero handler. Preserve `verify-bored-gameplay.mjs` for the unchanged
Crossy Road and Geometry Dash paths and its separate `--completion` goal-tile
variant. A smoke pass alone establishes no full-route parity.

**MC-PACKAGE.** Follow the existing editor and CLI package entry points and the
native app roadmap. Exercise launch, input, visible output and exit on clean
Linux targets. Track package and architecture evidence separately from corpus
counts. Add a hosted job only if the existing required qualification calls for
it. Batch changes into one PR, keep green-only merging, and avoid duplicate CI
dispatches.

For a runtime or lowering change run the relevant focused unit and replay
scripts, then the full corpus gate. The previous integrated test command used
`node --test --test-concurrency=1` with
`test/arcade-linux-aot-probe.test.mjs`,
`test/arcade-linux-aot-makecode.test.mjs`,
`test/makecode-extensions.test.mjs`, and the sprite-list-results,
inventory-kind-index, sprite-timeouts and legacy-fixed-tiles Arcade tests.
Compare exact RGB, sprite identities or poses, input edges, and audio or event
timelines as appropriate for the affected behavior.
