const CPU_NAMES = new Map([
    ['i8085', 'Intel 8085'],
    ['cdp1802', 'CDP1802 COSMAC ELF'],
    ['m6809', 'MC6809']
]);

export const classicCpuName = kind => CPU_NAMES.get(kind);
