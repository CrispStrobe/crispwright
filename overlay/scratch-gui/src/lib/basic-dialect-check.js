// SPDX-License-Identifier: BSD-3-Clause
// BBC BASIC typed into a Microsoft, Commodore or Locomotive interpreter fails
// with that machine's generic syntax error (`?SN ERROR`, `Syntax error in 2`),
// far from the cause and without saying which profile would run it. Before such
// a run, find the first construct that only BBC BASIC has and refuse with a
// message that names it and the profiles that run the program.
//
// Re-landed from the closed #2639 (2026-12-09) onto the per-profile Electron
// Starter editions: docs/ELECTRON-PROFILES.md records that cpcbasic,
// compact-cpc, compact-c64 and c64-basic still stop at `2 PROCmain`.

// Each test runs on one statement with strings and comments removed. A keyword
// followed by `=` is an assignment to a variable of that name, not the keyword.
const NOT_ASSIGNED = '(?!\\s*[%$]?\\s*=)';
const BBC_ONLY = [
    [new RegExp(`^DEF\\s*PROC[A-Za-z_@]`, 'i'), 'DEF PROC'],
    [new RegExp(`^ENDPROC\\b${NOT_ASSIGNED}`, 'i'), 'ENDPROC'],
    [new RegExp(`^REPEAT\\b${NOT_ASSIGNED}`, 'i'), 'REPEAT'],
    [new RegExp(`^UNTIL\\b${NOT_ASSIGNED}`, 'i'), 'UNTIL'],
    [new RegExp(`^ENDIF\\b${NOT_ASSIGNED}`, 'i'), 'ENDIF'],
    [new RegExp(`^ENDWHILE\\b${NOT_ASSIGNED}`, 'i'), 'ENDWHILE'],
    [new RegExp(`^ENDCASE\\b${NOT_ASSIGNED}`, 'i'), 'ENDCASE'],
    [/^CASE\b.*\bOF\s*$/i, 'CASE … OF'],
    [new RegExp(`^LOCAL\\b${NOT_ASSIGNED}`, 'i'), 'LOCAL'],
    [/^DEF\s*FN[A-Za-z_]\w*[%$]?\s*(\([^)]*\))?\s*$/i, 'multi-line DEF FN']
];

function statements (line) {
    // Blank out string literals, split on colons, stop at REM or ' comments.
    const code = line.replace(/"[^"]*"?/g, '""');
    const parts = [];
    for (const part of code.split(':')) {
        const text = part.trim();
        if (/^(REM\b|')/i.test(text)) break;
        parts.push(text);
    }
    return parts;
}

/**
 * The first BBC-only construct in source, or null. A `PROCname` call counts
 * only when the source also has `DEF PROCname`, so a Microsoft variable such as
 * `PROCESS=1` is never mistaken for one.
 * @param {string} source
 * @returns {{line: number, feature: string, text: string}|null}
 */
export function bbcOnlyFeature (source) {
    const lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
    const bodies = lines.map(line => statements(line.replace(/^\s*\d*\s*/, '')));
    const defined = new Set();
    for (const parts of bodies) {
        for (const statement of parts) {
            const match = /^DEF\s*PROC([A-Za-z_@][\w@]*)/i.exec(statement);
            if (match) defined.add(match[1].toUpperCase());
        }
    }
    for (let index = 0; index < bodies.length; index++) {
        for (const statement of bodies[index]) {
            let feature = BBC_ONLY.find(([pattern]) => pattern.test(statement))?.[1];
            const call = /^PROC([A-Za-z_@][\w@]*)/i.exec(statement);
            if (!feature && call && defined.has(call[1].toUpperCase())) feature = 'PROC call';
            if (feature) return {line: index + 1, feature, text: lines[index].trim().slice(0, 60)};
        }
    }
    return null;
}

// Microsoft (6502, 8086, GW-BASIC, uBASIC), Commodore and Locomotive BASIC
// (CPCBasic, CrispBASIC Compact CPC, the CPC's own ROM) and CrispBASIC Compact
// on the C64 (a Locomotive/Microsoft-style subset) have none of the constructs
// above. OpenSE BASIC has PROC and LOCAL of its own, and the remaining dialects
// are BBC BASIC or checked by their own compiler.
const CHECKED_DIALECTS = new Set(['ms', 'cbm', 'locomotive', 'compact']);

/** Whether a profile's dialect is guarded against BBC BASIC source. */
export const basicDialectChecked = dialect => CHECKED_DIALECTS.has(dialect);

/**
 * A refusal for running BBC BASIC source on another dialect's interpreter.
 * @param {string} source
 * @param {object} options
 * @param {string} options.dialect the profile's dialect (bw-matrix/code-languages.js)
 * @param {string} options.label the selected profile's display name
 * @param {string[]} options.runners display names of profiles that run BBC BASIC
 * @param {boolean} [options.german]
 * @returns {{line: number, feature: string, message: string}|null}
 */
export function basicDialectRefusal (source, {dialect, label, runners = [], german = false} = {}) {
    if (!basicDialectChecked(dialect)) return null;
    const found = bbcOnlyFeature(source);
    if (!found) return null;
    const names = runners.filter(Boolean);
    const or = german ? ' oder ' : ' or ';
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')}${or}${names[names.length - 1]}` : names[0];
    const message = german ?
        `Zeile ${found.line} verwendet ${found.feature}: Das ist BBC BASIC. ${label} versteht diesen Dialekt nicht ` +
            `und bricht mit einem Syntaxfehler ab.${list ? ` Führe das Programm mit ${list} aus.` : ''}` :
        `Line ${found.line} uses ${found.feature}, which is BBC BASIC. ${label} speaks a different dialect and ` +
            `would stop there with a syntax error.${list ? ` Run this program with ${list}.` : ''}`;
    return {line: found.line, feature: found.feature, message};
}
