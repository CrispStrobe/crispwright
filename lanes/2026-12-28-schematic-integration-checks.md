# Integration checks blocking Circuit Designer

Codex in the isolated schematic adoption worktree on `schem/dec27-adopt`
from `e9c0bf18575f3aebd2ea1d3ae92d0dc4c8720278`. **Status: DONE**

Unblock #3068 after unit shards 1 and 7 failed in run 52308712047.

- Count the translated bridge heading in `test/bundled-palette-registration.test.mjs`.
- Bind the FreeDOS worker option in `test/local-machine-file-reads.test.mjs`.
- Assert the exact deployment dependencies including scope in `test/unit-shards.test.mjs`.
- Describe the compiler workflow in `docs/ACK-EXECUTION-QUALIFICATION.md`
  without the retired application name.

Keep the application, guests, test selection, rename rules and workflows intact.

The focused file-read and deployment tests failed before and passed
afterwards. The rename rule identified the old name before the edit
and found no hit in the revised page. Extension metadata gave eight
different headings in both English and German. Check registration
through the integrated VM in CI.
