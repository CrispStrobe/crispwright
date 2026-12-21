// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 CrispWright contributors
/**
 * Pure, DOM-free helper generating ready-to-copy local HIL / GDB / UART / CLI
 * quick-connect commands and bilingual EN/DE instructions for CrispWright's
 * Lab Tools drawer (`circuit-next-wave-drawer.jsx`).
 */

export const HIL_ARCH_OPTIONS = Object.freeze([
    {id: 'stm32', label: 'STM32 (ARM Cortex-M)', gdbBinary: 'arm-none-eabi-gdb', gdbArch: 'arm'},
    {id: 'rv32', label: 'RISC-V (RV32I)', gdbBinary: 'riscv32-unknown-elf-gdb', gdbArch: 'riscv:rv32'},
    {id: 'avr', label: 'AVR (ATmega)', gdbBinary: 'avr-gdb', gdbArch: 'avr'}
]);

export const HIL_CONNECT_DEFAULTS = Object.freeze({
    arch: 'stm32',
    host: '127.0.0.1',
    gdbPort: 3333,
    uartPort: 3334,
    rpcPort: 3335,
    firmwarePath: 'firmware.elf'
});

const ARCH_BY_ID = Object.freeze(
    Object.fromEntries(HIL_ARCH_OPTIONS.map(opt => [opt.id, opt]))
);

export const HIL_CONNECT_LABELS = Object.freeze({
    en: Object.freeze({
        heading: 'HIL / GDB Quick-Connect',
        intro: 'Start the local HIL bridge to attach external GDB clients, host serial terminals (PTY/TCP), and automated JSON-RPC firmware grading scripts.',
        archLabel: 'Target Architecture',
        hostLabel: 'Host',
        gdbPortLabel: 'GDB Port',
        uartPortLabel: 'UART Port',
        rpcPortLabel: 'JSON-RPC Port',
        firmwarePathLabel: 'Firmware File (.elf / .hex / .bin)',
        serveHeading: '1. Start Local HIL Server (GDB + UART + JSON-RPC)',
        gdbHeading: '2. Attach External GDB Client',
        gdbFallbackHeading: 'GDB Multiarch Fallback',
        uartHeading: '3. Connect Host Serial Terminal (TCP / PTY)',
        uartSocatNote: 'Linux / macOS virtual PTY via socat:',
        cliLoadHeading: '4. Automated CLI Firmware Upload & Grading',
        copy: 'Copy',
        copied: 'Copied!'
    }),
    de: Object.freeze({
        heading: 'HIL / GDB Schnellverbindung',
        intro: 'Starte die lokale HIL-Brücke, um externe GDB-Clients, serielle Host-Terminals (PTY/TCP) und automatisierte JSON-RPC-Laborprüfungen anzubinden.',
        archLabel: 'Zielarchitektur',
        hostLabel: 'Host',
        gdbPortLabel: 'GDB-Port',
        uartPortLabel: 'UART-Port',
        rpcPortLabel: 'JSON-RPC-Port',
        firmwarePathLabel: 'Firmware-Datei (.elf / .hex / .bin)',
        serveHeading: '1. Lokalen HIL-Server starten (GDB + UART + JSON-RPC)',
        gdbHeading: '2. Externen GDB-Client verbinden',
        gdbFallbackHeading: 'GDB-Multiarch-Alternative',
        uartHeading: '3. Serielles Host-Terminal verbinden (TCP / PTY)',
        uartSocatNote: 'Linux / macOS virtuelles PTY über socat:',
        cliLoadHeading: '4. Automatisierter CLI-Firmware-Upload & Prüfung',
        copy: 'Kopieren',
        copied: 'Kopiert!'
    })
});

/**
 * Normalize locale string to `'de'` or `'en'` and return localized UI labels.
 * @param {string} [locale='en']
 */
export function getHilConnectLabels (locale = 'en') {
    const isDe = String(locale || '').toLowerCase().startsWith('de');
    return isDe ? HIL_CONNECT_LABELS.de : HIL_CONNECT_LABELS.en;
}

/**
 * Sanitize a TCP port number, falling back when out of range.
 * @param {number|string} value
 * @param {number} fallback
 * @returns {number}
 */
function normalizePort (value, fallback) {
    const parsed = Number(value);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535) {
        return parsed;
    }
    return fallback;
}

/**
 * Build exact, ready-to-copy CLI, GDB, and UART host commands for the selected
 * target architecture and local ports.
 *
 * @param {object} [options]
 * @param {'stm32'|'rv32'|'avr'} [options.arch='stm32']
 * @param {string} [options.host='127.0.0.1']
 * @param {number} [options.gdbPort=3333]
 * @param {number} [options.uartPort=3334]
 * @param {number} [options.rpcPort=3335]
 * @param {string} [options.firmwarePath='firmware.elf']
 */
export function buildHilConnectCommands (options = {}) {
    const rawArch = String(options.arch || HIL_CONNECT_DEFAULTS.arch).toLowerCase();
    const archSpec = ARCH_BY_ID[rawArch] || ARCH_BY_ID.stm32;
    const host = String(options.host || HIL_CONNECT_DEFAULTS.host).trim() || HIL_CONNECT_DEFAULTS.host;
    const gdbPort = normalizePort(options.gdbPort, HIL_CONNECT_DEFAULTS.gdbPort);
    const uartPort = normalizePort(options.uartPort, HIL_CONNECT_DEFAULTS.uartPort);
    const rpcPort = normalizePort(options.rpcPort, HIL_CONNECT_DEFAULTS.rpcPort);
    const firmwarePath = String(options.firmwarePath || HIL_CONNECT_DEFAULTS.firmwarePath).trim() || HIL_CONNECT_DEFAULTS.firmwarePath;

    const gdbCommand = `${archSpec.gdbBinary} ${firmwarePath} -ex "target remote ${host}:${gdbPort}"`;
    const gdbMultiarchCommand = `gdb-multiarch ${firmwarePath} -ex "set architecture ${archSpec.gdbArch}" -ex "target remote ${host}:${gdbPort}"`;
    const uartNcCommand = `nc ${host} ${uartPort}`;
    const uartSocatCommand = `socat pty,link=/tmp/crispwright-uart,raw tcp:${host}:${uartPort}`;
    const serveCommand = `node scripts/crispwright-sim.mjs serve --arch ${archSpec.id} --gdb-port ${gdbPort} --uart-port ${uartPort} --rpc-port ${rpcPort}`;
    const loadCommand = `node scripts/crispwright-sim.mjs load ${firmwarePath} --arch ${archSpec.id} --json`;

    return {
        arch: archSpec.id,
        archLabel: archSpec.label,
        host,
        gdbPort,
        uartPort,
        rpcPort,
        firmwarePath,
        gdbBinary: archSpec.gdbBinary,
        gdbArch: archSpec.gdbArch,
        gdbCommand,
        gdbMultiarchCommand,
        uartNcCommand,
        uartSocatCommand,
        serveCommand,
        loadCommand
    };
}
