# Cover board-free circuits and preserve the Serial Pot board

Status DONE. Codex on fix/flat-variants-1229 in the isolated
flat-coverage-1229 worktree based on 513b5a5578d98e88961220caefb5f6365ff5d1e8.

Own variant discovery in scripts/render-schematic.mjs and its dedicated
regression test. Check both default and device-specific board-free files,
reject unrelated files and verify distinct output names. Leave the Circuit
UI package and reviewed SVG fixtures to the schematic layout update.

After sb3-creator #335 lands, adopt its Serial Pot fix through the shared
sb3-creator pin, generated gallery and provenance records. Verify that
the packed Uno and Mega benches retain their MCU in both layouts.
Preserve the Board, Circuit UI and compiler fields.

Implemented from c0817cc9ea. The renderer uses the same filename check as
the terminal audit. Discovery found 3,023 distinct output IDs including
934 board-free variants. The isolated CLI test reproduced the two missing
board-free outputs before the change, then passed with four distinct SVGs.
The full drawing audit still needs the Z80 bank clearance fix upstream.

Synced sb3-creator #335 at 58f3969a. Only the default flat Serial Pot
bench changed in the gallery. The packed Uno and Mega test passed, as
did the SPIKE round trip and live SB3 pin history check.
