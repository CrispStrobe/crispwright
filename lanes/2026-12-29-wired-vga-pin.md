# Adopt wired VGA Board changes

Status DONE on feat/wired-screen-1229. Adopt cw-board #1005 and #1006 at
dae3949f41be5816f54ffa69cb4d89c19eea7ff0. The Controller test now checks
all 64,000 pixels in the VGA bands on each sampled frame. Flipping the
last pixel in a synthetic frame failed at (319, 199).

The scheduled CLI passed CGA text (667 phases), PC (3,217,227 phases)
and VGA (1,689,907 phases) on the new Board and existing Circuit UI.
All 21 wired machine tests and 12 census checks passed. Regenerated the
41-row snapshot from the pinned checkout and verified package metadata,
fingerprints and tracked mirrors. No ACK or Circuit UI revision change.
