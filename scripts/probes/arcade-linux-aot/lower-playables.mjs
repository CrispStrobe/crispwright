// SPDX-License-Identifier: BSD-3-Clause
const SOUNDS = /^music\.(?:createSong|stringPlayable|melodyPlayable|createSoundEffect)$/;

/**
 * A variable that holds a sound names one of the sounds the program writes down.
 * Number those sounds, store the number, and choose the sound where it plays.
 * A variable with any other use keeps its authored form.
 */
export function storedPlayableEdits (ts, file) {
    const uses = new Map(), declared = new Set(), edits = [];
    const visit = node => {
        if (ts.isIdentifier(node) && !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node)) {
            uses.set(node.text, [...uses.get(node.text) ?? [], node]);
            if (node.parent.name === node) declared.add(node.text);
        }
        ts.forEachChild(node, visit);
    };
    visit(file);
    const isNull = node => node?.kind === ts.SyntaxKind.NullKeyword;
    // The sound moves to where it plays, so its arguments cannot depend on when they run.
    const isConstant = node => ts.isIdentifier(node) ? /^(?:music|assets|hex|[A-Z]\w*)$/.test(node.text) && !declared.has(node.text) :
        ts.isPropertyAccessExpression(node) ? isConstant(node.expression) :
            !ts.isCallExpression(node) && !ts.isFunctionLike(node) && !ts.forEachChild(node, child => !isConstant(child));
    const isSound = node => node && ts.isCallExpression(node) && SOUNDS.test(node.expression.getText(file)) &&
        node.arguments.every(isConstant);
    for (const statement of file.statements) {
        if (!ts.isVariableStatement(statement) || statement.modifiers || statement.declarationList.declarations.length !== 1) continue;
        const [declaration] = statement.declarationList.declarations;
        const {name, type, initializer} = declaration;
        if (!ts.isIdentifier(name) || (type ? !/^(?:music\.)?Playable$/.test(type.getText(file)) : !isSound(initializer)) ||
            initializer && !isNull(initializer) && !isSound(initializer)) continue;
        const sounds = [], stored = [], plays = [], nulls = [];
        const store = node => {
            if (isNull(node)) return nulls.push(node);
            const text = node.getText(file).replace(/\s*\n\s*/g, ' ');
            if (!sounds.includes(text)) sounds.push(text);
            return stored.push({node, value: sounds.indexOf(text) + 1});
        };
        if (initializer) store(initializer);
        const supported = uses.get(name.text).every(node => {
            const {parent} = node;
            if (node === name) return true;
            if (ts.isBinaryExpression(parent)) {
                const kind = parent.operatorToken.kind, other = parent.left === node ? parent.right : parent.left;
                if (kind === ts.SyntaxKind.EqualsToken) {
                    return parent.left === node && ts.isExpressionStatement(parent.parent) &&
                        (isNull(other) || isSound(other)) && store(other);
                }
                if ([ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken,
                    ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(kind)) {
                    return isNull(other) && nulls.push(other);
                }
                return kind === ts.SyntaxKind.AmpersandAmpersandToken || kind === ts.SyntaxKind.BarBarToken;
            }
            if (ts.isIfStatement(parent) || ts.isPrefixUnaryExpression(parent)) return true;
            return ts.isCallExpression(parent) && parent.expression.getText(file) === 'music.play' &&
                parent.arguments.length === 2 && parent.arguments[0] === node &&
                ts.isExpressionStatement(parent.parent) && plays.push(parent);
        });
        // A sound that is stored once and never replaced needs no number.
        if (!supported || !plays.length || !type && stored.length === 1 && !nulls.length) continue;
        if (type) edits.push({start: type.getStart(file), end: type.end, text: 'number'});
        if (!initializer) edits.push({start: declaration.end, end: declaration.end, text: ' = 0'});
        for (const node of nulls) edits.push({start: node.getStart(file), end: node.end, text: '0'});
        for (const {node, value} of stored) edits.push({start: node.getStart(file), end: node.end, text: String(value)});
        for (const play of plays) {
            const mode = play.arguments[1].getText(file);
            const branches = sounds.map((sound, index) =>
                `if (${name.text} == ${index + 1}) { music.play(${sound}, ${mode}) } else `);
            edits.push({start: play.parent.getStart(file), end: play.parent.end,
                text: `${branches.join('')}{ music.play(null, ${mode}) }`});
        }
    }
    return edits;
}
