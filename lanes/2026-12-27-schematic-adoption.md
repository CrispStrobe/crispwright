# Adopt schematic wire and optical routing after the wired VGA update

Codex owns the isolated `schem/dec27-adopt` worktree from
`2a1c90ebfc0efafe04fa4b8a7b905e15e9e09302`. **Status: ACTIVE**

Qualify the Circuit Designer's packaged schematic rendering, visible SVG
connectivity and import/export paths through cw-circuit-ui #320 and #321.
Cover focused schematic tests, reviewed drawings and the circuit round-trip
check. Verify the prior pin as a control and check the new package in a clean
app checkout.

The wired VGA lane owns the Board update and cw-circuit-ui #324. Leave that
promotion and its workflows untouched. After it lands, advance only the
cw-circuit-ui package to `f1a4d06126a95ca52ca71e1649d3a33f276ab510` or a
qualified compatible successor if still needed. Include its root and GUI
manifest and lock entries, vendor pin, fingerprints, derived provenance
and synchronized mirrors. Verify pin identity, mirrors, focused positive
and negative controls, and app checks before landing.

Use the wired VGA promotion's `6461b01a38707bb70188215a49782e37ef4fa3de`
as the initial control when available. That revision already includes #320.
Check that the selected Board retains the wired VGA support of cw-board
#986 and that the prior schematic controls still pass after adoption.
