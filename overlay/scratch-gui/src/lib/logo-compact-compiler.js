// SPDX-License-Identifier: BSD-3-Clause
// Logo is compiled by CrispLogo's own logoc (WebAssembly, locked in
// crisplogo-compiler.lock.json): to compact C89 for ACK's EM consoles, or to C99
// for the FTLC pack. This adapter only selects the route and reports logoc's
// diagnostics; it never interprets Logo itself.
import {ackRouteAvailable, ackRouteFor} from './bw-lang/ack.js';

export const LOGO_BERKELEY_PROFILE = 'berkeley-dos';
export const LOGO_FTLC_PROFILE = 'logo-ftlc';
export const LOGO_FTLC_LABEL = 'CrispLogo · compiled with FTLC (in the browser)';
export const logoEmTargets = Object.freeze(['em44', 'em22']);
export const logoEmProfile = target => `logo-${target}`;
export const logoEmTargetFor = profile => logoEmTargets.find(target => profile === logoEmProfile(target)) || null;
export const logoEmLabel = target => `Compact Logo · ACK ${target.toUpperCase()}`;
export const logoEmAvailable = (device, target) => !device && logoEmTargets.includes(target) &&
    ackRouteAvailable('c', null, target);
export const logoEmRoute = (device, target) => logoEmAvailable(device, target) ? ackRouteFor('c', null, target) : null;

const importCompiler = url => import(/* webpackIgnore: true */ url);
const location = /^([A-Za-z0-9_][A-Za-z0-9_.-]*\.lgo):(\d+):(\d+): /;

/** FILE:LINE:COLUMN from logoc or from a compiled program's error report. */
export function logoDiagnostic (text) {
    const lines = String(text || '').split('\n');
    for (const line of lines) {
        const match = location.exec(line);
        if (match) return {filename: match[1], line: Number(match[2]), column: Number(match[3]), message: line.trim()};
    }
    return null;
}

// logoc's console host has no random numbers, and would read an empty word where
// this console has no keyboard input. LogoHost is the interface it generates.
const consoleHost = `
/* CrispWright's console for the program above. */
#include <unistd.h>
static bool bw_write(void *context, const char *data, size_t size)
{
    (void)context;
    return fwrite(data, 1, size, stdout) == size;
}
static void bw_error(void *context, const char *file, unsigned line, unsigned column, const char *message)
{
    (void)context;
    fprintf(stderr, "%s:%u:%u: %s\\n", file, line, column, message);
}
static uint32_t bw_random(void *context)
{
    uint32_t value;
    (void)context;
    if (getentropy(&value, sizeof value)) abort();
    return value;
}
static int bw_no_input(void *context)
{
    (void)context;
    return LOGO_INPUT_ERROR;
}
int main(void)
{
    LogoHost host = {.write = bw_write, .diagnostic = bw_error, .random_u32 = bw_random, .read_byte = bw_no_input};
    int status = logo_run(&host);
    return fflush(stdout) == 0 ? status : EXIT_FAILURE;
}
`;

/** Compile Logo to a C99 console program. */
export const prepareConsoleLogo = async options => {
    const {c} = await prepareCompactLogo({...options, profile: 'c99'});
    return {c: `#define LOGO_NO_MAIN 1\n${c}${consoleHost}`, standard: 'C99'};
};

/** Compile Logo to compact C89 (or another logoc profile) with the locked logoc worker package. */
export async function prepareCompactLogo ({source, filename = 'editor.lgo', signal, baseURL, profile = 'c89',
    loadCompiler = importCompiler} = {}) {
    const url = new URL('compiler/compile-logo.mjs', baseURL ||
        new URL('static/crisplogo-compiler/', globalThis.document?.baseURI || globalThis.location?.href)).href;
    let compiler;
    try { compiler = await loadCompiler(url); }
    catch (error) {
        throw new Error(`The Logo compiler is unavailable. Restore its locked package with npm run package:crisplogo:compiler. ${error.message}`);
    }
    if (typeof compiler.compileLogo !== 'function') throw new Error('The staged Logo compiler has no compileLogo entrypoint.');
    try {
        return {c: await compiler.compileLogo(source, {profile, filename, signal}), standard: profile.toUpperCase()};
    } catch (error) {
        if (error?.name === 'AbortError' || error?.name === 'TimeoutError') throw error;
        const diagnostic = logoDiagnostic(error?.message);
        throw Object.assign(new Error(String(error?.message || error).trim()), diagnostic && {
            filename: diagnostic.filename, line: diagnostic.line, column: diagnostic.column, kind: 'logoc'
        });
    }
}
