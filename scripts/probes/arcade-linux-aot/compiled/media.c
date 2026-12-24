// SPDX-License-Identifier: BSD-3-Clause
// Buffers, settings, music and text prompts of the compiled-output backend.
// Behaviour follows pxtsim.js (BufferMethods, AudioContextManager, Sequencer) and
// sim.js (music, settings, Keyboard), including what happens with odd arguments.
#define _POSIX_C_SOURCE 200809L
#include "core.h"

#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

static void *grow(void *memory, size_t bytes) {
    void *next = realloc(memory, bytes ? bytes : 1);
    if (!next) rt_throw("Out of memory");
    return next;
}

static double js_min(double a, double b) { return a != a || b != b ? NAN : a < b ? a : b; }
static double js_max(double a, double b) { return a != a || b != b ? NAN : a > b ? a : b; }

// ---- BufferMethods ----

static Buffer *buffer_of(V b) {
    if (!is_kind(b, K_BUFFER)) rt_failed_cast(b, "Buffer");
    return as_buf(b);
}

// b.data where the simulator does not check the type.
static Buffer *data_of(V b) {
    if (is_nullish(b)) rt_no_property(b, "data");
    if (!is_kind(b, K_BUFFER)) rt_no_property(UNDEF, "length");
    return as_buf(b);
}

static void check_writable(const Buffer *b) {
    if (b->is_static) rt_throw("Writing to read only buffer.");
}

// A typed array only has elements at whole numbers below its length.
static bool is_index(double i, uint32_t length) {
    return i >= 0 && i < length && i == (uint32_t)i;
}
static int element(const Buffer *b, double i) { // -1: undefined
    return is_index(i, b->len) ? b->d[(uint32_t)i] : -1;
}
static void set_element(Buffer *b, double i, int value) { // undefined is stored as 0
    if (is_index(i, b->len)) b->d[(uint32_t)i] = value < 0 ? 0 : (uint8_t)value;
}

// A bound of slice() or fill(): whole, counted from the end when negative.
static uint32_t relative(double at, uint32_t length) {
    if (at != at) return 0;
    at = trunc(at);
    if (at < 0) return at + length > 0 ? (uint32_t)(at + length) : 0;
    return at < length ? (uint32_t)at : length;
}

static void fill_data(Buffer *b, int value, double from, double to) {
    const uint32_t start = relative(from, b->len), end = relative(to, b->len);
    if (end > start) memset(b->d + start, value, end - start);
}

V px_BufferMethods_createBuffer(V size) {
    if (is_obj(size) && !is_str(size)) rt_unsupported("a buffer made from an object");
    double length = js_num(size);
    length = length == length ? trunc(length) : 0;
    if (length < 0 || length > 9007199254740991.0) {
        const V text = js_string(size);
        rt_throw("Invalid typed array length: %s", str_to_utf8(text, NULL));
    }
    if (length > 2147483647.0) rt_throw("Array buffer allocation failed");
    return buf_new((uint32_t)length);
}
V px_control_createBuffer(V size) { return px_BufferMethods_createBuffer(size); }
V px_pins_createBuffer(V size) { return px_BufferMethods_createBuffer(size); }

static bool is_js_space(unsigned c) {
    return (c >= 9 && c <= 13) || c == 32 || c == 0xa0 || c == 0x1680 || (c >= 0x2000 && c <= 0x200a) ||
        c == 0x2028 || c == 0x2029 || c == 0x202f || c == 0x205f || c == 0x3000 || c == 0xfeff;
}
static int hex_digit(unsigned c) {
    return c >= '0' && c <= '9' ? (int)c - '0' : c >= 'a' && c <= 'f' ? (int)c - 'a' + 10 :
        c >= 'A' && c <= 'F' ? (int)c - 'A' + 10 : -1;
}
static uint8_t parse_hex_pair(unsigned a, unsigned b) { // parseInt(pair, 16) as a byte
    if (is_js_space(a)) return hex_digit(b) < 0 ? 0 : (uint8_t)hex_digit(b);
    if (a == '-' || a == '+') return hex_digit(b) < 0 ? 0 : (uint8_t)(a == '-' ? -hex_digit(b) : hex_digit(b));
    if (hex_digit(a) < 0 || (a == '0' && (b == 'x' || b == 'X'))) return 0;
    return (uint8_t)(hex_digit(b) < 0 ? hex_digit(a) : hex_digit(a) * 16 + hex_digit(b));
}

V px_BufferMethods_createBufferFromHex(V hex) {
    if (!is_str(hex)) rt_failed_cast(hex, "string");
    const Str *s = as_str(hex);
    const V result = buf_new(s->len >> 1);
    Buffer *b = as_buf(result);
    for (uint32_t i = 0; i < b->len; i++) b->d[i] = parse_hex_pair(s->d[2 * i], s->d[2 * i + 1]);
    b->is_static = true;
    return result;
}

V px_control_createBufferFromUTF8(V text) { // TextEncoder
    if (!is_str(text)) rt_failed_cast(text, "string");
    const Str *s = as_str(text);
    uint8_t *bytes = grow(NULL, (size_t)s->len * 3);
    uint32_t length = 0;
    for (uint32_t i = 0; i < s->len; i++) {
        uint32_t c = s->d[i];
        if (c >= 0xd800 && c < 0xe000) {
            if (c < 0xdc00 && i + 1 < s->len && s->d[i + 1] >= 0xdc00 && s->d[i + 1] < 0xe000)
                c = 0x10000 + ((c - 0xd800) << 10) + (s->d[++i] - 0xdc00u);
            else c = 0xfffd;
        }
        if (c < 0x80) {
            bytes[length++] = (uint8_t)c;
        } else {
            const int more = c < 0x800 ? 1 : c < 0x10000 ? 2 : 3;
            static const uint8_t lead[] = {0, 0xc0, 0xe0, 0xf0};
            bytes[length++] = (uint8_t)(lead[more] | c >> (6 * more));
            for (int k = more - 1; k >= 0; k--) bytes[length++] = (uint8_t)(0x80 | (c >> (6 * k) & 63));
        }
    }
    const V result = buf_from(bytes, length);
    free(bytes);
    return result;
}
V px_BufferMethods_createBufferFromUTF8(V text) {
    (void)text;
    rt_throw("pxsim.BufferMethods.createBufferFromUTF8 is not a function");
}

V px_BufferMethods_length(V b) { return v_int(buffer_of(b)->len); }
V px_BufferMethods_isReadOnly(V b) { return v_bool(buffer_of(b)->is_static); }

// data[i] for a value that is already known to be in range.
static bool names_element(V i, uint32_t length) {
    if (is_num(i)) return is_index(as_num(i), length);
    return is_str(i) && is_index(js_num(i), length) && str_equal(js_string(v_num(js_num(i))), i);
}

V px_BufferMethods_getByte(V b, V i) {
    const Buffer *data = buffer_of(b);
    const double at = js_num(i);
    if (!(0 <= at && at < data->len)) return v_int(0);
    return names_element(i, data->len) ? v_int(data->d[(uint32_t)at]) : UNDEF;
}
V px_BufferMethods_getUint8(V b, V i) { return px_BufferMethods_getByte(b, i); }

V px_BufferMethods_setByte(V b, V i, V v) {
    Buffer *data = buffer_of(b);
    const double at = js_num(i);
    if (!(0 <= at && at < data->len)) return UNDEF;
    check_writable(data);
    const uint8_t value = (uint8_t)js_int(v);
    if (names_element(i, data->len)) data->d[(uint32_t)at] = value;
    return UNDEF;
}
V px_BufferMethods_setUint8(V b, V i, V v) { return px_BufferMethods_setByte(b, i, v); }

struct number_format { uint8_t size; bool is_signed, swap, is_float; };

static struct number_format format_of(V format) {
    static const struct number_format formats[] = {
        {1, true, false, false}, {1, false, false, false}, {2, true, false, false}, {2, false, false, false},
        {4, true, false, false}, {1, true, true, false}, {1, false, true, false}, {2, true, true, false},
        {2, false, true, false}, {4, true, true, false}, {4, false, false, false}, {4, false, true, false},
        {4, false, false, true}, {8, false, false, true}, {4, false, true, true}, {8, false, true, true}
    };
    const double number = is_num(format) ? as_num(format) : 0;
    if (!(number >= 1 && number <= 16) || number != trunc(number)) rt_throw("bad format");
    return formats[(int)number - 1];
}

static void reverse(uint8_t *d, unsigned length) {
    for (unsigned i = 0; i < length / 2; i++) {
        const uint8_t byte = d[i];
        d[i] = d[length - 1 - i];
        d[length - 1 - i] = byte;
    }
}

V px_BufferMethods_getNumber(V b, V format, V offset) {
    const Buffer *data = buffer_of(b);
    const struct number_format info = format_of(format);
    const double at = js_num(offset);
    if (info.is_float) {
        const uint32_t start = relative(at, data->len), end = relative(at + info.size, data->len);
        if (end <= start) return UNDEF;
        if (end - start != info.size)
            rt_throw("byte length of Float%dArray should be a multiple of %d", info.size * 8, info.size);
        uint8_t bytes[8];
        memcpy(bytes, data->d + start, info.size);
        if (info.swap) reverse(bytes, info.size);
        float single;
        double number;
        if (info.size == 4) {
            memcpy(&single, bytes, 4);
            number = single;
        } else {
            memcpy(&number, bytes, 8);
        }
        return v_num(number == number ? number : (double)NAN); // no other NaN may become a value
    }
    uint32_t result = 0;
    for (int k = 0; k < info.size; k++) {
        const int byte = element(data, info.swap ? at + k : at + info.size - k - 1);
        result = result << 8 | (byte < 0 ? 0 : (uint32_t)byte);
    }
    if (!info.is_signed) return v_num(result);
    const int unused = 32 - 8 * info.size;
    return v_int((int32_t)(result << unused) >> unused);
}

V px_BufferMethods_setNumber(V b, V format, V offset, V v) {
    Buffer *data = buffer_of(b);
    const struct number_format info = format_of(format);
    const double at = js_num(offset);
    if (info.is_float) {
        uint8_t bytes[8];
        double number = js_num(v);
        if (number != number) number = (double)NAN;
        if (info.size == 4) {
            const float single = (float)number;
            memcpy(bytes, &single, 4);
        } else {
            memcpy(bytes, &number, 8);
        }
        if (info.swap) reverse(bytes, info.size);
        for (int k = 0; k < info.size; k++) set_element(data, at + k, bytes[k]);
        return UNDEF;
    }
    int32_t value = js_int(v);
    for (int k = 0; k < info.size; k++) {
        set_element(data, info.swap ? at + info.size - k - 1 : at + k, value & 255);
        value >>= 8;
    }
    return UNDEF;
}

V px_BufferMethods_fill(V b, V value, V offset, V length) {
    Buffer *data = buffer_of(b);
    const double from = offset == UNDEF ? 0 : js_num(offset);
    double count = length == UNDEF ? -1 : js_num(length);
    if (from < 0 || from > data->len) return UNDEF;
    if (count < 0) count = data->len;
    count = js_min(count, data->len - from);
    check_writable(data);
    fill_data(data, js_int(value) & 255, from, from + count);
    return UNDEF;
}

V px_BufferMethods_slice(V b, V offset, V length) {
    const Buffer *data = buffer_of(b);
    const double from = js_min(data->len, js_num(offset));
    double count = js_num(length);
    if (count < 0) count = data->len;
    count = js_min(count, data->len - from);
    const uint32_t start = relative(from, data->len), end = relative(from + count, data->len);
    const V result = buf_new(end > start ? end - start : 0);
    if (end > start) memcpy(as_buf(result)->d, data->d + start, end - start);
    return result;
}

// Copy count bytes; the source is read before anything is written.
static void copy_data(Buffer *to, double at, const Buffer *from, double start, double count) {
    if (!(count > 0)) return;
    const uint32_t first = relative(start, from->len), last = relative(start + count, from->len);
    const uint32_t length = last > first ? last - first : 0;
    uint8_t *bytes = grow(NULL, length);
    if (length) memcpy(bytes, from->d + first, length);
    for (uint32_t k = 0; k < count; k++) set_element(to, at + k, k < length ? bytes[k] : 0);
    free(bytes);
}

// A positive offset moves bytes towards the start, a negative one towards the end.
V px_BufferMethods_shift(V b, V offset, V start, V length) {
    Buffer *data = buffer_of(b);
    double by = js_num(offset), count = js_num(length);
    const double from = js_num(start);
    if (count < 0) count = data->len - from;
    if (from < 0 || from + count > data->len || from + count < from || by == -2147483648.0) return UNDEF;
    if ((count == 0 && length != NULLV) || (by == 0 && offset != NULLV)) return UNDEF; // 0 == null is false
    check_writable(data);
    if (by <= -count || by >= count) {
        fill_data(data, 0, 0, data->len); // the whole buffer, not only the range
    } else if (by < 0) {
        by = -by;
        copy_data(data, from + by, data, from, count - by);
        fill_data(data, 0, from, from + by);
    } else {
        count -= by;
        copy_data(data, from, data, from + by, count);
        fill_data(data, 0, from + count, from + count + by);
    }
    return UNDEF;
}

V px_BufferMethods_rotate(V b, V offset, V start, V length) {
    Buffer *data = buffer_of(b);
    double by = js_num(offset), count = js_num(length);
    const double from = js_num(start);
    if (count < 0) count = data->len - from;
    if (from < 0 || from + count > data->len || from + count < from || by == -2147483648.0) return UNDEF;
    if ((count == 0 && length != NULLV) || (by == 0 && offset != NULLV)) return UNDEF; // 0 == null is false
    check_writable(data);
    if (by < 0) by += (int32_t)((uint32_t)js_int_d(count) << 8);
    by = fmod(by, count);
    if (by < 0) by += count;
    // The simulator's loop never ends for a fraction.
    if (by != trunc(by) || count != trunc(count)) rt_unsupported("a buffer rotation that never ends");
    double middle = by, low = 0, high = by;
    while (low != high) {
        const int byte = element(data, low + from);
        set_element(data, low++ + from, element(data, high + from));
        set_element(data, high++ + from, byte);
        if (high == count) high = middle;
        else if (low == middle) middle = high;
    }
    return UNDEF;
}

V px_BufferMethods_write(V b, V at, V source) {
    Buffer *data = buffer_of(b);
    const Buffer *from = buffer_of(source);
    const double to = js_num(at);
    if (to < 0 || to > data->len) return UNDEF;
    const double count = js_min(from->len, data->len - to);
    if (count < 0) return UNDEF;
    check_writable(data);
    copy_data(data, to, from, 0, count);
    return UNDEF;
}

V px_BufferMethods_toHex(V b) {
    const Buffer *data = buffer_of(b);
    uint16_t *d;
    const V result = str_buffer(data->len * 2, &d);
    for (uint32_t i = 0; i < data->len; i++) {
        d[2 * i] = (uint16_t)"0123456789abcdef"[data->d[i] >> 4];
        d[2 * i + 1] = (uint16_t)"0123456789abcdef"[data->d[i] & 15];
    }
    return result;
}

V px_BufferMethods_toString(V b) { // TextDecoder
    const Buffer *data = buffer_of(b);
    uint16_t *text = grow(NULL, (size_t)data->len * sizeof(*text));
    uint32_t length = 0, i = 0;
    if (data->len >= 3 && data->d[0] == 0xef && data->d[1] == 0xbb && data->d[2] == 0xbf) i = 3;
    while (i < data->len) {
        const uint8_t lead = data->d[i++];
        if (lead < 0x80) {
            text[length++] = lead;
            continue;
        }
        const int more = lead >= 0xc2 && lead <= 0xdf ? 1 : lead >= 0xe0 && lead <= 0xef ? 2 :
            lead >= 0xf0 && lead <= 0xf4 ? 3 : 0;
        uint8_t low = lead == 0xe0 ? 0xa0 : lead == 0xf0 ? 0x90 : 0x80;
        uint8_t high = lead == 0xed ? 0x9f : lead == 0xf4 ? 0x8f : 0xbf;
        uint32_t c = lead & (0x3fu >> more);
        int read = 0;
        while (read < more && i < data->len && data->d[i] >= low && data->d[i] <= high) {
            c = c << 6 | (data->d[i++] & 63);
            low = 0x80;
            high = 0xbf;
            read++;
        }
        if (!more || read < more) {
            text[length++] = 0xfffd;
        } else if (c < 0x10000) {
            text[length++] = (uint16_t)c;
        } else {
            text[length++] = (uint16_t)(0xd800 + ((c - 0x10000) >> 10));
            text[length++] = (uint16_t)(0xdc00 + ((c - 0x10000) & 1023));
        }
    }
    const V result = str_new(text, length);
    free(text);
    return result;
}

V px_BufferMethods_toArray(V b, V format) {
    (void)b;
    (void)format;
    rt_throw("pxsim.BufferMethods.toArray is not a function");
}

V px_BufferMethods_hash(V b, V bits) {
    const int32_t width = js_int(bits);
    if (width < 1) return v_int(0);
    const Buffer *data = data_of(b);
    uint32_t hash = UINT32_C(0x811c9dc5);
    for (uint32_t i = 0; i < data->len; i++) hash = hash * UINT32_C(0x1000193) ^ data->d[i];
    return v_num(width >= 32 ? hash : (hash ^ hash >> width) & ((UINT32_C(1) << width) - 1));
}

// ---- settings ----

enum { SETTINGS_MAX_SIZE = 16 * 1024 };
// In the order of Object.keys: a new key goes to the end, a changed one keeps its place.
struct setting { uint16_t *key; uint8_t *data; uint32_t key_length, length; };
static struct setting *settings;
static uint32_t setting_count, setting_capacity;
static int64_t settings_size;
static bool settings_changed;

// Length of "S/" + key plus the base64 text.
static int64_t encoded_size(uint32_t length) { return ((int64_t)length + 2) / 3 * 4; }
static int64_t setting_size(const struct setting *s) {
    return 2 + (int64_t)s->key_length + encoded_size(s->length);
}

static uint32_t find_setting(const Str *key) {
    uint32_t i = 0;
    while (i < setting_count && (settings[i].key_length != key->len ||
        memcmp(settings[i].key, key->d, key->len * sizeof(*key->d)))) i++;
    return i;
}

static void delete_setting(uint32_t i) {
    free(settings[i].key);
    free(settings[i].data);
    memmove(settings + i, settings + i + 1, (--setting_count - i) * sizeof(*settings));
}

V px_settings__set(V key, V value) {
    const Str *name = as_str(js_string(key));
    const Buffer *data = data_of(value);
    const uint32_t i = find_setting(name);
    const int64_t size = settings_size + encoded_size(data->len) +
        (i < setting_count ? -encoded_size(settings[i].length) : 2 + (int64_t)name->len);
    if (size > SETTINGS_MAX_SIZE) return v_int(-1);
    if (i == setting_count) {
        if (setting_count == setting_capacity) {
            setting_capacity = setting_capacity ? setting_capacity * 2 : 16;
            settings = grow(settings, setting_capacity * sizeof(*settings));
        }
        settings[i] = (struct setting){.key = grow(NULL, name->len * sizeof(*name->d)), .key_length = name->len};
        memcpy(settings[i].key, name->d, name->len * sizeof(*name->d));
        setting_count++;
    }
    settings[i].data = grow(settings[i].data, data->len);
    settings[i].length = data->len;
    if (data->len) memcpy(settings[i].data, data->d, data->len);
    settings_size = size;
    settings_changed = true;
    return v_int(0);
}

V px_settings__remove(V key) {
    const uint32_t i = find_setting(as_str(js_string(key)));
    if (i == setting_count) return v_int(-1);
    settings_size -= setting_size(&settings[i]);
    delete_setting(i);
    settings_changed = true;
    return v_int(0);
}

V px_settings__exists(V key) { return v_bool(find_setting(as_str(js_string(key))) < setting_count); }

V px_settings__get(V key) {
    const uint32_t i = find_setting(as_str(js_string(key)));
    return i < setting_count ? buf_from(settings[i].data, settings[i].length) : UNDEF;
}

static bool is_system_setting(const struct setting *s) { return s->key_length && s->key[0] == '#'; }

V px_settings__userClean(void) {
    settings_changed = true;
    for (uint32_t i = setting_count; i-- > 0;) if (!is_system_setting(&settings[i])) delete_setting(i);
    settings_size = 0;
    for (uint32_t i = 0; i < setting_count; i++) settings_size += setting_size(&settings[i]);
    // If system keys take more than 25% of space, delete everything.
    if (settings_size > SETTINGS_MAX_SIZE / 4) {
        while (setting_count) delete_setting(setting_count - 1);
        settings_size = 0;
    }
    return UNDEF;
}

// The file: a header, then for each setting its two lengths, its UTF-16 name and its bytes.
const char *media_settings_path;
static const char settings_header[8] = "BWSET1\n";

bool media_save_settings(void) {
    if (!settings_changed || !media_settings_path) return true;
    settings_changed = false;
    char temporary[4096];
    const int length = snprintf(temporary, sizeof(temporary), "%s.%ld", media_settings_path, (long)getpid());
    if (length < 0 || (size_t)length >= sizeof(temporary)) return false;
    FILE *file = fopen(temporary, "wbx");
    if (!file) return false;
    bool ok = fwrite(settings_header, sizeof(settings_header), 1, file) == 1;
    for (uint32_t i = 0; ok && i < setting_count; i++) {
        const struct setting *s = &settings[i];
        const uint32_t lengths[] = {s->key_length, s->length};
        ok = fwrite(lengths, sizeof(lengths), 1, file) == 1 &&
            fwrite(s->key, sizeof(*s->key), s->key_length, file) == s->key_length &&
            fwrite(s->data, 1, s->length, file) == s->length;
    }
    ok = !fflush(file) && !fsync(fileno(file)) && ok;
    ok = !fclose(file) && ok && !rename(temporary, media_settings_path);
    if (!ok) remove(temporary);
    return ok;
}

// A damaged file counts as far as it can be read.
static void load_settings(void) {
    FILE *file = media_settings_path ? fopen(media_settings_path, "rb") : NULL;
    if (!file) return;
    char header[sizeof(settings_header)];
    uint32_t lengths[2];
    if (fread(header, sizeof(header), 1, file) != 1 || memcmp(header, settings_header, sizeof(header))) goto done;
    while (fread(lengths, sizeof(lengths), 1, file) == 1 && lengths[0] <= SETTINGS_MAX_SIZE && lengths[1] <= SETTINGS_MAX_SIZE) {
        uint16_t key[SETTINGS_MAX_SIZE];
        uint8_t data[SETTINGS_MAX_SIZE];
        if (fread(key, sizeof(*key), lengths[0], file) != lengths[0] || fread(data, 1, lengths[1], file) != lengths[1]) break;
        px_settings__set(str_new(key, lengths[0]), buf_from(data, lengths[1]));
    }
done:
    fclose(file);
    settings_changed = false;
}

V px_settings__list(V prefix) {
    if (is_nullish(prefix)) rt_no_property(prefix, "0");
    const V result = arr_new(0);
    if (!is_str(prefix)) { // without a length, the whole name is compared
        for (uint32_t i = 0; i < setting_count; i++) {
            const V name = str_new(settings[i].key, settings[i].key_length);
            if (!is_system_setting(&settings[i]) && js_loose(name, prefix)) arr_push(result, name);
        }
        return result;
    }
    const Str *start = as_str(prefix);
    const bool all = start->len && start->d[0] == '#';
    for (uint32_t i = 0; i < setting_count; i++) {
        const struct setting *s = &settings[i];
        if ((!all && is_system_setting(s)) || s->key_length < start->len ||
            memcmp(s->key, start->d, start->len * sizeof(*start->d))) continue;
        arr_push(result, str_new(s->key, s->key_length));
    }
    return result;
}

// ---- sound: the synthesizer of ../host.c, fed with 12-byte mixer instructions ----

enum { AUDIO_RATE = 44100, INSTRUCTION = 12, VOICES = 64 };
#define PI 3.14159265358979323846

struct voice {
    uint8_t *code;
    uint32_t length;
    double due;             // when it starts, in program milliseconds
    double turns, elapsed;  // of the sound wave; milliseconds before the current step
    uint64_t sample, first; // samples played; sample at which the current step starts
    uint32_t step;
    uint32_t group;         // sequencer playback, 0 for other sounds
};
static struct voice voices[VOICES];
static struct { bool on; double frequency, turns, gain; } tone;
static uint32_t last_group;
static double render_clock; // program time of the next sample

static int byte_at(const uint8_t *d, uint32_t length, uint32_t i) { return i < length ? d[i] : 0; }
static int word_at(const uint8_t *d, uint32_t length, uint32_t i) {
    return byte_at(d, length, i) | byte_at(d, length, i + 1) << 8;
}

static double code_seconds(const uint8_t *d, uint32_t length) {
    double seconds = 0;
    for (uint32_t i = 0; i < length; i += INSTRUCTION) seconds += word_at(d, length, i + 4) / 1e3;
    return seconds;
}
static bool is_wave(int wave) { return (wave >= 1 && wave <= 5) || (wave >= 11 && wave <= 18); }

static void end_voice(struct voice *voice) {
    free(voice->code);
    *voice = (struct voice){0};
}

// The simulator reports a sound before it looks at the waves; the test compares these.
static void report_sound(const uint8_t *code, uint32_t length) {
#ifdef MEDIA_TEST
    media_test_sound(code, length);
#else
    (void)code;
    (void)length;
#endif
}

static void start_voice(const uint8_t *code, uint32_t length, uint32_t group) {
    const double now = rt_now();
    struct voice *slot = NULL;
    for (int i = 0; i < VOICES; i++) {
        struct voice *voice = &voices[i];
        // A host without sound never plays them to the end.
        if (voice->code && voice->due + 1e3 * code_seconds(voice->code, voice->length) + 1000 < now) end_voice(voice);
        if (!voice->code) slot = voice;
    }
    if (!slot || !length) return;
    *slot = (struct voice){.code = grow(NULL, length), .length = length, .due = now, .group = group};
    memcpy(slot->code, code, length);
}

static double music_wave(int wave, double turns, uint64_t sample) {
    const double phase = turns - floor(turns);
    switch (wave) {
        case 1: return 1.0 - 4.0 * fabs(phase - 0.5);
        case 2: return phase * 2.0 - 1.0;
        case 3: return sin(phase * 2.0 * PI);
        case 4:
        case 5: {
            uint32_t noise = (uint32_t)(wave == 4 ? (uint64_t)(turns * 2) : sample) ^ UINT32_C(0xa511e9b3);
            noise ^= noise >> 16;
            noise *= UINT32_C(0x7feb352d);
            noise ^= noise >> 15;
            return noise & 1 ? 1.0 : -1.0;
        }
        case 16:
        case 17:
        case 18: {
            // Tunable noise repeats 16, 32 or 64 square periods and leaves some silent.
            static const uint32_t periods[] = {UINT32_C(770763591), UINT32_C(3356908179)};
            const unsigned period = (unsigned)((uint64_t)floor(turns) & ((UINT64_C(16) << (wave - 16)) - 1));
            if (!(periods[period >> 5] >> (period & 31) & 1)) return 0;
            return phase < 0.5 ? 1.0 : -1.0;
        }
        default: return phase < (wave - 10) / 10.0 ? 1.0 : -1.0;
    }
}

static double next_sample(struct voice *voice) {
    for (; voice->step < voice->length; voice->step += INSTRUCTION) {
        const uint8_t *d = voice->code;
        const uint32_t n = voice->length, at = voice->step;
        const double duration = word_at(d, n, at + 4);
        const uint64_t end = (uint64_t)((voice->elapsed + duration) * (AUDIO_RATE / 1e3));
        if (voice->sample >= end) {
            voice->elapsed += duration;
            voice->first = end;
            continue;
        }
        const int wave = d[at];
        const double ratio = (double)(voice->sample - voice->first) / (double)(end - voice->first);
        const double frequency = word_at(d, n, at + 2) + ratio * (word_at(d, n, at + 10) - word_at(d, n, at + 2));
        const double level = word_at(d, n, at + 6) + ratio * (word_at(d, n, at + 8) - word_at(d, n, at + 6));
        const double value = is_wave(wave) ? music_wave(wave, voice->turns, voice->sample) : 0;
        voice->turns += frequency / AUDIO_RATE;
        voice->sample++;
        return value * level / 4096 * (wave >= 11 && wave <= 15 ? 0.5 : 1);
    }
    end_voice(voice);
    return 0;
}

void media_render(int16_t *samples, uint32_t count) {
    const double length = count * 1e3 / AUDIO_RATE, start = rt_now() - length;
    if (!(fabs(render_clock - start) < 60)) render_clock = start; // follow the program after a gap
    for (uint32_t i = 0; i < count; i++) {
        const double time = render_clock + i * 1e3 / AUDIO_RATE;
        double mixed = 0;
        for (int k = 0; k < VOICES; k++) {
            if (voices[k].code && voices[k].due <= time) mixed += next_sample(&voices[k]);
        }
        tone.gain += ((tone.on ? 1 : 0) - tone.gain) / (0.015 * AUDIO_RATE);
        if (tone.gain > 1e-4) {
            mixed += music_wave(1, tone.turns, 0) * tone.gain;
            tone.turns += tone.frequency / AUDIO_RATE;
        }
        samples[i] = (int16_t)lround(js_max(-1, js_min(mixed, 1)) * 32767);
    }
    render_clock += length;
}

// ---- music ----

V px_music_setVolume(V volume) { (void)volume; return UNDEF; } // the simulator only stores a constant
V px_music_setPitchPin(V pin) { (void)pin; return UNDEF; }
V px_music_setTone(V buffer) { (void)buffer; return UNDEF; }
V px_music_enableAmp(V enabled) { (void)enabled; return UNDEF; }
V px_music_forceOutput(V mode) { (void)mode; return UNDEF; }

static void end_tone(Task *task, V value) {
    (void)value;
    tone.on = false;
    task->has_resume = false;
    rt_resume(task->resume, UNDEF);
}

V px_music_playTone(V frequency, V ms) {
    const double pitch = js_num(frequency), duration = js_num(ms);
    if (!(pitch < 0) && isfinite(pitch)) {
        tone.on = true;
        tone.frequency = pitch;
    }
    const Resume resume = rt_get_resume();
    if (duration <= 0) {
        rt_resume(resume, UNDEF);
        return UNDEF;
    }
    Task *task = task_new(end_tone);
    task->resume = resume;
    task->has_resume = true;
    rt_set_timer(task, duration, false);
    return UNDEF;
}

// AudioContextManager.playInstructionsAsync. The steps are the simulator's promise steps:
// its delay() starts the timer one tick late, and three functions await the end.
static void wait_for_sound(Task *task, V value) {
    (void)value;
    switch (task->state++) {
        case 0: rt_set_timer(task, as_num(task->b), false); break;
        case 1:
        case 2:
        case 3: rt_next_tick(task, UNDEF); break;
        default: promise_resolve((Promise *)as_obj(task->a), UNDEF);
    }
}

// False when the simulator stops at a sound wave that does not exist.
static bool can_play(const Buffer *b) {
    for (uint32_t i = 0; i < b->len; i += INSTRUCTION) if (b->d[i] && !is_wave(b->d[i])) return false;
    return true;
}

V px_music_playInstructions(V instructions) {
    const Buffer *b = data_of(instructions);
    Promise *promise = promise_new();
    report_sound(b->d, b->len);
    if (!can_play(b)) return v_obj(promise); // its promise never resolves
    start_voice(b->d, b->len, 0);
    Task *task = task_new(wait_for_sound);
    task->a = v_obj(promise);
    task->b = v_num(1e3 * code_seconds(b->d, b->len));
    rt_next_tick(task, UNDEF);
    return v_obj(promise);
}

static int32_t sound_epoch; // changed by stopPlaying, which drops queued sounds

static void play_queued(Task *task, V value) {
    (void)value;
    if (task->state++ == 0) {
        rt_set_timer(task, js_num(task->b), false);
    } else if (task->i == sound_epoch && is_kind(task->a, K_BUFFER)) {
        const Buffer *b = as_buf(task->a);
        report_sound(b->d, b->len);
        if (can_play(b)) start_voice(b->d, b->len, 0);
    }
}

V px_music_queuePlayInstructions(V when, V instructions) {
    Task *task = task_new(play_queued);
    task->a = instructions;
    task->b = when;
    task->i = sound_epoch;
    rt_next_tick(task, UNDEF);
    return UNDEF;
}

// ---- songs ----

enum { SEQUENCER_STOP = 3243, SEQUENCER_TICK, SEQUENCER_STATE_CHANGE, SEQUENCER_LOOPED };
enum sequencer_state { STATE_STOP, STATE_PLAY, STATE_LOOP };

struct note_event { uint32_t start, end, at; uint8_t count; int velocity; }; // at: first note byte
struct track {
    bool is_drums;
    int id;
    uint32_t instrument;    // offset of a melodic instrument
    uint32_t *drums, drum_count, drum_capacity;
    struct note_event *notes;
    uint32_t note_count, note_capacity;
};
struct song {
    uint8_t *d;
    uint32_t length, track_count;
    double beats_per_minute, beats_per_measure, ticks_per_beat, measures;
    struct track *tracks;
};
struct sequencer {
    int32_t id;
    bool listening;         // the metronome was ready
    bool should_loop;
    enum sequencer_state state;
    double tick;
    struct song *song;
    uint32_t timer, group;
    double volume;
    double *track_volumes;
    uint32_t track_volume_count;
    struct { double *d; uint32_t count; } *drum_volumes;
    uint32_t drum_volume_count;
};
static struct sequencer **sequencers;
static uint32_t sequencer_count;
static bool sequencers_made;
static int32_t next_sequencer;

static int song_byte(const struct song *s, uint32_t i) { return byte_at(s->d, s->length, i); }
static uint32_t song_word(const struct song *s, uint32_t i) { return (uint32_t)word_at(s->d, s->length, i); }

static uint32_t read_note(const struct song *s, struct track *track, uint32_t at) {
    if (track->note_count == track->note_capacity) {
        track->note_capacity = track->note_capacity ? track->note_capacity * 2 : 16;
        track->notes = grow(track->notes, track->note_capacity * sizeof(*track->notes));
    }
    struct note_event *note = &track->notes[track->note_count++];
    *note = (struct note_event){song_word(s, at), song_word(s, at + 2), at + 5, (uint8_t)song_byte(s, at + 4), 128};
    return at + 5 + note->count;
}

static struct song *decode_song(const Buffer *b) { // music.decodeSong
    struct song *s = grow(NULL, sizeof(*s));
    *s = (struct song){.d = grow(NULL, b->len), .length = b->len};
    if (b->len) memcpy(s->d, b->d, b->len);
    s->beats_per_minute = song_word(s, 1);
    // A song that is cut off here has undefined lengths and never ends.
    s->beats_per_measure = s->length > 3 ? s->d[3] : (double)NAN;
    s->ticks_per_beat = s->length > 4 ? s->d[4] : (double)NAN;
    s->measures = s->length > 5 ? s->d[5] : (double)NAN;
    s->track_count = (uint32_t)song_byte(s, 6);
    s->tracks = grow(NULL, s->track_count * sizeof(*s->tracks));
    uint32_t at = 7;
    for (uint32_t i = 0; i < s->track_count; i++) {
        struct track *track = &s->tracks[i];
        *track = (struct track){.id = song_byte(s, at), .is_drums = song_byte(s, at + 1), .instrument = at + 4};
        const uint32_t head = song_word(s, at + 2);
        uint32_t next = at + 4;
        if (track->is_drums) {
            while (next < at + 4 + head) {
                if (track->drum_count == track->drum_capacity) {
                    track->drum_capacity = track->drum_capacity ? track->drum_capacity * 2 : 16;
                    track->drums = grow(track->drums, track->drum_capacity * sizeof(*track->drums));
                }
                track->drums[track->drum_count++] = next;
                next += 5 + 7 * (uint32_t)song_byte(s, next);
            }
            const uint32_t notes = song_word(s, next);
            next += 2;
            while (next < at + 4 + head + notes) next = read_note(s, track, next);
        } else {
            const uint32_t list = at + 4 + head, notes = song_word(s, list);
            next = list + 2;
            while (next < list + 2 + notes) next = read_note(s, track, next);
        }
        at = next;
    }
    while (at < s->length) { // note velocities
        struct track *track = NULL;
        for (uint32_t i = 0; i < s->track_count && !track; i++)
            if (s->tracks[i].id == s->d[at]) track = &s->tracks[i];
        if (!track) break;
        for (uint32_t i = 0; i < track->note_count; i++)
            track->notes[i].velocity = at + i + 1 < s->length ? s->d[at + i + 1] : 128;
        at += track->note_count + 1;
    }
    return s;
}

static void free_song(struct song *s) {
    if (!s) return;
    for (uint32_t i = 0; i < s->track_count; i++) {
        free(s->tracks[i].drums);
        free(s->tracks[i].notes);
    }
    free(s->tracks);
    free(s->d);
    free(s);
}

struct envelope { double attack, decay, sustain, release, amplitude; };
struct instrument { int waveform; struct envelope amp, pitch; double amp_rate, amp_depth, pitch_rate, pitch_depth; int octave; };

static struct envelope read_envelope(const struct song *s, uint32_t at) {
    return (struct envelope){song_word(s, at), song_word(s, at + 2), song_word(s, at + 4), song_word(s, at + 6),
        song_word(s, at + 8)};
}
static struct instrument read_instrument(const struct song *s, uint32_t at) {
    return (struct instrument){song_byte(s, at), read_envelope(s, at + 1), read_envelope(s, at + 11),
        song_byte(s, at + 21), song_word(s, at + 22), song_byte(s, at + 24), song_word(s, at + 25), song_byte(s, at + 27)};
}

static double envelope_at(const struct envelope *e, double time, double length) {
    if (time > length) {
        const double level = envelope_at(e, length, length);
        return time - length > e->release ? 0 : level - level / e->release * (time - length);
    }
    if (time < e->attack) return e->amplitude / e->attack * time;
    if (time < e->attack + e->decay)
        return e->amplitude - (e->amplitude - e->sustain / 1024 * e->amplitude) / e->decay * (time - e->attack);
    return e->sustain / 1024 * e->amplitude;
}
static double wobble_at(double rate, double depth, double time) { return cos(time / 1e3 * rate * 2 * PI) * depth; }

static int32_t pitch_at(const struct instrument *in, double note, double length, double time) {
    double change = 0;
    if (in->pitch.amplitude != 0) change += envelope_at(&in->pitch, time, length);
    if (in->pitch_depth != 0) change += wobble_at(in->pitch_rate, in->pitch_depth, time);
    return js_int_d(js_max(note + change, 0));
}
static int32_t level_at(const struct instrument *in, double length, double time, double volume) {
    double level = 0;
    if (in->amp.amplitude != 0) level += envelope_at(&in->amp, time, length);
    if (in->amp_depth != 0) level += wobble_at(in->amp_rate, in->amp_depth, time);
    return js_int_d(js_max(js_min(level, in->amp.amplitude), 0) / 1024 * volume);
}

static void put_word(uint8_t *d, double value) {
    const uint16_t word = (uint16_t)js_int_d(value);
    d[0] = (uint8_t)word;
    d[1] = (uint8_t)(word >> 8);
}
static uint32_t put_step(uint8_t *d, uint32_t at, double length, double from, double to, int wave, double low, double high) {
    if (!(length > 0)) return at;
    d[at] = (uint8_t)wave;
    d[at + 1] = 0;
    put_word(d + at + 2, low);
    put_word(d + at + 4, length);
    put_word(d + at + 6, js_int_d(255 * from) >> 6);
    put_word(d + at + 8, js_int_d(255 * to) >> 6);
    put_word(d + at + 10, high);
    return at + INSTRUCTION;
}

static double next_edge(double now, const struct envelope *e, double length, double end) {
    const double body = e->attack + e->decay;
    return now < body && body < length ? body : now < length ? length : end;
}
static double next_pitch_edge(double now, const struct envelope *e, double length, double end) {
    const double body = e->attack + e->decay;
    return now < body && body < length ? body : now < length ? length :
        now < length + e->release ? js_min(end, length + e->release) : end;
}

static void play_note(const struct instrument *in, double note, double length, double volume, uint32_t group) {
    const double end = length + in->amp.release; // music.renderInstrument
    if (!(end < 1e7)) return;
    const double amp_step = in->amp_depth != 0 ? js_max(500 / in->amp_rate, 50) : 50;
    const double pitch_step = in->pitch_depth != 0 ? js_max(500 / in->pitch_rate, 50) : 50;
    double amp = in->amp.attack, pitch = in->pitch.amplitude != 0 ? in->pitch.attack : end;
    double pitch_wave = in->pitch_depth != 0 ? pitch_step : end, amp_wave = in->amp_depth != 0 ? amp_step : end;
    uint8_t *code = NULL;
    uint32_t at = 0, capacity = 0;
    int32_t level = level_at(in, length, 0, volume), hz = pitch_at(in, note, length, 0);
    double now = 0, last = 0;
    while (now < end) {
        if (amp <= pitch && amp <= pitch_wave && amp <= amp_wave) {
            now = amp;
            amp = next_edge(now, &in->amp, length, end);
        } else if (pitch <= pitch_wave && pitch <= amp_wave && pitch < end) {
            now = pitch;
            pitch = next_pitch_edge(now, &in->pitch, length, end);
        } else if (pitch_wave <= amp_wave && pitch_wave < end) {
            now = pitch_wave;
            pitch_wave += pitch_step;
        } else if (amp_wave < end) {
            now = amp_wave;
            amp_wave += amp_step;
        } else {
            now = now < length ? length : end;
        }
        if (now - last >= 5) {
            if (at + 2 * INSTRUCTION > capacity) code = grow(code, capacity = capacity * 2 + 16 * INSTRUCTION);
            const int32_t next_level = level_at(in, length, now, volume), next_hz = pitch_at(in, note, length, now);
            at = put_step(code, at, js_int_d(now - last), level, next_level, in->waveform, hz, next_hz);
            level = next_level;
            hz = next_hz;
            last = now;
        }
        if (now >= end) break;
        if (amp <= now) amp = next_edge(now, &in->amp, length, end);
        if (pitch <= now) pitch = next_pitch_edge(now, &in->pitch, length, end);
        while (amp_wave <= now) amp_wave += amp_step;
        while (pitch_wave <= now) pitch_wave += pitch_step;
    }
    if (level) {
        if (at + INSTRUCTION > capacity) code = grow(code, at + INSTRUCTION);
        at = put_step(code, at, 10, level, 0, in->waveform, hz, hz);
    }
    report_sound(code, at);
    if (is_wave(in->waveform)) start_voice(code, at, group);
    free(code);
}

static void play_drum(const struct song *s, uint32_t drum, double volume, uint32_t group) { // renderDrumInstrument
    const uint32_t count = (uint32_t)song_byte(s, drum);
    double hz = song_word(s, drum + 1), level = song_word(s, drum + 3);
    if (!count) return;
    uint8_t code[256 * INSTRUCTION] = {0};
    int wave = 0;
    for (uint32_t i = 0; i < count; i++) {
        const uint32_t at = drum + 5 + 7 * i;
        wave = song_byte(s, at);
        const double next_hz = song_word(s, at + 1), next_level = song_word(s, at + 3);
        put_step(code, i * INSTRUCTION, song_word(s, at + 5), level / 1024 * volume, next_level / 1024 * volume, wave,
            hz, next_hz);
        level = next_level;
        hz = next_hz;
    }
    put_step(code, count * INSTRUCTION, 10, level / 1024 * volume, 0, wave, hz, hz);
    report_sound(code, (count + 1) * INSTRUCTION);
    start_voice(code, (count + 1) * INSTRUCTION, group);
}

static const uint16_t NOTE_FREQUENCIES[] = {
    31, 33, 35, 37, 39, 41, 44, 46, 49, 52, 55, 58, 62, 65, 69, 73, 78, 82, 87, 92, 98, 104, 110, 117, 123, 131, 139,
    147, 156, 165, 175, 185, 196, 208, 220, 233, 247, 262, 277, 294, 311, 330, 349, 370, 392, 415, 440, 466, 494, 523,
    554, 587, 622, 659, 698, 740, 784, 831, 880, 932, 988, 1047, 1109, 1175, 1245, 1319, 1397, 1480, 1568, 1661, 1760,
    1865, 1976, 2093, 2217, 2349, 2489, 2637, 2794, 2960, 3136, 3322, 3520, 3729, 3951, 4186, 4435, 4699, 4978, 5274,
    5588, 5920, 6272, 6645, 7040, 7459, 7902
};

static double ticks_to_ms(const struct song *s, double ticks) {
    return 6e4 / s->beats_per_minute / s->ticks_per_beat * ticks;
}

static void play_tick(const struct sequencer *q) {
    const struct song *s = q->song;
    for (uint32_t i = 0; i < s->track_count; i++) {
        const struct track *track = &s->tracks[i];
        for (uint32_t k = 0; k < track->note_count && track->notes[k].start <= q->tick; k++) {
            const struct note_event *note = &track->notes[k];
            if (note->start != q->tick) continue;
            const double volume = q->volume * ((i < q->track_volume_count ? q->track_volumes[i] : 1024) / 1024) *
                (note->velocity / 128.0);
            const struct instrument in = track->is_drums ? (struct instrument){0} : read_instrument(s, track->instrument);
            for (uint32_t n = 0; n < note->count; n++) {
                const int value = song_byte(s, note->at + n);
                if (track->is_drums) {
                    const double drum = i < q->drum_volume_count && (uint32_t)value < q->drum_volumes[i].count ?
                        q->drum_volumes[i].d[value] : 1024;
                    if ((uint32_t)value < track->drum_count)
                        play_drum(s, track->drums[value], volume * (drum / 1024), q->group);
                } else {
                    const int key = (value & 63) + 12 * (in.octave - 2);
                    const int known = (int)(sizeof(NOTE_FREQUENCIES) / sizeof(*NOTE_FREQUENCIES));
                    play_note(&in, key >= 0 && key < known ? NOTE_FREQUENCIES[key] : (double)NAN,
                        ticks_to_ms(s, (double)note->end - note->start), volume, q->group);
                }
            }
        }
    }
}

static struct sequencer *sequencer_by_id(double id) {
    for (uint32_t i = 0; i < sequencer_count; i++) if (sequencers[i]->id == id) return sequencers[i];
    return NULL;
}
static struct sequencer *lookup_sequencer(V id) {
    if (!sequencers_made) rt_throw("sequencers is not iterable");
    return is_num(id) ? sequencer_by_id(as_num(id)) : NULL;
}

static void sequencer_event(const struct sequencer *q, int event) {
    if (q->listening) rt_event(v_int(event), v_int(q->id), NULLV);
}

static void stop_sequencer(struct sequencer *q, bool finish_notes) {
    if (q->state == STATE_STOP) return;
    q->state = STATE_STOP;
    if (q->timer) rt_clear_timer(q->timer);
    q->timer = 0;
    sequencer_event(q, SEQUENCER_STOP);
    sequencer_event(q, SEQUENCER_STATE_CHANGE);
    for (int i = 0; !finish_notes && i < VOICES; i++)
        if (voices[i].code && voices[i].group == q->group) end_voice(&voices[i]);
}

static void free_sequencer(struct sequencer *q) {
    free_song(q->song);
    free(q->track_volumes);
    for (uint32_t i = 0; i < q->drum_volume_count; i++) free(q->drum_volumes[i].d);
    free(q->drum_volumes);
    free(q);
}

static void on_tick(Task *task, V value) {
    (void)value;
    struct sequencer *q = sequencer_by_id(task->i);
    if (!q || q->state == STATE_STOP) return;
    const struct song *s = q->song;
    play_tick(q);
    sequencer_event(q, SEQUENCER_TICK);
    if (!(++q->tick >= s->measures * s->beats_per_measure * s->ticks_per_beat)) return;
    if (q->state == STATE_LOOP) {
        q->tick = 0;
        sequencer_event(q, SEQUENCER_LOOPED);
    } else {
        stop_sequencer(q, true);
    }
}

// The metronome is a web worker: it reports back in a later task, then two functions await it.
static void sequencer_ready(Task *task, V value) {
    (void)value;
    struct sequencer *q = sequencer_by_id(task->i);
    if (!task->state && !q) return; // its worker was ended first, so nothing resolves the promise
    if (task->state++ < 2) {
        rt_next_tick(task, UNDEF);
        return;
    }
    if (q) q->listening = true;
    promise_resolve((Promise *)as_obj(task->a), v_int(task->i));
}

V px_music__createSequencer(void) {
    sequencers_made = true;
    struct sequencer *q = grow(NULL, sizeof(*q));
    *q = (struct sequencer){.id = next_sequencer++, .volume = 1024};
    sequencers = grow(sequencers, (sequencer_count + 1) * sizeof(*sequencers));
    sequencers[sequencer_count++] = q;
    Promise *promise = promise_new();
    Task *task = task_new(sequencer_ready);
    task->a = v_obj(promise);
    task->i = q->id;
    rt_set_timer(task, 0, false);
    return v_obj(promise);
}

V px_music__sequencerState(V id) {
    const struct sequencer *q = lookup_sequencer(id);
    static const char *const names[] = {"stop", "play", "loop"};
    return q ? str_c(names[q->state]) : UNDEF;
}

V px_music__sequencerCurrentTick(V id) {
    const struct sequencer *q = lookup_sequencer(id);
    return q ? v_num(q->tick) : UNDEF;
}

V px_music__sequencerPlaySong(V id, V song, V loop) {
    struct song *decoded = decode_song(data_of(song));
    if (!sequencers_made) free_song(decoded);
    struct sequencer *q = lookup_sequencer(id);
    if (!q) {
        free_song(decoded);
        return UNDEF;
    }
    stop_sequencer(q, false);
    if (loop != UNDEF) q->should_loop = js_truthy(loop);
    q->tick = 0;
    free_song(q->song);
    q->song = decoded;
    q->group = ++last_group;
    // The worker's setInterval takes whole milliseconds, and browsers repeat no faster than every 4.
    const int32_t interval = js_int_d(ticks_to_ms(decoded, 1));
    Task *task = task_new(on_tick);
    task->i = q->id;
    q->timer = rt_set_timer(task, interval < 4 ? 4 : interval, true);
    q->state = q->should_loop ? STATE_LOOP : STATE_PLAY;
    sequencer_event(q, SEQUENCER_STATE_CHANGE);
    return UNDEF;
}

V px_music__sequencerStop(V id) {
    struct sequencer *q = lookup_sequencer(id);
    if (q) stop_sequencer(q, false);
    return UNDEF;
}

static double limit_volume(V volume) { return js_min(js_max(js_num(volume), 0), 1024); }

V px_music__sequencerSetVolume(V id, V volume) {
    struct sequencer *q = lookup_sequencer(id);
    if (q) q->volume = limit_volume(volume);
    return UNDEF;
}

V px_music__sequencerSetVolumeForAll(V volume) {
    if (!sequencers_made) rt_throw("sequencers is not iterable");
    for (uint32_t i = 0; i < sequencer_count; i++) sequencers[i]->volume = limit_volume(volume);
    return UNDEF;
}

enum { MAX_TRACKS = 256 }; // a song has no more tracks or drums
static void set_volume_at(double **list, uint32_t *count, uint32_t at, double volume) {
    if (at >= *count) {
        *list = grow(*list, (at + 1) * sizeof(**list));
        while (*count <= at) (*list)[(*count)++] = 1024;
    }
    (*list)[at] = volume;
}

V px_music__sequencerSetTrackVolume(V id, V track, V volume) {
    struct sequencer *q = lookup_sequencer(id);
    if (q && is_index(js_num(track), MAX_TRACKS))
        set_volume_at(&q->track_volumes, &q->track_volume_count, js_uint(track), limit_volume(volume));
    return UNDEF;
}

V px_music__sequencerSetDrumTrackVolume(V id, V track, V drum, V volume) {
    struct sequencer *q = lookup_sequencer(id);
    if (!q) return UNDEF;
    const double row = js_num(track);
    // The simulator adds the lists before this one but not the list itself.
    if (!(row < q->drum_volume_count)) {
        if (is_index(row, MAX_TRACKS)) {
            q->drum_volumes = grow(q->drum_volumes, ((uint32_t)row + 1) * sizeof(*q->drum_volumes));
            while (q->drum_volume_count < row) {
                q->drum_volumes[q->drum_volume_count].d = NULL;
                q->drum_volumes[q->drum_volume_count++].count = 0;
            }
        }
        rt_no_property(UNDEF, "length");
    }
    if (!is_index(row, q->drum_volume_count)) rt_no_property(UNDEF, "length");
    if (is_index(js_num(drum), MAX_TRACKS))
        set_volume_at(&q->drum_volumes[(uint32_t)row].d, &q->drum_volumes[(uint32_t)row].count, js_uint(drum),
            limit_volume(volume));
    return UNDEF;
}

V px_music__sequencerDispose(V id) {
    struct sequencer *q = lookup_sequencer(id);
    if (!q) return UNDEF;
    stop_sequencer(q, false);
    uint32_t i = 0;
    while (sequencers[i] != q) i++;
    memmove(sequencers + i, sequencers + i + 1, (--sequencer_count - i) * sizeof(*sequencers));
    free_sequencer(q);
    return UNDEF;
}

V px_music_stopPlaying(void) {
    sound_epoch++;
    tone.on = false;
    for (int i = 0; i < VOICES; i++) if (voices[i].code) end_voice(&voices[i]);
    for (uint32_t i = 0; i < sequencer_count; i++) {
        stop_sequencer(sequencers[i], false);
        free_sequencer(sequencers[i]);
    }
    sequencer_count = 0;
    return UNDEF;
}

// ---- Keyboard ----

enum { KEYBOARD_CHANGE = 7339, KEYBOARD_ENTER, KEYBOARD_CANCEL };
enum { INTERNAL_KEY_UP = 2050 };

// The text field stays readable after it leaves the page, and only a new prompt replaces it.
static struct {
    bool made, attached, number_only, edited;
    uint16_t *text;
    uint32_t length, cursor;
    int32_t limit;
} prompt;
static bool keys_disabled;

static void keyboard_event(int event) { rt_event(v_int(event), v_int(0), NULLV); }

V px_Keyboard_promptForText(V maxLength, V numberOnly) {
    keys_disabled = true;
    static const uint8_t keys[] = {5, 6, 2, 3, 4, 1, 7}; // A, B, Up, Right, Down, Left, Menu
    for (unsigned i = 0; i < sizeof(keys); i++) {
        rt_event(v_int(INTERNAL_KEY_UP), v_int(keys[i]), NULLV);
        rt_event(v_int(INTERNAL_KEY_UP), v_int(0), NULLV);
    }
    free(prompt.text);
    memset(&prompt, 0, sizeof(prompt));
    prompt.made = true;
    prompt.limit = js_int(maxLength);
    if (prompt.limit < 0) rt_throw("Failed to set the 'maxLength' property on 'HTMLInputElement': "
        "The value provided (%d) is not positive or 0.", prompt.limit);
    prompt.attached = true;
    prompt.number_only = js_truthy(numberOnly);
    return UNDEF;
}

V px_Keyboard_cancelTextPrompt(void) {
    prompt.attached = false;
    keys_disabled = false;
    return UNDEF;
}

V px_Keyboard_cancelSystemKeyboard(void) {
    if (!prompt.made) return UNDEF;
    px_Keyboard_cancelTextPrompt();
    keyboard_event(KEYBOARD_CANCEL);
    return UNDEF;
}

V px_Keyboard_getTextPromptString(void) { return str_new(prompt.text, prompt.length); }
V px_Keyboard_getTextPromptSelectionStart(void) { return v_int(prompt.cursor); }
V px_Keyboard_getTextPromptSelectionEnd(void) { return v_int(prompt.cursor); }
V px_Keyboard_focusTextInput(void) { return UNDEF; }
V px_Keyboard_isSystemKeyboardSupported(void) { return TRUEV; }
V px_Keyboard_getLocalizedInstructions(void) {
    return str_c("Type your response using your keyboard and hit ENTER");
}

bool media_keys_disabled(void) { return keys_disabled; }
bool media_text_active(void) { return prompt.attached; }

static void validate_number(void) {
    uint32_t length = 0;
    bool point = false;
    for (uint32_t i = 0; i < prompt.length; i++) {
        const uint16_t c = prompt.text[i];
        if (c == '-' ? length != 0 : c == '.' ? point : c < '0' || c > '9') continue;
        point = point || c == '.';
        prompt.text[length++] = c;
    }
    if (length == prompt.length) return;
    prompt.length = prompt.cursor = length; // setting input.value moves the cursor to the end
}

static bool is_pair(uint32_t at) { // a surrogate pair starts here
    return at + 1 < prompt.length && (prompt.text[at] & 0xfc00) == 0xd800 && (prompt.text[at + 1] & 0xfc00) == 0xdc00;
}

void media_text_insert(const char *utf8) {
    if (!prompt.attached) return;
    const Str *s = as_str(str_utf8(utf8, strlen(utf8)));
    uint32_t count = s->len, room = (uint32_t)prompt.limit > prompt.length ? (uint32_t)prompt.limit - prompt.length : 0;
    if (count > room) {
        count = room;
        if (count && (s->d[count - 1] & 0xfc00) == 0xd800) count--;
    }
    if (!count) return;
    prompt.text = grow(prompt.text, (prompt.length + count) * sizeof(*prompt.text));
    memmove(prompt.text + prompt.cursor + count, prompt.text + prompt.cursor,
        (prompt.length - prompt.cursor) * sizeof(*prompt.text));
    memcpy(prompt.text + prompt.cursor, s->d, count * sizeof(*prompt.text));
    prompt.length += count;
    prompt.cursor += count;
    prompt.edited = true;
}

static void erase_text(uint32_t from, uint32_t to) {
    if (from == to) return;
    memmove(prompt.text + from, prompt.text + to, (prompt.length - to) * sizeof(*prompt.text));
    prompt.length -= to - from;
    prompt.cursor = from;
    prompt.edited = true;
}

void media_text_key(enum media_key key, bool down) {
    if (!prompt.attached) return;
    if (!down) {
        if (key == MEDIA_KEY_ENTER || key == MEDIA_KEY_ESCAPE) {
            px_Keyboard_cancelTextPrompt();
            keyboard_event(KEYBOARD_ENTER);
        } else if (prompt.number_only) {
            validate_number();
        }
        keyboard_event(KEYBOARD_CHANGE);
        return;
    }
    keyboard_event(KEYBOARD_CHANGE);
    if (prompt.number_only) validate_number();
    const uint32_t at = prompt.cursor;
    const uint32_t before = at ? at - (at > 1 && is_pair(at - 2) ? 2 : 1) : 0;
    const uint32_t after = at < prompt.length ? at + (is_pair(at) ? 2 : 1) : at;
    switch (key) {
        case MEDIA_KEY_ENTER:
            if (!prompt.edited) break;
            prompt.edited = false;
            if (prompt.number_only) validate_number();
            keyboard_event(KEYBOARD_CHANGE); // the field's change event
            break;
        case MEDIA_KEY_BACKSPACE: erase_text(before, at); break;
        case MEDIA_KEY_DELETE: erase_text(at, after); break;
        case MEDIA_KEY_LEFT: prompt.cursor = before; break;
        case MEDIA_KEY_RIGHT: prompt.cursor = after; break;
        case MEDIA_KEY_HOME: prompt.cursor = 0; break;
        case MEDIA_KEY_END: prompt.cursor = prompt.length; break;
        default: break;
    }
}

// ---- module ----

void media_init(void) {
    while (setting_count) delete_setting(setting_count - 1);
    settings_size = 0;
    load_settings();
    for (int i = 0; i < VOICES; i++) if (voices[i].code) end_voice(&voices[i]);
    memset(&tone, 0, sizeof(tone));
    render_clock = -1e9;
    for (uint32_t i = 0; i < sequencer_count; i++) free_sequencer(sequencers[i]);
    sequencer_count = 0;
    sequencers_made = false;
    next_sequencer = 0;
    free(prompt.text);
    memset(&prompt, 0, sizeof(prompt));
    keys_disabled = false;
}

// Nothing here keeps a value: timers and promises hold their tasks, the rest is copied.
void media_mark(void) {}
