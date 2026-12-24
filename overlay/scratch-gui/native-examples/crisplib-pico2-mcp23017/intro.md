# Pico 2 · MCP23017 port expander

Pulse the LED, then turn it off. The program reads back the LED output and the input with its internal pull-up enabled. GP5 is SCL and GP4 is SDA. The device address is 0x20. Start Simulation and look for SENSOR OK (SENSOR-OK in CrispLogo) in the Controller serial console.

GPA0 drives the LED through a resistor. GPA1 uses the expander’s internal pull-up.

[API and language examples](https://github.com/CrispStrobe/CrispLib/blob/main/docs/circuit-api/mcp23017.md)
