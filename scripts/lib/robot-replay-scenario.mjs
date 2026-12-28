// SPDX-License-Identifier: BSD-3-Clause
import {readFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {createRobotLabApi} from '../../overlay/scratch-gui/src/lib/bw-sim/api/robot-lab-api.js';
import {LDU_M} from '../../overlay/scratch-gui/src/lib/bw-sim/contracts.js';
import {createEditor} from '../../overlay/scratch-gui/src/lib/bw-sim/editor/editor-state.js';
import {STEP_MS} from '../../overlay/scratch-gui/src/lib/bw-sim/hub-bridge.js';
import {parseModel, serializeModel} from '../../overlay/scratch-gui/src/lib/bw-sim/model/ldraw-model.js';
import {MODELS, MODELS_BASE} from '../../overlay/scratch-gui/src/lib/bw-sim/sim-session.js';
import {MATS} from '../../overlay/scratch-gui/src/lib/bw-sim/world/mats.js';

const fields = (object = {}, context, keys) => {
    if (!object || typeof object !== 'object' || Array.isArray(object)) throw new Error(context + ' must be an object');
    for (const key of Object.keys(object)) {
        if (!key.trim() || (keys && !keys.includes(key))) throw new Error(context + ': unexpected key ' + key);
    }
    return Object.entries(object);
};

export function validateScenario (input) {
    fields(input, 'scenario', ['model', 'mat', 'sampleHz', 'hoistStopsMm', 'phases']);
    if (typeof input.model !== 'string' || !input.model.endsWith('.ldr')) throw new Error('Expected a .ldr model');
    if (input.mat !== undefined && !MATS.some(mat => mat.id === input.mat)) throw new Error('Unknown replay mat');
    if (input.sampleHz !== undefined &&
        (!Number.isInteger(input.sampleHz) || input.sampleHz < 1 || input.sampleHz > 1000 / STEP_MS)) {
        throw new Error('sampleHz must be a whole number from 1 to ' + 1000 / STEP_MS);
    }
    if (!Array.isArray(input.phases) || !input.phases.length) throw new Error('Expected non-empty phases');
    for (const [id, mm] of fields(input.hoistStopsMm, 'hoistStopsMm')) {
        if (mm !== null && !Number.isFinite(mm)) throw new Error('Invalid stop for ' + id);
    }
    let duration = 0;
    for (const [index, phase] of input.phases.entries()) {
        const label = 'phase ' + (index + 1);
        fields(phase, label, ['ms', 'motors', 'expect']);
        if (!Number.isSafeInteger(phase.ms) || phase.ms <= 0 || phase.ms % STEP_MS) {
            throw new Error(label + ': ms must be a positive multiple of ' + STEP_MS);
        }
        duration += phase.ms;
        for (const [key, command] of fields(phase.motors, label + ' motors')) {
            if (!Number.isFinite(command) && !['brake', 'hold', 'coast'].includes(command)) {
                throw new Error(label + ': expected degrees/s, brake, hold or coast for motor ' + key);
            }
        }
        for (const [metric, limits] of fields(phase.expect, label + ' expect', ['angleDeg', 'speedDps', 'freeMm', 'tensionN'])) {
            for (const [key, limitsForKey] of fields(limits, label + ' ' + metric)) {
                if (!Array.isArray(limitsForKey) || limitsForKey.length !== 2 ||
                    !limitsForKey.every(Number.isFinite) || limitsForKey[0] > limitsForKey[1]) {
                    throw new Error(label + ': expected [minimum, maximum] for ' + metric + ' ' + key);
                }
            }
        }
    }
    if (duration > 20000) throw new Error('Scenario exceeds the 20 s replay window');
    return input;
}

// Bare catalogue names use the shipped model. Paths (including ./name.ldr)
// resolve from the scenario file so recordings can travel with a project.
export function readScenario (file, catalog) {
    const scenario = validateScenario(JSON.parse(readFileSync(file, 'utf8')));
    const name = scenario.model;
    const source = MODELS.some(m => m.file === name) ?
        new URL('../../overlay/scratch-gui/' + MODELS_BASE + name, import.meta.url) : resolve(dirname(file), name);
    let text = readFileSync(source, 'utf8');
    if (Object.keys(scenario.hoistStopsMm ?? {}).length) {
        const {model, refusals} = parseModel(text);
        if (refusals.length) throw new Error(name + ' ' + JSON.stringify(refusals));
        const editor = createEditor({model, catalog});
        for (const [id, mm] of Object.entries(scenario.hoistStopsMm)) {
            editor.apply({type: 'setHoistStop', id, minFreeLdu: mm === null ? null : mm / (1000 * LDU_M)});
        }
        // Match exitBuild in the GUI. Rounding the untouched part transforms
        // to six decimals can change which outrigger reaches the floor first.
        text = serializeModel(editor.model, {precision: 12});
    }
    return {scenario, text};
}

// Use the editor API for direct motors, including models without a SPIKE
// hub. A repeated port on a multi-hub model must be addressed by actuator ID.
export function playScenario (session, scenario, capture, interval, trace) {
    const api = createRobotLabApi({getSession: () => session, getStatus: () => 'running'});
    try {
        const motors = api.motors();
        const keys = motors.map(m => motors.filter(other => other.port === m.port).length === 1 ? m.port : m.id);
        const ropes = (session.mechanism.couplings || []).filter(c => c.kind === 'rope');
        const names = ropes.map(c => {
            const matches = (session.model.ropes || []).filter(r => r.around.length === c.parts.length &&
                r.around.every((part, i) => part === c.parts[i]));
            return matches.length === 1 ? matches[0].id : c.id;
        });
        if (new Set(names).size !== names.length || new Set(keys).size !== keys.length) throw new Error('Ambiguous sensor names');
        for (const id of Object.keys(scenario.hoistStopsMm ?? {})) {
            if (!names.includes(id)) throw new Error('No simulated rope ' + id);
        }
        const hoistStopsMm = Object.fromEntries(ropes.map((rope, i) =>
            [names[i], rope.minFreeM === undefined ? null : rope.minFreeM * 1000]));
        const read = () => {
            const states = session.core.ropeState();
            const encoders = motors.map(m => api.encoder(m.id));
            const metric = (refs, valueAt) => Object.fromEntries(refs.map((key, i) => {
                const value = valueAt(i);
                if (!Number.isFinite(value)) throw new Error('Missing reading for ' + key + ' at ' + session.time + ' ms');
                return [key, value];
            }));
            return {ms: session.time, angleDeg: metric(keys, i => encoders[i].angleDeg),
                speedDps: metric(keys, i => encoders[i].speedDps),
                freeMm: metric(names, i => states[i]?.free * 1000), tensionN: metric(names, i => states[i]?.tension)};
        };
        const initial = read(), samples = trace ? [initial] : undefined, phases = [], failures = [];
        // Anchor the grid at zero, even across commands between samples.
        // At 30 Hz the first three completed poses are at 30, 65 and 100 ms.
        const {sampleHz} = scenario;
        const sampleTime = i => sampleHz === undefined ? i * interval :
            Math.floor(i * (1000 / STEP_MS) / sampleHz) * STEP_MS;
        let nextSample = 1;
        for (const [i, phase] of scenario.phases.entries()) {
            for (const [key, command] of Object.entries(phase.motors ?? {})) {
                const motor = motors[keys.indexOf(key)];
                if (!motor) throw new Error('Unknown motor ' + key + '. Available motors: ' + keys.join(', '));
                const result = typeof command === 'number' ? api.setMotor(motor.id, {speedDps: command}) : api.stopMotor(motor.id, command);
                if (!result.ok) throw new Error('Motor ' + key + ': ' + result.message);
            }
            // Keep the command boundary even between regular samples.
            const end = session.time + phase.ms;
            while (session.time < end) {
                const target = sampleTime(nextSample);
                const dt = Math.min(end, target) - session.time;
                const before = session.time;
                session.tick(dt);
                capture();
                if (session.time !== before + dt) throw new Error('Unexpected clock advance at ' + before + ' ms');
                if (session.time === target) nextSample++;
                if (trace) samples.push(read());
            }
            const final = trace ? samples.at(-1) : read();
            phases.push({...final, motors: phase.motors ?? {}});
            for (const [metric, limits] of Object.entries(phase.expect ?? {})) {
                for (const [key, [min, max]] of Object.entries(limits)) {
                    const value = final[metric][key];
                    if (!Number.isFinite(value)) throw new Error('Unknown ' + metric + ' target ' + key);
                    if (value < min || value > max) failures.push({phase: i + 1, ms: final.ms, metric, key, min, max, value});
                }
            }
        }
        return {sampleHz, hoistStopsMm, initial, phases, samples, failures};
    } finally { api.dispose(); }
}
