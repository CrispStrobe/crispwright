/* Checks on stdout, times (ms) on stderr. */
#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec * 1e3 + t.tv_nsec / 1e6;
}

static int sieve(void) {
    enum { N = 8000000 };
    unsigned char *composite = calloc(N + 1, 1);
    int count = 0;
    for (int i = 2; i <= N; i++) {
        if (composite[i]) continue;
        count++;
        for (long long j = (long long)i * i; j <= N; j += i) composite[j] = 1;
    }
    free(composite);
    return count;
}

static double matmul(void) {
    enum { N = 256 };
    static double a[N][N], b[N][N], c[N][N];
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++) a[i][j] = i + j, b[i][j] = i - j;
    memset(c, 0, sizeof c);
    for (int i = 0; i < N; i++)
        for (int k = 0; k < N; k++)
            for (int j = 0; j < N; j++) c[i][j] += a[i][k] * b[k][j];
    return c[17][31] + c[200][100];
}

static double nbody(void) {
    double x[5], y[5], vx[5] = {0}, vy[5] = {0}, m[5];
    for (int i = 0; i < 5; i++) x[i] = cos(i) * (i + 1), y[i] = sin(i) * (i + 1), m[i] = 1.0 / (i + 1);
    for (int step = 0; step < 1000000; step++) {
        for (int i = 0; i < 5; i++)
            for (int j = i + 1; j < 5; j++) {
                double dx = x[i] - x[j], dy = y[i] - y[j], d2 = dx * dx + dy * dy + 0.01;
                double f = 0.0001 / (d2 * sqrt(d2));
                vx[i] -= dx * m[j] * f, vy[i] -= dy * m[j] * f;
                vx[j] += dx * m[i] * f, vy[j] += dy * m[i] * f;
            }
        for (int i = 0; i < 5; i++) x[i] += vx[i] * 0.0001, y[i] += vy[i] * 0.0001;
    }
    double e = 0;
    for (int i = 0; i < 5; i++) e += m[i] * (vx[i] * vx[i] + vy[i] * vy[i]);
    return e;
}

static int compare(const void *a, const void *b) {
    uint32_t x = *(const uint32_t *)a, y = *(const uint32_t *)b;
    return (x > y) - (x < y);
}
static uint32_t sorting(void) {
    enum { N = 1000000 };
    uint32_t *v = malloc(N * sizeof *v), s = 12345, h = 0;
    for (int i = 0; i < N; i++) s ^= s << 13, s ^= s >> 17, s ^= s << 5, v[i] = s;
    qsort(v, N, sizeof *v, compare);
    for (int i = 0; i < N; i += 1000) h = h * 31 + v[i];
    free(v);
    return h;
}

static int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }

int main(void) {
    double t0 = now();
    printf("sieve %d\n", sieve());
    double t1 = now();
    printf("matmul %.0f\n", matmul());
    double t2 = now();
    printf("nbody %.9f\n", nbody());
    double t3 = now();
    printf("qsort %08x\n", (unsigned)sorting());
    double t4 = now();
    printf("fib %d\n", fib(35));
    double t5 = now();
    fprintf(stderr, "sieve %.0f matmul %.0f nbody %.0f qsort %.0f fib %.0f total %.0f",
            t1 - t0, t2 - t1, t3 - t2, t4 - t3, t5 - t4, t5 - t0);
    return 0;
}
