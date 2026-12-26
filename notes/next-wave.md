# Next wave: Instruments, HIL, ESP32/Wi-Fi/BT, Web Serial, MCP and the `cw-*` rename - notes

Full descriptions of the open tasks in the "Next wave" block of [PLAN.md](../PLAN.md),
moved here verbatim from PLAN.md on 2026-12-22 (PLAN keeps one or two lines and the
*Done when* each). Finished items (HIL-PTY-GDB, CAD-ENCLOSURE-STL, EDU-TRAINER,
WEBSERIAL-UNIFIED, the PART-WIZARD wizard itself) are in [HISTORY.md](../HISTORY.md).

- **HIL-RCONTROL — Live simulator JSON-RPC bridge & `sim load` CLI:** Expose a local WebSocket/IPC control API (load firmware, pause/step/reset, read/write pins & part controls, query scope/meter, dump memory) and a CLI command for external IDE upload and automated lab grading.
  *Done when:* an automated Playwright/Node harness drives a live session end-to-end via the RPC API (upload HEX/ELF → toggle input → assert LED/UART/scope reading).

- **MCP-READONLY — Read-only local/CLI MCP server:** Expose a zero-key, read-only MCP subcommand letting external coding assistants query part pinouts/footprints, `LANGUAGE-DEVICE-MATRIX.md`, circuit SPICE/DRC diagnostics, and CLI measurements.
  *Done when:* MCP tool calls return structured part metadata, netlist diagnostics, and measurement JSON with zero external network calls.

- **CIRCUIT-PREFLIGHT — Plain-language pre-flight Circuit Check & stress indicators:** Elevate operating-point checks into instant plain-language warnings (missing LED current-limiting resistor, rail short, 3.3V/5V logic-level mismatch) plus optional visual overcurrent stress and battery-life estimation.
  *Done when:* faulted breadboard fixtures surface exact human-readable warnings with pin/component names before and during simulation.

- **ESP32-WIFI-BT-UI — Surface `CrispStrobe/esp32sim` Wi-Fi AP, Live Network/pcap & Virtual BT/BLE in UI:** Wire `CrispStrobe/esp32sim`'s `BwBoard`, virtual 802.11 AP/Network inspector, and `Esp32BtAirAdapter` (`ble:adv` / `ble:gatt` / `btc:rfcomm`) into the Circuit & Debugger panes (keeping external host networking gated by `BW_REMOTE_CODE_POLICY`).
  *Done when:* an unmodified ESP32 bridge firmware boots in Wasm, advertises over `air.js`, and exchanges packets with a virtual hub offline.

- **ROBOT-MATS — feed the Robot Lab challenge mats live telemetry (see notes/standing-debt.md §4.14):** #2918 put the mat selector, SVG preview, score panel and Run A/B controls in the challenge list (`sim-lab-challenge-mats.jsx`, `lib/robot-mats-ui-state.js`), but nothing fills `matTelemetrySamples`, so the score never leaves Ready. Load the selected mat as a floor in the 3D world (`lib.createMat`), map the robot's pose into the mat's 1200×800 plane, and append `{t, x, y, headingDeg, speed, error}` samples while a run plays. The target is a scripted run on `line-follower-oval` that shows a nonzero live score and Save Run A then Compare draws both runs in the Time Plot, in a test that drives the pane.
  *Done when:* two recorded runs overlay cleanly in Time Plot and deterministic mat scoring passes in CI.

- **SPICE-PARITY-UI-MCP — Full SPICE3 / Analog IC Solver Parity in Circuit Lab & MCP:** Wire `cw-board`'s SPICE3 parity wave (`SPICE-AC-COMPLEX` native complex sparse LU, `SPICE-TRAN-TRAP` trapezoidal + adaptive timestep transient, `SPICE-SOURCES` `E`/`G`/`H`/`F`, `SPICE-PARASITICS` cap ESR/ESL & inductor DCR/core-loss, `SPICE-VDMOS`, `SPICE-BSIM3` `LEVEL=49`, `SPICE-BATCH-MOS`, `SPICE-DECK-PARSER` `.subckt`/`.lib`/`.include`/`.param`, `SPICE-DIAG-STREAM`, and `SPICE-PARITY-100`) into CrispWright's Circuit Lab (SPICE `.cir`/`.sp` deck import, Bode/transient controls, `.measure` readouts) and `scripts/crispwright-mcp.mjs` (`spice_validate`, `spice_simulate`, `spice_measure` returning typed diagnostics with node/element IDs).
  *Done when:* vendor `.subckt`/`.lib` SPICE decks import and simulate offline in Circuit Lab and MCP with `ngspice`-verified parity across the 100-circuit benchmark suite.

- **AGENT-COEDIT-LINT — Live agent presence, Activity log & schematic drawing-quality linter (`check_drawing`):** Show a live presence banner, cursor highlight, and Activity log when MCP/control API edits an open schematic; add file-locking/conflict detection for concurrent headless runs; and enforce a schematic drawing-quality linter (`check_drawing`) rejecting placeholder boxes, label-only spaghetti, and wire-through-pin shorts with actionable fixes.
  *Done when:* headless MCP edits surface live presence/Activity entries, concurrent edits detect conflicts cleanly, and `check_drawing` catches and reports layout defects deterministically.

- **MCP-CARDS-BUDGETS — MCP rich visual cards, async long-run tasks & resource budgets:** Attach compact schematic/plot preview payloads to MCP tool responses for capable clients, expose async task status/cancel endpoints for long analyses (Monte Carlo/FMEA/corner sweeps), and enforce `--max-memory` / `--timeout` budgets with actionable error hints.
  *Done when:* long-running MCP analyses report progress and cancel cleanly, and budget-exceeded runs exit with structured diagnostics instead of OOMing.

- **MCU-SYNC-BREAKPOINTS — Synchronized circuit-wide MCU breakpoints & pin-map HAL export:** Allow line breakpoints in MCU code to freeze the entire analog/digital circuit solver at the exact instant (with Step/Continue/Variables inspection), overlay color-coded live pin states (`HIGH`/`LOW`/`Hi-Z`/`PWM`/`ANALOG`) on MCU symbols, and export starter pin-map/HAL code directly from schematic wiring.
  *Done when:* hitting a breakpoint in AVR/RP2040/STM32/ESP32 firmware freezes analog node voltages and scope traces in lockstep and resumes cleanly on Continue.

- **PARITY-TIERS-LIVE — Tiered verification harness & live-vs-batch solver parity gate:** Organize analog/mixed-signal verification into quick/pre-release/full tiers with JSON/HTML reports explicitly separating SPICE-reference parity from closed-form/datasheet checks, and add a CI gate verifying live-engine frames match batch transient results.
  *Done when:* tiered verification produces deterministic JSON/HTML reports and the live-vs-batch gate passes across reference RC/RLC/nonlinear fixtures.

- **MODEL-PROVENANCE-CMP — Component model provenance badges & side-by-side model comparator:** Track datasheet verification status (`verified`, `datasheet-corrected`, `unverified`) and extracted key specs (GBW, slew rate, `Rds(on)`, `Vf`) per part model, with a picker dialog plotting 2–3 candidate models' curves and specs side by side before assignment.
  *Done when:* part picker displays provenance badges and renders live overlaid comparison curves for at least 2 candidate transistors/op-amps.

- **PART-WIZARD — Custom simulatable component wizard:** Guided part creator (`overlay/scratch-gui/src/lib/custom-part-wizard.js`: SVG footprint + pin roles + SPICE `.subckt` or CSP-safe declarative behavioral model, EN/DE preset templates, `.sb3` `crispwrightCustomParts` round-trip, and `validate_custom_part` MCP tool in `scripts/crispwright-mcp.mjs`, verified by `test/custom-part-wizard.test.mjs`).
  *Done when:* a user-authored part round-trips through `.sb3` save/load and simulates cleanly on a breadboard.

- **RENAME-CW — Final repository & package prefix rename (`Brickwright` → `CrispWright`, `bw-*` → `cw-*`):** After active release and feature waves settle, rename GitHub repositories (`brickwright` → `crispwright`, `cw-board` → `cw-board`, `cw-circuit-ui` → `cw-circuit-ui`, `brickwright-bridges` → `crispwright-bridges`, etc.), update package prefixes/imports/pins/CI paths atomically in one coordinated sweep, and verify all tests and distribution channels stay green.


## Task detail moved from PLAN (2026-12-26)

- **HIL-RCONTROL:** local WebSocket/IPC control API and a `sim load` CLI for external upload and lab grading.
  *Done when:* an automated Playwright/Node harness drives a live session end-to-end via the RPC API (upload HEX/ELF, toggle input, assert LED/UART/scope reading).
- **MCP-READONLY:** the zero-key read-only MCP server exists (#2865), but no tool returns part pinouts or footprints.
  *Done when:* an MCP tool call returns structured pinout and footprint metadata for a named part with zero network calls, covered in `test/mcp-and-webserial.test.mjs`.
- **CIRCUIT-PREFLIGHT:** plain-language pre-flight Circuit Check (missing LED resistor, rail short, 3.3V/5V mismatch) with optional stress and battery-life indicators.
  *Done when:* faulted breadboard fixtures surface exact human-readable warnings with pin/component names before and during simulation.
- **ESP32-WIFI-BT-UI:** surface `CrispStrobe/esp32sim` Wi-Fi AP, network/pcap inspector and virtual BT/BLE in the Circuit and Debugger panes (external networking stays behind `BW_REMOTE_CODE_POLICY`).
  *Done when:* an unmodified ESP32 bridge firmware boots in Wasm, advertises over `air.js`, and exchanges packets with a virtual hub offline.
- **PART-WIZARD:** the wizard, `.sb3` round-trip and `validate_custom_part` tool exist; no test places a wizard part on a breadboard and simulates it.
  *Done when:* a test loads a user-authored part from a saved `.sb3`, seats it on a breadboard and simulates it cleanly.
- **SPICE-PARITY-UI-MCP:** wire `cw-board`'s SPICE3 parity wave into Circuit Lab (deck import, Bode/transient, `.measure`) and the MCP `spice_*` tools.
  *Done when:* vendor `.subckt`/`.lib` decks import and simulate offline in Circuit Lab and MCP with `ngspice`-verified parity across the 100-circuit benchmark suite.
- **AGENT-COEDIT-LINT:** live agent presence and Activity log for MCP/control-API edits, file-locking for concurrent headless runs, and a `check_drawing` schematic linter.
  *Done when:* headless MCP edits surface live presence/Activity entries, concurrent edits detect conflicts cleanly, and `check_drawing` reports layout defects deterministically.
- **MCP-CARDS-BUDGETS:** rich preview payloads, async task status/cancel for long analyses, and `--max-memory` / `--timeout` budgets in MCP.
  *Done when:* long-running MCP analyses report progress and cancel cleanly, and budget-exceeded runs exit with structured diagnostics instead of OOMing.
- **MCU-SYNC-BREAKPOINTS:** MCU line breakpoints that freeze the whole circuit solver, live pin-state overlays, and pin-map/HAL export.
  *Done when:* hitting a breakpoint in AVR/RP2040/STM32/ESP32 firmware freezes analog node voltages and scope traces in lockstep and resumes cleanly on Continue.
- **PARITY-TIERS-LIVE:** quick/pre-release/full verification tiers with JSON/HTML reports, plus a live-vs-batch solver parity gate.
  *Done when:* tiered verification produces deterministic JSON/HTML reports and the live-vs-batch gate passes across reference RC/RLC/nonlinear fixtures.
- **MODEL-PROVENANCE-CMP:** model provenance badges and a side-by-side model comparator in the part picker.
  *Done when:* the part picker displays provenance badges and renders live overlaid comparison curves for at least 2 candidate transistors/op-amps.
