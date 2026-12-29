# Alarm Sounder wiring across breadboard layouts

Status DONE. Codex in the isolated test/alarm-layout-wiring-1229 worktree
from 7bd15e7812dcdc49a5b5f9d7be942a51d5aa532a. Own only
test/alarm-layout-wiring.test.mjs and this claim. Check the gallery circuit's
555 timer connections and schematic power labels before seating, on the
breadboard and after removal. Verify that a broken connection is detected.

All five tests passed with Node 22 using
`node --test test/alarm-layout-wiring.test.mjs test/schematic-projection.test.mjs`.
Removing the buzzer lead failed the simulation check. Giving both switch
ports the same name failed the schematic check.
