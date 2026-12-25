# Pico 2 · SHT3x temperature and humidity

Read temperature and humidity, and check that the unused address returns NACK. GP5 is SCL and GP4 is SDA. The device address is 0x44. Start Simulation and look for SENSOR OK (SENSOR-OK in CrispLogo) in the Controller serial console.

The simulated reading is −10.50 °C at 50.00% relative humidity.

[API and language examples](https://github.com/CrispStrobe/CrispLib/blob/main/docs/circuit-api/sht3x.md)
