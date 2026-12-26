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
