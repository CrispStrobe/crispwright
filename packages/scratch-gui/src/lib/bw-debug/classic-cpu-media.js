const CPU_NAMES = new Map([
    ['i8085', 'Intel 8085'],
    ['cdp1802', 'CDP1802 COSMAC ELF'],
    ['m6809', 'MC6809']
]);

export const classicCpuName = kind => CPU_NAMES.get(kind);

export function validateWiredClassicRom (kind, config, bytes, origin) {
    if (kind === 'cdp1802') {
        if ((origin ?? 0) < 0 || (origin ?? 0) + bytes.length > (config?.memoryBytes ?? 0)) {
            throw new RangeError('The CDP1802 ROM must fit in the wired 256-byte memory page.');
        }
        return;
    }
    const regions = config?.regions || [];
    if (kind === 'i8085') {
        const boot = regions.find(region => region.start === 0);
        if (!boot || (origin ?? 0) !== 0 || bytes.length > boot.end + 1) {
            throw new RangeError('The 8085 ROM must fit in the memory region starting at $0000.');
        }
    } else {
        const rom = regions.find(region => region.kind === 'rom');
        if (!rom || rom.end !== 0xffff || (origin ?? rom.start) !== rom.start || bytes.length !== rom.end - rom.start + 1) {
            throw new RangeError('The MC6809 ROM must fill its decoded ROM region, including the reset vector at $FFFE–$FFFF.');
        }
    }
}
