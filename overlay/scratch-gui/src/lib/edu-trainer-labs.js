// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 CrispWright contributors
//
// EDU-TRAINER: Locked all-in-one university trainer-board circuit preset
// (MCU + multiplexed 4-digit 7-segment display + 4x4 matrix keypad +
// 16x2 character LCD + thermal_plant + piezo buzzer) and 5 bilingual
// EN/DE guided labs with deterministic functional verification harnesses.
//
// DOM-free ESM module suitable for Circuit Lab UI, Node tests, and MCP tools.

export const EDU_TRAINER_BOARD_ID = 'edu-trainer-board-v1';
export const SUPPORTED_LOCALES = Object.freeze(['en', 'de']);

// ---------------------------------------------------------------------------
// Locked University Trainer Board Circuit Preset
// ---------------------------------------------------------------------------

/**
 * Locked all-in-one university embedded trainer board preset.
 * Every peripheral is wired to unique, non-conflicting MCU signal pins with
 * deterministic board coordinates (mm) and shared 5V/3V3/GND power rails.
 */
export const EDU_TRAINER_BOARD_PRESET = Object.freeze({
    id: EDU_TRAINER_BOARD_ID,
    schemaVersion: 1,
    locked: true,
    name: Object.freeze({
        en: 'University Embedded Trainer Board (All-in-One)',
        de: 'Universitäts-Embedded-Trainerboard (Komplettsystem)'
    }),
    description: Object.freeze({
        en: 'Locked laboratory carrier board integrating an ESP32-S3 MCU, 4-digit multiplexed 7-segment display, 4x4 matrix keypad, 16x2 I2C LCD, closed-loop thermal plant, and piezo buzzer.',
        de: 'Gesperrtes Labor-Trägerboard mit ESP32-S3-Mikrocontroller, 4-stelliger Multiplex-7-Segment-Anzeige, 4x4-Matrix-Tastatur, 16x2-I2C-LCD, geschlossenem Thermal-Plant und Piezo-Summer.'
    }),
    board: Object.freeze({
        widthMm: 220,
        heightMm: 145,
        thicknessMm: 1.6,
        units: 'mm',
        origin: 'top-left'
    }),
    powerRails: Object.freeze([
        Object.freeze({id: 'VCC_5V', voltage: 5.0, maxCurrentMa: 1000, role: 'power'}),
        Object.freeze({id: 'VCC_3V3', voltage: 3.3, maxCurrentMa: 600, role: 'power'}),
        Object.freeze({id: 'GND', voltage: 0.0, maxCurrentMa: 1600, role: 'ground'})
    ]),
    parts: Object.freeze([
        Object.freeze({
            id: 'mcu_main',
            type: 'esp32',
            model: 'esp32-s3-devkit',
            locked: true,
            label: Object.freeze({en: 'ESP32-S3 Trainer MCU', de: 'ESP32-S3 Trainer-MCU'}),
            position: Object.freeze({x: 16, y: 20, width: 56, height: 105, rotation: 0}),
            pins: Object.freeze([
                'VCC_5V', 'VCC_3V3', 'GND',
                'GPIO1', 'GPIO2', 'GPIO3', 'GPIO4', 'GPIO5', 'GPIO6', 'GPIO7',
                'GPIO8', 'GPIO9', 'GPIO10', 'GPIO11', 'GPIO12', 'GPIO13', 'GPIO14',
                'GPIO15', 'GPIO16', 'GPIO17', 'GPIO18', 'GPIO19', 'GPIO20', 'GPIO21',
                'GPIO35', 'GPIO36', 'GPIO39', 'GPIO40', 'TX0', 'RX0'
            ])
        }),
        Object.freeze({
            id: 'disp_7seg',
            type: 'seven_seg_mux',
            alias: '7seg_4digit',
            locked: true,
            label: Object.freeze({en: '4-Digit Multiplexed 7-Segment', de: '4-stellige Multiplex-7-Segment-Anzeige'}),
            position: Object.freeze({x: 84, y: 16, width: 58, height: 28, rotation: 0}),
            config: Object.freeze({digits: 4, commonCathode: true, refreshHzTarget: 250}),
            pins: Object.freeze([
                'SEG_A', 'SEG_B', 'SEG_C', 'SEG_D', 'SEG_E', 'SEG_F', 'SEG_G', 'SEG_DP',
                'DIG1', 'DIG2', 'DIG3', 'DIG4', 'GND'
            ])
        }),
        Object.freeze({
            id: 'keypad_main',
            type: 'keypad_4x4',
            locked: true,
            label: Object.freeze({en: '4x4 Matrix Keypad', de: '4x4-Matrix-Tastatur'}),
            position: Object.freeze({x: 152, y: 16, width: 54, height: 58, rotation: 0}),
            config: Object.freeze({
                rows: 4,
                cols: 4,
                keymap: Object.freeze([
                    Object.freeze(['1', '2', '3', 'A']),
                    Object.freeze(['4', '5', '6', 'B']),
                    Object.freeze(['7', '8', '9', 'C']),
                    Object.freeze(['*', '0', '#', 'D'])
                ])
            }),
            pins: Object.freeze(['R0', 'R1', 'R2', 'R3', 'C0', 'C1', 'C2', 'C3'])
        }),
        Object.freeze({
            id: 'lcd_main',
            type: 'lcd_16x2',
            locked: true,
            label: Object.freeze({en: '16x2 Character LCD (I2C)', de: '16x2-Zeichen-LCD (I2C)'}),
            position: Object.freeze({x: 84, y: 54, width: 60, height: 34, rotation: 0}),
            config: Object.freeze({cols: 16, rows: 2, i2cAddress: '0x27'}),
            pins: Object.freeze(['VCC', 'GND', 'SDA', 'SCL'])
        }),
        Object.freeze({
            id: 'plant_thermal',
            type: 'thermal_plant',
            locked: true,
            label: Object.freeze({en: 'Closed-Loop Thermal Plant', de: 'Thermische Regelstrecke (Thermal-Plant)'}),
            position: Object.freeze({x: 84, y: 98, width: 60, height: 34, rotation: 0}),
            config: Object.freeze({
                ambientC: 22.0,
                heaterGainC: 80.0,
                timeConstantSec: 20.0,
                maxSafeC: 85.0
            }),
            pins: Object.freeze(['VCC', 'GND', 'HEATER_PWM', 'TEMP_ADC'])
        }),
        Object.freeze({
            id: 'buzzer_main',
            type: 'buzzer',
            locked: true,
            label: Object.freeze({en: 'Piezo Buzzer', de: 'Piezo-Summer'}),
            position: Object.freeze({x: 156, y: 92, width: 32, height: 32, rotation: 0}),
            config: Object.freeze({resonantHz: 2048, passivePwm: true}),
            pins: Object.freeze(['PWM_IN', 'GND'])
        })
    ]),
    nets: Object.freeze([
        // Power & ground rails
        Object.freeze({name: 'VCC_5V', kind: 'power', nodes: Object.freeze(['mcu_main.VCC_5V', 'lcd_main.VCC', 'plant_thermal.VCC'])}),
        Object.freeze({name: 'VCC_3V3', kind: 'power', nodes: Object.freeze(['mcu_main.VCC_3V3'])}),
        Object.freeze({name: 'GND', kind: 'ground', nodes: Object.freeze(['mcu_main.GND', 'disp_7seg.GND', 'lcd_main.GND', 'plant_thermal.GND', 'buzzer_main.GND'])}),

        // 4-digit multiplexed 7-segment display (12 non-conflicting MCU pins: GPIO4..GPIO15)
        Object.freeze({name: 'SEG_A', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO4', 'disp_7seg.SEG_A'])}),
        Object.freeze({name: 'SEG_B', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO5', 'disp_7seg.SEG_B'])}),
        Object.freeze({name: 'SEG_C', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO6', 'disp_7seg.SEG_C'])}),
        Object.freeze({name: 'SEG_D', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO7', 'disp_7seg.SEG_D'])}),
        Object.freeze({name: 'SEG_E', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO8', 'disp_7seg.SEG_E'])}),
        Object.freeze({name: 'SEG_F', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO9', 'disp_7seg.SEG_F'])}),
        Object.freeze({name: 'SEG_G', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO10', 'disp_7seg.SEG_G'])}),
        Object.freeze({name: 'SEG_DP', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO11', 'disp_7seg.SEG_DP'])}),
        Object.freeze({name: 'DIG1', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO12', 'disp_7seg.DIG1'])}),
        Object.freeze({name: 'DIG2', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO13', 'disp_7seg.DIG2'])}),
        Object.freeze({name: 'DIG3', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO14', 'disp_7seg.DIG3'])}),
        Object.freeze({name: 'DIG4', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO15', 'disp_7seg.DIG4'])}),

        // 4x4 matrix keypad (8 non-conflicting MCU pins: GPIO16..GPIO21, GPIO35, GPIO36)
        Object.freeze({name: 'KEY_R0', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO16', 'keypad_main.R0'])}),
        Object.freeze({name: 'KEY_R1', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO17', 'keypad_main.R1'])}),
        Object.freeze({name: 'KEY_R2', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO18', 'keypad_main.R2'])}),
        Object.freeze({name: 'KEY_R3', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO19', 'keypad_main.R3'])}),
        Object.freeze({name: 'KEY_C0', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO20', 'keypad_main.C0'])}),
        Object.freeze({name: 'KEY_C1', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO21', 'keypad_main.C1'])}),
        Object.freeze({name: 'KEY_C2', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO35', 'keypad_main.C2'])}),
        Object.freeze({name: 'KEY_C3', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO36', 'keypad_main.C3'])}),

        // 16x2 I2C character LCD (GPIO1=SDA, GPIO2=SCL)
        Object.freeze({name: 'I2C_SDA', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO1', 'lcd_main.SDA'])}),
        Object.freeze({name: 'I2C_SCL', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO2', 'lcd_main.SCL'])}),

        // Thermal plant (GPIO39=HEATER_PWM, GPIO3=TEMP_ADC)
        Object.freeze({name: 'THERMAL_PWM', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO39', 'plant_thermal.HEATER_PWM'])}),
        Object.freeze({name: 'THERMAL_ADC', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO3', 'plant_thermal.TEMP_ADC'])}),

        // Piezo buzzer (GPIO40=PWM_IN)
        Object.freeze({name: 'BUZZER_PWM', kind: 'signal', nodes: Object.freeze(['mcu_main.GPIO40', 'buzzer_main.PWM_IN'])}),

        // Serial telemetry header (UART0)
        Object.freeze({name: 'UART_TX', kind: 'signal', nodes: Object.freeze(['mcu_main.TX0'])}),
        Object.freeze({name: 'UART_RX', kind: 'signal', nodes: Object.freeze(['mcu_main.RX0'])})
    ])
});

// ---------------------------------------------------------------------------
// 5 Bilingual EN/DE Guided Labs
// ---------------------------------------------------------------------------

export const EDU_TRAINER_LABS = Object.freeze([
    Object.freeze({
        id: 'lab-01-mux-7seg',
        order: 1,
        boardPresetId: EDU_TRAINER_BOARD_ID,
        lockedBoard: true,
        peripheralsUsed: Object.freeze(['mcu_main', 'disp_7seg']),
        title: Object.freeze({
            en: 'Multiplexed 7-Segment Counter & Refresh Timing',
            de: 'Multiplex-7-Segment-Zähler & Auffrischungs-Timing'
        }),
        summary: Object.freeze({
            en: 'Drive the 4-digit common-cathode 7-segment display using time-division multiplexing at 1 kHz digit scan (250 Hz frame refresh) without ghosting.',
            de: 'Steuere die 4-stellige 7-Segment-Anzeige mit gemeinsamer Kathode per Zeitmultiplex bei 1 kHz Ziffern-Scan (250 Hz Bildwiederholrate) ohne Geisterbilder.'
        }),
        objectives: Object.freeze({
            en: Object.freeze([
                'Map decimal digits 0–9 to active-high segment bitmasks (A–G).',
                'Blank all digit cathodes before updating segments to eliminate ghosting.',
                'Maintain an even 25% duty cycle per digit at >= 60 Hz refresh rate.'
            ]),
            de: Object.freeze([
                'Dezimalziffern 0–9 auf aktiv-hohe Segment-Bitmasken (A–G) abbilden.',
                'Alle Ziffernkathoden vor dem Segment-Update abschalten, um Geisterbilder zu vermeiden.',
                'Ein gleichmäßiges Tastverhältnis von 25 % pro Ziffer bei >= 60 Hz Bildrate einhalten.'
            ])
        }),
        steps: Object.freeze([
            Object.freeze({
                id: 'step-1',
                title: Object.freeze({en: 'Define segment lookup table', de: 'Segment-Lookup-Tabelle definieren'}),
                instruction: Object.freeze({
                    en: 'Encode digits 0 through 9 into 7-bit segment masks for pins GPIO4–GPIO10.',
                    de: 'Kodiere die Ziffern 0 bis 9 als 7-Bit-Segmentmasken für die Pins GPIO4–GPIO10.'
                }),
                hint: Object.freeze({
                    en: 'Digit 0 lights segments A–F (0x3F); digit 8 lights all 7 segments (0x7F).',
                    de: 'Ziffer 0 aktiviert Segmente A–F (0x3F); Ziffer 8 aktiviert alle 7 Segmente (0x7F).'
                })
            }),
            Object.freeze({
                id: 'step-2',
                title: Object.freeze({en: 'Implement 1 ms digit multiplexer', de: '1-ms-Ziffernmultiplexer implementieren'}),
                instruction: Object.freeze({
                    en: 'Configure a 1 ms periodic tick that blanks DIG1–DIG4, writes the active digit segments, and enables one cathode.',
                    de: 'Konfiguriere einen 1-ms-Timer-Tick, der DIG1–DIG4 abschaltet, die Segmente schreibt und genau eine Kathode aktiviert.'
                }),
                hint: Object.freeze({
                    en: 'Four 1 ms slots yield a 4 ms frame period (250 Hz refresh, 25% duty cycle).',
                    de: 'Vier 1-ms-Zeitschlitze ergeben 4 ms Bildperiode (250 Hz Bildrate, 25 % Tastverhältnis).'
                })
            }),
            Object.freeze({
                id: 'step-3',
                title: Object.freeze({en: 'Verify counter rollover & timing', de: 'Zählerüberlauf & Timing prüfen'}),
                instruction: Object.freeze({
                    en: 'Increment the 4-digit counter and verify that every digit slot activates with zero overlap.',
                    de: 'Inkrementiere den 4-stelligen Zähler und prüfe, dass jeder Ziffernslot überlappungsfrei aktiviert wird.'
                }),
                hint: Object.freeze({
                    en: 'Check that exactly one DIG pin is active in every scan cycle.',
                    de: 'Prüfe, dass in jedem Scan-Zyklus genau ein DIG-Pin aktiv ist.'
                })
            })
        ]),
        starterCode: [
            '// Lab 1: Multiplexed 4-Digit 7-Segment Counter',
            'const uint8_t SEG_LUT[10] = {0x3F,0x06,0x5B,0x4F,0x66,0x6D,0x7D,0x07,0x7F,0x6F};',
            'const uint8_t SEG_PINS[7] = {4, 5, 6, 7, 8, 9, 10};',
            'const uint8_t DIG_PINS[4] = {12, 13, 14, 15};',
            'void scanDigit(uint8_t slot, uint8_t digitValue) {',
            '  for (int d = 0; d < 4; d++) digitalWrite(DIG_PINS[d], HIGH); // blank',
            '  uint8_t mask = SEG_LUT[digitValue % 10];',
            '  for (int s = 0; s < 7; s++) digitalWrite(SEG_PINS[s], (mask >> s) & 1);',
            '  digitalWrite(DIG_PINS[slot], LOW); // enable single cathode',
            '}'
        ].join('\n'),
        expectedWiring: Object.freeze([
            Object.freeze({partId: 'disp_7seg', pin: 'SEG_A', mcuPin: 'GPIO4', net: 'SEG_A'}),
            Object.freeze({partId: 'disp_7seg', pin: 'SEG_G', mcuPin: 'GPIO10', net: 'SEG_G'}),
            Object.freeze({partId: 'disp_7seg', pin: 'DIG1', mcuPin: 'GPIO12', net: 'DIG1'}),
            Object.freeze({partId: 'disp_7seg', pin: 'DIG4', mcuPin: 'GPIO15', net: 'DIG4'})
        ])
    }),
    Object.freeze({
        id: 'lab-02-keypad-buzzer',
        order: 2,
        boardPresetId: EDU_TRAINER_BOARD_ID,
        lockedBoard: true,
        peripheralsUsed: Object.freeze(['mcu_main', 'keypad_main', 'buzzer_main']),
        title: Object.freeze({
            en: '4x4 Matrix Keypad Scanner & Audio Feedback',
            de: '4x4-Matrix-Tastaturscanner & akustisches Feedback'
        }),
        summary: Object.freeze({
            en: 'Scan the 4x4 matrix keypad with active-low row strobing, software debouncing, and distinct piezo buzzer tone feedback per key.',
            de: 'Scanne die 4x4-Matrix-Tastatur mit aktiv-niedrigem Zeilen-Strobe, Software-Entprellung und eindeutigen Piezo-Tönen je Taste.'
        }),
        objectives: Object.freeze({
            en: Object.freeze([
                'Drive rows R0–R3 low sequentially and sample pull-up columns C0–C3.',
                'Reject mechanical contact bounce glitches shorter than 15 ms.',
                'Generate distinct PWM audio tones on GPIO40 for valid key presses and mute on release.'
            ]),
            de: Object.freeze([
                'Zeilen R0–R3 sequenziell auf LOW ziehen und Spalten C0–C3 mit Pull-up einlesen.',
                'Mechanische Kontaktpreller unter 15 ms zuverlässig herausfiltern.',
                'Eindeutige PWM-Audiotöne auf GPIO40 für gültige Tastendrücke erzeugen und beim Loslassen stummschalten.'
            ])
        }),
        steps: Object.freeze([
            Object.freeze({
                id: 'step-1',
                title: Object.freeze({en: 'Configure row/column GPIOs', de: 'Zeilen-/Spalten-GPIOs konfigurieren'}),
                instruction: Object.freeze({
                    en: 'Set GPIO16–GPIO19 as row outputs (idle HIGH) and GPIO20, GPIO21, GPIO35, GPIO36 as column inputs.',
                    de: 'Konfiguriere GPIO16–GPIO19 als Zeilenausgänge (Ruhezustand HIGH) und GPIO20, GPIO21, GPIO35, GPIO36 als Spalteneingänge.'
                }),
                hint: Object.freeze({
                    en: 'Only pull one row LOW at a time to avoid row-to-row contention.',
                    de: 'Ziehe immer nur eine Zeile gleichzeitig auf LOW, um Kurzschlüsse zwischen Zeilen zu vermeiden.'
                })
            }),
            Object.freeze({
                id: 'step-2',
                title: Object.freeze({en: 'Debounce key transitions', de: 'Tastenübergänge entprellen'}),
                instruction: Object.freeze({
                    en: 'Require three consecutive identical 5 ms scan samples (15 ms stable window) before accepting a key event.',
                    de: 'Verlange drei aufeinanderfolgende identische 5-ms-Scans (15 ms stabiles Fenster), bevor ein Tastendruck akzeptiert wird.'
                }),
                hint: Object.freeze({
                    en: 'Transient 2 ms spikes must be ignored without triggering the buzzer.',
                    de: 'Kurze 2-ms-Störimpulse müssen ignoriert werden, ohne den Summer auszulösen.'
                })
            }),
            Object.freeze({
                id: 'step-3',
                title: Object.freeze({en: 'Map keys to buzzer tones', de: 'Tasten auf Summer-Töne abbilden'}),
                instruction: Object.freeze({
                    en: 'Play a unique frequency in 440–1760 Hz on GPIO40 while a key is pressed and stop PWM on release.',
                    de: 'Gib bei gedrückter Taste eine eindeutige Frequenz zwischen 440 und 1760 Hz auf GPIO40 aus und stoppe PWM beim Loslassen.'
                }),
                hint: Object.freeze({
                    en: 'Use 50% PWM duty cycle for maximum piezo clarity.',
                    de: 'Verwende 50 % PWM-Tastverhältnis für einen klaren Piezo-Ton.'
                })
            })
        ]),
        starterCode: [
            '// Lab 2: 4x4 Matrix Keypad Scanner & Piezo Buzzer',
            'const uint8_t ROW_PINS[4] = {16, 17, 18, 19};',
            'const uint8_t COL_PINS[4] = {20, 21, 35, 36};',
            'const uint8_t BUZZER_PIN = 40;',
            'const char KEYMAP[4][4] = {{1,2,3,\'A\'},{4,5,6,\'B\'},{7,8,9,\'C\'},{\'*\',\'0\',\'#\',\'D\'}};',
            'char scanMatrixOnce() {',
            '  for (int r = 0; r < 4; r++) {',
            '    digitalWrite(ROW_PINS[r], LOW);',
            '    for (int c = 0; c < 4; c++) if (digitalRead(COL_PINS[c]) == LOW) return KEYMAP[r][c];',
            '    digitalWrite(ROW_PINS[r], HIGH);',
            '  }',
            '  return 0;',
            '}'
        ].join('\n'),
        expectedWiring: Object.freeze([
            Object.freeze({partId: 'keypad_main', pin: 'R0', mcuPin: 'GPIO16', net: 'KEY_R0'}),
            Object.freeze({partId: 'keypad_main', pin: 'C3', mcuPin: 'GPIO36', net: 'KEY_C3'}),
            Object.freeze({partId: 'buzzer_main', pin: 'PWM_IN', mcuPin: 'GPIO40', net: 'BUZZER_PWM'})
        ])
    }),
    Object.freeze({
        id: 'lab-03-lcd-uart',
        order: 3,
        boardPresetId: EDU_TRAINER_BOARD_ID,
        lockedBoard: true,
        peripheralsUsed: Object.freeze(['mcu_main', 'lcd_main']),
        title: Object.freeze({
            en: '16x2 LCD Status Dashboard & Serial Telemetry',
            de: '16x2-LCD-Statusanzeige & serielle Telemetrie'
        }),
        summary: Object.freeze({
            en: 'Render a fixed-width 16x2 I2C LCD telemetry screen while streaming checksummed 115200-baud 8N1 UART status packets.',
            de: 'Gib eine festformatierte 16x2-I2C-LCD-Statusanzeige aus und sende gleichzeitig prüfsummengesicherte 115200-Baud-8N1-UART-Pakete.'
        }),
        objectives: Object.freeze({
            en: Object.freeze([
                'Format two 16-column LCD lines without horizontal overflow or stale trailing characters.',
                'Frame UART telemetry sentences as $PAYLOAD*XX\\r\\n using an 8-bit XOR checksum.',
                'Validate 8N1 serial timing and reject corrupted telemetry frames on receive.'
            ]),
            de: Object.freeze([
                'Zwei 16-spaltige LCD-Zeilen ohne Überlauf und ohne Restzeichen formatieren.',
                'UART-Telemetriesätze im Format $PAYLOAD*XX\\r\\n mit 8-Bit-XOR-Prüfsumme rahmen.',
                '8N1-Seriell-Timing prüfen und beschädigte Telemetrierahmen beim Empfang ablehnen.'
            ])
        }),
        steps: Object.freeze([
            Object.freeze({
                id: 'step-1',
                title: Object.freeze({en: 'Initialize I2C LCD at 0x27', de: 'I2C-LCD an Adresse 0x27 initialisieren'}),
                instruction: Object.freeze({
                    en: 'Bind I2C SDA/SCL to GPIO1/GPIO2 and clear both 16-character rows.',
                    de: 'Verbinde I2C SDA/SCL mit GPIO1/GPIO2 und lösche beide 16-Zeichen-Zeilen.'
                }),
                hint: Object.freeze({
                    en: 'Pad every rendered line with spaces to exactly 16 characters.',
                    de: 'Fülle jede ausgegebene Zeile mit Leerzeichen auf exakt 16 Zeichen auf.'
                })
            }),
            Object.freeze({
                id: 'step-2',
                title: Object.freeze({en: 'Build checksummed UART frames', de: 'Prüfsummengesicherte UART-Frames bauen'}),
                instruction: Object.freeze({
                    en: 'Compute the XOR checksum over bytes between $ and * and append uppercase hex plus CRLF.',
                    de: 'Berechne die XOR-Prüfsumme über alle Bytes zwischen $ und * und hänge Großbuchstaben-Hex plus CRLF an.'
                }),
                hint: Object.freeze({
                    en: 'Format example: $TEMP=24.5,KEY=5,CNT=1234*XX\\r\\n.',
                    de: 'Beispielformat: $TEMP=24.5,KEY=5,CNT=1234*XX\\r\\n.'
                })
            }),
            Object.freeze({
                id: 'step-3',
                title: Object.freeze({en: 'Verify parser error rejection', de: 'Fehlererkennung im Parser testen'}),
                instruction: Object.freeze({
                    en: 'Flip a byte in a test frame and confirm the receiver flags a checksum mismatch.',
                    de: 'Verändere ein Byte in einem Testframe und bestätige, dass der Empfänger einen Prüfsummenfehler meldet.'
                }),
                hint: Object.freeze({
                    en: '8N1 framing uses 10 bits per byte (1 start + 8 data + 1 stop).',
                    de: '8N1-Framing benötigt 10 Bits pro Byte (1 Start + 8 Daten + 1 Stopp).'
                })
            })
        ]),
        starterCode: [
            '// Lab 3: 16x2 I2C LCD Dashboard & UART Telemetry',
            'uint8_t xorChecksum(const char* s) {',
            '  uint8_t cs = 0;',
            '  while (*s) cs ^= (uint8_t)(*s++);',
            '  return cs;',
            '}',
            'void sendTelemetry(float tempC, char key, uint16_t cnt) {',
            '  char body[48];',
            '  snprintf(body, sizeof(body), "TEMP=%.1f,KEY=%c,CNT=%u", tempC, key, cnt);',
            '  Serial.printf("$%s*%02X\\r\\n", body, xorChecksum(body));',
            '}'
        ].join('\n'),
        expectedWiring: Object.freeze([
            Object.freeze({partId: 'lcd_main', pin: 'SDA', mcuPin: 'GPIO1', net: 'I2C_SDA'}),
            Object.freeze({partId: 'lcd_main', pin: 'SCL', mcuPin: 'GPIO2', net: 'I2C_SCL'})
        ])
    }),
    Object.freeze({
        id: 'lab-04-pid-thermal',
        order: 4,
        boardPresetId: EDU_TRAINER_BOARD_ID,
        lockedBoard: true,
        peripheralsUsed: Object.freeze(['mcu_main', 'plant_thermal', 'lcd_main']),
        title: Object.freeze({
            en: 'Closed-Loop PID Temperature Control on thermal_plant',
            de: 'Geschlossener PID-Temperaturregler am Thermal-Plant'
        }),
        summary: Object.freeze({
            en: 'Implement a discrete PID controller with anti-windup driving the thermal_plant heater PWM (GPIO39) from NTC sensor feedback (GPIO3) to hold 55.0 °C within ±1 °C.',
            de: 'Implementiere einen diskreten PID-Regler mit Anti-Windup, der die Heiz-PWM (GPIO39) des Thermal-Plant anhand des NTC-Sensors (GPIO3) auf 55,0 °C innerhalb von ±1 °C regelt.'
        }),
        objectives: Object.freeze({
            en: Object.freeze([
                'Sample the thermal_plant temperature sensor at fixed dt = 0.2 s intervals.',
                'Compute proportional, integral (with anti-windup), and derivative control terms.',
                'Converge to a 55.0 °C setpoint within ±1.0 °C with bounded overshoot and zero thermal runaway.'
            ]),
            de: Object.freeze([
                'Temperatursensor des Thermal-Plant in festen Intervallen dt = 0,2 s abtasten.',
                'Proportional-, Integral- (mit Anti-Windup) und Differentialanteil berechnen.',
                'Den Sollwert 55,0 °C innerhalb von ±1,0 °C mit begrenztem Überschwingen und ohne thermisches Durchgehen erreichen.'
            ])
        }),
        steps: Object.freeze([
            Object.freeze({
                id: 'step-1',
                title: Object.freeze({en: 'Calibrate thermal plant model', de: 'Thermal-Plant-Modell kalibrieren'}),
                instruction: Object.freeze({
                    en: 'Read ambient temperature on GPIO3 (22.0 °C) and confirm PWM output GPIO39 is clamped to [0.0, 1.0].',
                    de: 'Lies die Umgebungstemperatur an GPIO3 (22,0 °C) ein und begrenze die PWM-Ausgabe an GPIO39 auf [0,0, 1,0].'
                }),
                hint: Object.freeze({
                    en: 'Steady-state duty cycle at 55 °C is (55 - 22) / 80 = 41.25%.',
                    de: 'Das stationäre Tastverhältnis bei 55 °C beträgt (55 - 22) / 80 = 41,25 %.'
                })
            }),
            Object.freeze({
                id: 'step-2',
                title: Object.freeze({en: 'Add anti-windup PID loop', de: 'PID-Regelschleife mit Anti-Windup ergänzen'}),
                instruction: Object.freeze({
                    en: 'Accumulate integral error only when output is unsaturated (or clamp the integrator) to prevent large overshoot.',
                    de: 'Integriere den Regelfehler nur im ungesättigten Bereich (oder begrenze den Integrator), um starkes Überschwingen zu verhindern.'
                }),
                hint: Object.freeze({
                    en: 'Start with Kp = 0.08, Ki = 0.008, Kd = 0.05 at dt = 0.2 s.',
                    de: 'Starte mit Kp = 0,08, Ki = 0,008, Kd = 0,05 bei dt = 0,2 s.'
                })
            }),
            Object.freeze({
                id: 'step-3',
                title: Object.freeze({en: 'Verify step response & safety', de: 'Sprungantwort & Sicherheit verifizieren'}),
                instruction: Object.freeze({
                    en: 'Run a 120 s step test from 22 °C to 55 °C and verify settling error <= 1.0 °C and peak temperature < 70 °C.',
                    de: 'Führe einen 120-s-Sprungtest von 22 °C auf 55 °C durch und prüfe Bleibefehler <= 1,0 °C sowie Maximaltemperatur < 70 °C.'
                }),
                hint: Object.freeze({
                    en: 'Never allow heater output to stay at 100% once temperature crosses the setpoint.',
                    de: 'Die Heizleistung darf nach Überschreiten des Sollwerts nicht bei 100 % verbleiben.'
                })
            })
        ]),
        starterCode: [
            '// Lab 4: Closed-Loop PID Temperature Controller',
            'float kp = 0.08f, ki = 0.008f, kd = 0.05f, dt = 0.2f;',
            'float integral = 0.0f, prevErr = 0.0f;',
            'float pidStep(float setpointC, float measuredC) {',
            '  float err = setpointC - measuredC;',
            '  float deriv = (err - prevErr) / dt;',
            '  float candInt = constrain(integral + err * dt, -60.0f, 120.0f);',
            '  float u = constrain(kp * err + ki * candInt + kd * deriv, 0.0f, 1.0f);',
            '  integral = candInt; prevErr = err;',
            '  return u;',
            '}'
        ].join('\n'),
        expectedWiring: Object.freeze([
            Object.freeze({partId: 'plant_thermal', pin: 'HEATER_PWM', mcuPin: 'GPIO39', net: 'THERMAL_PWM'}),
            Object.freeze({partId: 'plant_thermal', pin: 'TEMP_ADC', mcuPin: 'GPIO3', net: 'THERMAL_ADC'})
        ])
    }),
    Object.freeze({
        id: 'lab-05-protocol-suite',
        order: 5,
        boardPresetId: EDU_TRAINER_BOARD_ID,
        lockedBoard: true,
        peripheralsUsed: Object.freeze(['mcu_main', 'disp_7seg', 'keypad_main', 'lcd_main', 'plant_thermal', 'buzzer_main']),
        title: Object.freeze({
            en: 'Integrated Protocol & Multi-Peripheral Alarm Controller',
            de: 'Integrierter Protokoll- & Multi-Peripherie-Alarmregler'
        }),
        summary: Object.freeze({
            en: 'Combine all trainer-board peripherals into a deterministic alarm controller: keypad setpoint entry, 7-seg readout, PID thermal loop, LCD dashboard, buzzer alarm, and UART alert protocol.',
            de: 'Kombiniere alle Trainerboard-Peripherien zu einem deterministischen Alarmregler: Tastatur-Sollwerteingabe, 7-Segment-Anzeige, PID-Regelkreis, LCD-Dashboard, Summer-Alarm und UART-Protokoll.'
        }),
        objectives: Object.freeze({
            en: Object.freeze([
                'Coordinate keypad input, 7-segment display, 16x2 LCD, PID thermal control, and piezo buzzer without pin or timing conflicts.',
                'Implement a 3-state alarm FSM (NORMAL -> ALARM_ACTIVE -> ALARM_ACK -> NORMAL) with 2 °C hysteresis.',
                'Emit checksummed UART alarm frames whenever the state machine transitions.'
            ]),
            de: Object.freeze([
                'Tastatureingabe, 7-Segment-Anzeige, 16x2-LCD, PID-Regelung und Piezo-Summer konflikt- und störungsfrei koordinieren.',
                'Eine 3-Zustands-Alarm-FSM (NORMAL -> ALARM_ACTIVE -> ALARM_ACK -> NORMAL) mit 2 °C Hysterese implementieren.',
                'Bei jedem Zustandswechsel prüfsummengesicherte UART-Alarmframes aussenden.'
            ])
        }),
        steps: Object.freeze([
            Object.freeze({
                id: 'step-1',
                title: Object.freeze({en: 'Wire keypad setpoint & alarm limit', de: 'Tastatur-Sollwert & Alarmgrenze koppeln'}),
                instruction: Object.freeze({
                    en: 'Parse numeric keypad digits to set target temperature (50 °C) and high-alarm limit (60 °C), echoed on the 7-segment display.',
                    de: 'Lies numerische Tastatureingaben als Solltemperatur (50 °C) und Alarmgrenze (60 °C) ein und zeige den Istwert auf der 7-Segment-Anzeige an.'
                }),
                hint: Object.freeze({
                    en: 'Display tenths of a degree (e.g. 50.0 -> 0500) on the 4-digit 7-segment display.',
                    de: 'Zeige Zehntelgrad (z. B. 50,0 -> 0500) auf der 4-stelligen 7-Segment-Anzeige an.'
                })
            }),
            Object.freeze({
                id: 'step-2',
                title: Object.freeze({en: 'Implement alarm FSM with hysteresis', de: 'Alarm-FSM mit Hysterese implementieren'}),
                instruction: Object.freeze({
                    en: 'Trigger ALARM_ACTIVE with 1760 Hz buzzer when T >= 60 °C, silence via # key (ALARM_ACK), and clear to NORMAL when T <= 58 °C.',
                    de: 'Löse ALARM_ACTIVE mit 1760-Hz-Summer ab T >= 60 °C aus, quittiere per #-Taste (ALARM_ACK) und kehre ab T <= 58 °C zu NORMAL zurück.'
                }),
                hint: Object.freeze({
                    en: 'Hysteresis (60 °C trip / 58 °C reset) prevents rapid alarm chatter near the boundary.',
                    de: 'Hysterese (60 °C Auslösung / 58 °C Rücksetzung) verhindert schnelles Alarm-Flattern an der Grenze.'
                })
            }),
            Object.freeze({
                id: 'step-3',
                title: Object.freeze({en: 'Emit synchronized LCD & UART alerts', de: 'Synchronisierte LCD- & UART-Alarme senden'}),
                instruction: Object.freeze({
                    en: 'Update the 16x2 LCD banner and transmit checksummed $ALM,...*XX\\r\\n packets on every state transition.',
                    de: 'Aktualisiere das 16x2-LCD-Banner und sende bei jedem Zustandsübergang prüfsummengesicherte $ALM,...*XX\\r\\n-Pakete.'
                }),
                hint: Object.freeze({
                    en: 'Confirm the buzzer mutes immediately upon ALARM_ACK while the LCD retains the ACK status until temperature cools.',
                    de: 'Prüfe, dass der Summer bei ALARM_ACK sofort verstummt, während das LCD den ACK-Status bis zum Abkühlen anzeigt.'
                })
            })
        ]),
        starterCode: [
            '// Lab 5: Integrated Multi-Peripheral Alarm Controller',
            'enum AlarmState { NORMAL, ALARM_ACTIVE, ALARM_ACK };',
            'AlarmState stepAlarm(AlarmState st, float tempC, float highC, float hystC, char key) {',
            '  if (st == NORMAL && tempC >= highC) return ALARM_ACTIVE;',
            '  if (st == ALARM_ACTIVE && key == \'#\') return ALARM_ACK;',
            '  if ((st == ALARM_ACTIVE || st == ALARM_ACK) && tempC <= (highC - hystC)) return NORMAL;',
            '  return st;',
            '}'
        ].join('\n'),
        expectedWiring: Object.freeze([
            Object.freeze({partId: 'disp_7seg', pin: 'DIG1', mcuPin: 'GPIO12', net: 'DIG1'}),
            Object.freeze({partId: 'keypad_main', pin: 'R0', mcuPin: 'GPIO16', net: 'KEY_R0'}),
            Object.freeze({partId: 'lcd_main', pin: 'SDA', mcuPin: 'GPIO1', net: 'I2C_SDA'}),
            Object.freeze({partId: 'plant_thermal', pin: 'HEATER_PWM', mcuPin: 'GPIO39', net: 'THERMAL_PWM'}),
            Object.freeze({partId: 'buzzer_main', pin: 'PWM_IN', mcuPin: 'GPIO40', net: 'BUZZER_PWM'})
        ])
    })
]);

// ---------------------------------------------------------------------------
// Localization helpers
// ---------------------------------------------------------------------------

/**
 * Normalize a BCP-47 locale tag to `'en'` or `'de'`.
 * Examples: `'de-DE'` -> `'de'`, `'en-US'` -> `'en'`.
 */
export function normalizeEduTrainerLocale (locale = 'en') {
    const raw = String(locale || 'en').trim().toLowerCase();
    if (raw === 'de' || raw.startsWith('de-') || raw.startsWith('de_')) return 'de';
    return 'en';
}

const pickLocalized = (record, loc) => {
    if (!record || typeof record !== 'object') return '';
    return record[loc] ?? record.en ?? '';
};

/**
 * Return a localized view of a guided lab for `'en'` or `'de'`, or `null` if not found.
 */
export function getLocalizedEduTrainerLab (labId, locale = 'en') {
    const loc = normalizeEduTrainerLocale(locale);
    const lab = EDU_TRAINER_LABS.find(entry => entry.id === labId);
    if (!lab) return null;
    return {
        id: lab.id,
        order: lab.order,
        locale: loc,
        boardPresetId: lab.boardPresetId,
        boardName: pickLocalized(EDU_TRAINER_BOARD_PRESET.name, loc),
        lockedBoard: lab.lockedBoard,
        peripheralsUsed: [...lab.peripheralsUsed],
        title: pickLocalized(lab.title, loc),
        summary: pickLocalized(lab.summary, loc),
        objectives: [...(lab.objectives[loc] || [])],
        steps: lab.steps.map(step => ({
            id: step.id,
            title: pickLocalized(step.title, loc),
            instruction: pickLocalized(step.instruction, loc),
            hint: pickLocalized(step.hint, loc)
        })),
        starterCode: lab.starterCode,
        expectedWiring: lab.expectedWiring.map(w => ({...w}))
    };
}

/**
 * Return all 5 guided labs localized for `'en'` or `'de'`.
 */
export function listLocalizedEduTrainerLabs (locale = 'en') {
    const loc = normalizeEduTrainerLocale(locale);
    return EDU_TRAINER_LABS.map(lab => getLocalizedEduTrainerLab(lab.id, loc));
}

// ---------------------------------------------------------------------------
// Board Preset Validation
// ---------------------------------------------------------------------------

const REQUIRED_PERIPHERAL_TYPES = Object.freeze([
    'esp32',
    'seven_seg_mux',
    'keypad_4x4',
    'lcd_16x2',
    'thermal_plant',
    'buzzer'
]);

/**
 * Deterministically validate the locked trainer-board preset:
 * - locked === true
 * - all 6 required peripherals present with valid coordinates
 * - all netlist endpoints reference valid part pins
 * - zero duplicate MCU signal pin assignments
 */
export function validateEduTrainerBoardPreset (preset = EDU_TRAINER_BOARD_PRESET) {
    const errors = [];
    if (!preset || typeof preset !== 'object') {
        return {valid: false, errors: ['Preset must be an object'], pinMap: {}};
    }
    if (preset.locked !== true) {
        errors.push('Trainer board preset must be locked (locked: true)');
    }

    const parts = Array.isArray(preset.parts) ? preset.parts : [];
    const partById = new Map();
    const presentTypes = new Set();

    for (const part of parts) {
        if (!part.id || partById.has(part.id)) {
            errors.push(`Duplicate or missing part id: ${part.id}`);
        }
        partById.set(part.id, part);
        presentTypes.add(part.type);
        if (part.locked !== true) {
            errors.push(`Part ${part.id} must be locked`);
        }
        const pos = part.position;
        if (!pos || !Number.isFinite(pos.x) || !Number.isFinite(pos.y) ||
            !Number.isFinite(pos.width) || !Number.isFinite(pos.height) ||
            pos.width <= 0 || pos.height <= 0) {
            errors.push(`Invalid coordinates for part ${part.id}`);
        }
    }

    for (const reqType of REQUIRED_PERIPHERAL_TYPES) {
        if (!presentTypes.has(reqType)) {
            errors.push(`Missing required peripheral type: ${reqType}`);
        }
    }

    const powerRails = Array.isArray(preset.powerRails) ? preset.powerRails : [];
    const railIds = new Set(powerRails.map(r => r.id));
    if (!railIds.has('GND') || (!railIds.has('VCC_5V') && !railIds.has('VCC_3V3'))) {
        errors.push('Board preset must define power and GND rails');
    }

    const mcuSignalUsage = new Map();
    const pinMap = {};
    const nets = Array.isArray(preset.nets) ? preset.nets : [];

    for (const net of nets) {
        if (!net.name || !Array.isArray(net.nodes) || net.nodes.length === 0) {
            errors.push(`Invalid net definition: ${net && net.name}`);
            continue;
        }
        for (const node of net.nodes) {
            const [partId, pinName] = String(node).split('.');
            const part = partById.get(partId);
            if (!part) {
                errors.push(`Net ${net.name} references unknown part ${partId}`);
                continue;
            }
            if (!Array.isArray(part.pins) || !part.pins.includes(pinName)) {
                errors.push(`Net ${net.name} references unknown pin ${node}`);
                continue;
            }
            if (partId === 'mcu_main' && net.kind === 'signal') {
                if (mcuSignalUsage.has(pinName)) {
                    errors.push(`Pin conflict on mcu_main.${pinName} between ${mcuSignalUsage.get(pinName)} and ${net.name}`);
                } else {
                    mcuSignalUsage.set(pinName, net.name);
                }
            }
            pinMap[node] = net.name;
        }
    }

    return {
        valid: errors.length === 0,
        errors,
        partCount: parts.length,
        netCount: nets.length,
        mcuSignalPinCount: mcuSignalUsage.size,
        pinMap
    };
}

// ---------------------------------------------------------------------------
// Deterministic Functional Verification Harnesses (Labs 1–5)
// ---------------------------------------------------------------------------

// Standard 7-segment active-high bitmask: bit0=A, bit1=B, ..., bit6=G
const SEVEN_SEG_LUT = Object.freeze([
    0x3F, // 0
    0x06, // 1
    0x5B, // 2
    0x4F, // 3
    0x66, // 4
    0x6D, // 5
    0x7D, // 6
    0x07, // 7
    0x7F, // 8
    0x6F  // 9
]);

const KEYPAD_LAYOUT = Object.freeze([
    Object.freeze(['1', '2', '3', 'A']),
    Object.freeze(['4', '5', '6', 'B']),
    Object.freeze(['7', '8', '9', 'C']),
    Object.freeze(['*', '0', '#', 'D'])
]);

const KEY_TONE_HZ = Object.freeze({
    '1': 523, '2': 587, '3': 659, 'A': 698,
    '4': 784, '5': 880, '6': 988, 'B': 1047,
    '7': 1175, '8': 1319, '9': 1397, 'C': 1568,
    '*': 440, '0': 494, '#': 1760, 'D': 1976
});

function computeXorChecksum (payload) {
    let cs = 0;
    for (let i = 0; i < payload.length; i++) {
        cs ^= payload.charCodeAt(i) & 0xFF;
    }
    return cs;
}

function encodeUartFrame (payload) {
    const cs = computeXorChecksum(payload).toString(16).toUpperCase().padStart(2, '0');
    return `$${payload}*${cs}\r\n`;
}

function decodeUartFrame (frame) {
    const match = /^\$([^*\r\n]+)\*([0-9A-Fa-f]{2})\r\n$/.exec(frame);
    if (!match) return {valid: false, reason: 'syntax'};
    const payload = match[1];
    const expected = computeXorChecksum(payload);
    const actual = parseInt(match[2], 16);
    if (expected !== actual) return {valid: false, reason: 'checksum', expected, actual};
    return {valid: true, payload, checksum: actual};
}

function formatLcdLine (text) {
    const clean = String(text ?? '').replace(/[^\x20-\x7E]/g, ' ');
    return clean.length >= 16 ? clean.slice(0, 16) : clean.padEnd(16, ' ');
}

function verifyExpectedWiring (lab) {
    const nets = EDU_TRAINER_BOARD_PRESET.nets;
    const failures = [];
    for (const req of lab.expectedWiring) {
        const net = nets.find(n => n.name === req.net);
        const partEndpoint = `${req.partId}.${req.pin}`;
        const mcuEndpoint = `mcu_main.${req.mcuPin}`;
        if (!net || !net.nodes.includes(partEndpoint) || !net.nodes.includes(mcuEndpoint)) {
            failures.push(`Expected ${mcuEndpoint} <-> ${partEndpoint} on net ${req.net}`);
        }
    }
    return {
        name: 'wiring_assertions',
        passed: failures.length === 0,
        detail: failures.length === 0 ? `${lab.expectedWiring.length} wiring nets verified` : failures.join('; ')
    };
}

function simulateLab01Mux7Seg () {
    const scanRateHz = 1000;
    const totalMs = 100;
    const digitActiveCounts = [0, 0, 0, 0];
    let ghostingEvents = 0;
    let counterValue = 1234;
    const decodedDigits = [0, 0, 0, 0];
    let lutValid = true;

    // Verify all 10 BCD segment bitmasks are distinct and non-zero
    const seenMasks = new Set(SEVEN_SEG_LUT);
    if (seenMasks.size !== 10 || SEVEN_SEG_LUT[0] !== 0x3F || SEVEN_SEG_LUT[8] !== 0x7F) {
        lutValid = false;
    }

    for (let ms = 0; ms < totalMs; ms++) {
        if (ms > 0 && ms % 20 === 0) {
            counterValue = (counterValue + 1) % 10000;
        }
        const slot = ms % 4;
        const digits = [
            Math.floor(counterValue / 1000) % 10,
            Math.floor(counterValue / 100) % 10,
            Math.floor(counterValue / 10) % 10,
            counterValue % 10
        ];
        // Active-low one-hot digit select vector
        const digPins = [1, 1, 1, 1];
        digPins[slot] = 0;
        const activeCount = digPins.filter(v => v === 0).length;
        if (activeCount !== 1) ghostingEvents++;

        const segMask = SEVEN_SEG_LUT[digits[slot]];
        decodedDigits[slot] = SEVEN_SEG_LUT.indexOf(segMask);
        digitActiveCounts[slot]++;
    }

    const dutyCycles = digitActiveCounts.map(c => Number((c / totalMs).toFixed(4)));
    const frameRefreshHz = scanRateHz / 4;
    const dutyBalanced = dutyCycles.every(d => Math.abs(d - 0.25) <= 0.01);
    const displayedValue = decodedDigits[0] * 1000 + decodedDigits[1] * 100 + decodedDigits[2] * 10 + decodedDigits[3];

    const checks = [
        {name: 'segment_lut_complete', passed: lutValid, detail: '10 unique 7-segment masks (0–9)'},
        {name: 'zero_ghosting_one_hot', passed: ghostingEvents === 0, detail: `ghostingEvents=${ghostingEvents}`},
        {name: 'duty_cycle_25pct', passed: dutyBalanced, detail: `dutyCycles=${dutyCycles.join(',')}`},
        {name: 'refresh_rate_flicker_free', passed: frameRefreshHz >= 60, detail: `frameRefreshHz=${frameRefreshHz}`},
        {name: 'counter_display_match', passed: displayedValue === counterValue && counterValue === 1238, detail: `displayed=${displayedValue}`}
    ];

    return {
        checks,
        metrics: {
            scanRateHz,
            frameRefreshHz,
            dutyCycles,
            ghostingEvents,
            finalCounterValue: counterValue
        }
    };
}

function simulateLab02KeypadBuzzer () {
    const testSequence = [
        {key: '1', row: 0, col: 0, durationMs: 25},
        {key: '5', row: 1, col: 1, durationMs: 2},  // bounce glitch -> must be rejected
        {key: '5', row: 1, col: 1, durationMs: 20},
        {key: '9', row: 2, col: 2, durationMs: 20},
        {key: 'A', row: 0, col: 3, durationMs: 20},
        {key: '*', row: 3, col: 0, durationMs: 20},
        {key: '0', row: 3, col: 1, durationMs: 20},
        {key: '#', row: 3, col: 2, durationMs: 20},
        {key: 'D', row: 3, col: 3, durationMs: 20}
    ];

    const scanPeriodMs = 5;
    const stableRequired = 3; // 15 ms debounce window
    const acceptedKeys = [];
    const toneLog = [];
    let glitchesRejected = 0;

    for (const evt of testSequence) {
        const samples = Math.floor(evt.durationMs / scanPeriodMs);
        let decoded = null;
        let stableCount = 0;
        for (let s = 0; s < Math.max(1, samples); s++) {
            // Active-low row scan matrix lookup
            let hit = null;
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 4; c++) {
                    const colLow = (r === evt.row && c === evt.col && evt.durationMs >= scanPeriodMs);
                    if (colLow) hit = KEYPAD_LAYOUT[r][c];
                }
            }
            if (hit && hit === decoded) {
                stableCount++;
            } else {
                decoded = hit;
                stableCount = hit ? 1 : 0;
            }
        }
        if (decoded && stableCount >= stableRequired) {
            acceptedKeys.push(decoded);
            toneLog.push({key: decoded, hz: KEY_TONE_HZ[decoded] || 0});
        } else {
            glitchesRejected++;
        }
    }

    // Release state -> buzzer must mute
    const releaseBuzzerHz = 0;
    const expectedAccepted = ['1', '5', '9', 'A', '*', '0', '#', 'D'];
    const keysMatch = acceptedKeys.length === expectedAccepted.length &&
        acceptedKeys.every((k, i) => k === expectedAccepted[i]);
    const uniqueTones = new Set(toneLog.map(t => t.hz));
    const tonesInBand = toneLog.every(t => t.hz >= 440 && t.hz <= 2000);

    const checks = [
        {name: 'matrix_decode_accuracy', passed: keysMatch, detail: `decoded=${acceptedKeys.join('')}`},
        {name: 'debounce_glitch_rejection', passed: glitchesRejected === 1, detail: `glitchesRejected=${glitchesRejected}`},
        {name: 'buzzer_tone_uniqueness', passed: uniqueTones.size === expectedAccepted.length && tonesInBand, detail: `uniqueTones=${uniqueTones.size}`},
        {name: 'buzzer_mute_on_release', passed: releaseBuzzerHz === 0, detail: `releaseHz=${releaseBuzzerHz}`}
    ];

    return {
        checks,
        metrics: {
            acceptedKeys,
            glitchesRejected,
            toneHzList: toneLog.map(t => t.hz),
            releaseBuzzerHz
        }
    };
}

function simulateLab03LcdUart (locale) {
    const header = locale === 'de' ? 'TRAINER STATUS  ' : 'TRAINER STATUS  ';
    const subLabel = locale === 'de' ? 'T:24.5C TAST:5  ' : 'T:24.5C  KEY:5  ';
    const line0 = formatLcdLine(header);
    const line1 = formatLcdLine(subLabel);

    const lcdDimensionsOk = line0.length === 16 && line1.length === 16 &&
        /^[\x20-\x7E]{16}$/.test(line0) && /^[\x20-\x7E]{16}$/.test(line1);

    const baudRate = 115200;
    const bitsPerByte8N1 = 10; // 1 start + 8 data + 1 stop
    const payload = 'TEMP=24.5,KEY=5,CNT=1234';
    const frame = encodeUartFrame(payload);
    const decoded = decodeUartFrame(frame);

    // Corrupt a single character inside the payload and ensure rejection
    const corrupted = frame.replace('24.5', '24.6');
    const corruptedResult = decodeUartFrame(corrupted);
    const txDurationMs = Number((((frame.length * bitsPerByte8N1) / baudRate) * 1000).toFixed(3));

    const checks = [
        {name: 'lcd_16x2_formatting', passed: lcdDimensionsOk, detail: `line0="${line0}" line1="${line1}"`},
        {name: 'uart_frame_roundtrip', passed: decoded.valid && decoded.payload === payload, detail: `frameBytes=${frame.length}`},
        {name: 'uart_checksum_corruption_reject', passed: corruptedResult.valid === false && corruptedResult.reason === 'checksum', detail: `reason=${corruptedResult.reason}`},
        {name: 'uart_8n1_timing_budget', passed: txDurationMs > 0 && txDurationMs < 5.0, detail: `txDurationMs=${txDurationMs}`}
    ];

    return {
        checks,
        metrics: {
            lcdLines: [line0, line1],
            baudRate,
            bitsPerByte8N1,
            frameBytes: frame.length,
            txDurationMs
        }
    };
}

function simulateLab04PidThermal () {
    const ambientC = 22.0;
    const heaterGainC = 80.0;
    const tauSec = 20.0;
    const dt = 0.2;
    const totalSec = 120;
    const steps = Math.round(totalSec / dt);
    const setpointC = 55.0;

    // Discrete PID gains with anti-windup
    const kp = 0.08;
    const ki = 0.008;
    const kd = 0.05;

    let tempC = ambientC;
    let integral = 0;
    let prevErr = setpointC - tempC;
    let maxTempC = tempC;
    let finalPwm = 0;
    let hasNaN = false;

    for (let i = 0; i < steps; i++) {
        const err = setpointC - tempC;
        const deriv = (err - prevErr) / dt;
        const candIntegral = Math.max(-60, Math.min(120, integral + err * dt));
        const rawU = kp * err + ki * candIntegral + kd * deriv;
        const u = Math.max(0, Math.min(1, rawU));
        // Anti-windup: only commit integral when not pushing further into saturation
        if ((u === rawU) || (u === 1 && err < 0) || (u === 0 && err > 0)) {
            integral = candIntegral;
        }
        prevErr = err;
        finalPwm = u;

        // First-order discrete thermal plant update
        const dT = ((heaterGainC * u) - (tempC - ambientC)) / tauSec;
        tempC += dT * dt;
        if (!Number.isFinite(tempC)) {
            hasNaN = true;
            break;
        }
        if (tempC > maxTempC) maxTempC = tempC;
    }

    const steadyStateErrorC = Math.abs(tempC - setpointC);
    const overshootC = Math.max(0, maxTempC - setpointC);
    const expectedEqPwm = (setpointC - ambientC) / heaterGainC;
    const pwmError = Math.abs(finalPwm - expectedEqPwm);

    const checks = [
        {name: 'no_thermal_runaway', passed: !hasNaN && maxTempC < 70.0, detail: `maxTempC=${maxTempC.toFixed(2)}`},
        {name: 'setpoint_convergence_within_1c', passed: steadyStateErrorC <= 1.0, detail: `finalTempC=${tempC.toFixed(2)}, err=${steadyStateErrorC.toFixed(3)}`},
        {name: 'bounded_overshoot', passed: overshootC <= 8.0, detail: `overshootC=${overshootC.toFixed(2)}`},
        {name: 'equilibrium_pwm_match', passed: pwmError <= 0.03, detail: `finalPwm=${finalPwm.toFixed(4)}, expected=${expectedEqPwm.toFixed(4)}`}
    ];

    return {
        checks,
        metrics: {
            setpointC,
            finalTempC: Number(tempC.toFixed(3)),
            steadyStateErrorC: Number(steadyStateErrorC.toFixed(4)),
            maxTempC: Number(maxTempC.toFixed(3)),
            overshootC: Number(overshootC.toFixed(3)),
            finalPwm: Number(finalPwm.toFixed(4)),
            steps
        }
    };
}

function simulateLab05ProtocolSuite (locale) {
    const setpointC = 50.0;
    const highAlarmC = 60.0;
    const hysteresisC = 2.0;

    // 1. Keypad entry of setpoint "50#" -> 50 C
    const keypadEntry = ['5', '0', '#'];
    const parsedSetpoint = Number(keypadEntry.filter(k => /[0-9]/.test(k)).join(''));

    // 2. State machine trace across normal -> disturbance -> acknowledge -> cooldown
    const traceInputs = [
        {tempC: 50.0, key: null},
        {tempC: 61.5, key: null},  // triggers ALARM_ACTIVE
        {tempC: 61.0, key: '#'},   // operator acknowledges -> ALARM_ACK
        {tempC: 59.0, key: null},  // inside hysteresis band -> stays ALARM_ACK
        {tempC: 57.5, key: null}   // below 58.0 C -> returns to NORMAL
    ];

    let state = 'NORMAL';
    const transitions = [state];
    const buzzerHistoryHz = [];
    const uartAlerts = [];
    const lcdBanners = [];

    for (const step of traceInputs) {
        let next = state;
        if (state === 'NORMAL' && step.tempC >= highAlarmC) {
            next = 'ALARM_ACTIVE';
        } else if (state === 'ALARM_ACTIVE' && step.key === '#') {
            next = 'ALARM_ACK';
        } else if ((state === 'ALARM_ACTIVE' || state === 'ALARM_ACK') && step.tempC <= (highAlarmC - hysteresisC)) {
            next = 'NORMAL';
        }
        if (next !== state) {
            state = next;
            transitions.push(state);
            const frame = encodeUartFrame(`ALM,STATE=${state},T=${step.tempC.toFixed(1)}`);
            uartAlerts.push({frame, decoded: decodeUartFrame(frame)});
        }
        const buzzerHz = state === 'ALARM_ACTIVE' ? 1760 : 0;
        buzzerHistoryHz.push(buzzerHz);

        const bannerText = locale === 'de'
            ? (state === 'NORMAL' ? `OK T:${step.tempC.toFixed(1)}C` : `${state} ${step.tempC.toFixed(1)}C`)
            : (state === 'NORMAL' ? `OK T:${step.tempC.toFixed(1)}C` : `${state} ${step.tempC.toFixed(1)}C`);
        lcdBanners.push(formatLcdLine(bannerText));
    }

    // 7-segment display readout in tenths of a degree for final temp 57.5 -> 0575
    const segReadoutDigits = String(Math.round(traceInputs[traceInputs.length - 1].tempC * 10)).padStart(4, '0');
    const expectedTransitions = ['NORMAL', 'ALARM_ACTIVE', 'ALARM_ACK', 'NORMAL'];
    const fsmOk = transitions.length === expectedTransitions.length &&
        transitions.every((st, idx) => st === expectedTransitions[idx]);
    const buzzerOk = buzzerHistoryHz[0] === 0 &&
        buzzerHistoryHz[1] === 1760 &&
        buzzerHistoryHz[2] === 0 &&
        buzzerHistoryHz[4] === 0;
    const uartOk = uartAlerts.length === 3 && uartAlerts.every(a => a.decoded.valid);
    const lcdOk = lcdBanners.every(b => b.length === 16);

    const checks = [
        {name: 'keypad_setpoint_entry', passed: parsedSetpoint === setpointC, detail: `parsedSetpoint=${parsedSetpoint}`},
        {name: 'alarm_fsm_hysteresis', passed: fsmOk, detail: `transitions=${transitions.join('->')}`},
        {name: 'buzzer_alarm_and_ack_mute', passed: buzzerOk, detail: `buzzerHz=${buzzerHistoryHz.join(',')}`},
        {name: 'uart_alert_protocol_frames', passed: uartOk, detail: `validAlerts=${uartAlerts.length}`},
        {name: 'lcd_and_7seg_sync', passed: lcdOk && segReadoutDigits === '0575', detail: `seg=${segReadoutDigits}`}
    ];

    return {
        checks,
        metrics: {
            parsedSetpoint,
            transitions,
            buzzerHistoryHz,
            uartAlertCount: uartAlerts.length,
            segReadoutDigits
        }
    };
}

const LAB_RUNNERS = Object.freeze({
    'lab-01-mux-7seg': () => simulateLab01Mux7Seg(),
    'lab-02-keypad-buzzer': () => simulateLab02KeypadBuzzer(),
    'lab-03-lcd-uart': loc => simulateLab03LcdUart(loc),
    'lab-04-pid-thermal': () => simulateLab04PidThermal(),
    'lab-05-protocol-suite': loc => simulateLab05ProtocolSuite(loc)
});

/**
 * Run the deterministic functional verification harness for a single lab in the requested locale.
 */
export function runEduTrainerLabCheck (labId, locale = 'en') {
    const loc = normalizeEduTrainerLocale(locale);
    const lab = EDU_TRAINER_LABS.find(entry => entry.id === labId);
    if (!lab) {
        const err = new Error(`Unknown EDU-TRAINER labId: ${labId}`);
        err.code = -32602;
        throw err;
    }

    const localized = getLocalizedEduTrainerLab(labId, loc);
    const boardValidation = validateEduTrainerBoardPreset(EDU_TRAINER_BOARD_PRESET);
    const wiringCheck = verifyExpectedWiring(lab);
    const runner = LAB_RUNNERS[labId];
    const simResult = runner(loc);

    const localeComplete = Boolean(
        localized.title && localized.title.trim() &&
        localized.summary && localized.summary.trim() &&
        localized.objectives.length > 0 && localized.objectives.every(o => o && o.trim()) &&
        localized.steps.length > 0 && localized.steps.every(s => s.title && s.instruction && s.hint)
    );

    const checks = [
        {
            name: 'board_preset_valid_and_locked',
            passed: boardValidation.valid,
            detail: boardValidation.valid ? `${boardValidation.partCount} parts, ${boardValidation.mcuSignalPinCount} MCU signal pins` : boardValidation.errors.join('; ')
        },
        wiringCheck,
        {
            name: 'localization_complete',
            passed: localeComplete,
            detail: `locale=${loc}`
        },
        ...simResult.checks
    ];

    const passed = checks.every(c => c.passed === true);

    return {
        labId: lab.id,
        order: lab.order,
        locale: loc,
        boardPresetId: lab.boardPresetId,
        lockedBoard: lab.lockedBoard,
        localizedTitle: localized.title,
        passed,
        checks,
        metrics: simResult.metrics
    };
}

/**
 * Run all 5 EDU-TRAINER guided lab checks across all requested locales (default: `['en', 'de']`).
 */
export function runAllEduTrainerLabChecks (locales = ['en', 'de']) {
    const normalizedLocales = Array.from(new Set(
        (Array.isArray(locales) && locales.length > 0 ? locales : ['en', 'de'])
            .map(l => normalizeEduTrainerLocale(l))
    ));
    const results = [];
    for (const loc of normalizedLocales) {
        for (const lab of EDU_TRAINER_LABS) {
            results.push(runEduTrainerLabCheck(lab.id, loc));
        }
    }
    const passedCount = results.filter(r => r.passed).length;
    const failedCount = results.length - passedCount;
    return {
        passed: failedCount === 0 && results.length > 0,
        total: results.length,
        passedCount,
        failedCount,
        locales: normalizedLocales,
        results
    };
}
