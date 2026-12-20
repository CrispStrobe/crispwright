# Stage extension for the machine-bus blocks

Claude (CI repair session) claims a Stage VM extension that defines the
machine-bus blocks sb3-creator 04bfa317 added (`machine_via_*`, `machine_vdp_*`,
`machine_ay_write`, `machine_mem_*`, `z80_acia_write`, `z80_crtc_write`,
`z80_input_read`), on branch `feat/stage-machine-bus`.

The lane covers new `machine` and `z80` extensions (two, because a `z80_*`
opcode needs the `z80` id), authored in the CrispStrobe
`extensions` repo and vendored into `overlay/scratch-vm/src/extensions/crispstrobe`
as `devices` was (extensions #83). It routes each register write or read
to the chip model the example's circuit declares (cw-board `ay-3-8912`,
`tms9918`, `w65c22`, `mc6850`, `mc6845`, `buffer244`), and its tests. It does
not change sb3-creator's emitter or the compiled ROM route.

**Qualification** Both `w65c02-music-workstation` and `z80-text-terminal` run in
the real-VM gate with no undefined opcodes, their `compileOnly` marker is
removed upstream (sb3-creator), and each chip write is asserted against the
chip model's register state.

**Status** Claimed 2026-12-19. Interim: the two examples are marked
`compileOnly` (sb3-creator #314) until this lands.

2026-12-19: design written first (`notes/stage-machine-bus-design.md`).
Owner decision the same day: option A (the Stage gets its own CPU-less chip
models from the program's CHIP lines, handed to the extensions by the GUI and
wired to the screen and audio; while a booted ROM runs, the Stage blocks write
nothing and warn once) and two extensions, `machine` and `z80`, with no emitter
change. Details in the note.

Done 2026-12-19 on `feat/stage-machine-bus`: extensions #87 (48d5f790),
sb3-creator #315 (d0b48c10, `compileOnly` dropped), and the CrispWright PR
that vendors both bundles under the scoped `machine-bus` pin, adds
`lib/stage-machine-bus.js` and moves the sb3-creator pin. Both examples run in
the real-VM gate; `test/stage-machine-bus.test.mjs` asserts every write against
the cw-board chip registers. Open: Stage keyboard input reaches only board nets
(see the note), and no browser run of the audio/video wiring.
