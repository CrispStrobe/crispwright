# Wired 386DX Controller scheduling and supplier adoption

Status DONE. Codex at /private/tmp/cw-frame-app-1229 on perf/wired-controller-1229
from 8e06b63f07. Own Board and Circuit UI pins, derived references, locks,
fingerprints, census and package sources, direct Circuit workflow and tests,
the wired-386dx machine adapter and mirror, its tests and wired 386DX verifier.
Includes GUI COM1 attachment, MachineTerminal and both GUI mirrors, plus
test/machine-terminal-ui.test.mjs for input limits and locale changes.

Adopted [Board #1003](https://github.com/CrispStrobe/cw-board/pull/1003)
and [Circuit UI #335](https://github.com/CrispStrobe/cw-circuit-ui/pull/335).
With a fixed work timer the 18-byte Controller echo used two callbacks and
two text updates. Clock-stepped execution used 91 callbacks. Both emitted the
same bytes and stopped at phase 1457. These counts measure scheduling only.

Local checks passed for the memory, IRQ and COM1 lessons through the app
launcher, ATA recovery, 20 machine tests, 19 React terminal tests, 12 pin
and FreeDOS checks and two pin history checks. Verified package metadata,
Board census, mirror pairs and the Git blobs of the extracted sources
(524 Board and 567 Circuit UI files). No browser or full OS boot in this run.
