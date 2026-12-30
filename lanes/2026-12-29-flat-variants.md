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

The same gallery and supplier pin now include sb3-creator #336 at
5a6146d0. It restores the program names of 1,032 parts in 348 board-free
files. The calculator regression compares all 17 key declarations in
both layouts, including the key used to clear the display.

Adopted sb3-creator #337 at 6eabf342 for both Pocket Calculators.
Ten retargeted benches and their board-free twins now keep the switch
input separate from its common pin. The controller, ATtiny88 analog
supply and display use the switched side. All 24 calculator files keep
the same 17 program keys. Both SB3 source and gallery sync checks passed.
The gallery tree matches the remote schematic verification input at
32edfa73, assembled from the same 20 changed example files.
