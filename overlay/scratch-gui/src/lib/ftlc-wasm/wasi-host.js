// SPDX-License-Identifier: BSD-3-Clause
// WASI preview 1 over an in-memory file tree, for FTLC and the programs it
// builds. One flat Map of absolute paths; directories are implied by the paths
// below them. Works in a Worker and in Node. No access to the real disk.
const E = {BADF: 8, EXIST: 20, FAULT: 21, INVAL: 28, ISDIR: 31, NOENT: 44, NOSYS: 52, NOTDIR: 54, NOTSUP: 58};
const DIR = 3, FILE = 4, TTY = 2;

class ProcExit extends Error {
    constructor (code) { super(`exit ${code}`); this.code = code; }
}

const normalize = path => {
    const out = [];
    for (const part of path.split('/')) {
        if (part === '..') out.pop();
        else if (part && part !== '.') out.push(part);
    }
    return `/${out.join('/')}`;
};

/**
 * Run a WASI command. `files` (Map path -> Uint8Array) is the whole file system
 * and is changed in place; omit it for a console program without files.
 * `onOutput(fd, text)` receives console output as it is written, decoded as
 * `encoding`; the result then carries no stdout or stderr of its own.
 */
export function runWasi (module, {args = ['program'], env = {}, stdin = new Uint8Array(0), files = null,
    maxOutputBytes = 1 << 20, onOutput = null, encoding = 'utf-8'} = {}) {
    const input = typeof stdin === 'string' ? new TextEncoder().encode(stdin) : stdin;
    const text = new TextDecoder();
    const strings = list => list.map(s => new TextEncoder().encode(`${s}\0`));
    const argv = strings(args);
    const envp = strings(Object.entries(env).map(([k, v]) => `${k}=${v}`));
    const output = {1: [], 2: []};
    const streams = onOutput && {1: new TextDecoder(encoding), 2: new TextDecoder(encoding)};
    const emit = (fd, bytes) => {
        if (!streams) return output[fd].push(bytes.slice());
        const part = streams[fd].decode(bytes, {stream: true});
        return part && onOutput(fd, part);
    };
    let outputBytes = 0;
    let truncated = false;
    let memory = null;
    const u8 = () => new Uint8Array(memory.buffer);
    const dv = () => new DataView(memory.buffer);

    // {type, path, pos, append, node}; node = {data, size} so growth is amortised.
    const fds = [{type: TTY}, {type: TTY}, {type: TTY}];
    if (files) fds.push({type: DIR, path: '/', preopen: '/'});
    const nodes = new Map();
    const nodeOf = path => {
        if (!nodes.has(path) && files.has(path)) {
            const data = files.get(path);
            nodes.set(path, {data, size: data.length, shared: true});
        }
        return nodes.get(path) || null;
    };
    const isDir = path => path === '/' || [...files.keys(), ...nodes.keys()].some(p => p.startsWith(`${path}/`));
    const reserve = (node, size) => {
        if (node.shared || size > node.data.length) {
            const next = new Uint8Array(Math.max(size, node.size, Math.min(node.data.length * 2, node.data.length + (16 << 20))));
            next.set(node.data.subarray(0, node.size));
            node.data = next;
            node.shared = false;
        }
        if (size > node.size) node.size = size;
    };
    const resolve = (fd, ptr, len) => {
        const base = fds[fd];
        if (!base || base.type !== DIR) return null;
        return normalize(`${base.path}/${text.decode(u8().slice(ptr >>> 0, (ptr >>> 0) + len))}`);
    };
    // Compilers recognise a header they have already read by its inode, so every
    // path needs its own.
    const inodes = new Map();
    const inode = path => {
        if (!inodes.has(path)) inodes.set(path, BigInt(inodes.size + 1));
        return inodes.get(path);
    };
    const stat = (out, type, size, path) => {
        out >>>= 0;
        u8().fill(0, out, out + 64);
        dv().setBigUint64(out + 8, inode(path), true);
        dv().setUint8(out + 16, type);
        dv().setBigUint64(out + 24, 1n, true);
        dv().setBigUint64(out + 32, BigInt(size), true);
        return 0;
    };
    const vectors = (iovs, count) => Array.from({length: count}, (_, i) => {
        const at = (iovs >>> 0) + (8 * i);
        const ptr = dv().getUint32(at, true);
        return u8().subarray(ptr, ptr + dv().getUint32(at + 4, true));
    });
    const read = (fd, iovs, count, at, nread) => {
        const f = fds[fd];
        if (!f) return E.BADF;
        if (f.type === DIR) return E.ISDIR;
        const [data, size] = f.type === FILE ? [f.node.data, f.node.size] : fd === 0 ? [input, input.length] : [null, 0];
        if (!data) return E.BADF;
        let pos = at ?? f.pos ?? 0;
        const start = pos;
        for (const v of vectors(iovs, count)) {
            const n = Math.min(v.length, Math.max(0, size - pos));
            v.set(data.subarray(pos, pos + n));
            pos += n;
        }
        if (at === null) f.pos = pos;
        dv().setUint32(nread >>> 0, pos - start, true);
        return 0;
    };
    const write = (fd, iovs, count, at, nwritten) => {
        const f = fds[fd];
        if (!f || fd === 0) return E.BADF;
        if (f.type === DIR) return E.ISDIR;
        let n = 0;
        for (const v of vectors(iovs, count)) {
            if (f.type === FILE) {
                const pos = (at ?? (f.append ? f.node.size : f.pos)) + (at === null ? 0 : n);
                reserve(f.node, pos + v.length);
                f.node.data.set(v, pos);
                if (at === null) f.pos = pos + v.length;
            } else {
                const take = Math.min(v.length, maxOutputBytes - outputBytes);
                if (take < v.length) truncated = true;
                if (take) emit(fd, v.subarray(0, take));
                outputBytes += take;
            }
            n += v.length;
        }
        dv().setUint32(nwritten >>> 0, n, true);
        return 0;
    };
    const list = (items, ptrs, buf) => {
        let p = buf >>> 0;
        items.forEach((b, i) => { dv().setUint32((ptrs >>> 0) + (4 * i), p, true); u8().set(b, p); p += b.length; });
        return 0;
    };
    const sizes = (items, count, bytes) => {
        dv().setUint32(count >>> 0, items.length, true);
        dv().setUint32(bytes >>> 0, items.reduce((n, b) => n + b.length, 0), true);
        return 0;
    };

    const wasi = {
        args_sizes_get: (c, b) => sizes(argv, c, b),
        args_get: (p, b) => list(argv, p, b),
        environ_sizes_get: (c, b) => sizes(envp, c, b),
        environ_get: (p, b) => list(envp, p, b),
        fd_read: (fd, iovs, n, out) => read(fd, iovs, n, null, out),
        fd_pread: (fd, iovs, n, at, out) => read(fd, iovs, n, Number(at), out),
        fd_write: (fd, iovs, n, out) => write(fd, iovs, n, null, out),
        fd_pwrite: (fd, iovs, n, at, out) => write(fd, iovs, n, Number(at), out),
        fd_close: fd => { if (!fds[fd]) return E.BADF; fds[fd] = null; return 0; },
        fd_seek: (fd, offset, whence, out) => {
            const f = fds[fd];
            if (!f) return E.BADF;
            if (f.type !== FILE) return 70; // spipe
            const pos = Number(offset) + (whence === 0 ? 0 : whence === 1 ? f.pos : f.node.size);
            if (pos < 0) return E.INVAL;
            f.pos = pos;
            dv().setBigUint64(out >>> 0, BigInt(pos), true);
            return 0;
        },
        fd_fdstat_get: (fd, out) => {
            if (!fds[fd]) return E.BADF;
            out >>>= 0;
            u8().fill(0, out, out + 24);
            dv().setUint8(out, fds[fd].type);
            // A terminal is a character device without the seek and tell rights.
            // C libraries flush each line to one, and only on exit otherwise.
            dv().setBigUint64(out + 8, ((1n << 30n) - 1n) & (fds[fd].type === TTY ? ~36n : ~0n), true);
            dv().setBigUint64(out + 16, (1n << 30n) - 1n, true);
            return 0;
        },
        fd_fdstat_set_flags: () => 0,
        fd_filestat_get: (fd, out) => fds[fd] ? stat(out, fds[fd].type, fds[fd].node?.size ?? 0, fds[fd].path ?? `fd:${fd}`) : E.BADF,
        fd_filestat_set_size: (fd, size) => {
            const f = fds[fd];
            if (f?.type !== FILE) return E.BADF;
            reserve(f.node, Number(size));
            f.node.size = Number(size);
            return 0;
        },
        fd_prestat_get: (fd, out) => {
            if (!fds[fd]?.preopen) return E.BADF;
            dv().setUint32(out >>> 0, 0, true);
            dv().setUint32((out >>> 0) + 4, fds[fd].preopen.length, true);
            return 0;
        },
        fd_prestat_dir_name: (fd, ptr, len) => {
            if (!fds[fd]?.preopen) return E.BADF;
            u8().set(new TextEncoder().encode(fds[fd].preopen).subarray(0, len), ptr >>> 0);
            return 0;
        },
        path_open: (fd, _lookup, ptr, len, oflags, _rights, _inherit, fdflags, out) => {
            const path = resolve(fd, ptr, len);
            if (path === null) return E.BADF;
            let node = nodeOf(path);
            let entry;
            if (!node && isDir(path)) {
                entry = {type: DIR, path};
            } else {
                if (oflags & 2) return E.NOTDIR;
                if (node && (oflags & 1) && (oflags & 4)) return E.EXIST;
                if (!node && !(oflags & 1)) return E.NOENT;
                if (!node) nodes.set(path, node = {data: new Uint8Array(0), size: 0});
                if (oflags & 8) Object.assign(node, {data: new Uint8Array(0), size: 0, shared: false});
                entry = {type: FILE, path, node, pos: 0, append: Boolean(fdflags & 1)};
            }
            let slot = fds.findIndex((f, i) => i > 2 && !f);
            if (slot < 0) slot = fds.length;
            fds[slot] = entry;
            dv().setUint32(out >>> 0, slot, true);
            return 0;
        },
        path_filestat_get: (fd, _flags, ptr, len, out) => {
            const path = resolve(fd, ptr, len);
            if (path === null) return E.BADF;
            const node = nodeOf(path);
            return node ? stat(out, FILE, node.size, path) : isDir(path) ? stat(out, DIR, 0, path) : E.NOENT;
        },
        path_unlink_file: (fd, ptr, len) => {
            const path = resolve(fd, ptr, len);
            if (path === null) return E.BADF;
            if (!nodeOf(path)) return E.NOENT;
            nodes.delete(path);
            files.delete(path);
            return 0;
        },
        path_rename: (fd, ptr, len, fd2, ptr2, len2) => {
            const from = resolve(fd, ptr, len), to = resolve(fd2, ptr2, len2);
            if (from === null || to === null) return E.BADF;
            const node = nodeOf(from);
            if (!node) return E.NOENT;
            nodes.delete(from);
            files.delete(from);
            nodes.set(to, node);
            inodes.set(to, inode(from));
            inodes.delete(from);
            return 0;
        },
        // FTLC passes a pointer as i64 when a program declares this import itself, as
        // CrispBASIC's runtime does for its clock.
        clock_time_get: (id, _precision, out) => {
            out = Number(out);
            const ms = id === 0 ? Date.now() : performance.now();
            dv().setBigUint64(out >>> 0, BigInt(Math.round(ms * 1e6)), true);
            return 0;
        },
        clock_res_get: (_id, out) => { dv().setBigUint64(out >>> 0, 1000000n, true); return 0; },
        random_get: (ptr, len) => {
            for (let at = 0; at < len; at += 65536) {
                const chunk = new Uint8Array(Math.min(65536, len - at));
                crypto.getRandomValues(chunk);
                u8().set(chunk, (ptr >>> 0) + at);
            }
            return 0;
        },
        // sleep(): one clock subscription. A Worker has no other portable way to wait.
        poll_oneoff: (input, out, count, nevents) => {
            const sub = input >>> 0;
            if (count !== 1 || dv().getUint8(sub + 8) !== 0) return E.NOTSUP;
            const now = dv().getUint32(sub + 16, true) === 0 ? () => Date.now() : () => performance.now();
            const ms = Number(dv().getBigUint64(sub + 24, true)) / 1e6;
            const until = (dv().getUint16(sub + 40, true) & 1) ? ms : now() + ms;
            while (now() < until);
            u8().fill(0, out >>> 0, (out >>> 0) + 32);
            dv().setBigUint64(out >>> 0, dv().getBigUint64(sub, true), true);
            dv().setUint32(nevents >>> 0, 1, true);
            return 0;
        },
        sched_yield: () => 0,
        proc_exit: code => { throw new ProcExit(code); }
    };
    // Everything else links but is refused at the call (sockets, links, polling...).
    const host = {};
    for (const {module: from, name, kind} of WebAssembly.Module.imports(module)) {
        if (from !== 'wasi_snapshot_preview1' || kind !== 'function') {
            throw new Error(`module requires imports this console does not provide: ${from}.${name}`);
        }
        host[name] = wasi[name] || (() => E.NOSYS);
    }
    const instance = new WebAssembly.Instance(module, {wasi_snapshot_preview1: host});
    memory = instance.exports.memory;
    if (typeof instance.exports._start !== 'function') throw new Error('module has no _start (not a WASI command)');
    let exitCode = 0;
    try { instance.exports._start(); } catch (error) {
        if (!(error instanceof ProcExit)) throw Object.assign(error, {stderr: join(output[2]), stdout: join(output[1])});
        exitCode = error.code;
    }
    if (streams) for (const fd of [1, 2]) {
        const rest = streams[fd].decode();
        if (rest) onOutput(fd, rest);
    }
    if (files) for (const [path, node] of nodes) files.set(path, node.data.subarray(0, node.size));
    return {exitCode, stdout: join(output[1]), stderr: join(output[2]), truncated, memoryBytes: memory.buffer.byteLength};
}

function join (chunks) {
    const decoder = new TextDecoder();
    return chunks.map(c => decoder.decode(c, {stream: true})).join('') + decoder.decode();
}
