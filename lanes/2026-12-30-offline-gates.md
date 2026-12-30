# Offline emulator verification inventory

Status DONE. Track the two installed-package verification commands
introduced by #3088 in the workflow coverage test. Their local inputs
are independent of the normal app pins.

The coverage test reproduced both missing entries on 9c7278cb99.
After classification all 14 tests passed, including the guard that
rejects stale manual entries once a workflow runs them.
