# Pico 2 · DS1307 real-time clock

The program writes February 29, 2024 at 12:34:56 and reads it back.
GP5 is SCL, GP4 is SDA, and the clock address is 0x68. The level shifter
connects the 3.3 V Pico 2 bus to the 5 V clock.

Start Simulation and look for SENSOR OK (SENSOR-OK in CrispLogo) in the Controller serial console.

[API and language examples](https://github.com/CrispStrobe/CrispLib/blob/main/docs/circuit-api/ds1307.md)
