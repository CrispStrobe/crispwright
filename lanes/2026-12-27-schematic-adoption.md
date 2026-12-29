# Adopt schematic wire and optical routing after the wired VGA update

Codex, **Status: DONE**. The adoption follows #3061 and #3065.
Advance only cw-circuit-ui from `6461b01a38707bb70188215a49782e37ef4fa3de`
to [#333](https://github.com/CrispStrobe/cw-circuit-ui/pull/333)
at `1779a6a5f17288f0017646e3b5baf4186c509897`. Keep the host's
existing cw-board pin. Update both package and lock pairs, pin fingerprints,
upstream notices, workflow references and the live fixture records.
Keep historical execution receipts unchanged.

The supplier includes the wire and optical changes, relay lead checks,
machine placement and terminal-ordered carry routing. It also brings
the wired 386DX command line, offline Ethernet and screen input changes.
The supplier passed 239 schematic tests, all 50 electrical references
and exported connectivity on 48,285 gallery pins. The gallery and the
app reference set have zero scored readability defects. The earlier
supplier control exposed a missing relay lead. Cutting the repaired
common lead by one drawing unit also failed readback.

Package review checked 1,782 files and their modes against the supplier
tree. Both dependency records and the six mirrored notices agree.
The host test now checks eight drawings for symbol clearance and exact
SVG output. Qualify the integrated source, lessons, guest and browser
round trip separately from the supplier measurements.
