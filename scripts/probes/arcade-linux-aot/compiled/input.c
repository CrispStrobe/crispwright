// SPDX-License-Identifier: BSD-3-Clause
// Mouse, wall clock, accelerometer and shading functions of the compiled-output backend.
// Behaviour follows sim.js (browserEvents, ShaderMethods, radio) and common-sim.js (Accelerometer).
#define _POSIX_C_SOURCE 200809L
#include "core.h"

#include <time.h>

// ---- browserEvents: the mouse ----
static double mouse_x, mouse_y, wheel[2], wheel_time;
static bool mouse_inside;

V px_browserEvents_mouseX(void) { return v_num(mouse_x); }
V px_browserEvents_mouseY(void) { return v_num(mouse_y); }
V px_browserEvents_wheelDx(void) { return v_num(wheel[0]); }
V px_browserEvents_wheelDy(void) { return v_num(wheel[1]); }
V px_browserEvents_wheelDz(void) { return v_int(0); }
V px_browserEvents__setCursorVisible(V visible) { input_cursor_visible = js_truthy(visible); return UNDEF; }
bool input_cursor_visible = true;

// ---- browserEvents: the date ----
V px_browserEvents_currentTime(void) {
    if (rt_probe) return v_num(rt_now());
    struct timespec now;
    clock_gettime(CLOCK_REALTIME, &now);
    return v_num((double)now.tv_sec * 1000 + (double)(now.tv_nsec / 1000000));
}
static bool local_time(V time, struct tm *parts) {
    const double ms = js_num(time);
    if (!(fabs(ms) <= 8.64e15)) return false;
    const time_t seconds = (time_t)floor(trunc(ms) / 1000);
    return localtime_r(&seconds, parts) != NULL;
}
#define DATE_PART(name, value) V px_browserEvents_##name(V time) { \
    struct tm parts; return local_time(time, &parts) ? v_int(value) : v_num(NAN); }
DATE_PART(getYear, (int64_t)parts.tm_year + 1900)
DATE_PART(getMonth, parts.tm_mon)
DATE_PART(getDayOfMonth, parts.tm_mday)
DATE_PART(getDayOfWeek, parts.tm_wday)
DATE_PART(getHours, parts.tm_hour)
DATE_PART(getMinutes, parts.tm_min)
DATE_PART(getSeconds, parts.tm_sec)

// ---- accelerometer ----
enum { SAMPLE_EVENTS = 5, GESTURE_EVENTS = 13, SHAKE = 11 };
static double sample[3] = {0, 0, -1023};
static bool sensing, was_beyond[3], shaken;
static int gesture_ticks, last_gesture, current_gesture, shake_count, shake_timer;
static uint32_t tilt_decay;

static double force_squared(void) {
    return sample[0] * sample[0] + sample[1] * sample[1] + sample[2] * sample[2];
}

static int posture(void) {
    const double force = force_squared();
    bool shaking = false;
    for (int i = 0; i < 3; i++) {
        if (was_beyond[i] ? sample[i] < -400 : sample[i] > 400) {
            shaking = true;
            was_beyond[i] = !was_beyond[i];
        }
    }
    if (shaking && shake_count < 4 && ++shake_count == 4) shaken = true;
    if (++shake_timer >= 10) {
        shake_timer = 0;
        if (shake_count > 0 && --shake_count == 0) shaken = false;
    }
    if (shaken) return SHAKE;
    if (force < 400.0 * 400) return 7;
    if (force > 3072.0 * 3072) return 8; // the stronger grades are never reached in the simulator either
    if (sample[0] < -800) return 3;
    if (sample[0] > 800) return 4;
    if (sample[1] < -800) return 1;
    if (sample[1] > 800) return 2;
    if (sample[2] < -800) return 5;
    if (sample[2] > 800) return 6;
    return 0;
}

static void take_sample(double x, double y, double z) {
    sample[0] = floor(x);
    sample[1] = floor(y);
    sample[2] = floor(z);
    const int gesture = posture();
    if (gesture == current_gesture) {
        if (gesture_ticks < 5) gesture_ticks++;
    } else {
        current_gesture = gesture;
        gesture_ticks = 0;
    }
    if (current_gesture != last_gesture && gesture_ticks >= 5) {
        last_gesture = current_gesture;
        rt_event(v_int(GESTURE_EVENTS), v_int(last_gesture), NULLV);
    }
    rt_event(v_int(SAMPLE_EVENTS), v_int(1), NULLV);
}

static double tilt(double position, double size) {
    return fmax(-1023, fmin(1023, floor((position - size / 2) / (size / 3) * 1023)));
}
static double decayed(double value) { return floor(fabs(value) * 0.85) * (value > 0 ? 1 : -1); }

// Without the mouse, the board returns to rest.
static void decay_tilt(Task *t, V value) {
    (void)t; (void)value;
    double x = decayed(sample[0]), y = decayed(sample[1]);
    double z = -sqrt(fmax(0, 1023.0 * 1023 - x * x - y * y));
    if (fabs(x) <= 24 && fabs(y) <= 24) {
        rt_clear_timer(tilt_decay);
        tilt_decay = 0;
        x = y = 0;
        z = -1023;
    }
    take_sample(x, y, z);
}

V px_input_onGesture(V gesture, V handler) {
    sensing = true;
    return px_pxtcore_registerWithDal(v_int(GESTURE_EVENTS), gesture, handler, UNDEF);
}
V px_input_acceleration(V dimension) {
    sensing = true;
    for (int i = 0; i < 3; i++) if (js_strict(dimension, v_int(i))) return v_num(sample[i]);
    return v_num(floor(sqrt(force_squared())));
}
V px_input_rotation(V kind) {
    sensing = true;
    const double roll = atan2(sample[1], sample[2]);
    double angle = 0;
    if (js_strict(kind, v_int(0))) angle = atan(-sample[0] / (sample[1] * sin(roll) + sample[2] * cos(roll)));
    else if (js_strict(kind, v_int(1))) angle = roll;
    return v_num(floor(angle / 3.141592653589793 * 180));
}
V px_input_setAccelerometerRange(V range) { (void)range; sensing = true; return UNDEF; }

// ---- pointer input from the host, in the browser's order ----
static void pointer_event(int id, int button) { rt_event(v_int(id), v_int(button), NULLV); }

static void pointer_boundary(bool inside) {
    if (mouse_inside == inside) return;
    mouse_inside = inside;
    pointer_event(inside ? 6863 : 6864, 1);
    if (!inside && sensing && !tilt_decay) tilt_decay = rt_set_timer(task_new(decay_tilt), 50, true);
    pointer_event(inside ? 6861 : 6860, 1);
}

void input_pointer_move(double x, double y) {
    const bool inside = x >= 0 && x < rt_screen_width && y >= 0 && y < rt_screen_height;
    if (!inside && !mouse_inside) return;
    mouse_x = x;
    mouse_y = y;
    pointer_boundary(inside);
    if (inside) {
        if (sensing) {
            if (tilt_decay) rt_clear_timer(tilt_decay);
            tilt_decay = 0;
            const double ax = tilt(x, rt_screen_width), ay = tilt(y, rt_screen_height), rest = 1023.0 * 1023 - ax * ax - ay * ay;
            take_sample(ax, ay, floor((rest > 0 ? -1 : 1) * sqrt(fabs(rest))));
        }
        pointer_event(6859, 0);
    }
    rt_run_jobs();
}

void input_pointer_leave(void) {
    pointer_boundary(false);
    rt_run_jobs();
}

void input_pointer_button(int button, bool down, double x, double y) {
    static bool held[6];
    const bool moved = x != mouse_x || y != mouse_y || !mouse_inside;
    if (moved) input_pointer_move(x, y);
    if (down ? !mouse_inside : !held[button]) return;
    held[button] = down;
    pointer_event(down ? 6868 : 6869, button);
    rt_run_jobs();
}

void input_pointer_wheel(double dx, double dy) {
    if (!mouse_inside) return;
    wheel[0] = dx;
    wheel[1] = dy;
    // At most one event in 50 ms; the program reads the newest values.
    if (wheel_time && rt_now() < wheel_time + 50) return;
    wheel_time = rt_now();
    rt_event(v_int(6865), v_int(0), NULLV);
    rt_run_jobs();
}

// ---- shader ----
static V packed_x(V xy) { return v_int((int16_t)js_int(xy)); }
static V packed_y(V xy) { return v_int(js_int(xy) >> 16); }

V px_ShaderMethods__mergeImage(V to, V from, V xy) {
    const Image *image = is_kind(from, K_IMAGE) ? as_img(from) : NULL;
    if (!image) rt_no_property(is_nullish(from) ? from : UNDEF, "_width");
    const int x0 = js_int(packed_x(xy)), y0 = js_int(packed_y(xy));
    for (int x = 0; x < image->w; x++) {
        for (int y = 0; y < image->h_; y++) {
            const V tx = v_int((int64_t)x0 + x), ty = v_int((int64_t)y0 + y);
            const V old = px_ImageMethods_getPixel(to, tx, ty), next = px_ImageMethods_getPixel(from, v_int(x), v_int(y));
            px_ImageMethods_setPixel(to, tx, ty, js_lt(next, old) ? next : old);
        }
    }
    return UNDEF;
}

V px_ShaderMethods__mapImage(V to, V from, V xy, V colors) {
    const Image *image = is_kind(from, K_IMAGE) ? as_img(from) : NULL;
    if (!image) rt_no_property(is_nullish(from) ? from : UNDEF, "_width");
    if (!image->w || !image->h_) return UNDEF;
    if (!is_kind(colors, K_BUFFER)) rt_no_property(is_nullish(colors) ? colors : UNDEF, "data");
    const Buffer *map = as_buf(colors);
    const int x0 = js_int(packed_x(xy)), y0 = js_int(packed_y(xy));
    for (int x = 0; x < image->w; x++) {
        for (int y = 0; y < image->h_; y++) {
            const V tx = v_int((int64_t)x0 + x), ty = v_int((int64_t)y0 + y);
            const uint32_t entry = (uint32_t)(js_int(px_ImageMethods_getPixel(to, tx, ty)) +
                (js_int(px_ImageMethods_getPixel(from, v_int(x), v_int(y))) << 4));
            px_ImageMethods_setPixel(to, tx, ty, entry < map->len ? v_int(map->d[entry]) : UNDEF);
        }
    }
    return UNDEF;
}

// ---- a board that acts as a mouse or keyboard: the simulator has no computer to control ----
V px_mouse_setButton(V button, V down) { (void)button; (void)down; return UNDEF; }
V px_mouse_move(V x, V y) { (void)x; (void)y; return UNDEF; }
V px_mouse_turnWheel(V w) { (void)w; return UNDEF; }
V px_keyboard___flush(void) { return UNDEF; }
V px_keyboard___type(V text) { (void)text; return UNDEF; }
V px_keyboard___key(V key, V event) { (void)key; (void)event; return UNDEF; }
V px_keyboard___mediaKey(V key, V event) { (void)key; (void)event; return UNDEF; }
V px_keyboard___functionKey(V key, V event) { (void)key; (void)event; return UNDEF; }
V px_keyboard___modifierKey(V key, V event) { (void)key; (void)event; return UNDEF; }

// ---- pins: nothing is connected to the simulator's board ----
typedef struct Pin { Host h; double id; V value; } Pin;
static Pin *pins[1024];
static uint32_t pin_count;

V px_pxtcore_getPinCfg(V key) {
    const V id = px_pxtcore_getConfig(key, NULLV);
    // A key that is not a pin's has no value in any project configuration.
    if (!is_num(id) || !js_truthy(id)) return NULLV;
    for (uint32_t i = 0; i < pin_count; i++) if (pins[i]->id == as_num(id)) return v_obj(pins[i]);
    if (pin_count == 1024) rt_throw("too many pins");
    Pin *pin = rt_alloc(K_HOST, sizeof(Pin));
    pin->h.type = "Pin";
    pin->h.h.fixed = 1;
    pin->id = as_num(id);
    pin->value = v_int(0);
    pins[pin_count++] = pin;
    return v_obj(pin);
}
V px_pxtcore_lookupPinCfg(V key) { return px_pxtcore_getPinCfg(key); }
V px_pins_pinByCfg(V key) { return px_pxtcore_getPinCfg(key); }

static Pin *pin_of(V v, const char *method) {
    if (!is_kind(v, K_HOST) || strcmp(((Host *)as_obj(v))->type, "Pin")) rt_no_property(is_nullish(v) ? v : UNDEF, method);
    return (Pin *)as_obj(v);
}

V px_DigitalInOutPinMethods_digitalRead(V pin) { return v_int(js_num(pin_of(pin, "digitalReadPin")->value) > 100); }
V px_DigitalInOutPinMethods_digitalWrite(V pin, V value) {
    pin_of(pin, "digitalWritePin")->value = v_int(js_gt(value, v_int(0)) ? 1023 : 0);
    return UNDEF;
}
V px_DigitalInOutPinMethods_setPull(V pin, V pull) {
    Pin *p = pin_of(pin, "setPull");
    p->value = js_strict(pull, v_int(2)) ? v_int(0) : js_strict(pull, v_int(1)) ? v_int(1023) :
        px_Math__randomRange(v_int(0), v_int(1023));
    return UNDEF;
}
V px_AnalogInPinMethods_analogRead(V pin) { return pin_of(pin, "analogReadPin")->value; }
V px_AnalogOutPinMethods_analogWrite(V pin, V value) {
    Pin *p = pin_of(pin, "analogWritePin");
    const double d = js_num(value);
    p->value = d == d ? v_num(d < 0 ? 0 : d > 1023 ? 1023 : d) : v_int(0);
    return UNDEF;
}

V px_light_sendBuffer(V pin, V clock, V mode, V data) {
    (void)clock; (void)mode;
    pin_of(pin, "id");
    if (is_nullish(data)) rt_no_property(data, "data");
    return UNDEF;
}

V px_pins_createSPI(V mosi, V miso, V sck) {
    (void)mosi; (void)miso; (void)sck;
    Host *spi = rt_alloc(K_HOST, sizeof(Host));
    spi->type = "SPI";
    return v_obj(spi);
}
static void need_spi(V v, const char *method) {
    if (!is_kind(v, K_HOST) || strcmp(((Host *)as_obj(v))->type, "SPI")) rt_no_property(is_nullish(v) ? v : UNDEF, method);
}
V px_SPIMethods_write(V spi, V value) { (void)value; need_spi(spi, "write"); return v_int(0); }
V px_SPIMethods_transfer(V spi, V command, V response) {
    (void)command; (void)response; need_spi(spi, "transfer"); return UNDEF;
}
V px_SPIMethods_setFrequency(V spi, V frequency) { (void)frequency; need_spi(spi, "setFrequency"); return UNDEF; }
V px_SPIMethods_setMode(V spi, V mode) { (void)mode; need_spi(spi, "setMode"); return UNDEF; }

// The sensor stays at the middle of its range.
V px_input_lightLevel(void) { return v_int(128); }

// ---- radio: a console with no other console in range ----
// Nothing arrives, so a handler never runs and the settings change nothing a program can read.
#define RADIO_EVENTS 9
#define RADIO_DATAGRAM 1

V px_radio_onDataReceived(V handler) {
    return px_pxtcore_registerWithDal(v_int(RADIO_EVENTS), v_int(RADIO_DATAGRAM), handler, UNDEF);
}
V px_radio_readRawPacket(void) { return UNDEF; }
V px_radio_sendRawPacket(V buffer) { (void)buffer; return px_thread_pause(v_int(1)); }
V px_radio_raiseEvent(V id, V event) { (void)id; (void)event; return UNDEF; }
V px_radio_setGroup(V id) { (void)id; return UNDEF; }
V px_radio_setTransmitPower(V power) { (void)power; return UNDEF; }
V px_radio_setFrequencyBand(V band) { (void)band; return UNDEF; }
V px_radio_on(void) { return UNDEF; }
V px_radio_off(void) { return UNDEF; }
