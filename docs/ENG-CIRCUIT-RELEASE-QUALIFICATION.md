# Circuit release qualification

The production app was built from `f458ff60b5760b0b42707c44cfcf3725f626332b` with
CAD and FPGA enabled. The follow-up commits update browser qualification
scripts. The production code and assets are identical across those commits.

- Startup JavaScript measured 1,325,188 bytes gzipped against the
  1,331,200-byte budget.
- The Circuit Editor opened the MAX7219 example on Pico in Pseudocode
  and CrispBASIC. All eight rows lit in both runs.
- The CAD touch test verified tangent snapping, preservation of the
  adjacent arc, and an SB3 save and reload.
- The Arcade rotation browser suite passed all twelve sample checkpoints
  and its import, editing, export, and reimport checks.
- The Arcade owned-game suite passed eight app journeys and ten
  original MakeCode simulator comparisons.
- The pinned board engine's five upstream jobs passed on the exact
  combined board commit. [Board workflow](https://github.com/CrispStrobe/cw-board/actions/runs/50730640544)

The tests used the shared Chromium installation with software WebGL on
the Linux VPS. Replay commands are in the browser scripts under
`scripts/` and in the build workflow.

## I²C library intake

The DS1307, MCP23017, DS1621, ADXL345 and SHT3x cards were added after the
production replay above. The hosted checks passed 250 board/language runs
and 25 Uno gallery programs. After seating the examples, 100 further
checks passed on Uno, including the published quick starts and Stop
during a transfer. The browser workflow checks the five new cards in
the existing artwork job using its production build.

[Device results and reproduction commands](https://github.com/CrispStrobe/CrispLib/blob/main/reports/extended-i2c-circuit-qualification.md)
