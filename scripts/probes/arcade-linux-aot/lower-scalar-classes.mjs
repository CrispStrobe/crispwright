// SPDX-License-Identifier: BSD-3-Clause

import {PRELUDE} from './lower-types.mjs';

// The SDK sprite members that a class can inherit.
const SPRITE_CLASSES = `
interface Sprite { fx: number; fy: number; sx: number; sy: number; rotation: number; rotationDegrees: number; layer: number; id: number; flags: number;
    setKind(value: number): void; setImage(image: Image): void; setPosition(x: number, y: number): void; setVelocity(vx: number, vy: number): void;
    setFlag(flag: number, on: boolean): void; setStayInScreen(on: boolean): void; setBounceOnWall(on: boolean): void; isHittingTile(direction: number): boolean;
    tilemapLocation(): tiles.Location; setScale(value: number, anchor?: number): void; changeScale(value: number, anchor?: number): void; follow(target: Sprite, speed?: number, turnRate?: number): void;
    say(text: any, time?: number, textColor?: number, boxColor?: number): void; sayText(text: any, time?: number, animated?: boolean, textColor?: number, boxColor?: number): void;
    startEffect(effect: any, duration?: number): void; destroy(effect?: any, duration?: number): void; onDestroyed(handler: () => void): void; }
declare const Sprite: {new(image: Image): Sprite};
declare namespace sprites {
    interface ExtendableSprite extends Sprite { draw(left: number, top: number): void; update(elapsed: number): void; setDimensions(width: number, height: number): void; }
    const ExtendableSprite: {new(image: Image, kind?: number): ExtendableSprite};
}
`;

const sdkSpriteProperties = new Set(['image', 'x', 'y', 'z', 'width', 'height', 'vx', 'vy', 'lifespan', 'left', 'right', 'top', 'bottom',
    'ax', 'ay', 'fx', 'fy', 'sx', 'sy', 'scale', 'rotation', 'rotationDegrees']);
const sdkSpriteMethods = new Set(['setImage', 'setPosition', 'destroy', 'setKind', 'kind', 'setVelocity', 'setFlag', 'setStayInScreen',
    'setBounceOnWall', 'isHittingTile', 'tileKindAt', 'tilemapLocation', 'overlapsWith', 'setScale', 'changeScale', 'say', 'sayText',
    'startEffect', 'follow', 'onDestroyed']);
// Sprite and BaseSprite members that the pinned SDK may invoke directly.
// Unknown internal hooks are also reserved so a class cannot change host dispatch.
// Speech text belongs to sayRenderer in Arcade 4.2.1, so a Sprite subclass can declare text.
const sdkSpriteMembers = new Set([
    ...sdkSpriteProperties, ...sdkSpriteMethods, 'id', 'flags', 'data', 'left', 'top', 'right', 'bottom',
    'layer', 'ax', 'ay', 'fx', 'fy', 'sx', 'sy', 'anchor', 'scale', 'rotation', 'rotationDegrees',
    'drawSprite', 'drawDebug', 'drawSay', 'isHittingTile', 'isOutOfScreen', 'isScaled', 'isStatic',
    'overlapsWith', 'tileHitFrom', 'tileKindAt', 'tilemapLocation', 'onDestroyed', 'destroyHandler',
    'setBounceOnWall', 'setFlag', 'setHitbox', 'setScale', 'setScaleCore', 'changeScale', 'setStayInScreen',
    'setVelocity', 'say', 'sayText', 'sayRenderer', 'sayEndTime', 'follow', 'unfollow',
    'startEffect', 'calcDimensionalHash', 'clearObstacles', 'registerObstacle', 'resetHitbox',
    'recalcSize', 'toString'
]);
const extendableMembers = new Set(['draw', 'update', 'setDimensions', 'hasCustomDimensions']);
// The SDK can run a member with one of these names, so a class that extends another keeps it.
export const isSdkSpriteMember = id => id.startsWith('__') || sdkSpriteMembers.has(id) || extendableMembers.has(id);

// Normalize the closed class subset before ordinary procedure lowering.
// A reference is a stable index into private compiler-owned field storage.
export function lowerScalarClasses (ts, input, refuse) {
    const declarations = [];
    const namespaceNames = new Set();
    for (const statement of input.statements) {
        if (ts.isClassDeclaration(statement)) declarations.push(statement);
        else if (ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)) {
            if (ts.isIdentifier(statement.name)) namespaceNames.add(statement.name.text);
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
    // The checker above knows only authored types. This one also knows the listed SDK
    // types, so it follows an instance through list methods, choices and inferred results.
    let sdkChecker = null;
    const typed = () => {
        if (sdkChecker) return sdkChecker;
        const sources = new Map([['prelude.d.ts', ts.createSourceFile('prelude.d.ts', PRELUDE + SPRITE_CLASSES, ts.ScriptTarget.Latest, true)],
            [input.fileName, input]]);
        sdkChecker = ts.createProgram([...sources.keys()], {noLib: true, noResolve: true, strictNullChecks: true, types: []}, {
            getSourceFile: id => sources.get(id),
            getDefaultLibFileName: () => '',
            writeFile: () => {},
            getCurrentDirectory: () => '',
            getDirectories: () => [],
            fileExists: id => sources.has(id),
            readFile: id => sources.get(id)?.text,
            getCanonicalFileName: id => id,
            useCaseSensitiveFileNames: () => true,
            getNewLine: () => '\n'
        }).getTypeChecker();
        return sdkChecker;
    };
    const instanceOf = type => {
        const found = type && typed().getNonNullableType(type);
        return (found?.isClass() && registry.get(found.getSymbol())) || null;
    };
    const instanceListOf = type => {
        const found = type && typed().getNonNullableType(type);
        return found && typed().isArrayType(found) ? instanceOf(typed().getTypeArguments(found)[0]) : null;
    };
    const typeOf = node => typed().getTypeAtLocation(node);
    const registry = new Map(), owners = new Map();
    const isAbstract = node => Boolean(node.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.AbstractKeyword));
    const hasOnlyExport = node => !node.modifiers?.some(modifier => modifier.kind !== ts.SyntaxKind.ExportKeyword &&
        modifier.kind !== ts.SyntaxKind.AbstractKeyword);
    const plainName = node => node && ts.isIdentifier(node);
    const fieldTypes = new Set(['number', 'boolean', 'string', 'Sprite', 'Image', 'Buffer']);
    const classType = node => node && ts.isTypeReferenceNode(node) &&
        registry.get(checker.getSymbolAtLocation(node.typeName));
    const plainType = node => {
        while (node && (ts.isParenthesizedTypeNode(node) ||
            ts.isTypeOperatorNode(node) && node.operator === ts.SyntaxKind.ReadonlyKeyword)) node = node.type;
        return node;
    };
    const listElement = node => {
        node = plainType(node);
        if (node && ts.isArrayTypeNode(node)) return node.elementType;
        return node && ts.isTypeReferenceNode(node) && node.typeArguments?.length === 1 &&
            node.typeName.getText(input) === 'Array' ? node.typeArguments[0] : null;
    };
    const authoredEnumType = node => {
        if (!node || !ts.isTypeReferenceNode(node) || node.typeArguments?.length) return false;
        const declaration = checker.getSymbolAtLocation(node.typeName)?.valueDeclaration;
        return Boolean(declaration && ts.isEnumDeclaration(declaration));
    };
    // An inferred type has its text in place of a type node.
    const fieldType = node => {
        if (!node || node.inferred) return node?.inferred;
        node = plainType(node);
        const element = listElement(node);
        return element ? fieldType(element) + '[]' : authoredEnumType(node) || classType(node) ? 'number' : node.getText(input);
    };
    const inferredFieldTypes = new Map();
    const instanceType = member => member?.type ?? inferredFieldTypes.get(member);
    const inferLiteralFieldType = initializer => {
        while (initializer && ts.isParenthesizedExpression(initializer)) initializer = initializer.expression;
        if (!initializer) return null;
        if (ts.isNumericLiteral(initializer) || (ts.isPrefixUnaryExpression(initializer) &&
                initializer.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(initializer.operand))) {
            return 'number';
        }
        if (initializer.kind === ts.SyntaxKind.TrueKeyword || initializer.kind === ts.SyntaxKind.FalseKeyword) {
            return 'boolean';
        }
        if (ts.isStringLiteralLike(initializer)) return 'string';
        // Pinned PXT gives a field without a type the type of its first value.
        const text = typed().typeToString(typed().getBaseTypeOfLiteralType(typeOf(initializer)));
        return fieldTypes.has(text) || listTypes.has(text) ? text : null;
    };
    const inferFieldType = member => {
        const inferred = !member.type && inferLiteralFieldType(member.initializer);
        if (inferred) inferredFieldTypes.set(member, {inferred});
    };
    const classArrayType = node => {
        const element = !node?.inferred && listElement(node);
        return element ? classType(plainType(element)) : undefined;
    };
    // Every instance has a value here before any code can read the field.
    const constructorScalarFields = new Set();
    // Reserve correctly typed storage before the proven constructor writes.
    const listTypes = new Set(['number[]', 'string[]', 'Sprite[]', 'Image[]', 'boolean[]', 'tiles.Location[]',
        'number[][]', 'boolean[][]']);
    const constructorFieldDefaults = new Map([['string', '""'], ...['Image', 'Sprite', ...listTypes].map(type => [type, 'null'])]);
    const needsConstructorInitializer = member => !member.initializer &&
        constructorFieldDefaults.has(fieldType(member.type));
    // Use an empty cell for undefined and a one-element cell after assignment.
    const unsetScalarField = member => member && ts.isPropertyDeclaration(member) &&
        !member.initializer && !constructorScalarFields.has(member) && !classType(member.type) && ['number', 'boolean'].includes(fieldType(member.type));
    const fieldStorageType = node => classArrayType(node) ? 'number[]' : classType(node) ? 'number' : fieldType(node);
    const supportedScalarType = node => Boolean(classType(node)) || fieldTypes.has(fieldType(node));
    const supportedArrayParameter = node => Boolean(classArrayType(node)) || listTypes.has(fieldType(node));
    const anchorDeclarations = new Set();
    const anchorType = node => {
        if (!node || !ts.isTypeReferenceNode(node) || node.typeArguments?.length) return null;
        const symbol = checker.getSymbolAtLocation(node.typeName);
        const declarations = symbol?.declarations;
        if (declarations?.length !== 1) return null;
        const [declaration] = declarations;
        if (!ts.isInterfaceDeclaration(declaration) || declaration.typeParameters?.length ||
                declaration.heritageClauses?.length || declaration.members.length !== 2) return null;
        const keys = new Set(declaration.members.map(member => ts.isPropertySignature(member) && plainName(member.name) &&
            !member.questionToken && member.type?.kind === ts.SyntaxKind.NumberKeyword ? member.name.text : null));
        if (!keys.has('x') || !keys.has('y')) return null;
        anchorDeclarations.add(declaration);
        return symbol;
    };
    const supportedFieldType = node => supportedArrayParameter(node) || Boolean(anchorType(node)) || supportedScalarType(node);
    const sameFieldType = (left, right) => {
        const lhs = classType(left) || classArrayType(left);
        const rhs = classType(right) || classArrayType(right);
        return lhs || rhs ? lhs === rhs && Boolean(classArrayType(left)) === Boolean(classArrayType(right)) :
            fieldType(left) === fieldType(right);
    };
    // Instance slots are non-negative, including the first live object at zero.
    const nullSlot = '-1';
    const parameterProperty = node => Boolean(node.modifiers?.length) &&
        (ordinaryVisibility(node) || protectedField(node) || privateField(node));
    // An omitted instance reads as null, like an unset class field.
    const parameterOK = (node, constructor = false) => plainName(node.name) && !node.dotDotDotToken &&
        (!node.questionToken || (Boolean(classType(node.type)) && !node.initializer)) &&
        (!node.modifiers?.length || (constructor && parameterProperty(node))) &&
        (supportedScalarType(node.type) || supportedArrayParameter(node.type));
    const start = node => node.getStart(input);
    const visibility = node => (node.modifiers ?? []).filter(modifier => modifier.kind !== ts.SyntaxKind.ReadonlyKeyword &&
        modifier.kind !== ts.SyntaxKind.AbstractKeyword);
    const onlyModifier = (node, kind) => visibility(node).length === 1 && visibility(node)[0].kind === kind;
    const protectedField = member => onlyModifier(member, ts.SyntaxKind.ProtectedKeyword);
    const privateField = member => onlyModifier(member, ts.SyntaxKind.PrivateKeyword);
    const isStatic = member => member?.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.StaticKeyword);
    const protectedStatic = member => member.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ProtectedKeyword);
    const privateConstructor = member => member && onlyModifier(member, ts.SyntaxKind.PrivateKeyword);
    const staticVisibility = (member, allowed) => {
        const rest = visibility(member).filter(modifier => modifier.kind !== ts.SyntaxKind.StaticKeyword);
        return rest.length === 0 || (rest.length === 1 && allowed.includes(rest[0].kind));
    };
    const ordinaryVisibility = node => !visibility(node).length || onlyModifier(node, ts.SyntaxKind.PublicKeyword);
    for (const [index, node] of declarations.entries()) {
        if (!plainName(node.name) || !hasOnlyExport(node) || node.typeParameters?.length) {
            refuse(node, 'Use a named Arcade scalar class with ordinary or export visibility and without generics.');
        }
        const namespace = ts.isModuleBlock(node.parent) ? node.parent.parent : null;
        if (namespace && (!plainName(namespace.name) || !ts.isSourceFile(namespace.parent))) {
            refuse(node, 'Use an Arcade class at the top level or in one namespace.');
        }
        const cls = {
            local: prefix + index + '_', namespace: namespace?.name.text,
            fields: new Map(), methods: new Map(), staticFields: new Map(), staticMethods: new Map(), getters: new Map(), setters: new Map(), node
        };
        registry.set(checker.getSymbolAtLocation(node.name), cls);
    }
    const assignable = (actual, expected) => {
        for (let cls = actual; cls; cls = cls.base) {
            if (cls === expected) return true;
        }
        return false;
    };
    const lookup = (cls, group, key) => {
        for (let owner = cls; owner; owner = owner.base) {
            const member = owner[group].get(key);
            if (member) return {owner, member};
        }
        return null;
    };
    const sdkSpriteBase = node => {
        const names = ts.isPropertyAccessExpression(node) && plainName(node.expression) ? [node.expression.text, node.name.text] : [node.text];
        const base = names.join('.');
        return ['Sprite', 'sprites.ExtendableSprite'].includes(base) &&
            !checker.getSymbolAtLocation(ts.isPropertyAccessExpression(node) ? node.name : node) ? base : null;
    };
    function link (cls) {
        if (cls.root) return;
        const clauses = cls.node.heritageClauses ?? [];
        // Interface annotations add no storage or runtime dispatch. Structural
        // uses of class values still go through the class-reference checks.
        const bases = clauses.filter(clause => clause.token === ts.SyntaxKind.ExtendsKeyword);
        if (bases.length) {
            const heritage = bases[0].types[0];
            const base = heritage && registry.get(checker.getSymbolAtLocation(heritage.expression));
            const sdkBase = bases.length === 1 && bases[0].types.length === 1 && heritage && !heritage.typeArguments?.length &&
                sdkSpriteBase(heritage.expression);
            if (sdkBase) {
                cls.sdkSprite = sdkBase;
                cls.root = cls;
                cls.family = [cls];
                return;
            }
            if (bases.length !== 1 || bases[0].types.length !== 1 || !base || heritage.typeArguments?.length) {
                refuse(cls.node, 'Extend a declared Arcade scalar class.');
            }
            if (start(base.node) > start(cls.node)) refuse(cls.node, 'Declare an Arcade base class before its descendants.');
            cls.base = base;
            link(base);
            cls.root = base.root;
            cls.sdkSprite = base.sdkSprite;
            cls.root.family.push(cls);
        } else {
            cls.root = cls;
            cls.family = [cls];
        }
    }
    for (const cls of registry.values()) link(cls);
    for (const cls of registry.values()) {
        const {node} = cls;
        for (const member of node.members) {
            if (member.kind === ts.SyntaxKind.SemicolonClassElement) continue;
            if (ts.isConstructorDeclaration(member)) {
                if (cls.ctor || !member.body || (!ordinaryVisibility(member) && !privateConstructor(member)) || !member.parameters.every(parameter => parameterOK(parameter, true))) {
                    refuse(member, 'Use one synchronous Arcade scalar constructor with ordinary number, Boolean, string, Sprite, Image or Buffer parameters and optional instance field parameters.');
                }
                cls.ctor = member;
                owners.set(member, cls);
                for (const parameter of member.parameters.filter(parameterProperty)) {
                    const key = parameter.name.text;
                    if (cls.fields.has(key)) refuse(parameter, 'Give an Arcade constructor field a unique name.');
                    cls.fields.set(key, parameter);
                }
            } else if (ts.isPropertyDeclaration(member) && isStatic(member)) {
                inferFieldType(member);
                if (!plainName(member.name) || !(supportedScalarType(instanceType(member)) || supportedArrayParameter(instanceType(member))) ||
                        classType(member.type) && member.initializer && !isNull(member.initializer) ||
                        member.questionToken || member.exclamationToken || !staticVisibility(member, [ts.SyntaxKind.ProtectedKeyword,
                            ts.SyntaxKind.PublicKeyword, ts.SyntaxKind.PrivateKeyword]) ||
                        cls.staticFields.has(member.name.text)) {
                    refuse(member, 'Declare an Arcade static field with a supported type, and assign a static class reference from a method.');
                }
                cls.staticFields.set(member.name.text, member);
            } else if (ts.isPropertyDeclaration(member)) {
                inferFieldType(member);
                if (!plainName(member.name) || !supportedFieldType(instanceType(member)) ||
                        (!ordinaryVisibility(member) && !protectedField(member) && !privateField(member)) ||
                        member.questionToken || member.exclamationToken || (!member.initializer &&
                            !anchorType(member.type) && !classType(member.type) && !classArrayType(member.type) &&
                            fieldType(member.type) !== 'Buffer' && !unsetScalarField(member) && !needsConstructorInitializer(member)) || cls.fields.has(member.name.text)) {
                    refuse(member, 'Initialize each Arcade class field with an explicit number, Boolean, string, Sprite, Image, Buffer, authored class or authored class array type.');
                }
                if (['Sprite', 'Image'].includes(fieldType(member.type)) && member.initializer &&
                        member.initializer.kind !== ts.SyntaxKind.NullKeyword) {
                    refuse(member.initializer, 'Initialize an Arcade class reference field with null before assigning it in the constructor.');
                }
                cls.fields.set(member.name.text, member);
            } else if (ts.isMethodDeclaration(member)) {
                const methods = isStatic(member) ? cls.staticMethods : cls.methods;
                const visible = isStatic(member) ? staticVisibility(member, [ts.SyntaxKind.PublicKeyword]) :
                    ordinaryVisibility(member) || privateField(member) || protectedField(member);
                if (!plainName(member.name) || !member.body && !isAbstract(member) || !visible || member.asteriskToken ||
                        member.questionToken || member.typeParameters?.length || !member.parameters.every(parameter => parameterOK(parameter) ||
                            (anchorType(parameter.type) && plainName(parameter.name) && !parameter.modifiers?.length &&
                                !parameter.initializer && !parameter.dotDotDotToken && !parameter.questionToken)) ||
                        member.type && fieldType(member.type) !== 'void' && !supportedScalarType(member.type) && !supportedArrayParameter(member.type) ||
                        methods.has(member.name.text)) {
                    refuse(member, 'Use a synchronous Arcade scalar method with supported scalar or reference arguments and a number, Boolean, string, Image, authored class or void result.');
                }
                methods.set(member.name.text, member);
                owners.set(member, cls);
            } else if (ts.isGetAccessorDeclaration(member)) {
                const statement = member.body?.statements[0];
                const value = member.body?.statements.length === 1 && ts.isReturnStatement(statement) && statement.expression;
                if (!plainName(member.name) || !ordinaryVisibility(member) || isStatic(member) || member.parameters.length ||
                        !member.body || cls.getters.has(member.name.text)) {
                    refuse(member, 'Use an Arcade class getter with ordinary visibility and a synchronous body.');
                }
                const direct = value && ts.isPropertyAccessExpression(value) && !value.questionDotToken &&
                    value.expression.kind === ts.SyntaxKind.ThisKeyword;
                cls.getters.set(member.name.text, {member, field: direct ? value.name.text : null});
                owners.set(member, cls);
            } else if (ts.isSetAccessorDeclaration(member)) {
                if (!plainName(member.name) || !ordinaryVisibility(member) || !member.body ||
                        member.parameters.length !== 1 || !parameterOK(member.parameters[0]) ||
                        (supportedArrayParameter(member.parameters[0].type) && !classArrayType(member.parameters[0].type)) ||
                        member.parameters[0].initializer || cls.setters.has(member.name.text)) {
                    refuse(member, 'Use an Arcade class setter with one supported typed parameter and a synchronous body.');
                }
                cls.setters.set(member.name.text, member);
                owners.set(member, cls);
            } else refuse(member, 'Use initialized fields, a constructor and synchronous methods in an Arcade scalar class.');
        }
        if (!cls.base && !cls.sdkSprite && !cls.fields.size) refuse(node, 'Declare at least one initialized Arcade scalar class field.');
    }
    for (const cls of registry.values()) {
        if (privateConstructor(cls.base?.ctor)) refuse(cls.node, 'Extend an Arcade class with a public constructor.');
        if (cls.sdkSprite) {
            for (const key of [...cls.fields.keys(), ...cls.methods.keys(), ...cls.getters.keys(), ...cls.setters.keys()]) {
                if (sdkSpriteMembers.has(key) || key.startsWith('__') || cls.sdkSprite !== 'Sprite' && extendableMembers.has(key)) {
                    refuse(cls.node, 'Use distinct members without overriding Arcade SDK Sprite behavior.');
                }
            }
        }
        for (const [key, member] of cls.staticFields) {
            if (cls.staticMethods.has(key) || lookup(cls.base, 'staticFields', key) || lookup(cls.base, 'staticMethods', key)) {
                refuse(member, 'Use distinct Arcade static member names.');
            }
        }
        for (const [key, member] of cls.staticMethods) {
            if (lookup(cls.base, 'staticFields', key) || lookup(cls.base, 'staticMethods', key)) {
                refuse(member, 'Use distinct Arcade static member names.');
            }
        }
        for (const group of ['fields', 'methods', 'getters', 'setters']) {
            for (const [key, value] of cls[group]) {
                const inherited = cls.base && ['fields', 'methods', 'getters', 'setters'].filter(kind => lookup(cls.base, kind, key));
                if (!inherited?.length) continue;
                if (group !== 'methods' || inherited.join() !== 'methods') {
                    refuse(value.member ?? value, 'Use distinct inherited Arcade members, or override a method with a method.');
                }
                const {owner, member} = lookup(cls.base, 'methods', key);
                const defaults = method => method.parameters.map(parameter => parameter.initializer?.getText(input) ?? '').join('\n');
                if (value.parameters.length > member.parameters.length || value.parameters.some((parameter, index) =>
                    !sameFieldType(parameter.type, member.parameters[index].type)) ||
                        defaults(value) !== defaults({parameters: member.parameters.slice(0, value.parameters.length)})) {
                    refuse(value, 'Override an Arcade method with the same parameter types and default values.');
                }
                cls.root.overrides = true;
                value.overridden = owner;
            }
        }
        for (const member of cls.fields.values()) {
            if (fieldType(member.type) === 'Buffer' && cls.root.family.length > 1) {
                refuse(member, 'Use an initialized Buffer field in an Arcade class without inheritance.');
            }
        }
        for (const member of cls.methods.values()) {
            if (cls.fields.has(member.name.text)) refuse(member, 'Use distinct Arcade class member names.');
        }
        for (const [key, getter] of cls.getters) {
            // A getter that returns another getter runs as a function.
            if (getter.field && !lookup(cls, 'fields', getter.field)) getter.field = null;
            if (cls.fields.has(key) || cls.methods.has(key)) refuse(getter.member, 'Use a distinct Arcade class getter name.');
        }
        for (const [key, setter] of cls.setters) {
            const getter = cls.getters.get(key);
            const type = getter && (getter.member.type ?? instanceType(lookup(cls, 'fields', getter.field)?.member));
            if (cls.fields.has(key) || cls.methods.has(key) || type && !sameFieldType(setter.parameters[0].type, type)) {
                refuse(setter, 'Use a distinct Arcade class setter name and match its getter type.');
            }
        }
    }

    // The checker runs without the JavaScript library declarations. Recover
    // element types from authored array annotations and follow direct aliases.
    const arrayTypes = new WeakMap();
    function classArrayValue (node) {
        if (arrayTypes.has(node)) return arrayTypes.get(node);
        arrayTypes.set(node, null);
        const declaration = ts.isIdentifier(node) || ts.isPropertyAccessExpression(node) ?
            checker.getSymbolAtLocation(ts.isPropertyAccessExpression(node) ? node.name : node)?.valueDeclaration : null;
        const type = ts.isParenthesizedExpression(node) ? classArrayValue(node.expression) :
            ts.isCallExpression(node) && !node.questionDotToken ?
                inferredClassArrayResult(checker.getResolvedSignature(node)?.declaration) :
                declaration?.type && !ts.isFunctionLike(declaration) ? classArrayType(declaration.type) :
                    declaration && ts.isVariableDeclaration(declaration) && declaration.initializer ?
                        classArrayValue(declaration.initializer) : classArrayFieldValue(node);
        const result = type || instanceListOf(typeOf(node));
        arrayTypes.set(node, result);
        return result;
    }
    function classArrayFieldValue (node) {
        if (!ts.isPropertyAccessExpression(node) || node.questionDotToken) return null;
        const owner = classValue(node.expression);
        const getter = lookup(owner, 'getters', node.name.text);
        const field = lookup(getter?.owner ?? owner, 'fields', getter?.member.field ?? node.name.text);
        return classArrayType(instanceType(field?.member));
    }
    function inferredClassArrayResult (method) {
        if (!method || !ts.isMethodDeclaration(method) || !owners.has(method) || method.type ||
                isStatic(method) || method.body?.statements.length !== 1) return null;
        const [statement] = method.body.statements;
        if (!ts.isReturnStatement(statement) || !statement.expression) return null;
        const expression = unparen(statement.expression);
        // Keep the receiver's array by reference and recover its original nominal type.
        return ts.isPropertyAccessExpression(expression) && expression.expression.kind === ts.SyntaxKind.ThisKeyword ?
            classArrayFieldValue(expression) : null;
    }
    function classArrayRemovalType (node) {
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) &&
                node.expression.name.text === 'removeAt' && !node.questionDotToken &&
                !node.expression.questionDotToken && node.arguments.length === 1) {
            return classArrayValue(node.expression.expression);
        }
        return null;
    }
    function iterationClass (declaration) {
        const loop = declaration?.parent?.parent;
        return loop && ts.isForOfStatement(loop) && ts.isVariableDeclarationList(loop.initializer) &&
            loop.initializer.declarations.includes(declaration) ? classArrayValue(loop.expression) : null;
    }
    // An element read from an authored array has no checker type, so follow its
    // fields and methods through the class that declares them.
    function classMemberValue (node) {
        const access = ts.isCallExpression(node) ? node.expression : node;
        if (!ts.isPropertyAccessExpression(access) || access.questionDotToken || node.questionDotToken) return null;
        const owner = classValue(access.expression);
        if (!owner) return null;
        if (access !== node) {
            const method = lookup(owner, 'methods', access.name.text)?.member;
            return method ? returnClass(method) : null;
        }
        const getter = lookup(owner, 'getters', access.name.text);
        const field = lookup(getter?.owner ?? owner, 'fields', getter?.member.field ?? access.name.text);
        return classType(instanceType(field?.member));
    }
    const instanceTypes = new WeakMap();
    function classValue (node) {
        if (instanceTypes.has(node)) return instanceTypes.get(node);
        instanceTypes.set(node, null);
        const declaration = ts.isIdentifier(node) ? checker.getSymbolAtLocation(node)?.valueDeclaration : null;
        const type = ts.isParenthesizedExpression(node) ? classValue(node.expression) :
            node.kind === ts.SyntaxKind.ThisKeyword ? ownerOf(node) :
            (ts.isElementAccessExpression(node) && !node.questionDotToken && classArrayValue(node.expression)) ||
            classArrayRemovalType(node) || iterationClass(declaration) ||
            registry.get(checker.getTypeAtLocation(node)?.getSymbol()) || classMemberValue(node) ||
            (declaration && ts.isVariableDeclaration(declaration) && !declaration.type && declaration.initializer ?
                classValue(declaration.initializer) : null);
        const result = type || instanceOf(typeOf(node));
        instanceTypes.set(node, result);
        return result;
    }
    const isNull = node => {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        return node.kind === ts.SyntaxKind.NullKeyword;
    };
    const equals = new Set([ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken,
        ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken]);
    // Pinned PXT binds this from the enclosing class in an array callback.
    function classArrayCallback (node) {
        const call = node.parent;
        if (!ts.isFunctionExpression(node) || !ts.isCallExpression(call) || call.arguments[0] !== node ||
                !ts.isPropertyAccessExpression(call.expression) || call.expression.name.text !== 'forEach') return false;
        return Boolean(classArrayValue(call.expression.expression));
    }
    const ownerOf = node => {
        for (let parent = node.parent; parent; parent = parent.parent) {
            if (owners.has(parent)) return owners.get(parent);
            if (ts.isFunctionLike(parent) && !ts.isArrowFunction(parent) && !classArrayCallback(parent)) return null;
        }
        return null;
    };
    // Resolve instance field visibility before replacing accesses with backing lists.
    function validateFieldAccess (node) {
        if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
            const member = checker.getSymbolAtLocation(ts.isPropertyAccessExpression(node) ? node.name : node)?.valueDeclaration;
            if (member && (ts.isPropertyDeclaration(member) || (ts.isParameter(member) && parameterProperty(member)))) {
                const parent = ts.isParameter(member) ? member.parent.parent : member.parent;
                const declaring = parent.name && registry.get(checker.getSymbolAtLocation(parent.name));
                if (declaring && privateField(member) && ownerOf(node) !== declaring) {
                    refuse(node, 'Access an Arcade private field from its declaring class.');
                }
                if (declaring && protectedField(member)) {
                    const caller = ownerOf(node);
                    const receiver = classValue(node.expression);
                    if (!assignable(caller, declaring) || !assignable(receiver, caller)) {
                        refuse(node, 'Access an Arcade protected field through its declaring class or a derived receiver.');
                    }
                }
            }
        }
        ts.forEachChild(node, validateFieldAccess);
    }
    if ([...registry.values()].some(cls => [...cls.fields.values()].some(member => protectedField(member) || privateField(member)))) {
        validateFieldAccess(input);
    }
    const staticReceiver = node => (ts.isIdentifier(node) || ts.isPropertyAccessExpression(node)) &&
        registry.get(checker.getSymbolAtLocation(node));
    const staticField = node => ts.isPropertyAccessExpression(node) &&
        lookup(staticReceiver(node.expression), 'staticFields', node.name.text);
    const qualified = (cls, key) => (cls.namespace ? cls.namespace + '.' : '') + cls.local + key;
    const slot = prefix + 'Slot';
    const literalPiece = (text, origin) => ({text, origin});
    const originalPiece = (from, to) => ({text: source.slice(from, to), origin: from, original: true});
    const join = parts => parts.flat(Infinity);
    const intersperse = (parts, separator, origin) => parts.flatMap((part, index) =>
        index ? [literalPiece(separator, origin), part] : [part]);
    const renderRange = (from, to, children, renderChild = render) => {
        const parts = [];
        for (const child of children) {
            parts.push(originalPiece(from, start(child)), renderChild(child));
            from = child.end;
        }
        parts.push(originalPiece(from, to));
        return join(parts);
    };
    // Inline points have no observable object identity in the admitted forms.
    // Keep an explicit discriminator so a null Sprite still fails on access.
    const anchorParts = [['Sprite', 'Sprite', 'null'], ['Point', 'boolean', 'false'],
        ['X', 'number', '0'], ['Y', 'number', '0']];
    const defaultsForAnchor = anchorParts.map(([, , initial]) => initial);
    const anchorName = (name, part) => name + prefix + part;
    const unparen = node => {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        return node;
    };
    function anchorAccess (node) {
        node = unparen(node);
        if (ts.isIdentifier(node)) {
            const declaration = checker.getSymbolAtLocation(node)?.valueDeclaration;
            if (declaration && ts.isParameter(declaration) && anchorType(declaration.type)) {
                return {parameter: declaration.name.text};
            }
        }
        if (!ts.isPropertyAccessExpression(node) || node.questionDotToken) return null;
        const receiver = node.expression;
        const field = lookup(classValue(receiver), 'fields', node.name.text);
        return field && anchorType(field.member.type) ?
            {receiver, name: qualified(field.owner, 'field_' + node.name.text)} : null;
    }
    function anchorValues (node, emit, stableReceiver = null) {
        node = unparen(node);
        const source = anchorAccess(node);
        if (source?.parameter) return anchorParts.map(([part]) => emit(anchorName(source.parameter, part)));
        if (source?.receiver) {
            if (!stableReceiver && source.receiver.kind !== ts.SyntaxKind.ThisKeyword && !ts.isIdentifier(source.receiver)) {
                refuse(node, 'Copy an Arcade coordinate anchor from a stable class reference.');
            }
            return anchorParts.map(([part]) => [emit(anchorName(source.name, part) + '['),
                stableReceiver ? emit(stableReceiver) : render(source.receiver), emit(']')]);
        }
        if (ts.isObjectLiteralExpression(node)) {
            const [x, y] = node.properties;
            if (node.properties.length === 2 && [x, y].every((field, index) => ts.isPropertyAssignment(field) &&
                    plainName(field.name) && field.name.text === ['x', 'y'][index])) {
                return [emit('null'), emit('true'), render(x.initializer), render(y.initializer)];
            }
        }
        if (ts.isIdentifier(node) && fieldType(checker.getSymbolAtLocation(node)?.valueDeclaration?.type) === 'Sprite') {
            return [render(node), emit('false'), emit('0'), emit('0')];
        }
        refuse(node, 'Use an inline { x, y } point or an explicitly typed Sprite as an Arcade coordinate anchor.');
    }
    const parameterAnnotation = (call, index) => {
        const declaration = checker.getResolvedSignature(call)?.getDeclaration();
        if (declaration || !ts.isPropertyAccessExpression(call.expression)) return declaration?.parameters[index]?.type;
        const method = lookup(classValue(call.expression.expression), 'methods', call.expression.name.text)?.member;
        return method?.parameters[index]?.type;
    };
    const nominalArgumentType = (call, index) => {
        if (ts.isPropertyAccessExpression(call.expression)) {
            const operation = call.expression.name.text;
            if (index === (operation === 'insertAt' ? 1 : 0) &&
                    ['push', 'indexOf', 'removeElement', 'unshift', 'insertAt'].includes(operation)) {
                const element = classArrayValue(call.expression.expression);
                if (element) return element;
            }
        }
        return classType(parameterAnnotation(call, index));
    };
    function returnClass (node) {
        if (node.type) return classType(node.type);
        const signature = checker.getSignatureFromDeclaration(node);
        return signature && (registry.get(checker.getReturnTypeOfSignature(signature)?.getSymbol()) ||
            instanceOf(typedResult(node)));
    }
    function typedResult (node) {
        const signature = typed().getSignatureFromDeclaration(node);
        return signature && typed().getReturnTypeOfSignature(signature);
    }
    const returnClassArray = node => node.type ? classArrayType(node.type) :
        inferredClassArrayResult(node) || instanceListOf(typedResult(node));
    // Name each result that pinned PXT infers, before its fields become list reads.
    function resultAnnotation (node) {
        if (node.type) return ': ' + fieldStorageType(node.type);
        if (returnClass(node) || inferredFieldResult(node, 'number')) return ': number';
        if (returnClassArray(node)) return ': number[]';
        for (const type of ['string', 'Image']) if (inferredFieldResult(node, type)) return ': ' + type;
        const result = typedResult(node);
        const text = result && typed().typeToString(typed().getBaseTypeOfLiteralType(typed().getNonNullableType(result)));
        return fieldTypes.has(text) || listTypes.has(text) ? ': ' + text : '';
    }
    function inferredFieldResult (node, type) {
        // Arcade SDK types are unresolved by this source-only checker. An
        // explicitly declared Image field supplies the result type, and the
        // lowerer subsequently validates each return against that type.
        if (type !== 'Image') {
            const signature = checker.getSignatureFromDeclaration(node);
            const flags = type === 'string' ? ts.TypeFlags.StringLike : ts.TypeFlags.NumberLike;
            if (!signature || !(checker.getReturnTypeOfSignature(signature).flags & flags)) return false;
        }
        function returnsField (child) {
            if (ts.isFunctionLike(child)) return false;
            if (ts.isReturnStatement(child) && child.expression) {
                const value = unparen(child.expression);
                if (ts.isPropertyAccessExpression(value) && !value.questionDotToken) {
                    const owner = classValue(value.expression);
                    const getter = type === 'Image' ? null : lookup(owner, 'getters', value.name.text);
                    const field = lookup(getter?.owner ?? owner, 'fields', getter?.member.field ?? value.name.text);
                    return fieldType(instanceType(field?.member)) === type;
                }
            }
            return ts.forEachChild(child, returnsField);
        }
        // The original field type is lost when the field becomes a backing-list read.
        return returnsField(node.body);
    }
    // Standalone builds have no extension entry points. An unreferenced
    // namespace export with a mixed class/number result needs no native ABI.
    const unusedMixedExports = new Map();
    for (const statement of input.statements) {
        if (!ts.isModuleDeclaration(statement) || !statement.body || !ts.isModuleBlock(statement.body)) continue;
        for (const member of statement.body.statements) {
            if (!ts.isFunctionDeclaration(member) || !member.body || !member.name ||
                    !onlyModifier(member, ts.SyntaxKind.ExportKeyword) || member.type || member.asteriskToken ||
                    member.typeParameters?.length) continue;
            const symbol = checker.getSymbolAtLocation(member.name);
            if (symbol?.declarations?.length !== 1) continue;
            const signature = checker.getSignatureFromDeclaration(member);
            const result = signature && checker.getReturnTypeOfSignature(signature);
            if (result?.isUnion() && result.types.some(type => registry.has(type.getSymbol())) &&
                    result.types.some(type => type.flags & ts.TypeFlags.NumberLike) &&
                    result.types.every(type => registry.has(type.getSymbol()) || (type.flags & ts.TypeFlags.NumberLike))) {
                unusedMixedExports.set(checker.getExportSymbolOfSymbol(symbol), member);
            }
        }
    }
    function retainReferencedExport (node) {
        const propertyKey = ts.isStringLiteralLike(node) && ts.isElementAccessExpression(node.parent) &&
            node.parent.argumentExpression === node;
        if ((ts.isIdentifier(node) && !ts.isDeclarationName(node)) || propertyKey) {
            const symbol = checker.getSymbolAtLocation(node);
            if (symbol) unusedMixedExports.delete(checker.getExportSymbolOfSymbol(symbol));
        }
        ts.forEachChild(node, retainReferencedExport);
    }
    if (unusedMixedExports.size) retainReferencedExport(input);
    const omittedExports = new Set(unusedMixedExports.values());
    const arrayLiteralType = node => {
        let literal = node;
        while (ts.isParenthesizedExpression(literal.parent)) literal = literal.parent;
        const parent = literal.parent;
        if ((ts.isVariableDeclaration(parent) || ts.isPropertyDeclaration(parent)) && parent.initializer === literal) {
            return parent.type ? classArrayType(parent.type) : instanceListOf(typeOf(literal));
        }
        if ((ts.isCallExpression(parent) || ts.isNewExpression(parent)) && parent.arguments?.includes(literal)) {
            const annotation = parameterAnnotation(parent, parent.arguments.indexOf(literal));
            if (annotation) return classArrayType(annotation);
        }
        return contextualArray(literal);
    };
    function classArrayAssignment (assignment, type) {
        if (!ts.isBinaryExpression(assignment) || assignment.operatorToken.kind !== ts.SyntaxKind.EqualsToken ||
                !ts.isExpressionStatement(assignment.parent)) return false;
        const left = unparen(assignment.left), right = unparen(assignment.right);
        if (!ts.isPropertyAccessExpression(left) || left.questionDotToken || !isNull(right) &&
                (ts.isArrayLiteralExpression(right) ? arrayLiteralType(right) : classArrayValue(right)) !== type) return false;
        const receiver = left.expression;
        const cls = receiver.kind === ts.SyntaxKind.ThisKeyword ? ownerOf(receiver) : classValue(receiver);
        const setter = lookup(cls, 'setters', left.name.text)?.member;
        if (classArrayType(setter?.parameters[0].type) === type) return true;
        return classArrayType(lookup(cls, 'fields', left.name.text)?.member.type) === type;
    }
    const arrayOperations = new Map([['push', 1], ['indexOf', 1], ['removeElement', 1], ['removeAt', 1], ['unshift', 1],
        ['insertAt', 2], ['reverse', 0], ['shift', 0], ['pop', 0]]);
    // These run a callback or copy the array, and the list lowering checks their arguments.
    const arrayQueries = new Set(['forEach', 'filter', 'map', 'some', 'every', 'slice', 'concat']);
    const validArrayUse = (node, type) => {
        const parent = node.parent;
        if (ts.isParenthesizedExpression(parent)) return validArrayUse(parent, type);
        if (classArrayAssignment(parent, type)) return true;
        // A variable takes another array of its own class, or a new empty one.
        if (ts.isBinaryExpression(parent) && parent.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
            ts.isExpressionStatement(parent.parent) && ts.isIdentifier(unparen(parent.left)) &&
            classArrayValue(unparen(parent.left)) === type) {
            const value = unparen(parent.right);
            return isNull(value) || (ts.isArrayLiteralExpression(value) ? arrayLiteralType(value) : classArrayValue(value)) === type;
        }
        if (ts.isReturnStatement(parent)) return returnClassArray(ts.findAncestor(parent, ts.isFunctionLike)) === type;
        if (ts.isConditionalExpression(parent) && parent.condition !== node) return validArrayUse(parent, type);
        if (ts.isVariableDeclaration(parent) && parent.initializer === node) {
            return !parent.type || classArrayType(parent.type) === type;
        }
        if (ts.isForOfStatement(parent) && parent.expression === node) return !parent.awaitModifier;
        // Loose equality treats an unset array and null alike.
        if (ts.isBinaryExpression(parent) && [ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsToken]
            .includes(parent.operatorToken.kind)) return isNull(parent.left === node ? parent.right : parent.left);
        if ((ts.isCallExpression(parent) || ts.isNewExpression(parent)) && parent.arguments?.includes(node)) {
            return classArrayType(parameterAnnotation(parent, parent.arguments.indexOf(node))) === type;
        }
        if (ts.isElementAccessExpression(parent) && parent.expression === node) return !parent.questionDotToken;
        if (ts.isPropertyAccessExpression(parent) && parent.expression === node && !parent.questionDotToken) {
            return parent.name.text === 'length' ||
                (ts.isCallExpression(parent.parent) && parent.parent.expression === parent &&
                    (arrayOperations.has(parent.name.text) || arrayQueries.has(parent.name.text)));
        }
        return contextualArray(node) === type;
    };
    const contextualArray = node => instanceListOf(typed().getContextualType(node));
    const validateNominalArguments = call => {
        for (const [index, argument] of (call.arguments ?? []).entries()) {
            const array = classArrayType(parameterAnnotation(call, index));
            if (array && !ts.isArrayLiteralExpression(unparen(argument)) && classArrayValue(argument) !== array) {
                refuse(argument, 'Pass an Arcade class array with the same nominal element type.');
            }
            const expected = nominalArgumentType(call, index);
            if (expected && !isNull(argument) && !assignable(classValue(argument), expected)) {
                refuse(argument, 'Pass an Arcade class reference of its declared nominal type or null.');
            }
        }
    };
    const staticRefCondition = node => {
        let term = node;
        while (ts.isParenthesizedExpression(term.parent)) term = term.parent;
        if (!classType(staticField(node)?.member?.type)) return false;
        const parent = term.parent;
        return (ts.isIfStatement(parent) && parent.expression === term) ||
            (ts.isPrefixUnaryExpression(parent) && parent.operator === ts.SyntaxKind.ExclamationToken);
    };
    // A reference in a condition tests whether it holds an instance.
    const isReferenceTest = node => {
        const parent = node.parent;
        if (ts.isParenthesizedExpression(parent)) return isReferenceTest(parent);
        if (ts.isIfStatement(parent) || ts.isWhileStatement(parent) || ts.isDoStatement(parent)) return parent.expression === node;
        if (ts.isConditionalExpression(parent) || ts.isForStatement(parent)) return parent.condition === node;
        if (ts.isPrefixUnaryExpression(parent)) return parent.operator === ts.SyntaxKind.ExclamationToken;
        return ts.isBinaryExpression(parent) && isReferenceTest(parent) &&
            [ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken].includes(parent.operatorToken.kind);
    };
    const numericOperators = new Set([ts.SyntaxKind.MinusToken, ts.SyntaxKind.AsteriskToken, ts.SyntaxKind.SlashToken,
        ts.SyntaxKind.PercentToken, ts.SyntaxKind.LessThanToken, ts.SyntaxKind.LessThanEqualsToken,
        ts.SyntaxKind.GreaterThanToken, ts.SyntaxKind.GreaterThanEqualsToken]);
    let assigned = null;
    // Every member name that the program assigns or updates on any object.
    const assignedMembers = () => {
        if (assigned) return assigned;
        assigned = new Set();
        const visit = node => {
            const target = ts.isBinaryExpression(node) && node.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                node.operatorToken.kind <= ts.SyntaxKind.LastAssignment ? node.left :
                (ts.isPrefixUnaryExpression(node) || ts.isPostfixUnaryExpression(node)) &&
                    [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(node.operator) ? node.operand : null;
            if (target && ts.isPropertyAccessExpression(unparen(target))) assigned.add(unparen(target).name.text);
            ts.forEachChild(node, visit);
        };
        visit(input);
        return assigned;
    };
    // An instance of a sprite class is also the sprite that it created.
    const usedAsSprite = (node, cls) => {
        if (!cls.sdkSprite) return false;
        let value = node;
        while (ts.isParenthesizedExpression(value.parent)) value = value.parent;
        const parent = value.parent;
        if (ts.isBinaryExpression(parent) && equals.has(parent.operatorToken.kind)) return true;
        if (ts.isAsExpression(parent) || ts.isTypeAssertionExpression(parent)) return fieldType(parent.type) === 'Sprite';
        if ((ts.isVariableDeclaration(parent) || ts.isParameter(parent) || ts.isPropertyDeclaration(parent)) && parent.type) {
            return fieldType(parent.type) === 'Sprite';
        }
        if ((ts.isCallExpression(parent) || ts.isNewExpression(parent)) && parent.arguments?.includes(value)) {
            const annotation = parameterAnnotation(parent, parent.arguments.indexOf(value));
            if (annotation) return fieldType(annotation) === 'Sprite';
            const contextual = typed().getContextualType(value);
            // The SDK call checks that it takes a sprite here.
            if (!contextual) return true;
        }
        const type = typed().getContextualType(value);
        return Boolean(type && typed().typeToString(typed().getNonNullableType(type)) === 'Sprite');
    };
    const spriteOf = (node, cls, emit) => {
        spriteValues.add(node);
        const value = [emit(qualified(cls.root, 'sdkSprites') + '['), render(node), emit(']')];
        spriteValues.delete(node);
        return value;
    };
    const spriteValues = new Set();
    const testedReferences = new Set();
    const validUse = (node, cls) => {
        const parent = node.parent;
        if (spriteValues.has(node) || staticRefCondition(node) || isReferenceTest(node)) return true;
        if (ts.isExpressionStatement(parent) && (ts.isCallExpression(node) || ts.isNewExpression(node))) return true;
        if (ts.isPropertyAccessExpression(parent) && parent.expression === node) return true;
        if (ts.isParenthesizedExpression(parent)) return validUse(parent, cls);
        if (ts.isArrayLiteralExpression(parent)) return assignable(cls, arrayLiteralType(parent));
        if (ts.isVariableDeclaration(parent) && parent.initializer === node) return !parent.type || assignable(cls, classType(parent.type));
        if ((ts.isPropertyDeclaration(parent) || ts.isParameter(parent)) && parent.initializer === node) {
            return assignable(cls, classType(parent.type));
        }
        if (ts.isBinaryExpression(parent)) {
            const other = parent.left === node ? parent.right : parent.left;
            if (parent.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
                return parent.left === node ? isNull(other) || assignable(classValue(other), cls) :
                    assignable(cls, classValue(other));
            }
            if (parent.operatorToken.kind === ts.SyntaxKind.BarBarToken) return validUse(parent, cls);
            return equals.has(parent.operatorToken.kind) &&
                (isNull(other) || assignable(classValue(other), cls) || assignable(cls, classValue(other)));
        }
        if ((ts.isCallExpression(parent) || ts.isNewExpression(parent)) && parent.arguments?.includes(node)) {
            return assignable(cls, nominalArgumentType(parent, parent.arguments.indexOf(node)));
        }
        if (ts.isReturnStatement(parent)) {
            for (let block = parent.parent; block; block = block.parent) {
                if (ts.isFunctionLike(block)) return assignable(cls, returnClass(block));
            }
        }
        if (ts.isConditionalExpression(parent)) return validUse(parent, cls);
        return assignable(cls, instanceOf(typed().getContextualType(node)));
    };
    function usesThis (node) {
        return node.kind === ts.SyntaxKind.ThisKeyword || ts.forEachChild(node, usesThis);
    }

    function constructorParameterInitializers (cls) {
        const {ctor, fields} = cls;
        const initializers = new Map();
        if (cls.root.family.length > 1 || !ctor ||
                [...fields.values()].some(field => field.initializer && usesThis(field.initializer))) return initializers;
        // Only a straight-line prefix of writes from constructor parameters
        // can establish a field before any code can observe the receiver.
        // The SDK Sprite construction precedes every authored field write.
        // Authored super calls can observe fields, so inherited classes
        // continue to use the existing restrictions.
        const statements = cls.sdkSprite ? ctor.body.statements.slice(1) : ctor.body.statements;
        for (const statement of statements) {
            const assignment = ts.isExpressionStatement(statement) && statement.expression;
            if (!assignment || !ts.isBinaryExpression(assignment) ||
                    assignment.operatorToken.kind !== ts.SyntaxKind.EqualsToken) break;
            const {left, right} = assignment;
            if (!ts.isPropertyAccessExpression(left) || left.questionDotToken ||
                    left.expression.kind !== ts.SyntaxKind.ThisKeyword || !fields.has(left.name.text) ||
                    !ts.isIdentifier(right)) break;
            const parameter = checker.getSymbolAtLocation(right)?.valueDeclaration;
            if (!parameter || !ctor.parameters.includes(parameter)) break;
            if (!cls.sdkSprite || classArrayType(fields.get(left.name.text).type)) {
                initializers.set(left.name.text, parameter);
            }
        }
        return initializers;
    }

    // The fields that a constructor always writes before any other code can reach the instance.
    // A read of one of them, or a call that does not receive the instance, keeps it private.
    function constructorWrites (cls) {
        const writes = new Map();
        const {ctor, fields} = cls;
        if (!ctor || (cls.base && overridden(cls.root)) ||
            [...fields.values()].some(field => field.initializer && usesThis(field.initializer))) return writes;
        const known = node => {
            if (node.kind !== ts.SyntaxKind.ThisKeyword) return !ts.forEachChild(node, child => !known(child));
            const access = node.parent;
            if (!ts.isPropertyAccessExpression(access) || access.questionDotToken) return false;
            const field = fields.get(access.name.text);
            return Boolean(field && (field.initializer || ts.isParameter(field) || writes.has(access.name.text)));
        };
        const first = ctor.body.statements.findIndex(statement => ts.isExpressionStatement(statement) &&
            ts.isCallExpression(statement.expression) && statement.expression.expression.kind === ts.SyntaxKind.SuperKeyword);
        for (const statement of ctor.body.statements.slice(first + 1)) {
            const assignment = ts.isExpressionStatement(statement) && unparen(statement.expression);
            const left = assignment && ts.isBinaryExpression(assignment) &&
                assignment.operatorToken.kind === ts.SyntaxKind.EqualsToken && unparen(assignment.left);
            if (left && ts.isPropertyAccessExpression(left) && left.expression.kind === ts.SyntaxKind.ThisKeyword &&
                    fields.has(left.name.text) && known(assignment.right)) {
                if (!isNull(assignment.right) && !bareUndefined(assignment.right)) writes.set(left.name.text, assignment.right);
            } else if (!known(statement)) break;
        }
        return writes;
    }
    const overridden = root => Boolean(root.overrides);
    const constructorWritesByClass = new Map([...registry.values()].map(cls => [cls, constructorWrites(cls)]));
    const constructorInitializersByClass = new Map([...registry.values()].map(cls =>
        [cls, constructorParameterInitializers(cls)]));
    function observesMissing (node) {
        return bareUndefined(node) || ts.forEachChild(node, observesMissing);
    }
    // Programs that explicitly use undefined keep the missing-value cells.
    // Other constructors with guaranteed writes can use the regular number
    // storage, which participates in fractional value inference.
    if (!observesMissing(input)) {
        for (const [cls, writes] of constructorWritesByClass) {
            for (const key of writes.keys()) if (unsetScalarField(cls.fields.get(key))) constructorScalarFields.add(cls.fields.get(key));
        }
    }

    // The class that first declares a method, and every body that a call on one of its instances can run.
    const methodRoot = (cls, key) => {
        let found = lookup(cls, 'methods', key);
        while (found?.member.overridden) found = lookup(found.member.overridden, 'methods', key);
        return found;
    };
    const bodiesOf = (cls, key) => cls.root.family.filter(member => assignable(member, cls) && member.methods.has(key));
    const dispatched = (cls, key) => bodiesOf(cls, key).some(member => member !== cls);
    // Descendants without their own body run the nearest inherited one.
    function renderDispatch (cls, key, emit, parameters, pub) {
        const method = cls.methods.get(key);
        const result = resultAnnotation(method);
        const names = method.parameters.map(parameter => anchorType(parameter.type) ?
            refuse(parameter, 'Override an Arcade method without a coordinate anchor.') : parameter.name.text);
        const call = owner => (result && result !== ': void' ? 'return ' : '') + qualified(owner, 'method_' + key) + '(' +
            [slot, ...names.slice(0, owner.methods.get(key).parameters.length)].join(', ') + ');';
        const groups = new Map();
        for (const [tag, member] of cls.root.family.entries()) {
            const found = assignable(member, cls) && !isAbstract(member.node) && lookup(member, 'methods', key);
            if (found && constructedClasses.has(member) && found.member.body) groups.set(found.owner, [...groups.get(found.owner) ?? [], tag]);
        }
        const entries = [...groups], tag = qualified(cls.root, 'class') + '[' + slot + ']';
        const last = entries.pop();
        return [emit(pub + 'function ' + cls.local + 'dispatch_' + key + '(' + slot + ': number' + (names.length ? ', ' : '')),
            parameters(method.parameters), emit(')' + result + ' {\n' + entries.map(([owner, tags]) =>
                'if (' + tags.map(value => tag + ' == ' + value).join(' || ') + ') {\n' + call(owner) + '\n' +
                    (result && result !== ': void' ? '' : 'return;\n') + '}\n').join('') +
                (last ? call(last[0]) + '\n' : '') + '}\n')];
    }
    const constructedClasses = new Set();
    let castsSprite = false;
    const findConstructed = node => {
        if ((ts.isAsExpression(node) || ts.isTypeAssertionExpression(node)) && classType(node.type)?.sdkSprite) castsSprite = true;
        if (ts.isNewExpression(node)) constructedClasses.add(registry.get(checker.getSymbolAtLocation(node.expression)));
        ts.forEachChild(node, findConstructed);
    };
    findConstructed(input);
    // An unset reference reads as null here and as undefined in PXT. Only a strict comparison
    // or text can tell them apart.
    const refuseStrictMissing = member => {
        const findStrict = node => {
            if (ts.isBinaryExpression(node) && [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken]
                .includes(node.operatorToken.kind) && [node.left, node.right].some(side => isNull(side) || bareUndefined(side))) {
                refuse(node, `Compare with null loosely when the Arcade reference “${member.name.text}” can be unset.`);
            }
            ts.forEachChild(node, findStrict);
        };
        findStrict(input);
    };
    const renderClass = cls => {
        const {node, fields, methods, setters, ctor, local} = cls;
        const origin = start(node);
        const emit = text => literalPiece(text, origin);
        const pub = cls.namespace ? 'export ' : '';
        const name = key => local + key;
        const inherited = cls.root.family.length > 1;
        const fieldEntries = [...fields];
        const referenceInitializers = constructorInitializersByClass.get(cls);
        const writes = constructorWritesByClass.get(cls);
        const constructorInitializers = new Set(), emptyLists = new Set();
        for (const [key, member] of fieldEntries) {
            if (ts.isPropertyDeclaration(member) && needsConstructorInitializer(member) && !writes.has(key) &&
                    !sameFieldType(member.type, referenceInitializers.get(key)?.type)) {
                if (fieldType(member.type) !== 'string') refuseStrictMissing(member);
                else refuse(member, 'Initialize each Arcade text field in its constructor before observing this.');
            }
            const arrayType = classArrayType(member.type);
            const arrayParameter = referenceInitializers.get(key);
            if (arrayType && (!member.initializer || !ts.isArrayLiteralExpression(member.initializer)) &&
                    (member.initializer || classArrayType(arrayParameter?.type) !== arrayType)) {
                const initial = !member.initializer && !inherited && ctor?.body.statements.find(statement => {
                    const assignment = ts.isExpressionStatement(statement) && statement.expression;
                    const left = assignment && ts.isBinaryExpression(assignment) && assignment.left;
                    return left && ts.isPropertyAccessExpression(left) && !left.questionDotToken &&
                        left.expression.kind === ts.SyntaxKind.ThisKeyword && left.name.text === key &&
                        assignment.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
                        ts.isArrayLiteralExpression(assignment.right) && assignment.right.elements.length === 0;
                });
                // Hoisting an empty list is unobservable before the first use of this.
                if (initial && !ctor.body.statements.slice(0, ctor.body.statements.indexOf(initial)).some(usesThis)) {
                    constructorInitializers.add(initial);
                    emptyLists.add(member);
                } else if (member.initializer && !isNull(member.initializer) && classArrayValue(member.initializer) !== arrayType) {
                    refuse(member, 'Initialize an Arcade class array field with an array of the same nominal element type.');
                }
            }
            const target = classType(member.type);
            if (target && ts.isPropertyDeclaration(member) && !member.initializer && !writes.has(key) &&
                    !assignable(classType(referenceInitializers.get(key)?.type), target)) {
                refuseStrictMissing(member);
            }
            if (target && member.initializer && !isNull(member.initializer) &&
                    !assignable(classValue(member.initializer), target)) {
                refuse(member.initializer, 'Initialize an Arcade class field with its declared nominal type or null.');
            }
        }
        const fieldsInit = [...fieldEntries.filter(([, field]) => ts.isParameter(field)),
            ...fieldEntries.filter(([, field]) => !ts.isParameter(field))].flatMap(([key, member]) => {
            const field = name('field_' + key);
            const store = (target, value) => [emit(target + (inherited ? '[' + slot + '] = ' : '.push(')),
                value, emit(inherited ? ';\n' : ');\n')];
            if (anchorType(member.type)) {
                const values = member.initializer ? anchorValues(member.initializer, emit) : defaultsForAnchor.map(emit);
                return anchorParts.map(([part], index) => store(anchorName(field, part), values[index]));
            }
            if (ts.isParameter(member)) return store(field, render(member.name));
            if (classType(member.type) && (!member.initializer || isNull(member.initializer))) {
                return store(field, emit(nullSlot));
            }
            return store(field, member.initializer ? render(member.initializer) :
                emit(constructorScalarFields.has(member) ? (fieldType(member.type) === 'number' ? '0' : 'false') :
                    unsetScalarField(member) || emptyLists.has(member) ? '[]' :
                        constructorFieldDefaults.get(fieldType(member.type)) ?? 'undefined'));
        });
        const parameters = params => intersperse(params.map(parameter => parameter.questionToken && classType(parameter.type) ?
            instanceParameter(parameter, emit) : parameterProperty(parameter) ?
            renderRange(start(parameter.name), parameter.end, [parameter.name, parameter.type,
                ...(parameter.initializer ? [parameter.initializer] : [])]) : anchorType(parameter.type) ?
            emit(anchorParts.map(([part, type]) => anchorName(parameter.name.text, part) + ': ' + type).join(', ')) :
                render(parameter)), ', ', origin);
        const block = statement => renderRange(start(statement) + 1, statement.end - 1, statement.statements,
            item => constructorInitializers.has(item) ? [] : render(item));
        const [firstKey, firstField] = fields.entries().next().value ?? [];
        const first = name('field_' + firstKey);
        const firstStorage = cls.sdkSprite ? qualified(cls.root, 'sdkSprites') :
            anchorType(firstField?.type) ? anchorName(first, 'Sprite') : first;
        const slots = inherited && cls === cls.root ? cls.family : inherited ? [] : [cls];
        const storage = slots.flatMap(owner => [...owner.fields].flatMap(([key, member]) => {
            const field = owner.local + 'field_' + key;
            return (anchorType(member.type) ? anchorParts.map(([part, type]) => [anchorName(field, part), type]) :
                [[field, unsetScalarField(member) ? fieldType(member.type) + '[]' : fieldStorageType(instanceType(member))]]).map(([fieldName, type]) =>
                emit(pub + 'const ' + fieldName + ': ' + type + '[] = [];\n'));
        }));
        if (ctor && ts.forEachChild(ctor.body, function hasReturn (node) {
            return ts.isReturnStatement(node) || ts.forEachChild(node, hasReturn);
        })) refuse(ctor, 'Use an Arcade scalar constructor without an explicit return.');
        const parts = [...storage, ...[...cls.staticFields].map(([key, member]) => {
            const type = fieldStorageType(instanceType(member));
            const unset = !member.initializer && !classType(member.type);
            if (unset && constructorFieldDefaults.get(type) === 'null') refuseStrictMissing(member);
            return [emit(pub + 'let ' + name('static_' + key) + ': ' + type), classType(member.type) ? emit(' = ' + nullSlot) :
                member.initializer ? [emit(' = '), render(member.initializer)] :
                    constructorFieldDefaults.get(type) === 'null' ? emit(' = null') : [], emit(';\n')];
        })];
        // A constructor that no expression calls cannot run, so it needs no native form.
        const constructed = cls.root.family.some(member => constructedClasses.has(member));
        const list = name('sdkSprites');
        if (cls.sdkSprite && cls === cls.root) parts.push(emit(pub + 'const ' + list + ': Sprite[] = [];\n'));
        if (cls.sdkSprite && cls === cls.root && castsSprite) parts.push(emit(pub + 'function ' + name('slotOf') + '(' + slot + 'Sprite: Sprite): number {\nfor (let ' +
            slot + ' = 0; ' + slot + ' < ' + list + '.length; ' + slot + '++) {\nif (' + list + '[' + slot + '] == ' + slot + 'Sprite) return ' + slot + ';\n}\nreturn ' + nullSlot + ';\n}\n'));
        if (cls.root.overrides && cls === cls.root) parts.push(emit(pub + 'const ' + name('class') + ': number[] = [];\n'));
        // ExtendableSprite adds the sprite and runs its creation handlers as sprites.create does.
        const sdkSprite = (base, position) => {
            const extendable = cls.sdkSprite !== 'Sprite';
            if (base.arguments.length < 1 || base.arguments.length > (extendable ? 2 : 1) || base.arguments.some(usesThis)) {
                refuse(base, 'Start the Arcade SDK Sprite constructor with super(image).');
            }
            return [literalPiece((extendable ? 'sprites.create' : 'bwAotClassConstructSdkSprite') + '(', position),
                intersperse(base.arguments.map(argument => render(argument)), ', ', position), literalPiece(')', position)];
        };
        const inheritedParameters = () => emit(cls.sdkSprite === 'Sprite' ? slot + 'Image: Image' : slot + 'Image: Image, ' + slot + 'Kind: number');
        const inheritedConstruction = () => emit(cls.sdkSprite === 'Sprite' ? 'bwAotClassConstructSdkSprite(' + slot + 'Image)' :
            'sprites.create(' + slot + 'Image, ' + slot + 'Kind)');
        if (constructed && cls.sdkSprite && !inherited) {
            const statement = ctor?.body.statements[0];
            const base = statement && ts.isExpressionStatement(statement) && statement.expression;
            if (ctor && (!base || !ts.isCallExpression(base) || base.expression.kind !== ts.SyntaxKind.SuperKeyword)) {
                refuse(ctor, 'Start the Arcade SDK Sprite constructor with super(image).');
            }
            const localSprite = name('sdkSprite');
            parts.push(emit(pub + 'function ' + name('create') + '('), ctor ? parameters(ctor.parameters) : inheritedParameters(),
                emit('): number {\n'), literalPiece('const ' + localSprite + ' = ', start(statement ?? node)),
                ctor ? sdkSprite(base, start(statement)) : inheritedConstruction(), emit(';\nconst ' + slot + ' = ' + list + '.length;\n' +
                list + '.push(' + localSprite + ');\n'), fieldsInit,
                ctor ? renderRange(statement.end, ctor.body.end - 1, ctor.body.statements.slice(1)) : [],
                emit('\nreturn ' + slot + ';\n}\n'));
        } else if (constructed && !inherited) {
            parts.push(emit(pub + 'function ' + name('create') + '('), parameters(ctor?.parameters ?? []),
                emit('): number {\nconst ' + slot + ' = ' + firstStorage + '.length;\n'), fieldsInit,
                ctor ? block(ctor.body) : [], emit('\nreturn ' + slot + ';\n}\n'));
        } else if (constructed) {
            let parent = cls.base;
            while (parent?.base && !parent.ctor) parent = parent.base;
            const params = ctor?.parameters ?? parent?.ctor?.parameters ?? [];
            const argumentsList = params.map(parameter => ', ' + parameter.name.text).join('');
            const body = ctor?.body;
            const superStatements = body?.statements.filter(statement => ts.isExpressionStatement(statement) &&
                ts.isCallExpression(statement.expression) &&
                statement.expression.expression.kind === ts.SyntaxKind.SuperKeyword) ?? [];
            const sdkRoot = cls.sdkSprite && cls === cls.root;
            const sdkInherited = cls.sdkSprite && !ctor && !parent?.ctor;
            if ((cls.base || sdkRoot) && ctor && superStatements.length !== 1) {
                refuse(ctor, 'Use one direct super call in an Arcade derived constructor.');
            }
            const superStatement = superStatements[0];
            const superIndex = superStatement ? body.statements.indexOf(superStatement) : 0;
            if (superIndex && fields.size) {
                refuse(superStatement, 'Start with super when declaring initialized fields in an Arcade derived class.');
            }
            const superCall = superStatement?.expression;
            if (superCall && !sdkRoot) validateNominalArguments(superCall);
            if (superCall && [...body.statements.slice(0, superIndex), ...superCall.arguments].some(function usesThis (node) {
                return node.kind === ts.SyntaxKind.ThisKeyword || ts.forEachChild(node, usesThis);
            })) refuse(superStatement, 'Access an Arcade derived instance after the super call.');

            const passed = sdkInherited ? ', ' + slot + 'Image' + (cls.sdkSprite === 'Sprite' ? '' : ', ' + slot + 'Kind') : argumentsList;
            if (cls === cls.root) {
                const defaults = {number: '0', boolean: 'false', string: '""'};
                parts.push(emit(pub + 'function ' + name('allocate') + '(' + (cls.overrides ? slot + 'Class: number' : '') + '): number {\nconst ' + slot + ' = ' +
                    firstStorage + '.length;\n' + (sdkRoot ? list + '.push(null);\n' : '') + (cls.overrides ? name('class') + '.push(' + slot + 'Class);\n' : '')),
                slots.flatMap(owner => [...owner.fields].flatMap(([key, member]) => {
                    const field = owner.local + 'field_' + key;
                    if (anchorType(member.type)) return anchorParts.map(([part, , initial]) =>
                        emit(anchorName(field, part) + '.push(' + initial + ');\n'));
                    return emit(field + '.push(' + (unsetScalarField(member) ? '[]' : classType(member.type) ?
                        nullSlot : defaults[fieldType(instanceType(member))] ?? 'null') + ');\n');
                })),
                emit('return ' + slot + ';\n}\n'));
            }
            parts.push(emit(pub + 'function ' + name('init') + '(' + slot + ': number' +
                (params.length || sdkInherited ? ', ' : '')), sdkInherited ? inheritedParameters() : parameters(params), emit('): void {\n'));
            if (cls.base) {
                if (superCall) parts.push(renderRange(start(body) + 1, start(superStatement), body.statements.slice(0, superIndex)));
                parts.push(emit(qualified(cls.base, 'init') + '(' + slot),
                    superCall ? superCall.arguments.flatMap(argument => [emit(', '), render(argument)]) :
                        emit(passed), emit(');\n'));
            } else if (sdkRoot) {
                if (superCall) parts.push(renderRange(start(body) + 1, start(superStatement), body.statements.slice(0, superIndex)));
                parts.push(emit(list + '[' + slot + '] = '), superCall ? sdkSprite(superCall, start(superStatement)) : inheritedConstruction(), emit(';\n'));
            }
            parts.push(fieldsInit, body ? superCall ?
                renderRange(superStatement.end, body.end - 1, body.statements.slice(superIndex + 1)) : block(body) : [],
            emit('}\n'));
            if (!isAbstract(node)) parts.push(emit(pub + 'function ' + name('create') + '('), sdkInherited ? inheritedParameters() : parameters(params),
                emit('): number {\nconst ' + slot + ' = ' + qualified(cls.root, 'allocate') + '(' +
                    (cls.root.overrides ? cls.root.family.indexOf(cls) : '') + ');\n' +
                name('init') + '(' + slot + passed + ');\nreturn ' + slot + ';\n}\n'));
        }
        for (const [key, method] of methods) {
            if (method.body && dispatched(cls, key)) parts.push(renderDispatch(cls, key, emit, parameters, pub));
            if (!method.body) continue;
            parts.push(emit(pub + 'function ' + name('method_' + key) + '(' + slot + ': number' +
                (method.parameters.length ? ', ' : '')), parameters(method.parameters), emit(')' +
                resultAnnotation(method) +
                ' {'), block(method.body), emit('}\n'));
        }
        for (const [key, method] of cls.staticMethods) {
            parts.push(emit(pub + 'function ' + name('static_method_' + key) + '('),
                parameters(method.parameters), emit(')' + resultAnnotation(method) + ' {'), block(method.body), emit('}\n'));
        }
        for (const [key, {member, field}] of cls.getters) {
            if (field) continue;
            parts.push(emit(pub + 'function ' + name('get_' + key) + '(' + slot + ': number)' + resultAnnotation(member) + ' {'),
                block(member.body), emit('}\n'));
        }
        for (const [key, setter] of setters) {
            parts.push(emit(pub + 'function ' + name('set_' + key) + '(' + slot + ': number, '),
                parameters(setter.parameters), emit('): void {'), block(setter.body), emit('}\n'));
        }
        return join(parts);
    };
    function instanceParameter (parameter, emit) {
        refuseStrictMissing(parameter);
        return join([render(parameter.name), emit(': number = ' + nullSlot)]);
    }
    const updatedProperties = new Set();
    let usesFieldUpdate = false, usesArrayReverse = false, usesArrayRemoveAt = false, usesArrayRemoveElement = false, usesArrayInsertAt = false, usesMissingBooleanRead = false;
    function missingScalarCell (node, emit) {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        if (!ts.isPropertyAccessExpression(node) || node.questionDotToken) return null;
        const receiver = node.expression;
        const cls = receiver.kind === ts.SyntaxKind.ThisKeyword ? ownerOf(receiver) : classValue(receiver);
        const field = lookup(cls, 'fields', node.name.text);
        if (!unsetScalarField(field?.member)) return null;
        return [emit(qualified(field.owner, 'field_' + node.name.text) + '['), render(receiver), emit(']')];
    }

    function bareUndefined (node) {
        while (ts.isParenthesizedExpression(node)) node = node.expression;
        return ts.isIdentifier(node) && node.text === 'undefined' && !checker.getSymbolAtLocation(node)?.valueDeclaration;
    }

    function render (node) {
        const origin = start(node);
        const emit = text => literalPiece(text, origin);
        if (ts.isIdentifier(node) && namespaceNames.has(node.text)) {
            const declaration = checker.getSymbolAtLocation(node)?.valueDeclaration;
            // Keep generated namespace calls distinct from the parameter that
            // receives the lowered class slot.
            if (declaration && ts.isParameter(declaration) && ts.isFunctionDeclaration(declaration.parent) && classType(declaration.type)) {
                return [emit(prefix + 'Parameter' + start(declaration.name))];
            }
        }
        if (node.kind === ts.SyntaxKind.NullKeyword) {
            let argument = node;
            while (ts.isParenthesizedExpression(argument.parent)) argument = argument.parent;
            const call = argument.parent;
            if (ts.isArrayLiteralExpression(call) && arrayLiteralType(call)) return [emit(nullSlot)];
            if ((ts.isCallExpression(call) || ts.isNewExpression(call)) && call.arguments?.includes(argument) &&
                    nominalArgumentType(call, call.arguments.indexOf(argument))) return [emit(nullSlot)];
        }
        if (ts.isCallExpression(node) || ts.isNewExpression(node)) validateNominalArguments(node);
        if (ts.isArrayLiteralExpression(node)) {
            const itemType = arrayLiteralType(node);
            if (itemType) for (const item of node.elements) {
                if (!isNull(item) && !assignable(classValue(item), itemType)) {
                    refuse(item, 'Use an instance of the Arcade array element class or null.');
                }
            }
        }
        if (omittedExports.has(node)) return [];
        if (ts.isFunctionDeclaration(node) && node.body && !node.type &&
                (returnClass(node) || returnClassArray(node) || inferredFieldResult(node, 'number'))) {
            const children = [];
            ts.forEachChild(node, child => { if (child !== node.body) children.push(child); });
            return join([renderRange(origin, start(node.body), children), emit(resultAnnotation(node) + ' '), render(node.body)]);
        }
        if (ts.isTypeNode(node) && /^number(?:\[\])+$/.test(fieldType(node))) {
            const parent = node.parent;
            if (classArrayType(node) && (!(ts.isVariableDeclaration(parent) || ts.isParameter(parent) ||
                    ts.isFunctionDeclaration(parent)) || parent.type !== node)) {
                refuse(node, 'Use an Arcade class array type on a field, binding, parameter or result.');
            }
            return [emit(fieldType(node))];
        }
        if (ts.isInterfaceDeclaration(node) && anchorDeclarations.has(node)) return [];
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
        if (ts.isParameter(node) && node.questionToken && classType(node.type)) return instanceParameter(node, emit);
        if (ts.isVariableDeclaration(node) || ts.isParameter(node)) {
            const arrayType = classArrayType(node.type);
            if (arrayType && (!node.initializer ? ts.isVariableDeclaration(node) && !(node.parent.flags & ts.NodeFlags.Let) :
                !ts.isArrayLiteralExpression(unparen(node.initializer)) && classArrayValue(node.initializer) !== arrayType)) {
                refuse(node, 'Initialize an Arcade class array with a literal or an alias of the same element class.');
            }
            if (!node.type && node.initializer && ts.isArrayLiteralExpression(unparen(node.initializer)) && arrayLiteralType(unparen(node.initializer))) {
                return join([render(node.name), emit(': number[] = '), render(node.initializer)]);
            }
            const declared = node.type && classType(node.type);
            if (declared && ((node.initializer && !(ts.isVariableDeclaration(node) && isNull(node.initializer)) && !assignable(classValue(node.initializer), declared)) ||
                    (!node.initializer && ts.isVariableDeclaration(node) && iterationClass(node) !== declared &&
                        !(plainName(node.name) && node.parent.flags & ts.NodeFlags.Let && ts.isVariableStatement(node.parent.parent))))) {
                refuse(node, 'Initialize an Arcade class reference with an instance of its declared class.');
            }
            if (declared && !node.initializer && ts.isVariableDeclaration(node) && iterationClass(node) !== declared) {
                refuseStrictMissing(node);
                return join([render(node.name), emit(': number = ' + nullSlot)]);
            }
        }
        if (ts.isVariableDeclaration(node.parent) && node.parent.initializer === node && isNull(node) &&
                node.parent.type && classType(node.parent.type)) return [emit(nullSlot)];
        if (ts.isReturnStatement(node)) {
            for (let block = node.parent; block; block = block.parent) {
                if (!ts.isFunctionLike(block)) continue;
                const declared = returnClass(block);
                if (declared && node.expression && isNull(node.expression)) return [emit('return ' + nullSlot + ';')];
                if (declared && (!node.expression || !assignable(classValue(node.expression), declared))) {
                    refuse(node, 'Return an instance of the declared Arcade class or null.');
                }
                break;
            }
        }
        if (ts.isNewExpression(node)) {
            const cls = registry.get(checker.getSymbolAtLocation(node.expression));
            if (cls) {
                if (privateConstructor(cls.ctor) && ownerOf(node) !== cls) {
                    refuse(node, 'Construct an Arcade class with a private constructor from within that class.');
                }
                if (!node.typeArguments?.length && !validUse(node, cls) && usedAsSprite(node, cls)) return join(spriteOf(node, cls, emit));
                if (node.typeArguments?.length || !validUse(node, cls)) refuse(node, 'Store or pass an Arcade class instance as a typed reference.');
                return join([emit(qualified(cls, 'create') + '('),
                    intersperse((node.arguments ?? []).map(render), ', ', origin), emit(')')]);
            }
        }
        if (ts.isBinaryExpression(node)) {
            const {left, operatorToken, right} = node;
            // An instance or its replacement. A null slot is not zero, so choose by slot.
            if (operatorToken.kind === ts.SyntaxKind.BarBarToken && !isReferenceTest(node) && classValue(left)) {
                const stable = value => {
                    value = unparen(value);
                    return ts.isIdentifier(value) || value.kind === ts.SyntaxKind.ThisKeyword ||
                        ts.isPropertyAccessExpression(value) && !value.questionDotToken && stable(value.expression) &&
                            !classValue(value.expression)?.getters.has(value.name.text);
                };
                if (!stable(left) || !isNull(right) && !classValue(right)) {
                    refuse(node, 'Choose between Arcade class instances from a stable reference.');
                }
                return join([emit('('), render(left), emit(' != ' + nullSlot + ' ? '), render(left), emit(' : '),
                    isNull(right) ? emit(nullSlot) : render(right), emit(')')]);
            }
            if (equals.has(operatorToken.kind)) {
                const candidate = bareUndefined(left) ? right : bareUndefined(right) ? left : null;
                const cell = candidate && missingScalarCell(candidate, emit);
                if (cell) return join([emit('('), cell, emit('.length ' + operatorToken.getText(input) + ' 0)')]);
            }
            const target = classValue(left);
            if (target && operatorToken.kind === ts.SyntaxKind.EqualsToken && !isNull(right) &&
                    !assignable(classValue(right), target)) {
                refuse(right, 'Assign an Arcade class reference of its declared nominal type or null.');
            }
            if ((target && isNull(right) && (operatorToken.kind === ts.SyntaxKind.EqualsToken || equals.has(operatorToken.kind))) ||
                    (classValue(right) && isNull(left) && equals.has(operatorToken.kind))) {
                return join([isNull(left) ? emit(nullSlot) : render(left), emit(' ' + operatorToken.getText(input) + ' '),
                    isNull(right) ? emit(nullSlot) : render(right)]);
            }
        }
        if (ts.isExpressionStatement(node) && ts.isCallExpression(node.expression) &&
                ts.isPropertyAccessExpression(node.expression.expression) &&
                node.expression.expression.name.text === 'forEach' && classArrayValue(node.expression.expression.expression)) {
            return render(node.expression);
        }
        if (ts.isExpressionStatement(node) && ts.isBinaryExpression(node.expression)) {
            const {operatorToken, right} = node.expression;
            let left = node.expression.left;
            while (ts.isParenthesizedExpression(left)) left = left.expression;
            if (ts.isPropertyAccessExpression(left)) {
                const receiver = left.expression;
                const receiverIsThis = receiver.kind === ts.SyntaxKind.ThisKeyword;
                const cls = receiverIsThis ? ownerOf(receiver) : classValue(receiver);
                const member = lookup(cls, 'fields', left.name.text);
                const setter = lookup(cls, 'setters', left.name.text);
                const simpleAssignment = operatorToken.kind === ts.SyntaxKind.EqualsToken;
                if (simpleAssignment && unsetScalarField(member?.member) && !left.questionDotToken) {
                    return join([missingScalarCell(left, emit), emit(' = ['),
                        bareUndefined(right) ? [] : render(right), emit('];')]);
                }
                if (member && anchorType(member.member.type) && simpleAssignment && !left.questionDotToken) {
                    const field = qualified(member.owner, 'field_' + left.name.text);
                    const target = prefix + 'AnchorTarget' + origin;
                    const source = anchorAccess(right);
                    const sourceIndex = source?.receiver ? prefix + 'AnchorSource' + origin : null;
                    const values = anchorValues(right, emit, sourceIndex);
                    const locals = anchorParts.map(([part]) => prefix + 'Anchor' + part + origin);
                    return join([emit('{ const ' + target + ' = '), render(receiver), emit('; '),
                        ...(sourceIndex ? [emit('const ' + sourceIndex + ' = '), render(source.receiver), emit('; ')] : []),
                        ...locals.slice(1).map((local, index) => [emit('const ' + local + ' = '), values[index + 1], emit('; ')]),
                        ...anchorParts.map(([part], index) => [emit(anchorName(field, part) + '[' + target + '] = '),
                            index === 0 ? values[index] : emit(locals[index]), emit('; ')]), emit('}')]);
                }
                if (setter && simpleAssignment && !left.questionDotToken) {
                    const type = setter.member.parameters[0].type;
                    const array = classArrayType(type);
                    if (array && !isNull(right) && !classArrayAssignment(node.expression, array)) {
                        refuse(right, 'Assign an Arcade class array with the same nominal element type.');
                    }
                    const target = classType(type);
                    const empty = target && isNull(right);
                    if (target && !empty && !assignable(classValue(right), target)) {
                        refuse(right, 'Assign an Arcade class reference of its declared nominal type or null.');
                    }
                    return join([emit(qualified(setter.owner, 'set_' + left.name.text) + '('), render(receiver),
                        emit(', '), empty ? emit(nullSlot) : render(right), emit(');')]);
                }
                const operator = operatorToken.getText(input);
                if (setter && ['+=', '-=', '*=', '/=', '%='].includes(operator) && !left.questionDotToken) {
                    if (!receiverIsThis && !ts.isIdentifier(receiver)) {
                        refuse(receiver, 'Use a stable Arcade class reference in a compound property assignment.');
                    }
                    updatedProperties.add(left);
                    return join([emit(qualified(setter.owner, 'set_' + left.name.text) + '('), render(receiver), emit(', '),
                        render(left), emit(' ' + operator.slice(0, -1) + ' ('), render(right), emit('));')]);
                }
                const createsSprite = ts.isCallExpression(right) && right.expression.getText(input) === 'sprites.create';
                if (fieldType(member?.member.type) === 'Sprite' && simpleAssignment && createsSprite) {
                    if (!receiverIsThis && !ts.isIdentifier(receiver)) {
                        refuse(node, 'Create a Sprite field value in a standalone assignment to a stable class reference.');
                    }
                    const local = prefix + 'CreatedSprite' + origin;
                    const target = prefix + 'SpriteOwner' + origin;
                    const backing = qualified(member.owner, 'field_' + left.name.text);
                    return join([emit('{ const ' + target + ' = '), render(receiver), emit('; const ' + local + ' = '),
                        render(right), emit('; ' + backing + '[' + target + '] = ' + local + '; }')]);
                }
            }
        }
        if (ts.isPostfixUnaryExpression(node) || ts.isPrefixUnaryExpression(node) &&
                [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(node.operator)) {
            const target = unparen(node.operand);
            const cls = ts.isPropertyAccessExpression(target) && !target.questionDotToken && classValue(target.expression);
            const setter = lookup(cls, 'setters', target.name?.text);
            const field = lookup(cls, 'fields', target.name?.text);
            const stands = ts.isExpressionStatement(node.parent) || ts.isForStatement(node.parent) && node.parent.incrementor === node;
            const sign = node.operator === ts.SyntaxKind.PlusPlusToken ? '1' : '-1';
            if (setter) {
                if (!stands || target.expression.kind !== ts.SyntaxKind.ThisKeyword && !ts.isIdentifier(target.expression)) {
                    refuse(node, 'Update an Arcade class property of a stable reference in a standalone statement.');
                }
                updatedProperties.add(target);
                return join([emit(qualified(setter.owner, 'set_' + target.name.text) + '('), render(target.expression), emit(', '),
                    render(target), emit(' + ' + sign + ')')]);
            }
            if (field && !stands && !unsetScalarField(field.member) && fieldType(instanceType(field.member)) === 'number') {
                usesFieldUpdate = true;
                return join([emit('(' + prefix + 'Update('), emit(qualified(field.owner, 'field_' + target.name.text) + ', '),
                    render(target.expression), emit(', ' + sign + ')' + (ts.isPostfixUnaryExpression(node) ? ' - ' + sign.replace('-1', '(-1)') : '') + ')')]);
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
        const array = (ts.isIdentifier(node) || ts.isPropertyAccessExpression(node) || ts.isCallExpression(node)) &&
            !ts.isDeclarationName(node) && classArrayValue(node);
        if (array && !validArrayUse(node, array)) refuse(node, 'Keep an Arcade class array in a typed binding or supported array operation.');
        const instance = (ts.isIdentifier(node) || ts.isPropertyAccessExpression(node) || ts.isCallExpression(node) ||
            ts.isElementAccessExpression(node) || ts.isConditionalExpression(node)) && !ts.isDeclarationName(node) && classValue(node);
        if (instance && !validUse(node, instance)) {
            if (usedAsSprite(node, instance)) return join(spriteOf(node, instance, emit));
            refuse(node, 'Keep an Arcade scalar class instance in a typed reference.');
        }
        if (instance && !staticRefCondition(node) && isReferenceTest(node) && !testedReferences.has(node)) {
            testedReferences.add(node);
            const test = join([emit('('), render(node), emit(' != ' + nullSlot + ')')]);
            testedReferences.delete(node);
            return test;
        }
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
            const receiver = node.expression.expression;
            const owner = staticReceiver(receiver);
            if (owner) {
                const method = lookup(owner, 'staticMethods', node.expression.name.text);
                if (!method || node.questionDotToken || node.expression.questionDotToken || node.typeArguments?.length) {
                    refuse(node, 'Call a declared Arcade static class method directly.');
                }
                return join([emit(qualified(method.owner, 'static_method_' + method.member.name.text) + '('),
                    intersperse(node.arguments.flatMap((argument, index) => anchorType(method.member.parameters[index]?.type) ?
                        anchorValues(argument, emit) : [render(argument)]), ', ', origin), emit(')')]);
            }
            const arrayType = classArrayValue(receiver);
            if (arrayType) {
                const operation = node.expression.name.text;
                if (operation === 'forEach') {
                    const [callback] = node.arguments;
                    if (!callback || !(ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) || callback.modifiers?.length ||
                            callback.asteriskToken || callback.name || callback.typeParameters?.length || !ts.isBlock(callback.body) ||
                            node.questionDotToken || node.expression.questionDotToken || node.arguments.length !== 1 ||
                            !ts.isExpressionStatement(node.parent) || callback.parameters.length < 1 || callback.parameters.length > 2 ||
                            callback.parameters.some((parameter, index) => !plainName(parameter.name) || parameter.dotDotDotToken ||
                                parameter.questionToken || parameter.initializer || parameter.modifiers?.length ||
                                (index ? parameter.type && fieldType(parameter.type) !== 'number' : classType(parameter.type) !== arrayType))) {
                        refuse(node, 'Use a standalone synchronous class-array forEach callback with an explicitly typed class element and optional numeric index.');
                    }
                    const validateBody = part => {
                        if (ts.isReturnStatement(part) || ts.isBreakOrContinueStatement(part) || ts.isFunctionLike(part)) {
                            refuse(part, 'Use a class-array callback block without nested functions, break, continue, or return.');
                        }
                        ts.forEachChild(part, validateBody);
                    };
                    validateBody(callback.body);
                    const source = prefix + 'EachSource' + origin;
                    const count = prefix + 'EachLength' + origin;
                    const index = prefix + 'EachIndex' + origin;
                    const [item, iteration] = callback.parameters;
                    return join([emit('{ const ' + source + ' = '), render(receiver), emit('; const ' + count + ' = ' +
                        source + '.length; for (let ' + index + ' = 0; ' + index + ' < ' + count + '; ' + index +
                        '++) { let ' + item.name.text + ': number = ' + source + '[' + index + ']; '),
                        ...(iteration ? [emit('let ' + iteration.name.text + ': number = ' + index + '; ')] : []),
                        render(callback.body), emit(' } }')]);
                }
                const stands = ts.isExpressionStatement(node.parent);
                if (node.questionDotToken || node.expression.questionDotToken || !arrayQueries.has(operation) &&
                        (node.arguments.length !== arrayOperations.get(operation) ||
                            !stands && ['push', 'unshift', 'insertAt', 'reverse'].includes(operation))) {
                    refuse(node, 'Use a supported Arcade class array mutation as a standalone statement.');
                }
                if (!stands && ['removeAt', 'pop', 'shift'].includes(operation)) {
                    usesArrayRemoveAt = true;
                    return join([emit(prefix + 'RemoveAt('), render(receiver), emit(', '),
                        operation === 'removeAt' ? render(node.arguments[0]) :
                            operation === 'shift' ? emit('0') : [render(receiver), emit('.length - 1')], emit(')')]);
                }
                if (operation === 'removeElement') {
                    usesArrayRemoveElement = true;
                    return join([emit(prefix + 'RemoveElement('), render(receiver), emit(', '), render(node.arguments[0]), emit(')')]);
                }
                if (operation === 'insertAt' || operation === 'unshift') {
                    usesArrayInsertAt = true;
                    const [index, item] = operation === 'insertAt' ? node.arguments : [null, node.arguments[0]];
                    return join([emit(prefix + 'InsertAt('), render(receiver), emit(', '),
                        index ? render(index) : emit('0'), emit(', '), render(item), emit(')')]);
                }
                if (operation === 'reverse') {
                    usesArrayReverse = true;
                    return join([emit(prefix + 'Reverse('), render(receiver), emit(')')]);
                }
            }
            const isSuper = receiver.kind === ts.SyntaxKind.SuperKeyword;
            const cls = isSuper ? ownerOf(receiver)?.base :
                receiver.kind === ts.SyntaxKind.ThisKeyword ? ownerOf(receiver) : classValue(receiver);
            if (cls) {
                const method = lookup(cls, 'methods', node.expression.name.text);
                if (method && isSuper && !method.member.body) refuse(node, 'Call an inherited Arcade method that has a body.');
                if (!method && cls.sdkSprite && sdkSpriteMethods.has(node.expression.name.text) && !isSuper &&
                        !node.questionDotToken && !node.expression.questionDotToken && !node.typeArguments?.length) {
                    return join([render(node.expression), emit('('),
                        intersperse(node.arguments.map(argument => render(argument)), ', ', origin), emit(')')]);
                }
                if (!method || node.questionDotToken || node.expression.questionDotToken || node.typeArguments?.length) {
                    refuse(node, 'Call a declared Arcade scalar class method directly.');
                }
                if (privateField(method.member) && ownerOf(node) !== method.owner) {
                    refuse(node, 'Call an Arcade private method from its declaring class.');
                }
                const key = method.member.name.text;
                // The pinned compiler stops at a call that resolves to a declaration without a body.
                if (!method.member.body) refuse(node, `Call Arcade method “${key}” through a class that gives it a body.`);
                const dynamic = !isSuper && dispatched(cls, key);
                const target = dynamic && !cls.methods.has(key) ? methodRoot(cls, key).owner : method.owner;
                return join([emit(qualified(target, (dynamic ? 'dispatch_' : 'method_') + key) + '('), isSuper ? emit(slot) : render(receiver),
                    ...node.arguments.flatMap((argument, index) => (anchorType(method.member.parameters[index]?.type) ?
                        anchorValues(argument, emit) : [render(argument)]).flatMap(value => [emit(', '), value])), emit(')')]);
            }
        }
        if ((ts.isAsExpression(node) || ts.isTypeAssertionExpression(node)) && classType(node.type)) {
            const target = classType(node.type), value = unparen(node.expression), cls = classValue(value);
            if (cls && (assignable(cls, target) || assignable(target, cls))) {
                spriteValues.add(value);
                const same = render(node.expression);
                spriteValues.delete(value);
                return same;
            }
            if (cls || !target.sdkSprite) refuse(node, 'Convert an Arcade value to its own class.');
            return join([emit(qualified(target.root, 'slotOf') + '('), render(node.expression), emit(')')]);
        }
        if (ts.isPropertyAccessExpression(node)) {
            const receiver = node.expression;
            const owner = staticReceiver(receiver);
            if (owner) {
                const field = staticField(node);
                if (!field || node.questionDotToken) refuse(node, 'Access a declared Arcade static field directly.');
                if (staticVisibility(field.member, [ts.SyntaxKind.PrivateKeyword]) && !staticVisibility(field.member, []) &&
                        ownerOf(node) !== field.owner) refuse(node, 'Access an Arcade private field from its declaring class.');
                if (protectedStatic(field.member)) {
                    const caller = ownerOf(node);
                    if (!assignable(caller, field.owner)) refuse(node, 'Access an Arcade protected static field from its declaring class or a descendant.');
                }
                const value = qualified(field.owner, 'static_' + node.name.text);
                return [emit(staticRefCondition(node) ? '(' + value + ' != ' + nullSlot + ')' : value)];
            }
            const anchor = anchorAccess(receiver);
            if (anchor) {
                let access = node;
                while (ts.isParenthesizedExpression(access.parent)) access = access.parent;
                const parent = access.parent;
                if (!['x', 'y'].includes(node.name.text) || node.questionDotToken ||
                        (ts.isBinaryExpression(parent) && parent.left === access &&
                            parent.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                            parent.operatorToken.kind <= ts.SyntaxKind.LastAssignment) ||
                        ts.isPostfixUnaryExpression(parent) || ts.isPrefixUnaryExpression(parent) &&
                            [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(parent.operator)) {
                    refuse(node, 'Read x or y from an Arcade coordinate anchor.');
                }
                const [sprite, point, x, y] = anchorValues(receiver, emit);
                return join([emit('('), point, emit(' ? '), node.name.text === 'x' ? x : y,
                    emit(' : '), sprite, emit('.' + node.name.text + ')')]);
            }
            const cls = receiver.kind === ts.SyntaxKind.ThisKeyword ? ownerOf(receiver) : classValue(receiver);
            if (cls) {
                const getter = lookup(cls, 'getters', node.name.text);
                const fieldName = getter?.member.field ?? node.name.text;
                const field = lookup(getter?.owner ?? cls, 'fields', fieldName);
                if (!field && cls.sdkSprite && !node.questionDotToken &&
                        (sdkSpriteProperties.has(node.name.text) || sdkSpriteMethods.has(node.name.text) &&
                            ts.isCallExpression(node.parent) && node.parent.expression === node)) {
                    return join([emit(qualified(cls.root, 'sdkSprites') + '['), render(receiver), emit('].' + node.name.text)]);
                }
                if ((!field && !getter) || node.questionDotToken) {
                    refuse(node, 'Read a declared class field or getter, or call a method directly.');
                }
                if (getter) {
                    let access = node;
                    while (ts.isParenthesizedExpression(access.parent)) access = access.parent;
                    const parent = access.parent;
                    const assignment = ts.isBinaryExpression(parent) && parent.left === access &&
                        parent.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
                        parent.operatorToken.kind <= ts.SyntaxKind.LastAssignment;
                    const update = (ts.isPrefixUnaryExpression(parent) || ts.isPostfixUnaryExpression(parent)) &&
                        [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(parent.operator);
                    if ((assignment || update) && !updatedProperties.has(node)) {
                        if (lookup(cls, 'setters', node.name.text)) refuse(node, 'Call an Arcade class setter with a standalone = assignment.');
                        refuse(node, 'Read an Arcade class getter without assigning it.');
                    }
                }
                if (getter && !getter.member.field) {
                    return join([emit(qualified(getter.owner, 'get_' + node.name.text) + '('), render(receiver), emit(')')]);
                }
                if (unsetScalarField(field.member)) {
                    let access = node;
                    while (ts.isParenthesizedExpression(access.parent)) access = access.parent;
                    const parent = access.parent;
                    if (ts.isBinaryExpression(parent) && parent.left === access &&
                            parent.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
                        refuse(node, 'Assign an initially unset Arcade scalar field as a standalone statement.');
                    }
                }
                const cell = [emit(qualified(field.owner, 'field_' + fieldName) + '['), render(receiver), emit(']')];
                if (!unsetScalarField(field.member)) return join(cell);
                if (fieldType(field.member.type) === 'number') {
                    // Arithmetic and ordering read a number that nothing assigns as NaN.
                    if (!assignedMembers().has(fieldName) && ts.isBinaryExpression(node.parent) &&
                        numericOperators.has(node.parent.operatorToken.kind)) return [emit('(0 / 0)')];
                    return join([cell, emit('[0]')]);
                }
                let access = node;
                while (ts.isParenthesizedExpression(access.parent)) access = access.parent;
                const parent = access.parent;
                if (!((ts.isIfStatement(parent) && parent.expression === access) ||
                    (ts.isPrefixUnaryExpression(parent) && parent.operator === ts.SyntaxKind.ExclamationToken))) {
                    refuse(node, 'Test an initially unset Arcade Boolean field for truth or compare it directly with undefined.');
                }
                usesMissingBooleanRead = true;
                return join([emit(prefix + 'ReadBoolean('), cell, emit(')')]);
            }
        }
        if ((ts.isIdentifier(node) || ts.isPropertyAccessExpression(node)) && !ts.isDeclarationName(node) && anchorAccess(node)) {
            refuse(node, 'Use an Arcade coordinate anchor through its class field or method.');
        }
        if (node.kind === ts.SyntaxKind.SuperKeyword) {
            refuse(node, 'Use super as a direct constructor statement or inherited method call.');
        }
        if (node.kind === ts.SyntaxKind.ThisKeyword) {
            const owner = ownerOf(node);
            let method = node.parent;
            while (method && (!ts.isFunctionLike(method) || ts.isArrowFunction(method) || classArrayCallback(method))) method = method.parent;
            if (!owner || isStatic(method) || !validUse(node, owner) && !usedAsSprite(node, owner)) {
                refuse(node, 'Use this only to access a member of its Arcade scalar class.');
            }
            return validUse(node, owner) ? [emit(slot)] : [emit(qualified(owner.root, 'sdkSprites') + '[' + slot + ']')];
        }
        const children = [];
        ts.forEachChild(node, child => { children.push(child); });
        return renderRange(origin, node.end, children);
    }
    const parts = renderRange(0, source.length, input.statements), positions = [];
    if (usesMissingBooleanRead) {
        const cell = prefix + 'BooleanCell';
        parts.unshift(literalPiece(`function ${prefix}ReadBoolean(${cell}: boolean[]): boolean {
    return ${cell}.length !== 0 && ${cell}[0];
}
`, 0));
    }
    if (usesFieldUpdate) {
        const items = prefix + 'Items', index = prefix + 'Index', change = prefix + 'Change';
        parts.unshift(literalPiece(`function ${prefix}Update(${items}: number[], ${index}: number, ${change}: number): number {
    ${items}[${index}] = ${items}[${index}] + ${change};
    return ${items}[${index}];
}
`, 0));
    }
    if (usesArrayReverse) {
        const items = prefix + 'Items', low = prefix + 'Low', high = prefix + 'High', saved = prefix + 'Saved';
        parts.unshift(literalPiece(`function ${prefix}Reverse(${items}: number[]): void {
    let ${high} = ${items}.length - 1;
    for (let ${low} = 0; ${low} < ${high}; ${low}++) {
        const ${saved} = ${items}[${low}];
        ${items}[${low}] = ${items}[${high}];
        ${items}[${high}] = ${saved};
        ${high}--;
    }
}
`, 0));
    }

    if (usesArrayRemoveElement) {
        const items = prefix + 'Items', item = prefix + 'Item', index = prefix + 'Index';
        parts.unshift(literalPiece(`function ${prefix}RemoveElement(${items}: number[], ${item}: number): boolean {
    const ${index} = ${items}.indexOf(${item});
    if (${index} < 0) return false;
    ${items}.removeAt(${index});
    return true;
}
`, 0));
    }

    if (usesArrayRemoveAt) {
        const items = `${prefix}Items`, index = `${prefix}Index`, removed = `${prefix}Removed`;
        parts.unshift(literalPiece(`function ${prefix}RemoveAt(${items}: number[], ${index}: number): number {
    if (${index} < 0 || ${index} >= ${items}.length) return ${nullSlot};
    const ${removed} = ${items}[${index}];
    ${items}.removeAt(${index});
    return ${removed};
}
`, 0));
    }

    if (usesArrayInsertAt) {
        const items = `${prefix}Items`, index = `${prefix}Index`, item = `${prefix}Item`;
        const length = `${prefix}Length`, target = `${prefix}Target`, cursor = `${prefix}Cursor`;
        parts.unshift(literalPiece(`function ${prefix}InsertAt(${items}: number[], ${index}: number, ${item}: number): void {
    const ${length} = ${items}.length;
    const ${target} = ${index} < 0 ? Math.max(0, ${length} + ${index}) : Math.min(${length}, ${index});
    ${items}.push(${item});
    for (let ${cursor} = ${length}; ${cursor} > ${target}; ${cursor}--) {
        ${items}[${cursor}] = ${items}[${cursor} - 1];
    }
    ${items}[${target}] = ${item};
}
`, 0));
    }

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
