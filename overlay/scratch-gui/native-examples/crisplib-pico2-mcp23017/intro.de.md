# Pico 2 · MCP23017-Portexpander

Das Programm schaltet die LED kurz ein und wieder aus und liest den Eingang mit internem Pull-up. SCL liegt an GP5, SDA an GP4. Die Geräteadresse ist 0x20. Starte die Simulation. In der seriellen Konsole unter Controller erscheint SENSOR OK (SENSOR-OK in CrispLogo).

GPA0 steuert die LED über einen Vorwiderstand. GPA1 nutzt den internen Pull-up des Expanders.

[API und Beispiele](https://github.com/CrispStrobe/CrispLib/blob/main/docs/circuit-api/mcp23017.md)
