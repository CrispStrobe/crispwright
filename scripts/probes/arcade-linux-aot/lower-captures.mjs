// SPDX-License-Identifier: BSD-3-Clause
// PXT keeps the latest handler of a button event. A handler inside a procedure can
// read the arguments of that procedure, so each registration stores them and the
// handler copies them when it starts.
const UNSET = new Map([['number', '0'], ['boolean', 'false'], ['string', '""'], ['Sprite', 'null'], ['Image', 'null']]);

export function captureButtonArguments (ts, file, isButton) {
    const edits = [], globals = [];
    const isRead = node => !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node) &&
        !(ts.isPropertyAssignment(node.parent) && node.parent.name === node);
    const names = (root, visit) => {
        const step = node => {
            if (ts.isIdentifier(node) && isRead(node)) visit(node);
            ts.forEachChild(node, step);
        };
        step(root);
    };
    // The nearest function argument with this name, unless a local hides it.
    const argumentOf = (id, callback) => {
        for (let node = id.parent; node; node = node.parent) {
            if (ts.isBlock(node) || ts.isSourceFile(node)) {
                if (node.statements.some(statement => ts.isVariableStatement(statement) &&
                    statement.declarationList.declarations.some(({name}) => name.getText(file) === id.text))) return null;
            }
            if ((ts.isForStatement(node) || ts.isForOfStatement(node)) && node.initializer &&
                ts.isVariableDeclarationList(node.initializer) &&
                node.initializer.declarations.some(({name}) => name.getText(file) === id.text)) return null;
            if (!ts.isFunctionLike(node)) continue;
            const parameter = node.parameters.find(({name}) => name.getText(file) === id.text);
            if (parameter) return node.pos >= callback.pos && node.end <= callback.end ? null : {parameter, owner: node};
        }
        return null;
    };
    const isChanged = ({parameter, owner}) => {
        let changed = false;
        names(owner.body, id => {
            const {parent} = id;
            if (id.text !== parameter.name.text) return;
            changed ||= ts.isBinaryExpression(parent) && parent.left === id && parent.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                parent.operatorToken.kind <= ts.SyntaxKind.LastAssignment ||
                (ts.isPrefixUnaryExpression(parent) || ts.isPostfixUnaryExpression(parent)) &&
                    [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(parent.operator);
        });
        return changed;
    };
    const visit = node => {
        ts.forEachChild(node, visit);
        if (!ts.isExpressionStatement(node) || !ts.isCallExpression(node.expression) || !ts.isBlock(node.parent)) return;
        const call = node.expression, callback = call.arguments.at(-1);
        if (!ts.isPropertyAccessExpression(call.expression) || call.expression.name.text !== 'onEvent' ||
            !isButton(call.expression.expression.getText(file)) || !callback ||
            !(ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) || !ts.isBlock(callback.body)) return;
        const captured = new Map();
        names(callback.body, id => {
            const found = argumentOf(id, callback);
            if (!found) return;
            const type = found.parameter.type?.getText(file);
            if (!UNSET.has(type) || ts.isShorthandPropertyAssignment(id.parent) || isChanged(found)) return;
            if (!captured.has(id.text)) captured.set(id.text, {type, uses: []});
            captured.get(id.text).uses.push(id);
        });
        if (!captured.size) return;
        const stores = [], copies = [];
        for (const [name, {type, uses}] of captured) {
            const stored = 'bwAotButtonArgument' + globals.length, copy = stored + 'Copy';
            globals.push(`let ${stored}: ${type} = ${UNSET.get(type)};\n`);
            stores.push(`${stored} = ${name}; `);
            copies.push(type === 'Sprite' ? ` let ${copy}: Sprite = null; ${copy} = ${stored};` :
                ` const ${copy}: ${type} = ${stored};`);
            for (const use of uses) edits.push({start: use.getStart(file), end: use.end, text: copy});
        }
        const start = node.getStart(file), body = callback.body.getStart(file) + 1;
        edits.push({start, end: start, text: stores.join('')}, {start: body, end: body, text: copies.join('')});
    };
    visit(file);
    if (globals.length) edits.push({start: 0, end: 0, text: globals.join('')});
    return edits;
}

// Math.pickRandom reads a list as its own method does.
export function nameRandomPicks (ts, file) {
    const edits = [];
    const visit = node => {
        ts.forEachChild(node, visit);
        if (!ts.isCallExpression(node) || node.expression.getText(file) !== 'Math.pickRandom' || node.arguments.length !== 1) return;
        const [list] = node.arguments;
        edits.push({start: node.getStart(file), end: list.getStart(file), text: '('},
            {start: list.end, end: node.end, text: ')._pickRandom()'});
    };
    visit(file);
    return edits;
}
