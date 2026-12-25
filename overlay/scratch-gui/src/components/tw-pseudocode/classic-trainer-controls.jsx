import React, {useEffect, useState} from 'react';

const LABELS = {
    'cdp1802-elf': 'COSMAC ELF',
    'i8085-trainer': 'Intel 8085',
    'i8085-bus-trainer': 'Intel 8085 bus',
    'm6809-trainer': 'MC6809 ACIA'
};

export const hasClassicTrainer = board => board?.getParts()?.some(part => Object.hasOwn(LABELS, part.kind));

const hexAddress = value => '$' + value.toString(16).toUpperCase().padStart(4, '0');

function readPanel(board, id, kind) {
    const device = board.getDeviceState(id);
    if (!device?.machine) return null;
    const {machine, error, inputs} = device;
    const running = Boolean(inputs.RUN);
    if (kind === 'cdp1802-elf') {
        return {running, error, detail: 'R0 ' + hexAddress(machine.r[0]) + ' · Q ' + machine.q};
    }
    if (kind === 'i8085-bus-trainer') {
        const ramParts = board.getParts().filter(part => part.kind === '62256');
        const mem = ramParts.length === 1 ? board.getDeviceState(ramParts[0].id)?.mem : null;
        const byteLabel = address => hexAddress(address) + '=' + mem[address].toString(16).toUpperCase().padStart(2, '0');
        const memory = mem ? 'SRAM ' + byteLabel(0x2000) + ' · ' + byteLabel(0x2001) : '';
        const irq = machine.interruptLog.at(-1);
        const vector = irq && (irq.kind === 'rst75' ? 'RST 7.5' : 'TRAP') + ' → ' + hexAddress(irq.vector);
        return {running: running && !machine.halted, halted: running && machine.halted,
            error: error || machine.fault, detail: [memory, vector].filter(Boolean).join(' · ')};
    }
    if (kind === 'i8085-trainer') {
        const last = machine.interruptLog.at(-1);
        return {running, error, detail: last ? last.kind.toUpperCase() + ' → ' + hexAddress(last.vector) : ''};
    }
    return {
        running, error,
        ready: running && !machine.acia.rdrf,
        detail: String.fromCharCode(...machine.serialOut)
    };
}

function TrainerControls({board, part, locale}) {
    const {id, kind} = part;
    const german = /^de/i.test(locale || '');
    const [panel, setPanel] = useState(() => readPanel(board, id, kind));
    const [text, setText] = useState('');
    const [refused, setRefused] = useState(false);
    useEffect(() => {
        let previous = '';
        const refresh = () => {
            const next = readPanel(board, id, kind);
            const rendered = JSON.stringify(next);
            if (previous === rendered) return;
            previous = rendered;
            setPanel(next);
        };
        refresh();
        board.onChange(refresh);
        return () => board.offChange(refresh);
    }, [board, id, kind]);
    if (!panel) return null;

    const elf = kind === 'cdp1802-elf';
    const terminal = kind === 'm6809-trainer';
    const valid = elf ? /^[0-9a-f]{2}$/i.test(text) : /^[ -~]$/.test(text);
    const enabled = !panel.error && (elf ? !panel.running : panel.ready);
    const field = elf ? (german ? 'Hex-Byte' : 'Hex byte') : (german ? 'ASCII-Zeichen' : 'ASCII character');
    const send = event => {
        event.preventDefault();
        if (!valid || !enabled) return;
        const byte = elf ? Number.parseInt(text, 16) : text.charCodeAt(0);
        const accepted = board.setDeviceControl(id, elf ? 'depositByte' : 'serialIn', byte);
        setRefused(!accepted);
        if (accepted) setText('');
    };

    return (
        <section aria-label={LABELS[kind]} data-classic-trainer={kind}
            style={{padding: '6px 10px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8}}>
            <strong>{LABELS[kind]}</strong>
            <span>{panel.running ? 'RUN' : panel.halted ? 'HLT' : elf ? 'LOAD' : (german ? 'Stopp' : 'Stopped')}</span>
            {panel.detail && (terminal ? <pre role="log" aria-label={LABELS[kind]}
                style={{margin: 0, maxHeight: 72, minWidth: 48, overflow: 'auto', whiteSpace: 'pre-wrap'}}>{panel.detail}</pre> :
                <samp>{panel.detail}</samp>)}
            {(elf || terminal) && <form onSubmit={send} style={{display: 'flex', gap: 6}}>
                <input aria-label={field} placeholder={field} value={text}
                    disabled={!enabled} maxLength={elf ? 2 : 1}
                    onChange={event => { setRefused(false); setText(event.target.value); }} />
                <button type="submit" disabled={!valid || !enabled}>
                    {elf ? (german ? 'Ablegen' : 'Deposit') : (german ? 'Senden' : 'Send')}
                </button>
            </form>}
            {(refused || panel.error) && <span role="status">{panel.error ||
                (german ? 'Byte wurde abgelehnt' : 'Byte was refused')}</span>}
        </section>
    );
}

export default function ClassicTrainerControls({board, locale}) {
    return (board?.getParts() || []).filter(part => Object.hasOwn(LABELS, part.kind)).map(part =>
        <TrainerControls key={part.id} {...{board, part, locale}} />
    );
}
