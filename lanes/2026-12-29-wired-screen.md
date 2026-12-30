# Wired 386DX keyboard and display

Status DONE. The Controller disk now handles Enter, Backspace, Tab and Esc
inside the guest. The current drive keeps its demo name across locale changes.
The assembly source in test/fixtures/wired-386dx-keyboard.asm is checked
against the shipped boot sector. English and German Machines help cover the keys.

The original disk failed the second-line assertion. All 21 machine controls
passed with the new disk on the app pins and again with cw-board 560f6981
and cw-circuit-ui 8959ec86. The scheduled CLI verifier passed i80386dx-pc
(3,217,227 phases) and i80386dx-vga (1,689,907 phases) on each pair.
The latter advances the guest while the screen is detached and checks the
replayed bands on reattachment. No supplier pin change in this lane.
