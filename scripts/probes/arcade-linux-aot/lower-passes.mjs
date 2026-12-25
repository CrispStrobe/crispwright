// SPDX-License-Identifier: BSD-3-Clause
// Source edits that run before lowering. Each one maps later positions back to the authored text.
import {createRequire} from 'node:module';
import {buttonTarget, NAMED_HANDLER_EVENTS, SPRITE_CREATORS} from './lower-tables.mjs';

const requireGui = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url));
const ts = requireGui('typescript');

// Apply source edits and map each later position back to where it was written.
export function editedSource (file, edits) {
    if (!edits.length) return null;
    edits.sort((left, right) => left.start - right.start);
    let source = '', offset = 0;
    for (const edit of edits) {
        source += file.text.slice(offset, edit.start);
        edit.output = source.length;
        source += edit.text;
        offset = edit.end;
    }
    source += file.text.slice(offset);
    return {source, originalOffset: position => {
        const edit = edits.findLast(entry => entry.output <= position);
        if (!edit) return position;
        const past = position - edit.output - edit.text.length;
        return past < 0 ? edit.start : edit.end + past;
    }};
}

// PXT translates a Python class of numbers into static fields that one method
// fills, with an accessor for each instance. Without instances it is an enum.
export function restoreNumericClasses (file) {
    const edits = [];
    for (const [index, statement] of file.statements.entries()) {
        const next = file.statements[index + 1];
        if (!ts.isClassDeclaration(statement) || !statement.name || statement.heritageClauses) continue;
        const name = statement.name.text, fill = '__init' + name;
        const isStatic = member => member.modifiers?.some(entry => entry.kind === ts.SyntaxKind.StaticKeyword);
        const fields = statement.members.filter(member => ts.isPropertyDeclaration(member) && isStatic(member));
        const method = statement.members.find(member => ts.isMethodDeclaration(member) && member.name.getText(file) === fill);
        if (!method?.body || !next || next.getText(file).replace(/;$/, '') !== `${name}.${fill}()`) continue;
        const names = new Set(fields.map(field => field.name.getText(file)));
        const generated = member => member === method || fields.includes(member) ||
            /^(?:___\w+?(?:_is_set)?|\w+)$/.test(member.name?.getText(file) ?? '') && !isStatic(member) &&
            (ts.isPropertyDeclaration(member) ? member.name.getText(file).startsWith('___') :
                ts.isAccessor(member) && names.has(member.name.getText(file)));
        if (!names.size || !statement.members.every(generated)) continue;
        const entries = method.body.statements.map(entry => new RegExp(`^${name}\\.(\\w+) = (-?\\d+);?$`).exec(entry.getText(file)));
        if (entries.length !== names.size || !entries.every(entry => entry && names.delete(entry[1]))) continue;
        let numeric = true;
        const visit = node => {
            if (node === statement || node === next) return;
            if (ts.isIdentifier(node) && node.text === name) {
                const access = node.parent;
                numeric &&= ts.isPropertyAccessExpression(access) && access.expression === node &&
                    entries.some(entry => entry[1] === access.name.text) &&
                    !(ts.isBinaryExpression(access.parent) && access.parent.left === access &&
                        access.parent.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                        access.parent.operatorToken.kind <= ts.SyntaxKind.LastAssignment) &&
                    !ts.isPrefixUnaryExpression(access.parent) && !ts.isPostfixUnaryExpression(access.parent);
            }
            ts.forEachChild(node, visit);
        };
        visit(file);
        if (!numeric) continue;
        const start = statement.getStart(file);
        const body = `enum ${name} { ${entries.map(([, key, value]) => `${key} = ${value}`).join(', ')} }`;
        edits.push({start, end: next.end, text: body + file.text.slice(start, next.end).replace(/[^\n]/g, '')});
    }
    return editedSource(file, edits);
}

// Give a let or const that hides an outer project name its own name, because
// the lowering keeps one meaning per name in each nested scope.
export function renameShadowedLocals (file) {
    const edits = [], authored = new Map();
    let count = 0;
    const localName = id => {
        let renamed;
        do renamed = `${id}_local${++count}`; while (file.text.includes(renamed));
        authored.set(renamed, id);
        return renamed;
    };
    const locals = node => {
        const names = new Map();
        const declare = (id, renames) => {
            if (id && ts.isIdentifier(id)) names.set(id.text, renames);
        };
        const list = declarations => declarations?.declarations?.forEach(({name}) =>
            declare(name, Boolean(declarations.flags & ts.NodeFlags.BlockScoped)));
        const statements = node.statements ?? node.clauses?.flatMap(clause => [...clause.statements]) ?? [];
        for (const statement of statements) {
            if (ts.isVariableStatement(statement)) list(statement.declarationList);
            else if (ts.isFunctionDeclaration(statement)) declare(statement.name, false);
        }
        if (ts.isIterationStatement(node, false) && node.initializer && ts.isVariableDeclarationList(node.initializer)) {
            list(node.initializer);
        }
        // A procedure is declared before the project values that its parameters may repeat.
        const inProcedure = ts.isFunctionDeclaration(node);
        node.parameters?.forEach(({name}) => declare(name, inProcedure));
        return names;
    };
    const visit = (node, scope) => {
        if (ts.isIdentifier(node)) {
            const renamed = scope.get(node.text);
            const {parent} = node;
            if (!renamed || parent.name === node && !ts.isVariableDeclaration(parent) && !ts.isParameter(parent) &&
                !ts.isShorthandPropertyAssignment(parent) ||
                ts.isTypeReferenceNode(parent) || ts.isQualifiedName(parent)) return;
            const text = ts.isShorthandPropertyAssignment(parent) ? `${node.text}: ${renamed}` : renamed;
            edits.push({start: node.getStart(file), end: node.end, text});
            return;
        }
        const names = ts.isBlock(node) || ts.isCaseBlock(node) || ts.isModuleBlock(node) || ts.isSourceFile(node) ||
            ts.isIterationStatement(node, false) || ts.isFunctionLike(node) ? locals(node) : null;
        if (names?.size) {
            const projectLevel = ts.isModuleBlock(node) || ts.isSourceFile(node);
            scope = new Map(scope);
            for (const [id, renames] of names) {
                scope.set(id, renames && !projectLevel && scope.has(id) ? localName(id) : null);
            }
        }
        ts.forEachChild(node, child => visit(child, scope));
    };
    visit(file, new Map());
    const renamed = editedSource(file, edits);
    // A diagnostic names the binding as its author wrote it.
    return renamed && {...renamed, authoredText: text =>
        text.replace(/\w+_local\d+/g, id => authored.get(id) ?? id)};
}

// Write out the short forms that change a list item, set two variables or visit a list with one expression.
export function expandListUpdates (file) {
    const edits = [];
    const steady = node => ts.isIdentifier(node) || ts.isNumericLiteral(node) ||
        ts.isPropertyAccessExpression(node) && !node.questionDotToken && steady(node.expression) ||
        ts.isElementAccessExpression(node) && !node.questionDotToken && steady(node.expression) && steady(node.argumentExpression) ||
        ts.isParenthesizedExpression(node) && steady(node.expression) ||
        ts.isBinaryExpression(node) && [ts.SyntaxKind.PlusToken, ts.SyntaxKind.MinusToken, ts.SyntaxKind.AsteriskToken]
            .includes(node.operatorToken.kind) && steady(node.left) && steady(node.right);
    const visit = node => {
        if (ts.isExpressionStatement(node)) {
            const form = node.expression;
            const step = (ts.isPostfixUnaryExpression(form) || ts.isPrefixUnaryExpression(form)) &&
                ts.isElementAccessExpression(form.operand) && steady(form.operand) &&
                {[ts.SyntaxKind.PlusPlusToken]: '+', [ts.SyntaxKind.MinusMinusToken]: '-'}[form.operator];
            if (step) {
                const target = form.operand.getText(file);
                edits.push({start: form.getStart(file), end: form.end, text: `${target} = ${target} ${step} 1`});
            }
            const compound = ts.isBinaryExpression(form) && ts.isElementAccessExpression(form.left) && steady(form.left) &&
                /^(\+|-|\*|\/|%|&|\||\^|<<|>>|>>>)=$/.exec(form.operatorToken.getText(file))?.[1];
            if (compound) {
                edits.push({start: form.operatorToken.getStart(file), end: form.right.getStart(file),
                    text: `= ${form.left.getText(file)} ${compound} (`}, {start: form.right.end, end: form.right.end, text: ')'});
            }
            const assigns = item => ts.isBinaryExpression(item) && item.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
                ts.isIdentifier(item.left);
            const listed = ts.isSourceFile(node.parent) || ts.isBlock(node.parent) || ts.isModuleBlock(node.parent);
            if (listed && assigns(form) && assigns(form.right)) {
                const targets = [form.left];
                let value = form.right;
                for (; assigns(value); value = value.right) targets.push(value.left);
                targets.reverse();
                edits.push({start: form.getStart(file), end: value.getStart(file), text: targets[0].text + ' = '},
                    {start: value.end, end: value.end, text: targets.slice(1)
                        .map((target, index) => `; ${target.text} = ${targets[index].text}`).join('')});
            }
        }
        // These callbacks return nothing, so an expression body is one statement.
        const callback = ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
            /^(?:forEach|forever|runInParallel|runInBackground|on[A-Z]\w*)$/.test(node.expression.name.text) && node.arguments.at(-1);
        if (callback && ts.isArrowFunction(callback) && !ts.isBlock(callback.body)) {
            const {body} = callback;
            edits.push({start: body.getStart(file), end: body.getStart(file), text: '{ '}, {start: body.end, end: body.end, text: ' }'});
        }
        // PXT stores each number tuple in a list as a list. Its simulator stops when a program indexes a tuple.
        if (ts.isTupleTypeNode(node) && ts.isArrayTypeNode(node.parent) && node.elements.length &&
            node.elements.every(({kind}) => kind === ts.SyntaxKind.NumberKeyword)) {
            edits.push({start: node.getStart(file), end: node.end, text: 'number[]'});
        }
        ts.forEachChild(node, visit);
    };
    visit(file);
    return edits;
}

// Name a function that the program calls where it writes it, so that it runs like any other startup
// procedure: (function start () { ... })();
export function nameStartupFunctions (file) {
    const edits = [];
    for (const statement of file.statements) {
        if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) continue;
        const {expression, arguments: args} = statement.expression;
        let callee = expression;
        while (ts.isParenthesizedExpression(callee)) callee = callee.expression;
        if (!ts.isFunctionExpression(callee) && !ts.isArrowFunction(callee) || callee.modifiers || callee.asteriskToken ||
            callee.parameters.length || args.length || !ts.isBlock(callee.body)) continue;
        const refersToItself = node => node.kind === ts.SyntaxKind.ThisKeyword ||
            ts.isIdentifier(node) && node.text === callee.name?.text ||
            Boolean(ts.forEachChild(node, child => refersToItself(child) || undefined));
        if (refersToItself(callee.body)) continue;
        const symbol = 'bwStartup' + edits.length / 2;
        edits.push({start: statement.getStart(file), end: callee.body.getStart(file), text: `function ${symbol} () `},
            {start: callee.body.end, end: statement.end, text: ` ${symbol}();`});
    }
    return edits;
}

// Give each of several top-level values its own statement.
export function splitDeclarations (file) {
    const edits = [];
    const visit = node => {
        const {declarations} = ts.isVariableStatement(node) ? node.declarationList : {declarations: []};
        if (declarations.length < 2) return;
        const keywords = file.text.slice(node.getStart(file), declarations[0].getStart(file));
        for (const [index, declaration] of declarations.entries()) {
            if (index) edits.push({start: declarations[index - 1].end, end: declaration.getStart(file), text: '; ' + keywords});
        }
    };
    for (const statement of file.statements) {
        visit(statement);
        if (ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)) statement.body.statements.forEach(visit);
    }
    return edits;
}

// A namespace sprite starts as undefined and is created where its declaration stands.
export function splitNamespaceSprites (file) {
    const edits = [];
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (!ts.isVariableStatement(member) || member.declarationList.declarations.length !== 1) continue;
            const list = member.declarationList, [{name: id, type, initializer}] = list.declarations;
            if (!ts.isIdentifier(id) || type && type.getText(file) !== 'Sprite' || !initializer ||
                !ts.isCallExpression(initializer) || !SPRITE_CREATORS.has(initializer.expression.getText(file)) ||
                !(list.flags & (ts.NodeFlags.Let | ts.NodeFlags.Const))) continue;
            const start = list.getStart(file);
            edits.push({start, end: start + (list.flags & ts.NodeFlags.Const ? 5 : 3), text: 'let'},
                {start: id.end, end: type ? type.end : id.end, text: `: Sprite; ${id.text}`});
        }
    }
    return edits;
}

// A constant that holds a function is a procedure once its declaration has run. Startup code that
// could reach it earlier stops in PXT, so such a constant keeps its authored form.
export function nameConstantFunctions (file) {
    const functions = new Map(), identifiers = [], called = new Set(), edits = [];
    const visit = node => {
        if (ts.isFunctionDeclaration(node) && node.name) functions.set(node.name.text, [...functions.get(node.name.text) ?? [], node]);
        if (ts.isIdentifier(node)) identifiers.push(node);
        // A call used as a statement drops its result, as a callback does.
        if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && !ts.isExpressionStatement(node.parent)) {
            called.add(node.expression.text);
        }
        ts.forEachChild(node, visit);
    };
    visit(file);
    const reachedBefore = position => {
        const reached = new Set(identifiers.filter(id => id.pos < position).map(id => id.text));
        for (const id of reached) {
            for (const {pos, end} of functions.get(id) ?? []) {
                for (const inner of identifiers) if (inner.pos >= pos && inner.end <= end) reached.add(inner.text);
            }
        }
        return reached;
    };
    const name = statement => {
        if (!ts.isVariableStatement(statement) || statement.declarationList.declarations.length !== 1 ||
            !(statement.declarationList.flags & ts.NodeFlags.Const)) return;
        const [{name: id, type, initializer: value}] = statement.declarationList.declarations;
        if (!ts.isIdentifier(id) || type || !value || !ts.isArrowFunction(value) && !ts.isFunctionExpression(value) ||
            value.name || value.modifiers || value.asteriskToken || value.typeParameters ||
            file.text[value.parameters.pos - 1] !== '(' || reachedBefore(statement.getStart(file)).has(id.text)) return;
        const {body} = value;
        edits.push({start: statement.declarationList.getStart(file), end: value.parameters.pos - 1, text: `function ${id.text} `});
        if (value.equalsGreaterThanToken) {
            const arrow = value.equalsGreaterThanToken;
            edits.push({start: arrow.getStart(file), end: arrow.end, text: ''});
        }
        const [open, close] = ts.isBlock(body) ? ['', ''] : [called.has(id.text) ? '{ return ' : '{ ', '; }'];
        if (open) edits.push({start: body.getStart(file), end: body.getStart(file), text: open});
        edits.push({start: body.end, end: statement.end, text: close});
    };
    for (const statement of file.statements) {
        name(statement);
        if (ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)) statement.body.statements.forEach(name);
    }
    return edits;
}

// A namespace list written as plain numbers is a number list.
export function nameNamespaceNumberLists (file) {
    const edits = [];
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (!ts.isVariableStatement(member)) continue;
            for (const {name: id, type, initializer} of member.declarationList.declarations) {
                if (ts.isIdentifier(id) && !type && initializer && ts.isArrayLiteralExpression(initializer) &&
                    initializer.elements.length && initializer.elements.every(item => ts.isNumericLiteral(item) ||
                        ts.isPrefixUnaryExpression(item) && item.operator === ts.SyntaxKind.MinusToken &&
                        ts.isNumericLiteral(item.operand))) edits.push({start: id.end, end: id.end, text: ': number[]'});
            }
        }
    }
    return edits;
}

// Programs ask the scene which sprites follow another one through its own list:
// let list = game.currentScene().followingSprites; if (!list || !list.some(el => el.self == sprite)) ...
export const FOLLOWING_QUERY = 'sprites.__isFollowing';
export function nameFollowingQueries (file) {
    const edits = [];
    const following = (node, list) => {
        if (!ts.isCallExpression(node) || node.expression.getText(file) !== list + '.some' || node.arguments.length !== 1) return null;
        const [test] = node.arguments;
        if (!ts.isArrowFunction(test) || test.parameters.length !== 1 || !ts.isBinaryExpression(test.body)) return null;
        const {left, operatorToken, right} = test.body;
        return [ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken].includes(operatorToken.kind) &&
            left.getText(file) === test.parameters[0].name.getText(file) + '.self' && ts.isIdentifier(right) &&
            right.text !== test.parameters[0].name.getText(file) ? right : null;
    };
    const visit = node => {
        ts.forEachChild(node, visit);
        if (!ts.isVariableStatement(node) || !ts.isBlock(node.parent) || node.declarationList.declarations.length !== 1) return;
        const [{name: id, initializer}] = node.declarationList.declarations;
        const next = node.parent.statements[node.parent.statements.indexOf(node) + 1];
        if (!ts.isIdentifier(id) || initializer?.getText(file) !== 'game.currentScene().followingSprites' ||
            !next || !ts.isIfStatement(next) || !ts.isBinaryExpression(next.expression)) return;
        const {left, operatorToken, right} = next.expression;
        const denied = operatorToken.kind === ts.SyntaxKind.BarBarToken;
        if (!denied && operatorToken.kind !== ts.SyntaxKind.AmpersandAmpersandToken ||
            left.getText(file) !== (denied ? '!' : '') + id.text || denied && !(ts.isPrefixUnaryExpression(right) &&
            right.operator === ts.SyntaxKind.ExclamationToken)) return;
        const sprite = following(denied ? right.operand : right, id.text);
        let uses = 0;
        const count = item => {
            if (ts.isIdentifier(item) && item.text === id.text) uses++;
            ts.forEachChild(item, count);
        };
        count(node.parent);
        if (!sprite || uses !== 3) return;
        edits.push({start: node.getStart(file), end: node.end, text: ''}, {start: next.expression.getStart(file),
            end: next.expression.end, text: `${denied ? '!' : ''}${FOLLOWING_QUERY}(${sprite.text})`});
    };
    visit(file);
    return edits;
}

// Give a function passed by name the callback form that the event lowering reads.
export function wrapNamedHandlers (file) {
    const declared = new Map(), functions = new Map(), edits = [];
    const declare = node => {
        if ((ts.isFunctionDeclaration(node) || ts.isVariableDeclaration(node) || ts.isParameter(node)) &&
            node.name && ts.isIdentifier(node.name)) {
            declared.set(node.name.text, (declared.get(node.name.text) ?? 0) + 1);
            if (ts.isFunctionDeclaration(node) && node.body && (node.parent === file || ts.isModuleBlock(node.parent))) functions.set(node.name.text, node);
        }
        ts.forEachChild(node, declare);
    };
    declare(file);
    const visit = node => {
        ts.forEachChild(node, visit);
        if (!ts.isCallExpression(node)) return;
        const api = node.expression.getText(file);
        if (!NAMED_HANDLER_EVENTS.has(api) && !['info.onCountdownEnd', 'info.onLifeZero'].includes(api) &&
            !(api.endsWith('.onEvent') && buttonTarget(api.slice(0, -'.onEvent'.length)))) return;
        const handler = node.arguments.at(-1);
        if (!handler || !ts.isIdentifier(handler) || declared.get(handler.text) !== 1) return;
        const named = functions.get(handler.text);
        // A namespace hands over its own functions by their short names.
        if (named && named.parent !== file && !ts.findAncestor(node, parent => parent === named.parent)) return;
        const parameters = named?.parameters;
        if (!parameters || parameters.length > 2 || parameters.some(parameter => parameter.dotDotDotToken)) return;
        const names = parameters.map((parameter, index) => 'bwHandlerValue' + index).join(', ');
        edits.push({start: handler.getStart(file), end: handler.end,
            text: `function (${names}) { ${handler.text}(${names}) }`});
    };
    visit(file);
    return editedSource(file, edits);
}

export const PLAYBACK_MODES = new Map([['UntilDone', '0'], ['InBackground', '1'], ['LoopingInBackground', '2']]);
const FINISH_CALLS = new Set(['game.over', 'game.gameOver', 'game.gameOverPlayerWin']);
const STARTUP_WAIT = /^(?:pause|pauseUntil|control\.waitMicros|game\.(?:splash|ask\w*|show\w+|waitAnyButton)|story\.\w+|music\.play\w*)$/;

const SCORE_WAIT = /^(?:pause|pauseUntil|control\.waitMicros|game\.(?:splash|ask\w*|show\w+|waitAnyButton)|story\.\w+|music\.(?:playMelody|playTone|rest)|.+\.playUntilDone)$/;

// Whether a piece of source can suspend, looking through calls to the project's procedures.
function waitingSource (file, procedures) {
    const waits = (node, seen = new Set()) => {
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            if (SCORE_WAIT.test(api) || api === 'music.play' &&
                node.arguments[1]?.getText(file) === 'music.PlaybackMode.UntilDone') return true;
            const body = procedures.get(api)?.body;
            if (body && !seen.has(api) && waits(body, seen.add(api))) return true;
        }
        return Boolean(ts.forEachChild(node, child => waits(child, seen) || undefined));
    };
    return waits;
}

// Give the waiting arguments of a procedure call their own statements, in the same order:
// menu(choice(), size(), hero) becomes { const a = choice(); const b = size(); menu(a, b, hero) }.
export function liftWaitingArguments (file) {
    const procedures = new Map(), edits = [];
    for (const statement of file.statements.flatMap(item =>
        ts.isModuleDeclaration(item) && item.body && ts.isModuleBlock(item.body) ? [...item.body.statements] : [item])) {
        if (ts.isFunctionDeclaration(statement) && statement.name && statement.body) procedures.set(statement.name.text, statement);
    }
    const waits = waitingSource(file, procedures);
    const constant = node => ts.isNumericLiteral(node) || ts.isStringLiteralLike(node) ||
        [ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(node.kind);
    let count = 0;
    const unusedName = () => {
        let id;
        do id = 'bwArgument' + ++count; while (file.text.includes(id));
        return id;
    };
    const visit = node => {
        ts.forEachChild(node, visit);
        if (ts.isIfStatement(node)) {
            let test = node.expression;
            while (ts.isParenthesizedExpression(test) || ts.isPrefixUnaryExpression(test) &&
                test.operator === ts.SyntaxKind.ExclamationToken) test = test.expression ?? test.operand;
            if (!ts.isCallExpression(test) || !ts.isIdentifier(test.expression) || !procedures.has(test.expression.text) ||
                !waits(test)) return;
            const id = unusedName(), start = node.getStart(file);
            const listed = ts.isSourceFile(node.parent) || ts.isBlock(node.parent) || ts.isModuleBlock(node.parent);
            edits.push({start, end: start, text: `${listed ? '' : '{ '}const ${id} = ${test.getText(file).replace(/\s*\n\s*/g, ' ')}; `},
                {start: test.getStart(file), end: test.end, text: id});
            if (!listed) edits.push({start: node.end, end: node.end, text: ' }'});
            return;
        }
        if (!ts.isExpressionStatement(node) || !ts.isCallExpression(node.expression)) return;
        const {expression, arguments: args} = node.expression;
        if (!ts.isIdentifier(expression) || !procedures.has(expression.text)) return;
        const lifted = args.map(argument => ts.isCallExpression(argument) && ts.isIdentifier(argument.expression) &&
            procedures.has(argument.expression.text) && waits(argument));
        const last = lifted.lastIndexOf(true);
        if (last < 0 || args.slice(0, last).some((argument, index) => !lifted[index] && !constant(argument))) return;
        const names = args.map((_, index) => {
            return lifted[index] ? unusedName() : null;
        });
        const start = node.getStart(file);
        // The names are unique, so a statement list needs no block around them.
        const listed = ts.isSourceFile(node.parent) || ts.isBlock(node.parent) || ts.isModuleBlock(node.parent);
        edits.push({start, end: start, text: (listed ? '' : '{ ') + args.flatMap((argument, index) =>
            lifted[index] ? [`const ${names[index]} = ${argument.getText(file).replace(/\s*\n\s*/g, ' ')}; `] : []).join('')});
        args.forEach((argument, index) => {
            if (lifted[index]) edits.push({start: argument.getStart(file), end: argument.end, text: names[index]});
        });
        if (!listed) edits.push({start: node.end, end: node.end, text: ' }'});
    };
    visit(file);
    return editedSource(file, edits);
}

// PXT runs a score handler inside the call that sets the score. Give a project whose
// handlers wait its own score setter, so those handlers lower as waiting procedures.
export function installWaitingScoreHandlers (file) {
    const registrations = [], writes = [], procedures = new Map();
    let otherPlayers = false;
    const collect = node => {
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            if (api === 'info.onScore') registrations.push(node);
            if (api === 'info.setScore' || api === 'info.changeScoreBy') writes.push(node);
            otherPlayers ||= /^info\.player\d\.(?:onScore|setScore|changeScoreBy)$/.test(api);
        }
        if (ts.isFunctionDeclaration(node) && node.name) procedures.set(node.name.text, node);
        ts.forEachChild(node, collect);
    };
    collect(file);
    if (!registrations.length || otherPlayers || writes.some(({arguments: args}) => args.length !== 1)) return null;
    const waits = waitingSource(file, procedures);
    const handlers = [];
    let waiting = false;
    for (const registration of registrations) {
        const [threshold, handler] = registration.arguments;
        if (registration.arguments.length !== 2 || registration.parent.parent !== file) return null;
        const value = Number(threshold.getText(file));
        const inline = (ts.isFunctionExpression(handler) || ts.isArrowFunction(handler)) &&
            ts.isBlock(handler.body) && !handler.parameters.length;
        const named = ts.isIdentifier(handler) && procedures.get(handler.text);
        if (!Number.isFinite(value) || !inline && !(named?.parent === file && !named.parameters.length)) return null;
        waiting ||= waits(inline ? handler.body : named);
        handlers.push({registration, handler, inline, value});
    }
    if (!waiting) return null;
    const unique = base => {
        while (file.text.includes(base)) base += '_';
        return base;
    };
    const setter = unique('bwSetScore'), state = unique('bwScoreHandler'), procedure = unique('bwRunScoreHandler');
    // A second handler for the same score replaces the first one in its place.
    const thresholds = [...new Set(handlers.map(({value}) => value))];
    const edits = [{start: 0, end: 0, text: thresholds.map((_, index) => `let ${state}${index} = 0; `).join('')}];
    handlers.forEach(({registration, handler, inline, value}, index) => {
        const start = registration.getStart(file), install = `${state}${thresholds.indexOf(value)} = ${index + 1}; function ${procedure}${index + 1} () `;
        if (inline) edits.push({start, end: handler.body.getStart(file), text: install}, {start: handler.body.end, end: registration.end, text: ''});
        else edits.push({start, end: registration.end, text: `${install}{ ${handler.text}() }`});
    });
    for (const {expression, arguments: [amount]} of writes) {
        const change = expression.getText(file) === 'info.changeScoreBy';
        edits.push({start: expression.getStart(file), end: expression.end, text: setter});
        if (change) edits.push({start: amount.getStart(file), end: amount.getStart(file), text: 'info.score() + ('},
            {start: amount.end, end: amount.end, text: ')'});
    }
    const dispatch = thresholds.map((value, slot) =>
        `if (previous < ${value} && info.score() >= ${value} || previous > ${value} && info.score() <= ${value}) { ${handlers.flatMap((entry, index) =>
            entry.value === value ? [`if (${state}${slot} == ${index + 1}) { ${procedure}${index + 1}() }`] : []).join(' else ')} }`);
    edits.push({start: file.text.length, end: file.text.length,
        text: `\nfunction ${setter} (value: number) { const previous = info.score(); info.setScore(value); ${dispatch.join(' ')} }\n`});
    return editedSource(file, edits);
}

// PXT replaces its whole ending with a game over handler: the first call that ends
// the game runs the handler like a procedure, the program continues, and later
// calls do nothing. Write that procedure out, so its statements lower as usual.
export function installGameOverHandler (file, refuse) {
    const apis = new Map(), procedures = new Map();
    const collect = node => {
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            apis.set(api, [...(apis.get(api) ?? []), node]);
        }
        if (ts.isFunctionDeclaration(node) && node.name) procedures.set(node.name.text, node);
        ts.forEachChild(node, collect);
    };
    collect(file);
    const registrations = apis.get('game.onGameOver');
    if (!registrations) return null;
    const [registration] = registrations;
    const position = file.statements.findIndex(statement =>
        ts.isExpressionStatement(statement) && statement.expression === registration);
    const handler = registration.arguments[0];
    if (registrations.length > 1 || position < 0 || registration.arguments.length !== 1 ||
        !handler || !(ts.isFunctionExpression(handler) || ts.isArrowFunction(handler)) ||
        !ts.isBlock(handler.body) || handler.parameters.length > 1 ||
        handler.parameters[0] && !ts.isIdentifier(handler.parameters[0].name)) {
        refuse(registration, 'Register one Arcade game over handler with a function at the top level.');
    }
    for (const player of [2, 3, 4]) {
        const call = [...apis].find(([api]) => api.startsWith(`info.player${player}.`) || api.startsWith('mp.'));
        if (call) refuse(call[1][0], 'Use an Arcade game over handler in a single-player game.');
    }
    // An ending before the registration would show the usual result screen.
    const seen = new Set();
    const checkEarlier = node => {
        if (ts.isFunctionLike(node)) return;
        if (ts.isCallExpression(node)) {
            const api = node.expression.getText(file);
            if (FINISH_CALLS.has(api) || STARTUP_WAIT.test(api)) {
                refuse(node, 'Register the Arcade game over handler before startup code that waits or ends the game.');
            }
            const procedure = procedures.get(api);
            if (procedure?.body && !seen.has(api)) {
                seen.add(api);
                checkEarlier(procedure.body);
            }
        }
        ts.forEachChild(node, checkEarlier);
    };
    file.statements.slice(0, position).forEach(checkEarlier);
    const unique = base => {
        while (file.text.includes(base)) base += '_';
        return base;
    };
    const ended = unique('bwGameIsOver'), finish = unique('bwGameOver');
    const edits = [{start: 0, end: 0, text: `let ${ended} = false; `}];
    for (const api of FINISH_CALLS) {
        for (const call of apis.get(api) ?? []) {
            const [first, second] = call.arguments;
            if (api === 'game.over' && second && !/^effects\.\w+$/.test(second.getText(file))) {
                refuse(second, 'Name the ending effect with an effects constant.');
            }
            const win = api === 'game.gameOverPlayerWin' ? 'true' : first ? null : 'false';
            edits.push({start: call.expression.getStart(file), end: call.expression.end, text: finish});
            if (win) edits.push({start: first?.getStart(file) ?? call.end - 1, end: first?.end ?? call.end - 1, text: win});
            else if (second) edits.push({start: first.end, end: call.end - 1, text: ''});
        }
    }
    // PXT also ends a game through the handler when lives or time run out.
    const defaults = ['LifeZero', 'CountdownEnd'].flatMap(event => {
        const authored = [...(apis.get('info.on' + event) ?? []), ...(apis.get('info.player1.on' + event) ?? [])];
        const nested = authored.find(call => call.parent.parent !== file);
        if (nested) refuse(nested, 'Register this Arcade handler at the top level beside a game over handler.');
        const used = event === 'LifeZero' ? /^info\.(?:player1\.)?(?:setLife|changeLifeBy)$/ :
            /^info\.(?:startCountdown|changeCountdownBy)$/;
        return authored.length || ![...apis.keys()].some(api => used.test(api)) ? [] :
            [`info.on${event}(function () { ${finish}(false) })`];
    });
    const win = handler.parameters[0]?.name.text ?? unique('bwGameWon');
    edits.push({start: registration.getStart(file), end: handler.body.getStart(file) + 1,
        text: [...defaults, `function ${finish} (${win}: boolean) { if (${ended}) return; ${ended} = true; `].join('; ')});
    edits.push({start: handler.body.end - 1, end: registration.end, text: '}'});
    return editedSource(file, edits);
}
