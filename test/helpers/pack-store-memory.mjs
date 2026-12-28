// SPDX-License-Identifier: BSD-3-Clause
/** installPack()'s storage over a Map: `open` for the writer, `installation` for readers. */
export function memoryPackStore (entries = new Map()) {
    return {
        entries,
        open: async () => ({
            get: async key => entries.get(key),
            keys: async () => [...entries.keys()],
            put: async (key, value, remove = []) => {
                entries.set(key, value);
                for (const old of remove) entries.delete(old);
            },
            remove: async keys => { for (const key of keys) entries.delete(key); },
            close () {}
        }),
        installation: async () => {
            const active = entries.get('active');
            return active ? {record: active.record, close () {},
                read: async path => entries.get(`${active.generation}:${path}`) || null} : null;
        }
    };
}
