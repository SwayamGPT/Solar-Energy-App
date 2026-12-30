# Solar Energy App

A dashboard for a solar energy system: energy use, environmental impact, maintenance, microgrid status and emergency alerts. It runs on simulated data, and a version for a Raspberry Pi with sensors is included.

Built with React, Vite and Recharts.

## Run it

Needs Node.js 22.13 or newer.

```bash
cd solar-energy-app
npm install
npm start          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm test` | Runs the tests once |
| `npm run build` | Production build in `build/` |
| `npm run preview` | Serves that build locally |

## Structure

| Path | What it is |
|---|---|
| `solar-energy-app/` | The app, with simulated data |
| `SimulatedDataApp.jsx` | Another version with simulated data |
| `App.js` | Live data over MQTT, from `ws://raspberrypi.local:9001` |
| `RashberryPiApp.js` | The Raspberry Pi publisher. It is Python code, despite the `.js` name |

## Use a Raspberry Pi

1. On the Pi, install an MQTT broker such as Mosquitto. Enable normal MQTT on port 1883 and WebSockets on port 9001.
2. Copy `RashberryPiApp.js` to the Pi as `publisher.py`.
3. Run `pip install "paho-mqtt<2"`, then `python publisher.py`.
4. In `solar-energy-app/`, run `npm install mqtt`. Replace the contents of `solar-energy-app/src/App.jsx` with `App.js`, and start the app.

The publisher sends random values to the `solar/...` topics. Replace them with your own sensor readings.

### Hardware

| Part | Quantity |
|---|---|
| Raspberry Pi 4 Model B, or 3B+ | 1 |
| Voltage sensor, such as ZMPT101B or INA219 | 1 |
| Smoke sensor, such as MQ-2 or MQ-135 | 1 |
| Resistors, 1 kΩ and 10 kΩ | A few |
| Jumper wires, male-to-male and male-to-female | 20 or more |
| Breadboard | 1 |
| Raspberry Pi power supply, 5 V 3 A | 1 |
| MicroSD card, 32 GB or more, Class 10 | 1 |

Optional:

- Heat sinks and a cooling fan (recommended)
- GPIO extension board
- Current sensor, such as ACS712, to measure energy use
- Temperature and humidity sensor, such as DHT22
- Relay module, 1 or 2 channels, to control devices
- Buzzer or LED for alerts
- Capacitors, 10 µF and 100 µF, for voltage stability

You also need Raspberry Pi OS on the SD card, a monitor and keyboard or VNC for the first setup, and a multimeter for testing.

## License

Copyright (c) Swayam Gupta. Source-available and free to use for any purpose. You may change your own copy and send pull requests, but you may not copy the code into another project or use it to build a clone. See [LICENSE](LICENSE) for the full terms.
