# Adopt Circuit UI schematic layout improvements

Status DONE. Codex in ui-adoption-1229 on fix/adopt-diagram-layout-1229
from f843b5b789. Adopted cw-circuit-ui #336 at bb809fc2. Both package
locks, notices, CI and fixtures track the UI pin. Board and compiler
versions are unchanged.

All 543 Board and 974 UI files matched their pinned sources. The nine
reviewed SVGs passed geometry and byte comparisons. Alarm Sounder kept
all seven nets across both layouts. The projection, pin, fingerprint
and FreeDOS checks passed (23 tests), as did four pin history checks.
The detached switched supply and board-free Z80 bank spacing are tracked
separately upstream. This update covers the seated Z80 baseline.
