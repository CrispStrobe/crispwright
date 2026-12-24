// SPDX-License-Identifier: BSD-3-Clause
import {isAnyAssertion, isToStringCall} from './lower-values.mjs';

export const MOTION_MATH = new Map([
    ['Math.abs', {functionName: 'fabs', arity: 1, alwaysReal: false}],
    ['Math.min', {functionName: 'arcade_real_min', arity: 2, alwaysReal: false}],
    ['Math.max', {functionName: 'arcade_real_max', arity: 2, alwaysReal: false}],
    ['Math.clamp', {functionName: 'arcade_real_clamp', arity: 3, alwaysReal: false}],
    ['Math.constrain', {functionName: 'arcade_real_constrain', arity: 3, alwaysReal: false}],
    ['Math.map', {functionName: 'arcade_real_map', arity: 5, alwaysReal: true}],
    ['Math.sqrt', {functionName: 'sqrt', arity: 1, alwaysReal: true}],
    ['Math.pow', {functionName: 'arcade_real_pow', arity: 2, alwaysReal: true}],
    ['Math.roundWithPrecision', {functionName: 'game_round_with_precision', arity: 2, alwaysReal: true}],
    ['Math.sin', {functionName: 'sin', arity: 1, alwaysReal: true}],
    ['Math.cos', {functionName: 'cos', arity: 1, alwaysReal: true}],
    ['Math.tan', {functionName: 'tan', arity: 1, alwaysReal: true}],
    ['Math.atan2', {functionName: 'atan2', arity: 2, alwaysReal: true}],
    ['Math.random', {functionName: 'game_random', arity: 0, alwaysReal: true}]
]);

export const RANDOM_RANGE_MATH = new Map(
    ['randint', 'Math.randomRange'].map(api => [api,
        {functionName: 'game_random_range', arity: 2}])
);

// Button movement scaled by the last frame's duration; the step defaults to 100.
export const CONTROLLER_MATH = new Map([0, 1, 2, 3, 4].flatMap(player => ['dx', 'dy'].map(axis => [
    `controller${player ? '.player' + player : ''}.${axis}`,
    {functionName: 'game_controller_step', arity: 1, alwaysReal: true, optional: true, prefix: `${player || 1}, ${axis === 'dx'}, `}
])));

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

// Track which bindings receive fractional motion or math values before
// choosing their C storage, even when their first initializer is an integer.
export function motionValueDeclarations (ts, file, coordinates, arithmetic, procedures, resolveProcedure, mathCalls = MOTION_MATH, loweredClasses = false) {
    const declarations = new Set();
    const motion = new Set();
    const writes = [];
    const numericLists = new Set(), realLists = new Set();
    const listWrites = [], listAliases = [];
    const emptyLocalLists = new Set(), inferredNumberLists = new Set();
    const literalLists = [], listItems = [];
    const enumNames = new Set(file.statements.flatMap(node =>
        ts.isModuleDeclaration(node) && node.body && ts.isModuleBlock(node.body) ? [...node.body.statements] : [node])
        .filter(ts.isEnumDeclaration).map(node => node.name.text));
    const classFields = new Map();
    const namespaceVariable = node => ts.isVariableStatement(node.parent.parent) &&
        ts.isModuleBlock(node.parent.parent.parent);
    const scopeBindings = new WeakMap();
    const exportedVariables = new Map();
    for (const statement of file.statements) {
        if (!ts.isModuleDeclaration(statement) || !ts.isIdentifier(statement.name) ||
            !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (!ts.isVariableStatement(member) ||
                !member.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
            for (const declaration of member.declarationList.declarations) {
                if (ts.isIdentifier(declaration.name)) {
                    exportedVariables.set(statement.name.text + '.' + declaration.name.text, declaration);
                }
            }
        }
    }

    function binding (identifier) {
        for (let scope = identifier.parent; scope; scope = scope.parent) {
            if (!scopeBindings.has(scope)) {
                const variables = (scope.statements ?? []).flatMap(statement =>
                    ts.isVariableStatement(statement) ? [...statement.declarationList.declarations] : []);
                if (ts.isForStatement(scope) && scope.initializer && ts.isVariableDeclarationList(scope.initializer)) {
                    variables.push(...scope.initializer.declarations);
                }
                if (ts.isForOfStatement(scope) && ts.isVariableDeclarationList(scope.initializer)) {
                    variables.push(...scope.initializer.declarations);
                }
                const bindings = [...(scope.parameters ?? []), ...variables];
                scopeBindings.set(scope, new Map(bindings.filter(node => ts.isIdentifier(node.name))
                    .map(node => [node.name.text, node])));
            }
            const declaration = scopeBindings.get(scope).get(identifier.text);
            if (declaration) return declaration;
            if (ts.isModuleBlock(scope) && ts.isIdentifier(scope.parent.name)) {
                const exported = exportedVariables.get(scope.parent.name.text + '.' + identifier.text);
                if (exported) return exported;
            }
        }
        return null;
    }

    function variable (node) {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        if (ts.isIdentifier(node)) return binding(node);
        if (ts.isPropertyAccessExpression(node) && !node.questionDotToken &&
            ts.isIdentifier(node.expression) && !binding(node.expression)) {
            return exportedVariables.get(node.expression.text + '.' + node.name.text) ?? null;
        }
        return null;
    }

    // A stored Location keeps its fractional column and row.
    function storedLocation (node) {
        const declaration = ts.isIdentifier(node) && binding(node);
        return declaration && (ts.isVariableDeclaration(declaration) || ts.isParameter(declaration) &&
            ts.isFunctionDeclaration(declaration.parent) && declaration.type?.getText(file) === 'tiles.Location');
    }

    // An enum member keeps its whole number, even one named after a coordinate.
    const enumMember = ({expression: name}) => ts.isIdentifier(name) ? enumNames.has(name.text) && !binding(name) :
        ts.isPropertyAccessExpression(name) && enumNames.has(name.name.text) && ts.isIdentifier(name.expression) && !binding(name.expression);

    // Images and tilemap data share size and scale names with sprites, but keep whole numbers.
    function wholeSize (node) {
        const declaration = ts.isIdentifier(node) && binding(node);
        return ['Image', 'tiles.TileMapData'].includes(declaration?.type?.getText(file));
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

    // A slice keeps the element type of its receiver.
    function copiedList (node) {
        while (ts.isParenthesizedExpression(node) || ts.isCallExpression(node) && !node.questionDotToken &&
            ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'slice') {
            node = ts.isParenthesizedExpression(node) ? node.expression : node.expression.expression;
        }
        return node;
    }

    function listBinding (node) {
        if (ts.isIdentifier(node)) return binding(node);
        if (ts.isPropertyAccessExpression(node) && !node.questionDotToken &&
            ts.isIdentifier(node.expression) && !binding(node.expression)) {
            return classFields.get(node.expression.text + '.' + node.name.text);
        }
        return null;
    }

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
            if (!node.type && ts.isArrayLiteralExpression(node.initializer) && node.initializer.elements.length) {
                literalLists.push(node);
            }
            if (!node.type || numericLists.has(node)) {
                const copied = copiedList(node.initializer);
                if (ts.isIdentifier(copied)) {
                    const alias = binding(copied);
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
                } else if (target && ts.isIdentifier(copiedList(node.right))) {
                    const alias = binding(copiedList(node.right));
                    if (alias) listAliases.push([target, alias]);
                }
            }
        }
        if (ts.isCallExpression(node) && !node.questionDotToken && ts.isPropertyAccessExpression(node.expression) &&
            !node.expression.questionDotToken && node.expression.name.text === 'push' &&
            node.arguments.length === 1) {
            listWrites.push([listBinding(node.expression.expression), node.arguments[0]]);
        }
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
            node.expression.name.text === 'forEach' && node.arguments.length === 1 &&
            ts.isFunctionLike(node.arguments[0]) && node.arguments[0].parameters.length) {
            listItems.push([node.arguments[0].parameters[0], listBinding(copiedList(node.expression.expression))]);
        }
        if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) &&
            (!node.type || node.type.kind === ts.SyntaxKind.NumberKeyword) &&
            (node.initializer || ts.isBlock(node.parent.parent.parent) || node.type && namespaceVariable(node))) {
            declarations.add(node);
            if (!node.initializer) return;
            writes.push([node, node.initializer]);
        } else if (ts.isBinaryExpression(node) && variable(node.left) &&
            node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && node.operatorToken.kind <= ts.SyntaxKind.LastAssignment) {
            writes.push([variable(node.left), node.right, node.operatorToken.kind === ts.SyntaxKind.SlashEqualsToken]);
        } else if (ts.isReturnStatement(node) && node.expression && numericResults.has(owner)) {
            writes.push([owner, node.expression]);
        } else if (ts.isCallExpression(node)) {
            const callee = calledDefinition(node);
            if (callee && node.arguments.length <= callee.parameters.length) {
                for (const [index, argument] of node.arguments.entries()) {
                    if (declarations.has(callee.parameters[index])) writes.push([callee.parameters[index], argument]);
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
        if (ts.isPropertyAccessExpression(source) && !source.questionDotToken && ts.isIdentifier(source.expression)) {
            return enumMember(source);
        }
        return ts.isNumericLiteral(source);
    }

    for (const node of literalLists) {
        const {elements} = node.initializer;
        if (!elements.every(numericListSeed)) continue;
        inferredNumberLists.add(node);
        numericLists.add(node);
        for (const element of elements) listWrites.push([node, element]);
    }
    for (const [target, value] of listWrites) {
        if (emptyLocalLists.has(target) && numericListSeed(value)) {
            inferredNumberLists.add(target);
            numericLists.add(target);
        }
    }

    function readsText (node, visited = new Set()) {
        if (ts.isStringLiteralLike(node) || ts.isTemplateExpression(node)) return true;
        if (ts.isParenthesizedExpression(node) || isAnyAssertion(ts, node)) return readsText(node.expression, visited);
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
        if (!ts.isCallExpression(node)) return false;
        const callee = calledDefinition(node);
        if (callee) return callee.type?.kind === ts.SyntaxKind.StringKeyword;
        return isToStringCall(ts, node) ||
            ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'replaceAll' &&
            readsText(node.expression.expression, visited);
    }

    function readsMotion (node) {
        if (ts.isIdentifier(node)) return motion.has(binding(node));
        if (ts.isElementAccessExpression(node) && !node.questionDotToken) {
            return realLists.has(listBinding(copiedList(node.expression)));
        }
        if (ts.isCallExpression(node) && !node.questionDotToken && ts.isPropertyAccessExpression(node.expression) &&
            !node.expression.questionDotToken && ['shift', 'pop', '_pickRandom'].includes(node.expression.name.text) &&
            realLists.has(listBinding(copiedList(node.expression.expression)))) return true;
        if (ts.isNumericLiteral(node)) {
            const value = Number(node.text);
            return Number.isFinite(value) && !Number.isInteger(value);
        }
        if (ts.isParenthesizedExpression(node) || isAnyAssertion(ts, node)) return readsMotion(node.expression);
        if (ts.isPropertyAccessExpression(node) && !node.questionDotToken) {
            return coordinates.has(node.name.text) && !wholeSize(node.expression) && !enumMember(node) || motion.has(variable(node)) ||
                ['column', 'col', 'row'].includes(node.name.text) && storedLocation(node.expression) || (node.name.text === 'PI' &&
                ts.isIdentifier(node.expression) && node.expression.text === 'Math' && !binding(node.expression));
        }
        if (ts.isPrefixUnaryExpression(node) &&
            [ts.SyntaxKind.MinusToken, ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(node.operator)) {
            return readsMotion(node.operand);
        }
        if (ts.isPostfixUnaryExpression(node)) return readsMotion(node.operand);
        if (ts.isConditionalExpression(node)) {
            return readsMotion(node.whenTrue) || readsMotion(node.whenFalse);
        }
        if (ts.isBinaryExpression(node)) {
            if (node.operatorToken.kind === ts.SyntaxKind.BarBarToken) {
                return readsMotion(node.left) || readsMotion(node.right);
            }
            if ([ts.SyntaxKind.SlashToken, ts.SyntaxKind.AsteriskAsteriskToken].includes(node.operatorToken.kind)) return true;
            if (node.operatorToken.kind === ts.SyntaxKind.PlusToken && readsText(node)) return false;
            if (arithmetic.has(node.operatorToken.getText(file))) {
                return readsMotion(node.left) || readsMotion(node.right);
            }
        }
        if (!ts.isCallExpression(node) || node.questionDotToken || node.typeArguments) return false;
        const callee = calledDefinition(node);
        if (callee) return motion.has(callee);
        const math = mathCalls.get(node.expression.getText(file));
        return math && (node.arguments.length === math.arity || math.optional && !node.arguments.length) &&
            (math.alwaysReal || node.arguments.some(argument => readsMotion(argument)));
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
            if (numericLists.has(target) && readsMotion(source)) realLists.add(target);
        }
        for (const [parameter, list] of listItems) {
            if (realLists.has(list)) motion.add(parameter);
        }
        for (const [declaration, source, division] of writes) {
            if ((declarations.has(declaration) || numericResults.has(declaration)) &&
                !motion.has(declaration) && (division || readsMotion(source))) motion.add(declaration);
        }
    } while (motion.size + numericLists.size + realLists.size !== previousSize);
    return {motion, realLists, inferredNumberLists, readsMotion};
}
