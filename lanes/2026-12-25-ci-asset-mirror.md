# CI: a second source for pinned browser assets, 2026-12-25

Claude (MakeCode completeness session) claims the download fallback of
`scripts/lib/stage-pinned-browser-assets.mjs`. **Status: DONE**

- In a #3011 build, GitHub's raw host answered 503 for one small file for four minutes while
  it served the others. Longer waits do not help with that.
- Every second attempt asks jsDelivr for the same file of the same commit. The SHA-256 check
  is the same for both.

**Result:** the fallback is covered by a unit test. jsDelivr returned the pinned bytes of the
386 player page.
