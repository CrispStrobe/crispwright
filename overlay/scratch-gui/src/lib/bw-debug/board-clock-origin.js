/** Translate adapter pin timestamps from CPU time to the active circuit clock. */
export function boardAtClockOrigin (board, readPin) {
    const origin = typeof board.timeNs === 'bigint' ? board.timeNs : 0n;
    if (!origin && !readPin) return board;
    const advanceTo = time => board.advanceTo(origin + time);
    const dueDeviceDeadline = typeof board.dueDeviceDeadline === 'function'
        ? time => board.dueDeviceDeadline(origin + time)
        : undefined;
    return new Proxy(board, {
        get (target, key) {
            if (readPin && key === 'readPin') return readPin;
            if (origin && key === 'advanceTo') return advanceTo;
            if (origin && key === 'dueDeviceDeadline') return dueDeviceDeadline;
            const value = Reflect.get(target, key);
            return typeof value === 'function' ? value.bind(target) : value;
        }
    });
}
