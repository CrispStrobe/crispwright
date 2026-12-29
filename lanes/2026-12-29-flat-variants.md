# Cover board-free circuits and preserve the Serial Pot board

Status ACTIVE. Codex on claim/flat-variants-1229 in the isolated
flat-coverage-1229 worktree based on 513b5a5578d98e88961220caefb5f6365ff5d1e8.

Own variant discovery in scripts/render-schematic.mjs and its dedicated
regression test. Check both default and device-specific board-free files,
reject unrelated files and verify distinct output names. Leave the Circuit
UI package and reviewed SVG fixtures to the schematic layout update.

After sb3-creator #335 lands, adopt its Serial Pot fix through the shared
sb3-creator pin, generated gallery and provenance records. Verify that
the packed Uno and Mega benches retain their MCU in both layouts.
Preserve the Board, Circuit UI and compiler fields.
