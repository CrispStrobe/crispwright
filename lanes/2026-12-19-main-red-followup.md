# Main-red follow-up after #2887

Claude (CI repair session) claims the last reds on main after the combined
repair PR #2887, on branch `fix/main-red-followup`. The lane covers:

- `scripts/verify-circuit-ux.mjs`: the new-project title gate still expects
  "BrickWright Project", and the ADC point-mode publication timeout.
- The deploy step "Write GUI build source manifest" failing on stale
  translation files after the CrispWright rename.
- `test/lanes-claims.test.mjs`: local machine paths in the arcade-aot claim
  files from #2884.
- Whatever main's Build (permissive base) still shows red once #2887 lands.

Out of scope, left for the owner: VM support for machine-bus verbs (the two
"runs in the real VM" examples) and bw-parts profiles for mcp23017 and sht3x.

**Qualification** Each fix is proven by its own gate locally or in PR CI, and
states whether product or script changed.

Round 3 (2026-12-20) continues on branch `fix/main-red-3` for main's Build
50534446247 (a19818d415): rename leftovers in tests and the Arcade
production-IDE verifiers, cw-board's MPL-2.0 relicence, the EV3 Wi-Fi Tauri
commands missing from the ACL, sample programs for two new MakeCode
extensions, the CI-step census, gate-shape marks on the Arcade Linux probes,
owners for three unwired modules, and the Arcade differential's stop on a
posted guest error. Left with an owner decision: the device menu shadows in
sb3-creator (PLAN task).

Round 5 (2026-12-21) on branch `fix/main-red-5` for main's Build 50660735496
(e4a62a6433), reproduced locally on f9d0b46748: the Arcade exporter read only
inline text for fixed menu inputs, but sb3-creator now writes the extension's
menu shadows, so every button registration was refused (the array frame,
official-build and rotation proofs); 27 cw-board parts had no bw-parts
profile; the new nRF24 CrispLib bench was not seated; the cw-circuit-ui pin
redrew the four reviewed schematics and changed implicit ground; and the
Stage machine-bus disposal ran before the ESP32-S040 input release on unmount.
The PR's own CI (run 50718629138) then showed seven more unit failures that
main had picked up from #2919 and #2928 since that Build: the CAD robot
archives (repackaged for the motor-menu shadows), English aria-labels in the
Lab Tools drawer, the Color Fading extension without a test program, two new
gate-shape suspects and an unlisted native EEPROM gate, a firmware-intake
test missing the `_syncStageMachineBus` stub, and an unref'd MCP budget timer
that let the event loop exit mid-test. Fixed in 76268b9145.

**Status** Claimed 2026-12-19; round 4 merged in #2921 (2026-12-20); round 5 merged in #2931 (2026-12-21); main's Build 50962648955 on 0cb84bce95 completed green 2026-12-22. Closed. Vercel production was found stuck on 6e8f065c (2026-11-14) by the deploy's shallow ancestry check; fixed in `deploy-daily.yml` on `docs/close-main-red`, tracked in PLAN until a run publishes.
