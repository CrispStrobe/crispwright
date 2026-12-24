// SPDX-License-Identifier: BSD-3-Clause
#define _POSIX_C_SOURCE 200809L
// SDL2 host for compiled Arcade programs. The probe commands are those of the
// source-lowered host next door, so the same audits and replays drive both.
#include "core.h"
#include <SDL.h>
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

enum { AUDIO_RATE = 44100, PLAYERS = 4 };

static const struct { const char *name; int key; SDL_GameControllerButton pad; } buttons[] = {
    {"left", 1, SDL_CONTROLLER_BUTTON_DPAD_LEFT}, {"up", 2, SDL_CONTROLLER_BUTTON_DPAD_UP},
    {"right", 3, SDL_CONTROLLER_BUTTON_DPAD_RIGHT}, {"down", 4, SDL_CONTROLLER_BUTTON_DPAD_DOWN},
    {"a", 5, SDL_CONTROLLER_BUTTON_A}, {"b", 6, SDL_CONTROLLER_BUTTON_B},
    {"menu", 7, SDL_CONTROLLER_BUTTON_START}
};
enum { BUTTONS = sizeof(buttons) / sizeof(*buttons) };

static void fail(const char *what, const char *detail) {
    fprintf(stderr, "%s: %s\n", what, detail);
    exit(EXIT_FAILURE);
}

/** Saved settings outlive the program, unless a probe asks for a clean start. */
static void find_settings(void) {
    const char *persist = SDL_getenv("BW_ARCADE_PROBE_PERSIST_SCORES");
    if (!*rt_program.id || (rt_probe && !(persist && !strcmp(persist, "1")))) return;
    static char path[4096];
    char *directory = SDL_GetPrefPath("Brickwright", "Arcade");
    const int length = directory ? snprintf(path, sizeof(path), "%s%s.settings", directory, rt_program.id) : -1;
    SDL_free(directory);
    if (length > 0 && (size_t)length < sizeof(path)) media_settings_path = path;
}

static void save_settings(void) {
    if (!media_save_settings()) fputs("Arcade could not save the settings. They remain available for this session.\n", stderr);
}

/** Restarting replaces the process: nothing of the old run can leak into the new one. */
static void restart(char **args) {
    save_settings();
    fflush(stdout);
    execv("/proc/self/exe", args);
    execv(args[0], args);
    fail("Restart Arcade program", strerror(errno));
}

// ---- keyboard: SDL keys as the browser numbers them ----
static int browser_code(SDL_Keycode key) {
    if (key >= SDLK_a && key <= SDLK_z) return key - SDLK_a + 'A';
    if (key >= SDLK_0 && key <= SDLK_9) return key;
    static const struct { SDL_Keycode key; int code; } others[] = {
        {SDLK_LEFT, 37}, {SDLK_UP, 38}, {SDLK_RIGHT, 39}, {SDLK_DOWN, 40}, {SDLK_SPACE, 32}, {SDLK_RETURN, 13},
        {SDLK_BACKSPACE, 8}, {SDLK_TAB, 9}, {SDLK_ESCAPE, 27}, {SDLK_BACKQUOTE, 192}, {SDLK_MINUS, 189},
        {SDLK_EQUALS, 187}, {SDLK_LEFTBRACKET, 219}, {SDLK_RIGHTBRACKET, 221}, {SDLK_BACKSLASH, 220},
        {SDLK_SEMICOLON, 186}, {SDLK_QUOTE, 222}, {SDLK_COMMA, 188}, {SDLK_PERIOD, 190}, {SDLK_SLASH, 191},
        {SDLK_PAGEUP, 33}, {SDLK_PAGEDOWN, 34}, {SDLK_END, 35}, {SDLK_HOME, 36}, {SDLK_DELETE, 46},
        {SDLK_LSHIFT, 16}, {SDLK_RSHIFT, 16}, {SDLK_LCTRL, 17}, {SDLK_RCTRL, 17}, {SDLK_LALT, 18}, {SDLK_RALT, 18},
        {SDLK_LGUI, 91}, {SDLK_RGUI, 91}, {SDLK_CAPSLOCK, 20}
    };
    for (size_t i = 0; i < sizeof(others) / sizeof(*others); i++) if (others[i].key == key) return others[i].code;
    return 0;
}

static void key_event(int code, int side, bool down) {
    if (media_keys_disabled()) return; // a text prompt has the keyboard
    const V id = v_int(down ? 6870 : 6871);
    rt_event(id, v_int(code), NULLV);
    if (side) rt_event(id, v_int(side), NULLV); // which Shift or Control
    const int button = rt_key(code);
    if (button == -3) {
        if (!down) rt_reset_requested = true;
    } else if (button > 0) rt_button(button, down, 0);
    rt_run_jobs();
}

static bool prompt_key(SDL_Keycode key, bool down) {
    static const struct { SDL_Keycode key; enum media_key code; } keys[] = {
        {SDLK_RETURN, MEDIA_KEY_ENTER}, {SDLK_KP_ENTER, MEDIA_KEY_ENTER}, {SDLK_ESCAPE, MEDIA_KEY_ESCAPE},
        {SDLK_BACKSPACE, MEDIA_KEY_BACKSPACE}, {SDLK_DELETE, MEDIA_KEY_DELETE}, {SDLK_LEFT, MEDIA_KEY_LEFT},
        {SDLK_RIGHT, MEDIA_KEY_RIGHT}, {SDLK_HOME, MEDIA_KEY_HOME}, {SDLK_END, MEDIA_KEY_END}
    };
    if (!media_text_active()) return false;
    enum media_key code = MEDIA_KEY_OTHER;
    for (size_t i = 0; i < sizeof(keys) / sizeof(*keys); i++) if (keys[i].key == key) code = keys[i].code;
    media_text_key(code, down);
    rt_run_jobs();
    return true;
}

static void sdl_key(SDL_Keycode key, bool down) {
    if (prompt_key(key, down)) return;
    const int side = key == SDLK_LSHIFT ? 1016 : key == SDLK_RSHIFT ? 1017 : key == SDLK_LCTRL ? 1018 : key == SDLK_RCTRL ? 1019 : 0;
    const int code = browser_code(key);
    if (code) key_event(code, side, down);
}

// ---- game controllers ----
static void stick(int player, SDL_GameControllerAxis axis, int value) {
    static int held[PLAYERS][2];
    if (axis != SDL_CONTROLLER_AXIS_LEFTX && axis != SDL_CONTROLLER_AXIS_LEFTY) return;
    int *was = &held[player][axis == SDL_CONTROLLER_AXIS_LEFTY];
    const int low = axis == SDL_CONTROLLER_AXIS_LEFTX ? 1 : 2, high = low + 2;
    const int now = value < -16000 ? low : value > 16000 ? high : 0;
    if (now == *was) return;
    if (*was) rt_button(*was, false, player);
    if (now) rt_button(now, true, player);
    *was = now;
}

static void release_pad(int player) {
    stick(player, SDL_CONTROLLER_AXIS_LEFTX, 0);
    stick(player, SDL_CONTROLLER_AXIS_LEFTY, 0);
    for (unsigned i = 0; i < BUTTONS; i++) rt_button(buttons[i].key, false, player);
}

// ---- probe ----
static void write_frame(const char *directory, unsigned frame, double millis) {
    const size_t size = (size_t)rt_screen_width * (size_t)rt_screen_height;
    uint8_t *rgb = malloc(3 * size);
    if (!rgb) fail("Write Arcade frame", "out of memory");
    for (size_t i = 0; i < size; i++) {
        rgb[3 * i] = (uint8_t)(rt_screen[i] >> 16);
        rgb[3 * i + 1] = (uint8_t)(rt_screen[i] >> 8);
        rgb[3 * i + 2] = (uint8_t)rt_screen[i];
    }
    char path[4096];
    const int length = snprintf(path, sizeof(path), "%s/frame-%u.rgb", directory, frame);
    if (length < 0 || (size_t)length >= sizeof(path)) fail("Write Arcade frame", "path is too long");
    FILE *file = fopen(path, "wb");
    if (!file) fail("Open Arcade frame", strerror(errno));
    if (fwrite(rgb, 3, size, file) != size || fclose(file)) fail("Write Arcade frame", strerror(errno));
    free(rgb);
    printf("{\"frame\":%u,\"ms\":%.0f,\"backend\":\"compiled\"%s}\n", frame, millis,
        rt_reset_requested ? ",\"restartRequested\":true" : "");
}

static double probe_wait(const char *text, const char *command) {
    const size_t digits = strspn(text, "0123456789");
    const unsigned long ms = digits && digits <= 5 && !text[digits] ? strtoul(text, NULL, 10) : 0;
    if (!ms || ms > 60000) fail("Expected a wait of 1 to 60000 milliseconds", command);
    return (double)ms;
}

static bool probe_pointer(const char *command, size_t width) {
    int x, y, read = -1;
    unsigned button;
    if (sscanf(command, "pointer-move=%d,%d%n", &x, &y, &read) == 2 && (size_t)read == width) input_pointer_move(x, y);
    else if (sscanf(command, "pointer-wheel=%d,%d%n", &x, &y, &read) == 2 && (size_t)read == width) input_pointer_wheel(100.0 * x, -100.0 * y);
    else {
        const bool down = !strncmp(command, "pointer-down=", 13);
        if (!down && strncmp(command, "pointer-up=", 11)) return false;
        const char *numbers = command + (down ? 13 : 11);
        if (sscanf(numbers, "%u,%d,%d%n", &button, &x, &y, &read) != 3 || numbers + read != command + width || !button || button > 5)
            fail("Read Arcade probe input", command);
        input_pointer_button((int)button, down, x, y);
    }
    return true;
}

static void probe_input(const char *command, size_t width, int player, bool pad) {
    if (!pad && probe_pointer(command, width)) return;
    if (pad && width == 7 && !strncmp(command, "connect", width)) return;
    if (pad && width == 10 && !strncmp(command, "disconnect", width)) { release_pad(player); return; }
    if (pad && (!strncmp(command, "x=", 2) || !strncmp(command, "y=", 2))) {
        char *end;
        const long value = strtol(command + 2, &end, 10);
        if (end == command + 2 || end != command + width || value < INT16_MIN || value > INT16_MAX)
            fail("Expected an SDL axis value from -32768 through 32767", command);
        stick(player, *command == 'x' ? SDL_CONTROLLER_AXIS_LEFTX : SDL_CONTROLLER_AXIS_LEFTY, (int)value);
        return;
    }
    const bool browser_down = !strncmp(command, "browser-key-down=", 17);
    if (!pad && (browser_down || !strncmp(command, "browser-key-up=", 15))) {
        char *end;
        const long id = strtol(command + (browser_down ? 17 : 15), &end, 10);
        if (end != command + width || id <= 0 || id >= 1020) fail("Read Arcade browser keyboard key", command);
        if (id >= 1016) key_event(id < 1018 ? 16 : 17, (int)id, browser_down);
        else key_event((int)id, 0, browser_down);
        return;
    }
    if (!pad && width >= 5 && !strncmp(command, "key=", 4)) {
        const char *name = command + 4;
        const size_t length = width - 4;
        SDL_Keycode key = SDLK_UNKNOWN;
        bool shift = false;
        if (length == 1 && *name >= 'A' && *name <= 'Z') { key = *name + ('a' - 'A'); shift = true; }
        else if (length == 1 && strchr("abcdefghijklmnopqrstuvwxyz0123456789.-", *name)) key = *name;
        else if (length == 5 && !strncmp(name, "enter", 5)) key = SDLK_RETURN;
        else if (length == 9 && !strncmp(name, "backspace", 9)) key = SDLK_BACKSPACE;
        else if (length == 6 && !strncmp(name, "escape", 6)) key = SDLK_ESCAPE;
        if (key == SDLK_UNKNOWN) fail("Read Arcade prompt test key", command);
        if (shift) sdl_key(SDLK_LSHIFT, true);
        sdl_key(key, true);
        if (length == 1 && media_text_active()) media_text_insert((char[]){*name, 0});
        sdl_key(key, false);
        if (shift) sdl_key(SDLK_LSHIFT, false);
        return;
    }
    const bool down = *command == '+', up = *command == '-';
    const char *name = command + (down || up);
    const size_t length = width - (down || up);
    for (unsigned i = 0; i < BUTTONS; i++) {
        if (strlen(buttons[i].name) != length || strncmp(name, buttons[i].name, length)) continue;
        if (!up) rt_button(buttons[i].key, true, player);
        if (!down) rt_button(buttons[i].key, false, player);
        return;
    }
    fail("Expected an Arcade button or wait=MILLISECONDS", command);
}

static void probe(int argc, char **argv) {
    // The simulator starts 16 ms into its clock.
    const double origin = 16;
    double millis = 0;
    rt_run_until(origin);
    write_frame(argv[2], 0, millis);
    static const char *const defaults[] = {"right", "a", "left"};
    for (unsigned i = 0; argc == 3 && i < 3; i++) {
        probe_input(defaults[i], strlen(defaults[i]), 0, false);
        rt_run_until(origin + millis);
        write_frame(argv[2], i + 1, millis);
    }
    for (int i = 3; i < argc; i++) {
        const char *command = argv[i];
        if (!strncmp(command, "restart:", 8)) {
            if (!rt_reset_requested || !command[8]) fail("Restart Arcade probe without a pending reset or output directory", command);
            argv[i - 2] = argv[0];
            argv[i - 1] = "--probe";
            argv[i] += 8;
            restart(argv + i - 2);
        }
        if (!strncmp(command, "wait=", 5) || !strncmp(command, "poll=", 5)) millis += probe_wait(command + 5, command);
        else {
            const bool early = !strncmp(command, "edge:", 5);
            if (early) command += 5;
            int player = 0;
            const bool numbered = !strncmp(command, "pad", 3) && command[3] >= '1' && command[3] <= '4' && command[4] == ':';
            const bool pad = numbered || !strncmp(command, "pad:", 4);
            if (numbered) player = command[3] - '1';
            if (pad) command += numbered ? 5 : 4;
            const char *suffix = strchr(command, '@');
            const size_t width = suffix ? (size_t)(suffix - command) : strlen(command);
            if (suffix) millis += probe_wait(suffix + 1, command);
            if (!early && !rt_reset_requested) rt_run_until(origin + millis);
            if (!rt_reset_requested) probe_input(command, width, player, pad);
        }
        if (!rt_reset_requested) rt_run_until(origin + millis);
        write_frame(argv[2], (unsigned)(i - 2), millis);
    }
}

// ---- real play ----
static double real_clock(void) { return 16 + (double)SDL_GetTicks64(); }

static SDL_GameController *pads[PLAYERS];
static int pad_player(SDL_JoystickID id) {
    for (int i = 0; i < PLAYERS; i++)
        if (pads[i] && SDL_JoystickInstanceID(SDL_GameControllerGetJoystick(pads[i])) == id) return i;
    return -1;
}

static bool dispatch(void) {
    SDL_Event event;
    while (SDL_PollEvent(&event)) {
        switch (event.type) {
        case SDL_QUIT: return false;
        case SDL_KEYDOWN: case SDL_KEYUP: sdl_key(event.key.keysym.sym, event.type == SDL_KEYDOWN); break;
        case SDL_TEXTINPUT: media_text_insert(event.text.text); break;
        case SDL_CONTROLLERDEVICEADDED:
            for (int i = 0; i < PLAYERS; i++) if (!pads[i]) { pads[i] = SDL_GameControllerOpen(event.cdevice.which); break; }
            break;
        case SDL_CONTROLLERDEVICEREMOVED: {
            const int player = pad_player(event.cdevice.which);
            if (player < 0) break;
            release_pad(player);
            SDL_GameControllerClose(pads[player]);
            pads[player] = NULL;
            break;
        }
        case SDL_CONTROLLERBUTTONDOWN: case SDL_CONTROLLERBUTTONUP: {
            const int player = pad_player(event.cbutton.which);
            for (unsigned i = 0; player >= 0 && i < BUTTONS; i++)
                if (buttons[i].pad == event.cbutton.button) rt_button(buttons[i].key, event.type == SDL_CONTROLLERBUTTONDOWN, player);
            break;
        }
        case SDL_CONTROLLERAXISMOTION: {
            const int player = pad_player(event.caxis.which);
            if (player >= 0) stick(player, event.caxis.axis, event.caxis.value);
            break;
        }
        case SDL_MOUSEMOTION: input_pointer_move(event.motion.x, event.motion.y); break;
        case SDL_MOUSEBUTTONDOWN: case SDL_MOUSEBUTTONUP:
            if (event.button.button <= SDL_BUTTON_X2)
                input_pointer_button(event.button.button, event.type == SDL_MOUSEBUTTONDOWN, event.button.x, event.button.y);
            break;
        case SDL_MOUSEWHEEL: {
            // One step of the wheel is 100 pixels in a browser, and down is positive there.
            const int step = event.wheel.direction == SDL_MOUSEWHEEL_FLIPPED ? -100 : 100;
#if SDL_VERSION_ATLEAST(2, 0, 18)
            input_pointer_wheel(step * event.wheel.preciseX, -step * event.wheel.preciseY);
#else
            input_pointer_wheel(step * event.wheel.x, -step * event.wheel.y);
#endif
            break;
        }
        case SDL_WINDOWEVENT:
            if (event.window.event == SDL_WINDOWEVENT_LEAVE) input_pointer_leave();
            break;
        default: break;
        }
    }
    return true;
}

static void sdl_check(bool ok, const char *what) { if (!ok) fail(what, SDL_GetError()); }

static void play(char **argv) {
    sdl_check(SDL_Init(SDL_INIT_VIDEO | SDL_INIT_AUDIO | SDL_INIT_GAMECONTROLLER) >= 0, "Initialize SDL");
    atexit(SDL_Quit);
    SDL_Window *window = SDL_CreateWindow(rt_program.title, SDL_WINDOWPOS_CENTERED, SDL_WINDOWPOS_CENTERED,
        160 * 4, 120 * 4, SDL_WINDOW_RESIZABLE);
    sdl_check(window, "Open SDL window");
    SDL_Renderer *renderer = SDL_CreateRenderer(window, -1, SDL_RENDERER_SOFTWARE);
    sdl_check(renderer, "Open SDL renderer");
    SDL_Texture *texture = NULL;
    SDL_AudioSpec format = {.freq = AUDIO_RATE, .format = AUDIO_S16SYS, .channels = 1, .samples = 512};
    const SDL_AudioDeviceID audio = SDL_OpenAudioDevice(NULL, 0, &format, NULL, 0);
    if (audio) SDL_PauseAudioDevice(audio, 0);
    rt_clock = real_clock;
    rt_start((uint32_t)SDL_GetPerformanceCounter());
    while (dispatch() && !rt_reset_requested) {
        rt_run_until(rt_now());
        if (rt_screen_shown) {
            rt_screen_shown = false;
            if (!texture) {
                texture = SDL_CreateTexture(renderer, SDL_PIXELFORMAT_ARGB8888, SDL_TEXTUREACCESS_STREAMING, rt_screen_width, rt_screen_height);
                sdl_check(texture && !SDL_RenderSetLogicalSize(renderer, rt_screen_width, rt_screen_height), "Create Arcade screen");
            }
            sdl_check(!SDL_UpdateTexture(texture, NULL, rt_screen, rt_screen_width * (int)sizeof(*rt_screen)) &&
                !SDL_RenderClear(renderer) && !SDL_RenderCopy(renderer, texture, NULL, NULL), "Show Arcade frame");
            SDL_RenderPresent(renderer);
        }
        // Keep about 50 ms of sound ahead of the device.
        while (audio && SDL_GetQueuedAudioSize(audio) < AUDIO_RATE / 20 * sizeof(int16_t)) {
            int16_t samples[441];
            media_render(samples, 441);
            sdl_check(!SDL_QueueAudio(audio, samples, sizeof(samples)), "Queue Arcade sound");
        }
        SDL_ShowCursor(input_cursor_visible ? SDL_ENABLE : SDL_DISABLE);
        // Saving once a second keeps up with a program that writes in every frame.
        static double saved;
        if (rt_now() >= saved + 1000) { save_settings(); saved = rt_now(); }
        const double idle = rt_next_timer() - rt_now();
        if (idle >= 1) SDL_Delay(idle > 5 ? 5 : (Uint32)idle);
    }
    if (rt_reset_requested) restart(argv);
    save_settings();
}

int main(int argc, char **argv) {
    rt_probe = argc >= 3 && !strcmp(argv[1], "--probe");
    if (argc != 1 && !rt_probe) {
        fprintf(stderr, "Usage: %s [--probe output-directory [BUTTON|+BUTTON|-BUTTON|wait=MILLISECONDS|poll=MILLISECONDS ...]]\n", argv[0]);
        return EXIT_FAILURE;
    }
    find_settings();
    if (rt_probe) {
        rt_start(1);
        probe(argc, argv);
        save_settings();
    } else play(argv);
    return EXIT_SUCCESS;
}
