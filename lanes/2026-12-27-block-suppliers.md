# Adopt the consolidated Blocks extensions

Codex owns the supplier reconciliation from 42b2e4eee0bc61d3be560506d7f135d309f4b7a3 in
`/private/tmp/cw-blocks-dec27`. **Status: DONE**

Scope covers CrispStrobe/extensions pins in vendor-pins.json, the upstream
bundle map, generated VM bundles and mirrors, related block registration,
focused extension tests and supplier checks. Preserve the separate gallery
deployment boundary and other packages' pins.

CrispStrobe/extensions main at `333df2ab3f5d6a639a62be395887fd8ed1682066`
includes #87 and the STC12 read and print fixes. Power Functions now
invalidates stale BLE sessions on disconnect. The supplier passed all
216 Node tests. The app passed 157 focused checks including real VM
loading by ID, simulated IR frames, virtual robots and vendor mutations.
All 27 extensions from that repository match its main tree. The controller
bundle remains on cw-board. Live verification of all 28 pins passed.

Keep deployed gallery hashes separate until a coordinated Pages release.
Physical Bluetooth devices and native shells were outside this local run.
Combine hosted qualification with the pending machine integration.
