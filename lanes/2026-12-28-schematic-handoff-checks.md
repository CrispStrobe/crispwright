# Circuit Designer integration and handoff tests

Codex in the isolated schematic adoption worktree on `schem/dec27-adopt`
from `6f1115c474756ff2cb1928cb208500d63a9db634`. **Status: DONE**

Address #3068 run 52308712047 unit shards 2 and 3.

- Supply the idle workstation input in `test/esp32s040-host.test.mjs`.
- Supply the worker selection in `test/local-dos-package.test.mjs`.
- Check the active source and cancellation in the current Robot Lab handoff
  in `test/nqc-code-tab.test.mjs`.
- Document the wired 386DX, 386 worker and Pascal replay command inputs
  in the manual inventory of `test/gate-coverage.test.mjs`. Leave the
  Assets Manager and FTLC entries in #3070 to their owner.

No application, CI, skip or fixture baseline changes.

All four focused cases failed with the earlier fixtures and passed with
these changes. Replacing the active Robot Lab source with stale text failed
the new handoff assertion. All seven wired scenarios passed separately.
The 386 worker and Pascal replay scripts remain manual checks.
