// Pinned PXT's music.randomizeSound. Each launch draws a sound like the authored
// one, so its spans exist only at runtime. The draws follow PXT's order.
struct arcade_sound_recipe {
    unsigned wave;
    double from, to, start, end, duration;
    enum { ARCADE_SOUND_PLAIN, ARCADE_SOUND_VIBRATO, ARCADE_SOUND_TREMOLO, ARCADE_SOUND_WARBLE } effect;
    enum { ARCADE_SOUND_LINEAR, ARCADE_SOUND_CURVE, ARCADE_SOUND_LOGARITHMIC } curve;
};

static double sound_clamp(double low, double high, double value) {
    return fmin(high, fmax(low, value));
}

static int sound_sign(double value) {
    return (value > 0) - (value < 0);
}

static void randomize_sound(struct arcade_sound_recipe *sound) {
    static const unsigned waves[] = {3, 2, 15, 1};
    const int curve = (int)game_random_range(0, 2);
    sound->curve = curve == 1 ? ARCADE_SOUND_LINEAR : curve == 2 ? ARCADE_SOUND_CURVE : ARCADE_SOUND_LOGARITHMIC;
    sound->duration = sound_clamp(fmin(100, sound->duration), fmax(2000, sound->duration),
        sound->duration + (game_random() - 0.5) * sound->duration);
    const bool noise = sound->wave == 18;
    if (!noise || game_random() < 0.2) {
        sound->wave = waves[(int)game_random_range(0, 3)];
        if (noise || sound->effect != ARCADE_SOUND_PLAIN || game_random() < 0.1) {
            const int effect = (int)game_random_range(0, 2);
            sound->effect = effect == 1 ? ARCADE_SOUND_WARBLE : effect == 2 ? ARCADE_SOUND_TREMOLO : ARCADE_SOUND_VIBRATO;
        }
    }
    const double slope = sound->to - sound->from;
    double next = slope + slope * 2 * (game_random() - 0.5);
    if (sound_sign(slope) != sound_sign(next)) next *= -1;
    next = sound_clamp(-5000, 5000, next);
    sound->from = sound_clamp(fmax(-next, 1), sound_clamp(1, 5000, 5000 - next), game_random() * 5000);
    sound->to = sound_clamp(1, 5000, sound->from + next);
    const double fade = sound->end - sound->start;
    next = sound_clamp(-255, 255, fade + fade * (game_random() - 0.5));
    if (sound_sign(fade) != sound_sign(next)) next *= -1;
    sound->start = sound_clamp(fmax(-next, 0), sound_clamp(0, 255, 255 - next), game_random() * 255);
    sound->end = sound_clamp(0, 255, sound->start + next);
}

enum { ARCADE_SOUND_STEPS = 20 };

// Frequency and level out of 1024, truncated as PXT writes its instructions.
static void sound_step(const struct arcade_sound_recipe *sound, unsigned index, unsigned count, bool simple,
        int volume, double *frequency, double *level) {
    const double time = index * (sound->duration / (simple ? 1 : count));
    const double span = sound->to - sound->from, side = index % 2 ? 1 : -1;
    double hz = sound->curve == ARCADE_SOUND_CURVE ?
            sound->from + span * sin(time / sound->duration * (3.14159265358979323846 / 2)) :
        sound->curve == ARCADE_SOUND_LOGARITHMIC ?
            sound->from + log(1 + 9 * (time / sound->duration)) / log(10) * span :
            sound->from + time * span / sound->duration;
    double loudness = (sound->start + time * (sound->end - sound->start) / sound->duration) / 255 * volume;
    if (sound->effect == ARCADE_SOUND_VIBRATO) hz = fmax(hz + side * 100, 0);
    if (sound->effect == ARCADE_SOUND_WARBLE) hz = fmax(hz + side * 1000, 0);
    if (sound->effect == ARCADE_SOUND_TREMOLO) loudness = sound_clamp(0, 1023, loudness + side * 500);
    *frequency = trunc(hz);
    *level = trunc(loudness) / 1024;
}

static unsigned sound_spans(const struct arcade_sound_recipe *sound, int volume,
        struct arcade_audio_span spans[ARCADE_SOUND_STEPS]) {
    const bool simple = sound->curve == ARCADE_SOUND_LINEAR && sound->effect == ARCADE_SOUND_PLAIN;
    const unsigned count = simple ? 2 : (unsigned)fmin(ARCADE_SOUND_STEPS, floor(sound->duration / 5));
    if (count < 2) return 0;
    const unsigned width = (unsigned)floor(sound->duration / (count - 1));
    const double cycle = sound->wave >= 16 ? 64 : 1;
    double phase = 0;
    unsigned used = 0;
    for (unsigned index = 0; index + 1 < count; index++) {
        double from, to, start, end;
        sound_step(sound, index, count, simple, volume, &from, &start);
        sound_step(sound, index + 1, count, simple, volume, &to, &end);
        if (start > 0 || end > 0) spans[used++] = (struct arcade_audio_span){
            index * width * 48, width * 48, sound->wave, from, to, start, end, phase};
        phase = fmod(phase + (from + to) * width / 2000, cycle);
    }
    return used;
}
