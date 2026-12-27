# Wait for the Cowgol numeric console output

Codex claims `scripts/verify-code-compiled-wasm.mjs` from `0f350d79e6` in
`/Volumes/PortableSSD/crispwright-cowgol-console.dqJGRP`. **Status: ACTIVE**

The production run for #3030 observed the Cowgol banner and the completed Code
status before Controller painted the signed integer results. Synchronize the
existing browser assertion with the rendered console text. Keep the fixture,
expected values, instruction engine and timeout unchanged.

[Failing browser job](https://github.com/CrispStrobe/crispwright/actions/runs/52021731463/job/160854017714)
