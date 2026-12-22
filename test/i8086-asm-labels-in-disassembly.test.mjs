/**
 * A learner who writes `delay_loop:` reads `delay_loop` in the disassembly, not `jmp 0106h`.
 *
 * The assembler's `symbols` and the disassembler's `labels` were joined upstream (bw-board
 * `labelsFromAssembly` + `target.setSymbols`); what Lite owns is carrying the symbol table
 * from the ASM tab's `requestAssembly` to the DOS bench the program runs in. This drives that
 * whole route with no seam: the production assembler, the production bench, the target's own
 * `disasm`. The control run (no symbols) shows the bare address, so the name is the join's.
 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {requestAssembly} from '../overlay/scratch-gui/src/lib/bw-asm/assemble-route.js';
import {createI8086DosBench} from '../overlay/scratch-gui/src/lib/bw-debug/i8086-dos-bench.js';

const SRC = `
        org 100h
start:  mov ax, BUFSIZE
        jmp delay_loop
delay_loop:
        mov ax, [counter]
        jmp start
counter dw 0
BUFSIZE equ 1234h
`;

const benchFor = async (withSymbols) => {
    const out = await requestAssembly({source: SRC, device: 'i8086'},
        {hostedFetch: () => { throw new Error('escaped to the hosted assembler'); }});
    assert.equal(out.format, 'com');
    return {out, bench: await createI8086DosBench({bytes: out.bytes, format: out.format,
        ...(withSymbols ? {symbols: out.symbols} : {})})};
};

// `jmp delay_loop` is the second instruction: org 100h, after the 3-byte `mov ax, imm16`.
const jmpText = bench => {
    const {cs} = bench.target.regs();
    return bench.target.disasm(((cs << 4) + 0x103) & 0xfffff).text;
};

test('requestAssembly carries the assembler symbol table with the image', async () => {
    const {out} = await benchFor(false);
    assert.ok(out.symbols instanceof Map && out.symbols.has('delay_loop'), 'the symbol table travels with the image');
});

test('the disassembly of an assembled program names delay_loop', async () => {
    const {bench} = await benchFor(true);
    const text = jmpText(bench);
    assert.match(text, /delay_loop/, `expected the label, got: ${text}`);
    assert.doesNotMatch(text, /\b0*10[0-9A-F]h\b/i, `expected no bare address, got: ${text}`);
});

test('without symbols the same jump reads as an address (the join is what names it)', async () => {
    const {bench} = await benchFor(false);
    assert.doesNotMatch(jmpText(bench), /delay_loop/);
});

test('an EQU is not turned into a label', async () => {
    const {bench} = await benchFor(true);
    assert.equal(bench.target.symbolAt(0x1234), null);
});

test('every hop from the ASM tab to the bench forwards i8086Symbols', async () => {
    const {readFileSync} = await import('node:fs');
    const src = f => readFileSync(new URL(`../overlay/scratch-gui/src/${f}`, import.meta.url), 'utf8');
    const actions = src('components/tw-pseudocode/pseudocode-importer-actions.jsx');
    const panel = src('components/tw-pseudocode/debug-panel.jsx');
    const runner = src('lib/bw-debug/debug-runner.js');
    assert.match(actions, /i8086Symbols: out\.symbols/);
    assert.match(panel, /const \{i8086Symbols\} = e\.detail/);
    assert.match(panel, /i8086Symbols: e\.detail\.i8086Symbols/);
    assert.match(runner, /symbols: bootMedia\.i8086Symbols/);
});
