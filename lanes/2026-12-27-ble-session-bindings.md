# Keep LEGO BLE work on the original connection

Codex owns the EV3, NXT and RCX BLE transport fixes in the extensions
supplier at `333df2ab3f5d6a639a62be395887fd8ed1682066` and their adoption in the
pending machine and Blocks integration. App base 6ee27779280b0daa0cb1e486b1f1ac4243fd00f2.
Worktrees `/private/tmp/cw-ble-links-dec27` and `/private/tmp/cw-ble-bundles-dec27`.
**Status: DONE**

Scope includes the three supplier scripts and their bridge tests,
upstream bundle pins, vendor-pins.json extension keys, regenerated VM
bundles and focused checks. Leave Board and compiler pins to their lanes.

Adopted supplier main `743eb909c0a9162f3b57a1139ccc4865c0ecf877`.
All 236 supplier tests passed. The new cases cover cancelled choosers,
stale discovery, link loss, same-device reconnection, failed and stalled
writes, and overlapping RCX replies. Sixteen checks reproduced failures
before the fixes. Each new connection owns its callbacks and write queue.

The app passed 157 focused tests plus a new test that invokes the
three pairs of Connect and Disconnect blocks through Scratch VM.
All 28 bundle receipts passed the live upstream check. The 27
CrispStrobe/extensions payloads also match supplier main byte for byte.
Tests used simulated devices. Physical bridge checks remain open.
This update shares the wired machine integration branch and its future
hosted qualification. The deployed gallery retains its own pins.
