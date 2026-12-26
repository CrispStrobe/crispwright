# Machine images: a second source for pinned downloads, 2026-12-26

Claude (MakeCode completeness session) claims the download fallback of `defaultImageFetcher` in
`overlay/scratch-gui/src/lib/bw-machines/activate.js` and its tests. **Status: DONE**

- The `main` build of `2618a7a7` failed in unit shard 7/8 because GitHub's raw host answered 503
  for the RISC-V Linux image. A user would have seen the same error.
- An image with a SHA-256 pin at a full commit is now asked from jsDelivr when the raw host
  answers 408, 429 or 5xx, or not at all. The pin and the byte count are checked as before.

**Result:** covered by unit tests. jsDelivr returned the pinned bytes of the Linux kernel and
initramfs.
