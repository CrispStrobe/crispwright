# Assets Manager and the optional FTLC pack

Claude. One window (Settings → Assets Manager) for the optional compiler packs:
a download queue with pause, stop, remove and reorder, favourites, and removal
from the device. FTLC moves from the app bundle to such a pack. Owns
`overlay/scratch-gui/src/lib/asset-packs/`,
`overlay/scratch-gui/src/components/asset-manager/`,
`overlay/scratch-gui/src/lib/ftlc-wasm/ftlc-pack.js`, the `ftlc-wasm` inventory
record, `test/asset-*.test.mjs` and `scripts/verify-asset-manager.mjs`. The
Toolchains dialog keeps the 8051 route choice only, and the Code tab's install
buttons use the same queue. The CrispLLVM and SDCC pins do not change.

The FTLC pack's origin is a commit of this repository, pinned by full SHA. It has
to stay reachable until the pack has a home of its own.

Not in the manager yet: the desktop app's offline artwork library and the guest
disk images, which have their own downloads.

Qualification: `test/asset-pack-store.test.mjs`,
`test/asset-download-queue.test.mjs`, `test/ftlc-wasm.test.mjs`, and by hand
`scripts/verify-asset-manager.mjs --built`, `scripts/verify-ftlc-route.mjs
--built` and `scripts/verify-ftlc-engine.mjs`.
