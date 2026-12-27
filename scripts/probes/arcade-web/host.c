// SPDX-License-Identifier: BSD-3-Clause
#include "core.h"
#include <emscripten/emscripten.h>

static double suspended;
static double paused_at;
static double now(void) { return emscripten_get_now() - suspended; }

EMSCRIPTEN_KEEPALIVE const char *project_id(void) { return rt_program.id; }

EMSCRIPTEN_KEEPALIVE void begin(uint32_t seed) {
    media_settings_path = "/settings";
    rt_clock = now;
    rt_start(seed);
}

EMSCRIPTEN_KEEPALIVE void pause_clock(int paused) {
    if (paused) paused_at = emscripten_get_now();
    else suspended += emscripten_get_now() - paused_at;
}

EMSCRIPTEN_KEEPALIVE int tick(void) {
    if (!rt_reset_requested) rt_run_until(rt_now());
    return rt_reset_requested;
}

EMSCRIPTEN_KEEPALIVE int save(void) { return media_save_settings(); }
EMSCRIPTEN_KEEPALIVE int width(void) { return rt_screen_width; }
EMSCRIPTEN_KEEPALIVE int height(void) { return rt_screen_height; }

EMSCRIPTEN_KEEPALIVE const uint32_t *frame(void) {
    if (!rt_screen_shown) return NULL;
    rt_screen_shown = false;
    return rt_screen;
}

EMSCRIPTEN_KEEPALIVE const int16_t *audio(void) {
    static int16_t samples[441];
    media_render(samples, 441);
    return samples;
}

EMSCRIPTEN_KEEPALIVE void button(int id, int down) { rt_button(id, down, 0); }

// Forward browser key events as well as looking up the game's current mapping.
// The worker remembers the mapping at keydown, even if the game remaps on press.
EMSCRIPTEN_KEEPALIVE int key(int code, int down) {
    if (media_keys_disabled()) return 0;
    rt_event(v_int(down ? 6870 : 6871), v_int(code), NULLV);
    rt_run_jobs();
    const int id = rt_key(code);
    if (id == -3 && !down) rt_reset_requested = true;
    return id;
}
