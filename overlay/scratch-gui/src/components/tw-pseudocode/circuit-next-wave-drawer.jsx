// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 CrispWright contributors
//
// 5-tab slide-over "Lab Tools" drawer for the Circuit Lab:
//   1. 3D Enclosure (.stl)
//   2. Custom Part Wizard
//   3. University Trainer (5 EN/DE Labs)
//   4. ESP32 Simulator (esp32sim.wasm)
//   5. HIL / GDB Quick-Connect (GDB RSP, UART PTY/TCP, CLI sim load)

import React from 'react';
import PropTypes from 'prop-types';
import styles from './circuit-next-wave-drawer.css';
import {
    DEFAULT_BRIDGE_MANIFEST_URL,
    DEFAULT_ENCLOSURE_OPTIONS,
    DEFAULT_ESP32SIM_WASM_URL,
    EDU_TRAINER_BOARD_PRESET,
    ESP32_BRIDGE_PRESETS,
    PRESET_CUSTOM_PART_TEMPLATES,
    VALID_PACKAGE_TYPES,
    VALID_PIN_ROLES,
    buildEnclosurePreview,
    buildWebSerialFlashPlan,
    canDownloadRemoteBridgeFirmware,
    createCustomPartDraftFromTemplate,
    createEsp32SimSession,
    evaluateCustomPartDraft,
    executeEduTrainerLabCheck,
    flashPlanOverWebSerial,
    getEduTrainerState,
    getRemoteBridgeFirmwareUrl,
    listCustomPartTemplates,
    listLocalizedBridgePresets,
    normalizeNextWaveLocale,
    parseBridgeFirmwareManifest
} from '../../lib/circuit-next-wave-controller.js';
import {
    HIL_ARCH_OPTIONS,
    HIL_CONNECT_DEFAULTS,
    buildHilConnectCommands,
    getHilConnectLabels
} from '../../lib/hil-debug-connect.js';

function triggerBlobDownload (blob, filename) {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const LABELS = {
    en: {
        drawerTitle: 'Lab Tools',
        close: 'Close',
        tabEnclosure: '3D Enclosure (.stl)',
        tabCustomPart: 'Custom Part Wizard',
        tabTrainer: 'University Trainer',
        tabEsp32: 'ESP32 Simulator',
        tabHilGdb: 'HIL / GDB',
        style: 'Style',
        styleTray: 'Open Tray',
        styleCase: 'Closed Case',
        wallMm: 'Wall (mm)',
        floorMm: 'Floor (mm)',
        boardFootprint: 'Board Footprint',
        outerDims: 'Outer Dimensions',
        cutouts: 'Cutouts',
        manifoldStatus: 'Manifold Status',
        triangles: 'Triangles',
        volume: 'Volume (mm³)',
        watertightOk: 'Watertight · valid: true',
        watertightBad: 'Invalid mesh',
        downloadStl: 'Download Binary .stl',
        template: 'Template',
        partName: 'Part Name',
        partSlug: 'Slug (id)',
        packageType: 'Package',
        pinsHeading: 'Pins',
        addPin: '+ Add Pin',
        removePin: 'Remove',
        pinId: 'Pin ID',
        pinLabel: 'Pin label',
        pinRole: 'Pin role',
        pinX: 'Pin X',
        pinY: 'Pin Y',
        modelHeading: 'Simulation Model',
        spiceSubckt: 'SPICE .subckt',
        behavioralJson: 'Behavioral Model JSON',
        svgPreview: 'Live SVG Footprint Preview',
        exportSb3: 'Export .sb3 JSON',
        downloadSb3Json: 'Download .sb3 Block',
        validationOk: 'Valid definition',
        validationFail: 'Validation errors',
        trainerBoardHeading: 'Locked Trainer Board Preset',
        trainerLanguage: 'Trainer language',
        lockedBadge: 'Locked Board',
        loadTrainerBoard: 'Load Trainer Board',
        runLabCheck: 'Run Lab Check',
        passBadge: 'PASS',
        failBadge: 'FAIL',
        wasmStatusHeading: 'Bundled Zero-JIT Wasm',
        loadWasm: 'Load esp32sim.wasm',
        wasmReady: 'Loaded (zero-JIT)',
        wasmIdle: 'Not loaded',
        wasmLoading: 'Loading…',
        firmwareLabel: 'Load Firmware (.elf / .bin)',
        stepBtn: 'Step (+240k cycles)',
        resetBtn: 'Reset',
        cyclesLabel: 'Cycles',
        uartHeading: 'UART Console Log',
        uartEmpty: 'No UART output yet.',
        btHeading: 'Virtual air.js BLE / Classic-BT Packet Log',
        btEmpty: 'No Bluetooth packets captured yet.',
        bridgeHeading: 'ESP32 Bridge Firmware Presets',
        bridgePresetLabel: 'Bridge Firmware Preset',
        bridgeChipLabel: 'Target Chip / Board',
        bridgeProtocolsLabel: 'Protocols',
        bridgeOffsetLabel: 'Web Serial SLIP Flash Offset',
        bridgeOffsetMerged: 'Merged image (0x0)',
        bridgeOffsetApp: 'App image (0x10000)',
        bridgeSimCompatYes: 'esp32sim.wasm compatible',
        bridgeSimCompatNo: 'Hardware-only (not in esp32sim.wasm)',
        bridgeLocalFileLabel: 'Local Bridge Firmware (.bin / .elf)',
        bridgeManifestLabel: 'Optional firmware-manifest.json',
        bridgeManifestLoaded: 'Manifest loaded',
        bridgePlanHeading: 'Web Serial SLIP Flash Plan',
        bridgePlanMeta: 'blocks · SLIP wire bytes · baud',
        bridgeFlashBtn: 'Flash via Web Serial (SLIP)',
        bridgeFlashing: 'Flashing…',
        bridgeFlashSuccess: 'Flashed SLIP frames over Web Serial',
        bridgeNoWebSerial: 'Web Serial API unavailable in this browser (flash plan inspection & esp32sim.wasm remain available offline).',
        bridgeLoadSimBtn: 'Load into esp32sim.wasm',
        bridgeRemoteAllowed: 'Direct build: prebuilt release binaries available from crispwright-bridges Releases',
        bridgeRemoteBlocked: 'Store-safe offline mode: remote firmware downloads are disabled; select a local .bin or .elf file.'
    },
    de: {
        drawerTitle: 'Labor-Werkzeuge',
        close: 'Schließen',
        tabEnclosure: '3D-Gehäuse (.stl)',
        tabCustomPart: 'Bauteil-Assistent',
        tabTrainer: 'Uni-Trainer',
        tabEsp32: 'ESP32-Simulator',
        tabHilGdb: 'HIL / GDB',
        style: 'Bauform',
        styleTray: 'Offene Schale',
        styleCase: 'Geschlossenes Gehäuse',
        wallMm: 'Wandstärke (mm)',
        floorMm: 'Boden (mm)',
        boardFootprint: 'Platinenmaß',
        outerDims: 'Außenmaß',
        cutouts: 'Ausschnitte',
        manifoldStatus: 'Manifold-Status',
        triangles: 'Dreiecke',
        volume: 'Volumen (mm³)',
        watertightOk: 'Wasserdicht · valid: true',
        watertightBad: 'Ungültiges Netz',
        downloadStl: 'Binär-.stl herunterladen',
        template: 'Vorlage',
        partName: 'Bauteilname',
        partSlug: 'Slug (ID)',
        packageType: 'Gehäuse',
        pinsHeading: 'Anschlüsse (Pins)',
        addPin: '+ Pin hinzufügen',
        removePin: 'Entfernen',
        pinId: 'Pin-ID',
        pinLabel: 'Pin-Beschriftung',
        pinRole: 'Pin-Funktion',
        pinX: 'Pin X',
        pinY: 'Pin Y',
        modelHeading: 'Simulationsmodell',
        spiceSubckt: 'SPICE .subckt',
        behavioralJson: 'Verhaltensmodell (JSON)',
        svgPreview: 'Live-SVG-Footprint-Vorschau',
        exportSb3: '.sb3-JSON exportieren',
        downloadSb3Json: '.sb3-Block herunterladen',
        validationOk: 'Gültige Definition',
        validationFail: 'Validierungsfehler',
        trainerBoardHeading: 'Gesperrtes Trainerboard-Preset',
        trainerLanguage: 'Trainer-Sprache',
        lockedBadge: 'Gesperrtes Board',
        loadTrainerBoard: 'Trainerboard laden',
        runLabCheck: 'Laborprüfung ausführen',
        passBadge: 'BESTANDEN',
        failBadge: 'FEHLER',
        wasmStatusHeading: 'Gebündeltes Zero-JIT-Wasm',
        loadWasm: 'esp32sim.wasm laden',
        wasmReady: 'Geladen (Zero-JIT)',
        wasmIdle: 'Nicht geladen',
        wasmLoading: 'Wird geladen…',
        firmwareLabel: 'Firmware laden (.elf / .bin)',
        stepBtn: 'Schritt (+240k Takte)',
        resetBtn: 'Zurücksetzen',
        cyclesLabel: 'Takte',
        uartHeading: 'UART-Konsole',
        uartEmpty: 'Noch keine UART-Ausgabe.',
        btHeading: 'Virtuelles air.js BLE / Classic-BT Paketprotokoll',
        btEmpty: 'Noch keine Bluetooth-Pakete erfasst.',
        bridgeHeading: 'ESP32-Bridge-Firmware-Presets',
        bridgePresetLabel: 'Bridge-Firmware-Preset',
        bridgeChipLabel: 'Ziel-Chip / Board',
        bridgeProtocolsLabel: 'Protokolle',
        bridgeOffsetLabel: 'Web-Serial-SLIP-Flash-Offset',
        bridgeOffsetMerged: 'Komplett-Image (0x0)',
        bridgeOffsetApp: 'App-Image (0x10000)',
        bridgeSimCompatYes: 'esp32sim.wasm-kompatibel',
        bridgeSimCompatNo: 'Nur Hardware (nicht in esp32sim.wasm)',
        bridgeLocalFileLabel: 'Lokale Bridge-Firmware (.bin / .elf)',
        bridgeManifestLabel: 'Optionale firmware-manifest.json',
        bridgeManifestLoaded: 'Manifest geladen',
        bridgePlanHeading: 'Web-Serial-SLIP-Flash-Plan',
        bridgePlanMeta: 'Blöcke · SLIP-Bytes · Baud',
        bridgeFlashBtn: 'Per Web Serial flashen (SLIP)',
        bridgeFlashing: 'Flashe…',
        bridgeFlashSuccess: 'SLIP-Frames per Web Serial geflasht',
        bridgeNoWebSerial: 'Web Serial API in diesem Browser nicht verfügbar (Flash-Plan-Prüfung & esp32sim.wasm bleiben offline nutzbar).',
        bridgeLoadSimBtn: 'In esp32sim.wasm laden',
        bridgeRemoteAllowed: 'Direkt-Build: Vorkompilierte Releases über crispwright-bridges Releases verfügbar',
        bridgeRemoteBlocked: 'Store-sicherer Offline-Modus: Remote-Firmware-Downloads sind deaktiviert; lokale .bin- oder .elf-Datei wählen.'
    }
};

// ---------------------------------------------------------------------------
// Tab 1: 3D Enclosure (.stl)
// ---------------------------------------------------------------------------

const EnclosureTab = ({circuitJson, t}) => {
    const [style, setStyle] = React.useState(DEFAULT_ENCLOSURE_OPTIONS.style);
    const [wallMm, setWallMm] = React.useState(DEFAULT_ENCLOSURE_OPTIONS.wallMm);
    const [floorMm, setFloorMm] = React.useState(DEFAULT_ENCLOSURE_OPTIONS.floorMm);

    const preview = React.useMemo(
        () => buildEnclosurePreview(circuitJson, {style, wallMm, floorMm}),
        [circuitJson, style, wallMm, floorMm]
    );

    const handleDownload = () => {
        if (!preview.ok || !preview.binary) return;
        const blob = new Blob([preview.binary], {type: 'model/stl'});
        triggerBlobDownload(blob, preview.filename);
    };

    const s = preview.summary;
    return (
        <>
            <div className={styles.section}>
                <div className={styles.row}>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.style}</span>
                        <select
                            className={styles.select}
                            data-testid="bw-enclosure-style"
                            value={style}
                            onChange={e => setStyle(e.target.value)}
                        >
                            <option value="tray">{t.styleTray}</option>
                            <option value="case">{t.styleCase}</option>
                        </select>
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.wallMm}</span>
                        <input
                            className={styles.input}
                            type="number"
                            min="1"
                            max="10"
                            step="0.2"
                            value={wallMm}
                            onChange={e => setWallMm(Number(e.target.value))}
                        />
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.floorMm}</span>
                        <input
                            className={styles.input}
                            type="number"
                            min="1"
                            max="10"
                            step="0.2"
                            value={floorMm}
                            onChange={e => setFloorMm(Number(e.target.value))}
                        />
                    </label>
                </div>
            </div>

            {preview.error ? (
                <div className={styles.errorBox}>{preview.error}</div>
            ) : s ? (
                <div className={styles.section}>
                    <div className={styles.row} style={{justifyContent: 'space-between'}}>
                        <span className={styles.sectionTitle}>{t.manifoldStatus}</span>
                        <span className={s.valid && s.watertight ? styles.badgeOk : styles.badgeErr} data-testid="bw-enclosure-status">
                            {s.valid && s.watertight ? t.watertightOk : t.watertightBad}
                        </span>
                    </div>
                    <div className={styles.metricsGrid}>
                        <div className={styles.metricCard}>
                            <div className={styles.metricLabel}>{t.boardFootprint}</div>
                            <div className={styles.metricValue}>
                                {`${s.boardDimensionsMm.widthMm} × ${s.boardDimensionsMm.depthMm} × ${s.boardDimensionsMm.thicknessMm} mm`}
                            </div>
                        </div>
                        <div className={styles.metricCard}>
                            <div className={styles.metricLabel}>{t.outerDims}</div>
                            <div className={styles.metricValue}>
                                {`${s.outerDimensionsMm.widthMm} × ${s.outerDimensionsMm.depthMm} × ${s.outerDimensionsMm.heightMm} mm`}
                            </div>
                        </div>
                        <div className={styles.metricCard}>
                            <div className={styles.metricLabel}>{t.cutouts}</div>
                            <div className={styles.metricValue}>{`${s.cutoutCount} (${s.appliedCutoutCount} applied)`}</div>
                        </div>
                        <div className={styles.metricCard}>
                            <div className={styles.metricLabel}>{t.triangles}</div>
                            <div className={styles.metricValue}>{String(s.triangleCount)}</div>
                        </div>
                        <div className={styles.metricCard}>
                            <div className={styles.metricLabel}>{t.volume}</div>
                            <div className={styles.metricValue}>{String(s.signedVolumeMm3)}</div>
                        </div>
                    </div>
                    <div className={styles.row}>
                        <button
                            type="button"
                            className={styles.primaryButton}
                            data-testid="bw-enclosure-download"
                            disabled={!s.valid || !preview.binary}
                            onClick={handleDownload}
                        >
                            {t.downloadStl}
                        </button>
                    </div>
                </div>
            ) : null}
        </>
    );
};

// ---------------------------------------------------------------------------
// Tab 2: Custom Part Wizard
// ---------------------------------------------------------------------------

const CustomPartTab = ({locale, t}) => {
    const templates = React.useMemo(() => listCustomPartTemplates(locale), [locale]);
    const [selectedTemplateId, setSelectedTemplateId] = React.useState(PRESET_CUSTOM_PART_TEMPLATES[0].id);
    const [draft, setDraft] = React.useState(() => createCustomPartDraftFromTemplate(PRESET_CUSTOM_PART_TEMPLATES[0].id));
    const [behavioralText, setBehavioralText] = React.useState(() =>
        draft.model?.kind === 'behavioral' ? JSON.stringify(draft.model, null, 2) : ''
    );
    const [behavioralParseError, setBehavioralParseError] = React.useState('');
    const [showSb3Export, setShowSb3Export] = React.useState(false);

    const handleTemplateChange = nextId => {
        setSelectedTemplateId(nextId);
        const nextDraft = createCustomPartDraftFromTemplate(nextId);
        setDraft(nextDraft);
        setBehavioralText(nextDraft.model?.kind === 'behavioral' ? JSON.stringify(nextDraft.model, null, 2) : '');
        setBehavioralParseError('');
        setShowSb3Export(false);
    };

    const updatePin = (index, field, value) => {
        setDraft(prev => ({
            ...prev,
            pins: prev.pins.map((p, idx) => (idx === index ? {...p, [field]: value} : p))
        }));
    };

    const addPin = () => {
        setDraft(prev => {
            const idx = prev.pins.length + 1;
            return {
                ...prev,
                pins: [...prev.pins, {id: `P${idx}`, label: `P${idx}`, role: 'gpio', x: 0, y: prev.pins.length * 10}]
            };
        });
    };

    const removePin = index => {
        setDraft(prev => ({
            ...prev,
            pins: prev.pins.filter((_, idx) => idx !== index)
        }));
    };

    const handleBehavioralChange = text => {
        setBehavioralText(text);
        try {
            const parsed = JSON.parse(text);
            setBehavioralParseError('');
            setDraft(prev => ({...prev, model: parsed}));
        } catch (err) {
            setBehavioralParseError(err instanceof Error ? err.message : String(err));
        }
    };

    const evaluated = React.useMemo(() => evaluateCustomPartDraft(draft), [draft]);

    const handleDownloadSb3 = () => {
        if (!evaluated.valid || !evaluated.sb3JsonText) return;
        const blob = new Blob([evaluated.sb3JsonText], {type: 'application/json'});
        triggerBlobDownload(blob, `${draft.id || 'custom-part'}.sb3-part.json`);
    };

    return (
        <>
            <div className={styles.section}>
                <label className={styles.field}>
                    <span className={styles.label}>{t.template}</span>
                    <select
                        className={styles.select}
                        data-testid="bw-custom-part-template"
                        value={selectedTemplateId}
                        onChange={e => handleTemplateChange(e.target.value)}
                    >
                        {templates.map(tpl => (
                            <option key={tpl.id} value={tpl.id}>{`${tpl.name} (${tpl.modelKind})`}</option>
                        ))}
                    </select>
                </label>

                <div className={styles.row}>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.partName}</span>
                        <input
                            className={styles.input}
                            data-testid="bw-custom-part-name"
                            value={draft.name || ''}
                            onChange={e => setDraft(prev => ({...prev, name: e.target.value}))}
                        />
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.partSlug}</span>
                        <input
                            className={styles.input}
                            data-testid="bw-custom-part-slug"
                            value={draft.id || ''}
                            onChange={e => setDraft(prev => ({...prev, id: e.target.value}))}
                        />
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.packageType}</span>
                        <select
                            className={styles.select}
                            value={draft.packageType || 'custom'}
                            onChange={e => setDraft(prev => ({...prev, packageType: e.target.value}))}
                        >
                            {VALID_PACKAGE_TYPES.map(pkg => (
                                <option key={pkg} value={pkg}>{pkg}</option>
                            ))}
                        </select>
                    </label>
                </div>
            </div>

            <div className={styles.section}>
                <div className={styles.row} style={{justifyContent: 'space-between'}}>
                    <span className={styles.sectionTitle}>{t.svgPreview}</span>
                    <span className={evaluated.valid && !behavioralParseError ? styles.badgeOk : styles.badgeErr}>
                        {evaluated.valid && !behavioralParseError ? t.validationOk : t.validationFail}
                    </span>
                </div>
                <div className={styles.svgPreviewBox}>
                    {evaluated.svgDataUri ? (
                        <img
                            src={evaluated.svgDataUri}
                            alt={draft.name || draft.id || 'Custom part footprint'}
                            className={styles.svgPreviewImg}
                            data-testid="bw-custom-part-svg-img"
                        />
                    ) : (
                        <span style={{color: '#64748b', fontSize: 12}}>{t.validationFail}</span>
                    )}
                </div>
                {behavioralParseError ? (
                    <div className={styles.errorBox}>{behavioralParseError}</div>
                ) : null}
                {evaluated.errors.length > 0 ? (
                    <div className={styles.errorBox} data-testid="bw-custom-part-errors">
                        {evaluated.errors.map((err, i) => (
                            <div key={`${err.code}-${i}`}>{`${err.field ? `${err.field}: ` : ''}${err.message}`}</div>
                        ))}
                    </div>
                ) : null}
                {evaluated.warnings.length > 0 ? (
                    <div className={styles.warnBox}>
                        {evaluated.warnings.map((w, i) => (
                            <div key={`${w.code}-${i}`}>{w.message}</div>
                        ))}
                    </div>
                ) : null}
            </div>

            <div className={styles.section}>
                <div className={styles.row} style={{justifyContent: 'space-between'}}>
                    <span className={styles.sectionTitle}>{t.pinsHeading}</span>
                    <button type="button" className={styles.secondaryButton} onClick={addPin}>{t.addPin}</button>
                </div>
                {(draft.pins || []).map((pin, idx) => (
                    <div key={idx} className={styles.pinRow}>
                        <input
                            className={styles.input}
                            aria-label={t.pinId}
                            value={pin.id}
                            onChange={e => updatePin(idx, 'id', e.target.value)}
                        />
                        <input
                            className={styles.input}
                            aria-label={t.pinLabel}
                            value={pin.label || ''}
                            onChange={e => updatePin(idx, 'label', e.target.value)}
                        />
                        <select
                            className={styles.select}
                            aria-label={t.pinRole}
                            value={pin.role}
                            onChange={e => updatePin(idx, 'role', e.target.value)}
                        >
                            {VALID_PIN_ROLES.map(role => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                        <input
                            className={styles.input}
                            type="number"
                            step="10"
                            aria-label={t.pinX}
                            value={pin.x}
                            onChange={e => updatePin(idx, 'x', Number(e.target.value))}
                        />
                        <input
                            className={styles.input}
                            type="number"
                            step="10"
                            aria-label={t.pinY}
                            value={pin.y}
                            onChange={e => updatePin(idx, 'y', Number(e.target.value))}
                        />
                        <button
                            type="button"
                            className={styles.secondaryButton}
                            disabled={draft.pins.length <= 1}
                            onClick={() => removePin(idx)}
                        >
                            {'×'}
                        </button>
                    </div>
                ))}
            </div>

            <div className={styles.section}>
                <span className={styles.sectionTitle}>{t.modelHeading}</span>
                {draft.model?.kind === 'spice-subckt' ? (
                    <label className={styles.field}>
                        <span className={styles.label}>{t.spiceSubckt}</span>
                        <textarea
                            className={styles.textarea}
                            value={draft.model.subckt || ''}
                            onChange={e => setDraft(prev => ({
                                ...prev,
                                model: {...prev.model, subckt: e.target.value}
                            }))}
                        />
                    </label>
                ) : (
                    <label className={styles.field}>
                        <span className={styles.label}>{t.behavioralJson}</span>
                        <textarea
                            className={styles.textarea}
                            value={behavioralText}
                            onChange={e => handleBehavioralChange(e.target.value)}
                        />
                    </label>
                )}

                {evaluated.spiceSubckt ? (
                    <details>
                        <summary style={{cursor: 'pointer', fontSize: 12, fontWeight: 600}}>{t.spiceSubckt}</summary>
                        <pre className={styles.console} style={{marginTop: 6}}>{evaluated.spiceSubckt}</pre>
                    </details>
                ) : null}

                <div className={styles.row}>
                    <button
                        type="button"
                        className={styles.primaryButton}
                        data-testid="bw-custom-part-export-sb3"
                        disabled={!evaluated.valid || Boolean(behavioralParseError)}
                        onClick={() => setShowSb3Export(v => !v)}
                    >
                        {t.exportSb3}
                    </button>
                    <button
                        type="button"
                        className={styles.secondaryButton}
                        disabled={!evaluated.valid || Boolean(behavioralParseError)}
                        onClick={handleDownloadSb3}
                    >
                        {t.downloadSb3Json}
                    </button>
                </div>

                {showSb3Export && evaluated.sb3JsonText ? (
                    <textarea
                        readOnly
                        className={styles.textarea}
                        data-testid="bw-custom-part-sb3-json"
                        value={evaluated.sb3JsonText}
                        onFocus={e => e.target.select()}
                    />
                ) : null}
            </div>
        </>
    );
};

// ---------------------------------------------------------------------------
// Tab 3: University Trainer (5 EN/DE Labs)
// ---------------------------------------------------------------------------

const EduTrainerTab = ({locale, onLoadCircuitPreset, t}) => {
    const [trainerLocale, setTrainerLocale] = React.useState(() => normalizeNextWaveLocale(locale));
    const [resultsByLab, setResultsByLab] = React.useState({});

    const trainer = React.useMemo(() => getEduTrainerState(trainerLocale), [trainerLocale]);

    const handleRunCheck = labId => {
        const res = executeEduTrainerLabCheck(labId, trainerLocale);
        setResultsByLab(prev => ({...prev, [labId]: res}));
    };

    return (
        <>
            <div className={styles.section}>
                <div className={styles.row} style={{justifyContent: 'space-between'}}>
                    <span className={styles.sectionTitle}>{t.trainerBoardHeading}</span>
                    <div className={styles.row} role="group" aria-label={t.trainerLanguage}>
                        <button
                            type="button"
                            data-testid="bw-trainer-lang-en"
                            className={trainerLocale === 'en' ? styles.primaryButton : styles.secondaryButton}
                            onClick={() => setTrainerLocale('en')}
                        >
                            {'EN'}
                        </button>
                        <button
                            type="button"
                            data-testid="bw-trainer-lang-de"
                            className={trainerLocale === 'de' ? styles.primaryButton : styles.secondaryButton}
                            onClick={() => setTrainerLocale('de')}
                        >
                            {'DE'}
                        </button>
                    </div>
                </div>

                <div className={styles.row} style={{justifyContent: 'space-between'}}>
                    <strong>{trainer.boardSummary.name}</strong>
                    {trainer.boardSummary.locked ? (
                        <span className={styles.badgeWarn}>{t.lockedBadge}</span>
                    ) : null}
                </div>
                <p className={styles.labSummary}>{trainer.boardSummary.description}</p>
                <div className={styles.row} style={{justifyContent: 'space-between'}}>
                    <span style={{fontSize: 12, color: '#475569'}}>
                        {`${trainer.boardSummary.widthMm} × ${trainer.boardSummary.heightMm} mm · ${trainer.boardSummary.partCount} parts · ${trainer.boardSummary.netCount} nets`}
                    </span>
                    <button
                        type="button"
                        className={styles.primaryButton}
                        data-testid="bw-trainer-load-board"
                        disabled={typeof onLoadCircuitPreset !== 'function'}
                        onClick={() => onLoadCircuitPreset?.(EDU_TRAINER_BOARD_PRESET)}
                    >
                        {t.loadTrainerBoard}
                    </button>
                </div>
            </div>

            {trainer.labs.map(lab => {
                const checkResult = resultsByLab[lab.id];
                return (
                    <div key={lab.id} className={styles.labCard} data-testid={`bw-trainer-lab-${lab.id}`}>
                        <div className={styles.labHeader}>
                            <div>
                                <h4 className={styles.labTitle}>{`${lab.order}. ${lab.title}`}</h4>
                                <p className={styles.labSummary}>{lab.summary}</p>
                            </div>
                            <button
                                type="button"
                                className={styles.secondaryButton}
                                data-testid={`bw-trainer-check-${lab.id}`}
                                onClick={() => handleRunCheck(lab.id)}
                            >
                                {t.runLabCheck}
                            </button>
                        </div>
                        {checkResult ? (
                            <div>
                                <span className={checkResult.passed ? styles.badgeOk : styles.badgeErr}>
                                    {checkResult.passed ? t.passBadge : t.failBadge}
                                </span>
                                <ul className={styles.checkList}>
                                    {checkResult.checks.map(c => (
                                        <li key={c.name} style={{color: c.passed ? '#166534' : '#991b1b'}}>
                                            {`${c.passed ? '✓' : '✗'} ${c.name}: ${c.detail}`}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : null}
                    </div>
                );
            })}
        </>
    );
};

// ---------------------------------------------------------------------------
// Tab 4: ESP32 Simulator (esp32sim.wasm)
// ---------------------------------------------------------------------------

const Esp32SimTab = ({locale, t}) => {
    const sessionRef = React.useRef(null);
    const [manifestCatalog, setManifestCatalog] = React.useState(null);
    const [manifestError, setManifestError] = React.useState('');
    const [selectedPresetId, setSelectedPresetId] = React.useState(ESP32_BRIDGE_PRESETS[0].id);
    const [flashImageType, setFlashImageType] = React.useState('merged');
    const [localBridgeFile, setLocalBridgeFile] = React.useState(null);
    const [flashStatus, setFlashStatus] = React.useState('');
    const [flashError, setFlashError] = React.useState('');
    const [flashing, setFlashing] = React.useState(false);

    const [simState, setSimState] = React.useState({
        wasmUrl: DEFAULT_ESP32SIM_WASM_URL,
        wasmLoaded: false,
        loading: false,
        firmwareLoaded: false,
        firmwareName: '',
        booted: false,
        btBridgeEnabled: false,
        boardEnabled: false,
        totalCycles: 0,
        uartLog: '',
        btPackets: [],
        error: null
    });

    const bridgePresets = React.useMemo(
        () => listLocalizedBridgePresets(locale, manifestCatalog?.targets || ESP32_BRIDGE_PRESETS),
        [locale, manifestCatalog]
    );
    const selectedPreset = React.useMemo(
        () => bridgePresets.find(p => p.id === selectedPresetId) || bridgePresets[0],
        [bridgePresets, selectedPresetId]
    );
    const remoteFirmwareAllowed = React.useMemo(() => canDownloadRemoteBridgeFirmware(), []);
    const webSerialAvailable = typeof navigator !== 'undefined' &&
        Boolean(navigator.serial && typeof navigator.serial.requestPort === 'function');

    const flashPlanState = React.useMemo(() => {
        if (!localBridgeFile || !localBridgeFile.bytes || localBridgeFile.isElf || !selectedPreset) {
            return {plan: null, error: ''};
        }
        try {
            const plan = buildWebSerialFlashPlan(selectedPreset, localBridgeFile.bytes, {
                imageType: flashImageType
            });
            return {plan, error: ''};
        } catch (err) {
            return {plan: null, error: err instanceof Error ? err.message : String(err)};
        }
    }, [localBridgeFile, selectedPreset, flashImageType]);

    const remoteReleaseUrl = React.useMemo(() => {
        if (!remoteFirmwareAllowed || !selectedPreset) return null;
        return getRemoteBridgeFirmwareUrl(selectedPreset, {
            role: flashImageType === 'app' ? 'app' : 'merged'
        });
    }, [remoteFirmwareAllowed, selectedPreset, flashImageType]);

    React.useEffect(() => {
        const session = createEsp32SimSession({
            wasmUrl: DEFAULT_ESP32SIM_WASM_URL,
            onUpdate: next => setSimState(next)
        });
        sessionRef.current = session;
        return () => {
            session.dispose();
            sessionRef.current = null;
        };
    }, []);

    const handleLoadWasm = async () => {
        if (!sessionRef.current) return;
        try {
            await sessionRef.current.loadWasm();
        } catch {
            // error is already captured in simState
        }
    };

    const handleFirmwareFile = async e => {
        const file = e.target.files && e.target.files[0];
        if (!file || !sessionRef.current) return;
        try {
            if (!sessionRef.current.getState().wasmLoaded) {
                await sessionRef.current.loadWasm();
            }
            const buf = await file.arrayBuffer();
            sessionRef.current.loadFirmware(new Uint8Array(buf), file.name);
        } catch {
            // error captured in simState
        }
    };

    const handleBridgeFileSelect = async e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        setFlashStatus('');
        setFlashError('');
        try {
            const buf = await file.arrayBuffer();
            const bytes = new Uint8Array(buf);
            const isElf = file.name.toLowerCase().endsWith('.elf') || (
                bytes.length >= 4 &&
                bytes[0] === 0x7f && bytes[1] === 0x45 && bytes[2] === 0x4c && bytes[3] === 0x46
            );
            setLocalBridgeFile({
                name: file.name,
                bytes,
                isElf
            });
        } catch (err) {
            setFlashError(err instanceof Error ? err.message : String(err));
        }
    };

    const handleBridgeManifestFile = async e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        setManifestError('');
        try {
            const text = await file.text();
            const parsed = parseBridgeFirmwareManifest(text);
            if (!parsed.ok) {
                setManifestError(parsed.errors.join('; '));
                return;
            }
            setManifestCatalog(parsed);
            if (parsed.targets.length > 0 && !parsed.targets.some(item => item.id === selectedPresetId)) {
                setSelectedPresetId(parsed.targets[0].id);
            }
        } catch (err) {
            setManifestError(err instanceof Error ? err.message : String(err));
        }
    };

    const handleFlashWebSerial = async () => {
        if (!webSerialAvailable || !flashPlanState.plan) return;
        setFlashing(true);
        setFlashError('');
        setFlashStatus('');
        try {
            const port = await navigator.serial.requestPort();
            const res = await flashPlanOverWebSerial(port, flashPlanState.plan, {
                onProgress: ({step, total, stage}) => {
                    setFlashStatus(`${stage} (${step}/${total})`);
                }
            });
            setFlashStatus(`${t.bridgeFlashSuccess}: ${res.framesWritten} frames (${res.totalWireBytes} B)`);
        } catch (err) {
            setFlashError(err instanceof Error ? err.message : String(err));
        } finally {
            setFlashing(false);
        }
    };

    const handleLoadBridgeIntoSim = async () => {
        if (!localBridgeFile || !localBridgeFile.bytes || !sessionRef.current) return;
        setFlashError('');
        try {
            if (!sessionRef.current.getState().wasmLoaded) {
                await sessionRef.current.loadWasm();
            }
            sessionRef.current.loadFirmware(localBridgeFile.bytes, localBridgeFile.name);
        } catch {
            // error captured in simState
        }
    };

    const handleStep = () => {
        if (!sessionRef.current) return;
        try {
            sessionRef.current.step(240000);
        } catch {
            // error captured in simState
        }
    };

    const handleReset = async () => {
        if (!sessionRef.current) return;
        try {
            await sessionRef.current.reset();
        } catch {
            // error captured in simState
        }
    };

    return (
        <>
            <div className={styles.section} data-testid="bw-esp32-bridge-section">
                <div className={styles.row} style={{justifyContent: 'space-between'}}>
                    <span className={styles.sectionTitle}>{t.bridgeHeading}</span>
                    {selectedPreset ? (
                        <span
                            className={selectedPreset.simCompatible ? styles.badgeOk : styles.badgeWarn}
                            data-testid="bw-esp32-bridge-sim-compat"
                        >
                            {selectedPreset.simCompatible ? t.bridgeSimCompatYes : t.bridgeSimCompatNo}
                        </span>
                    ) : null}
                </div>

                <div className={styles.row}>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.bridgePresetLabel}</span>
                        <select
                            className={styles.select}
                            data-testid="bw-esp32-bridge-preset"
                            value={selectedPreset ? selectedPreset.id : ''}
                            onChange={e => setSelectedPresetId(e.target.value)}
                        >
                            {bridgePresets.map(preset => (
                                <option key={preset.id} value={preset.id}>
                                    {`${preset.localizedTitle} [${preset.chip}]`}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.bridgeOffsetLabel}</span>
                        <select
                            className={styles.select}
                            data-testid="bw-esp32-bridge-offset"
                            value={flashImageType}
                            onChange={e => setFlashImageType(e.target.value)}
                        >
                            <option value="merged">{t.bridgeOffsetMerged}</option>
                            <option value="app">{t.bridgeOffsetApp}</option>
                        </select>
                    </label>
                </div>

                {selectedPreset ? (
                    <>
                        <p className={styles.labSummary}>{selectedPreset.localizedSummary}</p>
                        <div className={styles.metricsGrid}>
                            <div className={styles.metricCard}>
                                <div className={styles.metricLabel}>{t.bridgeChipLabel}</div>
                                <div className={styles.metricValue} data-testid="bw-esp32-bridge-chip">
                                    {`${selectedPreset.chip} · ${selectedPreset.board}`}
                                </div>
                            </div>
                            <div className={styles.metricCard}>
                                <div className={styles.metricLabel}>{t.bridgeProtocolsLabel}</div>
                                <div className={styles.metricValue} data-testid="bw-esp32-bridge-protocols">
                                    {selectedPreset.protocols.join(' · ')}
                                </div>
                            </div>
                            <div className={styles.metricCard}>
                                <div className={styles.metricLabel}>{t.bridgeOffsetLabel}</div>
                                <div className={styles.metricValue} data-testid="bw-esp32-bridge-offset-value">
                                    {`${selectedPreset.mergedFlashOffsetHex} / ${selectedPreset.appFlashOffsetHex}`}
                                </div>
                            </div>
                        </div>
                    </>
                ) : null}

                <div className={styles.row}>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.bridgeLocalFileLabel}</span>
                        <input
                            type="file"
                            accept=".bin,.elf"
                            data-testid="bw-esp32-bridge-file"
                            onChange={handleBridgeFileSelect}
                        />
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{t.bridgeManifestLabel}</span>
                        <input
                            type="file"
                            accept=".json,application/json"
                            data-testid="bw-esp32-bridge-manifest-file"
                            onChange={handleBridgeManifestFile}
                        />
                    </label>
                </div>

                {manifestCatalog ? (
                    <div style={{fontSize: 12, color: '#166534'}} data-testid="bw-esp32-bridge-manifest-status">
                        {`${t.bridgeManifestLoaded}: v${manifestCatalog.version} (${manifestCatalog.targets.length} targets)`}
                    </div>
                ) : null}
                {manifestError ? (
                    <div className={styles.errorBox}>{manifestError}</div>
                ) : null}

                {flashPlanState.plan ? (
                    <div className={styles.metricCard} data-testid="bw-esp32-bridge-flash-plan">
                        <div className={styles.metricLabel}>{t.bridgePlanHeading}</div>
                        <div style={{fontSize: 12, fontFamily: 'monospace', color: '#0f172a', marginTop: 2}}>
                            {`${flashPlanState.plan.targetId} @ ${flashPlanState.plan.flashOffsetHex} · ` +
                                `${flashPlanState.plan.numBlocks} × ${flashPlanState.plan.blockSize}B · ` +
                                `${flashPlanState.plan.totalWireBytes}B SLIP · ${flashPlanState.plan.baudRate} baud`}
                        </div>
                    </div>
                ) : null}

                <div className={styles.row}>
                    <button
                        type="button"
                        className={styles.primaryButton}
                        data-testid="bw-esp32-bridge-flash"
                        disabled={!webSerialAvailable || !flashPlanState.plan || flashing}
                        onClick={handleFlashWebSerial}
                    >
                        {flashing ? t.bridgeFlashing : t.bridgeFlashBtn}
                    </button>
                    <button
                        type="button"
                        className={styles.secondaryButton}
                        data-testid="bw-esp32-bridge-load-sim"
                        disabled={!localBridgeFile || !selectedPreset?.simCompatible}
                        onClick={handleLoadBridgeIntoSim}
                    >
                        {t.bridgeLoadSimBtn}
                    </button>
                </div>

                {!webSerialAvailable ? (
                    <div className={styles.warnBox}>{t.bridgeNoWebSerial}</div>
                ) : null}
                {flashStatus ? (
                    <div style={{fontSize: 12, color: '#166534'}} data-testid="bw-esp32-bridge-flash-status">
                        {flashStatus}
                    </div>
                ) : null}
                {flashPlanState.error || flashError ? (
                    <div className={styles.errorBox}>{flashPlanState.error || flashError}</div>
                ) : null}

                {remoteFirmwareAllowed ? (
                    <div style={{fontSize: 11.5, color: '#475569'}} data-testid="bw-esp32-bridge-policy-notice">
                        {`${t.bridgeRemoteAllowed}: `}
                        <a
                            href={remoteReleaseUrl || DEFAULT_BRIDGE_MANIFEST_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {remoteReleaseUrl || DEFAULT_BRIDGE_MANIFEST_URL}
                        </a>
                    </div>
                ) : (
                    <div className={styles.warnBox} data-testid="bw-esp32-bridge-policy-notice">
                        {t.bridgeRemoteBlocked}
                    </div>
                )}
            </div>

            <div className={styles.section}>
                <div className={styles.row} style={{justifyContent: 'space-between'}}>
                    <span className={styles.sectionTitle}>{t.wasmStatusHeading}</span>
                    <span className={simState.wasmLoaded ? styles.badgeOk : styles.badgeWarn} data-testid="bw-esp32-wasm-status">
                        {simState.loading ? t.wasmLoading : (simState.wasmLoaded ? t.wasmReady : t.wasmIdle)}
                    </span>
                </div>
                <div style={{fontSize: 12, color: '#475569', fontFamily: 'monospace'}}>
                    {simState.wasmUrl}
                </div>
                <div className={styles.row}>
                    <button
                        type="button"
                        className={styles.primaryButton}
                        data-testid="bw-esp32-load-wasm"
                        disabled={simState.loading}
                        onClick={handleLoadWasm}
                    >
                        {t.loadWasm}
                    </button>
                    <button
                        type="button"
                        className={styles.secondaryButton}
                        data-testid="bw-esp32-step"
                        disabled={!simState.wasmLoaded}
                        onClick={handleStep}
                    >
                        {t.stepBtn}
                    </button>
                    <button
                        type="button"
                        className={styles.secondaryButton}
                        data-testid="bw-esp32-reset"
                        disabled={!simState.wasmLoaded && !simState.uartLog && simState.btPackets.length === 0}
                        onClick={handleReset}
                    >
                        {t.resetBtn}
                    </button>
                </div>
                <label className={styles.field}>
                    <span className={styles.label}>{t.firmwareLabel}</span>
                    <input
                        type="file"
                        accept=".elf,.bin"
                        data-testid="bw-esp32-firmware-input"
                        onChange={handleFirmwareFile}
                    />
                </label>
                <div style={{fontSize: 12, color: '#475569'}}>
                    {`${t.cyclesLabel}: ${simState.totalCycles}${simState.firmwareName ? ` · ${simState.firmwareName}` : ''}`}
                </div>
                {simState.error ? (
                    <div className={styles.errorBox}>{simState.error}</div>
                ) : null}
            </div>

            <div className={styles.section}>
                <span className={styles.sectionTitle}>{t.uartHeading}</span>
                <pre className={styles.console} data-testid="bw-esp32-uart-log">
                    {simState.uartLog || t.uartEmpty}
                </pre>
            </div>

            <div className={styles.section}>
                <span className={styles.sectionTitle}>{t.btHeading}</span>
                {simState.btPackets.length === 0 ? (
                    <div style={{fontSize: 12, color: '#64748b'}}>{t.btEmpty}</div>
                ) : (
                    <ul className={styles.packetList} data-testid="bw-esp32-bt-log">
                        {simState.btPackets.map(pkt => (
                            <li key={pkt.id} className={styles.packetItem}>
                                {`[${pkt.direction.toUpperCase()}] ${pkt.summary}`}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
};

// ---------------------------------------------------------------------------
// Tab 5: HIL / GDB Quick-Connect
// ---------------------------------------------------------------------------

const HilGdbTab = ({locale}) => {
    const [arch, setArch] = React.useState(HIL_CONNECT_DEFAULTS.arch);
    const [gdbPort, setGdbPort] = React.useState(HIL_CONNECT_DEFAULTS.gdbPort);
    const [uartPort, setUartPort] = React.useState(HIL_CONNECT_DEFAULTS.uartPort);
    const [rpcPort, setRpcPort] = React.useState(HIL_CONNECT_DEFAULTS.rpcPort);
    const [firmwarePath, setFirmwarePath] = React.useState(HIL_CONNECT_DEFAULTS.firmwarePath);
    const [copiedKey, setCopiedKey] = React.useState('');

    const h = getHilConnectLabels(locale);
    const commands = React.useMemo(
        () => buildHilConnectCommands({
            arch,
            host: HIL_CONNECT_DEFAULTS.host,
            gdbPort,
            uartPort,
            rpcPort,
            firmwarePath
        }),
        [arch, gdbPort, uartPort, rpcPort, firmwarePath]
    );

    const handleCopy = (key, text) => {
        if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).catch(() => {});
        }
        setCopiedKey(key);
        setTimeout(() => {
            setCopiedKey(prev => (prev === key ? '' : prev));
        }, 1500);
    };

    const renderCommandBlock = (key, heading, commandText, testId, note = '') => (
        <div className={styles.section}>
            <div className={styles.row} style={{justifyContent: 'space-between'}}>
                <span className={styles.sectionTitle}>{heading}</span>
                <button
                    type="button"
                    className={styles.secondaryButton}
                    data-testid={`${testId}-copy`}
                    onClick={() => handleCopy(key, commandText)}
                >
                    {copiedKey === key ? h.copied : h.copy}
                </button>
            </div>
            {note ? <p className={styles.labSummary}>{note}</p> : null}
            <pre className={styles.console} style={{minHeight: 40}} data-testid={testId}>
                {commandText}
            </pre>
        </div>
    );

    return (
        <>
            <div className={styles.section}>
                <span className={styles.sectionTitle}>{h.heading}</span>
                <p className={styles.labSummary}>{h.intro}</p>
                <div className={styles.row}>
                    <label className={styles.field}>
                        <span className={styles.label}>{h.archLabel}</span>
                        <select
                            className={styles.select}
                            data-testid="bw-hil-arch"
                            value={arch}
                            onChange={e => setArch(e.target.value)}
                        >
                            {HIL_ARCH_OPTIONS.map(opt => (
                                <option key={opt.id} value={opt.id}>{opt.label}</option>
                            ))}
                        </select>
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{h.firmwarePathLabel}</span>
                        <input
                            className={styles.input}
                            data-testid="bw-hil-firmware"
                            value={firmwarePath}
                            onChange={e => setFirmwarePath(e.target.value)}
                        />
                    </label>
                </div>
                <div className={styles.row}>
                    <label className={styles.field}>
                        <span className={styles.label}>{h.gdbPortLabel}</span>
                        <input
                            className={styles.input}
                            type="number"
                            min="1"
                            max="65535"
                            data-testid="bw-hil-gdb-port"
                            value={gdbPort}
                            onChange={e => setGdbPort(Number(e.target.value))}
                        />
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{h.uartPortLabel}</span>
                        <input
                            className={styles.input}
                            type="number"
                            min="1"
                            max="65535"
                            data-testid="bw-hil-uart-port"
                            value={uartPort}
                            onChange={e => setUartPort(Number(e.target.value))}
                        />
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>{h.rpcPortLabel}</span>
                        <input
                            className={styles.input}
                            type="number"
                            min="1"
                            max="65535"
                            data-testid="bw-hil-rpc-port"
                            value={rpcPort}
                            onChange={e => setRpcPort(Number(e.target.value))}
                        />
                    </label>
                </div>
            </div>

            {renderCommandBlock('serve', h.serveHeading, commands.serveCommand, 'bw-hil-cmd-serve')}
            {renderCommandBlock('gdb', h.gdbHeading, commands.gdbCommand, 'bw-hil-cmd-gdb')}
            {renderCommandBlock('gdb-multi', h.gdbFallbackHeading, commands.gdbMultiarchCommand, 'bw-hil-cmd-gdb-multiarch')}
            {renderCommandBlock('uart-nc', h.uartHeading, commands.uartNcCommand, 'bw-hil-cmd-uart-nc')}
            {renderCommandBlock('uart-socat', h.uartSocatNote, commands.uartSocatCommand, 'bw-hil-cmd-uart-socat')}
            {renderCommandBlock('load', h.cliLoadHeading, commands.loadCommand, 'bw-hil-cmd-load')}
        </>
    );
};

// ---------------------------------------------------------------------------
// Main 5-tab Drawer
// ---------------------------------------------------------------------------

const CircuitNextWaveDrawer = ({isOpen, onClose, circuitJson, locale, onLoadCircuitPreset}) => {
    const [activeTab, setActiveTab] = React.useState('enclosure');
    if (!isOpen) return null;

    const loc = normalizeNextWaveLocale(locale);
    const t = LABELS[loc] || LABELS.en;

    const tabs = [
        {id: 'enclosure', label: t.tabEnclosure},
        {id: 'custom-part', label: t.tabCustomPart},
        {id: 'edu-trainer', label: t.tabTrainer},
        {id: 'esp32sim', label: t.tabEsp32},
        {id: 'hil-gdb', label: t.tabHilGdb}
    ];

    return (
        <div
            className={styles.backdrop}
            data-testid="bw-circuit-next-wave-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.drawerTitle}
            onClick={e => {
                if (e.target === e.currentTarget) onClose?.();
            }}
        >
            <div className={styles.drawer}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{t.drawerTitle}</h3>
                    <button
                        type="button"
                        className={styles.closeButton}
                        aria-label={t.close}
                        data-testid="bw-circuit-next-wave-close"
                        onClick={onClose}
                    >
                        {'×'}
                    </button>
                </div>

                <div className={styles.tabBar} role="tablist" aria-label={t.drawerTitle}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={activeTab === tab.id}
                            data-testid={`bw-next-wave-tab-${tab.id}`}
                            className={`${styles.tabButton} ${activeTab === tab.id ? styles.tabButtonActive : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className={styles.body}>
                    {activeTab === 'enclosure' ? <EnclosureTab circuitJson={circuitJson} t={t} /> : null}
                    {activeTab === 'custom-part' ? <CustomPartTab locale={loc} t={t} /> : null}
                    {activeTab === 'edu-trainer' ? (
                        <EduTrainerTab locale={loc} onLoadCircuitPreset={onLoadCircuitPreset} t={t} />
                    ) : null}
                    {activeTab === 'esp32sim' ? <Esp32SimTab locale={loc} t={t} /> : null}
                    {activeTab === 'hil-gdb' ? <HilGdbTab locale={loc} /> : null}
                </div>
            </div>
        </div>
    );
};

CircuitNextWaveDrawer.propTypes = {
    circuitJson: PropTypes.object,
    isOpen: PropTypes.bool,
    locale: PropTypes.string,
    onClose: PropTypes.func.isRequired,
    onLoadCircuitPreset: PropTypes.func
};

export default CircuitNextWaveDrawer;
