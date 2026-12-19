// SPDX-License-Identifier: BSD-3-Clause

// Normalize the closed scalar class subset before ordinary procedure lowering.
// A reference is a stable index into private compiler-owned field storage.
export function lowerScalarClasses (ts, input, refuse) {
    const declarations = [];
    for (const statement of input.statements) {
        if (ts.isClassDeclaration(statement)) declarations.push(statement);
        else if (ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)) {
            declarations.push(...statement.body.statements.filter(ts.isClassDeclaration));
        }
    }
    if (!declarations.length) return null;
    const source = input.text;
    const prefix = 'bwAotClass';
    if (source.includes(prefix)) refuse(declarations[0], 'Use names outside the reserved Arcade class storage prefix.');
    const program = ts.createProgram([input.fileName], {noLib: true, noResolve: true, strictNullChecks: true}, {
        getSourceFile: file => file === input.fileName ? input : undefined,
        getDefaultLibFileName: () => '',
        writeFile: () => {},
        getCurrentDirectory: () => '',
        getDirectories: () => [],
        fileExists: file => file === input.fileName,
        readFile: file => file === input.fileName ? source : undefined,
        getCanonicalFileName: file => file,
        useCaseSensitiveFileNames: () => true,
        getNewLine: () => '\n'
    });
    const checker = program.getTypeChecker();
    const registry = new Map(), owners = new Map();
    const hasOnlyExport = node => !node.modifiers?.some(modifier => modifier.kind !== ts.SyntaxKind.ExportKeyword);
    const plainName = node => node && ts.isIdentifier(node);
    const acceptsNumber = node => node?.kind === ts.SyntaxKind.NumberKeyword;
    const parameterOK = node => plainName(node.name) && acceptsNumber(node.type) &&
        !node.modifiers?.length && !node.dotDotDotToken && !node.questionToken;
    const start = node => node.getStart(input);
    for (const [index, node] of declarations.entries()) {
        if (!plainName(node.name) || !hasOnlyExport(node) || node.heritageClauses?.length || node.typeParameters?.length) {
            refuse(node, 'Use a named Arcade scalar class without inheritance or generics.');
        }
        const namespace = ts.isModuleBlock(node.parent) ? node.parent.parent : null;
        if (namespace && (!plainName(namespace.name) || !ts.isSourceFile(namespace.parent))) {
            refuse(node, 'Use an Arcade class at the top level or in one namespace.');
        }
        const cls = {
            local: prefix + index + '_', namespace: namespace?.name.text,
            fields: new Map(), methods: new Map(), node
        };
        registry.set(checker.getSymbolAtLocation(node.name), cls);
        for (const member of node.members) {
            if (ts.isConstructorDeclaration(member)) {
                if (cls.ctor || !member.body || member.modifiers?.length || !member.parameters.every(parameterOK)) {
                    refuse(member, 'Use one synchronous Arcade scalar constructor with ordinary number parameters.');
                }
                cls.ctor = member;
                owners.set(member, cls);
            } else if (ts.isPropertyDeclaration(member)) {
                if (!plainName(member.name) || !acceptsNumber(member.type) || member.modifiers?.length ||
                        member.questionToken || member.exclamationToken || !member.initializer || cls.fields.has(member.name.text)) {
                    refuse(member, 'Initialize each Arcade scalar class field with an explicit number type.');
                }
                cls.fields.set(member.name.text, member);
            } else if (ts.isMethodDeclaration(member)) {
                if (!plainName(member.name) || !member.body || member.modifiers?.length || member.asteriskToken ||
                        member.questionToken || member.typeParameters?.length || !member.parameters.every(parameterOK) ||
                        ![undefined, ts.SyntaxKind.NumberKeyword, ts.SyntaxKind.VoidKeyword].includes(member.type?.kind) ||
                        cls.methods.has(member.name.text)) {
                    refuse(member, 'Use a synchronous Arcade scalar method with number arguments and a number or void result.');
                }
                cls.methods.set(member.name.text, member);
                owners.set(member, cls);
            } else refuse(member, 'Use initialized fields, a constructor and synchronous methods in an Arcade scalar class.');
        }
        if (!cls.fields.size) refuse(node, 'Declare at least one initialized Arcade scalar class field.');
        for (const member of cls.methods.values()) {
            if (cls.fields.has(member.name.text)) refuse(member, 'Use distinct Arcade class member names.');
        }
    }

    const classValue = node => registry.get(checker.getTypeAtLocation(node)?.getSymbol());
    const classType = node => ts.isTypeReferenceNode(node) &&
        registry.get(checker.getSymbolAtLocation(node.typeName));
    const ownerOf = node => {
        for (let parent = node.parent; parent; parent = parent.parent) {
            if (owners.has(parent)) return owners.get(parent);
            if (ts.isFunctionLike(parent)) return null;
        }
        return null;
    };
    const qualified = (cls, key) => (cls.namespace ? cls.namespace + '.' : '') + cls.local + key;
    const slot = prefix + 'Slot';
    const literalPiece = (text, origin) => ({text, origin});
    const originalPiece = (from, to) => ({text: source.slice(from, to), origin: from, original: true});
    const join = parts => parts.flat(Infinity);
    const intersperse = (parts, separator, origin) => parts.flatMap((part, index) =>
        index ? [literalPiece(separator, origin), part] : [part]);
    const renderRange = (from, to, children) => {
        const parts = [];
        for (const child of children) {
            parts.push(originalPiece(from, start(child)), render(child));
            from = child.end;
        }
        parts.push(originalPiece(from, to));
        return join(parts);
    };
    const validUse = (node, cls) => {
        const parent = node.parent;
        if (ts.isPropertyAccessExpression(parent) && parent.expression === node) return true;
        if (ts.isParenthesizedExpression(parent)) return validUse(parent, cls);
        if (ts.isVariableDeclaration(parent) && parent.initializer === node) return !parent.type || classType(parent.type) === cls;
        if (ts.isBinaryExpression(parent)) {
            const other = parent.left === node ? parent.right : parent.left;
            return [ts.SyntaxKind.EqualsToken, ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken,
                ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(parent.operatorToken.kind) &&
                classValue(other) === cls;
        }
        if (ts.isCallExpression(parent) && parent.arguments.includes(node)) {
            const signature = checker.getResolvedSignature(parent);
            const declaration = signature?.getDeclaration();
            const parameter = declaration?.parameters[parent.arguments.indexOf(node)];
            return Boolean(parameter?.type && classType(parameter.type) === cls);
        }
        if (ts.isReturnStatement(parent)) {
            for (let block = parent.parent; block; block = block.parent) {
                if (ts.isFunctionLike(block)) return Boolean(block.type && classType(block.type) === cls);
            }
        }
        return false;
    };
    const renderClass = cls => {
        const {node, fields, methods, ctor, local} = cls;
        const origin = start(node);
        const emit = text => literalPiece(text, origin);
        const pub = cls.namespace ? 'export ' : '';
        const name = key => local + key;
        const fieldsInit = [...fields].flatMap(([key, member]) => [
            emit(name('field_' + key) + '.push('), render(member.initializer), emit(');\n')
        ]);
        const parameters = params => intersperse(params.map(render), ', ', origin);
        const block = statement => renderRange(start(statement) + 1, statement.end - 1, statement.statements);
        const first = name('field_' + fields.keys().next().value);
        const parts = [...fields.keys()].map(key => emit(pub + 'const ' + name('field_' + key) + ': number[] = [];\n'));
        if (ctor && ts.forEachChild(ctor.body, function hasReturn (node) {
            return ts.isReturnStatement(node) || ts.forEachChild(node, hasReturn);
        })) refuse(ctor, 'Use an Arcade scalar constructor without an explicit return.');
        parts.push(emit(pub + 'function ' + name('create') + '('), parameters(ctor?.parameters ?? []),
            emit('): number {\nconst ' + slot + ' = ' + first + '.length;\n'), fieldsInit,
            ctor ? block(ctor.body) : [], emit('\nreturn ' + slot + ';\n}\n'));
        for (const [key, method] of methods) {
            parts.push(emit(pub + 'function ' + name('method_' + key) + '(' + slot + ': number' +
                (method.parameters.length ? ', ' : '')), parameters(method.parameters), emit(')' +
                (method.type ? ': ' + method.type.getText(input) : '') + ' {'), block(method.body), emit('}\n'));
        }
        return join(parts);
    };
    function render (node) {
        const origin = start(node);
        const emit = text => literalPiece(text, origin);
        if (ts.isClassDeclaration(node)) {
            const cls = node.name && registry.get(checker.getSymbolAtLocation(node.name));
            if (!cls) refuse(node, 'Keep Arcade scalar class declarations at the project or namespace level.');
            return renderClass(cls);
        }
        if (ts.isTypeReferenceNode(node) && classType(node)) {
            const parent = node.parent;
            if (!(ts.isVariableDeclaration(parent) || ts.isParameter(parent) || ts.isFunctionDeclaration(parent)) ||
                    parent.type !== node) refuse(node, 'Use an Arcade class type directly on a binding or procedure result.');
            return [emit('number')];
        }
        if (ts.isVariableDeclaration(node) || ts.isParameter(node)) {
            const declared = node.type && classType(node.type);
            if (declared && ((node.initializer && classValue(node.initializer) !== declared) ||
                    (!node.initializer && ts.isVariableDeclaration(node)))) {
                refuse(node, 'Initialize an Arcade class reference with an instance of its declared class.');
            }
        }
        if (ts.isReturnStatement(node)) {
            for (let block = node.parent; block; block = block.parent) {
                if (!ts.isFunctionLike(block)) continue;
                const declared = block.type && classType(block.type);
                if (declared && (!node.expression || classValue(node.expression) !== declared)) {
                    refuse(node, 'Return an instance of the declared Arcade class.');
                }
                break;
            }
        }
        if (ts.isNewExpression(node)) {
            const cls = registry.get(checker.getSymbolAtLocation(node.expression));
            if (cls) {
                if (node.typeArguments?.length || !validUse(node, cls)) refuse(node, 'Store or pass an Arcade class instance as a typed reference.');
                return join([emit(qualified(cls, 'create') + '('),
                    intersperse((node.arguments ?? []).map(render), ', ', origin), emit(')')]);
            }
        }
        if (ts.isBinaryExpression(node) && ts.isPropertyAccessExpression(node.left)) {
            const receiver = node.left.expression;
            const receiverIsThis = receiver.kind === ts.SyntaxKind.ThisKeyword;
            const cls = receiverIsThis ? ownerOf(receiver) : classValue(receiver);
            const operator = node.operatorToken.getText(input);
            if (cls && ['+=', '-=', '*=', '/=', '%='].includes(operator)) {
                if (!receiverIsThis && !ts.isIdentifier(receiver)) {
                    refuse(receiver, 'Use a stable Arcade class reference in a compound field assignment.');
                }
                return join([render(node.left), emit(' = '), render(node.left), emit(operator.slice(0, -1) + ' ('),
                    render(node.right), emit(')')]);
            }
        }
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
            const receiver = node.expression.expression;
            const cls = receiver.kind === ts.SyntaxKind.ThisKeyword ? ownerOf(receiver) : classValue(receiver);
            if (cls) {
                const method = cls.methods.get(node.expression.name.text);
                if (!method || node.questionDotToken || node.expression.questionDotToken || node.typeArguments?.length) {
                    refuse(node, 'Call a declared Arcade scalar class method directly.');
                }
                return join([emit(qualified(cls, 'method_' + method.name.text) + '('), render(receiver),
                    ...node.arguments.flatMap(argument => [emit(', '), render(argument)]), emit(')')]);
            }
        }
        if (ts.isPropertyAccessExpression(node)) {
            const receiver = node.expression;
            const cls = receiver.kind === ts.SyntaxKind.ThisKeyword ? ownerOf(receiver) : classValue(receiver);
            if (cls) {
                if (!cls.fields.has(node.name.text) || node.questionDotToken) {
                    refuse(node, 'Read a declared scalar class field or call a method directly.');
                }
                return join([emit(qualified(cls, 'field_' + node.name.text) + '['), render(receiver), emit(']')]);
            }
        }
        if (node.kind === ts.SyntaxKind.ThisKeyword) {
            if (!ownerOf(node) || !ts.isPropertyAccessExpression(node.parent)) {
                refuse(node, 'Use this only to access a member of its Arcade scalar class.');
            }
            return [emit(slot)];
        }
        // Declaration names and type names can have the instance type in the checker.
        const value = (ts.isIdentifier(node) || ts.isCallExpression(node) || ts.isConditionalExpression(node)) &&
            !ts.isDeclarationName(node) && classValue(node);
        if (value && !validUse(node, value)) refuse(node, 'Keep an Arcade scalar class instance in a typed reference.');
        const children = [];
        ts.forEachChild(node, child => { children.push(child); });
        return renderRange(origin, node.end, children);
    }
    const parts = renderRange(0, source.length, input.statements), positions = [];
    let offset = 0;
    for (const part of parts) {
        if (!part.text.length) continue;
        positions.push({...part, offset});
        offset += part.text.length;
    }
    return {
        source: parts.map(part => part.text).join(''),
        originalOffset (position) {
            let left = 0, right = positions.length;
            while (left + 1 < right) {
                const mid = (left + right) >> 1;
                if (positions[mid].offset <= position) left = mid;
                else right = mid;
            }
            const part = positions[left];
            return part.origin + (part.original ? Math.min(part.text.length, position - part.offset) : 0);
        }
    };
}
