# Functional 386 worker input and drive ownership

Codex in /private/tmp/cw-worker-input-1228 on fix/worker-input-1228,
base e4c7a1495d97e9313e4f8867d62f09b9411c3838. Status DONE.

Own the i80386-worker-bench.js overlay and GUI mirror, its focused
test/i80386-worker-bench.test.mjs and notes/386-machines.md for queued
mouse releases, asynchronous media changes, reset and worker teardown.
No supplier pin or schematic changes.

The worker now preserves queued button releases under backpressure,
invalidates superseded floppy reads and confirmations, clears stale state
on reset or abort and separates serial batches across terminal changes.
Only the overlay is tracked for this module.

Ran node --test --test-concurrency=1 test/i80386-worker-bench.test.mjs
with the app's pinned Board worker client and session at 3f884c85 and a
controlled worker transport. The expanded suite failed 12 of 29 checks on
the base implementation and passed 29 of 29 on the candidate with no skips.
No guest boot or browser run in this lane.
