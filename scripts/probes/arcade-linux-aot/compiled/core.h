// SPDX-License-Identifier: BSD-3-Clause
// What the host drives: the clock, input and the program's start.
#ifndef BW_COMPILED_CORE_H
#define BW_COMPILED_CORE_H
#include "runtime.h"

extern bool rt_reset_requested;       // the program asked to restart
extern double (*rt_clock)(void);      // real milliseconds, or NULL for the virtual clock
void rt_start(uint32_t seed);         // runs the program's main until it first waits
void rt_run_until(double time);       // runs every timer due by then
void rt_run_jobs(void);
double rt_next_timer(void);           // INFINITY without a timer
void rt_button(int key, bool down, int player); // key 1-7, player from 0
int rt_key(int code);                 // button for a browser key code, 0 without one

// ---- media.c ----
// All of these run on the thread that runs the program.
// media_render adds nothing to the program's state, so a silent host may leave it out.
void media_render(int16_t *samples, uint32_t count);
// While true, the board ignores the keyboard (board.disableKeyEvents).
bool media_keys_disabled(void);
// Typing into the prompt: key down, then the text it enters, then key up, as in a browser.
enum media_key { MEDIA_KEY_OTHER, MEDIA_KEY_ENTER, MEDIA_KEY_ESCAPE, MEDIA_KEY_BACKSPACE, MEDIA_KEY_DELETE,
    MEDIA_KEY_LEFT, MEDIA_KEY_RIGHT, MEDIA_KEY_HOME, MEDIA_KEY_END };
bool media_text_active(void);
void media_text_insert(const char *utf8);
void media_text_key(enum media_key key, bool down);
#endif
