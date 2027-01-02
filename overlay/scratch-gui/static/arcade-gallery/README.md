# MakeCode Arcade gallery

The games are Microsoft pxt-arcade examples from the pinned source URLs in
`catalog.json`, with the original MIT notice supplied beside them.
The three projects use the images in their reviewed source and the stock
Arcade `device` package. They require no third-party extensions or audio files.

The original projects use the retired `Sprite.onOverlap` API. These editions
register the equivalent handler with `sprites.onOverlap` and give the obstacles
an explicit kind. See each entry's upstream hash and adapted source hash.
The screenshots are actual 160 × 120 frames captured with Crisp Arcade's
headless SDL probe at the recorded commit, arguments and frame number.
Only the TypeScript sources, screenshots, and notices are distributed here.

Consumers can read the versioned JSON catalog and verify the adjacent files
against their included SHA-256 digests. Both source and screenshot are needed
for a gallery entry. The runtime can compile the TypeScript using its own
pinned Arcade SDK.
