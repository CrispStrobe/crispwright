# Reconcile Microbit Plus with the deployed gallery

Codex owns the gallery adoption from `7c6981dae1fb58d8234d5a9acd57b3beda839853`
in `/Volumes/PortableSSD/agent-work/cw-gallery-intake-20261227`. **Status: DONE**

Use the batched verifier on the pc119 branch. Compare the deployed Microbit
Plus bytes against the already bundled extension, update the reviewed overlay
gallery pin, generated census and worker fixture provenance. Cover the
immutable bundle and URL checks in the gallery tests. Preserve every grant
and worker decision. Do not change the bundled version or any other extension.

The 92,808 deployed bytes match the existing bundled source. The runtime
verified the live URL and rejected a one-byte mutation. All 24 worker
fixtures matched before updating their provenance. The six local suites
passed 109 tests without skips. The live comparison found all 135 entries
current at `102b42f7852298fd8cb9f1d6459cec6bcea73d51`. Share the pc119
qualification after #3051 and #3055 land.
