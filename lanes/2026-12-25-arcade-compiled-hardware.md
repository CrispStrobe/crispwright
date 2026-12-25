# Native Arcade: hardware packages in the compiled backend, 2026-12-25

Claude (MakeCode completeness session) claims the missing simulator functions of the
hardware packages, after `feat/arcade-package-compiled` (#3011). **Status: DONE**

- 54 of the 280 runtime functions that the bundled Arcade packages name had no C version,
  so programs using them were refused. The corpus does not use them.
- Add serial devices, I2C, pin events and pulses, servos, the rotary encoder and the light,
  sound and temperature sensors, each as the simulator answers with nothing connected.

Files: `scripts/probes/arcade-linux-aot/compiled/input.c`, `shims.h`,
`test/arcade-linux-compiled-backend.test.mjs` and the compiled-backend section of the runbook.

**Result:** 23 functions are left. An authored program using eight packages matches pinned
PXT on 300 frames. The corpus count does not change.
