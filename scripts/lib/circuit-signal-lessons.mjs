function netOf (board, part, terminal) {
    const net = board.getNets().find(item =>
        item.terminals.some(end => end.part === part && end.terminal === terminal));
    if (!net) throw new Error(`Missing net for ${part}.${terminal}`);
    return net.id;
}

const voltage = (board, part, terminal) => board.nodeVoltage(netOf(board, part, terminal));
const voltsAcross = (board, part) => voltage(board, part, 'a') - voltage(board, part, 'b');
function advance (board, ms) {
    board.advanceTo(board.getTime() + BigInt(Math.round(ms * 1e6)));
    const {failure} = board.transientAnalysisStatus();
    if (failure) throw new Error(`Transient analysis failed: ${failure.reason}`);
}
const near = (check, expected, observed, tolerance) => ({
    check, expected, observed, tolerance,
    ok: Number.isFinite(observed) && Math.abs(observed - expected) <= tolerance
});

const sample = (board, count, ms, read) => Array.from({length: count}, () => {
    advance(board, ms);
    return read();
});
const amplitude = (samples, cycles = 1) => {
    let cosine = 0;
    let sine = 0;
    for (const [index, value] of samples.entries()) {
        const phase = 2 * Math.PI * cycles * index / samples.length;
        cosine += value * Math.cos(phase);
        sine += value * Math.sin(phase);
    }
    return 2 * Math.hypot(cosine, sine) / samples.length;
};

const lessons = {
    '43-rc-timing': (circuit, board) => {
        // Time is already 1 ms after the startup check.
        advance(board, 999);
        const charged = voltsAcross(board, 'c1');
        circuit.setControl('sw_discharge', 1);
        advance(board, 400);
        const discharged = voltsAcross(board, 'c1');
        circuit.setControl('sw_discharge', 0);
        advance(board, 1000);
        return [
            near('capacitor reaches 63% of the supply after one time constant', 3.16, charged, 0.06),
            near('the discharge switch drains the capacitor', 0.49, discharged, 0.12),
            near('opening the discharge switch charges it again', 3.34, voltsAcross(board, 'c1'), 0.12)
        ];
    },
    '49-function-generator-sine': (circuit, board) => {
        const read = () => voltsAcross(board, 'r1');
        const [peak, midpoint, valley, nextMidpoint, nextPeak] = sample(board, 5, 0.25, read);
        return [
            near('positive peak at one quarter of the 1 kHz period', 5, peak, 0.04),
            near('falling midpoint has the 2.5 V offset', 2.5, midpoint, 0.04),
            near('negative peak at three quarters of the period', 0, valley, 0.04),
            near('rising midpoint has the 2.5 V offset', 2.5, nextMidpoint, 0.04),
            near('positive peak repeats one period later', 5, nextPeak, 0.04)
        ];
    },
    '50-rc-scope': (circuit, board) => {
        advance(board, 80);
        const trace = sample(board, 80, 0.125, () => [
            voltage(board, 'fg1', 'pos'), voltsAcross(board, 'c1')
        ]);
        const [input, output] = [0, 1].map(channel => amplitude(trace.map(row => row[channel])));
        const edited = circuit.toJSON();
        Object.assign(edited.parts.find(part => part.id === 'fg1').params, {wave: 'triangle', freq: 20000, amplitude: 3, offset: 0});
        edited.parts.find(part => part.id === 'r1').params.ohms = 1000;
        edited.parts.find(part => part.id === 'c1').params.farads = 1e-9;
        const triangle = circuit.constructor.fromJSON(edited);
        triangle.setPower(true);
        triangle.board.initializeTransientFromOperatingPoint();
        // The 1 µs filter lags the 0.24 V/µs falling ramp at each −3 V valley.
        const receipt = triangle.advanceToLive(100_000n, {maxSteps: 1});
        if (!receipt.completed) throw new Error('Fast triangle did not complete its live quantum');
        return [
            near('100 Hz sine at the filter input, peak to peak', 5, 2 * input, 0.05),
            near('the RC low-pass attenuates 100 Hz', 0.157, output / input, 0.012),
            near('the RC filter retains the 20 kHz triangle ramp at the valley (V)',
                -2.76, voltsAcross(triangle.board, 'c1'), 0.01)
        ];
    },
    'pc26-motor-clamp': (circuit, board) => {
        circuit.setControl('sw1', 1);
        advance(board, 10);
        const driven = voltage(board, 'sw1', 'b');
        circuit.setControl('sw1', 0);
        advance(board, 0.001);
        const clamped = voltage(board, 'sw1', 'b');
        const flyback = Math.abs(board.branchCurrent('d1', 'anode'));
        const winding = Math.abs(board.branchCurrent('l1', 'a'));
        advance(board, 3);
        return [
            near('closed switch supplies the motor winding', 9, driven, 0.05),
            near('flyback diode clamps the switched node (V)', -1.37, clamped, 0.2),
            near('winding current continues through the flyback diode (A)', winding, flyback, 0.01),
            near('winding current decays after switch-off (A)', 0, Math.abs(board.branchCurrent('l1', 'a')), 0.04)
        ];
    },
    'pc29-capacitor-discharge': (circuit, board) => {
        circuit.setControl('charge', 1);
        advance(board, 2900);
        const charged = voltsAcross(board, 'cap');
        circuit.setControl('charge', 0);
        circuit.setControl('discharge', 1);
        advance(board, 100);
        const lit = Math.abs(board.branchCurrent('led', 'anode')) * 1000;
        advance(board, 4000);
        return [
            near('the charge switch fills the capacitor', 4.72, charged, 0.1),
            near('stored charge powers the LED with the supply disconnected', 2.71, lit, 0.2),
            near('the capacitor discharge gradually dims the LED', 0.09,
                Math.abs(board.branchCurrent('led', 'anode')) * 1000, 0.04)
        ];
    },
    'pc50-two-stage-rc': (circuit, board) => {
        const output = netOf(board, 'load', 'a');
        const points = board.runAc({
            sourceId: 'src',
            analysisProfile: 'source-analysis-v1',
            frequencies: [15.9155, 159.155, 1591.55],
            probes: [output]
        });
        // H(s) = 1 / (1.02 + 3.01 sτ + (sτ)²) for two equal RC stages
        // and a load resistance equal to 100 times the stage resistance.
        return points.flatMap(({hz, results}) => {
            const omegaTau = 2 * Math.PI * hz * 0.001;
            const real = 1.02 - omegaTau ** 2;
            const imag = 3.01 * omegaTau;
            const expectedDb = -20 * Math.log10(Math.hypot(real, imag));
            const expectedPhase = -Math.atan2(imag, real) * 180 / Math.PI;
            const {mag, phaseDeg} = results.get(output);
            return [
                near(`two-stage attenuation at ${hz} Hz (dB)`, expectedDb,
                    20 * Math.log10(mag), 0.3),
                near(`two-stage lag at ${hz} Hz (degrees)`, expectedPhase, phaseDeg, 2)
            ];
        });
    },
    'pc52-inductor-filter': (circuit, board) => {
        circuit.setPartParam('src', 'volts', 0);
        advance(board, 1500);
        circuit.setPartParam('src', 'volts', 5);
        advance(board, 0.05);
        const early = voltsAcross(board, 'load');
        advance(board, 1500);
        return [
            near('the inductor prevents an immediate rise at the filter output', 0, early, 0.08),
            near('the load reaches its DC divider voltage', 4.55, voltsAcross(board, 'load'), 0.1)
        ];
    },
    'pc89-rl-step': (circuit, board) => {
        circuit.setPartParam('src', 'volts', 0);
        advance(board, 1);
        circuit.setPartParam('src', 'volts', 5);
        return [0.025, 0.025, 0.05, 0.4].map((delta, i) => {
            const t = [25, 50, 100, 500][i];
            advance(board, delta);
            return near(`RL step current at ${t} µs (mA)`, 50 * (1 - Math.exp(-t / 100)),
                Math.abs(board.branchCurrent('r', 'a')) * 1000, 0.6);
        });
    },
    'lab25-leaky-integrator': (circuit) => {
        const fresh = () => circuit.constructor.fromJSON(circuit.toJSON());
        const checks = [];
        const close = (label, expected, observed, tolerance) => {
            checks.push(near(label, expected, observed, tolerance));
        };
        const step = fresh();
        advance(step.board, 0.1);
        step.setControl('sw_in', 1);
        advance(step.board, 2);
        const atTau = voltage(step.board, 'U1', '1_out');
        close('step response at one 2 ms time constant', 1 - Math.exp(-1), atTau, 0.03);
        advance(step.board, 2);
        const atTwoTau = voltage(step.board, 'U1', '1_out');
        close('step response at two time constants', 1 - Math.exp(-2), atTwoTau, 0.03);
        const fine = fresh();
        advance(fine.board, 0.1);
        fine.setControl('sw_in', 1);
        for (let i = 0; i < 8; i++) advance(fine.board, 0.25);
        close('finer solver substeps agree with the same 2 ms step', atTau,
            voltage(fine.board, 'U1', '1_out'), 0.02);

        const decay = fresh();
        advance(decay.board, 0.1);
        decay.setControl('sw_in', 1);
        advance(decay.board, 20);
        const start = voltage(decay.board, 'U1', '1_out');
        decay.setControl('sw_in', 0);
        advance(decay.board, 2);
        close('decay after one time constant is exp(-1) of the settled step',
            Math.exp(-1), voltage(decay.board, 'U1', '1_out') / start, 0.04);
        advance(decay.board, 2);
        close('decay after two time constants is exp(-2) of the settled step',
            Math.exp(-2), voltage(decay.board, 'U1', '1_out') / start, 0.04);

        const sat = fresh();
        advance(sat.board, 0.1);
        sat.setControl('sw_in', 1);
        sat.setControl('sw_gain', 1);
        advance(sat.board, 20);
        const clamped = voltage(sat.board, 'U1', '1_out');
        checks.push({
            check: 'high gain saturates the LM358 output below the +5 V rail',
            expected: '3.0 V < Vout < 4.5 V',
            observed: clamped,
            ok: clamped > 3.0 && clamped < 4.5,
        });
        advance(sat.board, 10);
        checks.push({
            check: 'saturated output stays clamped while the high-gain step remains applied',
            expected: 'change < 0.01 V',
            observed: voltage(sat.board, 'U1', '1_out') - clamped,
            ok: Math.abs(voltage(sat.board, 'U1', '1_out') - clamped) < 0.01,
        });
        sat.setControl('sw_gain', 0);
        sat.setControl('sw_in', 0);
        advance(sat.board, 2);
        checks.push({
            check: 'releasing both inputs lets the clamped output decay',
            expected: `< ${(clamped - 1).toFixed(3)} V`,
            observed: voltage(sat.board, 'U1', '1_out'),
            ok: voltage(sat.board, 'U1', '1_out') < clamped - 1,
        });
        return checks;
    },
    'lab26-harmonic-oscillator': (circuit) => {
        const fresh = () => circuit.constructor.fromJSON(circuit.toJSON());
        const periodMs = 2 * Math.PI * 10000 * 8e-8 * 1000;
        const checks = [];
        const sample = (bench, count, dtMs) => {
            const rows = [];
            for (let i = 0; i < count; i++) {
                advance(bench.board, dtMs);
                rows.push({
                    t: i * dtMs,
                    x: voltage(bench.board, 'U1', '1_out'),
                    v: voltage(bench.board, 'U1', '2_out'),
                });
            }
            return rows;
        };
        const kick = bench => {
            advance(bench.board, 0.1);
            bench.setControl('sw_kick', 1);
            advance(bench.board, 100);
            bench.setControl('sw_kick', 0);
        };

        const free = fresh();
        const rest = voltage(free.board, 'U1', '1_out');
        checks.push({
            check: 'oscillator rests near 0 V before a kick',
            expected: '< 0.01 V',
            observed: rest,
            ok: Math.abs(rest) < 0.01,
        });
        kick(free);
        const rows = sample(free, 120, 0.25);
        const crossings = [];
        for (let i = 1; i < rows.length; i++) {
            const a = rows[i - 1], b = rows[i];
            if (a.x <= 0 && b.x > 0) crossings.push(a.t + (b.t - a.t) * (-a.x) / (b.x - a.x));
        }
        const periods = crossings.slice(1).map((t, i) => t - crossings[i]);
        const average = periods.reduce((a, b) => a + b, 0) / Math.max(1, periods.length);
        checks.push({
            check: 'free oscillation period matches 2*pi*R*C',
            expected: periodMs,
            observed: average,
            tolerance: periodMs * 0.025,
            ok: Math.abs(average - periodMs) / periodMs < 0.025,
        });
        const amplitude = rowsSlice => Math.max(...rowsSlice.map(s => Math.abs(s.x)));
        const early = amplitude(rows.slice(0, 40));
        const late = amplitude(rows.slice(80));
        checks.push({
            check: 'undamped amplitude remains constant over several cycles',
            expected: 'early/late within 12% and > 0.2 V',
            observed: {early, late},
            ok: early > 0.2 && early < 0.6 && Math.abs(early - late) / early < 0.12,
        });
        const vPeak = Math.max(...rows.map(s => Math.abs(s.v)));
        checks.push({
            check: 'position and velocity amplitudes are comparable in quadrature',
            expected: '0.7 < vPeak/xPeak < 1.3',
            observed: {xPeak: early, vPeak},
            ok: vPeak > early * 0.7 && vPeak < early * 1.3,
        });

        const damped = fresh();
        kick(damped);
        damped.setControl('sw_damp', 1);
        const drows = sample(damped, 120, 0.25);
        const peaks = [];
        for (let i = 1; i < drows.length - 1; i++) {
            const a = drows[i - 1], b = drows[i], c = drows[i + 1];
            if (b.x > 0 && b.x >= a.x && b.x > c.x && b.x > 0.01) peaks.push(b.x);
        }
        const ratio = peaks.length > 1 ? peaks[1] / peaks[0] : 0;
        const expectedRatio = Math.exp(-2 * Math.PI * 0.1);
        checks.push({
            check: 'Damping resistor 50 kOhm gives zeta=0.1 envelope decay per cycle',
            expected: expectedRatio,
            observed: ratio,
            tolerance: 0.1,
            ok: peaks.length > 2 && Math.abs(ratio - expectedRatio) < 0.1
                && peaks.at(-1) < peaks[0] * 0.35,
        });
        return checks;
    },
    'lab32-line-follower': (circuit) => {
        const fresh = () => circuit.constructor.fromJSON(circuit.toJSON());
        const set = (c, board, {left, center, right}, ms) => {
            c.setControl('pot_l', left);
            c.setControl('pot_c', center);
            c.setControl('pot_r', right);
            advance(board, ms);
            const ml = board.getDeviceState('MOTOR_L');
            const mr = board.getDeviceState('MOTOR_R');
            return {
                bits: {
                    left: voltage(board, 'U1', '1_out') > 2.5,
                    center: voltage(board, 'U1', '2_out') > 2.5,
                    right: voltage(board, 'U2', '1_out') > 2.5,
                },
                drives: {
                    left: voltage(board, 'OR1', '1y') > 2.5,
                    right: voltage(board, 'OR1', '2y') > 2.5,
                },
                motors: {
                    left: {velocity: ml.velocity, direction: ml.direction},
                    right: {velocity: mr.velocity, direction: mr.direction},
                },
            };
        };
        const checks = [];
        for (const key of ['000', '001', '010', '011', '100', '101', '110', '111']) {
            const L = key[0] === '1', C = key[1] === '1', R = key[2] === '1';
            const c = fresh();
            const observed = set(c, c.board, {
                left: L ? 0.8 : 0.2, center: C ? 0.8 : 0.2, right: R ? 0.8 : 0.2,
            }, 0.1);
            const expected = {
                bits: {left: L, center: C, right: R},
                drives: {left: C || R, right: C || L},
            };
            checks.push({
                check: `LM393/74HC32 truth table for sensor state ${key}`,
                expected,
                observed: {bits: observed.bits, drives: observed.drives},
                ok: JSON.stringify(expected) === JSON.stringify(observed.bits && {
                    bits: observed.bits, drives: observed.drives,
                }),
            });
        }
        const center = fresh();
        const straight = set(center, center.board, {left: 0.2, center: 0.8, right: 0.2}, 4);
        checks.push({
            check: 'centre line drives both motors forward together',
            expected: 'both forward, velocity > 1 and equal within 0.01',
            observed: straight.motors,
            ok: straight.motors.left.direction === 'forward'
                && straight.motors.right.direction === 'forward'
                && straight.motors.left.velocity > 1 && straight.motors.right.velocity > 1
                && Math.abs(straight.motors.left.velocity - straight.motors.right.velocity) < 0.01,
        });
        const left = fresh();
        const leftTurn = set(left, left.board, {left: 0.8, center: 0.2, right: 0.2}, 4);
        checks.push({
            check: 'left sensor on the line brakes the left wheel while the right wheel runs',
            expected: 'right velocity > 2, left velocity < 0.01',
            observed: leftTurn.motors,
            ok: leftTurn.motors.right.velocity > 2 && leftTurn.motors.left.velocity < 0.01,
        });
        const right = fresh();
        const rightTurn = set(right, right.board, {left: 0.2, center: 0.2, right: 0.8}, 4);
        checks.push({
            check: 'right sensor on the line brakes the right wheel while the left wheel runs',
            expected: 'left velocity > 2, right velocity < 0.01',
            observed: rightTurn.motors,
            ok: rightTurn.motors.left.velocity > 2 && rightTurn.motors.right.velocity < 0.01,
        });
        const lost = fresh();
        set(lost, lost.board, {left: 0.2, center: 0.8, right: 0.2}, 4);
        const stopped = set(lost, lost.board, {left: 0.2, center: 0.2, right: 0.2}, 20);
        checks.push({
            check: 'all sensors dark brakes both motors to rest',
            expected: 'both stopped with |velocity| < 0.05',
            observed: stopped.motors,
            ok: stopped.motors.left.direction === 'stopped'
                && stopped.motors.right.direction === 'stopped'
                && Math.abs(stopped.motors.left.velocity) < 0.05
                && Math.abs(stopped.motors.right.velocity) < 0.05,
        });
        const back = set(lost, lost.board, {left: 0.2, center: 0.8, right: 0.2}, 4);
        checks.push({
            check: 'returning the centre sensor to the line restarts both wheels',
            expected: 'both forward with velocity > 1',
            observed: back.motors,
            ok: back.motors.left.direction === 'forward'
                && back.motors.right.direction === 'forward'
                && back.motors.left.velocity > 1 && back.motors.right.velocity > 1,
        });
        return checks;
    }
};

export async function checkSignalLesson (bench, circuit, examples, startProgram) {
    const {board} = circuit;
    let checks;
    if (bench.id === '06-active-low-high') {
        let vm;
        try {
            const runtime = await startProgram(bench, circuit, examples, value => { vm = value; });
            let elapsed = 0;
            vm.runtime.updateCurrentMSecs = () => { vm.runtime.currentMSecs = elapsed; };
            vm.runtime.updateCurrentMSecs();
            vm.runtime.ioDevices.clock.resetProjectTimer();
            const observed = [];
            for (const until of [200, 700, 1200]) {
                while (elapsed < until) {
                    elapsed += 20;
                    await runtime.stepFrames(vm, 1, 20);
                    advance(board, 20);
                }
                observed.push({
                    leds: ['led_low', 'led_high'].map(id => board.ledBrightness(id) > 0.002),
                    pins: ['P1.0', 'P1.1'].map(pin => voltage(board, 'mcu1', pin) > 1)
                });
            }
            const on = {leds: [true, true], pins: [false, true]};
            const off = {leds: [false, false], pins: [true, false]};
            const expected = [on, off, on];
            checks = [{check: 'both physical LEDs blink together despite opposite polarity',
                expected, observed, ok: JSON.stringify(expected) === JSON.stringify(observed)}];
        } finally {
            vm?.quit();
        }
    } else {
        const lesson = lessons[bench.id];
        if (!lesson) return null;
        checks = lesson(circuit, board);
    }
    return {status: checks.every(check => check.ok) ? 'pass' : 'fail', checks};
}
