# Browser job `light`: room below the 30 minute limit, 2026-12-26

Claude (MakeCode completeness session) claims the shard of two steps in `.github/workflows/build.yml`:
"CAD robot projects (2 of 3)" and "(3 of 3)". **Status: DONE**

- `light` often takes 27 to 28 of its 30 minutes on `main`, and exceeded them on `7c8fc64f`
  although all three robot steps had passed.
- `lightcad1` and `lightcad2` take 6 to 10 minutes and run for the same changed paths.

**Result:** part 2 runs in `lightcad1` and part 3 in `lightcad2`. This moves 4 to 9 minutes out of
`light`. No check and no step limit changed.
