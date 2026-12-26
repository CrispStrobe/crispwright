# Browser job `light`: room on slow runners, 2026-12-26

Claude (MakeCode completeness session) claims the "CAD robot projects" steps in
`.github/workflows/build.yml`, their shards and their generated records. **Status: DONE**

- `light` often takes 27 to 28 of its 30 minutes on `main`, and exceeded them on `7c8fc64f`
  although all three robot steps had passed.
- On `7574741d` parts 1 and 2 of 3 were stopped at the 8 minute gate limit in two runs. Every robot
  that ran passed, but took 40 to 90 seconds instead of 9 to 20. The build of the editor also took 224
  seconds instead of 141 on that runner. The commit changes a download only.

**Result:** the 22 robots run in six parts instead of three. Part 1 stays in `light`, parts 2 and 3 run
in `lightcad1` and parts 4 to 6 in `lightcad2`, which take 6 to 10 minutes and run for the same changed
paths. At the slow speed a part needs about 5 minutes. No check and no gate limit changed.
