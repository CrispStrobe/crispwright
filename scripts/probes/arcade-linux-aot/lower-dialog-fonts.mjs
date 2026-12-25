// SPDX-License-Identifier: BSD-3-Clause
// Pinned MakeCode dialog fonts and the glyph subset a program needs.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

const dialogFontPath = '../../../overlay/scratch-vm/src/extensions/crispstrobe/arcade/speech-fonts.json';
const dialogFontSHA = '37b0229f75cbbe613390f03a6213790a62a2fe3825e93d675af725b9974575cb';
export const legacyDialogGlyph = code => (code >= 32 && code <= 126) || (code >= 0xa0 && code <= 0x17f);

function pinnedText (path, sha) {
    const bytes = readFileSync(new URL(path, import.meta.url));
    if (createHash('sha256').update(bytes).digest('hex') !== sha) {
        throw new Error('Pinned Arcade dialog font input has changed: ' + path);
    }
    return bytes.toString('utf8');
}

let dialogFonts;
export function dialogFontGlyphs () {
    if (!dialogFonts) {
        const fonts = JSON.parse(pinnedText(dialogFontPath, dialogFontSHA));
        dialogFonts = new Map([8, 12].map(height => {
            const {data, charWidth} = fonts['font' + height];
            const bytes = Buffer.from(data, 'base64');
            const byteHeight = Math.ceil(height / 8);
            const stride = 2 + charWidth * byteHeight;
            const glyphs = new Map();
            for (let offset = 0; offset < bytes.length; offset += stride) {
                const code = bytes.readUInt16LE(offset);
                const columns = Array.from({length: charWidth}, (_column, index) => {
                    const address = offset + 2 + index * byteHeight;
                    return byteHeight === 1 ? bytes[address] : bytes.readUInt16LE(address);
                });
                glyphs.set(code, columns);
            }
            return [height, glyphs];
        }));
    }
    return dialogFonts;
}

export function emitDialogGlyphs (codes) {
    if (![...codes].some(code => !legacyDialogGlyph(code))) return null;
    const fonts = dialogFontGlyphs();
    const wide = [...codes].some(code => code > 0x2000);
    // Runtime substitutions can add digits, signs and English primitive names.
    if (wide) for (let code = 32; code <= 126; code++) codes.add(code);
    const entries = [];
    for (const height of wide ? [8, 12] : [8]) {
        const glyphs = fonts.get(height);
        for (const code of [...codes].sort((a, b) => a - b)) {
            if (height === 8 && legacyDialogGlyph(code)) continue;
            const columns = glyphs.get(code);
            if (columns) entries.push(`    {${height * 65536 + code}, {${columns.join(', ')}}}`);
        }
    }
    const notices = [pinnedText('../../../overlay/scratch-gui/static/licenses/pxt-common-packages.MIT.txt',
        'a77a6a5073e272043c1242fca5c5a6dbf04a7629f50c2055ac26f57693a6a41e')];
    if (wide) notices.push(pinnedText('../../../overlay/scratch-gui/static/licenses/pxt-speech-font12.OFL.txt',
        'a6382124148b41b6fdc552e0a030f785d2227c50f74ed7fd6485bf5100d6e3d8'));
    const license = notices.join('\n').split('\n').map(line => '// ' + line).join('\n');
    return `// MakeCode dialog glyph subset from speech-fonts.json
// Source SHA-256 ${dialogFontSHA}
${license}
static const struct arcade_dialog_glyph arcade_dialog_glyphs[] = {
${entries.join(',\n')}
};`;
}
