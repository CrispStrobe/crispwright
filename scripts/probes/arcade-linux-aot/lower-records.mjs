// SPDX-License-Identifier: BSD-3-Clause
// Store each authored record, an object with a fixed set of fields, as a stable
// index into one compiler-owned list for each field. Null is -1. Two types with
// the same fields share their lists, as PXT lets one stand for the other.
import {PRELUDE} from './lower-types.mjs';

const PREFIX = 'bwAotRecord';
const NULL_SLOT = '-1';
const LIST_METHODS = new Set(['push', 'pop', 'shift', 'unshift', 'insertAt', 'removeAt', 'removeElement', 'indexOf',
    'slice', 'concat', 'reverse', '_pickRandom', 'filter', 'map', 'some', 'every', 'forEach', 'find']);

export function lowerRecords (ts, file, refuse) {
    const K = ts.SyntaxKind;
    let candidate = false;
    const look = node => {
        candidate ||= ts.isObjectLiteralExpression(node) || node.kind === K.ReadonlyKeyword ||
            (ts.isPropertyDeclaration(node) || ts.isParameter(node)) && !node.type || ts.isTypeReferenceNode(node);
        if (!candidate) ts.forEachChild(node, look);
    };
    look(file);
    if (!candidate) return null;

    const sources = new Map([['prelude.d.ts', ts.createSourceFile('prelude.d.ts', PRELUDE, ts.ScriptTarget.Latest, true)],
        [file.fileName, file]]);
    const checker = ts.createProgram([...sources.keys()], {noLib: true, noResolve: true, types: []}, {
        getSourceFile: id => sources.get(id),
        getDefaultLibFileName: () => 'lib.d.ts',
        writeFile: () => {},
        getCurrentDirectory: () => '',
        getCanonicalFileName: id => id,
        useCaseSensitiveFileNames: () => true,
        getNewLine: () => '\n',
        fileExists: id => sources.has(id),
        readFile: id => sources.get(id)?.text
    }).getTypeChecker();

    const authored = declaration => declaration?.getSourceFile() === file;
    const isPoint = declaration => ts.isInterfaceDeclaration(declaration) && declaration.members.length === 2 &&
        declaration.members.every(member => ts.isPropertySignature(member) && ['x', 'y'].includes(member.name.getText(file)) &&
            member.type?.kind === K.NumberKeyword);
    // A class keeps an { x, y } point in place, where a Sprite can stand for it.
    const anchors = new Set();
    const collectAnchors = node => {
        if (ts.isTypeReferenceNode(node) && (ts.isPropertyDeclaration(node.parent) ||
            ts.isParameter(node.parent) && ts.isClassLike(node.parent.parent.parent))) {
            const symbol = checker.getSymbolAtLocation(node.typeName);
            if (symbol?.declarations?.length === 1 && isPoint(symbol.declarations[0])) anchors.add(symbol);
        }
        ts.forEachChild(node, collectAnchors);
    };
    collectAnchors(file);

    const element = type => checker.isArrayType(type) ? checker.getTypeArguments(type)[0] : null;
    const isRecord = type => {
        const symbol = type?.getSymbol();
        if (!symbol || !(type.flags & ts.TypeFlags.Object) || anchors.has(symbol) || element(type) ||
            !(symbol.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeLiteral | ts.SymbolFlags.ObjectLiteral)) ||
            symbol.flags & ts.SymbolFlags.Class || !symbol.declarations?.every(authored) ||
            type.getCallSignatures().length || type.getConstructSignatures().length ||
            type.getStringIndexType() || type.getNumberIndexType()) return false;
        const fields = checker.getPropertiesOfType(type);
        return fields.length > 0 && fields.every(field => field.declarations?.length &&
            field.declarations.every(entry => authored(entry) && (ts.isPropertySignature(entry) ||
                ts.isPropertyAssignment(entry) || ts.isShorthandPropertyAssignment(entry))));
    };
    const shapes = new Map(), shapeOf = new Map();
    const fieldNode = field => field.declarations[0];
    const NAMED = new Set(['Sprite', 'Image', 'tiles.Location', 'Buffer', 'StatusBarSprite', 'TextSprite']);
    // The type of a stored value, or null when the lists cannot hold it.
    function storage (type, node) {
        type = checker.getBaseTypeOfLiteralType(type);
        if (type.flags & ts.TypeFlags.EnumLike) {
            return (type.types ?? [type]).some(member => member.flags & ts.TypeFlags.StringLike) ? null : 'number';
        }
        if (type.flags & ts.TypeFlags.NumberLike) return 'number';
        if (type.flags & ts.TypeFlags.BooleanLike) return 'boolean';
        if (type.flags & ts.TypeFlags.StringLike) return 'string';
        if (isRecord(type)) return 'number';
        const item = element(type);
        if (item) {
            const inner = storage(item, node && ts.isArrayTypeNode(node) ? node.elementType : null);
            return inner && inner + '[]';
        }
        const symbol = type.getSymbol();
        if (symbol?.flags & ts.SymbolFlags.Class && symbol.declarations.every(authored)) {
            return checker.symbolToString(symbol, file, ts.SymbolFlags.Type);
        }
        const text = node && ts.isTypeReferenceNode(node) ? node.getText(file) : checker.typeToString(type);
        return NAMED.has(text) ? text : null;
    }
    // Equal keys have equal fields, so their records are interchangeable.
    function key (type, open = []) {
        type = checker.getBaseTypeOfLiteralType(type);
        const item = element(type);
        if (item) {
            const inner = key(item, open);
            return inner && inner + '[]';
        }
        if (!isRecord(type)) return null;
        const depth = open.indexOf(type);
        if (depth >= 0) return '^' + (open.length - depth);
        return '{' + checker.getPropertiesOfType(type).map(field => {
            const own = checker.getTypeOfSymbolAtLocation(field, fieldNode(field));
            return field.name + ':' + (key(own, [...open, type]) ?? storage(own, fieldNode(field).type));
        }).sort().join() + '}';
    }
    function shape (type) {
        type = checker.getBaseTypeOfLiteralType(type);
        if (shapeOf.has(type)) return shapeOf.get(type);
        const id = key(type);
        if (!shapes.has(id)) {
            shapes.set(id, {name: PREFIX + shapes.size + '_', creators: new Map(),
                fields: new Map(checker.getPropertiesOfType(type).map(field => {
                    const node = fieldNode(field);
                    const text = storage(checker.getTypeOfSymbolAtLocation(field, node), node.type);
                    if (!text) refuse(node, 'Use a number, Boolean, string, Sprite, Image, class, record or list of these as an Arcade record field.');
                    return [field.name, {text, optional: Boolean(field.flags & ts.SymbolFlags.Optional)}];
                }))});
        }
        shapeOf.set(type, shapes.get(id));
        return shapes.get(id);
    }
    const typeAt = node => checker.getTypeAtLocation(node);
    const recordAt = node => {
        const type = typeAt(node);
        return isRecord(type) ? shape(type) : null;
    };
    const unwrap = node => {
        while (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isNonNullExpression(node)) node = node.expression;
        return node;
    };
    const outer = node => {
        while (ts.isParenthesizedExpression(node.parent)) node = node.parent;
        return node;
    };
    const isMissing = node => node.kind === K.NullKeyword ||
        ts.isIdentifier(node) && node.text === 'undefined' && !checker.getSymbolAtLocation(node)?.declarations?.length;
    const COMPARISONS = new Set([K.EqualsEqualsToken, K.EqualsEqualsEqualsToken, K.ExclamationEqualsToken, K.ExclamationEqualsEqualsToken]);
    const LOGIC = new Set([K.AmpersandAmpersandToken, K.BarBarToken]);
    const isTest = node => {
        const {parent} = node = outer(node);
        if (ts.isIfStatement(parent) || ts.isWhileStatement(parent) || ts.isDoStatement(parent)) return parent.expression === node;
        if (ts.isConditionalExpression(parent) || ts.isForStatement(parent)) return parent.condition === node;
        if (ts.isPrefixUnaryExpression(parent)) return parent.operator === K.ExclamationToken;
        return ts.isBinaryExpression(parent) && LOGIC.has(parent.operatorToken.kind) && isTest(parent);
    };

    if (file.text.includes(PREFIX)) refuse(file.statements[0], 'Use names outside the reserved Arcade record storage prefix.');
    const edits = [];
    const start = node => node.getStart(file);
    const edit = (from, end, text) => edits.push({start: from, end, text});
    const typeHasRecord = node => {
        const type = checker.getTypeFromTypeNode(node);
        if (isRecord(type)) return true;
        const item = element(type);
        return Boolean(item) && Boolean(key(item));
    };
    // PXT gives uint8 and the types like it no range of their own.
    const integerAlias = node => ts.isTypeReferenceNode(node) && checker.getTypeFromTypeNode(node).flags === ts.TypeFlags.Number;
    const numericEnum = type => Boolean(type.flags & ts.TypeFlags.EnumLike) && storage(type) === 'number';
    const isName = node => ts.isDeclarationName(node) || ts.isPropertyAccessExpression(node.parent) && node.parent.name === node ||
        (ts.isPropertyAssignment(node.parent) || ts.isShorthandPropertyAssignment(node.parent)) && node.parent.name === node;
    const VALUES = new Set([K.Identifier, K.PropertyAccessExpression, K.ElementAccessExpression, K.CallExpression,
        K.ConditionalExpression, K.ObjectLiteralExpression, K.BinaryExpression]);

    // Refuse a use that would show the index, or give one record another's fields.
    function checkUse (node, own) {
        const site = outer(node), {parent} = site;
        const expected = ts.isExpression(site) && !ts.isBinaryExpression(parent) ? checker.getContextualType(site) :
            ts.isBinaryExpression(parent) && parent.operatorToken.kind === K.EqualsToken && parent.right === site ? typeAt(parent.left) : null;
        const wanted = expected && key(expected);
        if (wanted && wanted !== own) refuse(node, 'Use an Arcade record where its type has the same fields.');
        const passes = () => {
            if (ts.isPropertyAccessExpression(parent) || ts.isElementAccessExpression(parent)) return parent.expression === site && !parent.questionDotToken;
            if (ts.isVariableDeclaration(parent)) return ts.isIdentifier(parent.name);
            if (ts.isBinaryExpression(parent)) {
                if (COMPARISONS.has(parent.operatorToken.kind)) {
                    const other = unwrap(parent.left === site ? parent.right : parent.left);
                    return isMissing(other) || key(typeAt(other)) === own;
                }
                return parent.operatorToken.kind === K.EqualsToken && (parent.left === site || Boolean(wanted)) || isTest(site);
            }
            if (ts.isCallExpression(parent) || ts.isNewExpression(parent)) {
                if (!parent.arguments?.includes(site)) return false;
                const declaration = checker.getResolvedSignature(parent)?.declaration;
                return Boolean(wanted) && Boolean(declaration) && (authored(declaration) ||
                    ts.isPropertyAccessExpression(parent.expression) && LIST_METHODS.has(parent.expression.name.text));
            }
            return ts.isExpressionStatement(parent) || ts.isReturnStatement(parent) || ts.isArrowFunction(parent) || ts.isForOfStatement(parent) ||
                ts.isArrayLiteralExpression(parent) || ts.isPropertyAssignment(parent) || ts.isShorthandPropertyAssignment(parent) ||
                ts.isPropertyDeclaration(parent) || ts.isParameter(parent) ||
                ts.isConditionalExpression(parent) || isTest(site);
        };
        if (!passes()) refuse(node, 'Keep an Arcade record in a typed variable, field, list or argument.');
    }

    function literal (node, type) {
        const target = shape(type), {name, fields} = target;
        const names = [];
        for (const [index, property] of node.properties.entries()) {
            const id = property.name && (ts.isIdentifier(property.name) || ts.isStringLiteralLike(property.name)) && property.name.text;
            if (!id || !fields.has(id) || names.includes(id) || !(ts.isPropertyAssignment(property) || ts.isShorthandPropertyAssignment(property))) {
                refuse(property, 'Give an Arcade record plain values for the fields of its type.');
            }
            names.push(id);
            const from = index ? node.properties[index - 1].end : start(node);
            if (ts.isPropertyAssignment(property)) {
                edit(from, start(property.initializer), index ? ', ' : `${name}create${creator(target, node)}(`);
                visit(property.initializer);
            } else {
                edit(from, start(property), index ? ', ' : `${name}create${creator(target, node)}(`);
                visitValue(property.name, checker.getTypeOfSymbolAtLocation(checker.getShorthandAssignmentValueSymbol(property), property.name));
            }
        }
        if (!names.length) edit(start(node), node.end, `${name}create${creator(target, node)}()`);
        else edit(node.properties.at(-1).end, node.end, ')');
    }
    // Property values run in the order the literal writes them.
    function creator (target, node) {
        const names = node.properties.map(property => property.name?.text);
        for (const [id, {text, optional}] of target.fields) {
            if (!names.includes(id) && !(optional && missing(text))) refuse(node, 'Set each field of an Arcade record.');
        }
        const id = names.join();
        if (!target.creators.has(id)) target.creators.set(id, {index: target.creators.size, names});
        return target.creators.get(id).index;
    }
    const missing = text => ['Sprite', 'Image'].includes(text) ? 'null' : null;

    function visitValue (node, type) {
        const own = key(type);
        if (own) checkUse(node, own);
    }
    function visit (node) {
        if (ts.isInterfaceDeclaration(node)) {
            const type = checker.getTypeAtLocation(node.name);
            if (isRecord(type) && !node.typeParameters && !node.heritageClauses) edit(start(node), node.end, '');
            return;
        }
        if (ts.isTypeAliasDeclaration(node)) {
            if (!node.typeParameters && (typeHasRecord(node.type) || integerAlias(node.type))) edit(start(node), node.end, '');
            return;
        }
        if (ts.isTypeNode(node)) {
            if (typeHasRecord(node)) edit(start(node), node.end, storage(checker.getTypeFromTypeNode(node), node));
            else if (integerAlias(node)) edit(start(node), node.end, 'number');
            else if (ts.isUnionTypeNode(node) && node.types.some(typeHasRecord)) refuse(node, 'Use one record type for an Arcade value.');
            else ts.forEachChild(node, visit);
            return;
        }
        if (ts.isObjectBindingPattern(node) && isRecord(typeAt(node))) refuse(node, 'Read each Arcade record field by its name.');
        if (isMissing(node)) {
            const site = outer(node), {parent} = site;
            const other = ts.isBinaryExpression(parent) && (parent.left === site ? parent.right : parent.left);
            const type = other ? COMPARISONS.has(parent.operatorToken.kind) || parent.operatorToken.kind === K.EqualsToken ? typeAt(other) : null :
                checker.getContextualType(site);
            if (type && isRecord(type)) edit(start(node), node.end, NULL_SLOT);
            return;
        }
        // PXT checks readonly while it compiles. The field itself is stored like any other.
        if (node.kind === K.ReadonlyKeyword) {
            // Pinned PXT stores no field for a parameter that is only readonly.
            if (ts.isParameter(node.parent) && node.parent.modifiers.length === 1) {
                refuse(node, 'Add public, private or protected to a readonly Arcade constructor parameter.');
            }
            edit(start(node), node.end, '');
            return;
        }
        if ((ts.isPropertyDeclaration(node) || ts.isParameter(node) && ts.isConstructorDeclaration(node.parent)) && ts.isIdentifier(node.name)) {
            const enumType = numericEnum(typeAt(node));
            if (enumType && !node.type && ts.isPropertyDeclaration(node)) edit(node.name.end, node.name.end, ': number');
            else if (enumType && node.type && ts.isTypeReferenceNode(node.type)) {
                ts.forEachChild(node, child => child === node.type ? edit(start(child), child.end, 'number') : visit(child));
                return;
            }
        }
        else if (ts.isParameter(node) && ts.isIdentifier(node.name) && !node.type && node.initializer && numericEnum(typeAt(node))) {
            edit(node.name.end, node.name.end, ': number');
        }
        // The value lowering reads the type of a list of records from its declaration.
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && !node.type && node.initializer &&
            ts.isArrayLiteralExpression(unwrap(node.initializer)) && key(typeAt(node.name)) && storage(typeAt(node.name))) {
            edit(node.name.end, node.name.end, ': ' + storage(typeAt(node.name)));
        }
        const from = start(node);
        const record = ts.isExpression(node) && VALUES.has(node.kind) && !(ts.isIdentifier(node) && isName(node)) ? typeAt(node) : null;
        const contextual = ts.isObjectLiteralExpression(node) && checker.getContextualType(outer(node));
        const own = record && !anchors.has(contextual && contextual.getSymbol()) && key(record);
        if (ts.isObjectLiteralExpression(node) && (own || contextual && isRecord(contextual))) {
            const type = contextual && isRecord(contextual) ? contextual : record;
            // An empty literal has no fields of its own, so only its context names a record.
            literal(node, type);
            return;
        }
        if (own && !(ts.isBinaryExpression(node) && node.operatorToken.kind === K.EqualsToken)) checkUse(node, own);
        const test = own && isRecord(record) && isTest(node) &&
            !(ts.isBinaryExpression(node) && LOGIC.has(node.operatorToken.kind));
        if (test) edit(from, from, '(');
        const quoted = ts.isElementAccessExpression(node) && ts.isStringLiteralLike(node.argumentExpression);
        if (ts.isPropertyAccessExpression(node) || quoted) {
            const receiver = recordAt(node.expression);
            if (receiver) {
                const id = quoted ? node.argumentExpression.text : node.name.text;
                if (node.questionDotToken || !receiver.fields.has(id)) refuse(node, 'Read a declared field of an Arcade record directly.');
                edit(from, from, `${receiver.name}${id}[`);
                visit(node.expression);
                edit(node.expression.end, node.end, ']');
                if (test) edit(node.end, node.end, ` != ${NULL_SLOT})`);
                return;
            }
        }
        const result = ts.isFunctionLike(node) && node.body && !node.type && !ts.isConstructorDeclaration(node) &&
            checker.getReturnTypeOfSignature(checker.getSignatureFromDeclaration(node));
        ts.forEachChild(node, child => {
            if (child === node.body && result && key(result) && !ts.isArrowFunction(node)) {
                edit(start(child), start(child), `: ${storage(result)} `);
            }
            visit(child);
        });
        if (test) edit(node.end, node.end, ` != ${NULL_SLOT})`);
    }
    visit(file);
    if (!edits.length) return null;

    let text = '';
    for (const {name, fields, creators} of shapes.values()) {
        for (const [id, field] of fields) text += `const ${name}${id}: ${field.text}[] = [];\n`;
        for (const {index, names} of creators.values()) {
            const [first] = fields.keys();
            text += `function ${name}create${index}(${names.map(id => `${name}new_${id}: ${fields.get(id).text}`).join(', ')}): number {\n` +
                [...fields].map(([id, field]) =>
                    `${name}${id}.push(${names.includes(id) ? name + 'new_' + id : missing(field.text)});\n`).join('') +
                `return ${name}${first}.length - 1;\n}\n`;
        }
    }
    if (text) edits.unshift({start: 0, end: 0, text});
    return edits;
}
