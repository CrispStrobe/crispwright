# MC6809 PIA and serial echo

Select **Sim**, then close **RUN**. Toggle **PA0** and watch the LED at
**PB0**. Wait for the **MC6809 ACIA** console to print **>**, then send
one ASCII character. The program sends the character back to the console.

The program configures PIA port A for input and bit 0 of port B for output.
It reads PA0 at $A010 and writes that bit to PB0 at $A012. Between those
updates it reads the ACIA status at $A000 and echoes any received character
through the data register at $A001. The console sends bytes to the ACIA
inside the simulated trainer.

Open RUN to stop execution. Closing it again restarts the monitor from
$F000 and clears the previous output.
