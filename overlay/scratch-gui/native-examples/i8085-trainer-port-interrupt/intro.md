# Intel 8085 port I/O and interrupts

Select **Sim**, then close **RUN**. Toggle **IN0** and watch **OUT0** follow
it. Close **RST 7.5** once to toggle **OUT1**. Open the switch before
closing it again. **TRAP** runs the same handler through a different entry
address. The readout shows the last accepted interrupt and its vector.

The program enables interrupts, reads bit 0 of port $42 with IN, combines
it with the indicator held in register B, and writes both bits back with
OUT. RST 7.5 enters at $003C. TRAP enters at $0024 and jumps to $003C.
The handler flips bit 1 in register B, executes EI and returns to the loop.
The next maskable interrupt can enter after RET.

The trainer header exposes port I/O and interrupt inputs. The 8085 core
models the address latch internally. The circuit drawing shows the
switches and indicator outputs used by this exercise.
