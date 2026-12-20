# Intel 8085 address latch and SRAM

1. Select **Sim**. Leave **ALE link** closed and close **RUN**.
2. Watch the green LED light once the CPU reads back $22 from $2001.
   The 8085 bus readout shows $11 at SRAM address $2000 and $22 at $2001.
3. Reopen this example to reload the SRAM image. Open **ALE link** before
   closing RUN. The latch now holds its old address byte. The stores
   never reach $2000 or $2001, and the LED stays dark.

The blue AD0–AD7 wires carry the low address while ALE is high. When ALE
falls, the 74HC373 holds that byte on the orange address wires. AD0–AD7
can then carry data while the SRAM still sees the same address.

The SRAM starts with the program at address $0000. A real 74HC32 gives
the SRAM an active-low select only when both A15 and IO/M are low. The program attempts a write
at $8000, outside that range. The SRAM should keep its original first
byte. A successful readback lights the LED through port $42.

The circuit slows the bus phases so they can be inspected with a scope.
