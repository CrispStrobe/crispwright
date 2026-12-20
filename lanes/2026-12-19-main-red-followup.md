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

**Status** Claimed 2026-12-19; round 4 merged in #2921 (2026-12-20); open until main's next full Build confirms it.
