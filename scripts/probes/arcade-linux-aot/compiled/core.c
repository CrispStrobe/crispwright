// SPDX-License-Identifier: BSD-3-Clause
// Values, collector, fibers and the basic simulator functions for compiled Arcade programs.
// Scheduling reproduces the pinned simulator's order: JavaScript microtasks, setTimeout
// order, the Runtime class of pxtsim.js and its event bus.
#include "runtime.h"
#include "core.h"
#include <setjmp.h>
#include <float.h>
#include <inttypes.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>

// ---- errors ----
static const char *type_name(V v) {
    if (v == NULLV) return "null";
    if (v == UNDEF) return "undefined";
    if (is_num(v)) return "number";
    if (!is_obj(v)) return "boolean";
    switch (as_obj(v)->kind) {
    case K_STRING: return "string";
    case K_RECORD: return as_rec(v)->vt->name;
    case K_MAP: return rt_map_vtable.name;
    case K_ARRAY: return "Array";
    case K_BUFFER: return "Buffer";
    case K_ACTION: case K_FUNC: case K_BOUND: return "function";
    default: return "object";
    }
}

void rt_throw(const char *format, ...) {
    va_list args;
    va_start(args, format);
    fputs("Arcade program stopped: ", stderr);
    vfprintf(stderr, format, args);
    fputc('\n', stderr);
    va_end(args);
    for (const Frame *f = rt_current_frame(); f; f = f->parent)
        if (is_kind(f->fn, K_FUNC)) fprintf(stderr, "    at %s\n", ((const Func *)as_obj(f->fn))->name);
    fflush(stdout);
    exit(EXIT_FAILURE);
}

void rt_unsupported(const char *what) { rt_throw("not in the native runtime: %s", what); }

void rt_failed_cast(V v, const char *type) {
    if (!type) rt_throw("TypeError: Cannot read properties of %s", type_name(v));
    rt_throw("TypeError: Expected type %s but received type %s%s", type, type_name(v),
        is_nullish(v) ? ". Did you forget to assign a variable?" : "");
}

void rt_no_property(V v, const char *key) {
    rt_throw("TypeError: Cannot read properties of %s (reading '%s')", type_name(v), key);
}

static void *grow(void *old, size_t bytes) {
    void *d = realloc(old, bytes ? bytes : 1);
    if (!d) rt_throw("out of memory");
    return d;
}

// ---- memory ----
enum { FRAME_POOLS = 9 };
// Small objects live in blocks of equal cells, which the collector sweeps in address order.
// The contents of small arrays come from the same free lists. Frames, objects of runtime C code
// and everything large are allocated one by one and linked.
enum { CELL_UNIT = 16, CELL_MAX = 512, CELL_CLASSES = CELL_MAX / CELL_UNIT + 1, BLOCK_BYTES = 1 << 16 };
typedef struct Block { struct Block *next; uint32_t used, cell; uint64_t data[]; } Block;
typedef struct Spare { struct Spare *next; } Spare;
static Block *blocks[CELL_CLASSES];
static Obj *spare_objects[CELL_CLASSES];
static Spare *spare_items[CELL_CLASSES];
static char *item_block;
static size_t item_room;
static Obj *objects;
static size_t live_bytes, fresh_bytes;
static Frame *frame_pool[FRAME_POOLS];
static V **extra_roots;
static uint32_t extra_root_count;
static Obj **mark_stack;
static size_t mark_count, mark_capacity;

static inline unsigned cell_class(size_t bytes) { return (unsigned)((bytes + CELL_UNIT - 1) / CELL_UNIT); }

static Obj *new_cell(unsigned class) {
    const uint32_t cell = class * CELL_UNIT;
    Block *b = blocks[class];
    if (!b || b->used + cell > BLOCK_BYTES) {
        b = grow(NULL, sizeof(Block) + BLOCK_BYTES);
        *b = (Block){.next = blocks[class], .cell = cell};
        blocks[class] = b;
    }
    Obj *o = (Obj *)((char *)b->data + b->used);
    b->used += cell;
    return o;
}

void *rt_alloc(unsigned kind, size_t bytes) {
    Obj *o;
    if (bytes <= CELL_MAX && kind != K_FRAME && kind != K_HOST) {
        const unsigned class = cell_class(bytes);
        o = spare_objects[class];
        if (o) spare_objects[class] = o->next;
        else o = new_cell(class);
        memset(o, 0, bytes);
    } else {
        o = calloc(1, bytes);
        if (!o) rt_throw("out of memory");
        o->next = objects;
        objects = o;
    }
    o->kind = (uint8_t)kind;
    o->bytes = (uint32_t)bytes;
    fresh_bytes += bytes;
    return o;
}

static void items_free(V *d, uint32_t count) {
    const size_t bytes = count * sizeof(V);
    if (bytes > CELL_MAX) { free(d); return; }
    if (!d) return;
#ifdef RT_COLLECT_BYTES
    memset(d, 0xa5, bytes);
#endif
    Spare *spare = (Spare *)(void *)d;
    spare->next = spare_items[cell_class(bytes)];
    spare_items[cell_class(bytes)] = spare;
}

/** Moves an array's contents to a place for more items. */
static V *items_grow(V *old, uint32_t old_count, uint32_t count) {
    const size_t bytes = count * sizeof(V);
    if (bytes > CELL_MAX && old_count * sizeof(V) > CELL_MAX) return grow(old, bytes);
    void *d;
    if (bytes > CELL_MAX) d = grow(NULL, bytes);
    else {
        const unsigned class = cell_class(bytes);
        if (spare_items[class]) {
            d = spare_items[class];
            spare_items[class] = spare_items[class]->next;
        } else {
            if (item_room < class * CELL_UNIT) { item_block = grow(NULL, BLOCK_BYTES); item_room = BLOCK_BYTES; }
            d = item_block;
            item_block += class * CELL_UNIT;
            item_room -= class * CELL_UNIT;
        }
    }
    if (old_count) memcpy(d, old, old_count * sizeof(V));
    items_free(old, old_count);
    return d;
}

void rt_account(Obj *owner, size_t bytes) {
    owner->bytes += (uint32_t)bytes;
    fresh_bytes += bytes;
}

void rt_add_root(V *slot) {
    extra_roots = grow(extra_roots, (extra_root_count + 1) * sizeof(*extra_roots));
    extra_roots[extra_root_count++] = slot;
}

static void mark_object(Obj *o) {
    o->mark = 1;
    if (o->kind == K_STRING || o->kind == K_BUFFER || o->kind == K_IMAGE) return;
    if (mark_count == mark_capacity) {
        mark_capacity = mark_capacity ? mark_capacity * 2 : 1024;
        mark_stack = grow(mark_stack, mark_capacity * sizeof(*mark_stack));
    }
    mark_stack[mark_count++] = o;
}

void rt_mark_obj(Obj *o) {
    if (o && !o->mark && !o->fixed && o->kind != K_FREE) mark_object(o);
}

void rt_mark(V v) { if (is_obj(v)) rt_mark_obj(as_obj(v)); }

static void mark_values(const V *d, size_t n) { for (size_t i = 0; i < n; i++) rt_mark(d[i]); }

static void scan(Obj *o) {
    switch (o->kind) {
    case K_RECORD: mark_values(((Record *)o)->f, ((Record *)o)->n); break;
    case K_MAP: mark_values((V *)((Map *)o)->d, 2 * (size_t)((Map *)o)->len); break;
    case K_ARRAY: mark_values(((Array *)o)->d, ((Array *)o)->len); rt_mark(((Array *)o)->extra); break;
    case K_ACTION: rt_mark(((Action *)o)->fn); mark_values(((Action *)o)->caps, ((Action *)o)->n); break;
    case K_LOCAL: rt_mark(((Local *)o)->v); break;
    case K_BOUND: rt_mark(((Bound *)o)->arg0); rt_mark(((Bound *)o)->fn); break;
    case K_WRAP: rt_mark(((Wrap *)o)->fn); rt_mark(((Wrap *)o)->caps); mark_values(((Wrap *)o)->args, 3); break;
    case K_FRAME: {
        Frame *f = (Frame *)o;
        rt_mark_obj((Obj *)f->parent);
        rt_mark_obj((Obj *)f->handler);
        if (f->has_thrown) rt_mark(f->thrown);
        const V own[] = {f->fn, f->caps, f->retval, f->r0, f->argL};
        mark_values(own, 5);
        mark_values(f->la, 3);
        mark_values(f->a, RT_ARGS);
        mark_values(f->loc, f->nloc);
        break;
    }
    case K_PROMISE: {
        Promise *p = (Promise *)o;
        rt_mark(p->value);
        for (uint32_t i = 0; i < p->n; i++) rt_mark_obj((Obj *)p->waiting[i]);
        break;
    }
    case K_TASK: {
        Task *t = (Task *)o;
        rt_mark_obj(t->owner);
        rt_mark(t->a);
        rt_mark(t->b);
        rt_mark(t->c);
        if (t->has_resume) rt_mark_obj((Obj *)t->resume.frame);
        break;
    }
    case K_TRY: rt_mark_obj((Obj *)((Try *)o)->parent); rt_mark_obj((Obj *)((Try *)o)->frame); break;
    case K_HOST: if (((Host *)o)->scan) ((Host *)o)->scan((Host *)o); break;
    default: break;
    }
}

static void put_frame(Frame *f) {
    if (f->loc != f->in) free(f->loc);
    f->loc = f->in;
    f->h.kind = K_FREE;
    f->overwritten_pc = 0;
    f->next = frame_pool[f->h.pool];
    frame_pool[f->h.pool] = f;
}

static void release_contents(Obj *o) {
    switch (o->kind) {
    case K_RECORD: if (((Record *)o)->f != (V *)((Record *)o + 1)) free(((Record *)o)->f); break;
    case K_MAP: free(((Map *)o)->d); break;
    case K_ARRAY: items_free(((Array *)o)->d, ((Array *)o)->cap); break;
    case K_BUFFER: if (((Buffer *)o)->d != (uint8_t *)((Buffer *)o + 1)) free(((Buffer *)o)->d); break;
    case K_IMAGE: if (((Image *)o)->d != (uint8_t *)((Image *)o + 1)) free(((Image *)o)->d); break;
    case K_PROMISE: free(((Promise *)o)->waiting); break;
    case K_FRAME: if (((Frame *)o)->loc != ((Frame *)o)->in) free(((Frame *)o)->loc); break;
    case K_HOST: if (((Host *)o)->drop) ((Host *)o)->drop((Host *)o); break;
    default: break;
    }
}

/** Frees the unmarked cells of a size and lists the free ones in address order. */
static void sweep_cells(unsigned class) {
    Obj **link = &spare_objects[class];
    for (Block *b = blocks[class]; b; b = b->next) {
        for (uint32_t at = 0; at < b->used; at += b->cell) {
            Obj *o = (Obj *)((char *)b->data + at);
            if (o->mark || (o->fixed && o->kind != K_FREE)) {
                o->mark = 0;
                live_bytes += o->bytes;
                continue;
            }
            if (o->kind != K_FREE) {
                release_contents(o);
#ifdef RT_COLLECT_BYTES
                memset(o, 0xa5, b->cell);
                o->mark = 0;
#endif
                o->kind = K_FREE;
            }
            *link = o;
            link = &o->next;
        }
    }
    *link = NULL;
}

static void mark_scheduler(void);

static void collect(Frame *running, V r0) {
    // Constants are not in this list; an allocated object that is fixed is a root. Fixed strings hold nothing.
    for (Obj *o = objects; o; o = o->next) if (o->fixed && o->kind != K_FREE) mark_object(o);
    for (uint32_t i = 0; i < rt_program.global_count; i++) rt_mark(rt_program.globals[i]);
    for (uint32_t i = 0; i < extra_root_count; i++) rt_mark(*extra_roots[i]);
    rt_mark_obj((Obj *)running);
    rt_mark(r0);
    mark_scheduler();
    media_mark();
    while (mark_count) scan(mark_stack[--mark_count]);
    live_bytes = 0;
    for (Obj **link = &objects; *link;) {
        Obj *o = *link;
        if (o->kind == K_FREE) link = &o->next;
        else if (o->mark) {
            o->mark = 0;
            live_bytes += o->bytes;
            link = &o->next;
        } else if (o->kind == K_FRAME) {
            put_frame((Frame *)o);
            link = &o->next;
        } else {
            *link = o->next;
            release_contents(o);
            free(o);
        }
    }
    for (unsigned class = 1; class < CELL_CLASSES; class++) sweep_cells(class);
    fresh_bytes = 0;
}

#ifdef RT_COLLECT_BYTES // a test build collects often, to find values nothing keeps
#define COLLECT_DUE (fresh_bytes > RT_COLLECT_BYTES)
#else
#define COLLECT_DUE (fresh_bytes > (8u << 20) && fresh_bytes > live_bytes)
#endif
static unsigned collector_held; // fibers on the C stack whose values are not all in frames
static inline void collect_if_due(Frame *running, V r0) {
    if (COLLECT_DUE && !collector_held) collect(running, r0);
}

// ---- strings ----
static uint32_t hash_units(const uint16_t *d, uint32_t len) {
    uint32_t h = 2166136261u;
    for (uint32_t i = 0; i < len; i++) h = (h ^ d[i]) * 16777619u;
    return h ? h : 1;
}
static uint32_t str_hash(Str *s) { return s->hash ? s->hash : (s->hash = hash_units(s->d, s->len)); }

V str_buffer(uint32_t len, uint16_t **d) {
    if (len > (1u << 29)) rt_throw("Invalid string length");
    Str *s = rt_alloc(K_STRING, sizeof(Str) + ((size_t)len + 1) * sizeof(uint16_t));
    s->len = len;
    *d = s->d;
    return v_obj(s);
}

V str_new(const uint16_t *d, uint32_t len) {
    uint16_t *out;
    const V s = str_buffer(len, &out);
    if (len) memcpy(out, d, len * sizeof(*d));
    return s;
}

V str_utf8(const char *text, size_t bytes) {
    uint16_t *units = grow(NULL, (bytes + 1) * sizeof(*units));
    uint32_t n = 0;
    const uint8_t *p = (const uint8_t *)text, *end = p + bytes;
    while (p < end) {
        uint32_t code = *p++;
        int more = code < 0x80 ? 0 : code >= 0xf0 ? 3 : code >= 0xe0 ? 2 : code >= 0xc0 ? 1 : -1;
        if (more < 0) { units[n++] = 0xfffd; continue; }
        if (more) code &= 0x3fu >> more;
        while (more && p < end && (*p & 0xc0) == 0x80) { code = code << 6 | (*p++ & 0x3f); more--; }
        if (more) { units[n++] = 0xfffd; continue; }
        if (code >= 0x10000) {
            units[n++] = (uint16_t)(0xd800 + ((code - 0x10000) >> 10));
            units[n++] = (uint16_t)(0xdc00 + ((code - 0x10000) & 0x3ff));
        } else units[n++] = (uint16_t)code;
    }
    const V s = str_new(units, n);
    free(units);
    return s;
}

V str_c(const char *s) { return str_utf8(s, strlen(s)); }

char *str_to_utf8(V v, size_t *length) {
    const Str *s = as_str(v);
    char *out = grow(NULL, (size_t)s->len * 3 + 1);
    size_t n = 0;
    for (uint32_t i = 0; i < s->len; i++) {
        uint32_t c = s->d[i];
        if (c >= 0xd800 && c < 0xe000) {
            if (c < 0xdc00 && i + 1 < s->len && (s->d[i + 1] & 0xfc00) == 0xdc00)
                c = 0x10000 + ((c - 0xd800) << 10) + (s->d[++i] - 0xdc00u);
            else c = 0xfffd;
        }
        if (c < 0x80) out[n++] = (char)c;
        else {
            if (c < 0x800) out[n++] = (char)(0xc0 | c >> 6);
            else {
                if (c < 0x10000) out[n++] = (char)(0xe0 | c >> 12);
                else {
                    out[n++] = (char)(0xf0 | c >> 18);
                    out[n++] = (char)(0x80 | (c >> 12 & 0x3f));
                }
                out[n++] = (char)(0x80 | (c >> 6 & 0x3f));
            }
            out[n++] = (char)(0x80 | (c & 0x3f));
        }
    }
    out[n] = 0;
    if (length) *length = n;
    return out;
}

V str_concat(V a, V b) {
    const Str *x = as_str(a), *y = as_str(b);
    if (!x->len) return b;
    if (!y->len) return a;
    uint16_t *d;
    const V out = str_buffer(x->len + y->len, &d);
    memcpy(d, x->d, x->len * sizeof(*d));
    memcpy(d + x->len, y->d, y->len * sizeof(*d));
    return out;
}

bool str_equal(V a, V b) {
    if (a == b) return true;
    Str *x = as_str(a), *y = as_str(b);
    return x->len == y->len && str_hash(x) == str_hash(y) && !memcmp(x->d, y->d, x->len * sizeof(*x->d));
}

int str_compare(V a, V b) {
    const Str *x = as_str(a), *y = as_str(b);
    const uint32_t n = x->len < y->len ? x->len : y->len;
    for (uint32_t i = 0; i < n; i++) if (x->d[i] != y->d[i]) return x->d[i] < y->d[i] ? -1 : 1;
    return x->len == y->len ? 0 : x->len < y->len ? -1 : 1;
}

// Property names. The program's own names come first and keep their numbers.
static V *symbol_names;
static uint32_t symbol_count, symbol_capacity, *symbol_table, symbol_mask;

static void insert_symbol(uint32_t id) {
    uint32_t at = str_hash(as_str(symbol_names[id])) & symbol_mask;
    while (symbol_table[at]) at = (at + 1) & symbol_mask;
    symbol_table[at] = id + 1;
}

uint32_t rt_symbol(V v, bool create) {
    Str *s = as_str(v);
    if (s->sym) return s->sym - 1;
    if (symbol_mask) {
        for (uint32_t at = str_hash(s) & symbol_mask; symbol_table[at]; at = (at + 1) & symbol_mask) {
            const uint32_t id = symbol_table[at] - 1;
            if (str_equal(symbol_names[id], v)) { s->sym = id + 1; return id; }
        }
    }
    if (!create) return UINT32_MAX;
    if (symbol_count == symbol_capacity) {
        symbol_capacity = symbol_capacity ? symbol_capacity * 2 : 1024;
        symbol_names = grow(symbol_names, symbol_capacity * sizeof(*symbol_names));
        free(symbol_table);
        symbol_mask = symbol_capacity * 2 - 1;
        symbol_table = calloc(symbol_mask + 1, sizeof(*symbol_table));
        if (!symbol_table) rt_throw("out of memory");
        for (uint32_t i = 0; i < symbol_count; i++) insert_symbol(i);
    }
    symbol_names[symbol_count] = v;
    s->h.fixed = 1;
    s->sym = symbol_count + 1;
    insert_symbol(symbol_count);
    return symbol_count++;
}

V js_number_string(double d) {
    char digits[32], out[48];
    if (d != d) return str_c("NaN");
    if (d == 0) return str_c("0");
    if (isinf(d)) return str_c(d < 0 ? "-Infinity" : "Infinity");
    if (fabs(d) < 1e15 && d == trunc(d)) {
        snprintf(out, sizeof(out), "%" PRId64, (int64_t)d);
        return str_c(out);
    }
    int precision = 0;
    for (; precision < 17; precision++) {
        snprintf(digits, sizeof(digits), "%.*e", precision, fabs(d));
        if (strtod(digits, NULL) == fabs(d)) break;
    }
    char *e = strchr(digits, 'e');
    const int n = atoi(e + 1) + 1;
    *e = 0;
    if (digits[1] == '.') memmove(digits + 1, digits + 2, strlen(digits + 2) + 1);
    int k = (int)strlen(digits);
    while (k > 1 && digits[k - 1] == '0') digits[--k] = 0;
    const char *sign = d < 0 ? "-" : "";
    if (k <= n && n <= 21) snprintf(out, sizeof(out), "%s%s%.*s", sign, digits, n - k, "000000000000000000000");
    else if (0 < n && n <= 21) snprintf(out, sizeof(out), "%s%.*s.%s", sign, n, digits, digits + n);
    else if (-6 < n && n <= 0) snprintf(out, sizeof(out), "%s0.%.*s%s", sign, -n, "000000", digits);
    else snprintf(out, sizeof(out), "%s%c%s%se%c%d", sign, digits[0], k > 1 ? "." : "", digits + 1,
        n > 0 ? '+' : '-', abs(n - 1));
    return str_c(out);
}

V js_string(V v) {
    if (is_num(v)) return js_number_string(as_num(v));
    if (v == UNDEF) return str_c("undefined");
    if (v == NULLV) return str_c("null");
    if (v == TRUEV) return str_c("true");
    if (v == FALSEV) return str_c("false");
    if (is_str(v)) return v;
    if (is_kind(v, K_FUNC) || is_kind(v, K_BOUND)) rt_unsupported("text of a function");
    return str_c("[object Object]");
}

// ---- containers ----
V arr_new(uint32_t cap) {
    Array *a = rt_alloc(K_ARRAY, sizeof(Array));
    a->extra = UNDEF;
    if (cap) {
        a->d = items_grow(NULL, 0, cap);
        a->cap = cap;
        rt_account(&a->h, cap * sizeof(V));
    }
    return v_obj(a);
}

static void arr_reserve(Array *a, uint32_t len) {
    if (len <= a->cap) return;
    if (len > (1u << 26)) rt_throw("array of %u items", len);
    const uint32_t cap = len < 4 ? 4 : (len + len / 2 + 1) & ~1u;
    a->d = items_grow(a->d, a->cap, cap);
    rt_account(&a->h, (cap - a->cap) * sizeof(V));
    a->cap = cap;
}

void arr_push(V v, V item) {
    Array *a = as_arr(v);
    arr_reserve(a, a->len + 1);
    a->d[a->len++] = item;
}

V buf_new(uint32_t len) {
    Buffer *b = rt_alloc(K_BUFFER, sizeof(Buffer) + len);
    b->len = len;
    b->d = (uint8_t *)(b + 1);
    return v_obj(b);
}

V buf_from(const uint8_t *d, uint32_t len) {
    const V b = buf_new(len);
    if (len) memcpy(as_buf(b)->d, d, len);
    return b;
}

V img_new(int32_t w, int32_t h, int32_t bpp) {
    const size_t size = w > 0 && h > 0 ? (size_t)w * (size_t)h : 0;
    if (size > (1u << 28)) rt_throw("image of %d x %d", w, h);
    Image *image = rt_alloc(K_IMAGE, sizeof(Image) + size);
    image->w = w;
    image->h_ = h;
    image->bpp = bpp;
    image->is_static = true;
    image->d = (uint8_t *)(image + 1);
    return v_obj(image);
}

static uint32_t map_find(const Map *m, V key) {
    for (uint32_t i = 0; i < m->len; i++) if (str_equal(m->d[i].key, key)) return i;
    return UINT32_MAX;
}

V map_get(V map, V key) {
    const Map *m = (const Map *)as_obj(map);
    const uint32_t i = map_find(m, key);
    return i == UINT32_MAX ? UNDEF : m->d[i].val;
}

void map_set(V map, V key, V val) {
    Map *m = (Map *)as_obj(map);
    const uint32_t i = map_find(m, key);
    if (i != UINT32_MAX) { m->d[i].val = val; return; }
    if (m->len == m->cap) {
        const uint32_t cap = m->cap ? m->cap * 2 : 4;
        m->d = grow(m->d, cap * sizeof(Entry));
        rt_account(&m->h, (cap - m->cap) * sizeof(Entry));
        m->cap = cap;
    }
    m->d[m->len++] = (Entry){key, val};
}

// ---- JavaScript operators ----
static bool is_space(uint16_t c) {
    return (c >= 9 && c <= 13) || c == 32 || c == 0xa0 || c == 0xfeff || c == 0x1680 ||
        (c >= 0x2000 && c <= 0x200a) || c == 0x2028 || c == 0x2029 || c == 0x202f || c == 0x205f || c == 0x3000;
}

/** The longest decimal literal at the start, as parseFloat reads it. *used is 0 when there is none. */
static double decimal_prefix(const uint16_t *d, uint32_t len, uint32_t *used) {
    uint32_t i = 0;
    const bool negative = len && d[0] == '-';
    if (len && (d[0] == '-' || d[0] == '+')) i++;
    static const char infinity[] = "Infinity";
    if (len - i >= 8) {
        uint32_t k = 0;
        while (k < 8 && d[i + k] == (uint16_t)infinity[k]) k++;
        if (k == 8) { *used = i + 8; return negative ? -INFINITY : INFINITY; }
    }
    uint32_t count = 0;
    while (i < len && d[i] >= '0' && d[i] <= '9') { i++; count++; }
    if (i < len && d[i] == '.') {
        const uint32_t dot = i++;
        while (i < len && d[i] >= '0' && d[i] <= '9') { i++; count++; }
        if (!count) i = dot;
    }
    if (!count) { *used = 0; return NAN; }
    if (i < len && (d[i] == 'e' || d[i] == 'E')) {
        uint32_t k = i + 1;
        if (k < len && (d[k] == '-' || d[k] == '+')) k++;
        if (k < len && d[k] >= '0' && d[k] <= '9') {
            while (k < len && d[k] >= '0' && d[k] <= '9') k++;
            i = k;
        }
    }
    char *text = grow(NULL, i + 1);
    for (uint32_t k = 0; k < i; k++) text[k] = (char)d[k];
    text[i] = 0;
    const double value = strtod(text, NULL);
    free(text);
    *used = i;
    return value;
}

double js_to_number_slow(V v) {
    if (v == NULLV || v == FALSEV) return 0;
    if (v == TRUEV) return 1;
    if (!is_str(v)) return NAN;
    const Str *s = as_str(v);
    uint32_t from = 0, to = s->len, used;
    while (from < to && is_space(s->d[from])) from++;
    while (to > from && is_space(s->d[to - 1])) to--;
    if (from == to) return 0;
    if (to - from > 2 && s->d[from] == '0') {
        const uint16_t c = s->d[from + 1] | 32;
        const int base = c == 'x' ? 16 : c == 'o' ? 8 : c == 'b' ? 2 : 0;
        if (base) {
            double value = 0;
            for (uint32_t i = from + 2; i < to; i++) {
                const uint16_t u = s->d[i], low = u | 32;
                const int digit = u >= '0' && u <= '9' ? u - '0' : low >= 'a' && low <= 'f' ? low - 'a' + 10 : 99;
                if (digit >= base) return NAN;
                value = value * base + digit;
            }
            return value;
        }
    }
    const double value = decimal_prefix(s->d + from, to - from, &used);
    return used == to - from ? value : NAN;
}

int32_t js_int_slow(double d) {
    if (!isfinite(d)) return 0;
    d = fmod(trunc(d), 4294967296.0);
    return (int32_t)(uint32_t)(int64_t)d;
}

bool js_truthy_slow(V v) { return js_truthy(v); }
bool js_strict_slow(V a, V b) { return is_str(a) && is_str(b) && str_equal(a, b); }

static bool is_reference(V v) { return is_obj(v) && !is_str(v); }

bool js_loose_slow(V a, V b) {
    if (is_nullish(a) || is_nullish(b)) return is_nullish(a) && is_nullish(b);
    if (is_reference(a) && is_reference(b)) return a == b;
    if (is_reference(a)) a = js_string(a);
    if (is_reference(b)) b = js_string(b);
    if (is_str(a) && is_str(b)) return str_equal(a, b);
    return js_num(a) == js_num(b);
}

int js_order_slow(V a, V b) {
    if (is_reference(a)) a = js_string(a);
    if (is_reference(b)) b = js_string(b);
    if (is_str(a) && is_str(b)) return str_compare(a, b);
    const double x = js_num(a), y = js_num(b);
    return x != x || y != y ? 2 : x < y ? -1 : x > y;
}

V js_add_slow(V a, V b) {
    if (is_obj(a) || is_obj(b)) return str_concat(js_string(a), js_string(b));
    return v_num(js_num(a) + js_num(b));
}

double js_mod_slow(double a, double b) { return fmod(a, b); }

// ---- records ----
const VTable rt_map_vtable = {.name = "_Map", .to_string = UNDEF};

static void cover_symbol(VTableIndex *index, uint32_t sym) {
    if (sym < index->cap) return;
    const uint32_t cap = sym + 64;
    index->slot = grow(index->slot, cap * sizeof(uint16_t));
    index->iface = grow(index->iface, cap * sizeof(uint16_t));
    memset(index->slot + index->cap, 0, (cap - index->cap) * sizeof(uint16_t));
    memset(index->iface + index->cap, 0, (cap - index->cap) * sizeof(uint16_t));
    index->cap = cap;
}

V rec_set_slow(Record *r, uint32_t sym, V v) {
    VTableIndex *index = r->vt->index;
    cover_symbol(index, sym);
    if (!index->slot[sym]) {
        if (index->used >= UINT16_MAX) rt_throw("class with too many fields");
        index->slot[sym] = (uint16_t)++index->used;
    }
    const uint32_t slot = index->slot[sym];
    if (slot > r->n) {
        const uint32_t n = slot + 4;
        V *f = grow(NULL, n * sizeof(V));
        memcpy(f, r->f, r->n * sizeof(V));
        for (uint32_t i = r->n; i < n; i++) f[i] = UNDEF;
        if (r->f != (V *)(r + 1)) free(r->f);
        rt_account(&r->h, (n - r->n) * sizeof(V));
        r->f = f;
        r->n = n;
    }
    return r->f[slot - 1] = v;
}

V px_pxtcore_mkClassInstance(V vt) {
    const VTable *table = rt_program.vtables[(uint32_t)as_num(vt)];
    const uint32_t used = table->index->used, planned = table->fields > 0 ? (uint32_t)table->fields : 0;
    const uint32_t n = used > planned ? used : planned;
    Record *r = rt_alloc(K_RECORD, sizeof(Record) + n * sizeof(V));
    r->vt = table;
    r->n = n;
    r->f = (V *)(r + 1);
    for (uint32_t i = 0; i < n; i++) r->f[i] = UNDEF;
    return v_obj(r);
}

// ---- scheduler ----
bool rt_probe;
bool rt_reset_requested;
double (*rt_clock)(void);
static double virtual_now;
static double start_time, last_yield;
int32_t rt_yield_steps = 1;
static Frame *current_frame;
static Resume current_resume;
static bool has_current_resume;
static uint32_t loop_lock, last_lock;
static unsigned loop_depth;
static Func top_function = {.h = {.kind = K_FUNC, .fixed = 1}, .name = "(top)"};

typedef struct Job { Task *task; V value; } Job;
static Job *jobs;
static uint32_t job_first, job_count, job_capacity;
typedef struct Thunk { Resume resume; V value; } Thunk;
static Thunk *thunks;
static uint32_t thunk_count, thunk_capacity;
typedef struct Timer { double at, created, period; uint32_t id; bool interval; Task *task; } Timer;
static Timer *timers;
static uint32_t timer_count, timer_capacity, next_timer = 1;
static bool during_tick;
static Task **active_tasks;
static uint32_t active_count, active_capacity;

double rt_now(void) { return rt_clock ? rt_clock() : virtual_now; }
double rt_start_time(void) { return start_time; }
Frame *rt_current_frame(void) { return current_frame; }

bool rt_in_function(const char *part) {
    return current_frame && is_kind(current_frame->fn, K_FUNC) && strstr(((Func *)as_obj(current_frame->fn))->name, part);
}

static unsigned pool_for(unsigned locals) {
    unsigned pool = 0;
    while (pool < FRAME_POOLS - 1 && (4u << pool) < locals) pool++;
    return pool;
}

Frame *rt_frame_new(unsigned locals) {
    const unsigned pool = pool_for(locals);
    const unsigned size = 4u << pool;
    Frame *f = frame_pool[pool];
    if (f) {
        frame_pool[pool] = f->next;
        fresh_bytes += f->h.bytes;
        f->h.kind = K_FRAME;
        f->h.mark = 0;
    } else {
        f = rt_alloc(K_FRAME, sizeof(Frame) + size * sizeof(V));
        f->h.pool = (uint8_t)pool;
        f->inline_locals = (uint16_t)size;
        f->loc = f->in;
    }
    f->nloc = f->inline_locals;
    f->parent = f->prev = f->next = NULL;
    f->handler = NULL;
    f->fn = f->caps = NULLV;
    f->retval = f->r0 = f->argL = UNDEF;
    f->pc = f->depth = 0;
    f->nargs = f->has_lambda_args = f->overwritten_pc = f->stage2 = f->waiting = f->has_thrown = 0;
    // The values from thrown to the last local lie side by side, a multiple of four.
    static const V none[4] = {UNDEF, UNDEF, UNDEF, UNDEF};
    _Static_assert(offsetof(Frame, in) == offsetof(Frame, thrown) + (4 + RT_ARGS) * sizeof(V) && RT_ARGS % 4 == 0, "frame values");
    char *values = (char *)f + offsetof(Frame, thrown);
    for (char *end = values + (4 + RT_ARGS + size) * sizeof(V); values < end; values += sizeof(none)) memcpy(values, none, sizeof(none));
    if (locals > size) rt_enter_slow(f, locals);
    return f;
}

void rt_frame_free(Frame *f) {
    fresh_bytes -= f->h.bytes < fresh_bytes ? f->h.bytes : fresh_bytes;
    put_frame(f);
}
void rt_stack_overflow(void) { rt_throw("Stack overflow"); }

V *rt_enter_slow(Frame *s, unsigned locals) {
    V *loc = grow(s->loc == s->in ? NULL : s->loc, locals * sizeof(V));
    if (s->loc == s->in) memcpy(loc, s->in, s->nloc * sizeof(V));
    for (unsigned i = s->nloc; i < locals; i++) loc[i] = UNDEF;
    s->loc = loc;
    s->nloc = (uint16_t)locals;
    return loc;
}

void rt_setup_lambda(Frame *f, V action, int shift) {
    if (shift) {
        for (int i = 1; i < shift; i++) f->a[i - 1] = f->a[i];
        f->a[shift - 1] = UNDEF;
        if (f->nargs >= shift) f->nargs = (uint8_t)(shift - 1);
    }
    if (is_kind(action, K_ACTION)) {
        f->fn = ((Action *)as_obj(action))->fn;
        f->caps = action;
    } else if (is_kind(action, K_FUNC) || is_kind(action, K_BOUND)) f->fn = action;
    else rt_throw("sim error: calling non-function");
}

Frame *rt_leave_accessor(Frame *s, V v) {
    if (!s->stage2) return rt_leave(s, v);
    Frame *n = rt_frame_new(0);
    n->depth = s->depth;
    n->parent = s->parent;
    for (int i = 1; i < s->nargs; i++) n->a[i - 1] = s->a[i];
    n->nargs = s->nargs ? (uint8_t)(s->nargs - 1) : 0;
    rt_setup_lambda(n, v, 0);
    rt_frame_free(s);
    return n;
}

static V bind_method(V self, V fn) {
    Bound *b = rt_alloc(K_BOUND, sizeof(Bound));
    b->arg0 = self;
    b->fn = fn;
    return v_obj(b);
}
V rt_bind(Frame *f) { return bind_method(f->a[0], f->fn); }

Frame *rt_property(Frame *s, V o, uint32_t sym, V key, int32_t pc) {
    if (s->depth > 100) rt_stack_overflow();
    if (!vt_has_iface(o)) {
        s->retval = px_pxtrt_mapGetByString(o, key);
        return NULL;
    }
    const V fn = vt_iface(o, sym);
    if (is_nullish(fn)) s->retval = rec_get(o, sym);
    else if (!fn_is_getter(fn)) s->retval = bind_method(o, fn);
    else {
        const Func *getter = (const Func *)as_obj(fn);
        if (!getter->read || rt_yield_steps < 1) { // the clock is due in the getter or on return
            Frame *f = as_frame(rt_mk(s, fn, getter->locals, 1));
            f->a[0] = o;
            s->pc = pc;
            return f;
        }
        s->retval = getter->read(o);
        rt_yield_steps -= 2;
    }
    return NULL;
}

// PXT yields by counting: a function's entry, each jump in it and each return to it is a step, every 102nd
// looks at the clock. A shortcut must leave the count where the calls it saves would have left it.
static bool count_steps(uint64_t n) {
    const uint64_t left = (uint64_t)(rt_yield_steps + 1);
    if (n > left && rt_now() - last_yield >= 20) return false; // the program yields within these steps
    rt_yield_steps = (int32_t)((left + 102 - n % 102) % 102) - 1;
    return true;
}

typedef struct Drawn { double z, id; V sprite; uint32_t z_steps, id_steps; } Drawn;
static bool plain_number(V o, uint32_t sym, double *number, uint32_t *steps) {
    const V fn = vt_iface(o, sym);
    V v;
    *steps = 0;
    if (is_nullish(fn)) v = rec_get(o, sym);
    else if (is_kind(fn, K_FUNC) && ((const Func *)as_obj(fn))->is_getter && ((const Func *)as_obj(fn))->read) {
        v = ((const Func *)as_obj(fn))->read(o);
        *steps = 2;
    } else return false;
    if (!is_num(v)) return false;
    *number = as_num(v);
    return isfinite(*number);
}

/**
 * Sorts sprites for drawing. PXT compares every pair, which takes most of a game's time once it has
 * hundreds of sprites. This is the same sort on numbers read once, with the steps PXT would count.
 * Returns false, and changes nothing, for any other array or comparison.
 */
bool rt_sort_draw_order(V array, V compare, uint32_t z, uint32_t id) {
    if (is_kind(compare, K_ACTION)) compare = ((const Action *)as_obj(compare))->fn;
    if (!is_kind(compare, K_FUNC) || !((const Func *)as_obj(compare))->draw_order || !is_kind(array, K_ARRAY)) return false;
    static Drawn *drawn;
    static uint32_t room;
    Array *a = as_arr(array);
    if (a->len > room) drawn = grow(drawn, (room = a->len * 2) * sizeof(Drawn));
    for (uint32_t i = 0; i < a->len; i++) {
        Drawn *d = drawn + i;
        d->sprite = a->d[i];
        if (!is_kind(d->sprite, K_RECORD) || !plain_number(d->sprite, z, &d->z, &d->z_steps) ||
            !plain_number(d->sprite, id, &d->id, &d->id_steps)) return false;
    }
    uint64_t steps = a->len ? 3 : 2;
    for (uint32_t i = 0; i + 1 < a->len; i++) {
        for (uint32_t j = i + 1; j < a->len; j++) {
            const Drawn x = drawn[i], y = drawn[j];
            const bool level = x.z == y.z;
            steps += 5 + x.z_steps + y.z_steps + (level ? x.id_steps + y.id_steps : 0);
            if (level ? x.id > y.id : x.z > y.z) {
                drawn[i] = y;
                drawn[j] = x;
                steps++;
            }
        }
        steps += 2;
    }
    if (!count_steps(steps)) return false;
    for (uint32_t i = 0; i < a->len; i++) a->d[i] = drawn[i].sprite;
    return true;
}

Task *task_new(TaskFn run) {
    Task *t = rt_alloc(K_TASK, sizeof(Task));
    t->run = run;
    t->a = t->b = t->c = UNDEF;
    return t;
}

void rt_next_tick(Task *t, V value) {
    if (job_count == job_capacity) {
        const uint32_t cap = job_capacity ? job_capacity * 2 : 64;
        Job *d = grow(NULL, cap * sizeof(Job));
        for (uint32_t i = 0; i < job_count; i++) d[i] = jobs[(job_first + i) % job_capacity];
        free(jobs);
        jobs = d;
        job_first = 0;
        job_capacity = cap;
    }
    jobs[(job_first + job_count++) % job_capacity] = (Job){t, value};
}

static void run_task(Task *t, V value) {
    if (active_count == active_capacity) {
        active_capacity = active_capacity ? active_capacity * 2 : 16;
        active_tasks = grow(active_tasks, active_capacity * sizeof(*active_tasks));
    }
    active_tasks[active_count++] = t;
    t->run(t, value);
    active_count--;
}

void rt_run_jobs(void) {
    while (job_count) {
        const Job job = jobs[job_first];
        job_first = (job_first + 1) % job_capacity;
        job_count--;
        run_task(job.task, job.value);
    }
}

Promise *promise_new(void) {
    Promise *p = rt_alloc(K_PROMISE, sizeof(Promise));
    p->value = UNDEF;
    return p;
}

void promise_resolve(Promise *p, V value) {
    if (p->done) return;
    p->done = true;
    p->value = value;
    for (uint32_t i = 0; i < p->n; i++) rt_next_tick(p->waiting[i], value);
    p->n = 0;
}

void promise_then(Promise *p, Task *t) {
    if (p->done) { rt_next_tick(t, p->value); return; }
    if (p->n == p->cap) {
        p->cap = p->cap ? p->cap * 2 : 2;
        p->waiting = grow(p->waiting, p->cap * sizeof(*p->waiting));
    }
    p->waiting[p->n++] = t;
}

static void adopt_step(Task *t, V value) {
    if (!t->state++) promise_then((Promise *)as_obj(t->b), t);
    else promise_resolve((Promise *)as_obj(t->a), value);
}

void promise_adopt(Promise *p, Promise *inner) {
    Task *t = task_new(adopt_step);
    t->a = v_obj(p);
    t->b = v_obj(inner);
    rt_next_tick(t, UNDEF);
}

static Promise *resolved_promise(void) {
    Promise *p = promise_new();
    p->done = true;
    return p;
}

uint32_t rt_set_timer(Task *t, double delay, bool interval) {
    if (!isfinite(delay)) delay = 0;
    if (delay > 2147483647) delay = 1;
    if (delay < 0) delay = 0;
    if (timer_count == timer_capacity) {
        timer_capacity = timer_capacity ? timer_capacity * 2 : 32;
        timers = grow(timers, timer_capacity * sizeof(*timers));
    }
    const double now = rt_now();
    timers[timer_count++] = (Timer){ceil(now + (delay != 0 ? delay : during_tick ? 1 : 0)), now, delay, next_timer, interval, t};
    return next_timer++;
}

void rt_clear_timer(uint32_t id) {
    for (uint32_t i = 0; i < timer_count; i++) {
        if (timers[i].id != id) continue;
        timers[i] = timers[--timer_count];
        return;
    }
}

static uint32_t next_due(double limit) {
    uint32_t best = UINT32_MAX;
    for (uint32_t i = 0; i < timer_count; i++) {
        const Timer *t = &timers[i];
        if (t->at > limit) continue;
        if (best == UINT32_MAX) { best = i; continue; }
        const Timer *b = &timers[best];
        if (t->at != b->at ? t->at < b->at : t->created != b->created ? t->created < b->created : t->id < b->id) best = i;
    }
    return best;
}

double rt_next_timer(void) {
    double at = INFINITY;
    for (uint32_t i = 0; i < timer_count; i++) if (timers[i].at < at) at = timers[i].at;
    return at;
}

void rt_run_until(double time) {
    const double limit = ceil(time);
    rt_run_jobs();
    for (;;) {
        const uint32_t i = next_due(limit);
        if (i == UINT32_MAX) break;
        Task *t = timers[i].task;
        if (timers[i].at > virtual_now) virtual_now = timers[i].at;
        if (timers[i].interval) timers[i].at += timers[i].period > 0 ? timers[i].period : 1;
        else timers[i] = timers[--timer_count];
        during_tick = true;
        run_task(t, UNDEF);
        rt_run_jobs(); // what the timer resolved still belongs to its tick
        during_tick = false;
    }
    if (virtual_now < limit) virtual_now = limit;
}

static void loop(Frame *e);

static void flush_thunks(void) {
    while (thunk_count && !loop_lock) {
        const Thunk first = thunks[0];
        memmove(thunks, thunks + 1, --thunk_count * sizeof(*thunks));
        rt_resume(first.resume, first.value);
    }
}

static Resume build_resume(Frame *s, int32_t pc) {
    if (has_current_resume) rt_throw("sim error: already has resume");
    s->pc = pc;
    s->waiting++;
    return (Resume){s, pc, rt_now()};
}

void rt_setup_resume(Frame *s, int32_t pc) {
    current_resume = build_resume(s, pc);
    has_current_resume = true;
}

void rt_check_resume(void) { if (has_current_resume) rt_throw("sim error: getResume() not called"); }

Resume rt_get_resume(void) {
    if (!has_current_resume) rt_throw("sim error: noresume");
    has_current_resume = false;
    return current_resume;
}

void rt_drop_resume(Resume resume) { (void)resume; }

static void start_frame(Task *t, V value) {
    (void)value;
    Frame *n = as_frame(t->a);
    loop_lock = 0;
    n->depth = n->parent->depth + 1;
    if (n->depth > 100) rt_stack_overflow();
    loop(n);
    flush_thunks();
}

void rt_resume(Resume resume, V value) {
    if (loop_lock) {
        if (thunk_count == thunk_capacity) {
            thunk_capacity = thunk_capacity ? thunk_capacity * 2 : 16;
            thunks = grow(thunks, thunk_capacity * sizeof(*thunks));
        }
        thunks[thunk_count++] = (Thunk){resume, value};
        return;
    }
    const double now = rt_now();
    if (now - resume.built > 3) last_yield = now;
    if (is_kind(value, K_WRAP)) {
        const Wrap *w = (const Wrap *)as_obj(value);
        Frame *n = rt_frame_new(is_kind(w->fn, K_FUNC) ? ((const Func *)as_obj(w->fn))->locals : 0);
        n->parent = resume.frame;
        n->fn = w->fn;
        n->caps = w->caps;
        n->has_lambda_args = 1;
        memcpy(n->la, w->args, sizeof(n->la));
        n->waiting = 1;
        resume.frame->waiting--;
        loop_lock = ++last_lock;
        Task *t = task_new(start_frame);
        t->a = v_obj(n);
        rt_next_tick(t, UNDEF);
        return;
    }
    resume.frame->retval = value;
    // An event raised by a running fiber can continue another one inside that call.
    const unsigned held = loop_depth ? 1 : 0;
    collector_held += held;
    loop(resume.frame);
    collector_held -= held;
}

/** The running frame has nothing left to do but return, so its values need no protection. */
static void resume_in_place(Resume resume, V value) {
    const unsigned depth = loop_depth;
    loop_depth = 0;
    rt_resume(resume, value);
    loop_depth = depth;
}

static Frame *call(Frame *f) {
    V fn = f->fn;
    while (is_kind(fn, K_BOUND)) {
        const Bound *b = (const Bound *)as_obj(fn);
        if (f->nargs >= RT_ARGS) rt_throw("bound call with too many arguments");
        for (int i = f->nargs; i > 0; i--) f->a[i] = f->a[i - 1];
        if (!f->nargs) f->nargs = 1;
        else f->nargs++;
        f->a[0] = b->arg0;
        fn = b->fn;
    }
    if (is_kind(fn, K_FUNC)) return ((const Func *)as_obj(fn))->run(f);
    if (is_kind(fn, K_PROMISE)) { // a fiber's first frame
        promise_resolve((Promise *)as_obj(fn), f->retval);
        return NULL;
    }
    rt_throw("e.fn is not a function");
}

static void scheduled_loop(Task *t, V value);

/** Locks every fiber until s runs again. */
static Task *schedule_loop(Frame *s) {
    s->waiting++;
    loop_lock = ++last_lock;
    Task *t = task_new(scheduled_loop);
    t->a = v_obj(s);
    return t;
}

// A caught exception leaves the innermost loop() here.
static jmp_buf *loop_exit;

// Apart from loop(), so that no local variable is live across setjmp.
__attribute__((noinline)) static void run_frames(Frame *e) {
    while (e) {
        current_frame = e;
        e->overwritten_pc = 0;
        e = call(e);
        if (current_frame->overwritten_pc) e = current_frame;
        if (e) collect_if_due(e, UNDEF);
    }
}

static void loop(Frame *e) {
    if (loop_lock) rt_throw("sim: check failed");
    if (!e->waiting) rt_throw("frame cannot be removed!");
    e->waiting--;
    loop_depth++;
    jmp_buf caught, *const outer = loop_exit;
    loop_exit = &caught;
    if (setjmp(caught)) {
        loop_exit = outer;
        loop_depth--;
        rt_next_tick(schedule_loop(current_frame), UNDEF);
        return;
    }
    run_frames(e);
    loop_exit = outer;
    loop_depth--;
}

static void scheduled_loop(Task *t, V value) {
    (void)value;
    loop_lock = 0;
    loop(as_frame(t->a));
    flush_thunks();
}

bool rt_yield_slow(Frame *s, int32_t pc, V r0) {
    rt_yield_steps = 100;
    collect_if_due(s, r0);
    const double now = rt_now();
    if (now - last_yield < 20) return false;
    last_yield = now;
    s->pc = pc;
    s->r0 = r0;
    rt_set_timer(schedule_loop(s), 5, false);
    return true;
}

static void start_fiber(Task *t, V value) {
    (void)value;
    Frame *top = rt_frame_new(0);
    top->fn = t->b;
    rt_setup_resume(top, 0);
    rt_resume(rt_get_resume(), t->a);
}

Promise *rt_run_fiber(V action, V a, V b, V c) {
    Promise *p = promise_new();
    Wrap *w = rt_alloc(K_WRAP, sizeof(Wrap));
    const bool is_action = is_kind(action, K_ACTION);
    w->fn = is_action ? ((Action *)as_obj(action))->fn : action;
    w->caps = is_action ? action : NULLV;
    w->args[0] = a;
    w->args[1] = b;
    w->args[2] = c;
    Task *t = task_new(start_fiber);
    t->a = v_obj(w);
    t->b = v_obj(p);
    rt_next_tick(t, UNDEF);
    return p;
}

static void resume_with(Task *t, V value) { rt_resume(t->resume, value); }

void rt_resume_after(Frame *s, int32_t pc, V promise) {
    Task *t = task_new(resume_with);
    t->resume = build_resume(s, pc);
    t->has_resume = true;
    promise_then((Promise *)as_obj(promise), t);
}

// ---- event bus ----
typedef struct Handler { V action; double flags; uint32_t busy; } Handler;
typedef struct EventQueue {
    Host h;
    bool back, lock;
    double id, event;
    V events;               // array
    Handler **handlers;
    uint32_t handler_count;
    Resume *awaiters;
    uint32_t awaiter_count;
    struct { V action; double flags; bool add; } *log;
    uint32_t log_count;
} EventQueue;
static EventQueue **queues;
static uint32_t queue_count;
static double next_notify_event = 1024;
static uint32_t idle_timer;

double rt_next_notify_event(void) { return next_notify_event++; }

static void scan_queue(Host *host) {
    EventQueue *q = (EventQueue *)host;
    rt_mark(q->events);
    for (uint32_t i = 0; i < q->handler_count; i++) rt_mark(q->handlers[i]->action);
    for (uint32_t i = 0; i < q->awaiter_count; i++) rt_mark_obj((Obj *)q->awaiters[i].frame);
    for (uint32_t i = 0; i < q->log_count; i++) rt_mark(q->log[i].action);
}

static void mark_scheduler(void) {
    rt_mark_obj((Obj *)current_frame);
    if (has_current_resume) rt_mark_obj((Obj *)current_resume.frame);
    for (uint32_t i = 0; i < job_count; i++) {
        rt_mark_obj((Obj *)jobs[(job_first + i) % job_capacity].task);
        rt_mark(jobs[(job_first + i) % job_capacity].value);
    }
    for (uint32_t i = 0; i < thunk_count; i++) {
        rt_mark_obj((Obj *)thunks[i].resume.frame);
        rt_mark(thunks[i].value);
    }
    for (uint32_t i = 0; i < timer_count; i++) rt_mark_obj((Obj *)timers[i].task);
    for (uint32_t i = 0; i < active_count; i++) rt_mark_obj((Obj *)active_tasks[i]);
    for (uint32_t i = 0; i < queue_count; i++) rt_mark_obj((Obj *)queues[i]);
}

static EventQueue *find_queue(double id, double event, bool back, bool create) {
    for (uint32_t i = 0; i < queue_count; i++)
        if (queues[i]->id == id && queues[i]->event == event && queues[i]->back == back) return queues[i];
    if (!create) return NULL;
    EventQueue *q = rt_alloc(K_HOST, sizeof(EventQueue));
    q->h.type = "EventQueue";
    q->h.scan = scan_queue;
    q->id = id;
    q->event = event;
    q->back = back;
    q->events = arr_new(0);
    queues = grow(queues, (queue_count + 1) * sizeof(*queues));
    return queues[queue_count++] = q;
}

static void set_handler(EventQueue *q, V action, double flags, bool add) {
    if (q->lock) {
        q->log = grow(q->log, (q->log_count + 1) * sizeof(*q->log));
        q->log[q->log_count].action = action;
        q->log[q->log_count].flags = flags;
        q->log[q->log_count++].add = add;
        return;
    }
    if (add) for (uint32_t i = 0; i < q->handler_count; i++) if (q->handlers[i]->action == action) return;
    if (!add) q->handler_count = 0; // a handler still running keeps its record
    q->handlers = grow(q->handlers, (q->handler_count + 1) * sizeof(*q->handlers));
    Handler *h = grow(NULL, sizeof(*h));
    *h = (Handler){action, flags, 0};
    q->handlers[q->handler_count++] = h;
}

static void handler_done(Task *t, V value) {
    (void)value;
    ((Handler *)(uintptr_t)(t->a & V_POINTER))->busy--;
    promise_resolve((Promise *)as_obj(t->b), UNDEF);
}

static Promise *handler_fiber(Handler *h, V value) {
    Promise *done = promise_new();
    h->busy++;
    Task *t = task_new(handler_done);
    t->a = (V)(uintptr_t)h; // a small number to the collector
    t->b = v_obj(done);
    promise_then(rt_run_fiber(h->action, value, UNDEF, UNDEF), t);
    return done;
}

static Promise *run_handler(Handler *h, V value) {
    const double flags = h->flags != 0 && h->flags == h->flags ? h->flags : 16;
    if (flags == 192) rt_throw("MESSAGE_BUS_LISTENER_IMMEDIATE is not supported!");
    if (flags != 16) {
        if (!(flags == 32 && h->busy)) handler_fiber(h, value);
        return resolved_promise();
    }
    Promise *outer = promise_new();
    promise_adopt(outer, handler_fiber(h, value));
    return outer;
}

static Promise *poke(EventQueue *q);

static void poke_step(Task *t, V value) {
    (void)value;
    EventQueue *q = (EventQueue *)as_obj(t->a);
    const Array *events = as_arr(t->b);
    while ((uint32_t)t->i < events->len) {
        if ((uint32_t)t->state < q->handler_count) {
            promise_then(run_handler(q->handlers[t->state++], events->d[t->i]), t);
            return;
        }
        t->i++;
        t->state = 0;
    }
    Promise *done = (Promise *)as_obj(t->c);
    if (as_arr(q->events)->len) {
        promise_adopt(done, poke(q));
        return;
    }
    q->lock = false;
    const uint32_t count = q->log_count;
    for (uint32_t i = 0; i < count; i++) set_handler(q, q->log[i].action, q->log[i].flags, q->log[i].add);
    q->log_count = 0;
    promise_resolve(done, UNDEF);
}

static Promise *poke(EventQueue *q) {
    Promise *done = promise_new();
    Task *t = task_new(poke_step);
    q->lock = true;
    t->a = v_obj(q);
    t->b = q->events;
    t->c = v_obj(done);
    q->events = arr_new(0);
    poke_step(t, UNDEF);
    return done;
}

static Promise *push_event(EventQueue *q, V value) {
    if (q->awaiter_count) {
        Resume *awaiters = q->awaiters;
        const uint32_t count = q->awaiter_count;
        q->awaiters = NULL;
        q->awaiter_count = 0;
        for (uint32_t i = 0; i < count; i++) {
            // Those not continued yet stay reachable through a thunk-free root.
            for (uint32_t k = i; k < count; k++) awaiters[k].frame->h.fixed = 1;
            awaiters[i].frame->h.fixed = 0;
            rt_resume(awaiters[i], UNDEF);
            for (uint32_t k = i + 1; k < count; k++) awaiters[k].frame->h.fixed = 0;
        }
        free(awaiters);
    }
    if (!q->handler_count || as_arr(q->events)->len > 5) return resolved_promise();
    arr_push(q->events, value);
    return q->lock ? resolved_promise() : poke(q);
}

static void series_step(Task *t, V value) {
    (void)value;
    const Array *list = as_arr(t->a);
    if ((uint32_t)t->i >= list->len) return;
    const V q = list->d[t->i++];
    promise_then(q == UNDEF ? resolved_promise() : push_event((EventQueue *)as_obj(q), t->b), t);
}

static void bus_queue(double id, double event, V value) {
    const V list = arr_new(8);
    for (int back = 1; back >= 0; back--) {
        const double wanted[4][2] = {{0, 0}, {0, event}, {id, 0}, {id, event}};
        const bool use[4] = {true, event != 0, id != 0, id != 0 && event != 0};
        for (int i = 0; i < 4; i++) {
            if (!use[i]) continue;
            EventQueue *q = find_queue(wanted[i][0], wanted[i][1], back, false);
            arr_push(list, q ? v_obj(q) : UNDEF);
        }
    }
    Task *t = task_new(series_step);
    t->a = list;
    t->b = value;
    run_task(t, UNDEF);
}

void rt_event(V id, V event, V value) { bus_queue(js_num(id), js_num(event), value); }

static void idle_tick(Task *t, V value) {
    (void)t; (void)value;
    bus_queue(15, 2, NULLV);
}

static void bus_listen(V id, V event, V action, V flags) {
    if (js_num(id) == 15 && js_num(event) == 2 && !idle_timer) idle_timer = rt_set_timer(task_new(idle_tick), 20, true);
    set_handler(find_queue(js_num(id), js_num(event), false, true), action, is_num(flags) ? as_num(flags) : 0, false);
}

void rt_button(int key, bool down, int player) {
    const V id = v_int(down ? 2051 : 2050);
    rt_event(id, v_int(key + 7 * player), NULLV);
    if (!player) rt_event(id, v_int(0), NULLV);
    rt_run_jobs();
}

// ---- start ----
static uint32_t random_state = 1;
static double seed_value;

static double draw(uint32_t *state) {
    uint32_t t = *state += UINT32_C(0x6d2b79f5);
    t = (t ^ (t >> 15)) * (t | 1u);
    t ^= t + (t ^ (t >> 7)) * (t | 61u);
    return (t ^ (t >> 14)) / 4294967296.0;
}

double rt_random(void) { return rt_in_function("FastRandom_constructor") ? seed_value : draw(&random_state); }

static uint32_t palette[256] = {0x000000, 0xffffff}, palette_mask = 1;
static V last_image = UNDEF;
static uint32_t blank_screen[160 * 120];
uint32_t *rt_screen = blank_screen;
int32_t rt_screen_width = 160, rt_screen_height = 120;
bool rt_screen_shown;
static void default_keymap(void);

static Frame *top_run(Frame *s) { (void)s; return NULL; }

void rt_start(uint32_t seed) {
    top_function.run = top_run;
    random_state = seed;
    uint32_t other = seed ^ UINT32_C(0x85ebca6b);
    seed_value = draw(&other);
    virtual_now = 16;
    last_yield = rt_now();
    start_time = rt_now();
    for (uint32_t i = 0; i < rt_program.global_count; i++) rt_program.globals[i] = UNDEF;
    for (uint32_t i = 0; i < rt_program.symbol_count; i++) rt_symbol(str_c(rt_program.symbols[i]), true);
    for (uint32_t i = 0; i < rt_program.vtable_count; i++) {
        VTable *vt = rt_program.vtables[i];
        vt->index = calloc(1, sizeof(VTableIndex));
        if (!vt->index) rt_throw("out of memory");
        if (symbol_count) cover_symbol(vt->index, symbol_count - 1);
        for (uint32_t k = 0; k < vt->iface_count; k++) vt->index->iface[vt->iface[k].sym] = (uint16_t)(k + 1);
    }
    rt_add_root(&last_image);
    default_keymap();
    images_init();
    media_init();
    Frame *top = rt_frame_new(0), *main = rt_frame_new(0);
    top->fn = v_obj(&top_function);
    main->parent = top;
    main->fn = rt_program.main;
    main->depth = 1;
    main->waiting = 1;
    loop(main);
    rt_run_jobs();
}

// ---- numops, Boolean_, Array_ ----
V px_numops_toString(V v) { return js_string(v); }
V px_Boolean__toString(V v) { return str_c(js_truthy(v) ? "true" : "false"); }

static Array *array(V v) {
    if (!is_kind(v, K_ARRAY)) rt_failed_cast(v, "Array");
    return as_arr(v);
}

/** The item number for an array index, or -1 for a key that is an ordinary property. */
static int64_t array_index(V i) {
    double d;
    if (is_num(i)) d = as_num(i);
    else if (is_str(i)) {
        d = js_to_number_slow(i);
        if (!str_equal(js_number_string(d), i)) return -1;
    } else return -1;
    return d >= 0 && d < 4294967295.0 && d == trunc(d) ? (int64_t)d : -1;
}

static double integer_or(V v, double fallback) { // ToIntegerOrInfinity
    if (v == UNDEF) return fallback;
    const double d = js_num(v);
    return d != d ? 0 : trunc(d) + 0.0;
}

static uint32_t relative_index(double d, uint32_t len) {
    if (d < 0) d += len;
    return d < 0 ? 0 : d > len ? len : (uint32_t)d;
}

static void array_resize(Array *a, uint32_t len) {
    arr_reserve(a, len);
    for (uint32_t i = a->len; i < len; i++) a->d[i] = UNDEF;
    a->len = len;
}

static V array_remove(Array *a, uint32_t i) {
    const V v = a->d[i];
    memmove(a->d + i, a->d + i + 1, (a->len - i - 1) * sizeof(V));
    a->len--;
    return v;
}

V px_Array__mk(void) { return arr_new(0); }
V px_Array__isArray(V v) { return v_bool(is_kind(v, K_ARRAY)); }
V px_Array__setLength(V v, V n) {
    Array *a = array(v);
    const double d = js_num(n);
    if (!(d >= 0 && d < 4294967296.0 && d == trunc(d))) rt_throw("Invalid array length");
    if (d > (1u << 26)) rt_throw("array of %.0f items", d);
    array_resize(a, (uint32_t)d);
    return UNDEF;
}
// The program can call this, but the simulator has no such function.
V px_Array__length_set(V a, V n) { (void)a; (void)n; rt_throw("TypeError: pxsim_Array_.length_set is not a function"); }
V px_Array__push(V a, V v) { array(a); arr_push(a, v); return UNDEF; }
V px_Array__pop(V v) { Array *a = array(v); return a->len ? a->d[--a->len] : UNDEF; }
bool js_truthy_call(V v) { return js_truthy(v); }
V rec_get_call(V o, uint32_t sym) { return rec_get(o, sym); }
bool arr_has_call(V a, V i) { return arr_has(a, i); }
V px_Array__getAt_call(V a, V i) { return arr_get(a, i); }
V arr_get_slow(V v, V i) {
    const Array *a = array(v);
    const int64_t n = array_index(i);
    if (n >= 0) return n < a->len ? a->d[n] : UNDEF;
    if (is_str(i) && str_equal(i, str_c("length"))) return v_int(a->len);
    return a->extra == UNDEF ? UNDEF : map_get(a->extra, js_string(i));
}
V arr_set_slow(V v, V i, V item) {
    Array *a = array(v);
    const int64_t n = array_index(i);
    if (n < 0) {
        if (a->extra == UNDEF) a->extra = px_pxtrt_mkMap();
        map_set(a->extra, js_string(i), item);
        return UNDEF;
    }
    if (n >= a->len) {
        if (n >= 1 << 26) rt_throw("array of %" PRId64 " items", n + 1);
        array_resize(a, (uint32_t)n + 1);
    }
    a->d[n] = item;
    return UNDEF;
}
V px_Array__removeAt(V v, V i) {
    Array *a = array(v);
    const double d = js_num(i);
    return d >= 0 && d < a->len ? array_remove(a, (uint32_t)d) : UNDEF;
}
V px_Array__insertAt(V v, V i, V item) {
    Array *a = array(v);
    const uint32_t at = relative_index(integer_or(i, 0), a->len);
    arr_reserve(a, a->len + 1);
    memmove(a->d + at + 1, a->d + at, (a->len - at) * sizeof(V));
    a->d[at] = item;
    a->len++;
    return UNDEF;
}
static int64_t array_find(const Array *a, V v, V start) {
    uint32_t i = relative_index(integer_or(start, 0), a->len);
    if (is_num(v) || is_str(v)) {
        for (; i < a->len; i++) if (js_strict(a->d[i], v)) return i;
    } else for (; i < a->len; i++) if (a->d[i] == v) return i;
    return -1;
}
V px_Array__indexOf(V a, V v, V start) { return v_int(array_find(array(a), v, start)); }
V px_Array__removeElement(V v, V item) {
    Array *a = array(v);
    const int64_t i = array_find(a, item, v_int(0));
    if (i < 0) return v_int(0);
    array_remove(a, (uint32_t)i);
    return v_int(1);
}

// ---- pxtrt ----
static void map_owner(V m, V k) {
    if (js_truthy(m)) return;
    char *key = str_to_utf8(js_string(k), NULL);
    rt_no_property(m, key);
}
V px_pxtrt_mapGetByString(V m, V k) {
    map_owner(m, k);
    k = js_string(k);
    if (is_kind(m, K_RECORD)) {
        const uint32_t sym = rt_symbol(k, false);
        return sym == UINT32_MAX ? UNDEF : rec_get(m, sym);
    }
    if (!is_kind(m, K_MAP)) rt_throw("t.findIdx is not a function");
    return map_get(m, k);
}
V px_pxtrt_mapGetGeneric(V m, V k) { return px_pxtrt_mapGetByString(m, k); }
V px_pxtrt_mapSetByString(V m, V k, V v) {
    map_owner(m, k);
    k = js_string(k);
    if (is_kind(m, K_RECORD)) rec_set(m, rt_symbol(k, true), v);
    else if (is_kind(m, K_MAP)) map_set(m, k, v);
    else rt_throw("t.findIdx is not a function");
    return UNDEF;
}
V px_pxtrt_mapSetGeneric(V m, V k, V v) { return px_pxtrt_mapSetByString(m, k, v); }
V px_pxtrt_mapDeleteByString(V m, V k) {
    if (is_nullish(m)) rt_throw("TypeError: Cannot convert undefined or null to object");
    if (!is_kind(m, K_MAP)) rt_failed_cast(m, "object");
    Map *map = (Map *)as_obj(m);
    const uint32_t i = map_find(map, js_string(k));
    if (i != UINT32_MAX) memmove(map->d + i, map->d + i + 1, (--map->len - i) * sizeof(Entry));
    return TRUEV;
}
V px_pxtrt_mkMap(void) { return v_obj(rt_alloc(K_MAP, sizeof(Map))); }
V px_pxtrt_keysOf(V m) {
    if (is_nullish(m)) rt_throw("TypeError: Cannot convert undefined or null to object");
    const V out = arr_new(0);
    if (is_kind(m, K_MAP)) {
        const Map *map = (const Map *)as_obj(m);
        for (uint32_t i = 0; i < map->len; i++) arr_push(out, map->d[i].key);
    }
    return out;
}
static Local *local(V v, const char *what) {
    if (!is_kind(v, K_LOCAL)) rt_no_property(is_nullish(v) ? v : UNDEF, what);
    return (Local *)as_obj(v);
}
V px_pxtrt_ldlocRef(V l) { return local(l, "v")->v; }
V px_pxtrt_stlocRef(V l, V v) { local(l, "v")->v = v; return UNDEF; }
V px_pxtrt_mklocRef(void) {
    Local *l = rt_alloc(K_LOCAL, sizeof(Local));
    l->v = UNDEF;
    return v_obj(l);
}
V px_pxtrt_stclo(V action, V index, V v) {
    Action *a = (Action *)as_obj(action);
    const uint32_t i = (uint32_t)as_num(index);
    if (!is_kind(action, K_ACTION) || i >= a->n) rt_throw("sim: check failed");
    a->caps[i] = v;
    return action;
}
V px_pxtrt_panic(V code) { rt_throw("PANIC! Code %g", js_num(code)); }
V px_pxtrt_nullFix(V v) { return is_nullish(v) || v == FALSEV ? v_int(0) : v == TRUEV ? v_int(1) : v; }

// ---- pxtcore ----
V px_pxtcore_mkAction(V caps, V fn) {
    const uint32_t n = (uint32_t)as_num(caps);
    Action *a = rt_alloc(K_ACTION, sizeof(Action) + n * sizeof(V));
    a->fn = fn;
    a->n = n;
    for (uint32_t i = 0; i < n; i++) a->caps[i] = NULLV;
    return v_obj(a);
}
V px_pxtcore_switch_eq(V a, V b) { return v_bool(js_loose(a, b)); }
V px_pxtcore_typeOf(V v) {
    if (v == UNDEF) return str_c("undefined");
    if (is_num(v)) return str_c("number");
    if (v == TRUEV || v == FALSEV) return str_c("boolean");
    if (is_str(v)) return str_c("string");
    return str_c(is_kind(v, K_FUNC) || is_kind(v, K_BOUND) ? "function" : "object");
}
V px_pxtcore_getConfig(V key, V fallback) {
    const double id = js_num(key);
    for (uint32_t i = 0; i < rt_program.config_count; i++)
        if (rt_program.config_keys[i] == id) return v_num(rt_program.config_values[i]);
    // Pins that every simulator board has.
    if (id == trunc(id) && ((id >= 100 && id < 132) || (id >= 150 && id < 182) || (id >= 300 && id < 332) ||
        (id >= 350 && id < 382) || (id >= 400 && id < 420))) return key;
    return fallback;
}
static Try *current_try(void) {
    for (const Frame *f = current_frame; f; f = f->parent) if (f->handler) return f->handler;
    return NULL;
}
V px_pxtcore_beginTry(V pc) {
    Try *t = rt_alloc(K_TRY, sizeof(Try));
    t->parent = current_try();
    t->frame = current_frame;
    t->pc = js_int(pc);
    current_frame->handler = t;
    return UNDEF;
}
V px_pxtcore_endTry(void) {
    if (!current_frame->handler) rt_no_property(NULLV, "parent");
    current_frame->handler = current_frame->handler->parent;
    return UNDEF;
}
V px_pxtcore_throwValue(V v) {
    const Try *t = current_try();
    if (!t) {
        char *text = str_to_utf8(js_string(v), NULL);
        rt_throw("unhandled exception: %s", text);
    }
    Frame *f = current_frame = t->frame;
    f->pc = t->pc;
    f->handler = t->parent;
    f->thrown = v;
    f->has_thrown = 1;
    longjmp(*loop_exit, 1);
}
V px_pxtcore_getThrownValue(void) {
    if (!current_frame->has_thrown) rt_throw("sim: check failed");
    current_frame->has_thrown = 0;
    return current_frame->thrown;
}
V px_pxtcore_endFinally(void) {
    return current_frame->has_thrown ? px_pxtcore_throwValue(px_pxtcore_getThrownValue()) : UNDEF;
}
V px_pxtcore_seedAddRandom(V v) { (void)v; return UNDEF; }
V px_pxtcore_deepSleep(void) { return UNDEF; }
V px_pxtcore_programName(void) { return str_c(rt_program.title); }
V px_pxtcore_programHash(void) { return v_int(0); }
V px_pxtcore_programSize(void) { return v_int(0); }
V px_pxtcore_ramSize(void) { return px_control__ramSize(); }
V px_pxtcore_dumpPerfCounters(void) { return UNDEF; }
V px_pxtcore_updateScreen(V image) {
    if (!js_truthy(image)) image = last_image;
    if (!js_truthy(image)) return UNDEF;
    if (!is_kind(image, K_IMAGE)) rt_failed_cast(image, "Image");
    const Image *m = as_img(image);
    if (!js_truthy(last_image) && (m->w != 160 || m->h_ != 120)) {
        if (m->w <= 0 || m->h_ <= 0) rt_unsupported("an empty screen");
        rt_screen = calloc((size_t)m->w * (size_t)m->h_, sizeof(*rt_screen));
        if (!rt_screen) rt_throw("Out of memory");
        rt_screen_width = m->w;
        rt_screen_height = m->h_;
    }
    if (m->w != rt_screen_width || m->h_ != rt_screen_height) rt_throw("wrong size");
    last_image = image;
    rt_screen_shown = true;
    for (uint32_t i = 0; i < (uint32_t)m->w * (uint32_t)m->h_; i++) rt_screen[i] = palette[m->d[i] & palette_mask];
    return UNDEF;
}
V px_pxtcore_setPalette(V buffer) {
    if (!is_kind(buffer, K_BUFFER)) rt_no_property(is_nullish(buffer) ? buffer : UNDEF, "data");
    const Buffer *b = as_buf(buffer);
    if (b->len != 48) px_pxtrt_panic(v_int(911));
    for (uint32_t i = 0; i < 16; i++)
        palette[i] = (uint32_t)b->d[3 * i] << 16 | (uint32_t)b->d[3 * i + 1] << 8 | b->d[3 * i + 2];
    palette_mask = 15;
    return UNDEF;
}
V px_pxtcore_updateStats(V text) { (void)text; return UNDEF; }
V px_pxtcore_setScreenBrightness(V level) { (void)level; return UNDEF; }
V px_pxtcore_setupScreenStatusBar(V height) { (void)height; return UNDEF; }
V px_pxtcore_updateScreenStatusBar(V image) { (void)image; return UNDEF; }
V px_pxtcore_pressureLevelByButtonId(V button, V codal) {
    (void)button; (void)codal;
    rt_throw("pxsim.pxtcore.pressureLevelByButtonId is not a function");
}
V px_pxtcore_sendMessage(V channel, V text, V parent) { (void)channel; (void)text; (void)parent; return UNDEF; }
V px_pxtcore_peekMessageChannel(void) { return UNDEF; }
V px_pxtcore_readMessageData(void) { return UNDEF; }
V px_pxtcore_registerWithDal(V id, V event, V action, V mode) { bus_listen(id, event, action, mode); return UNDEF; }
V px_pxtcore_toInt(V v) { return v_int(js_int(v)); }
V px_pxtcore_toUInt(V v) { return v_int(js_uint(v)); }
V px_pxtcore_toDouble(V v) { return v; }
V px_pxtcore_toFloat(V v) { return v; }
V px_pxtcore_fromInt(V v) { return v; }
V px_pxtcore_fromUInt(V v) { return v_int(js_uint(v)); }
V px_pxtcore_fromDouble(V v) { return v; }
V px_pxtcore_fromFloat(V v) { return v; }
V px_pxtcore_fromBool(V v) { return v_bool(js_truthy(v)); }

// ---- Math_ and Number_ ----
static double js_round(double x) {
    if (!isfinite(x) || x == 0) return x;
    const double low = floor(x);
    return copysign(x - low >= 0.5 ? low + 1 : low, x);
}
V px_Math__idiv(V a, V b) { return v_int(js_int_d((double)js_int(a) / js_int(b))); }
V px_Math__imul(V a, V b) { return v_int((int32_t)(js_uint(a) * js_uint(b))); }
V px_Math__round(V v) { return v_num(js_round(js_num(v))); }
V px_Math__roundWithPrecision(V v, V digits) {
    int32_t t = js_int(digits);
    const double e = js_num(v);
    if (t <= 0) return v_num(js_round(e));
    if (e == 0) return v_int(0);
    double n = 0;
    while (n == 0 && t < 21) {
        const double s = pow(10, t++);
        n = js_round(e * s + DBL_EPSILON) / s;
    }
    return v_num(n);
}
V px_Math__ceil(V v) { return v_num(ceil(js_num(v))); }
V px_Math__floor(V v) { return v_num(floor(js_num(v))); }
V px_Math__trunc(V v) { const double d = js_num(v); return v_num(d > 0 ? floor(d) : ceil(d)); }
V px_Math__sqrt(V v) { return v_num(sqrt(js_num(v))); }
V px_Math__pow(V a, V b) {
    const double x = js_num(a), y = js_num(b);
    return v_num(y != y || (fabs(x) == 1 && isinf(y)) ? NAN : pow(x, y));
}
V px_Math__clz32(V v) { const uint32_t n = js_uint(v); return v_int(n ? __builtin_clz(n) : 32); }
#define MATH(name, fn) V px_Math__##name(V v) { return v_num(fn(js_num(v))); }
MATH(log, log)
MATH(log10, log10)
MATH(log2, log2)
MATH(exp, exp)
MATH(sin, sin)
MATH(sinh, sinh)
MATH(cos, cos)
MATH(cosh, cosh)
MATH(tan, tan)
MATH(tanh, tanh)
MATH(asin, asin)
MATH(asinh, asinh)
MATH(acos, acos)
MATH(acosh, acosh)
MATH(atan, atan)
MATH(atanh, atanh)
V px_Math__atan2(V y, V x) { return v_num(atan2(js_num(y), js_num(x))); }
V px_Math__random(void) { return v_num(rt_random()); }
V px_Math__randomRange(V low, V high) {
    if (js_loose(low, high)) return low;
    double a = js_num(low), b = js_num(high);
    if (a > b) { const double swap = a; a = b; b = swap; }
    if (floor(a) == a && floor(b) == b) return v_num(a + floor(rt_random() * (b - a + 1)));
    return v_num(a + rt_random() * (b - a));
}
V px_Number__lt(V a, V b) { return v_bool(js_lt(a, b)); }
V px_Number__le(V a, V b) { return v_bool(js_le(a, b)); }
V px_Number__gt(V a, V b) { return v_bool(js_gt(a, b)); }
V px_Number__ge(V a, V b) { return v_bool(js_ge(a, b)); }
V px_Number__eq(V a, V b) { return v_bool(js_loose(px_pxtrt_nullFix(a), px_pxtrt_nullFix(b))); }
V px_Number__eqDecr(V a, V b) { return px_Number__eq(a, b); }
V px_Number__neq(V a, V b) { return v_bool(px_Number__eq(a, b) == FALSEV); }
V px_Number__div(V a, V b) { return v_int(js_int_d(floor(js_num(a) / js_num(b)))); }
V px_Number__mod(V a, V b) { return js_mod(a, b); }
V px_Number__bnot(V v) { return js_not(v); }
V px_Number__toString(V v) { return js_string(v); }

// ---- String_ ----
static Str *string(V v) {
    if (!is_str(v)) rt_failed_cast(v, "string");
    return as_str(v);
}
static V part(const Str *s, uint32_t from, uint32_t to) {
    if (from >= to) return str_new(NULL, 0);
    return from || to != s->len ? str_new(s->d + from, to - from) : v_obj(s);
}
V px_String__mkEmpty(void) { return str_new(NULL, 0); }
V px_String__fromCharCode(V code) { const uint16_t c = (uint16_t)js_uint(code); return str_new(&c, 1); }
V px_String__toNumber(V v) {
    const Str *s = string(v);
    uint32_t from = 0, used;
    while (from < s->len && is_space(s->d[from])) from++;
    return v_num(decimal_prefix(s->d + from, s->len - from, &used));
}
V px_String__concat(V a, V b) { string(a); return js_add(a, b); }
V px_String__substring(V v, V start, V length) {
    const Str *s = string(v);
    const V end = js_add(start, length);
    return part(s, relative_index(integer_or(start, 0), s->len), relative_index(integer_or(end, s->len), s->len));
}
V px_String__equals(V a, V b) { string(a); return v_bool(js_loose(a, b)); }
V px_String__compare(V a, V b) { string(a); return v_int(js_loose(a, b) ? 0 : js_lt(a, b) ? -1 : 1); }
V px_String__length(V s) { return v_int(string(s)->len); }
V px_String__substr(V v, V start, V length) {
    const Str *s = string(v);
    const uint32_t from = relative_index(integer_or(start, 0), s->len);
    double n = integer_or(length, s->len);
    if (n < 0) n = 0;
    if (n > s->len - from) n = s->len - from;
    return part(s, from, from + (uint32_t)n);
}
V px_String__charAt(V v, V i) {
    const Str *s = string(v);
    const double d = integer_or(i, 0);
    return d >= 0 && d < s->len ? str_new(s->d + (uint32_t)d, 1) : str_new(NULL, 0);
}
V px_String__charCodeAt(V v, V i) {
    const Str *s = string(v);
    const double d = js_num(i);
    return v_int(d >= 0 && d < s->len ? s->d[(uint32_t)d] : 0);
}
static int64_t text_find(const Str *s, const Str *find, int64_t from, int step) {
    for (int64_t i = from; i >= 0 && i + find->len <= s->len; i += step)
        if (!memcmp(s->d + i, find->d, find->len * sizeof(*s->d))) return i;
    return -1;
}
static int64_t clamp_position(double d, uint32_t len) { return d < 0 ? 0 : d > len ? len : (int64_t)d; }
V px_String__indexOf(V v, V find, V start) {
    const Str *s = string(v);
    if (is_nullish(find)) return v_int(-1);
    return v_int(text_find(s, as_str(js_string(find)), clamp_position(integer_or(start, 0), s->len), 1));
}
V px_String__lastIndexOf(V v, V find, V start) {
    const Str *s = string(v);
    if (is_nullish(find)) return v_int(-1);
    const Str *f = as_str(js_string(find));
    if (f->len > s->len) return v_int(-1);
    const double d = js_num(start);
    int64_t from = clamp_position(d != d ? INFINITY : trunc(d), s->len);
    if (from > s->len - f->len) from = s->len - f->len;
    return v_int(text_find(s, f, from, -1));
}
V px_String__includes(V v, V find, V start) {
    if (is_nullish(find)) { string(v); return FALSEV; }
    return v_bool(as_num(px_String__indexOf(v, find, start)) >= 0);
}
static void text_ready(Task *t, V value) {
    (void)value;
    rt_resume(t->resume, js_string(current_frame->retval));
}
V px_String__stringConv(V v) {
    const Resume resume = rt_get_resume();
    if (is_kind(v, K_RECORD) && js_truthy(as_rec(v)->vt->to_string)) {
        Task *t = task_new(text_ready);
        t->resume = resume;
        t->has_resume = true;
        promise_then(rt_run_fiber(as_rec(v)->vt->to_string, v, UNDEF, UNDEF), t);
    } else resume_in_place(resume, js_string(v));
    return UNDEF;
}

// ---- control, loops, thread ----
V px_control_millis(void) { return v_num(rt_now() - start_time); }
V px_control_micros(void) { return v_int(js_int_d((rt_now() - start_time) * 1000) & 0x3fffffff); }
static void check_action(V v) {
    if (!is_kind(v, K_ACTION) && !is_kind(v, K_FUNC)) rt_failed_cast(v, "function");
}
V px_thread_runInBackground(V action) {
    check_action(action);
    rt_run_fiber(action, UNDEF, UNDEF, UNDEF);
    return UNDEF;
}
V px_control_runInParallel(V action) { return px_thread_runInBackground(action); }
V px_control_internalOnEvent(V id, V event, V action, V flags) { (void)flags; bus_listen(id, event, action, v_int(0)); return UNDEF; }
V px_control_raiseEvent(V id, V event, V mode) { (void)mode; rt_event(id, event, NULLV); return UNDEF; }
V px_control_waitForEvent(V id, V event) {
    const Resume resume = rt_get_resume();
    EventQueue *q = find_queue(js_num(id), js_num(event), false, true);
    q->awaiters = grow(q->awaiters, (q->awaiter_count + 1) * sizeof(*q->awaiters));
    q->awaiters[q->awaiter_count++] = resume;
    return UNDEF;
}
V px_control_allocateNotifyEvent(void) { return v_num(rt_next_notify_event()); }
V px_control_reset(void) {
    rt_drop_resume(rt_get_resume());
    rt_reset_requested = true;
    return UNDEF;
}
V px_thread_pause(V ms) {
    Task *t = task_new(resume_with);
    t->resume = rt_get_resume();
    t->has_resume = true;
    const double delay = js_num(ms);
    rt_set_timer(t, delay <= 0 ? 0 : delay, false);
    return UNDEF;
}
V px_control_waitMicros(V us) { return px_thread_pause(js_div(us, v_int(1000))); }
V px_loops_pause(V ms) { return px_thread_pause(ms); }

// runFiberAsync(action).then(() => U.delay(20)).then(again), one microtask at a time.
static void forever_step(Task *t, V value) {
    (void)value;
    switch (t->state++) {
    case 1: rt_set_timer(t, 20, false); break;
    case 5:
        t->state = 0;
        promise_then(rt_run_fiber(t->a, UNDEF, UNDEF, UNDEF), t);
        break;
    default: rt_next_tick(t, UNDEF);
    }
}
V px_thread_forever(V action) {
    check_action(action);
    Task *t = task_new(forever_step);
    t->a = action;
    t->state = 5;
    forever_step(t, UNDEF);
    return UNDEF;
}
V px_loops_forever(V action) { return px_thread_forever(action); }
V px_thread_panic(V code) { return px_pxtrt_panic(code); }
V px_control_gc(void) { return UNDEF; }
V px_control_dmesg(V text) { (void)text; return UNDEF; }
V px_control_dmesgPtr(V text, V value) { (void)text; (void)value; return UNDEF; }
V px_control_dmesgValue(V value) { (void)value; return UNDEF; }
V px_control___log(V priority, V text) { (void)priority; (void)text; return UNDEF; }
V px_control_profilingEnabled(void) { return FALSEV; }
V px_control_isUSBInitialized(void) { return FALSEV; }
V px_control__ramSize(void) { return v_int(32 * 1024 * 1024); }
V px_control_ramSize(void) { return px_control__ramSize(); }
V px_control_deviceDalVersion(void) { return str_c("sim"); }
// The simulator's board number is random; one fixed number stands for it here.
enum { BOARD_NUMBER = 1122334455 };
V px_control_deviceSerialNumber(void) { return v_int(BOARD_NUMBER); }
V px_control_deviceLongSerialNumber(void) {
    uint8_t d[8] = {0};
    for (int i = 0; i < 4; i++) d[i] = (uint8_t)((uint32_t)BOARD_NUMBER >> 8 * i);
    return buf_from(d, 8);
}
V px_control_deviceName(void) { return str_c("b112"); }
V px_control_heapDump(void) { return UNDEF; }
V px_control_heapSnapshot(void) { return UNDEF; }
V px_control_setDebugFlags(V flags) { (void)flags; return UNDEF; }

// ---- multiplayer ----
static V multiplayer_origin = UNDEF;
V px_multiplayer_getOrigin(void) { return multiplayer_origin; }
V px_multiplayer_getCurrentImage(void) { return UNDEF; }
V px_multiplayer_setOrigin(V origin) {
    if (js_truthy(origin)) rt_unsupported("online multiplayer");
    multiplayer_origin = origin;
    return UNDEF;
}
V px_multiplayer_postImage(V image) { (void)image; return UNDEF; }
V px_multiplayer_postIcon(V type, V slot, V image) { (void)type; (void)slot; (void)image; return UNDEF; }

// ---- keymap: browser key codes to buttons (Left 1, Up 2, Right 3, Down 4, A 5, B 6, Menu 7, +7 per player) ----
enum { KEY_CODES = 1024 };
static int8_t key_map[KEY_CODES], alternate_map[KEY_CODES];
static double mapped_codes[5][6];
static int mapped_count[5];

static void map_keys(int map, const double *codes, const int *keys, int count) {
    for (int i = 0; i < mapped_count[map]; i++)
        if (mapped_codes[map][i] >= 0 && mapped_codes[map][i] < KEY_CODES) key_map[(int)mapped_codes[map][i]] = 0;
    for (int i = 0; i < count; i++) {
        mapped_codes[map][i] = codes[i];
        if (codes[i] >= 0 && codes[i] < KEY_CODES) key_map[(int)codes[i]] = (int8_t)keys[i];
    }
    mapped_count[map] = count;
}
static bool reserved_codes(const double *codes, int count) {
    for (int i = 0; i < count; i++) if (codes[i] == 27 || codes[i] == 9) return true;
    return false;
}
V px_keymap__setPlayerKeys(V player, V up, V down, V left, V right, V a, V b) {
    const double n = js_num(player);
    const double codes[6] = {js_num(up), js_num(down), js_num(left), js_num(right), js_num(a), js_num(b)};
    if (!(n >= 1 && n <= 4) || reserved_codes(codes, 6)) return UNDEF;
    const int offset = ((int)n - 1) * 7;
    const int keys[6] = {2 + offset, 4 + offset, 1 + offset, 3 + offset, 5 + offset, 6 + offset};
    memset(alternate_map, 0, sizeof(alternate_map));
    map_keys((int)n, codes, keys, 6);
    return UNDEF;
}
V px_keymap__setSystemKeys(V screenshot, V gif, V menu, V reset) {
    const double codes[4] = {js_num(screenshot), js_num(gif), js_num(menu), js_num(reset)};
    static const int keys[4] = {-1, -2, 7, -3};
    if (!reserved_codes(codes, 4)) map_keys(0, codes, keys, 4);
    return UNDEF;
}
static void default_keymap(void) {
    px_keymap__setPlayerKeys(v_int(1), v_int(87), v_int(83), v_int(65), v_int(68), v_int(32), v_int(13));
    px_keymap__setPlayerKeys(v_int(2), v_int(73), v_int(75), v_int(74), v_int(76), v_int(85), v_int(79));
    px_keymap__setSystemKeys(v_int(80), v_int(82), v_int(192), v_int(8));
    static const uint8_t alternates[][2] = {{38, 2}, {37, 1}, {40, 4}, {39, 3}, {81, 5}, {90, 5}, {88, 6}, {69, 6}};
    for (size_t i = 0; i < sizeof(alternates) / sizeof(*alternates); i++) alternate_map[alternates[i][0]] = (int8_t)alternates[i][1];
}
int rt_key(int code) {
    if (code < 0 || code >= KEY_CODES) return 0;
    return key_map[code] ? key_map[code] : alternate_map[code];
}
