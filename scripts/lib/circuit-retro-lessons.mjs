import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {disconnectTerminal} from './circuit-breadboard-faults.mjs';
import {workstationKeys} from '../../overlay/scratch-gui/src/lib/bw-debug/workstation-keys.js';
import {boardAtClockOrigin} from '../../overlay/scratch-gui/src/lib/bw-debug/board-clock-origin.js';

const summarize = checks => ({status: checks.every(check => check.ok) ? 'pass' : 'fail', checks});

const eq = (check, expected, observed) => ({
    check, expected, observed, ok: JSON.stringify(expected) === JSON.stringify(observed)
});

const run6502 = async (bench, circuit, examples, config) => {
    const {createM6502Adapter} = await import('cw-board/m6502-adapter.js');
    let rom;
    if (bench.rom) {
        rom = await readFile(join(examples, bench.rom));
    } else {
        const {find6502LcdWiring, make6502LcdHelloRom} = await import('cw-circuit-ui/model/m6502-lcd-preset.js');
        const lcd = find6502LcdWiring(circuit.parts, circuit.wires, config.chips);
        if (lcd?.bits !== 4) throw new Error('The LCD lesson requires a four-bit VIA connection.');
        rom = make6502LcdHelloRom(lcd.at);
    }
    const adapter = createM6502Adapter({config: {clockHz: 1_000_000, ...config}, rom});
    const keys = workstationKeys(circuit.board, config);
    adapter.attachBoard(boardAtClockOrigin(circuit.board, keys?.readPin));
    return {adapter, keys};
};

function measureToneHz (samples, sampleRate) {
    const midpoint = (Math.min(...samples) + Math.max(...samples)) / 2;
    const edges = [];
    for (let i = 1; i < samples.length; i++) {
        if (samples[i - 1] < midpoint && samples[i] >= midpoint) edges.push(i);
    }
    if (edges.length < 2) return 0;
    return Math.round((edges.length - 1) * sampleRate / (edges.at(-1) - edges[0]));
}

function checkMusicWorkstation (circuit, adapter, keys) {
    const {board} = circuit;
    const {machine} = adapter;
    const {via1, vdp1} = machine.chips;
    if (!keys || !via1 || !vdp1 || !machine.canRenderAudio()) {
        throw new Error('Music workstation requires the decoded VIA, VDP and AY audio');
    }
    const checks = [];
    const pcm = new Float32Array(2048);
    const {audio} = machine;
    const cases = [
        ['released at boot', 0, 0x55, 0],
        ['press key 0', 1, 0x10, 440],
        ['hold key 0', 1, 0x10, 440],
        ['press key 2 while holding key 0', 5, 0x12, 568],
        ['release key 2', 1, 0x10, 440],
        ['release all keys', 0, 0x55, 0]
    ];
    for (const [label, mask, portB, hz] of cases) {
        keys.setButtons(mask);
        adapter.advanceNs(5_000_000);
        audio.read(pcm, Math.min(audio.available, pcm.length)); // discard the startup or key transition
        adapter.advanceNs(20_000_000);
        const sampleCount = audio.read(pcm, Math.min(audio.available, pcm.length));
        const samples = pcm.subarray(0, sampleCount);
        const pcmHz = measureToneHz(samples, audio.sampleRate);
        const tones = machine.audioTone().map(voice => voice.on ? voice.hz : 0);
        checks.push(eq(`VIA port B and AY voices (${label})`, [portB, hz, 0, 0], [via1.orb, ...tones]));
        checks.push({check: `Machine PCM (${label})`, expected: hz ? `${hz} Hz ±8 Hz` : 'silence',
            observed: {sampleCount, hz: pcmHz}, ok: sampleCount > 0 && (hz ? Math.abs(pcmHz - hz) <= 8 :
                samples.every(sample => Math.abs(sample) < 1e-6))});
    }
    // A real drive takes precedence even while the Controller holds a key.
    keys.setButtons(1);
    board.setPin('via1.pa0', 'pushpull', true);
    adapter.advanceNs(5_000_000);
    checks.push(eq('Electrical high overrides a held key', 0x55, via1.orb));
    keys.setButtons(0);
    board.setPin('via1.pa0', 'pushpull', false);
    adapter.advanceNs(5_000_000);
    checks.push(eq('Electrical low overrides a released key', 0x10, via1.orb));
    board.setPin('via1.pa0', 'input', false);
    adapter.advanceNs(5_000_000);
    checks.push(eq('Removing the drive restores idle', 0x55, via1.orb));
    const frame = circuit.board.getDeviceState('vdp1').videoFrame();
    const note = vdp1.renderFrame().indices.reduce((total, pixel) => total + Number(pixel === 15), 0);
    checks.push(eq('TMS9918 displays the 13-pixel note in its 256 × 192 text frame',
        ['text', 256, 192, 13], [frame.mode, frame.width, frame.height, note]));
    return checks;
}

export async function check6502Bench (bench, circuit, examples) {
    const [{flatWire}, {extract6502Machine}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/m6502-extract.js')
    ]);
    const wires = circuit.wires.map(flatWire);
    const config = extract6502Machine({parts: circuit.parts, wires});
    if (bench.id === 'eater6502-contention-bug') {
        const diagnosis = config.reasons.find(reason => /bus contention/i.test(reason)) ?? '';
        return summarize([{
            check: 'intentionally miswired chip select reports contention at $2000 between RAM and VIA',
            observed: diagnosis,
            ok: !config.ok && /\$2000/i.test(diagnosis) && /\bram\b/i.test(diagnosis) && /\bvia\b/i.test(diagnosis)
        }]);
    }
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const {adapter, keys} = await run6502(bench, circuit, examples, config);
    if (bench.id === 'w65c02-music-workstation') {
        const checks = checkMusicWorkstation(circuit, adapter, keys);
        const fault = disconnectTerminal(circuit, 'vdp1', 'mode');
        if (!fault.addWire('cpu1', 'a1', 'vdp1', 'mode')) throw new Error('Could not move VDP MODE to A1');
        const edited = extract6502Machine({parts: fault.parts, wires: fault.wires.map(flatWire)});
        const diagnosis = edited.reasons.find(reason => /vdp1.*mode.*a0/i.test(reason));
        checks.push({check: 'VDP MODE moved to A1 refuses extraction', expected: 'vdp1 requires MODE on A0',
            observed: diagnosis ?? edited.reasons, ok: !edited.ok && Boolean(diagnosis)});
        return summarize(checks);
    }

    if (bench.id === 'eater6502-full-build') {
        const lcd = circuit.board.getDeviceState('lcd');
        const before = lcd.text[0].trim();
        adapter.advanceNs(50_000_000);
        return summarize([
            eq('physical LCD is blank at reset', '', before),
            eq('physical LCD greeting after Run', 'HI BRICKWRIGHT', lcd.text[0].trim())
        ]);
    }

    if (bench.id === 'eater6502-bench') {
        adapter.advanceNs(25_000_000);
        const regions = config.regions.map(({kind, start, end}) => [kind, start, end]);
        const checks = [
            eq('decoded memory', [['ram', 0, 0x3fff], ['rom', 0x8000, 0xffff]], regions),
            eq('decoded I/O', [0x6000, 0x5000], ['via', 'acia'].map(name =>
                config.chips.find(chip => chip.name === name)?.at)),
            eq('Timer 1 IRQ handler incremented VIA port B six times in 25 ms', 6, adapter.machine.chips.via.orb)
        ];
        return summarize(checks);
    }
    if (bench.id === 'eater6502-blink') {
        const progress = [];
        for (let step = 0; step < 120 && progress.length < 9; step++) {
            adapter.advanceNs(10_000_000);
            const lit = Array.from({length: 8}, (_, bit) => bit).filter(bit =>
                Math.abs(circuit.board.branchCurrent(`led${bit}`, 'anode')) > 0.001);
            if (lit.length && String(progress.at(-1)) !== String(lit)) progress.push(lit);
        }
        return summarize([eq('wired LEDs walk in order and wrap to PB0',
            [[0], [1], [2], [3], [4], [5], [6], [7], [0]], progress)]);
    }

    if (bench.id === 'aurora65-workstation') {
        adapter.advanceNs(4_000_000_000);
        const card = adapter.machine.chips.vga;
        const oled = circuit.board.getDeviceState('oled1');
        const frame = circuit.board.getDeviceState('vga').videoFrame();
        const before = card.writes;
        const pixels = Uint8Array.from(oled.fb);
        const keyboard = circuit.board.setDeviceControl('kbd', 'type', 'A');
        adapter.advanceNs(500_000_000);
        const oledChanged = oled.fb.some((byte, index) => byte !== pixels[index]);
        return summarize([
            eq('booted VGA signal and resolution', [true, 160, 128], [frame.signal, frame.width, frame.height]),
            eq('VIA sends visible pixels to the OLED', true, oled.displayOn && pixels.some(byte => byte !== 0)),
            eq('wired PS/2 keyboard updates both displays', [true, true, true], [keyboard, card.writes > before, oledChanged])
        ]);
    }
    adapter.advanceNs(60_000_000);
    const vdp = adapter.machine.chips.vdp1;
    const frame = circuit.board.getDeviceState('vdp1').videoFrame();
    const caption = 0x3800 + 11 * 32 + 13;
    const glyphs = Array.from({length: 5}, (_, letter) => {
        const colors = new Set();
        for (let y = 88; y < 96; y++) {
            for (let x = (13 + letter) * 8; x < (14 + letter) * 8; x++) {
                const offset = (y * frame.width + x) * 4;
                colors.add(frame.rgba.slice(offset, offset + 3).join(','));
            }
        }
        return colors.size;
    });
    return summarize([
        eq('VDP name table caption', 'HELLO', String.fromCharCode(...vdp.vram.slice(caption, caption + 5))),
        eq('wired video output dimensions and painted glyphs', [256, 192, 2, 2, 2, 2, 2],
            [frame.width, frame.height, ...glyphs])
    ]);
}

export function checkCardiacNightLight (circuit) {
    const board = circuit.board;
    const state = board.getDeviceState('cardiac');
    if (!board.setDeviceControl('cardiac', 'run')) throw new Error('CARDIAC refused to start');
    const checks = [];
    for (const [lightLevel, expected] of [[0, 1], [1, 0], [0, 1]]) {
        circuit.setControl('light-level', lightLevel);
        if (!board.setDeviceControl('cardiac', 'sampleInput')) throw new Error('CARDIAC refused to sample IN');
        circuit.advanceTo(board.getTime() + 1_500_000_000n);
        const lampCurrent = Math.abs(board.branchCurrent('lamp', 'anode'));
        checks.push(eq(`CARDIAC card output with potentiometer at ${lightLevel}`, expected, state.machine.lastOutput));
        checks.push({
            check: `wired LED current with potentiometer at ${lightLevel}`,
            expected: expected ? 'above 1 mA' : 'below 0.05 mA',
            observed: lampCurrent,
            ok: Number.isFinite(lampCurrent) && (expected ? lampCurrent > 0.001 : lampCurrent < 0.00005)
        });
    }
    return summarize(checks);
}

export function checkWiredTrainer (bench, circuit) {
    const kim = bench.id === 'kim1-wired-io';
    const id = kim ? 'kim1' : 'microtronic';
    const board = circuit.board;
    const state = board.getDeviceState(id);
    if (!board.setDeviceControl(id, kim ? 'key' : 'run', kim ? 'GO' : undefined)) {
        throw new Error(`${id} refused to start the shipped program`);
    }
    const switches = kim ? [0, 1, 2] : [1, 2, 3];
    const checks = [];
    for (const mask of [5, 2, 0]) {
        for (const [bit, terminal] of switches.entries()) {
            circuit.setControl(`input${terminal}`, (mask >> bit) & 1);
        }
        circuit.advanceTo(board.getTime() + (kim ? 100_000_000n : 450_000_000n));
        const input = (kim ? state.portB : state.input) & 7;
        const output = (kim ? state.portA : state.output) & 7;
        const lamps = switches.reduce((bits, terminal, bit) => {
            const current = Math.abs(board.branchCurrent(`lamp${terminal}`, 'anode'));
            return current > 0.001 ? bits | (1 << bit) : bits;
        }, 0);
        checks.push(eq(`switch pattern ${mask} reaches the trainer and its external LEDs`,
            [mask, mask, mask], [input, output, lamps]));
    }
    return summarize(checks);
}

export async function checkZ80TextTerminal (bench, circuit, examples) {
    const [{flatWire}, {extractZ80Machine}, {createZ80Target}, {FUNSCII}, rom] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/z80-extract.js'),
        import('cw-board/z80-target-factory.js'),
        import('cw-board/funscii-font.js'),
        readFile(join(examples, bench.rom))
    ]);
    const configFor = model => extractZ80Machine({parts: model.parts, wires: model.wires.map(flatWire)});
    const charset = Uint8Array.from(FUNSCII, byte => {
        let reversed = 0;
        for (let bit = 0; bit < 8; bit++) reversed |= ((byte >> bit) & 1) << (7 - bit);
        return reversed;
    });
    const glyph = char => [...FUNSCII.slice(char * 8, char * 8 + 8)];
    const readCell = frame => Array.from({length: 8}, (_, y) => {
        let bits = 0;
        for (let x = 0; x < 8; x++) {
            if (frame.rgba[(y * frame.width + x) * 4] > 0) bits |= 1 << x;
        }
        return bits;
    });

    async function boot (model) {
        const config = configFor(model);
        if (!config.ok) throw new Error(config.reasons.join(', '));
        const crtc = config.ports.find(port => port.kind === 'crtc');
        if (!crtc) throw new Error('Z80 terminal requires a decoded CRTC');
        crtc.charset = charset;
        const {target, adapter} = await createZ80Target({
            config: {clockHz: 1_000_000, ...config}, board: boardAtClockOrigin(model.board), rom
        });
        const serial = [];
        adapter.onSerial(byte => serial.push(byte));
        adapter.advanceNs(5_000_000);
        return {target, adapter, serial};
    }

    function pressB (model, run) {
        const writes = [];
        const unsubscribe = run.target.onDebugEvent(({memory}) => {
            if (memory?.direction === 'write' && memory.address === 0xf001) writes.push(memory.value);
        });
        try {
            if (!model.board.setDeviceControl('kbd1', 'keyDown', 'b')) throw new Error('PS/2 keyboard rejected key b');
            run.adapter.advanceNs(5_000_000);
        } finally {
            unsubscribe();
        }
        const {byte, parityOk} = run.target.peripheralState('ps2');
        return {capture: [byte, parityOk, ...run.target.readMem('mem', 0xf000, 2)], writes};
    }

    const run = await boot(circuit);
    const {cols, rows, charH, fontMissing} = run.target.peripheralState('crtc');
    const frame = run.target.video();
    const bootCheck = eq('CRTC paints the FUNSCII A at $F000 in a 320 × 200 frame', [320, 200, 0x41, glyph(0x41)],
        [frame.width, frame.height, run.target.readMem('mem', 0xf000, 1)[0], readCell(frame)]);
    const input = pressB(circuit, run);
    const checks = [
        eq('CRTC boots to 40 × 25 cells and uses the supplied charset', [40, 25, 8, false], [cols, rows, charH, fontMissing]),
        bootCheck,
        eq('ACIA transmits K at boot', [0x4b], run.serial),
        eq('PS/2 b reaches the CRTC and $F001', [0x32, true, 0x32, 0x32], input.capture),
        eq('CRTC replaces A with the captured key glyph', glyph(0x32), readCell(run.target.video())),
        eq('guest writes the captured byte to $F001 exactly once', [0x32], input.writes)
    ];
    const withoutDa = disconnectTerminal(circuit, 'kbd1', 'da');
    const withoutInput = await boot(withoutDa);
    const openDa = pressB(withoutDa, withoutInput);
    checks.push(eq('open PS/2 DA still captures b but preserves A and leaves $F001 empty',
        [0x32, true, 0x41, 0], openDa.capture));
    checks.push(eq('guest makes no key writes with DA open', [], openDa.writes));
    const withoutSelect = configFor(disconnectTerminal(circuit, 'crtc1', 'csb'));
    const diagnosis = withoutSelect.reasons.find(reason => reason.includes('crtc1.csb is undriven'));
    checks.push({check: 'open CRTC /CS refuses extraction', expected: 'crtc1.csb is undriven',
        observed: diagnosis ?? withoutSelect.reasons, ok: !withoutSelect.ok && Boolean(diagnosis)});
    const reopened = circuit.constructor.fromJSON(circuit.toJSON());
    reopened.setPower(true);
    const repaired = await boot(reopened);
    checks.push(eq('reopened bench boots A again and the connected DA delivers b', [0x41, 0, 0x32, 0x32],
        [...repaired.target.readMem('mem', 0xf000, 2), ...pressB(reopened, repaired).capture.slice(2)]));
    return summarize(checks);
}

export async function checkZ80Bench (bench, circuit, examples) {
    const [{flatWire}, {extractZ80Machine}, {createZ80Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/z80-extract.js'),
        import('cw-board/z80-adapter.js')
    ]);
    const config = extractZ80Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const checks = [eq('decoded memory map', [['rom', 0, 0x7fff], ['ram', 0x8000, 0xffff]],
        config.regions.map(({kind, start, end}) => [kind, start, end]).sort((a, b) => a[1] - b[1]))];
    if (bench.id === 'z80-bench') {
        // No program is bundled with this bench. Exercise its decoded ACIA
        // through a small ROM that waits for a byte and echoes it.
        const echo = Uint8Array.of(0x3e, 3, 0xd3, 0x80, 0x3e, 0x16, 0xd3, 0x80,
            0xdb, 0x80, 0xe6, 1, 0x28, 0xfa, 0xdb, 0x81, 0xd3, 0x81, 0x18, 0xf4);
        const adapter = createZ80Adapter({config: {clockHz: 4_000_000, ...config}, rom: echo});
        adapter.attachBoard(boardAtClockOrigin(circuit.board));
        const observed = [];
        adapter.onSerial(byte => observed.push(byte));
        adapter.advanceNs(1_000_000);
        for (const byte of [0x42, 0x57]) {
            adapter.sendSerial(byte);
            adapter.advanceNs(10_000_000);
        }
        checks.push(eq('ACIA is decoded at port $80', 0x80, config.ports.find(port => port.name === 'acia')?.at),
            eq('ROM echoes both bytes through ACIA', [0x42, 0x57], observed));
        return summarize(checks);
    }

    const leds = () => Array.from({length: 8}, (_, bit) => bit).reduce((mask, bit) =>
        Math.abs(circuit.board.branchCurrent(`led${bit}`, 'anode')) > 0.001 ? mask | (1 << bit) : mask, 0);
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createZ80Adapter({config: {clockHz: 4_000_000, ...config}, rom});
    adapter.attachBoard(boardAtClockOrigin(circuit.board));
    // The bench decodes no I/O address line: IORQ with RD or WR alone selects
    // the buffer or the latch, so both answer at port 0 and alias through all
    // 256 ports. cw-board carries that full decode as selectMask (cc347484).
    const everyPort = 'f'.repeat(64);
    checks.push(eq('port zero reads the DIP buffer and writes the LED latch',
        [{kind: 'latch', name: 'latch1', at: 0, selectMask: everyPort},
            {kind: 'buffer', name: 'in1', at: 0, selectMask: everyPort}], config.ports));
    checks.push(eq('latch output LEDs are dark at reset', 0, leds()));
    const walking = [];
    const expectedWalk = [1, 2, 4, 8, 16, 32, 64, 128, 1];
    for (let sample = 0; sample < 120 && walking.length < expectedWalk.length; sample++) {
        adapter.advanceNs(20_000_000);
        const mask = leds();
        if (mask && mask !== walking.at(-1)) walking.push(mask);
    }
    checks.push(eq('bundled ROM walks the wired latch output LEDs and repeats', expectedWalk, walking));

    const mirror = await readFile(join(examples, '../static/roms/z80-mirror.bin'));
    const mirrorAdapter = createZ80Adapter({config: {clockHz: 4_000_000, ...config}, rom: mirror});
    mirrorAdapter.attachBoard(boardAtClockOrigin(circuit.board));
    for (const mask of [5, 1, 2, 4, 8, 15, 0]) {
        circuit.setPartParam('dip1', 'switches', mask);
        mirrorAdapter.advanceNs(200_000);
        checks.push(eq(`Switch Mirror sends DIP pattern ${mask} to the latch and LEDs`, mask, leds()));
    }
    return summarize(checks);
}

export async function checkApple1PiaTerminal (bench, circuit, examples) {
    const [{flatWire}, {extract6502Machine}, {createM6502Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/m6502-extract.js'),
        import('cw-board/m6502-adapter.js')
    ]);
    const board = circuit.board;
    const config = extract6502Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const pia = config.chips.find(chip => chip.name === 'pia1');
    const checks = [
        eq('decoded memory map and MC6821 PIA window', [
            ['ram', 0, 0x3fff], ['rom', 0x8000, 0xffff],
            ['pia', 'pia1', 0x4000, 0x1000]
        ], [
            ...config.regions.map(({kind, start, end}) => [kind, start, end]),
            ['pia', pia?.name, pia?.at, pia?.span]
        ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createM6502Adapter({
        config: {clockHz: 1_000_000, ...config},
        rom
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    const leds = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightnessNow(`led${bit}`) > 0.1)
        .join(',');
    adapter.advanceNs(100_000);
    checks.push(eq('open switches leave all PIA port B LEDs dark', '', leds()));
    checks.push(eq('PIA direction and control words',
        {ddra: 0, ddrb: 255, cra: 4, crb: 4},
        {
            ddra: adapter.machine.chips.pia1.ddra,
            ddrb: adapter.machine.chips.pia1.ddrb,
            cra: adapter.machine.chips.pia1.cra,
            crb: adapter.machine.chips.pia1.crb
        }));
    circuit.setControl('sw0', 1);
    adapter.advanceNs(100_000);
    checks.push(eq('closing SW0 drives PA0 and lights PIA output PB0', '0', leds()));
    circuit.setControl('sw2', 1);
    circuit.setControl('sw7', 1);
    adapter.advanceNs(100_000);
    checks.push(eq('closing SW2 and SW7 lights PB2 and PB7 beside PB0', '0,2,7', leds()));
    circuit.setControl('sw0', 0);
    circuit.setControl('sw2', 0);
    circuit.setControl('sw7', 0);
    adapter.advanceNs(100_000);
    checks.push(eq('opening every switch clears the PIA port B LEDs', '', leds()));
    return summarize(checks);
}

export async function checkM6809Trainer (bench, circuit, examples) {
    const [{flatWire}, {extractM6809Machine}, {createM6809Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/classic-cpu-extract.js'),
        import('cw-board/m6809-adapter.js')
    ]);
    const board = circuit.board;
    const config = extractM6809Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const checks = [
        eq('decoded MC6809 trainer memory and peripheral windows', [
            ['ram', 0, 0x7fff], ['rom', 0xf000, 0xffff],
            ['acia6850', 'acia1', 0xa000, 0x2000], ['pia', 'pia1', 0xc000, 0x2000]
        ], [
            ...config.regions.map(({kind, start, end}) => [kind, start, end]),
            ...config.chips.map(({kind, name, at, span}) => [kind, name, at, span])
        ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createM6809Adapter({
        config: {clockHz: 1_000_000, ...config.config},
        rom
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    const serial = [];
    adapter.onSerial(byte => serial.push(byte));
    const settle = () => adapter.advanceNs(500_000);
    const leds = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightnessNow(`led${bit}`) > 0.05)
        .join(',');
    settle();
    checks.push(eq('PIA direction and control words',
        {ddra: 0, ddrb: 255, cra: 4, crb: 4},
        {ddra: adapter.machine.chips.pia1.ddra, ddrb: adapter.machine.chips.pia1.ddrb,
            cra: adapter.machine.chips.pia1.cra, crb: adapter.machine.chips.pia1.crb}));
    checks.push(eq('open switches leave all PIA port B LEDs dark', '', leds()));
    circuit.setControl('sw0', 1);
    circuit.setControl('sw2', 1);
    circuit.setControl('sw7', 1);
    settle();
    checks.push(eq('closing SW0, SW2 and SW7 lights PB0, PB2 and PB7', '0,2,7', leds()));
    for (const byte of [0x41, 0x00, 0xff]) {
        adapter.sendSerial(byte);
        settle();
    }
    checks.push(eq('MC6850 ACIA echoes received bytes including zero', [0x41, 0x00, 0xff], serial));
    return summarize(checks);
}

export async function checkI8085Trainer (bench, circuit, examples) {
    const [{flatWire}, {extractI8085Machine}, {createI8085Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/classic-cpu-extract.js'),
        import('cw-board/i8085-adapter.js')
    ]);
    const board = circuit.board;
    const config = extractI8085Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const checks = [
        eq('decoded 8085 latched memory map and I/O cards', [
            ['ram', 0x8000, 0xffff], ['rom', 0x0000, 0x7fff],
            ['latch', 'out1'], ['buffer', 'in1']
        ], [
            ...config.regions.map(({kind, start, end}) => [kind, start, end]),
            ...config.ports.map(({kind, name}) => [kind, name])
        ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createI8085Adapter({clockHz: 1_000_000, rom});
    adapter.attachBoard(boardAtClockOrigin(board));
    const settle = () => adapter.advanceNs(500_000);
    const leds = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightnessNow(`led${bit}`) > 0.05)
        .join(',');
    settle();
    checks.push(eq('STA 8000h stores the marker in the CPU memory map', 0x5a,
        adapter.machine.mem[0x8000]));
    checks.push(eq('open switches leave all 74HC374 output LEDs dark', '', leds()));
    circuit.setControl('sw0', 1);
    circuit.setControl('sw3', 1);
    circuit.setControl('sw7', 1);
    settle();
    checks.push(eq('closing SW0, SW3 and SW7 lights Q0, Q3 and Q7', '0,3,7', leds()));
    checks.push(eq('port 42h read/write trace carries the mirror byte', 0x89,
        adapter.machine.ioOutputs[0x42]));
    return summarize(checks);
}

// The Z80 timer/sound/storage trainer: CTC channel 0 drives IM 2 interrupts,
// the ISR alternates AY-3-8912 tone A periods, the main loop writes the AY
// state bytes into CompactFlash sector 0 and mirrors switches to the 74HC374
// LED latch.
export async function checkZ80TimerSoundStorage (bench, circuit, examples) {
    const [{flatWire}, {extractZ80Machine}, {createZ80Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/z80-extract.js'),
        import('cw-board/z80-adapter.js')
    ]);
    const board = circuit.board;
    const config = extractZ80Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const byKind = Object.fromEntries(config.ports.map(port => [port.kind, port]));
    const checks = [
        eq('decoded Z80 memory map and timer/sound/storage ports', [
            ['rom', 0, 0x7fff], ['ram', 0x8000, 0xffff],
            ['ctc', 'ctc1', 0x10], ['psg8912', 'ay1', 0x20], ['cf8', 'cf1', 0x30],
            ['latch', 'out1', 0x40], ['buffer', 'in1', 0x50]
        ], [
            ...config.regions.slice().sort((a, b) => a.start - b.start)
                .map(({kind, start, end}) => [kind, start, end]),
            ...['ctc', 'psg8912', 'cf8', 'latch', 'buffer']
                .map(kind => [kind, byKind[kind]?.name, byKind[kind]?.at])
        ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createZ80Adapter({
        config: {clockHz: 4_000_000, regions: config.regions, ports: config.ports},
        rom
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    const leds = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightnessNow(`led${bit}`) > 0.05)
        .join(',');
    circuit.setControl('sw1', 1);
    circuit.setControl('sw6', 1);
    adapter.advanceNs(20_000_000);
    checks.push({
        check: 'CTC timer interrupts run the IM 2 ISR at least twice in 20 ms',
        expected: '>=2',
        observed: adapter.machine.mem[0x8002],
        ok: adapter.machine.mem[0x8002] >= 2
    });
    checks.push(eq('AY state bytes are saved in CompactFlash sector 0',
        [100, 0, 62, 15, 0, 0, 0, 0],
        Array.from(adapter.machine.chips.cf1.card.image.slice(0, 8))));
    checks.push(eq('closed SW1 and SW6 light output latch LEDs Q1 and Q6', '1,6', leds()));
    const tones = new Set();
    let volume = null;
    for (let i = 0; i < 40; i++) {
        adapter.advanceNs(500_000);
        const tone = adapter.machine.audioTone()[0];
        if (tone?.on) {
            tones.add(Math.round(tone.hz));
            volume = tone.vol;
        }
    }
    checks.push(eq('timer ISR alternates AY tone A between periods 100 and 150',
        [true, true, true], [
            adapter.machine.canRenderAudio(),
            tones.has(1302),
            tones.has(1953)
        ]));
    checks.push(eq('AY tone A stays at volume 15', 15, volume));
    circuit.setControl('sw1', 0);
    circuit.setControl('sw6', 0);
    circuit.setControl('sw0', 1);
    adapter.advanceNs(2_000_000);
    checks.push(eq('opening SW1/SW6 and closing SW0 moves the LED mirror to Q0', '0', leds()));
    return summarize(checks);
}

// The Z80 CompactFlash storage trainer: switch-selected SAVE/LOAD/REFUSE
// operations against an 8-bit CompactFlash task-file card, with OK/ERR LEDs,
// saved-image reopen in a fresh adapter and missing-card refusal.
export async function checkZ80CompactFlashStorage (bench, circuit, examples) {
    const [{flatWire}, {extractZ80Machine}, {createZ80Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/z80-extract.js'),
        import('cw-board/z80-adapter.js')
    ]);
    const board = circuit.board;
    const config = extractZ80Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const byKind = Object.fromEntries(config.ports.map(port => [port.kind, port]));
    const checks = [
        eq('decoded Z80 memory map and CompactFlash storage ports', [
            ['rom', 0, 0x7fff], ['ram', 0x8000, 0xffff],
            ['cf8', 'cf1', 0x30], ['latch', 'out1', 0x40], ['buffer', 'in1', 0x50]
        ], [
            ...config.regions.slice().sort((a, b) => a.start - b.start)
                .map(({kind, start, end}) => [kind, start, end]),
            ...['cf8', 'latch', 'buffer']
                .map(kind => [kind, byKind[kind]?.name, byKind[kind]?.at])
        ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const state = () => {
        let data = 0;
        for (let bit = 0; bit < 5; bit++) {
            if (board.ledBrightnessNow(`led${bit}`) > 0.05) data |= 1 << bit;
        }
        return {
            data,
            ok: board.ledBrightnessNow('led_ok') > 0.05,
            err: board.ledBrightnessNow('led_err') > 0.05
        };
    };
    const switches = ({data = 0, save = false, load = false, refuse = false}) => {
        for (let bit = 0; bit < 5; bit++) circuit.setControl(`sw${bit}`, (data >> bit) & 1);
        circuit.setControl('sw5', save ? 1 : 0);
        circuit.setControl('sw6', load ? 1 : 0);
        circuit.setControl('sw7', refuse ? 1 : 0);
        board.advanceTo(board.getTime() + 50_000n);
    };
    const attach = ports => {
        const adapter = createZ80Adapter({
            config: {clockHz: 4_000_000, regions: config.regions, ports},
            rom
        });
        adapter.attachBoard(boardAtClockOrigin(board));
        return adapter;
    };
    let adapter = attach(config.ports);
    const waitFor = predicate => {
        let observed = state();
        for (let i = 0; i < 80 && !predicate(observed); i++) {
            adapter.advanceNs(500_000);
            observed = state();
        }
        return observed;
    };
    checks.push(eq('all switches open leave the storage LEDs dark',
        {data: 0, ok: false, err: false}, state()));
    switches({data: 0x15, save: true});
    checks.push(eq('SW5 SAVE writes 15h to sector 0 and lights OK',
        {data: 0x15, ok: true, err: false},
        waitFor(s => s.data === 0x15 && s.ok && !s.err)));
    const card = adapter.machine.chips.cf1.card;
    checks.push(eq('CompactFlash sector 0 begins with 15h and zero fill',
        [0x15, 0, 0, 0, 0, 0, 0, 0], Array.from(card.image.slice(0, 8))));
    switches({data: 0x0a, load: true});
    checks.push(eq('SW6 LOAD returns the saved 15h despite 0Ah switches',
        {data: 0x15, ok: true, err: false},
        waitFor(s => s.data === 0x15 && s.ok && !s.err)));
    switches({data: 0x0a, refuse: true});
    checks.push(eq('SW7 REFUSE shows the preserved sector 0 byte with ERR',
        {data: 0x15, ok: false, err: true},
        waitFor(s => s.data === 0x15 && s.err && !s.ok)));
    checks.push(eq('refused write leaves the last good sector 0 byte intact',
        0x15, card.image[0]));
    switches({data: 0x0b, save: true});
    checks.push(eq('a later SAVE updates sector 0 to 0Bh',
        {data: 0x0b, ok: true, err: false},
        waitFor(s => s.data === 0x0b && s.ok && !s.err)));
    const savedImage = card.image.slice();

    adapter = attach(config.ports.map(port =>
        port.kind === 'cf8' ? {...port, image: savedImage} : port));
    switches({data: 0, load: true});
    checks.push(eq('fresh adapter LOAD reopens the saved card image showing 0Bh',
        {data: 0x0b, ok: true, err: false},
        waitFor(s => s.data === 0x0b && s.ok && !s.err)));

    adapter = attach(config.ports.map(port =>
        port.kind === 'cf8' ? {...port, present: false} : port));
    switches({data: 0x0c, save: true});
    checks.push(eq('missing card SAVE reports ERR with data LEDs dark',
        {data: 0, ok: false, err: true},
        waitFor(s => s.err && !s.ok)));
    switches({data: 0x0c, load: true});
    checks.push(eq('missing card LOAD reports ERR with data LEDs dark',
        {data: 0, ok: false, err: true},
        waitFor(s => s.err && !s.ok)));
    return summarize(checks);
}

// The 8088 EEPROM programmer: switches on PPI2 port C are driven through two
// 8255 PPIs onto an off-bus 28C256, committed with a /WE pulse at address
// 0100h, read back through PPI1 port A and shown on eight LEDs.
export async function checkI8086EepromProgrammer (bench, circuit, examples) {
    const [{flatWire}, {extract8086Machine}, {createI8086Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/i8086-extract.js'),
        import('cw-board/i8086-adapter.js')
    ]);
    const board = circuit.board;
    const config = extract8086Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const checks = [
        eq('decoded 8088 memory map and dual PPI programmer windows', [
            ['ram', 0, 0x1ffff], ['rom', 0xe0000, 0xfffff],
            ['ppi', 'ppi1', 0x300, 16], ['ppi', 'ppi2', 0x310, 16]
        ], [
            ...config.regions.map(({kind, start, end}) => [kind, start, end]),
            ...config.chips.map(({kind, name, at, span}) => [kind, name, at, span])
        ]),
        eq('target 28C256 is marked off the CPU bus',
            [true, false], [
                circuit.parts.find(part => part.id === 'eeprom1')?.params?.programmerTarget === true,
                config.regions.some(region => region.kind === 'eeprom') ||
                    config.chips.some(chip => chip.name === 'eeprom1')
            ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createI8086Adapter({
        config: {clockHz: 4_772_727, ...config},
        rom,
        romAt: 0x100000 - rom.length
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    const ledBits = () => Array.from({length: 8}, (_, bit) => bit)
        .reduce((mask, bit) => mask | (board.ledBrightnessNow(`led${bit}`) > 0.05 ? 1 << bit : 0), 0);
    const program = pattern => {
        for (let bit = 0; bit < 8; bit++) circuit.setControl(`sw${bit}`, (pattern >> bit) & 1);
        let bits = 0;
        for (let i = 0; i < 60 && bits !== pattern; i++) {
            adapter.advanceNs(500_000);
            bits = ledBits();
        }
        return [
            bits,
            adapter.machine.mem[0x400],
            board.getDeviceState('eeprom1').mem[0x100]
        ];
    };
    checks.push(eq('closing SW1 and SW6 programs and reads back 42h at address 0100h',
        [0x42, 0x42, 0x42], program(0x42)));
    checks.push(eq('the 42h readback drives PPI1 PC1 and PC6 high',
        [true, true], [
            !!board.readPin('ppi1.PC1'),
            !!board.readPin('ppi1.PC6')
        ]));
    checks.push(eq('switching to SW0 and SW7 programs and verifies 81h on the next pass',
        [0x81, 0x81, 0x81], program(0x81)));
    checks.push(eq('the 81h readback drives PPI1 PC0 and PC7 high and clears PC1/PC6',
        [true, true, false, false], [
            !!board.readPin('ppi1.PC0'),
            !!board.readPin('ppi1.PC7'),
            !!board.readPin('ppi1.PC1'),
            !!board.readPin('ppi1.PC6')
        ]));
    return summarize(checks);
}

export async function checkCdp1802Elf (bench, circuit, examples) {
    const [{flatWire}, {extractCdp1802Machine}, {createCdp1802Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/classic-cpu-extract.js'),
        import('cw-board/cdp1802-adapter.js')
    ]);
    const board = circuit.board;
    const config = extractCdp1802Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const checks = [
        eq('decoded 256-byte COSMAC ELF RAM page', [
            ['ram', 0, 0xff], 256
        ], [
            config.regions.map(({kind, start, end}) => [kind, start, end])[0],
            config.config.memoryBytes
        ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createCdp1802Adapter({
        clockHz: 1_000_000,
        rom
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    adapter.advanceNs(20_000_000);
    checks.push(eq('open EF1 keeps the CPU running and toggling Q', [false, true],
        [adapter.machine.waiting, adapter.machine.qEvents.length >= 2]));
    let lit = false;
    for (let i = 0; i < 20 && !lit; i++) {
        adapter.advanceNs(1_000_000);
        if (adapter.machine.q === 1) lit = board.ledBrightnessNow('led1') > 0.05;
    }
    checks.push(eq('Q high lights the green LED and drives the Q pin', [true, true],
        [lit, board.getPinState('cpu1.q')?.driveHigh === !!adapter.machine.q]));
    circuit.setControl('sw_ef1', 1);
    adapter.advanceNs(60_000_000);
    const events = adapter.machine.qEvents.length;
    checks.push(eq('closed EF1 branches to IDL and stops Q edges', [true, 0],
        [adapter.machine.waiting, (adapter.advanceNs(20_000_000), adapter.machine.qEvents.length - events)]));
    return summarize(checks);
}

export async function checkI8086Ne2000Ping (bench, circuit, examples) {
    const [{flatWire}, {extract8086Machine}, {createI8086Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/i8086-extract.js'),
        import('cw-board/i8086-adapter.js')
    ]);
    const {Lan} = await import('cw-board/net/lan.js');
    const board = circuit.board;
    const config = extract8086Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const checks = [
        eq('decoded 8088 memory map, PPI and NE2000 windows', [
            ['ram', 0, 0x1ffff], ['rom', 0xe0000, 0xfffff],
            ['ppi', 'ppi1', 0x300, 32], ['ne2000', 'eth0', 0x320, 32]
        ], [
            ...config.regions.map(({kind, start, end}) => [kind, start, end]),
            ...config.chips.map(({kind, name, at, span}) => [kind, name, at, span])
        ])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createI8086Adapter({
        config: {clockHz: 4_772_727, ...config},
        rom,
        romAt: 0x100000 - rom.length
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    const lan = new Lan({name: 'gallery-peer'});
    lan.attach(adapter.machine.chips.eth0);
    const peer = {
        deliver(frame) {
            const bytes = Uint8Array.from(frame);
            if (bytes[5] !== 0x0b ||
                String.fromCharCode(...bytes.subarray(14, 20)) !== 'PING42') return;
            const reply = Uint8Array.from([
                0x02, 0x00, 0x00, 0x80, 0x00, 0x0a,
                0x02, 0x00, 0x00, 0x80, 0x00, 0x0b,
                0x88, 0xb5, ...Array.from('PONG99', ch => ch.charCodeAt(0))
            ]);
            lan.send(reply, peer);
        }
    };
    lan.attach(peer);
    const leds = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightnessNow(`led${bit}`) > 0.05)
        .join(',');
    const status = () => [0, 1, 2]
        .filter(bit => board.ledBrightnessNow(`stat${bit}`) > 0.05)
        .join(',');
    circuit.setControl('sw1', 1);
    circuit.setControl('sw6', 1);
    adapter.advanceNs(5_000_000);
    checks.push(eq('GUEST TX and RX markers recorded', [1, 1],
        [adapter.machine.mem[0x400], adapter.machine.mem[0x401]]));
    checks.push(eq('closed switches mirror onto port B LEDs', '1,6', leds()));
    checks.push(eq('INIT, TX and RX status LEDs are lit', '0,1,2', status()));
    checks.push(eq('peer reply PONG99 lands in RAM 0500h', 'PONG99',
        Array.from(adapter.machine.mem.slice(0x50e, 0x514))
            .map(byte => String.fromCharCode(byte)).join('')));
    checks.push(eq('offline LAN saw the request and reply', {sent: 2, delivered: 2, refused: 0}, lan.counters));
    circuit.setControl('sw1', 0);
    circuit.setControl('sw6', 0);
    circuit.setControl('sw0', 1);
    circuit.setControl('sw7', 1);
    adapter.advanceNs(2_000_000);
    checks.push(eq('the switch mirror keeps updating after the reply', '0,7', leds()));
    return summarize(checks);
}

export async function checkI8086SamplingCard (bench, circuit, examples) {
    const [{flatWire}, {extract8086Machine}, {createI8086Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/i8086-extract.js'),
        import('cw-board/i8086-adapter.js')
    ]);
    const board = circuit.board;
    const config = extract8086Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const checks = [
        eq('decoded memory map and sampling chips',
            [['ram', 0, 0x1ffff], ['rom', 0xe0000, 0xfffff],
                ['adc0809', 'adc1', 0x300, 16], ['dac0832', 'dac1', 0x310, 16], ['ppi', 'ppi1', 0x320, 16]],
            [...config.regions.map(({kind, start, end}) => [kind, start, end]),
                ...config.chips.map(({kind, name, at, span}) => [kind, name, at, span])])
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createI8086Adapter({
        config: {clockHz: 4_772_727, ...config},
        rom,
        romAt: 0x100000 - rom.length
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    const machine = adapter.machine;
    const settle = () => { for (let i = 0; i < 4; i++) adapter.advanceNs(1_250_000); };
    const ledCode = () => Array.from({length: 8}, (_, bit) => bit)
        .reduce((value, bit) => value | (board.ledBrightnessNow(`led${bit}`) > 0.05 ? 1 << bit : 0), 0);
    const dacCode = () => machine.chips.dac1.counts & 0xff;
    settle();
    checks.push(eq('ADC0809 reference follows the solved VCC rail', 5, machine.chips.adc1.vref));
    for (const [pot, expected] of [[0, 0], [0.5, 128], [1, 255]]) {
        circuit.setControl('pot0', pot);
        settle();
        const observed = ledCode();
        checks.push({
            check: `ADC channel 0 at ${pot} shows code near ${expected} on LEDs and DAC`,
            expected,
            observed: {leds: observed, dac: dacCode()},
            ok: Math.abs(observed - expected) <= 2 && dacCode() === (machine.chips.ppi1.outB & 0xff)
        });
    }
    circuit.setControl('sel', 1);
    circuit.setControl('pot1', 0.25);
    settle();
    const channelOne = ledCode();
    checks.push({
        check: 'closing the channel switch samples ADC channel 1 near code 64',
        expected: 64,
        observed: {leds: channelOne, dac: dacCode(), pa0: machine.chips.ppi1.inA & 1},
        ok: Math.abs(channelOne - 64) <= 2 && (machine.chips.ppi1.inA & 1) === 1
    });
    return summarize(checks);
}

export async function checkRc2014Cards (bench, circuit, examples) {
    const [{flatWire}, {extractZ80Machine}, {createZ80Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/z80-extract.js'),
        import('cw-board/z80-adapter.js')
    ]);
    const board = circuit.board;
    const config = extractZ80Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const byKind = Object.fromEntries(config.ports.map(port => [port.kind, port]));
    const checks = [
        eq('decoded memory map and card ports', [
            ['rom', 0, 0x7fff], ['ram', 0x8000, 0xffff],
            ['acia6850', 'acia1', 0x80], ['buffer', 'in1', 0], ['latch', 'out1', 0]
        ], [
            ...config.regions.map(({kind, start, end}) => [kind, start, end]),
            ...['acia6850', 'buffer', 'latch'].map(kind => [kind, byKind[kind]?.name, byKind[kind]?.at])
        ]),
        eq('input buffer and output latch share the direction-aware port window',
            byKind.buffer?.selectMask, byKind.latch?.selectMask)
    ];
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createZ80Adapter({
        config: {clockHz: 4_000_000, regions: config.regions, ports: config.ports},
        rom
    });
    adapter.attachBoard(boardAtClockOrigin(board));
    const leds = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightnessNow(`led${bit}`) > 0.1)
        .join(',');
    const settle = () => adapter.advanceNs(10_000_000);
    settle();
    checks.push(eq('open input switches leave all output LEDs dark', '', leds()));
    circuit.setControl('sw0', 1);
    settle();
    checks.push(eq('closing SW0 passes bit 0 through the 74HC244 to output latch Q0', '0', leds()));
    circuit.setControl('sw2', 1);
    circuit.setControl('sw7', 1);
    settle();
    checks.push(eq('closing SW2 and SW7 lights Q2 and Q7 beside Q0', '0,2,7', leds()));
    circuit.setControl('sw0', 0);
    circuit.setControl('sw2', 0);
    circuit.setControl('sw7', 0);
    settle();
    checks.push(eq('opening every switch clears every output LED', '', leds()));
    return summarize(checks);
}

export async function check8086Blink (bench, circuit, examples) {
    const [{flatWire}, {extract8086Machine}, {createI8086Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/i8086-extract.js'),
        import('cw-board/i8086-adapter.js')
    ]);
    const board = circuit.board;
    const config = extract8086Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createI8086Adapter({config: {clockHz: 4_772_727, ...config}, rom, romAt: 0x100000 - rom.length});
    adapter.attachBoard(boardAtClockOrigin(board));
    const lit = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightness(`led${bit}`) > 0.1);
    const samples = [lit()];
    for (const milliseconds of [250, 500, 500]) {
        adapter.advanceNs(milliseconds * 1_000_000);
        samples.push(lit());
    }
    return summarize([eq('wired LEDs at reset and during the first three half-cycles',
        [[], [0], [], [0]], samples)]);
}

// The 8088 control card: switches on PPI port A mirror to LEDs on port B, while
// the 8254 PIT -> 8259 PIC interrupt toggles the PC0 heartbeat and returns from
// its ISR without perturbing the foreground loop or the LED mirror.
export async function check8086ControlCard (bench, circuit, examples) {
    const [{flatWire}, {extract8086Machine}, {createI8086Adapter}] = await Promise.all([
        import('cw-circuit-ui/model/wire-endpoints.js'),
        import('cw-board/i8086-extract.js'),
        import('cw-board/i8086-adapter.js')
    ]);
    const board = circuit.board;
    const config = extract8086Machine({parts: circuit.parts, wires: circuit.wires.map(flatWire)});
    if (!config.ok) throw new Error(config.reasons.join(', '));
    const rom = await readFile(join(examples, bench.rom));
    const adapter = createI8086Adapter({config: {clockHz: 4_772_727, ...config}, rom, romAt: 0x100000 - rom.length});
    adapter.attachBoard(boardAtClockOrigin(board));
    const machine = adapter.machine;
    const word = address => machine.mem[address] | (machine.mem[address + 1] << 8);
    const leds = () => Array.from({length: 8}, (_, bit) => bit)
        .filter(bit => board.ledBrightnessNow(`led${bit}`) > 0.02)
        .join(',');
    const heartbeat = () => board.getPinState('ppi1.PC0')?.driveHigh ? 1 : 0;
    const checks = [
        eq('decoded memory map and control chips',
            [['ram', 0, 0x1ffff], ['rom', 0xe0000, 0xfffff],
                ['ppi', 'ppi1', 0], ['pit', 'pit1', 0x20], ['pic', 'pic1', 0x40]],
            [...config.regions.map(({kind, start, end}) => [kind, start, end]),
                ...config.chips.map(({kind, name, at}) => [kind, name, at])])
    ];

    adapter.advanceNs(20_000_000);
    const ticksAfter20ms = word(0x502);
    const mainAfter20ms = word(0x500);
    checks.push(eq('all switch LEDs are dark with every switch open', '', leds()));
    checks.push({
        check: 'PIT/PIC interrupts run and the handler acknowledges with EOI',
        expected: 'at least 2 interrupts in 20 ms, PIC ISR clear',
        observed: {ticks: ticksAfter20ms, picIsr: machine.chips.pic1.isr & 0xff},
        ok: ticksAfter20ms >= 2 && (machine.chips.pic1.isr & 0xff) === 0
    });

    circuit.setControl('sw0', 1);
    adapter.advanceNs(2_000_000);
    checks.push(eq('closing SW0 lights only LED0 through the port A -> B mirror', '0', leds()));
    circuit.setControl('sw7', 1);
    adapter.advanceNs(2_000_000);
    checks.push(eq('closing SW7 lights LED7 beside LED0', '0,7', leds()));
    circuit.setControl('sw0', 0);
    circuit.setControl('sw7', 0);
    adapter.advanceNs(2_000_000);
    checks.push(eq('opening both switches darkens the mirror LEDs again', '', leds()));

    const ticksBefore = word(0x502);
    const mainBefore = word(0x500);
    let previous = heartbeat();
    let toggles = 0;
    for (let step = 0; step < 75; step++) {
        adapter.advanceNs(20_000_000);
        const now = heartbeat();
        if (now !== previous) { toggles++; previous = now; }
    }
    const interrupts = word(0x502) - ticksBefore;
    checks.push({
        check: 'the timer ISR toggles the PC0 heartbeat about once per 0.44 s',
        expected: 'at least 2 toggles and ~109 interrupts in 1.5 s',
        observed: {toggles, interrupts},
        ok: toggles >= 2 && interrupts > 80 && interrupts < 130
    });
    checks.push({
        check: 'the foreground loop keeps counting while interrupts are serviced',
        expected: 'main-loop counter advances',
        observed: {before: mainBefore, after: word(0x500)},
        ok: word(0x500) > mainBefore
    });
    checks.push(eq('the ISR leaves the switch-mirror LEDs untouched', '', leds()));
    return summarize(checks);
}
