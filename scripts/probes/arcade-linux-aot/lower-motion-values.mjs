// SPDX-License-Identifier: BSD-3-Clause

export const MOTION_MATH = new Map([
    ['Math.abs', {functionName: 'fabs', arity: 1, alwaysReal: false}],
    ['Math.min', {functionName: 'arcade_real_min', arity: 2, alwaysReal: false}],
    ['Math.max', {functionName: 'arcade_real_max', arity: 2, alwaysReal: false}],
    ['Math.constrain', {functionName: 'arcade_real_constrain', arity: 3, alwaysReal: false}],
    ['Math.sqrt', {functionName: 'sqrt', arity: 1, alwaysReal: true}],
    ['Math.pow', {functionName: 'arcade_real_pow', arity: 2, alwaysReal: true}],
    ['Math.roundWithPrecision', {functionName: 'game_round_with_precision', arity: 2, alwaysReal: true}],
    ['Math.sin', {functionName: 'sin', arity: 1, alwaysReal: true}],
    ['Math.cos', {functionName: 'cos', arity: 1, alwaysReal: true}],
    ['Math.atan2', {functionName: 'atan2', arity: 2, alwaysReal: true}]
]);

export const RANDOM_RANGE_MATH = new Map(
    ['randint', 'Math.randomRange'].map(api => [api,
        {functionName: 'game_random_range', arity: 2, fractionalBounds: true}])
);

export const DARTS_MATH = new Map([
    ['darts.degreeToRadian', {functionName: 'arcade_degrees_to_radians', arity: 1, alwaysReal: true}],
    ['darts.xComponent', {functionName: 'arcade_dart_x', arity: 2, alwaysReal: true}],
    ['darts.yComponent', {functionName: 'arcade_dart_y', arity: 2, alwaysReal: true}]
]);

export const SPRITE_UTIL_MATH = new Map([
    ['spriteutils.degreesToRadians', {functionName: 'arcade_degrees_to_radians', arity: 1, alwaysReal: true}],
    ['spriteutils.radiansToDegrees', {functionName: 'arcade_radians_to_degrees', arity: 1, alwaysReal: true}],
    ['spriteutils.distanceBetween', {functionName: 'game_sprite_distance_between', arity: 2, alwaysReal: true, sprites: true}],
    ['spriteutils.angleFrom', {functionName: 'game_sprite_angle_from', arity: 2, alwaysReal: true, sprites: true}]
]);

export function isLiteralQuotient (ts, node) {
    if (!ts.isBinaryExpression(node) || node.operatorToken.kind !== ts.SyntaxKind.SlashToken) return false;
    let divisor = node.right;
    while (ts.isParenthesizedExpression(divisor)) divisor = divisor.expression;
    if (ts.isPrefixUnaryExpression(divisor) && divisor.operator === ts.SyntaxKind.MinusToken) divisor = divisor.operand;
    if (!ts.isNumericLiteral(divisor)) return false;
    const value = Number(divisor.text);
    return Number.isInteger(value) && value > 0 && value <= 2147483647;
}

// Track which bindings receive fractional motion or math values before
// choosing their C storage, even when their first initializer is an integer.
export function motionValueDeclarations (ts, file, coordinates, arithmetic, procedures, resolveProcedure, mathCalls = MOTION_MATH, loweredClasses = false) {
    const declarations = new Set();
    const motion = new Set();
    const writes = [];
    const numericLists = new Set(), realLists = new Set();
    const listWrites = [], listAliases = [];
    const emptyLocalLists = new Set(), inferredNumberLists = new Set();
    const classFields = new Map();
    const namespaceVariable = node => ts.isVariableStatement(node.parent.parent) &&
        ts.isModuleBlock(node.parent.parent.parent);
    const scopeBindings = new WeakMap();

    function binding (identifier) {
        for (let scope = identifier.parent; scope; scope = scope.parent) {
            if (!scopeBindings.has(scope)) {
                const variables = (scope.statements ?? []).flatMap(statement =>
                    ts.isVariableStatement(statement) ? [...statement.declarationList.declarations] : []);
                if (ts.isForStatement(scope) && scope.initializer && ts.isVariableDeclarationList(scope.initializer)) {
                    variables.push(...scope.initializer.declarations);
                }
                const bindings = [...(scope.parameters ?? []), ...variables];
                scopeBindings.set(scope, new Map(bindings.filter(node => ts.isIdentifier(node.name))
                    .map(node => [node.name.text, node])));
            }
            const declaration = scopeBindings.get(scope).get(identifier.text);
            if (declaration) return declaration;
        }
        return null;
    }

    if (loweredClasses) {
        for (const statement of file.statements) {
            const namespace = ts.isModuleDeclaration(statement) && ts.isIdentifier(statement.name) &&
                statement.body && ts.isModuleBlock(statement.body) ? statement : null;
            for (const member of namespace ? namespace.body.statements : [statement]) {
                if (!ts.isVariableStatement(member)) continue;
                for (const declaration of member.declarationList.declarations) {
                    const {name, type} = declaration;
                    if (ts.isIdentifier(name) && /^bwAotClass\d+_field_/.test(name.text) &&
                        type && ts.isArrayTypeNode(type) && type.elementType.kind === ts.SyntaxKind.NumberKeyword) {
                        classFields.set(namespace ? namespace.name.text + '.' + name.text : name.text, declaration);
                        numericLists.add(declaration);
                    }
                }
            }
        }
    }

    function listBinding (node) {
        if (ts.isIdentifier(node)) return binding(node);
        if (ts.isPropertyAccessExpression(node) && !node.questionDotToken &&
            ts.isIdentifier(node.expression) && !binding(node.expression)) {
            return classFields.get(node.expression.text + '.' + node.name.text);
        }
        return null;
    }
    const generatedFields = new Set(classFields.values());

    const numericResults = new Set();
    for (const {definition} of procedures) {
        for (const parameter of definition.parameters) {
            if (parameter.type?.kind === ts.SyntaxKind.NumberKeyword) declarations.add(parameter);
        }
        if (!definition.type || definition.type.kind === ts.SyntaxKind.NumberKeyword) numericResults.add(definition);
    }

    function calledDefinition (node) {
        if (node.questionDotToken || node.typeArguments ||
            ts.isIdentifier(node.expression) && binding(node.expression)) return null;
        return resolveProcedure(node)?.definition ?? null;
    }

    function inspect (node, owner) {
        if (ts.isFunctionLike(node)) owner = node;
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer && !namespaceVariable(node)) {
            if (!node.type && ts.isBlock(node.parent.parent.parent) && ts.isArrayLiteralExpression(node.initializer) &&
                    !node.initializer.elements.length) emptyLocalLists.add(node);
            if (node.type && ts.isArrayTypeNode(node.type) && node.type.elementType.kind === ts.SyntaxKind.NumberKeyword) {
                numericLists.add(node);
                if (ts.isArrayLiteralExpression(node.initializer)) {
                    for (const element of node.initializer.elements) listWrites.push([node, element]);
                }
            }
            if (!node.type || numericLists.has(node)) {
                if (ts.isIdentifier(node.initializer)) {
                    const alias = binding(node.initializer);
                    if (alias) listAliases.push([node, alias]);
                }
            }
        }
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
            if (ts.isElementAccessExpression(node.left) && !node.left.questionDotToken) {
                listWrites.push([listBinding(node.left.expression), node.right]);
            } else if (ts.isIdentifier(node.left)) {
                const target = binding(node.left);
                if (target && ts.isArrayLiteralExpression(node.right)) {
                    for (const element of node.right.elements) listWrites.push([target, element]);
                } else if (target && ts.isIdentifier(node.right)) {
                    const alias = binding(node.right);
                    if (alias) listAliases.push([target, alias]);
                }
            }
        }
        if (ts.isCallExpression(node) && !node.questionDotToken && ts.isPropertyAccessExpression(node.expression) &&
            !node.expression.questionDotToken && node.expression.name.text === 'push' &&
            node.arguments.length === 1) {
            listWrites.push([listBinding(node.expression.expression), node.arguments[0]]);
        }
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) &&
            (!node.type || node.type.kind === ts.SyntaxKind.NumberKeyword) &&
            !namespaceVariable(node) && (node.initializer || ts.isBlock(node.parent.parent.parent))) {
            declarations.add(node);
            if (!node.initializer) return;
            let literal = node.initializer;
            while (ts.isParenthesizedExpression(literal)) literal = literal.expression;
            if (ts.isPrefixUnaryExpression(literal) && literal.operator === ts.SyntaxKind.MinusToken) {
                literal = literal.operand;
                while (ts.isParenthesizedExpression(literal)) literal = literal.expression;
            }
            // A local const quotient carries its fractional result into later uses.
            const localQuotient = Boolean(owner && (node.parent.flags & ts.NodeFlags.Const) &&
                ts.isBinaryExpression(literal) && literal.operatorToken.kind === ts.SyntaxKind.SlashToken);
            writes.push([node, node.initializer, localQuotient]);
        } else if (ts.isBinaryExpression(node) && ts.isIdentifier(node.left) &&
            node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && node.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
            const target = binding(node.left);
            if (target) writes.push([target, node.right, ts.isParameter(target)]);
        } else if (ts.isReturnStatement(node) && node.expression && numericResults.has(owner)) {
            writes.push([owner, node.expression, true]);
        } else if (ts.isCallExpression(node)) {
            const callee = calledDefinition(node);
            if (callee && node.arguments.length <= callee.parameters.length) {
                for (const [index, argument] of node.arguments.entries()) {
                    if (declarations.has(callee.parameters[index])) writes.push([callee.parameters[index], argument, true]);
                }
            }
        }
        ts.forEachChild(node, child => inspect(child, owner));
    }

    inspect(file, null);
    function numericListSeed (source) {
        while (ts.isParenthesizedExpression(source)) source = source.expression;
        if (ts.isIdentifier(source)) {
            const declaration = binding(source);
            if (declaration?.type) return declaration.type.kind === ts.SyntaxKind.NumberKeyword;
            if (!declaration?.initializer) return false;
            source = declaration.initializer;
            while (ts.isParenthesizedExpression(source)) source = source.expression;
        }
        if (ts.isPrefixUnaryExpression(source) && source.operator === ts.SyntaxKind.MinusToken) source = source.operand;
        return ts.isNumericLiteral(source);
    }

    for (const [target, value] of listWrites) {
        if (emptyLocalLists.has(target) && numericListSeed(value)) {
            inferredNumberLists.add(target);
            numericLists.add(target);
        }
    }

    function readsText (node, visited = new Set()) {
        if (ts.isStringLiteralLike(node) || ts.isTemplateExpression(node)) return true;
        if (ts.isParenthesizedExpression(node)) return readsText(node.expression, visited);
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
            return readsText(node.left, visited) || readsText(node.right, visited);
        }
        if (ts.isIdentifier(node)) {
            const declaration = binding(node);
            if (!declaration) return false;
            if (declaration.type) return declaration.type.kind === ts.SyntaxKind.StringKeyword;
            if (!declaration.initializer || visited.has(declaration)) return false;
            visited.add(declaration);
            const text = readsText(declaration.initializer, visited);
            visited.delete(declaration);
            return text;
        }
        return ts.isCallExpression(node) && calledDefinition(node)?.type?.kind === ts.SyntaxKind.StringKeyword;
    }

    function readsMotion (node, boundary = false) {
        if (ts.isIdentifier(node)) return motion.has(binding(node));
        if (ts.isElementAccessExpression(node) && !node.questionDotToken) {
            return realLists.has(listBinding(node.expression));
        }
        if (ts.isCallExpression(node) && !node.questionDotToken && ts.isPropertyAccessExpression(node.expression) &&
            !node.expression.questionDotToken && ['shift', '_pickRandom'].includes(node.expression.name.text) &&
            realLists.has(listBinding(node.expression.expression))) return true;
        if (ts.isNumericLiteral(node)) {
            const value = Number(node.text);
            return Number.isFinite(value) && !Number.isInteger(value);
        }
        if (ts.isParenthesizedExpression(node)) return readsMotion(node.expression, boundary);
        if (ts.isPropertyAccessExpression(node) && !node.questionDotToken) {
            return coordinates.has(node.name.text) || (node.name.text === 'PI' &&
                ts.isIdentifier(node.expression) && node.expression.text === 'Math' && !binding(node.expression));
        }
        if (ts.isPrefixUnaryExpression(node) &&
            [ts.SyntaxKind.MinusToken, ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(node.operator)) {
            return readsMotion(node.operand, boundary);
        }
        if (ts.isPostfixUnaryExpression(node)) return readsMotion(node.operand, boundary);
        if (ts.isConditionalExpression(node)) {
            return readsMotion(node.whenTrue, boundary) || readsMotion(node.whenFalse, boundary);
        }
        if (ts.isBinaryExpression(node)) {
            if (node.operatorToken.kind === ts.SyntaxKind.BarBarToken) {
                return readsMotion(node.left, true) || readsMotion(node.right, true);
            }
            if (node.operatorToken.kind === ts.SyntaxKind.AsteriskAsteriskToken) return true;
            if (node.operatorToken.kind === ts.SyntaxKind.PlusToken && readsText(node)) return false;
            if (arithmetic.has(node.operatorToken.getText(file))) {
                return isLiteralQuotient(ts, node) || boundary && node.operatorToken.kind === ts.SyntaxKind.SlashToken ||
                    readsMotion(node.left, boundary) || readsMotion(node.right, boundary);
            }
        }
        if (!ts.isCallExpression(node) || node.questionDotToken || node.typeArguments) return false;
        const callee = calledDefinition(node);
        if (callee) return motion.has(callee);
        const math = mathCalls.get(node.expression.getText(file));
        return math && node.arguments.length === math.arity &&
            (math.alwaysReal || node.arguments.some(argument => readsMotion(argument, boundary || math.fractionalBounds)));
    }

    let previousSize;
    do {
        previousSize = motion.size + numericLists.size + realLists.size;
        for (const [left, right] of listAliases) {
            if (numericLists.has(left) || numericLists.has(right)) {
                for (const alias of [left, right]) {
                    if (ts.isVariableDeclaration(alias) && !namespaceVariable(alias) &&
                        (!alias.type || numericLists.has(alias))) numericLists.add(alias);
                }
            }
            if (realLists.has(left) || realLists.has(right)) {
                for (const alias of [left, right]) {
                    if (numericLists.has(alias)) realLists.add(alias);
                }
            }
        }
        for (const [target, source] of listWrites) {
            if (numericLists.has(target) && readsMotion(source, generatedFields.has(target))) realLists.add(target);
        }
        for (const [declaration, source, boundary] of writes) {
            if ((declarations.has(declaration) || numericResults.has(declaration)) &&
                !motion.has(declaration) && readsMotion(source, boundary)) motion.add(declaration);
        }
    } while (motion.size + numericLists.size + realLists.size !== previousSize);
    return {motion, realLists, inferredNumberLists, readsMotion};
}
