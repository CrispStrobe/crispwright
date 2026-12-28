# Host adoption unit check

Codex, isolated schematic adoption worktree on `schem/dec27-adopt` from
`ec8d48594fa962f34f29702073629b76b2c56a81`. **Status: DONE**

Unblock #3068 unit shard 5 by awaiting the asynchronous Berkeley Logo
reader in `test/machine-library-launch.test.mjs`. Keep the source,
machine, language, rejection and missing media assertions. Check that
the original synchronous access fails and the awaited version passes.
No change to the guest, media, retrieval or application behavior.

The original check read an undefined language from the promise. The
focused test passed with the read awaited, including all rejection checks.
