// `brickwright machine run-rom` — boot a ROM on one of the small classic CPU
// trainers (8085, CDP1802, MC6809) from the CLI, step it to a stop or budget,
// and print the resulting registers/serial output as JSON.
//
// This is the CLI counterpart to Machine Manager activation and the GUI debug
// runner: the same adapter factories and core models, but no browser needed.
import { readFileSync } from 'node:fs';

const numberArg = (text, name) => {
    const value = Number(text);
    if (!Number.isSafeInteger(value) || value < 0) {
        throw new Error(`${name} must be a non-negative integer`);
    }
    return value;
};

export const RUN_ROM_USAGE = `usage: machine-manager run-rom PROGRAM.bin --machine i8085|cdp1802|m6809
         [--rom-at N] [--entry N] [--max-steps N] [--serial TEXT] [--config FILE]
`;

/** Parse and execute a run-rom request; injectable I/O mirrors machine-manager. */
export async function runClassicRom(rest, out, err, {readFile = readFileSync} = {}) {
    const args = [...rest];
    const options = {file: null, machine: null, romAt: null, entry: null,
        maxSteps: 100_000, serial: null, configPath: null};
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (!arg.startsWith('--')) {
            if (options.file) { err(RUN_ROM_USAGE); return 2; }
            options.file = arg;
            continue;
        }
        const take = () => {
            const value = args[++i];
            if (value === undefined) throw new Error(`${arg} requires a value`);
            return value;
        };
        if (arg === '--machine') options.machine = take().toLowerCase();
        else if (arg === '--rom-at') options.romAt = numberArg(take(), arg);
        else if (arg === '--entry') options.entry = numberArg(take(), arg);
        else if (arg === '--max-steps') options.maxSteps = numberArg(take(), arg);
        else if (arg === '--serial') options.serial = take();
        else if (arg === '--config') options.configPath = take();
        else throw new Error(`unknown option ${arg}`);
    }
    if (!options.file || !options.machine) { err(RUN_ROM_USAGE); return 2; }
    if (!['i8085', 'cdp1802', 'm6809'].includes(options.machine)) {
        throw new Error('--machine must be i8085, cdp1802 or m6809');
    }
    if (options.machine === 'm6809' && options.romAt != null) {
        throw new Error('--rom-at is not used by m6809: the trainer maps ROM at its configured ROM region');
    }
    const raw = await readFile(options.file);
    const bytes = raw instanceof Uint8Array
        ? raw.slice() : new Uint8Array(raw.buffer ? raw : Buffer.from(raw));
    if (!bytes.length) throw new Error(`${options.file}: ROM is empty`);

    let config = {};
    if (options.configPath) {
        const text = await readFile(options.configPath, 'utf8');
        config = JSON.parse(typeof text === 'string' ? text : new TextDecoder().decode(text));
        if (!config || typeof config !== 'object' || Array.isArray(config)) {
            throw new Error('--config must contain a JSON object');
        }
    }

    const serialOut = [];
    let adapter;
    let machine;
    if (options.machine === 'i8085') {
        const {createI8085Adapter} = await import('cw-board/i8085-adapter.js');
        adapter = createI8085Adapter({
            ...config,
            clockHz: config.clockHz || 1_000_000,
            rom: bytes,
            romAt: options.romAt ?? 0
        });
    } else if (options.machine === 'cdp1802') {
        const {createCdp1802Adapter} = await import('cw-board/cdp1802-adapter.js');
        const romAt = options.romAt ?? 0;
        adapter = createCdp1802Adapter({
            ...config,
            clockHz: config.clockHz || 1_000_000,
            rom: bytes,
            romAt,
            entry: options.entry ?? romAt
        });
    } else {
        const {createM6809Adapter} = await import('cw-board/m6809-adapter.js');
        const {M6809_TRAINER} = await import('cw-board/m6809-trainer.js');
        adapter = createM6809Adapter({
            config: Object.keys(config).length ? config : M6809_TRAINER,
            clockHz: config.clockHz || 1_000_000,
            rom: bytes
        });
    }
    machine = adapter.machine;
    if (adapter.onSerial) adapter.onSerial(byte => serialOut.push(byte & 0xff));
    if (options.serial && options.machine === 'm6809') {
        for (const byte of new TextEncoder().encode(options.serial)) adapter.sendSerial(byte);
    }

    let steps = 0;
    while (steps < options.maxSteps) {
        if (options.machine === 'i8085' && (machine.halted || machine.fault)) break;
        if (options.machine === 'cdp1802' && (machine.waiting || machine.fault)) break;
        if (options.machine === 'm6809' && (machine.halted || machine.fault)) break;
        machine.step();
        steps++;
    }

    const registers = options.machine === 'cdp1802'
        ? {
            r: [...machine.r], d: machine.d, df: machine.df, q: machine.q,
            ef: [...machine.ef], p: machine.p, x: machine.x, ie: machine.ie,
            mode: machine.mode, waiting: machine.waiting
        }
        : machine.registers();
    const result = {
        machine: options.machine,
        steps,
        cycles: machine.cycles || 0,
        halted: Boolean(machine.halted || (options.machine === 'cdp1802' && machine.waiting)),
        fault: machine.fault || null,
        registers,
        serialOutput: String.fromCharCode(...serialOut),
        serialBytes: serialOut
    };
    out(JSON.stringify(result, null, 2) + '\n');
    return result.fault ? 1 : 0;
}

export default runClassicRom;
