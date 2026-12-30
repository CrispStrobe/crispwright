# Adopt switched supplies and schematic spacing

Status DONE. Codex from 784a3009bf. Follow #3085 in sequence.
Own the cw-circuit-ui revision and associated package, lock, fingerprint,
notice, fixture and CI references, plus schematic visual tests and
baselines. Preserve the Board, compiler and example generator revisions.
Qualify upstream #338 and subsequent merged layout fixes on the app
examples. Check the visible power path on Alarm Sounder and Pocket
Calculator, the LED and resistor banks, and the distance between chip
power pins and gates. Verify saved SVG connectivity and geometry.

The candidate includes cw-circuit-ui #340 and the tested #341 switch
extension. The app exporter now uses registered terminal order for
sidecar parts. The full gallery at 32edfa73 passed all 3,023 inputs,
68,714 connected pins and 565 source traces. All 24 calculator switch
outputs touch drawn wires. The app checks 11 reviewed SVGs including
IR Beam Alarm and the board-free simple calculator on Arduino Mega.

Adopted cw-circuit-ui #341 at e90b5c52e05ff82c8f3d111449c2555b85385574.
The merged renderer and package manifest match the audited tree.
