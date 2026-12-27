// SPDX-License-Identifier: BSD-3-Clause
// Values, objects and fibers shared by the generated C and the native Arcade runtime.
// Behaviour follows the pinned PXT simulator (pxtsim.js, sim.js): a value is a JavaScript
// value, a frame is the simulator's stack frame object.
#ifndef BW_COMPILED_RUNTIME_H
#define BW_COMPILED_RUNTIME_H

#include <math.h>
#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <string.h>

// Doubles are stored as themselves. The remaining negative quiet NaNs hold everything else.
typedef uint64_t V;
#define V_SPECIAL UINT64_C(0xfff9000000000000)
#define V_OBJECT UINT64_C(0xfffa000000000000)
#define V_POINTER UINT64_C(0x0000ffffffffffff)
#define UNDEF (V_SPECIAL | 0)
#define NULLV (V_SPECIAL | 1)
#define FALSEV (V_SPECIAL | 2)
#define TRUEV (V_SPECIAL | 3)

enum rt_kind { K_FREE, K_STRING, K_RECORD, K_MAP, K_ARRAY, K_BUFFER, K_IMAGE, K_ACTION, K_LOCAL,
    K_FUNC, K_BOUND, K_FRAME, K_WRAP, K_PROMISE, K_TASK, K_TRY, K_HOST };

// Every collected object starts with this header.
typedef struct Obj {
    uint8_t kind;
    uint8_t mark;
    uint8_t fixed; // never freed (constants)
    uint8_t pool;
    uint32_t bytes;
    struct Obj *next;
} Obj;

typedef struct Str { Obj h; uint32_t len, hash, sym; uint16_t d[]; } Str;
typedef struct VTable VTable;
typedef struct Record { Obj h; const VTable *vt; uint32_t n; uint32_t unused; V *f; } Record;
typedef struct Entry { V key, val; } Entry;
typedef struct Map { Obj h; uint32_t len, cap; Entry *d; } Map;
typedef struct Array { Obj h; uint32_t len, cap; V *d; V extra; } Array;
typedef struct Buffer { Obj h; uint32_t len; bool is_static; uint8_t *d; } Buffer;
// Pixels in rows, one byte each: d[x + y * w].
typedef struct Image { Obj h; int32_t w, h_, bpp; bool is_static; uint32_t revision; uint8_t *d; } Image;
typedef struct Action { Obj h; V fn; uint32_t n; V caps[]; } Action;
typedef struct Local { Obj h; V v; } Local;
typedef struct Frame Frame;
typedef Frame *(*FrameFn)(Frame *);
typedef struct Func {
    Obj h; FrameFn run; const char *name; uint16_t locals; bool is_getter;
    bool draw_order;    // compares two sprites by z, then id
    V (*read)(V self);  // a getter that only reads and calculates, without a frame
} Func;
typedef struct Bound { Obj h; V arg0, fn; } Bound;
typedef struct Wrap { Obj h; V fn, caps, args[3]; } Wrap;
// An object owned by runtime C code. `scan` marks the values it holds, `drop` frees extra memory.
typedef struct Host { Obj h; const char *type; void (*scan)(struct Host *); void (*drop)(struct Host *); } Host;

enum { RT_ARGS = 24 };
// The innermost try statement a frame is in. `parent` can belong to a calling frame.
typedef struct Try { Obj h; struct Try *parent; Frame *frame; int32_t pc; } Try;
struct Frame {
    Obj h;
    Frame *parent, *prev, *next; // prev/next: list of waiting frames
    V fn, caps, retval, r0, argL;
    V *loc;
    int32_t pc, depth;
    uint16_t nloc, inline_locals;
    uint8_t nargs, has_lambda_args, overwritten_pc, stage2, waiting, has_thrown;
    Try *handler;
    V thrown;
    V la[3];
    V a[RT_ARGS];
    V in[];
};

typedef struct IfaceEntry { uint32_t sym; V fn; } IfaceEntry; // NULLV: plain field
struct VTable {
    const char *name;
    int32_t fields, class_no, last_subtype;
    V to_string;                // UNDEF without a toString method
    const V *methods;           // by method number, UNDEF when absent
    const IfaceEntry *iface;
    uint32_t iface_count;
    struct VTableIndex *index;  // symbol tables, built at start
};
typedef struct VTableIndex {
    uint32_t cap;               // symbols covered by the tables below
    uint16_t *slot;             // field slot + 1
    uint16_t *iface;            // iface entry + 1
    uint32_t used;              // field slots handed out for this class
} VTableIndex;

// What the generated file provides.
typedef struct Program {
    const char *title, *id;
    V *globals; uint32_t global_count; const char *const *global_names;
    const char *const *symbols; uint32_t symbol_count;
    VTable *const *vtables; uint32_t vtable_count;
    const int32_t *config_keys; const double *config_values; uint32_t config_count;
    V main;
} Program;
extern const Program rt_program;

// ---- values ----
static inline V v_num(double d) { V v; memcpy(&v, &d, 8); return v; }
static inline V v_int(int64_t i) { return v_num((double)i); }
static inline V v_bool(bool b) { return b ? TRUEV : FALSEV; }
static inline V v_obj(const void *o) { return V_OBJECT | (V)(uintptr_t)o; }
#define RT_INLINE static inline __attribute__((always_inline)) // reads every game makes all the time
// A function too large to optimize; it makes those reads through the calls of the same name.
#ifdef __clang__
#define RT_LARGE __attribute__((optnone, noinline))
#else
#define RT_LARGE __attribute__((optimize("O0"), noinline))
#endif
static inline bool is_num(V v) { return v < V_SPECIAL; }
static inline bool is_obj(V v) { return v >= V_OBJECT; }
static inline double as_num(V v) { double d; memcpy(&d, &v, 8); return d; }
static inline Obj *as_obj(V v) { return (Obj *)(uintptr_t)(v & V_POINTER); }
static inline bool is_kind(V v, unsigned kind) { return is_obj(v) && as_obj(v)->kind == kind; }
static inline bool is_str(V v) { return is_kind(v, K_STRING); }
static inline Str *as_str(V v) { return (Str *)as_obj(v); }
static inline Record *as_rec(V v) { return (Record *)as_obj(v); }
static inline Array *as_arr(V v) { return (Array *)as_obj(v); }
static inline Buffer *as_buf(V v) { return (Buffer *)as_obj(v); }
static inline Image *as_img(V v) { return (Image *)as_obj(v); }
static inline Frame *as_frame(V v) { return (Frame *)as_obj(v); }
static inline bool is_nullish(V v) { return (v | 1) == NULLV; }

// ---- errors: the simulator would stop with this message ----
_Noreturn void rt_throw(const char *format, ...) __attribute__((format(printf, 1, 2)));
_Noreturn void rt_unsupported(const char *what);      // not in this runtime
_Noreturn void rt_failed_cast(V v, const char *type); // "Expected type X but received type Y"
_Noreturn void rt_no_property(V v, const char *key);  // "Cannot read properties of ..."

// ---- memory. Objects are only collected between frame calls, so C code needs no roots. ----
void *rt_alloc(unsigned kind, size_t bytes);          // zeroed; bytes includes the header
void rt_account(Obj *owner, size_t bytes);            // extra malloc memory owned by an object
void rt_mark(V v);
void rt_mark_obj(Obj *o);
void rt_add_root(V *slot);                            // a C variable that keeps a value alive

// ---- strings ----
V str_new(const uint16_t *d, uint32_t len);
V str_buffer(uint32_t len, uint16_t **d);             // uninitialised contents
V str_utf8(const char *s, size_t len);                // decodes UTF-8
V str_c(const char *s);
char *str_to_utf8(V s, size_t *len);                  // malloc'd, NUL-terminated
V str_concat(V a, V b);
bool str_equal(V a, V b);
int str_compare(V a, V b);
uint32_t rt_symbol(V s, bool create);                 // UINT32_MAX when unknown and !create
V js_string(V v);                                     // v + ""
V js_number_string(double d);

// ---- containers ----
V arr_new(uint32_t cap);
void arr_push(V a, V v);
V buf_new(uint32_t len);                              // zeroed, writable
V buf_from(const uint8_t *d, uint32_t len);
V img_new(int32_t w, int32_t h, int32_t bpp);         // zeroed, static like the simulator's RefImage
V map_get(V map, V key);
void map_set(V map, V key, V val);

// ---- JavaScript operators ----
double js_to_number_slow(V v);
static inline double js_num(V v) { return is_num(v) ? as_num(v) : js_to_number_slow(v); }
int32_t js_int_slow(double d);
static inline int32_t js_int_d(double d) {
    // Every finite double in range converts exactly; the rest wraps modulo 2^32.
    return d > -2147483649.0 && d < 2147483648.0 ? (int32_t)d : js_int_slow(d);
}
static inline int32_t js_int(V v) { return js_int_d(js_num(v)); }
static inline uint32_t js_uint(V v) { return (uint32_t)js_int(v); }
bool js_truthy_slow(V v);
RT_INLINE bool js_truthy(V v) {
    if (is_num(v)) { const double d = as_num(v); return d != 0 && d == d; }
    if (v < V_OBJECT) return v == TRUEV;
    return as_obj(v)->kind != K_STRING || as_str(v)->len != 0;
}
bool js_strict_slow(V a, V b);
static inline bool js_strict(V a, V b) {
    if (is_num(a) && is_num(b)) return as_num(a) == as_num(b);
    return a == b || (is_str(a) && is_str(b) && js_strict_slow(a, b));
}
bool js_loose_slow(V a, V b);
static inline bool js_loose(V a, V b) {
    if (is_num(a) && is_num(b)) return as_num(a) == as_num(b);
    return a == b || js_loose_slow(a, b);
}
int js_order_slow(V a, V b); // -1, 0, 1, or 2 when unordered
#define JS_ORDER(name, op, slow) static inline bool name(V a, V b) { \
    if (is_num(a) && is_num(b)) return as_num(a) op as_num(b); \
    const int order = js_order_slow(a, b); return slow; }
JS_ORDER(js_lt, <, order == -1)
JS_ORDER(js_gt, >, order == 1)
JS_ORDER(js_le, <=, order == -1 || order == 0)
JS_ORDER(js_ge, >=, order == 1 || order == 0)
#undef JS_ORDER
V js_add_slow(V a, V b);
static inline V js_add(V a, V b) {
    return is_num(a) && is_num(b) ? v_num(as_num(a) + as_num(b)) : js_add_slow(a, b);
}
static inline V js_sub(V a, V b) { return v_num(js_num(a) - js_num(b)); }
static inline V js_mul(V a, V b) { return v_num(js_num(a) * js_num(b)); }
static inline V js_div(V a, V b) { return v_num(js_num(a) / js_num(b)); }
double js_mod_slow(double a, double b);
static inline V js_mod(V a, V b) {
    const double x = js_num(a), y = js_num(b);
    if (x >= 0 && y > 0 && x <= 2147483647.0 && y <= 2147483647.0 && (int32_t)x == x && (int32_t)y == y)
        return v_num((int32_t)x % (int32_t)y);
    return v_num(js_mod_slow(x, y));
}
static inline V js_and(V a, V b) { return v_int(js_int(a) & js_int(b)); }
static inline V js_or(V a, V b) { return v_int(js_int(a) | js_int(b)); }
static inline V js_xor(V a, V b) { return v_int(js_int(a) ^ js_int(b)); }
static inline V js_shl(V a, V b) { return v_int((int32_t)(js_uint(a) << (js_uint(b) & 31))); }
static inline V js_shr(V a, V b) { return v_int(js_int(a) >> (js_uint(b) & 31)); }
static inline V js_ushr(V a, V b) { return v_int(js_uint(a) >> (js_uint(b) & 31)); }
static inline V js_not(V a) { return v_int(~js_int(a)); }
static inline V js_neg(V a) { return v_num(-js_num(a)); }
static inline V js_plus(V a) { return v_num(js_num(a)); }

// ---- records and vtables ----
RT_INLINE V rec_get(V o, uint32_t sym) {
    if (!is_kind(o, K_RECORD)) rt_no_property(is_nullish(o) ? o : UNDEF, is_nullish(o) ? "fields" : "field");
    const Record *r = as_rec(o);
    const VTableIndex *index = r->vt->index;
    const uint32_t slot = sym < index->cap ? index->slot[sym] : 0;
    return slot && slot <= r->n ? r->f[slot - 1] : UNDEF;
}
V rec_set_slow(Record *r, uint32_t sym, V v);
static inline V rec_set(V o, uint32_t sym, V v) {
    if (!is_kind(o, K_RECORD)) rt_no_property(is_nullish(o) ? o : UNDEF, is_nullish(o) ? "fields" : "field");
    Record *r = as_rec(o);
    const VTableIndex *index = r->vt->index;
    const uint32_t slot = sym < index->cap ? index->slot[sym] : 0;
    if (slot && slot <= r->n) return r->f[slot - 1] = v;
    return rec_set_slow(r, sym, v);
}
extern const VTable rt_map_vtable;
static inline const VTable *vt_of(V o) { // o.vtable, NULL for undefined
    if (is_obj(o)) {
        if (as_obj(o)->kind == K_RECORD) return as_rec(o)->vt;
        if (as_obj(o)->kind == K_MAP) return &rt_map_vtable;
    }
    if (is_nullish(o)) rt_no_property(o, "vtable");
    return NULL;
}
static inline bool vt_has_iface(V o) { // o.vtable.iface
    const VTable *vt = vt_of(o);
    if (!vt) rt_no_property(UNDEF, "iface");
    return vt != &rt_map_vtable;
}
static inline V vt_iface(V o, uint32_t sym) { // o.vtable.iface[key]
    const VTable *vt = vt_of(o);
    if (!vt || vt == &rt_map_vtable) rt_no_property(UNDEF, "iface");
    const uint32_t entry = sym < vt->index->cap ? vt->index->iface[sym] : 0;
    return entry ? vt->iface[entry - 1].fn : UNDEF;
}
static inline V vt_method(V o, uint32_t method) { // o.vtable.methods.name
    const VTable *vt = vt_of(o);
    if (!vt || !vt->methods) rt_no_property(vt ? NULLV : UNDEF, "methods");
    return vt->methods[method];
}
static inline bool rt_subtype(V o, const VTable *t) {
    if (!js_truthy(o)) return false;
    const VTable *vt = vt_of(o);
    return vt == t || (vt && t->class_no <= vt->class_no && vt->class_no <= t->last_subtype);
}
static inline bool fn_is_getter(V fn) {
    if (is_nullish(fn)) rt_no_property(fn, "isGetter");
    return is_kind(fn, K_FUNC) && ((Func *)as_obj(fn))->is_getter;
}

// ---- frames ----
Frame *rt_frame_new(unsigned locals);
void rt_frame_free(Frame *f);
void rt_stack_overflow(void);
static inline V rt_mk(Frame *s, V fn, unsigned locals, unsigned args) {
    if (s->depth > 100) rt_stack_overflow();
    Frame *f = rt_frame_new(locals);
    f->parent = s;
    f->fn = fn;
    f->depth = s->depth + 1;
    f->nargs = (uint8_t)args;
    return v_obj(f);
}
V *rt_enter_slow(Frame *s, unsigned locals);
static inline V *rt_enter(Frame *s, unsigned locals) {
    return s->nloc >= locals ? s->loc : rt_enter_slow(s, locals);
}
static inline Frame *rt_leave(Frame *s, V v) {
    Frame *parent = s->parent;
    parent->retval = v;
    rt_frame_free(s);
    return parent;
}
static inline void rt_drop_call(V *call) { // a prepared call that is not made
    rt_frame_free(as_frame(*call));
    *call = UNDEF;
}
Frame *rt_leave_accessor(Frame *s, V v);
void rt_setup_lambda(Frame *f, V action, int shift);
V rt_bind(Frame *f);
// Reads o.key like the call PXT prepares for it: the value is in s->retval, or the getter's frame is returned.
Frame *rt_property(Frame *s, V o, uint32_t sym, V key, int32_t pc);
bool rt_sort_draw_order(V array, V compare, uint32_t z, uint32_t id);
extern int32_t rt_yield_steps;
bool rt_yield_slow(Frame *s, int32_t pc, V r0);
static inline bool rt_yield(Frame *s, int32_t pc, V r0) {
    return rt_yield_steps-- < 0 && rt_yield_slow(s, pc, r0);
}
static inline V rt_caps(Frame *s, uint32_t n) {
    if (!is_kind(s->caps, K_ACTION)) rt_no_property(s->caps, "captured value");
    const Action *action = (const Action *)as_obj(s->caps);
    return n < action->n ? action->caps[n] : UNDEF;
}
Frame *rt_current_frame(void);
bool rt_in_function(const char *part);                // the running function's name contains part

// ---- fibers. A shim that waits takes the resume point and calls it once later. ----
typedef struct Resume { Frame *frame; int32_t pc; double built; } Resume;
void rt_setup_resume(Frame *s, int32_t pc);
void rt_check_resume(void);
Resume rt_get_resume(void);
void rt_resume(Resume resume, V value);
void rt_resume_after(Frame *s, int32_t pc, V promise); // promise.then(buildResume(s, pc))
void rt_drop_resume(Resume resume);                   // the fiber never continues

typedef struct Task Task;
typedef void (*TaskFn)(Task *, V value);
// A continuation: the state of a small hand-written async function. All V fields are kept alive.
struct Task { Obj h; TaskFn run; Obj *owner; V a, b, c; int32_t i, state; Resume resume; bool has_resume; };
Task *task_new(TaskFn run);
typedef struct Promise { Obj h; bool done; V value; uint32_t n, cap; Task **waiting; } Promise;
Promise *promise_new(void);
void promise_resolve(Promise *p, V value);
void promise_adopt(Promise *p, Promise *inner);       // resolve with another promise
void promise_then(Promise *p, Task *t);
void rt_next_tick(Task *t, V value);
Promise *rt_run_fiber(V action, V a, V b, V c);

// Virtual or real milliseconds. Timers follow the browser's setTimeout order.
double rt_now(void);
double rt_start_time(void);
uint32_t rt_set_timer(Task *t, double delay, bool interval);
void rt_clear_timer(uint32_t id);
void rt_event(V id, V event, V value);                // EventBus.queue
double rt_next_notify_event(void);
double rt_random(void);                               // Math.random
extern bool rt_probe;                                 // deterministic clock and random numbers

// ---- modules ----
void images_init(void);
void media_init(void);
void media_mark(void);
// Colors as 0xRRGGBB, last shown by updateScreen. The first image sets the size, 160x120 until then.
extern uint32_t *rt_screen;
extern int32_t rt_screen_width, rt_screen_height;
extern bool rt_screen_shown;

#include "shims.h"

// The calls every program makes most, compiled in place under the names above.
static inline V js_bool(V v) { return v_bool(js_truthy(v)); }
static inline V js_bang(V v) { return v_bool(!js_truthy(v)); }
static inline V arr_length(V a) {
    if (!is_kind(a, K_ARRAY)) rt_failed_cast(a, "Array");
    return v_int(as_arr(a)->len);
}
RT_INLINE bool arr_has(V a, V i) { // an item number inside the array
    if (!is_kind(a, K_ARRAY) || !is_num(i)) return false;
    const double d = as_num(i);
    return d >= 0 && d < as_arr(a)->len && (uint32_t)d == d;
}
V arr_get_slow(V a, V i);
RT_INLINE V arr_get(V a, V i) {
    return arr_has(a, i) ? as_arr(a)->d[(uint32_t)as_num(i)] : arr_get_slow(a, i);
}
V arr_set_slow(V a, V i, V v);
static inline V arr_set(V a, V i, V v) {
    if (!arr_has(a, i)) return arr_set_slow(a, i, v);
    as_arr(a)->d[(uint32_t)as_num(i)] = v;
    return UNDEF;
}
#define px_numops_toBool js_bool
#define px_numops_toBoolDecr js_bool
#define px_Boolean__bang js_bang
#define px_Array__length arr_length
#define px_Array__getAt arr_get
#define px_Array__setAt arr_set
bool js_truthy_call(V v);
V rec_get_call(V o, uint32_t sym);
bool arr_has_call(V a, V i);
V px_Array__getAt_call(V a, V i);
#endif
