// SPDX-License-Identifier: BSD-3-Clause
// Images: the simulator's RefImage, ImageMethods and image (sim.js), function by function.
// Coordinates stay doubles until the simulator converts them with |0, so that fractional,
// huge and missing (NaN) arguments behave the same.
#include "runtime.h"
#ifdef __clang__
#pragma STDC FP_CONTRACT OFF
#endif

void images_init(void) {}

// ---- arguments ----
// `key` is the property the simulator would read first.
static Image *image_arg(V v, const char *key) {
    if (is_kind(v, K_IMAGE)) return as_img(v);
    if (is_nullish(v)) rt_no_property(v, key);
    rt_throw("%s is not a function", key);
}

typedef struct Bytes { uint8_t *d; uint32_t len; bool is_static; } Bytes;
static Bytes bytes_arg(V v) { // v.data of a buffer (or an image)
    if (is_kind(v, K_BUFFER)) return (Bytes){as_buf(v)->d, as_buf(v)->len, as_buf(v)->is_static};
    if (is_kind(v, K_IMAGE)) {
        const Image *img = as_img(v);
        return (Bytes){img->d, (uint32_t)img->w * (uint32_t)img->h_, img->is_static};
    }
    if (is_nullish(v)) rt_no_property(v, "data");
    rt_no_property(UNDEF, "length");
}
static inline uint32_t byte_at(const Bytes *b, int64_t i) { return i >= 0 && i < b->len ? b->d[i] : 0; }

static V arg_at(V args, uint32_t i) { // args.getAt(i)
    if (!is_kind(args, K_ARRAY)) {
        if (is_nullish(args)) rt_no_property(args, "getAt");
        rt_throw("args.getAt is not a function");
    }
    const Array *a = as_arr(args);
    return i < a->len ? a->d[i] : UNDEF;
}
static inline double num_at(V args, uint32_t i) { return js_num(arg_at(args, i)); }
static inline double int_at(V args, uint32_t i) { return js_int(arg_at(args, i)); }

// Math.min and Math.max: NaN wins.
static inline double js_min(double a, double b) { return a != a || b != b ? NAN : a < b ? a : b; }
static inline double js_max(double a, double b) { return a != a || b != b ? NAN : a > b ? a : b; }
static inline int32_t shl(double v, int by) { return (int32_t)((uint32_t)js_int_d(v) << by); }
static inline int32_t low16(V v) { return (int32_t)(js_uint(v) << 16) >> 16; }
static inline int32_t high16(V v) { return js_int(v) >> 16; }
static inline uint8_t color_of(V c) { return (uint8_t)js_uint(c); }

// ---- RefImage ----
static inline int64_t image_size(const Image *img) { return (int64_t)img->w * img->h_; }
static inline void make_writable(Image *img) { img->revision++; img->is_static = false; }
static inline bool in_range(const Image *img, int32_t x, int32_t y) {
    return x >= 0 && x < img->w && y >= 0 && y < img->h_;
}
static inline uint8_t get_pixel(const Image *img, double x, double y) {
    const int32_t xi = js_int_d(x), yi = js_int_d(y);
    return in_range(img, xi, yi) ? img->d[xi + (int64_t)yi * img->w] : 0;
}
static inline void set_pixel(Image *img, double x, double y, uint8_t c) {
    make_writable(img);
    const int32_t xi = js_int_d(x), yi = js_int_d(y);
    if (in_range(img, xi, yi)) img->d[xi + (int64_t)yi * img->w] = c;
}
static inline void store(Image *img, int64_t at, uint8_t c) { // img.data[at] = c
    if (at >= 0 && at < image_size(img)) img->d[at] = c;
}
static inline int32_t clamp_to(double v, int32_t size) {
    const int32_t i = js_int_d(v);
    return i < 0 ? 0 : i >= size ? size - 1 : i;
}

V px_ImageMethods_XX(V x) { return v_int(low16(x)); }
V px_ImageMethods_YY(V x) { return v_int(high16(x)); }

static const Image *image_property(V v, const char *key) { // NULL: the property is undefined
    if (is_nullish(v)) rt_no_property(v, key);
    return is_kind(v, K_IMAGE) ? as_img(v) : NULL;
}
V px_ImageMethods_width(V v) {
    const Image *img = image_property(v, "_width");
    return img ? v_int(img->w) : UNDEF;
}
V px_ImageMethods_height(V v) {
    const Image *img = image_property(v, "_height");
    return img ? v_int(img->h_) : UNDEF;
}
V px_ImageMethods_isMono(V v) {
    const Image *img = image_property(v, "_bpp");
    return v_bool(img && img->bpp == 1);
}
V px_ImageMethods_revision(V v) {
    const Image *img = image_property(v, "revision");
    return img ? v_int(img->revision) : UNDEF;
}
V px_ImageMethods_isStatic(V v) { return v_bool(image_arg(v, "gcIsStatic")->is_static); }

V px_ImageMethods_setPixel(V v, V x, V y, V c) {
    Image *img = image_arg(v, "makeWritable");
    set_pixel(img, js_num(x), js_num(y), color_of(c));
    return UNDEF;
}
V px_ImageMethods_getPixel(V v, V x, V y) {
    return v_int(get_pixel(image_arg(v, "inRange"), js_num(x), js_num(y)));
}

// ---- rectangles ----
static void fill_bytes(Image *img, uint8_t c) {
    if (image_size(img)) memset(img->d, c, (size_t)image_size(img));
}
V px_ImageMethods_fill(V v, V c) {
    Image *img = image_arg(v, "makeWritable");
    make_writable(img);
    fill_bytes(img, color_of(c));
    return UNDEF;
}

// Everything after the simulator's test for w == 0 || h == 0.
static void fill_area(Image *img, double x, double y, double w, double h, uint8_t c) {
    if (x >= img->w || y >= img->h_ || x + w - 1 < 0 || y + h - 1 < 0) return;
    make_writable(img);
    if (!image_size(img)) return;
    const int32_t x2 = clamp_to(x + w - 1, img->w), y2 = clamp_to(y + h - 1, img->h_);
    const int32_t x1 = clamp_to(x, img->w), y1 = clamp_to(y, img->h_);
    if (x2 < x1) return;
    for (int32_t row = y1; row <= y2; row++)
        memset(img->d + x1 + (int64_t)row * img->w, c, (size_t)(x2 - x1 + 1));
}
static void fill_rect(Image *img, double x, double y, double w, double h, uint8_t c) {
    if (w != 0 && h != 0) fill_area(img, x, y, w, h, c);
}
V px_ImageMethods_fillRect(V v, V x, V y, V w, V h, V c) {
    // null == 0 is false, although null counts as 0 afterwards.
    if (js_loose(w, v_num(0)) || js_loose(h, v_num(0))) return UNDEF;
    fill_area(image_arg(v, "_width"), js_num(x), js_num(y), js_num(w), js_num(h), color_of(c));
    return UNDEF;
}
V px_ImageMethods__fillRect(V v, V xy, V wh, V c) {
    if (!low16(wh) || !high16(wh)) return UNDEF;
    fill_area(image_arg(v, "_width"), low16(xy), high16(xy), low16(wh), high16(wh), color_of(c));
    return UNDEF;
}

static void map_rect(V v, double x, double y, double w, double h, V c) {
    const Bytes map = bytes_arg(c);
    if (map.len < 16) return;
    Image *img = image_arg(v, "makeWritable");
    make_writable(img);
    if (!image_size(img)) return;
    const int32_t x2 = clamp_to(x + w - 1, img->w), y2 = clamp_to(y + h - 1, img->h_);
    const int32_t x1 = clamp_to(x, img->w), y1 = clamp_to(y, img->h_);
    for (int32_t row = y1; row <= y2; row++) {
        uint8_t *d = img->d + (int64_t)row * img->w;
        for (int32_t i = x1; i <= x2; i++) d[i] = (uint8_t)byte_at(&map, d[i]);
    }
}
V px_ImageMethods_mapRect(V v, V x, V y, V w, V h, V c) {
    map_rect(v, js_num(x), js_num(y), js_num(w), js_num(h), c);
    return UNDEF;
}
V px_ImageMethods__mapRect(V v, V xy, V wh, V c) {
    map_rect(v, low16(xy), high16(xy), low16(wh), high16(wh), c);
    return UNDEF;
}

// ---- whole images ----
V px_ImageMethods_equals(V v, V other) {
    if (!js_truthy(other)) return FALSEV;
    const Image *img = image_arg(v, "_bpp");
    if (!is_kind(other, K_IMAGE)) return FALSEV;
    const Image *o = as_img(other);
    if (img->bpp != o->bpp || img->w != o->w || img->h_ != o->h_) return FALSEV;
    return v_bool(!image_size(img) || !memcmp(img->d, o->d, (size_t)image_size(img)));
}

// Columns from x on, one after the other, to or from a buffer. Neither marks the image as changed.
static void copy_rows(V v, V column, V buffer, bool to_buffer) {
    Image *img = image_arg(v, "inRange");
    int32_t x = js_int(column);
    if (!in_range(img, x, 0)) return;
    const Bytes b = bytes_arg(buffer);
    const int64_t available = (int64_t)(img->w - x) * img->h_;
    const int64_t len = b.len < available ? b.len : available;
    int64_t at = x;
    int32_t row = 0;
    for (int64_t i = 0; i < len; i++) {
        if (row++ >= img->h_) {
            row = 1;
            at = ++x;
        }
        if (to_buffer) b.d[i] = img->d[at];
        else img->d[at] = b.d[i];
        at += img->w;
    }
}
V px_ImageMethods_getRows(V v, V x, V dst) { copy_rows(v, x, dst, true); return UNDEF; }
V px_ImageMethods_setRows(V v, V x, V src) { copy_rows(v, x, src, false); return UNDEF; }

static V clone_image(const Image *img) {
    const V r = img_new(img->w, img->h_, img->bpp);
    if (image_size(img)) memcpy(as_img(r)->d, img->d, (size_t)image_size(img));
    return r;
}
V px_ImageMethods_clone(V v) { return clone_image(image_arg(v, "_width")); }

V px_ImageMethods_flipX(V v) {
    Image *img = image_arg(v, "makeWritable");
    make_writable(img);
    for (int32_t y = 0; y < img->h_; y++) {
        uint8_t *d = img->d + (int64_t)y * img->w;
        for (int32_t a = 0, b = img->w - 1; a < b; a++, b--) {
            const uint8_t c = d[a];
            d[a] = d[b];
            d[b] = c;
        }
    }
    return UNDEF;
}
V px_ImageMethods_flipY(V v) {
    Image *img = image_arg(v, "makeWritable");
    make_writable(img);
    for (int32_t a = 0, b = img->h_ - 1; a < b; a++, b--) {
        uint8_t *top = img->d + (int64_t)a * img->w, *bottom = img->d + (int64_t)b * img->w;
        for (int32_t x = 0; x < img->w; x++) {
            const uint8_t c = top[x];
            top[x] = bottom[x];
            bottom[x] = c;
        }
    }
    return UNDEF;
}
V px_ImageMethods_transposed(V v) {
    const Image *img = image_arg(v, "_width");
    const V r = img_new(img->h_, img->w, img->bpp);
    int64_t src = 0;
    // The simulator steps by w, not by h, so images that are not square come out scrambled.
    for (int32_t i = 0; i < img->h_; i++)
        for (int32_t j = 0; j < img->w; j++) store(as_img(r), i + (int64_t)j * img->w, img->d[src++]);
    return r;
}
V px_ImageMethods_copyFrom(V v, V source) {
    Image *img = image_arg(v, "_width");
    const Image *from = image_property(source, "_width");
    if (!from || img->w != from->w || img->h_ != from->h_ || img->bpp != from->bpp) return UNDEF;
    if (image_size(img)) memmove(img->d, from->d, (size_t)image_size(img));
    return UNDEF;
}
V px_ImageMethods_replace(V v, V from, V to) {
    Image *img = image_arg(v, "data");
    const uint8_t c = js_uint(to) & 0xf;
    bool same[256];
    for (int i = 0; i < 256; i++) same[i] = js_loose(v_int(i), from);
    for (int64_t i = 0, n = image_size(img); i < n; i++) if (same[img->d[i]]) img->d[i] = c;
    return UNDEF;
}

static V doubled_x(const Image *img) {
    const V r = img_new(img->w * 2, img->h_, img->bpp);
    uint8_t *d = as_img(r)->d;
    for (int64_t i = 0, n = image_size(img); i < n; i++) d[2 * i] = d[2 * i + 1] = img->d[i];
    return r;
}
static V doubled_y(const Image *img) {
    const V r = img_new(img->w, img->h_ * 2, img->bpp);
    const int64_t w = img->w;
    if (w) for (int32_t y = 0; y < img->h_; y++) {
        memcpy(as_img(r)->d + 2 * y * w, img->d + y * w, (size_t)w);
        memcpy(as_img(r)->d + (2 * y + 1) * w, img->d + y * w, (size_t)w);
    }
    return r;
}
V px_ImageMethods_doubledX(V v) { return doubled_x(image_arg(v, "_width")); }
V px_ImageMethods_doubledY(V v) { return doubled_y(image_arg(v, "_width")); }
V px_ImageMethods_doubled(V v) { return doubled_x(as_img(doubled_y(image_arg(v, "_width")))); }

// ---- drawing images ----
static bool draw_image(Image *img, const Image *from, int32_t x, int32_t y, bool clear, bool check) {
    const int32_t w = from->w, h = from->h_, sw = img->w, sh = img->h_;
    if ((int64_t)x + w <= 0 || x >= sw || (int64_t)y + h <= 0 || y >= sh) return false;
    if (clear) fill_rect(img, x, y, w, h, 0);
    else if (!check) make_writable(img);
    const int32_t skip = x < 0 ? -x : 0, left = x < 0 ? 0 : x;
    const int32_t len = w - skip < sw - left ? w - skip : sw - left;
    for (int32_t row = y < 0 ? -y : 0; row < h && y + row < sh; row++) {
        const uint8_t *src = from->d + skip + (int64_t)row * w;
        uint8_t *dst = img->d + left + (int64_t)(y + row) * sw;
        for (int32_t i = 0; i < len; i++) {
            const uint8_t c = src[i];
            if (!c) continue;
            if (!check) dst[i] = c;
            else if (dst[i]) return true;
        }
    }
    return false;
}
static bool draw_image_args(V v, V source, V x, V y, bool clear, bool check) {
    const Image *from = image_arg(source, "_width");
    return draw_image(image_arg(v, "_height"), from, js_int(x), js_int(y), clear, check);
}
V px_ImageMethods_drawImage(V v, V from, V x, V y) {
    draw_image_args(v, from, x, y, true, false);
    return UNDEF;
}
V px_ImageMethods_drawTransparentImage(V v, V from, V x, V y) {
    draw_image_args(v, from, x, y, false, false);
    return UNDEF;
}
V px_ImageMethods_overlapsWith(V v, V other, V x, V y) {
    return v_bool(draw_image_args(v, other, x, y, false, true));
}

V px_ImageMethods_scroll(V v, V dxv, V dyv) {
    Image *img = image_arg(v, "makeWritable");
    make_writable(img);
    const int32_t dx = js_int(dxv), dy = js_int(dyv);
    const int64_t w = img->w, h = img->h_;
    if (dx) {
        const V copy = clone_image(img);
        fill_bytes(img, 0);
        draw_image(img, as_img(copy), dx, dy, false, false);
    } else if (dy && w && h) {
        int64_t by = dy < 0 ? -(int64_t)dy : dy;
        if (by > h) by = h;
        const size_t kept = (size_t)((h - by) * w), cleared = (size_t)(by * w);
        if (dy < 0) {
            memmove(img->d, img->d + cleared, kept);
            memset(img->d + kept, 0, cleared);
        } else {
            memmove(img->d + cleared, img->d, kept);
            memset(img->d, 0, cleared);
        }
    }
    return UNDEF;
}

// ---- lines ----
static void draw_line_low(Image *img, double x0, double y0, double x1, double y1, uint8_t c) {
    double dx = x1 - x0, dy = y1 - y0;
    int64_t yi = img->w;
    if (dy < 0) {
        yi = -yi;
        dy = -dy;
    }
    double D = 2 * dy - dx;
    dx = shl(dx, 1);
    dy = shl(dy, 1);
    int64_t at = js_int_d(x0) + (int64_t)js_int_d(y0) * img->w;
    for (double x = x0; x <= x1; ++x) {
        store(img, at, c);
        if (D > 0) {
            at += yi;
            D -= dx;
        }
        D += dy;
        at++;
    }
}
static void draw_line_high(Image *img, double x0, double y0, double x1, double y1, uint8_t c) {
    double dx = x1 - x0, dy = y1 - y0;
    int xi = 1;
    if (dx < 0) {
        xi = -1;
        dx = -dx;
    }
    double D = 2 * dx - dy;
    dx = shl(dx, 1);
    dy = shl(dy, 1);
    int64_t at = js_int_d(x0) + (int64_t)js_int_d(y0) * img->w;
    for (double y = y0; y <= y1; ++y) {
        store(img, at, c);
        if (D > 0) {
            at += xi;
            D -= dy;
        }
        D += dx;
        at += img->w;
    }
}
static void draw_line(V v, double x0, double y0, double x1, double y1, V color) {
    if (x1 < x0) {
        double t = x0; x0 = x1; x1 = t;
        t = y0; y0 = y1; y1 = t;
    }
    const double w = x1 - x0;
    double h = y1 - y0;
    if (h != 0 && w != 0 && x1 < 0) return; // before the image is looked at
    Image *img = image_arg(v, h == 0 && w == 0 ? "makeWritable" : "_width");
    const uint8_t c = color_of(color);
    const double width = img->w, height = img->h_;
    if (h == 0) {
        if (w == 0) set_pixel(img, x0, y0, c);
        else fill_rect(img, x0, y0, w + 1, 1, c);
        return;
    }
    if (w == 0) {
        if (h > 0) fill_rect(img, x0, y0, 1, h + 1, c);
        else fill_rect(img, x0, y1, 1, -h + 1, c);
        return;
    }
    if (x0 >= width) return;
    if (x0 < 0) {
        y0 -= js_int_d(h * x0 / w);
        x0 = 0;
    }
    if (x1 >= width) {
        const double d = (width - 1) - x1;
        y1 += js_int_d(h * d / w);
        x1 = width - 1;
    }
    if (y0 < y1) {
        if (y0 >= height || y1 < 0) return;
        if (y0 < 0) {
            x0 -= js_int_d(w * y0 / h);
            y0 = 0;
        }
        if (y1 >= height) {
            const double d = (height - 1) - y1;
            x1 += js_int_d(w * d / h);
            y1 = height;
        }
    } else {
        if (y1 >= height || y0 < 0) return;
        if (y1 < 0) {
            x1 -= js_int_d(w * y1 / h);
            y1 = 0;
        }
        if (y0 >= height) {
            const double d = (height - 1) - y0;
            x0 += js_int_d(w * d / h);
            y0 = height;
        }
    }
    make_writable(img);
    if (h < 0) {
        h = -h;
        if (h < w) draw_line_low(img, x0, y0, x1, y1, c);
        else draw_line_high(img, x1, y1, x0, y0, c);
    } else if (h < w) draw_line_low(img, x0, y0, x1, y1, c);
    else draw_line_high(img, x0, y0, x1, y1, c);
}
V px_ImageMethods_drawLine(V v, V x0, V y0, V x1, V y1, V c) {
    draw_line(v, js_int(x0), js_int(y0), js_int(x1), js_int(y1), c);
    return UNDEF;
}
V px_ImageMethods__drawLine(V v, V xy, V wh, V c) {
    draw_line(v, low16(xy), high16(xy), low16(wh), high16(wh), c);
    return UNDEF;
}

// ---- packed images in buffers ----
static uint32_t byte_height(uint32_t h, uint32_t bpp) {
    return bpp == 1 ? (h + 7) >> 3 : ((h * bpp + 31) >> 5) << 2;
}
static bool is_legacy_image(const Bytes *b) {
    if (b->len < 5 || (b->d[0] != 0xe1 && b->d[0] != 0xe4)) return false;
    return 4 + b->d[1] * byte_height(b->d[2], b->d[0] & 0xf) == b->len;
}
static uint32_t packed_width(const Bytes *b) { return byte_at(b, 2) | byte_at(b, 3) << 8; }
static uint32_t packed_height(const Bytes *b) { return byte_at(b, 4) | byte_at(b, 5) << 8; }
static bool is_valid_image(const Bytes *b) {
    if (b->len < 5 || b->d[0] != 0x87 || (b->d[1] != 1 && b->d[1] != 4)) return false;
    return 8 + (uint64_t)packed_width(b) * byte_height(packed_height(b), b->d[1]) == b->len;
}

static void draw_icon(V v, V icon, int32_t x, int32_t y, V color) {
    const Bytes src = bytes_arg(icon);
    if (!is_valid_image(&src) || src.d[1] != 1) return;
    const int32_t width = (int32_t)packed_width(&src), height = (int32_t)packed_height(&src);
    const int32_t column = (int32_t)byte_height((uint32_t)height, 1);
    Image *img = image_arg(v, "_height");
    if ((int64_t)x + width <= 0 || x >= img->w || (int64_t)y + height <= 0 || y >= img->h_) return;
    make_writable(img);
    const uint8_t c = color_of(color);
    for (int32_t i = x < 0 ? -x : 0; i < width && x + i < img->w; i++) {
        const uint8_t *bits = src.d + 8 + (int64_t)i * column;
        for (int32_t j = y < 0 ? -y : 0; j < height && y + j < img->h_; j++)
            if (bits[j >> 3] >> (j & 7) & 1) img->d[x + i + (int64_t)(y + j) * img->w] = c;
    }
}
V px_ImageMethods_drawIcon(V v, V icon, V x, V y, V color) {
    draw_icon(v, icon, js_int(x), js_int(y), color);
    return UNDEF;
}
V px_ImageMethods__drawIcon(V v, V icon, V xy, V color) {
    draw_icon(v, icon, low16(xy), high16(xy), color);
    return UNDEF;
}

// ---- filled shapes ----
static void fill_circle(V v, double cx, double cy, double r, V color) {
    double x = r - 1, y = 0, dx = 1, dy = 1;
    const double r2 = shl(r, 1);
    double err = dx - r2;
    if (!(x >= y)) return;
    Image *img = image_arg(v, "_width");
    const uint8_t c = color_of(color);
    while (x >= y) {
        fill_rect(img, cx + x, cy - y, 1, 1 + (double)shl(y, 1), c);
        fill_rect(img, cx + y, cy - x, 1, 1 + (double)shl(x, 1), c);
        fill_rect(img, cx - x, cy - y, 1, 1 + (double)shl(y, 1), c);
        fill_rect(img, cx - y, cy - x, 1, 1 + (double)shl(x, 1), c);
        if (err <= 0) {
            y++;
            err += dy;
            dy += 2;
        }
        if (err > 0) {
            x--;
            dx += 2;
            err += dx - r2;
        }
    }
}
V px_ImageMethods_fillCircle(V v, V cx, V cy, V r, V c) {
    fill_circle(v, js_num(cx), js_num(cy), js_num(r), c);
    return UNDEF;
}
V px_ImageMethods__fillCircle(V v, V cxy, V r, V c) {
    fill_circle(v, low16(cxy), high16(cxy), js_num(r), c);
    return UNDEF;
}

// An edge walked column by column; range collects the rows it covers in one column.
typedef struct Edge { double x, y, x0, x1, y1, dx, dy, yi, D; int kind; } Edge;
typedef struct Range { double min, max; } Range;
enum { EDGE_LOW, EDGE_UP, EDGE_DOWN };

static Edge edge_new(double x0, double y0, double x1, double y1) {
    Edge e = {.x = x0, .y = y0, .x0 = x0, .x1 = x1, .y1 = y1, .dx = x1 - x0, .dy = y1 - y0};
    if ((e.dy < 0 ? -e.dy : e.dy) < e.dx) {
        e.yi = 1;
        if (e.dy < 0) {
            e.yi = -1;
            e.dy = -e.dy;
        }
        e.D = 2 * e.dy - e.dx;
        e.kind = EDGE_LOW;
    } else if (e.dy < 0) {
        e.D = 2 * e.dx + e.dy;
        e.kind = EDGE_UP;
    } else {
        e.D = 2 * e.dx - e.dy;
        e.kind = EDGE_DOWN;
    }
    e.dx = shl(e.dx, 1);
    e.dy = shl(e.dy, 1);
    return e;
}
static void edge_next(double x, Edge *e, Range *range, double width) {
    while (e->x == x && e->x < width &&
        (e->kind == EDGE_LOW ? e->x <= e->x1 : e->kind == EDGE_UP ? e->y >= e->y1 : e->y <= e->y1)) {
        if (0 <= e->x) {
            if (e->y < range->min) range->min = e->y;
            if (e->y > range->max) range->max = e->y;
        }
        if (e->kind == EDGE_LOW) {
            if (e->D > 0) {
                e->y += e->yi;
                e->D -= e->dx;
            }
            e->D += e->dy;
            ++e->x;
        } else {
            if (e->D > 0) {
                e->x += 1;
                if (e->kind == EDGE_UP) e->D += e->dy;
                else e->D -= e->dy;
            }
            e->D += e->dx;
            if (e->kind == EDGE_UP) --e->y;
            else ++e->y;
        }
    }
}
static void fill_column(Image *img, double x, const Range *range, uint8_t c) {
    fill_rect(img, x, range->min, 1, range->max - range->min + 1, c);
}

#define SWAP(a, b) do { const double t = a; a = b; b = t; } while (0)
static void fill_triangle(V v, double x0, double y0, double x1, double y1, double x2, double y2, V color) {
    if (x1 < x0) { SWAP(x1, x0); SWAP(y1, y0); }
    if (x2 < x1) { SWAP(x2, x1); SWAP(y2, y1); }
    if (x1 < x0) { SWAP(x1, x0); SWAP(y1, y0); }
    Image *img = image_arg(v, "_width");
    const uint8_t c = color_of(color);
    const double width = img->w;
    Edge edges[3] = {edge_new(x0, y0, x2, y2), edge_new(x0, y0, x1, y1), edge_new(x1, y1, x2, y2)};
    Range range = {img->h_, -1};
    // Columns right of the image neither draw nor move an edge.
    for (double x = x0; x <= x1 && x < width; x++) {
        range = (Range){img->h_, -1};
        edge_next(x, &edges[0], &range, width);
        edge_next(x, &edges[1], &range, width);
        fill_column(img, x, &range, c);
    }
    edge_next(x1, &edges[2], &range, width);
    for (double x = x1 + 1; x <= x2 && x < width; x++) {
        range = (Range){img->h_, -1};
        edge_next(x, &edges[0], &range, width);
        edge_next(x, &edges[2], &range, width);
        fill_column(img, x, &range, c);
    }
}
V px_ImageMethods_fillTriangle(V v, V x0, V y0, V x1, V y1, V x2, V y2, V c) {
    fill_triangle(v, js_num(x0), js_num(y0), js_num(x1), js_num(y1), js_num(x2), js_num(y2), c);
    return UNDEF;
}
V px_ImageMethods__fillTriangle(V v, V a) {
    fill_triangle(v, int_at(a, 0), int_at(a, 1), int_at(a, 2), int_at(a, 3), int_at(a, 4), int_at(a, 5),
        arg_at(a, 6));
    return UNDEF;
}

static void fill_polygon4(V v, const double p[8], V color) {
    Image *img = image_arg(v, "_width");
    const uint8_t c = color_of(color);
    const double width = img->w;
    static const uint8_t ends[4][2] = {{0, 1}, {1, 2}, {2, 3}, {0, 3}};
    Edge edges[4];
    for (int i = 0; i < 4; i++) {
        const double *a = p + 2 * ends[i][0], *b = p + 2 * ends[i][1];
        edges[i] = a[0] < b[0] ? edge_new(a[0], a[1], b[0], b[1]) : edge_new(b[0], b[1], a[0], a[1]);
    }
    const double min_x = js_min(js_min(p[0], p[2]), js_min(p[4], p[6]));
    const double max_x = js_min(js_max(js_max(p[0], p[2]), js_max(p[4], p[6])), width - 1);
    for (double x = min_x; x <= max_x; x++) {
        Range range = {img->h_, -1};
        for (int i = 0; i < 4; i++) edge_next(x, &edges[i], &range, width);
        fill_column(img, x, &range, c);
    }
}
V px_ImageMethods_fillPolygon4(V v, V x0, V y0, V x1, V y1, V x2, V y2, V x3, V y3, V c) {
    fill_polygon4(v, (double[8]){js_num(x0), js_num(y0), js_num(x1), js_num(y1),
        js_num(x2), js_num(y2), js_num(x3), js_num(y3)}, c);
    return UNDEF;
}
V px_ImageMethods__fillPolygon4(V v, V a) {
    double p[8];
    for (uint32_t i = 0; i < 8; i++) p[i] = int_at(a, i);
    fill_polygon4(v, p, arg_at(a, 8));
    return UNDEF;
}

// ---- scaled copies ----
static void blit_row(V v, int32_t x, int32_t y, V source, int32_t from_x, int32_t from_h) {
    Image *img = image_arg(v, "inRange");
    // Like the simulator, from_x is checked against the destination.
    if (!in_range(img, x, 0) || !in_range(img, from_x, 0) || from_h <= 0) return;
    const Image *from = image_arg(source, "_width");
    const double step = js_int_d((double)shl(from->w, 16) / from_h);
    double at = 0;
    int64_t end = (int64_t)y + from_h;
    if (end > img->h_) end = img->h_;
    if (y < 0) {
        at += -(double)y * step;
        y = 0;
    }
    for (; y < end; y++, at += step) {
        const int64_t src = from_x + (int64_t)(js_int_d(at) >> 16) * from->w;
        img->d[x + (int64_t)y * img->w] = src >= 0 && src < image_size(from) ? from->d[src] : 0;
    }
}
V px_ImageMethods_blitRow(V v, V x, V y, V from, V from_x, V from_h) {
    blit_row(v, js_int(x), js_int(y), from, js_int(from_x), js_int(from_h));
    return UNDEF;
}
V px_ImageMethods__blitRow(V v, V xy, V from, V xh) {
    blit_row(v, low16(xy), high16(xy), from, low16(xh), high16(xh));
    return UNDEF;
}

V px_ImageMethods_blit(V dstv, V srcv, V args) {
    const double x_dst = num_at(args, 0), y_dst = num_at(args, 1);
    const double w_dst = num_at(args, 2), h_dst = num_at(args, 3);
    const double x_src = num_at(args, 4), y_src = num_at(args, 5);
    const double w_src = num_at(args, 6), h_src = num_at(args, 7);
    const bool transparent = js_truthy(arg_at(args, 8)), check = js_truthy(arg_at(args, 9));
    const double x_step = js_int_d(shl(w_src, 16) / w_dst), y_step = js_int_d(shl(h_src, 16) / h_dst);
    const double x_clip = fabs(js_min(0, x_dst)), y_clip = fabs(js_min(0, y_dst));
    Image *dst = image_arg(dstv, "_width");
    const double x_end = js_min(dst->w, x_dst + w_dst), y_end = js_min(dst->h_, y_dst + h_dst);
    const double x_from = js_max(0, shl(x_src, 16) + x_clip * x_step);
    const double y_from = js_max(0, shl(y_src, 16) + y_clip * y_step);
    const Image *src = image_arg(srcv, "_width");
    const double x_src_end = shl(js_min(src->w, x_src + w_src), 16);
    const double y_src_end = shl(js_min(src->h_, y_src + h_src), 16);
    if (!check) make_writable(dst);
    for (double y = y_dst + y_clip, sy = y_from; y < y_end && sy < y_src_end; ++y, sy += y_step) {
        const int32_t row = js_int_d(sy) >> 16;
        for (double x = x_dst + x_clip, sx = x_from; x < x_end && sx < x_src_end; ++x, sx += x_step) {
            const uint8_t c = get_pixel(src, js_int_d(sx) >> 16, row);
            if (check && c) {
                if (get_pixel(dst, x, y)) return TRUEV;
                continue;
            }
            if (!transparent || c) set_pixel(dst, x, y, c);
        }
    }
    return FALSEV;
}
V px_ImageMethods__blit(V img, V src, V args) { return px_ImageMethods_blit(img, src, args); }

// ---- scaled and rotated images ----
// V8's Math.tan (fdlibm) for the angles used here, 0 <= x < pi. The C library's result can
// differ in the last bit, which moves pixels where a sheared coordinate is close to an integer.
static inline uint32_t high_word(double x) {
    uint64_t bits;
    memcpy(&bits, &x, 8);
    return (uint32_t)(bits >> 32) & 0x7fffffff;
}
static double js_tan(double x) {
    static const double T[] = {
        3.33333333333334091986e-01, 1.33333333333201242699e-01, 5.39682539762260521377e-02,
        2.18694882948595424599e-02, 8.86323982359930005737e-03, 3.59207910759131235356e-03,
        1.45620945432529025516e-03, 5.88041240820264096874e-04, 2.46463134818469906812e-04,
        7.81794442939557092300e-05, 7.14072491382608190305e-05, -1.85586374855275456654e-05,
        2.59073051863633712884e-05};
    const double pio4 = 7.85398163397448278999e-01, pio4lo = 3.06161699786838301793e-17;
    double y = 0;
    int iy = 1;
    if (x != x) return x;
    if (high_word(x) > 0x3fe921fb) { // x - n * pi/2 in two parts; n is 1 or 2
        const double pio2_1 = 1.57079632673412561417e+00, pio2_1t = 6.07710050650619224932e-11;
        const double pio2_2 = 6.07710050630396597660e-11, pio2_2t = 2.02226624879595063154e-21;
        const double pio2_3 = 2.02226624871116645580e-21, pio2_3t = 8.47842766036889956997e-32;
        const int n = (int)(x * 6.36619772367581382433e-01 + 0.5);
        double r = x - n * pio2_1, w = n * pio2_1t;
        const int e0 = ilogb(x);
        double reduced = r - w;
        if (high_word(x) == 0x3ff921fb || high_word(x) == 0x400921fb) { // next to pi/2 or pi
            double t = r;
            w = n * pio2_2;
            r = t - w;
            w = n * pio2_2t - ((t - r) - w);
            reduced = r - w;
            if (reduced == 0 || e0 - ilogb(reduced) > 49) {
                t = r;
                w = n * pio2_3;
                r = t - w;
                w = n * pio2_3t - ((t - r) - w);
                reduced = r - w;
            }
        }
        y = (r - reduced) - w;
        x = reduced;
        iy = n & 1 ? -1 : 1;
    }
    // __kernel_tan(x, y, iy): tan, or -1/tan for iy == -1.
    const bool negative = signbit(x);
    if (high_word(x) < 0x3e300000 && iy == 1) return x;
    const bool big = high_word(x) >= 0x3fe59428;
    if (big) {
        if (negative) {
            x = -x;
            y = -y;
        }
        x = (pio4 - x) + (pio4lo - y);
        y = 0;
    }
    const double z = x * x;
    double w = z * z;
    double r = T[1] + w * (T[3] + w * (T[5] + w * (T[7] + w * (T[9] + w * T[11]))));
    double v = z * (T[2] + w * (T[4] + w * (T[6] + w * (T[8] + w * (T[10] + w * T[12])))));
    const double s = z * x;
    r = y + z * (s * (r + v) + y);
    r += T[0] * s;
    w = x + r;
    if (big) {
        v = iy;
        return (negative ? -1 : 1) * (v - 2.0 * (x - (w * w / (w + v) - r)));
    }
    if (iy == 1) return w;
    // -1 / (x + r), accurately
    uint64_t bits;
    double high = w, a;
    memcpy(&bits, &high, 8);
    bits &= UINT64_C(0xffffffff00000000);
    memcpy(&high, &bits, 8);
    v = r - (high - x);
    a = -1.0 / w;
    double t = a;
    memcpy(&bits, &t, 8);
    bits &= UINT64_C(0xffffffff00000000);
    memcpy(&t, &bits, 8);
    return t + a * (1.0 + t * high + t * v);
}

typedef struct Shear {
    double sx, sy, width, height, min_x, min_y, max_x, max_y, x_shear, y_shear;
    bool flip;
} Shear;
typedef struct Point { double x, y; } Point;

static inline Point shear(const Shear *s, double x, double y) {
    double px = js_int_d(x + y * s->x_shear);
    const double py = js_int_d(y + px * s->y_shear);
    px = js_int_d(px + py * s->x_shear);
    return (Point){px, py};
}
static inline Point reverse_shear(const Shear *s, double x, double y) {
    double px = js_int_d(x - y * s->x_shear);
    const double py = js_int_d(y - px * s->y_shear);
    px = js_int_d(px - py * s->x_shear);
    return (Point){px, py};
}
static inline uint8_t scaled_pixel(const Image *img, const Shear *s, double x, double y) {
    if (s->flip) return get_pixel(img, (s->width - x - 1) / s->sx, (s->height - y - 1) / s->sy);
    return get_pixel(img, x / s->sx, y / s->sy);
}

static Shear parse_shear(V srcv, V args, uint32_t at) {
    Shear s = {.sx = num_at(args, at), .sy = num_at(args, at + 1)};
    double angle = num_at(args, at + 2);
    if (s.sx <= 0 || s.sy <= 0) return s;
    const double pi = 3.141592653589793;
    angle = fmod(angle, 2 * pi);
    if (angle < 0) angle += 2 * pi;
    if (angle > pi / 2 && angle <= 3 * pi / 2) {
        s.flip = true;
        angle = fmod(angle + pi, 2 * pi);
    }
    const Image *src = image_arg(srcv, "_width");
    s.x_shear = -js_tan(angle / 2);
    // Chromium's Math.sin is glibc's without fused multiply-add; other variants may differ in the last bit.
    s.y_shear = sin(angle);
    s.width = src->w * s.sx;
    s.height = src->h_ * s.sy;
    const Point corners[4] = {shear(&s, 0, 0), shear(&s, s.width - 1, 0),
        shear(&s, s.width - 1, s.height - 1), shear(&s, 0, s.height - 1)};
    s.min_x = s.max_x = corners[0].x;
    s.min_y = s.max_y = corners[0].y;
    for (int i = 1; i < 4; i++) {
        s.min_x = js_min(s.min_x, corners[i].x);
        s.min_y = js_min(s.min_y, corners[i].y);
        s.max_x = js_max(s.max_x, corners[i].x);
        s.max_y = js_max(s.max_y, corners[i].y);
    }
    return s;
}

// Draws src, or with check only reports whether it would touch a pixel that is set.
static bool scaled_rotated(V dstv, V srcv, V args, bool check) {
    const double x_dst = num_at(args, 0), y_dst = num_at(args, 1);
    Image *dst = image_arg(dstv, "_width");
    if (x_dst >= dst->w || y_dst >= dst->h_) return false;
    const Shear s = parse_shear(srcv, args, 2);
    if (s.sx <= 0 || s.sy <= 0 || x_dst + (s.max_x - s.min_x) < 0 || y_dst + (s.max_y - s.min_y) < 0)
        return false;
    const Image *src = as_img(srcv);
    if (!check) make_writable(dst);
    for (double y = 0; y < s.height; y++) {
        for (double x = 0; x < s.width; x++) {
            const uint8_t c = scaled_pixel(src, &s, x, y);
            if (!c) continue;
            const Point p = shear(&s, x, y);
            const double px = x_dst + (p.x - s.min_x), py = y_dst + (p.y - s.min_y);
            if (!check) set_pixel(dst, px, py, c);
            else if (get_pixel(dst, px, py)) return true;
        }
    }
    return false;
}
V px_ImageMethods_drawScaledRotatedImage(V dst, V src, V args) {
    scaled_rotated(dst, src, args, false);
    return UNDEF;
}
V px_ImageMethods__drawScaledRotatedImage(V dst, V src, V args) {
    return px_ImageMethods_drawScaledRotatedImage(dst, src, args);
}
V px_ImageMethods__checkOverlapsScaledRotatedImage(V dst, V src, V args) {
    return v_bool(scaled_rotated(dst, src, args, true));
}

V px_ImageMethods__checkOverlapsTwoScaledRotatedImages(V dstv, V srcv, V args) {
    const double x_dst = num_at(args, 0), y_dst = num_at(args, 1);
    const Shear d = parse_shear(dstv, args, 2);
    const double width = d.max_x - d.min_x, height = d.max_y - d.min_y;
    if (d.sx <= 0 || d.sy <= 0 || x_dst >= width || y_dst >= height) return FALSEV;
    const Shear s = parse_shear(srcv, args, 5);
    if (s.sx <= 0 || s.sy <= 0 || x_dst + s.max_x - s.min_x < 0 || y_dst + s.max_y - s.min_y < 0)
        return FALSEV;
    const Image *dst = as_img(dstv), *src = as_img(srcv);
    for (double y = 0; y < s.height; y++) {
        for (double x = 0; x < s.width; x++) {
            if (!scaled_pixel(src, &s, x, y)) continue;
            const Point p = shear(&s, x, y);
            const double px = x_dst + p.x - s.min_x, py = y_dst + p.y - s.min_y;
            if (px < 0 || py < 0 || px >= width || py >= height) continue;
            const Point q = reverse_shear(&d, px + d.min_x, py + d.min_y);
            if (scaled_pixel(dst, &d, q.x, q.y)) return TRUEV;
        }
    }
    return FALSEV;
}

// ---- image ----
V px_image_create(V wv, V hv) {
    const int32_t w = js_int(wv), h = js_int(hv);
    if (w < 0 || h < 0 || w > 2000 || h > 2000) return UNDEF;
    return img_new(w, h, 4); // the simulator's depth for a palette of more than two colors
}

V px_image_ofBuffer(V buffer) {
    const Bytes src = bytes_arg(buffer);
    uint32_t w = 0, h = 0, bpp = 0;
    int64_t at = 4;
    if (is_legacy_image(&src)) {
        w = src.d[1];
        h = src.d[2];
        bpp = src.d[0] & 0xf;
    } else if (is_valid_image(&src)) {
        at = 8;
        w = packed_width(&src);
        h = packed_height(&src);
        bpp = src.d[1];
    }
    if (!w || !h) return NULLV;
    const V r = img_new((int32_t)w, (int32_t)h, (int32_t)bpp);
    Image *img = as_img(r);
    img->is_static = src.is_static;
    const uint32_t column = byte_height(h, bpp);
    for (uint32_t x = 0; x < w; x++, at += column) {
        uint8_t *d = img->d + x;
        for (uint32_t y = 0; y < h; y++, d += w)
            *d = bpp == 1 ? src.d[at + (y >> 3)] >> (y & 7) & 1 : src.d[at + (y >> 1)] >> (y & 1) * 4 & 0xf;
    }
    return r;
}

static V image_to_buffer(const Image *img) {
    const uint32_t w = (uint32_t)img->w, h = (uint32_t)img->h_, bpp = (uint32_t)img->bpp;
    const uint32_t column = byte_height(h, bpp);
    const V r = buf_new(8 + w * column);
    uint8_t *out = as_buf(r)->d;
    out[0] = 0x87;
    out[1] = (uint8_t)bpp;
    out[2] = (uint8_t)w;
    out[3] = (uint8_t)(w >> 8);
    out[4] = (uint8_t)h;
    out[5] = (uint8_t)(h >> 8);
    out += 8;
    for (uint32_t x = 0; x < w; x++, out += column) {
        const uint8_t *d = img->d + x;
        for (uint32_t y = 0; y < h; y++, d += w) {
            if (bpp == 4) out[y >> 1] |= (uint8_t)((*d & 0xf) << (y & 1) * 4);
            else if (*d) out[y >> 3] |= (uint8_t)(1 << (y & 7));
        }
    }
    return r;
}
V px_image_toBuffer(V v) { return image_to_buffer(image_arg(v, "_height")); }
V px_image_doubledIcon(V buffer) {
    const V img = px_image_ofBuffer(buffer);
    if (img == NULLV) return NULLV;
    return image_to_buffer(as_img(px_ImageMethods_doubled(img)));
}
