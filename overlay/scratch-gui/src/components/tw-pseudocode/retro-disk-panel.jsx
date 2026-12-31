// SPDX-License-Identifier: BSD-3-Clause
import React from 'react';

const labels = {
    en: {drive: 'Drive 8', open: 'Open D64', blank: 'Blank D64', copy: 'Make writable copy',
        download: 'Download D64', eject: 'Eject', program: 'Program', load: 'Load PRG', extract: 'Extract PRG',
        readonly: 'Read-only', writable: 'Writable', driveA: 'Drive A', openDsk: 'Open DSK', downloadDsk: 'Download DSK'},
    de: {drive: 'Laufwerk 8', open: 'D64 öffnen', blank: 'Leeres D64', copy: 'Beschreibbare Kopie',
        download: 'D64 herunterladen', eject: 'Auswerfen', program: 'Programm', load: 'PRG laden', extract: 'PRG extrahieren',
        readonly: 'Schreibgeschützt', writable: 'Beschreibbar', driveA: 'Laufwerk A', openDsk: 'DSK öffnen', downloadDsk: 'DSK herunterladen'}
};

function download (bytes, filename) {
    if (!bytes) return;
    const url = URL.createObjectURL(new Blob([bytes], {type: 'application/octet-stream'}));
    try {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
    } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
}

export default function RetroDiskPanel ({drive, locale}) {
    const t = labels[/^de/i.test(locale || '') ? 'de' : 'en'];
    const cpc = drive.machine === 'cpc6128';
    const [view, setView] = React.useState(null);
    const [error, setError] = React.useState('');
    const [selected, select] = React.useState(1);
    const request = React.useRef(0);
    React.useEffect(() => {
        const refresh = () => {
            const catalog = drive.catalog();
            setView(catalog ? {catalog, save: drive.state()?.drive8Save} : null);
        };
        request.current++;
        select(1);
        setError('');
        refresh();
        const unsubscribe = drive.subscribe(refresh);
        return () => { request.current++; unsubscribe(); };
    }, [drive]);
    const perform = async action => {
        const ticket = ++request.current;
        try {
            await action();
            if (request.current === ticket) setError('');
        } catch (cause) {
            if (request.current === ticket) setError(cause.message || String(cause));
        }
    };
    const catalog = view?.catalog;
    const program = catalog?.entries?.find(entry => entry.number === selected) || catalog?.entries?.[0];
    const mounted = Boolean(catalog);
    return <details data-testid={cpc ? 'bw-cpc-drive-a' : 'bw-c64-drive8'} style={{padding: '3px 8px', color: '#cbd5e1', flexShrink: 0}}>
        <summary>{cpc ? t.driveA : t.drive}{mounted ? ` · ${catalog.title || 'D64'} · ${catalog.writable ? t.writable : t.readonly}` : ''}</summary>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 4, padding: '4px 0'}}>
            <label>{cpc ? t.openDsk : t.open} <input type="file" accept={cpc ? '.dsk' : '.d64'} onChange={event => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) perform(() => drive.mountFile(file));
            }} /></label>
            {!cpc && <>
                <button type="button" onClick={() => perform(drive.create)}>{t.blank}</button>
                <button type="button" disabled={!mounted || catalog.writable} onClick={() => perform(drive.makeWritable)}>{t.copy}</button>
            </>}
            <button type="button" disabled={!catalog?.writable}
                onClick={() => perform(() => download(drive.export(), cpc ? 'cpc-drive-a.dsk' : 'c64-drive-8.d64'))}>
                {cpc ? t.downloadDsk : t.download}
            </button>
            <button type="button" disabled={!mounted} onClick={() => perform(drive.eject)}>{t.eject}</button>
            {program && <>
                <select aria-label={t.program} value={program.number} onChange={event => select(Number(event.target.value))}>
                    {catalog.entries.map(entry => <option key={entry.number} value={entry.number}>{entry.name}</option>)}
                </select>
                <button type="button" onClick={() => perform(() => drive.loadPrg(program.number))}>{t.load}</button>
                <button type="button" onClick={() => perform(() => download(drive.readPrg(program.number),
                    `${program.name.replace(/[^a-z0-9_-]+/gi, '_') || 'program'}.prg`))}>{t.extract}</button>
            </>}
        </div>
        {view?.save?.error || error ? <div role="alert">{error || view.save.error}</div> : null}
    </details>;
}
