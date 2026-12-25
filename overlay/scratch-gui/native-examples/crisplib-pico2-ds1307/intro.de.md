# Pico 2 · DS1307-Echtzeituhr

SCL liegt an GP5, SDA an GP4. Die Geräteadresse ist 0x68. Starte die Simulation. In der seriellen Konsole unter Controller erscheint SENSOR OK (SENSOR-OK in CrispLogo).

Das Beispiel schreibt den 29. Februar 2024 um 12:34:56 und liest Datum und Uhrzeit zurück. Der Pegelwandler verbindet den 3,3-V-Bus mit der 5-V-Uhr.

[API und Beispiele](https://github.com/CrispStrobe/CrispLib/blob/main/docs/circuit-api/ds1307.md)
