# MakeCode Arcade compilation completeness

Use the MC lanes in [PLAN.md](../PLAN.md) and claim only the active lane or file
envelope through [the lane protocol](../LANES.md). Read the current
[capability roadmap](../docs/ARCADE-LINUX-AOT-PROBE.md#next-linux-arcade-capabilities)
for the previous decisions and outstanding semantic details.

## Baseline and inputs

The nested lists batch follows `b2ee2c39`. In its audit, 648 of 1,199 original
cycle112 Arcade projects passed the Linux native smoke schedule. The other results
were 181 lowering failures, 154 project or dependency failures, 207 empty programs,
and 9 runtime failures. All project hashes and 636 of the 637 prior native frame-hash
sets matched. The other set, `Luciano0921/dungeon-proyect`, now agrees with pinned PXT.
The eleven new successes built with the pinned offline PXT compiler. The previous
baseline was 637 at `b2ee2c398097250cfc412ece1703f7dbcc99afd4` (PR #2993). All nine
runtime failures also stop with a null reference in pinned PXT.

Native reports a contact in a frame where no time has passed, one frame before PXT.
No claim covers this yet.

- Corpus input is the staged cycle112 `corpus.jsonl` with its neighboring
  `projects/*/files.json` tree. Use the existing VPS staging tree at
  `/tmp/bw-arcade-cycle112-7eff4a4`. Its manifest SHA-256 is
  `3f8cfaa82fa56daa34989d560de7d32309322e4a4c995a54d0d0dedfae2e22b5`.
  A readable copy of the exact manifest can sit beside it. The auditor resolves
  project paths relative to the manifest and checks the sorted file-map hash
  against each manifest entry.
- Use `current.json` and `SHA256SUMS` from the last verified run under
  `/mnt/storage/brickwright-corpora/native-linux-audit/2026-12-24-arcade-nested-lists`.
  If storage is unavailable, wait for the mount or regenerate the baseline at
  the merged commit above in an isolated checkout with the same corpus and pins.
  Record where the baseline came from.
- Use the checkout's pinned PXT compiler, static Arcade simulator and checked-in
  project adapters. Keep TypeScript and active Python project handling, entry
  points, companion assets, declared dependencies, and extension versions in
  the audited input. Report source, build, and runtime limits separately.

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
3. Run a lowering screen for fast triage or run the default command for native
   build and smoke results. The screen does not compile or execute an ELF.
   Match the mode, manifest and input schedule when comparing reports.

   ```bash
   probe=scripts/probes/arcade-linux-aot
   # Set manifest, out, and baseline to paths on the VPS before running.
   export BW_ARCADE_PROBE_SDL_PREFIX=/tmp/bw-arcade-controller-sdl
   export BW_PXT_CLOCK_BROWSER_EXECUTABLE=/opt/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell
   node "$probe/audit-corpus.mjs" "$manifest" "$out/screen.json" --screen
   nice -n 8 node "$probe/audit-corpus.mjs" "$manifest" "$out/current.json" >"$out/audit.log" 2>&1
   node "$probe/compare-corpus.mjs" "$baseline" "$out/current.json" "$out/delta.json"
   jq '{count, manifestSha256, commands, hashMismatches, native}' "$out/current.json"
   jq '{newPasses, lostPasses, changedFrames}' "$out/delta.json"
   ```

   The native runner compiles a shared SDL host once, lowers each project,
   launches the candidate with dummy SDL video/audio, and hashes six frames
   from the fixed startup/right/A/left/B/wait schedule. Each project has its
   own build directory, which the runner removes after sampling.
4. For each new native pass, compile its unchanged file map with
   `compile('arcade', files)` from `scripts/lib/pxt-node.mjs`. Write the project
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
