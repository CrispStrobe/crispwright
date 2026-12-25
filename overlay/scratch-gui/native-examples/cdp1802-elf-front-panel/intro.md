# CDP1802 COSMAC ELF

Select **Sim**, then close **RUN**. Close **EF1** to light the Q LED and
open it to turn the LED off. Allow a few instructions for the change.
The trainer executes 10 instructions per simulated second so you can
follow the program.

| Address | Instruction | Effect |
| --- | --- | --- |
| 0000 | BN1 0005 | Jump to REQ when EF1 is clear. |
| 0002 | SEQ | Set Q. |
| 0003 | BR 0000 | Sample EF1 again. |
| 0005 | REQ | Clear Q. |
| 0006 | BR 0000 | Sample EF1 again. |

Open **RUN** to enter **LOAD** and return R0 to $0000. **Deposit** writes
the hexadecimal byte at R0 and advances it once. Try depositing **7B** and
**00** in that order. Close RUN again to set Q with SEQ and wait at IDL,
even with EF1 open. Reopen this example to restore the saved program.
