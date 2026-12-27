# Repair anchor cleanup in the headless disk export probes

Codex claims the download doubles in the KIM-1 Pascal source, Pascal reopen,
CP/M Code, xKIM media and PDP-11 console probes in
`/Volumes/PortableSSD/crispwright-download-probes.m3kLLE`, from `afadfb845f`.
**Status: ACTIVE**

The SPI SD guest ran the edited program and returned to CP/M. The headless
probe then threw because its anchor lacks the browser's `remove()` method.
Support the current download cleanup contract in the test doubles and retain
the assertions on the filename and downloaded contents. No application
download handling or guest behavior changes.
