# Functional 386 Controller keyboard delivery

Codex in /private/tmp/cw-worker-keys-1228 at 4a5dc67e1f. Status DONE.
Extend worker input PR #3067 with complete AT scan sequences and key release
backpressure. Own the i80386-worker-bench.js, debug-runner.js, debug-panel.jsx
and machine-console.jsx overlays and tracked mirrors, worker bench and machine
console window blur tests, and notes/386-machines.md. No supplier pin changes.

The Controller now admits whole AT key sequences and retries releases in
order. Other consoles retain their byte or matrix input. Eight new controls
failed on the previous PR head. A ninth checks the emulated 8042 port with
a stalled transport that resumes one byte at a time.

Ran the worker bench, machine console window blur and pointer UI, and both
pc-scancodes suites serially against Board 3f884c85. 115 passed, zero failed,
one opt-in OpenSE BASIC boot skipped. Both JSX files parsed, the runner
passed node --check and both tracked mirrors matched. No browser or DOS boot.
