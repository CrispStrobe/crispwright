# Adopt the wired nested return-address lesson

Codex owns the pc119 supplier update from
`beda4371d37b9e8c271c6b4e5702a0386decb2be` in
`/Volumes/PortableSSD/agent-work/cw-pc119-20261227`. **Status: ACTIVE**

After cw-circuit-ui #323 and the corresponding sb3-creator publication,
adopt the sb3-creator pin, generated gallery and provenance, including
the W65C02 hint correction. Add the pc119 CLI sequence and fault checks
after #3051 releases the digital lessons file. Update the TTL-02 and
TTL-03 evidence in the breadboard roadmap. Keep the existing P0 lesson
changes, Board update and compiler assets separate.

The host candidate on `feat/pc119-gallery-cli` combines the unchanged #3051
head `5483c9730d` with the published gallery at `e4955524ea` after
cw-circuit-ui #323 merged. Keep this branch out of the PR queue until #3051
lands. Reconcile the supplier revisions in the fixture manifest with #3055
at intake. The current app packages already execute the saved circuit.

Local checks covered the PC and SP lamps, both conditional branches, reset
within CALL, an edited program, grounded RAM D0 and a missing RET up-clock.
All eleven observations passed. A separate damaged bench failed on the
return address despite the correct pointer increment. The endpoint and
placement checks covered the circuit corpus. These structural checks do
not establish functional coverage of every circuit. Both supplier sync
checks and the app mirror check passed.
