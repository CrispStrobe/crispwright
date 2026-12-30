# Reviewed schematic baselines

These SVGs are deterministic output from `scripts/render-schematic.mjs`. They
are deliberately checked into source control: a mechanically valid diagram can
still be a poor explanation, so the corpus geometry gate is necessary but not
sufficient.

Reviewed on 2026-08-21:

- `01-blink-circuit.pico.svg` — simple teaching loop; MCU, LED, resistor and
  power references remain identifiable and connected without a label thicket.
- `10-motor-speed-circuit.pico.svg` — analog/electromechanical case from the
  reported regression; potentiometer wiper and transistor B/C/E meet their
  drawn terminals, while motor and PWM paths route around symbols.
- `08-led-chaser-595-circuit.pico.svg` — dense repeated bank; conventional net
  labels are preferred to overlapping bus trunks.
- `z80-pd-bench-circuit.svg` — retro-machine stress case; packages remain
  separated and bounded, with labelled buses at a readable fit scale.

Regenerated 2026-08-24, after vendoring cw-circuit-ui `a5fbe12` ("Five nets
drawn as one wire, and an MCU drawn with no power"). Three of the four moved;
`z80-pd-bench` did not. What changed, and why it is an improvement rather than a
drift:

- the `pi_pico` symbol now draws `gnd_1` and `vbus` alongside `gp25`, so an MCU
  is no longer drawn with no power — which is half of what that commit's title
  names;
- nets that were being collapsed into one drawn wire are now separate, and the
  three GND connections render as labelled stubs instead of long routes across
  the sheet.

The evidence that this is intended rather than incidental is that the same
upstream commit reviewed and regenerated cw-circuit-ui's OWN baselines for the
same reason; these are the downstream half of that review, not a fresh
judgement made here.

Run `node --test test/schematic-visual-baselines.test.mjs` after an intentional
layout change. Review regenerated SVG/PNG output before updating these files.

## 2026-11-27 review

Rendered and inspected both the saved and current motor-speed SVGs as PNGs.
The current pinned renderer moves the three-segment PWM-to-resistor route
from y=201 to y=193, clearing the `pico1` label above the MCU. These three
line coordinates are the entire SVG delta: all eight symbols, labels,
terminals, net identities, other routes and the 540×396 view box are unchanged.
The motor, transistor, diode and potentiometer connections remain the same.
The reviewed motor-speed baseline now records that clearance improvement.

The Z80 bench was also rendered and inspected before acceptance. Its `in1`
74HC244 right-side pins now follow the installed sidecar's canonical terminal
order. Nine pin labels and their matching net stubs move together (27 changed
SVG elements); every terminal-to-net identity remains equal before and after.
All 37 symbols, the other chip pin layouts, and the view box are unchanged.
The blink and LED-chaser baselines remain byte-identical.

## 2026-12-19 review

Regenerated after cw-circuit-ui (formerly cw-circuit-ui) `65306b70` ("keep
schematic names clear of chip bodies"), installed at the `07d76354` pin. The
generic IC box used to print its instance name at y=-24, inside the top of any
box taller than 48 px; the renderer now lifts it to at least 6 px above the
box (`-halfH - 6`). Upstream regenerated its own baselines in the same commit.

Rendered all four as SVG and PNG and compared them element by element. Every
change is the y coordinate of an instance-name `<text>` above a boxed part:
`pico1` in blink and motor-speed (1 each), `pico1` and `sr1` in the LED chaser
(2), and 11 chip names in the Z80 bench (`cpu` moves from -24 to -175, for
example). Element counts are unchanged (493 in the chaser, 2102 in the Z80
bench). No symbol, pin, wire, net label or view box moved. In the PNGs each
name now sits above its box instead of across the box outline and part label.

Regenerated 2026-12-21 at the cw-circuit-ui `02cc56f5` pin, whose projection
draws ground and supply as ports at each pin instead of one free-standing GND
and VCC symbol with net-id labels, and routes nets as wires. Rendered old and new
as PNG and compared them by eye. Blink: gp25 → R_led1 → led1 → ground reads as
one line. Motor speed: the flyback diode spans the motor, the collector sits on
the motor node, the base resistor goes to gp25 and the pot wiper to gp26. LED
chaser: gp14 → rclk, gp15 → srclk, gp25 → ser and qa → r1, as the old net
labels said, now as drawn wires. Z80 bench: packages stay separate and bounded;
the data and address buses are routed trunks with labels.

Regenerated 2026-12-21 again at the cw-circuit-ui `729df05d` pin, which brings
schematic readability stages 7a (#272, partly wired nets) and 7b (#280, signal
flow out of the microcontroller). Rendered old and new as PNG and compared them
by eye. Blink and motor speed are mirrored so the signal leaves the Pico on the
left and runs right: pico1 gp25 → R_led1 → led1 → ground, and pot → gp26,
gp25 → R_motor_pwm → Q_motor_pwm → motor with its flyback diode. In the LED
chaser the Pico moves below the shift register and the outputs are sorted by
side (qd/qf/qh left, qb/qc/qe/qg right); the wiring is unchanged: gp15 → srclk,
gp14 → rclk, gp25 → ser, qa → r1, and each qX to its own resistor and LED. The
Z80 bench is byte-identical.

Regenerated 2026-12-22 at the cw-circuit-ui `0492367d` pin (#2943 moved the pin without
regenerating these, so `schematic-visual-baselines` failed on main). Rendered as PNG and
checked by eye. Blink now hangs the LED chain below gp25: pico1 gp25 → R_led1 → led1 →
ground. Motor speed keeps pot → gp26 and gp25 → R_motor_pwm → Q_motor_pwm, with the motor
and its flyback diode stacked on the collector. The Z80 bench is re-routed with the same
connections: ROM, RAM, glue and I/O chips in one column, the CPU to the right, and the
LEDs, DIP switch and pull-downs on the left. The LED chaser is byte-identical.

Regenerated 2026-12-22 at the cw-circuit-ui `e69385887e` pin (schematic stages 11c–11i, #294–#298).
Rendered as PNG and checked by eye. Blink, motor speed and the LED chaser are byte-identical.
On the Z80 bench the pull-downs pd0 and pd1 now sit beside the pins they hold low (stage 11d),
c5 stands upright under the reset node (11c), and the paired address pins a2, a7 and a11–a14 are
drawn as wires between RAM and the CPU instead of labels (11i). The connections are unchanged.
Those address wires add a few crossings at the top right; the readability lane is upstream.

Regenerated 2026-12-27 at cw-circuit-ui `b4f65865ec`, reviewed as before/after
images. `01-blink` did not change. The labels and connections of the other three
are the same nets as before:

- `10-motor-speed` and `08-led-chaser-595`: the base resistor sits in line with
  the transistor, and straight wires are drawn as one line instead of several.
- `z80-pd-bench`: A12 and the output of `glue1` gate 1 are drawn as wires. A7, A11,
  A14 and A2 of the CPU use labels, which removes two labels that floated away from
  their pins.

## 2026-12-27 review

The test now asks the host renderer to check for wires crossing symbol bodies
and for overlapping symbols before comparing each saved SVG.

- `lab-colour-sensor` — the dashed light path clears R3 and Q2. The wire
  next to upright R1 clears its rotated body.
- `lab-fibre-tone` — the optical arrow passes below the battery and reaches
  Q1 below its electrical lead.
- `pc25-relay-isolator` — the mirrored relay has its coil on the right.
  The common arm leaves the LED circuit open until the coil is energized.
  A separate check detected a one-unit gap cut into the common lead.
- `pc38-relay-changeover` — the five-terminal relay keeps its labelled box.
  The `nc` terminal connects to `rnc` and `no` connects to `rno`.
- `z80-pd-bench` — A7 is drawn between the CPU and RAM. The output resistor
  for LED 6 now sits by the latch. A separate SVG connectivity check traced
  all 246 connected pins and detected an open A7 net when that wire was cut.

### Review on 2026-12-29

The Circuit UI layout update changes three of the eight previous drawings.
The relay isolator now puts the coil on the left and the load on the right.
The changeover relay retains its five labelled terminals. The seated Z80
bench keeps its 35 symbols clear of one another. The board-free Z80 bench
is a separate layout with a known pull-down spacing issue.

Alarm Sounder joins the comparison set. SW1 switches the supply to R1 and
the 555 RESET and VCC pins. The renderer still uses matching VCC2 ports
across this connection. The wiring test checks all seven nets in both
layouts. A direct supply wire remains a separate renderer change.

### Review on 2026-12-30

IR Beam Alarm now shows a wire from V1 to the phototransistor collector.
The dashed line is the optical path. The board-free Arduino Mega layout
of the simple Pocket Calculator shows the switch common connected to
the OLED supply. Its input and output rails must stay distinct.

Alarm Sounder now draws the switched supply directly to R1 and the 555.
The two relay examples show the power path beside the coil and contacts.
The shift register drives a single ordered column of LED branches.
The colour sensor and fibre examples retain their optical paths. The
Z80 pull-downs have separate rows with clearance for the resistor bodies.
