# Functional breadboard lessons

Sol Circuits owns this lane from `2ab98c9a85f0f1938e8d0154172ad94f92765f6a` in
`/Volumes/PortableSSD/agent-work/bw-p0-wired-lessons-20261227`. **Status: DONE**

The app CLI verifies both published P0 ROMs and the two seated TTL lessons.
The clocked TTL runs show stack order, reset, wrap, CALL/RET control phases
and the exact effect of opening a count clock. The Z80 runs show the CRTC
frame, ACIA byte, one PS/2 write, two wire faults and a saved bench reopened
with working input. The W65C02 run checks Controller keys and electrical overrides. It measures
the rendered VDP glyph, VIA port B, silent PCM, 440 and 568 Hz and rejection
when VDP MODE is moved to A1.

The focused CLI regression and BASE-01 manifest checks passed with the
pinned Board and Circuit UI sources on this checkout. Supplier sources and
pins are unchanged. Headless checks exercise the shipped ROM and green-flag program,
including key priority, focus loss and restart. The trainer return-address
datapath remains open in the
[breadboard evidence](../docs/BREADBOARD-FIXTURES.md#app-cli-replay). Browser
and native UI qualification are pending.
