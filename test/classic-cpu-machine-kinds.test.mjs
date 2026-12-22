// The 8085, CDP1802 and MC6809 trainers share one Machine Manager contract:
// the same schema validates them, activate builds a boot plan for their ROM
// slot, the debug runner attaches each core, and the CLI exposes both paths.
import {test} from 'node:test';
import assert from 'node:assert/strict';

import {
    MACHINE_KINDS, newMachineConfig, normalizeMachineConfig, validateMachineConfig
} from '../overlay/scratch-gui/src/lib/bw-machines/machine-config.js';
import {activateConfig} from '../overlay/scratch-gui/src/lib/bw-machines/activate.js';
import {runMachineConfig} from '../overlay/scratch-gui/src/lib/bw-machines/run-machine.js';
import {
    runnerCompilesProjectBlocks, selectDebugTargetKind, createDebugRunner
} from '../overlay/scratch-gui/src/lib/bw-debug/debug-runner.js';
import {getTargetKinds, describeMedia} from 'cw-board';
import {run as runMachineManager} from '../scripts/machine-manager.mjs';

const CLASSIC = [
    {kind: 'i8085', variant: '8085'},
    {kind: 'cdp1802', variant: '1802'},
    {kind: 'm6809', variant: '6809'},
];

// ROM bytes with a known result on each core's tiny fixture program.
const ROMS = {
    // 8085: MVI A,11h; STA 2000h; HLT
    i8085: Uint8Array.of(0x3e, 0x11, 0x32, 0x00, 0x20, 0x76),
    // CDP1802: SEQ; REQ; IDL
    cdp1802: Uint8Array.of(0x7b, 0x7a, 0x00),
    m6809: new Uint8Array(0x1000),
};

const cliHarness = files => {
    const io = {out: '', err: '', readFile: path => {
        if (!(path in files)) throw new Error(`no such file: ${path}`);
        return files[path];
    }};
    io.stdout = s => { io.out += s; };
    io.stderr = s => { io.err += s; };
    return io;
};

test('Machine Manager knows the classic CPU kinds and their ROM slots', () => {
    const picker = getTargetKinds().map(entry => entry.kind);
    for (const {kind, variant} of CLASSIC) {
        assert.ok(MACHINE_KINDS.includes(kind), `${kind} is a machine kind`);
        assert.ok(picker.includes(kind), `${kind} is offered by the target picker`);
        assert.deepEqual(describeMedia(kind).map(slot => slot.id), ['rom']);
        assert.equal(selectDebugTargetKind(kind), kind);
        assert.equal(runnerCompilesProjectBlocks({selectedKind: kind, bootMedia: null, userFirmware: null}), false);
        const normalized = normalizeMachineConfig({machine: kind, slots: {rom: 'program.bin'}});
        assert.equal(normalized.cpu.variant, variant);
        assert.deepEqual(normalized.bootOrder, ['rom']);
        assert.deepEqual(validateMachineConfig(normalized).errors, []);
    }
});

test('activate plans a functional ROM boot and preserves the inline machine config', async () => {
    for (const {kind} of CLASSIC) {
        const bytes = ROMS[kind];
        const config = newMachineConfig({
            title: `${kind} trainer`,
            machine: kind,
            machineConfig: kind === 'cdp1802' ? {memoryBytes: 0x100} : kind === 'm6809'
                ? {regions: [{kind: 'ram', start: 0, end: 0x7fff}, {kind: 'rom', start: 0xf000, end: 0xffff}],
                    chips: [{kind: 'acia6850', name: 'acia1', at: 0xa000}], clockHz: 2_000_000}
                : {aleConnected: true},
            slots: {rom: {url: `${kind}-program.bin`}}
        });
        const seen = [];
        const result = await activateConfig(config, {fetcher: async ref => {
            seen.push(ref.url);
            return {bytes};
        }});
        assert.equal(result.mode, 'functional');
        assert.equal(result.targetKind, kind);
        assert.equal(result.bootMedia.slot, 'rom');
        assert.equal(result.bootMedia.profile, null);
        assert.deepEqual(result.bootMedia.bytes, bytes);
        assert.deepEqual(seen, [`${kind}-program.bin`]);
        assert.deepEqual(result.debugRunnerOptions,
            {targetKind: kind, machineConfig: config.machineConfig, bootMedia: result.bootMedia});

        // run-machine carries the inline map on the media-load event so the
        // debug panel can hand it to the runner without a second lookup.
        let detail;
        await runMachineConfig(config, {
            fetcher: async ref => ({bytes}),
            dispatch: value => { detail = value; }
        });
        assert.equal(detail.kind, kind);
        assert.equal(detail.slotId, 'rom');
        assert.deepEqual(detail.machineConfig, config.machineConfig);
    }
});

test('the debug runner attaches all three classic trainers from their ROM media', async () => {
    for (const {kind} of CLASSIC) {
        const messages = [];
        const runner = createDebugRunner({
            targetKind: kind,
            onChange: ui => { messages.push(ui.message || ''); },
            bootMedia: {
                slot: 'rom', name: `${kind}.bin`, bytes: ROMS[kind],
                ...(kind === 'm6809'
                    ? {machineConfig: {regions: [{kind: 'ram', start: 0, end: 0x7fff},
                        {kind: 'rom', start: 0xf000, end: 0xffff}],
                    chips: [{kind: 'acia6850', name: 'acia1', at: 0xa000}]}}
                    : {})
            }
        });
        try {
            await runner.start({paused: true});
            const state = runner.state();
            assert.equal(state.phase, 'paused', `${kind}: ${state.message}`);
            const ready = new RegExp(kind === 'i8085' ? '8085'
                : kind === 'cdp1802' ? 'CDP1802' : 'MC6809');
            assert.ok(messages.some(message => ready.test(message)),
                `${kind} ready message missing: ${JSON.stringify(messages)}`);
        } finally {
            runner.destroy();
        }
    }
});

test('CLI validate and activate cover the classic CPU kinds', async () => {
    for (const {kind} of CLASSIC) {
        const text = JSON.stringify({
            title: `${kind} trainer`, machine: kind,
            slots: {rom: {url: `${kind}.bin`}},
            machineConfig: kind === 'm6809'
                ? {regions: [{kind: 'ram', start: 0, end: 0x7fff}, {kind: 'rom', start: 0xf000, end: 0xffff}]}
                : kind === 'cdp1802' ? {memoryBytes: 0x100} : {aleConnected: true}
        });
        const validateIo = cliHarness({'config.json': text});
        assert.equal(await runMachineManager(['validate', 'config.json'], validateIo), 0, validateIo.err);
        assert.equal(JSON.parse(validateIo.out).ok, true);

        const activateIo = cliHarness({'config.json': text});
        assert.equal(await runMachineManager(['activate', 'config.json'], activateIo), 0, activateIo.err);
        const plan = JSON.parse(activateIo.out);
        assert.equal(plan.mode, 'functional');
        assert.equal(plan.targetKind, kind);
        assert.equal(plan.bootMedia.slot, 'rom');
        assert.deepEqual(plan.wouldFetch, [`${kind}.bin`]);
    }
});

test('activation rejects an empty classic-trainer ROM before the runner attaches', async () => {
    for (const {kind} of CLASSIC) {
        const config = newMachineConfig({machine: kind, slots: {rom: 'empty.bin'}});
        await assert.rejects(
            () => activateConfig(config, {fetcher: async () => ({bytes: new Uint8Array()})}),
            /rom: image is empty/,
            kind
        );
    }
});

test('CLI run-rom boots the 8085, CDP1802 and MC6809 trainers and prints state JSON', async () => {
    // 8085: MVI A,11h; STA 2000h; HLT
    let io = cliHarness({'prog.bin': Buffer.from(ROMS.i8085)});
    assert.equal(await runMachineManager(['run-rom', 'prog.bin', '--machine', 'i8085'], io), 0, io.err);
    let result = JSON.parse(io.out);
    assert.equal(result.machine, 'i8085');
    assert.equal(result.halted, true);
    assert.equal(result.fault, null);
    assert.equal(result.registers.a, 0x11);
    assert.ok(result.cycles > 0);

    // CDP1802: SEQ; REQ; IDL — stops waiting with Q low.
    io = cliHarness({'prog.bin': Buffer.from(ROMS.cdp1802)});
    assert.equal(await runMachineManager(['run-rom', 'prog.bin', '--machine', 'cdp1802'], io), 0, io.err);
    result = JSON.parse(io.out);
    assert.equal(result.machine, 'cdp1802');
    assert.equal(result.halted, true);
    assert.equal(result.registers.waiting, true);
    assert.equal(result.registers.q, 0);
    assert.equal(result.registers.mode, 'run');

    // MC6809: configure the ACIA, transmit 'H', spin.
    const m6809Rom = new Uint8Array(0x1000);
    m6809Rom.set(Uint8Array.of(
        0x86, 0x03, 0xb7, 0xa0, 0x00, // LDA #$03; STA $A000 (ACIA reset)
        0x86, 0x15, 0xb7, 0xa0, 0x00, // LDA #$15; STA $A000 (8N1)
        0x86, 0x48, 0xb7, 0xa0, 0x01, // LDA #'H'; STA $A001 (TX data)
        0x20, 0xfe                    // BRA *
    ), 0);
    m6809Rom[0xffe] = 0xf0;
    m6809Rom[0xfff] = 0x00;
    io = cliHarness({'prog.bin': Buffer.from(m6809Rom)});
    assert.equal(await runMachineManager(
        ['run-rom', 'prog.bin', '--machine', 'm6809', '--max-steps', '40'], io), 0, io.err);
    result = JSON.parse(io.out);
    assert.equal(result.machine, 'm6809');
    assert.equal(result.steps, 40, 'a spinning program stops at the step budget');
    assert.equal(result.serialOutput, 'H');
    assert.deepEqual(result.serialBytes, [0x48]);
    assert.equal(result.fault, null);
    assert.equal(result.registers.pc, 0xf00f);
});

test('CLI run-rom refuses missing options, unknown machines and empty ROMs', async () => {
    let io = cliHarness({});
    assert.equal(await runMachineManager(['run-rom', 'prog.bin'], io), 2);
    assert.match(io.err, /--machine/);
    io = cliHarness({'prog.bin': Buffer.from(ROMS.i8085)});
    assert.equal(await runMachineManager(['run-rom', 'prog.bin', '--machine', 'z80'], io), 1);
    assert.match(io.err, /--machine must be i8085, cdp1802 or m6809/);
    io = cliHarness({'prog.bin': Buffer.alloc(0)});
    assert.equal(await runMachineManager(['run-rom', 'prog.bin', '--machine', 'i8085'], io), 1);
    assert.match(io.err, /ROM is empty/);
    io = cliHarness({'prog.bin': Buffer.from(ROMS.i8085)});
    assert.equal(await runMachineManager(
        ['run-rom', 'prog.bin', '--machine', 'm6809', '--rom-at', '0xf000'], io), 1);
    assert.match(io.err, /--rom-at is not used by m6809/);
});
