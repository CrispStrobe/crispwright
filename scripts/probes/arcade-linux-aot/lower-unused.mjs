// SPDX-License-Identifier: BSD-3-Clause
// Code that pinned PXT leaves out of the build, and the unknown names it still reports there.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {projectReferences} from './lower-references.mjs';
import {isSdkSpriteMember} from './lower-scalar-classes.mjs';
import {isArcadeHostDependency} from './project.mjs';

const requireGui = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url));
const ts = requireGui('typescript');

const sdkDeclarations = JSON.parse(readFileSync(new URL('./sdk-names.json', import.meta.url), 'utf8'));

// TypeScript's codes for unknown names, unknown namespaces and members, and duplicate declarations.
const UNUSED_NAME_ERRORS = new Set([2300, 2304, 2393, 2451, 2503, 2552, 2694, 2724]);
const EXTENSION_NAMES = ['statusbars', 'StatusBarKind', 'StatusBarFlag', 'StatusBarSprite', 'textsprite', 'TextSprite', 'timer'];

// Pinned PXT leaves a declaration that nothing uses out of a build, unless its
// initializer has an effect. Live code uses the declarations its names resolve to;
// a name of unknown type keeps every declaration that it could mean. A library
// without startup code has no uses to start from and stays whole.
export function unusedDeclarations (file) {
    const roots = [], declarations = [];
    const constant = node => !node || ts.isLiteralExpression(node) || [ts.SyntaxKind.TrueKeyword,
        ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(node.kind) ||
        ts.isPrefixUnaryExpression(node) && ts.isNumericLiteral(node.operand) ||
        ts.isArrayLiteralExpression(node) && node.elements.every(constant);
    const isStatic = member => Boolean(ts.getCombinedModifierFlags(member) & ts.ModifierFlags.Static);
    const removable = statement => ts.isFunctionDeclaration(statement) || ts.isInterfaceDeclaration(statement) ||
        ts.isTypeAliasDeclaration(statement) ||
        ts.isEnumDeclaration(statement) && statement.members.every(member => constant(member.initializer)) ||
        ts.isClassDeclaration(statement) && statement.members.every(member =>
            !ts.isPropertyDeclaration(member) || !isStatic(member) || constant(member.initializer));
    const collect = statements => {
        for (const statement of statements) {
            if (ts.isModuleDeclaration(statement)) {
                let {body} = statement;
                while (body && ts.isModuleDeclaration(body)) ({body} = body);
                if (body?.statements) collect(body.statements);
            } else if (statement.name && removable(statement)) {
                declarations.push({node: statement, names: [statement.name.text]});
            } else if (ts.isVariableStatement(statement) && statement.declarationList.declarations.every(declaration =>
                ts.isIdentifier(declaration.name) && constant(declaration.initializer))) {
                declarations.push({node: statement,
                    names: statement.declarationList.declarations.map(declaration => declaration.name.text)});
            } else {
                roots.push(statement);
            }
        }
    };
    collect(file.statements);
    if (!roots.some(statement => ts.isExpressionStatement(statement) || ts.isIfStatement(statement) ||
        ts.isIterationStatement(statement, false) || ts.isBlock(statement) || ts.isSwitchStatement(statement))) return [];
    const references = projectReferences(ts, file);
    const found = {declarations: new Set(), names: new Set(), members: new Set(['toString'])};
    let unused = declarations;
    const mention = node => references.resolve(node, child => {
        const {parent} = child;
        if (!ts.isMethodDeclaration(child) || !ts.isIdentifier(child.name) || !ts.isClassDeclaration(parent) ||
            references.extendsSdk(parent) && isSdkSpriteMember(child.name.text)) return false;
        unused.push({node: child, names: [child.name.text]});
        return true;
    }, found);
    const isUsed = ({node, names}) => names.some(id => found.names.has(id)) ||
        ts.isMethodDeclaration(node) && found.members.has(node.name.text) ||
        (ts.isVariableStatement(node) ? node.declarationList.declarations : [node])
            .some(declaration => found.declarations.has(references.identity(declaration)));
    roots.forEach(mention);
    for (let changed = true; changed;) {
        changed = false;
        const candidates = unused;
        unused = [];
        for (const candidate of candidates) {
            if (isUsed(candidate)) {
                changed = true;
                mention(candidate.node);
            } else {
                unused.push(candidate);
            }
        }
    }
    return unused.map(({node}) => node).sort((left, right) => left.pos - right.pos);
}

// The names that the SDK packages of a project declare.
export function packageDeclarations (dependencies) {
    const packages = new Set();
    const include = id => {
        if (packages.has(id) || !Object.hasOwn(sdkDeclarations, id)) return;
        packages.add(id);
        sdkDeclarations[id].dependencies.forEach(include);
    };
    ['device', ...Object.keys(dependencies ?? {})].forEach(include);
    let declarations = [...packages].map(id => sdkDeclarations[id].declarations).join('\n');
    if (Object.entries(dependencies ?? {}).some(([id, spec]) => !packages.has(id) && isArcadeHostDependency(id, spec))) {
        for (const id of EXTENSION_NAMES) declarations += ` declare let ${id}: any; declare interface ${id} {}`;
    }
    return declarations;
}

// Pinned PXT leaves unused code out of the build but still checks it. Find a name
// there that is unknown or declared twice. Types are not checked.
export function unusedNameError (file, unused, dependencies) {
    const declarations = packageDeclarations(dependencies);
    const sources = new Map([['sdk.d.ts', declarations], ['project.ts', file.text]].map(([id, text]) =>
        [id, ts.createSourceFile(id, text, ts.ScriptTarget.Latest, true)]));
    const program = ts.createProgram([...sources.keys()], {noLib: true, noResolve: true, types: []}, {
        getSourceFile: id => sources.get(id),
        getDefaultLibFileName: () => 'lib.d.ts',
        writeFile: () => {},
        getCurrentDirectory: () => '',
        getCanonicalFileName: id => id,
        useCaseSensitiveFileNames: () => true,
        getNewLine: () => '\n',
        fileExists: id => sources.has(id),
        readFile: id => sources.get(id)?.text
    });
    // The generated SDK classes list no static members.
    const unknownMember = ({code, messageText}) => {
        const match = code === 2339 && ts.flattenDiagnosticMessageText(messageText, ' ').match(/on type 'typeof (\w+)'/);
        return match && !declarations.includes(`class ${match[1]} {}`);
    };
    return program.getSemanticDiagnostics(sources.get('project.ts')).find(diagnostic =>
        (UNUSED_NAME_ERRORS.has(diagnostic.code) || unknownMember(diagnostic)) &&
        unused.some(node => diagnostic.start >= node.pos && diagnostic.start < node.end));
}
