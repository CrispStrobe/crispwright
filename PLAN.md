# CrispWright plan

Rules for this file (read before editing):

- PLAN.md holds open, scoped tasks only. Every task ends with *Done when:* and a
  checkable condition. No status narration, no "what landed", no tasks marked done.
- When a task is done, delete it here and add it to [HISTORY.md](HISTORY.md) under
  its date (`## YYYY-MM-DD`) with PR and commit links, in the same commit.
- Context, evidence, commands and design go in `notes/<lane>.md`, linked from the
  lane heading. Keep each lane block to a few tasks of one or two lines each.
- Read only your lane. Claims and ownership stay in [LANES.md](LANES.md) and `lanes/`.
- "(verify whether done)" means the source text was unclear: check first, then
  either delete the task (and record it in HISTORY.md) or do it.

## Owner decisions

Each is recorded in the linked notes once decided; agents do not decide these.

- Code matrix: Linux-only `i80386-hdd-gui-actual`/`i80386-freedos-interaction-fixture`; Tauri audit vs cargo lock; media for PDP-11 V7, G-Pascal, CPC 6128, pico-usb; steam-train hiss flicker ([notes](notes/code-matrix-wiring-gate.md)).
- CI: required status checks for main (T11); fanning browser gates out beyond the two shards ([notes](notes/ci-deploy.md)).
- Circuits: the next circuit priority from the candidates ([notes](notes/circuits.md)); a lane claim follows.
- Academy: authoring format and content license, EDU-0 (record in docs/ACADEMY-PLAN.md before any course asset ships).
- Milestone 0: labelled non-defects D13, D22, D30 and `75-battery-tester` ([notes](notes/milestone-0-correctness.md)).
- Debugger: the 8051 checkpoint ABI and the W65C02 cycle provider, JSMoo ([notes](notes/hardware-debugger.md)).
- GUI layout: `FIT` width vs the `m` share when restoring the collapsed stage strip; if FIT, `npm run probe:layout -- --report` shows it ([notes](notes/gui-layout.md)).
- Milestones: whether to ask for `SingleStepTests/680x0` permission ([notes](notes/product-milestones.md)).

## Code example matrix and wiring gate — [notes](notes/code-matrix-wiring-gate.md), [route plan](docs/CODE-ROUTE-REGRESSION-PLAN.md)

- Work the 27 failing full-matrix rows (337 cases; largest: 153 SPIKE `.ldr` models, Electron gallery on other profiles). Heavy runs on Colab CPU, stopped afterwards.
  *Done when:* each row is fixed or carries a written decision.

## Main green, CI and deploy — [notes](notes/ci-deploy.md)

- Handoff T4–T8 (docs/HANDOFF-2026-12-11-MAIN-GREEN.md): P21 blocking again, new circuit not inheriting the previous clock, device reset audit, census drift, Robot Lab speed wait.
  *Done when:* each meets its definition of done in the handoff doc.
- Merge cw-board #979 (branch `ci/stc-corpora`): CI checks out `stc12c5a60s2-lab` and sb3-creator's STC15 benches at pins, so 55 example and 135 bench checks run instead of skipping. Head `Census: stc-examples row…` fixes the one red (oracle census row); its CI run 52004344597 was queued 2026-12-26. Cancel its advisory workflows, keep `CI`. [audit](notes/ci-deploy.md#cross-repo-gate-audit-2026-12-26)
  *Done when:* #979 is merged after its own green `test` job, and the audit table marks cw-board's example suites as option (a).
- sb3-creator #333 merged on a source-only run: its shard jobs (where `test/ctarget.test.mjs` runs) were skipped. Two failures seen locally on a sparse checkout ("generateBASIC: non-6502 devices emit REM stubs with a warning"; "gate integrity: a suite cannot skip itself into silence", sub-test 9) are unexplained.
  *Done when:* one sb3-creator main run with the lint/test shards is green, or each of the two failures is fixed or filed with its cause.
- sb3-creator's runtime registry has no Python/JS export mapping for 17 stc12 blocks (chiptemp, seg_* ×4, led_on/off/set/only, matrix_* ×8). Export behaviour was not measured.
  *Done when:* each block exports to Python and JS with a test, or the export refuses it by name with a test.

## Reusable emulator packages — [notes](notes/reusable-emulators.md), [plan](docs/REUSABLE-EMULATORS.md)

- EMBED-11 — Extract a [portable emulator supplier](docs/REUSABLE-EMULATORS.md#repository-split) in stages.
  Start with the three CPU cores, shared CLI and browser player. Keep one
  canonical implementation and use MPL-2.0 for new first-party files.
  Compare an independent wrapper and CrispWright on the same verified tarball.
  Admit the functional PC next. Keep wired buses in cw-board until a real
  circuit consumer passes disconnection, wait-state and timing tests.
  *Done when* both consumers pass from a clean install, releases carry
  source and notices, and the previous pin restores the previous behavior.
- EMBED-0: inventory file provenance, supplier ownership and media terms; define versioned CPU and machine APIs.
  *Done when:* the inventory and API boundaries are recorded in docs/REUSABLE-EMULATORS.md.
- EMBED-1/2: a reusable 6502/65C02 package, then Z80 with CP/M and Spectrum profiles separate from the CPU.
  *Done when:* an external CLI and one CrispWright consumer pass against the same artifact.
- EMBED-3/4: standalone x86 PC runner on the shared worker; then CARDIAC, CP1, Microtronic, circuit simulation, RV32.
  *Done when:* each package meets its release criteria in docs/REUSABLE-EMULATORS.md, after the license audit.
- EMBED-5: versioned ESM/TypeScript API, CLI and browser worker; W65C02 and NMOS 6502 first, then Z80.
  *Done when:* an external consumer and CrispWright use the same release and pass the same fixture.
- EMBED-6/7: standalone Node/V8 and Deno binaries on macOS, Linux, Windows; then measure Bun and QuickJS on the same fixtures.
  *Done when:* the runtime choice is backed by guest parity, size, startup, throughput and clean-target runs.
- EMBED-8: Porffor native AOT of the unchanged 6502 and Z80 cores.
  *Done when:* the generated C is reproducible and matches the reference CPU and bus traces on every advertised target.
- EMBED-9: embeddable browser player and Tauri installers; other desktop architectures and mobile separately.
  *Done when:* one session API drives standalone and CrispWright surfaces and each installer passes signed clean-machine checks.
- EMBED-10: repeat x86 timing comparisons on a quiet host and add TOPBENCH and Whetstone before changing the default runtime.
  *Done when:* repeated FreeDOS, TOPBENCH and Whetstone runs agree on guest outcomes with valid baseline and candidate comparisons.

## Game Boy integration — [notes](notes/game-boy-integration.md), [emulator packaging](docs/REUSABLE-EMULATORS.md)

- GB-1: qualify a pinned DMG core in reusable native and WASM packages, with fast startup and audited replacement firmware.
  *Done when:* the same authored ROM has matching native and WASM receipts for both documented boot modes and the artifact manifest has complete provenance.
- GB-2: wire cartridge loading, Controller widgets and the machine debugger for DMG.
  *Done when:* Media Lab and local cartridges load, play, hit a breakpoint, step, stop and switch cleanly in headless Chromium and one desktop package.
- GB-3: qualify a named CGB revision and its DMG compatibility mode with Mooneye and Acid2.
  *Done when:* checked-in DMG and CGB model/boot matrices record passing native and WASM receipts for each advertised capability and explicit exclusions.
- GB-4: add RGBDS ASM and GBDK C cartridges, then qualify each generated-C authoring profile separately.
  *Done when:* each advertised route builds an authored ROM and demonstrates display, input and sound in Controller with route-specific regression coverage.
- GB-5: qualify native GBA as a separate ARM/Thumb machine, BIOS and cartridge lane.
  *Done when:* the approved supplier package and independently tested boot modes run an authored ARM/Thumb cartridge in Controller with native and WASM evidence.

## NES cartridge development — [notes](notes/crispnes.md), [roadmap](docs/NES-AMIGA-ROADMAP.md)

- NES-D2: Verify the shared NES Controller and Debugger session in the full CrispWright desktop app. *Done when:* a live Machines launch, dock switch, breakpoint, continued input and Stop work without rebooting or leaking the old session.
- NES-D3: Qualify ca65/ld65 and CrispLLVM NROM builds and wire Code to Run with ROM-bound maps. *Done when:* real assembly and C fixtures run in the emulator, a C edit changes 42 to 48, and live source breakpoints follow the edit and reject an old map.
- NES-D4: Add bounded CrispLib tile, sprite, input and sound services and compile a CrispBASIC cartridge. *Done when:* BASIC matches its reference output in the emulator within RAM and vblank budgets, with tested errors for unsupported features.
- NES-D5: Add an ACK C NROM platform with startup, vectors and cartridge packaging. *Done when:* native and Wasm compiler output runs an edited cartridge through reset and NMI with verified 2A03 code and memory budgets.
- NES-D6: Reuse the Arcade Linux export lowering for a restricted NES target. *Done when:* an original game boots from a cartridge, input updates a sprite and score, and unit and live tests cover source mapping, resource budgets and unsupported operations.

## Commodore 64 engines — [notes](docs/RETRO-MACHINES.md#c64-engine-choices)

- Qualify a pure-JavaScript C64 engine using the admitted open ROM set. *Done when:* the source and dependency licenses are verified, the engine boots open BASIC, runs an original PRG with keyboard/video, and passes a live Controller test.
- Add a CrispC64 run profile to the Code editor. *Done when:* edits run in the selected backend, Controller and Stop follow the active session, and profiles expose disk and source-debugging capabilities only where supported.

## Native graphical applications, NES/Amiga, LLVM/WASM — [notes](notes/native-apps.md)

- NES/Amiga P0 per docs/NES-AMIGA-ROADMAP.md (RETRO-00–04: contracts, core audits, 68000 bare image, MOS pack, Arcade runtime split, debugger adapters), no proprietary ROMs.
  *Done when:* each P0 item meets its gate in that roadmap.
- NA-02: pick the lowering (PXT typed IR vs project model) and prove one graphical AOT app beyond the Arcade TypeScript subset.
  *Done when:* the choice is recorded in docs/NATIVE-APP-COMPILATION-ROADMAP.md and that app runs as a native binary.
- NA-03 to NA-05: compiled semantics, sprite APIs, versioned SDL host, then Linux, macOS, Windows packages per CPU.
  *Done when:* each NA-05 OS/CPU cell has a packaged binary passing its qualification on a clean machine.
- NA-06 to NA-11: Android, iOS and Wasm hosts, CrispBASIC compiled-app SDK, editor/CLI export for non-Arcade sources, corpus and release gates.
  *Done when:* each NA item meets its gate in docs/NATIVE-APP-COMPILATION-ROADMAP.md.
- Build separate browser packages for the Z80 and Xtensa CrispLLVM targets.
  *Done when:* both load in the browser and pass their checks in docs/LLVM-WASM-ROADMAP.md.

## Licensed MakeCode Arcade gallery

The first CrispWright gallery uses the pinned [source and screenshot catalog](docs/ARCADE-GALLERY.md).
Review complete games and their asset and dependency grants before adding them.
Keep Tier B distribution opt-in with its required source and notices.
Adopt the same catalog in CrispEmu once its Arcade launch route is qualified.

## MakeCode Arcade audit and failure census — [runbook](notes/makecode-linux-audit.md)

- MC-AUDIT: reproduce the pinned Linux corpus baseline, group first blockers by stage and capability, and re-audit each qualified batch.
  *Done when:* all 1,199 inputs match their recorded hashes, the comparison identifies every lost pass or changed frame, and pinned offline PXT builds each new native pass.

## MakeCode Arcade compiler and project intake — [runbook](notes/makecode-linux-audit.md)

- MC-LOWER: take the highest-impact valid project blocker, preserve its original source and companions, and add the smallest shared lowering or intake rule that fixes it.
  *Done when:* the unchanged project advances or passes, a pinned-PXT replay proves the admitted semantics, and unsupported neighbors have specific diagnostics.

## MakeCode Arcade native runtime parity — [runbook](notes/makecode-linux-audit.md), [capabilities](docs/ARCADE-LINUX-AOT-PROBE.md#next-linux-arcade-capabilities)

- MC-WALL: resume tile-wall callbacks after blocking music with the active contact and pending HUD transition intact.
  *Done when:* native matches the mapped PXT timing and first resumed frame, and the mapless, nonblocking and direct wall-velocity replays still pass.
- MC-GAME: align Vaisseau title and loss timing and qualify the unchanged Hyper Spaceship zero-health path.
  *Done when:* exact-time pinned-PXT samples agree on scene transitions, status and sprite lifetime, and the Crossy Road and Geometry Dash ending and traffic proofs retain their frame hashes.

## MakeCode Arcade packaged execution — [runbook](notes/makecode-linux-audit.md), [native app roadmap](docs/NATIVE-APP-COMPILATION-ROADMAP.md)

- MC-PACKAGE: qualify one newly admitted route through CrispWright's native export and Linux package entry points on each claimed architecture.
  *Done when:* the packaged artifact launches headlessly, accepts input, renders the expected frames and exits, with the artifact and receipt tied to the tested commit.

## 386 machines — [notes](notes/386-machines.md), [wired tasks](docs/BREADBOARD-ROADMAP.md#bb-pc)

- Wire PIC and PIT register access and timer output, then interrupt acknowledge and bus ownership (W386 milestones).
  *Done when:* those milestones are qualified by lessons running on the edited circuit.
- Compare accelerated wired execution with clock stepping; drive ISA, DOS and protected-mode exercises from the circuit.
  *Done when:* a parity check passes and those lessons use circuit-driven I/O.
- Adopt the cw-board functional PC worker in Machines/Controller; qualify boot, pause, Stop, reset, keyboard, mouse, debugger stops, floppy export.
  *Done when:* the pin includes the worker and each interaction has a passing check.
- Prototype Tiny386 as functional PC backend; evaluate ao486 (W386-14) as an RTL target.
  *Done when:* benchmark and DOS/ELKS results for browser and native are in the notes, and the ao486 evaluation is recorded.

## Shared Code IDE, profiles and qualification — [notes](notes/code-ide.md)

- Work docs/ROADMAP-2026-12-12-TESTING-FEEDBACK.md (A1–A4, B1–B8, C1–C3, D1–D3, E, F).
  *Done when:* every task there meets its definition of done.
- IDE-04 to IDE-08 per docs/CODE-IDE-ROADMAP.md (the Python/Skulpt provider from #2636 is on main via #2687).
  *Done when:* each stage meets its gate.
- Close the source-debug gaps in lanes/2026-12-06-source-debug-gaps.md (hosted compile endpoints, Cowgol line info, KIM-1 BASIC, Xtensa line tables), and add line debugging for JavaScript, Logo, CrispBASIC WASM and Pascal-P5.
  *Done when:* each route steps through source in the hosted app with a passing check.
- Qualify every advertised Code profile route (Run, green flag, Stop, output, second run, switch) per docs/LANGUAGE-DEVICE-MATRIX-PLAN.md.
  *Done when:* each profile's record lists passing evidence or a named pending supplier or media item.
- Blocks conversion: BASIC GPIO/LCD, Circuit operation blocks, and per-direction conversion for ACK BASIC/Pascal, Logo, Cowgol, JS, MicroPython, ASM, NQC.
  *Done when:* each enabled direction has a round-trip test and unsupported operations give preserving diagnostics.
- ELKS DeSmet C: reproduce the publisher tools from identified source; qualify the library and output persistence.
  *Done when:* binaries match and a prepared image passes both checks.

## Electron in Code and the Examples gallery — [notes](notes/electron.md)

- Qualify the hosted editor against the deployed compiler: mixed BASIC/6502 debug, cancellation, project replay.
  *Done when:* one hosted check passes all three.
- Physical and ROM checks: EGallery-03 timing and key scans, BASIC II tours with local ROMs, BIORHYTHMS default, PicoBB terminal on a board.
  *Done when:* results are recorded in the Electron docs named in the notes and the BIORHYTHMS decision is made.
- CPC follow-ups: help/editor states, GRID stamps, German SOLVER gap, faster CLOCK start.
  *Done when:* each has a recorded result in docs/ELECTRON-CPC-LAYOUT.md.
- Answer the open historical-comparison questions (scoring, controls, timing, teaching).
  *Done when:* each in docs/ELECTRON-HISTORICAL.md is answered or closed.

## Retro machines: CPC, C64, Spectrum, Bill Shen — [notes](notes/retro-machines.md)

- Finish CPC 6128/C64 tasks T-B3 to T-H2 in docs/RETRO-MACHINES.md, and Spectrum TZX/snapshot intake.
  *Done when:* each meets its definition of done there and in lanes/2026-12-06-spectrum-picker-tape-snapshot.md.
- SHEN-0/1: Z80ALL provenance contract, then a cw-board engine (banking, video RAM, PS/2, VBlank IRQ).
  *Done when:* the contract exists without upstream asset intake and own fixtures pass with no Z80 regression.
- SHEN-2/3: owned firmware with CF/ATA cold-booting CP/M 2.2; adopt the pin in Machines, Code and the debugger with EN/DE examples.
  *Done when:* persistence checks pass without host BDOS shortcuts and examples have browser, native and offline receipts.
- SHEN-4 to SHEN-6: a drawn Z80ALL circuit lesson, then expansions and follow-on machines, each under its own revision contract.
  *Done when:* each has its own provenance gate, tests and fidelity label.

## Breadboard computers and laboratory projects — [notes](notes/circuits.md#breadboard-computers-and-instruments), [tasks](docs/BREADBOARD-ROADMAP.md)

- P0 · Publish TTL-01–02, MUSIC-01–02 and Z80-01–02 using the checked supplier revisions.
  *Done when:* the seated stack and CALL/RET, playable music and text terminal examples pass their positive and broken-wire checks after reopening.
- P1 · Deliver interchangeable Z80 cards, matrix and tile displays and EEPROM programming.
  *Done when:* a verified image boots a second circuit, the edited card map resolves the serial conflict and the display tests pass.
- P2–P3 · Qualify the 8088, 68000, ELF, 8-bit and banked computers, programmable TTL trainer and [laboratory projects](docs/BREADBOARD-LABS.md) per task.
  *Done when:* each corresponding task has a reproducible measurement or guest trace and a discriminating failure case.
- P4 · Complete the remaining processor, lab and graphics tasks and compare wired logic with exported HDL.
  *Done when:* each named design passes its own reference and fault tests, and FPGA-03–05 record synthesis, trace parity and hardware results separately.
- Retrocomputer/console breadboards · RB-P0–P5 per [the roadmap](docs/BREADBOARD-ROADMAP.md#retrocomputer-and-console-breadboards): Spectrum, CPC and C64 first.
  *Done when:* each machine meets its original-ROM, wiring/fault, debugger and delivery DoD and the RB-LIC permissive-chain gates pass ([detail](notes/circuits.md#task-detail-moved-from-plan-2026-12-26)).

## Circuits, instruments and CrispLib peripherals — [notes](notes/circuits.md)

- Next shared cw-board/cw-circuit-ui pin: include cw-board #970 (jsDelivr fallback for ESP32-S3 inputs) and check the combined board.
  *Done when:* the pinned board keeps the STM32G030 profile and classic CPU paths, an exact-pin browser run shows all eight MAX7219 rows with routing on the intended pads, and the board workflow passed once on that revision ([detail](notes/circuits.md#task-detail-moved-from-plan-2026-12-26)).
- Publish the five CrispLib I2C libraries (DS1307, MCP23017, DS1621, ADXL345, SHT3x) on Uno R3/Nano, STM32F030/G030, micro:bit V2 and Pico/Pico 2.
  *Done when:* the installed release loads the matching firmware and bench for every board, chip and language in Circuit and Code and shows its serial result ([reports and per-board conditions](notes/circuits.md#task-detail-moved-from-plan-2026-12-26)).
- Publish the micro:bit V2 Circuit gallery on the qualified LabWired pin; open all five mixed-bus cards on a combined release deployment.
  *Done when:* each card shows `BUS OK` and drives MAX7219 and SSD1306 on the served revision.
- Make the package record board, compiler, CrispLib and image revisions; reconcile open Circuit PRs (ACK #324, CrispLogo #88) in dependency order.
  *Done when:* the inventory lists the four revisions and `vendor-pins.json` resolves to published commits.
- Finish hosted gallery qualification: ESP32-S3 flash and S040 replays with provenance manifest; rerun the LLVM navigation job (run 49083618738 failed).
  *Done when:* both replays pass with recorded hashes and the job succeeds.
- Qualify the next CrispLib driver batch (environmental sensor, buffered SSD1306, timed actuator) in five languages; make the three skipped STC cases run.
  *Done when:* recorded in docs/CRISPLIB-CIRCUIT-QUALIFICATION.md and the STC cases pass instead of skipping.
- Adopt the simulator-qualified CrispLib radio and peripheral examples from the
  [ENG release branch](https://github.com/CrispStrobe/crispwright/tree/eng/stm32g030-radio-host).
  *Done when:* the pinned board engine passes its release checks and the served
  Circuit and Code galleries load the qualified chip and language combinations
  with the expected packet, input, and display results.
- Older campaign residue: Build 40869128682 gate causes, the profiling-build byte guard, closed PRs #1515–#1517 and #1538.
  *Done when:* each item in [the notes](notes/circuits.md#task-detail-moved-from-plan-2026-12-26) is resolved or closed by the owner.

## Pascal variants — [notes](notes/pascal.md)

- Profile the Firefox P5 interpreter (#2363) on the seven-vector CRC workload before promoting it.
  *Done when:* it finishes within budget or a profile explains why, and the decision is in services/pascal-variants/p5/README.md.
- Adopt ACK #177's live-output SDK and a provider-capable ACK package (#171/#172) for BW-PAS-03.
  *Done when:* the pins are published releases and the worker, burst and C89 provider checks pass on three browsers.
- Wire the Pascual translator (#2361) and browser-wasm export (#2351) into the Code-tab export action.
  *Done when:* the export matches the CLI reference for the six programs.
- Qualify Pascal-P6 on edited source (#2360) and finish the Pascal-M and G-Pascal assembled journeys (#2355, BW-ENG-05).
  *Done when:* each runs two edited programs offline and its browser jobs are green.
- Finish BW-PAS-04, 05 and 06 (stepping, per-artifact export, examples, capability matrix).
  *Done when:* each meets its stated condition and `npm run gen:matrix:check` passes.

## Logo — [notes](notes/logo.md)

- CL04: qualify the Logo Code/Controller route (authored source, console, turtle, save/reopen).
  *Done when:* edited Logo runs with both outputs, survives reopen, and Berkeley Logo launch does not regress.
- CL05: source stepping through the shared IDE adapter.
  *Done when:* stepping, breakpoints, Stop/reset and nested-procedure tests pass.
- CL06/CL09: SDL desktop turtle and console/SDL and offline web bundles; CL07 device callbacks.
  *Done when:* the first native host and the bundles pass their launch tests, and one board passes in simulation.
- CL00/CL08 admission and jslogo comparison; CL10–CL12 JS, C99 and bytecode profiles; CL13 EN/DE lessons.
  *Done when:* each meets its condition in docs/LOGO-LANGUAGE-PLAN.md.

## Languages across Simulator and silicon, ACK — [notes](notes/languages.md)

- ACK runtime receipts: rerun the eight-cell matrix on a cw-board that contains the DOS handle fix (cw-board #792), and fix or refuse Pascal/DOS86 (exit 103) and ACK BASIC/CP/M (`TRAP!`).
  *Done when:* docs/ACK-LANGUAGE-PLAN.md has a passing run receipt for every pair the service offers, and the service refuses by name any pair without one.
- LP0: generate the visible language/device matrix from capability data.
  *Done when:* host, simulation, compile and silicon capabilities are separate, declared vs measured.
- LP1 follow-up: license evidence per toolchain component and hosted SDCC managed-install qualification.
  *Done when:* both are recorded and prohibited payloads are absent from bundles.
- LP2/LP3: MicroPython and Pyodide modes, then Pico C to firmware simulation to silicon with flash boot.
  *Done when:* Pico passes the acceptance program in Simulator and on hardware.
- LP4/LP5: evaluate Kaluma JavaScript on the Pico simulator; portable WASM only when a workload needs it.
  *Done when:* the Kaluma report is recorded, and an LP5 decision when a workload exists.

## Code runtimes and game export — [notes](notes/game-export.md)

- Qualify the owned JS console and watchdog beyond the server browser: the deployed site's CSP and the native WebViews.
  *Done when:* a check against the deployed site passes the 16 CSP cases, and the console journey passes on each native WebView target.
- R1: persist source, projections and runtime target; fix or refuse wrong Python conversions in sb3-creator.
  *Done when:* reopen tests pass and floor division, augmented assignment, loop control convert or refuse by name.
- R3/R4/J2: selectable Pyodide and MicroPython runtimes and a shared versioned device bridge.
  *Done when:* modes are explicit with a browser matrix and blocks/Python/JS agree on device state.
- G2 export semantics incl. the Arcade profile; G3, G4, J4–J6 standalone packages.
  *Done when:* a differential corpus passes and each target has its own clean-machine evidence.

## Academy and guided lessons — [notes](notes/academy.md)

- Translation review and learner field testing for waves 1–7.
  *Done when:* the ledger's Translation and Field test columns read done for every wave.
- Milestone 2 acceptance: add a test that every starter journey has at least one lesson, and show `test/guided-lesson-session.test.mjs` (per-version progress and Reset) passing in a green hosted unit run.
  *Done when:* both tests pass in one hosted run on main.
- EDU-9a then 9b: three, then twelve canonical Python lessons on the minimum EDU contracts.
  *Done when:* the pilot counts are reached with browser, native and offline receipts.
- EDU-10 to EDU-13: full Python course, then a second-language pilot.
  *Done when:* the counts in docs/ACADEMY-PLAN.md are reached without an engine fork.

## Milestone 0: what we ship is correct — [notes](notes/milestone-0-correctness.md)

- Extend the electrical-equivalence oracle from the STC12 buzzer bench to all 1,034 circuit variants.
  *Done when:* the gate solves every variant, a broken one turns it red, and the receipt names the denominator.
- Close lesson review debt: Wave 7 and its defects, `languages-pins-peripherals`, `machines-gates-registers`; reconcile "27 of 79 unreviewed".
  *Done when:* docs/LESSON-REVIEW-WAVE-7.md records zero open defects (each fixed or decided), the two lesson re-checks are recorded, and the notes state the current unreviewed count in place of "27 of 79".
- Work the open defects in docs/WAVE-OPEN-DEFECTS.md (D12, D-SMOKE1, D-EMU-BP1–3, D-CORPUS1, D-FIRSTLOAD1, D-METHOD1, D26, others in the notes).
  *Done when:* each is fixed with a gate or has a written decision there.
- Corpus residue: `cNum` truncation warning, assert-physics `current` and 42 unknown kinds, pin polarity, 24 uncomparable current claims.
  *Done when:* each has a mutation-proven gate or a decision, and zero unknown-kind skips remain.

## Product milestones and release sequence — [notes](notes/product-milestones.md)

- Milestone 3, product identity: first-screen story, site/README/About copy, captioned App Store screenshots.
  *Done when:* every Milestone 3 acceptance criterion in the notes is met.
- Milestone 4, representation switching: selection correspondence and a Blocks/Code/Python/JS round-trip corpus.
  *Done when:* all four acceptance criteria pass in CI.
- Scope Milestone 5 (one run and debug model) into tasks.
  *Done when:* the notes hold a task list with acceptance per task.
- 68000 serial SBC (cw-board #818) to the acceptance bar.
  *Done when:* every 68000 acceptance bullet passes.

## Hardware, debugger and the 8086 tier — [notes](notes/hardware-debugger.md)

- Flasher ESM package (§3.6 F1–F4): extract it from stc-compiler, adopt in Lite, retire both `flasher.js` mirrors and `sync-flasher.mjs`.
  *Done when:* both consumers import it with identical flash transcripts and the mirrors and pin are gone.
- Re-measure debugger surface coverage (§3.1) against Milestone 5.
  *Done when:* the notes list surfaces lacking run control, or §3.1 is closed as subsumed.
- M68K0: Moira WASM feasibility build in CI with pinned hash and receipts.
  *Done when:* receipts are recorded and a wrong hash fails closed.
- Tang Nano 20K: identify the USB-JTAG bridge; TN3 refuses GPL cores by name.
  *Done when:* the bridge is in docs/TANG-NANO.md and the refusal is tested.
- 74-series example wave: blocked on Milestone 0's review-debt rule (Wave 7 still open) and the cw-board gate-delay enablers.
  *Done when:* the gates are clear and the wave is authored, or the owner drops it.

## Standing debt — [notes](notes/standing-debt.md)

- Schematic electrical-equivalence gate (§6).
  *Done when:* schematic connectivity is compared with the solved netlist across the corpus.
- Give the unowned vendored leaves of §4.3/§4.4 and the Sim Lab leftovers an owner or decision.
  *Done when:* each is recorded, wired or removed.

## Next wave: Instruments, HIL, ESP32/Wi-Fi/BT, Web Serial, MCP & `cw-*` rename — [notes](notes/next-wave.md)

Each task's full scope and *Done when* is in [the notes](notes/next-wave.md#task-detail-moved-from-plan-2026-12-26).

- **HIL-RCONTROL:** local control API and `sim load` CLI.
  *Done when:* the condition for HIL-RCONTROL in the notes is met.
- **MCP-READONLY:** MCP tool for part pinouts and footprints.
  *Done when:* the condition for MCP-READONLY in the notes is met.
- **CIRCUIT-PREFLIGHT:** plain-language pre-flight Circuit Check.
  *Done when:* the condition for CIRCUIT-PREFLIGHT in the notes is met.
- **ESP32-WIFI-BT-UI:** esp32sim Wi-Fi/BT in Circuit and Debugger.
  *Done when:* the condition for ESP32-WIFI-BT-UI in the notes is met.
- **PART-WIZARD:** test a wizard part seated and simulated.
  *Done when:* the condition for PART-WIZARD in the notes is met.
- **SPICE-PARITY-UI-MCP:** cw-board's SPICE3 parity wave in Circuit Lab and MCP.
  *Done when:* the condition for SPICE-PARITY-UI-MCP in the notes is met.
- **AGENT-COEDIT-LINT:** agent presence, edit locking and `check_drawing`.
  *Done when:* the condition for AGENT-COEDIT-LINT in the notes is met.
- **MCP-CARDS-BUDGETS:** MCP previews, task status/cancel and budgets.
  *Done when:* the condition for MCP-CARDS-BUDGETS in the notes is met.
- **MCU-SYNC-BREAKPOINTS:** MCU breakpoints that freeze the circuit solver.
  *Done when:* the condition for MCU-SYNC-BREAKPOINTS in the notes is met.
- **PARITY-TIERS-LIVE:** verification tiers and a live-vs-batch parity gate.
  *Done when:* the condition for PARITY-TIERS-LIVE in the notes is met.
- **MODEL-PROVENANCE-CMP:** model provenance badges and comparator.
  *Done when:* the condition for MODEL-PROVENANCE-CMP in the notes is met.
