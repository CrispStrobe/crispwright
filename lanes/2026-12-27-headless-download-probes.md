# Repair anchor cleanup in the headless disk export probes

Codex claims the download doubles in the KIM-1 Pascal source, Pascal reopen,
CP/M Code, xKIM media and PDP-11 console probes in
`/Volumes/PortableSSD/crispwright-download-probes.m3kLLE`, from `afadfb845f`.
**Status: DONE**

The SPI SD guest ran the edited program and returned to CP/M. The headless
probe then threw because its anchor lacks the browser's `remove()` method.
Support the current download cleanup contract in the test doubles and retain
the assertions on the filename and downloaded contents. No application
download handling or guest behavior changes.

All five original doubles reproduced the missing method with Brickwright's real
download helper. All five patched doubles captured the expected bytes and
completed cleanup. The 22 download ownership tests passed, and Node parsed
all five scripts. In the separate SPI SD guest proof, edited Pascal exported
a 32 MiB disk, reopened it in a fresh guest and printed `48` again.
[Guest run record](https://github.com/CrispStrobe/crispwright/commit/fa54a0c427)
