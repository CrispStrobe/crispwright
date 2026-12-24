// SPDX-License-Identifier: BSD-3-Clause
// Give each dotted, nested or SDK-extending namespace a plain top-level name of its
// own, and write every use of its members with that name.

// The lowering reads these namespaces by their own names.
const NAMED = new Set(['SpriteKind', 'StatusBarKind']);

export function lowerNamespaces (ts, file, refuse, {declarations, reserved}) {
    const K = ts.SyntaxKind;
    const start = node => node.getStart(file);
    const blockOf = node => {
        let {body} = node;
        while (body && ts.isModuleDeclaration(body)) ({body} = body);
        return body && ts.isModuleBlock(body) ? body : null;
    };
    const isExported = node => Boolean(node.modifiers?.some(modifier => modifier.kind === K.ExportKeyword));
    const isDotted = node => Boolean(node.body && ts.isModuleDeclaration(node.body));
    // The lowering reads an image gallery and simple controller helpers in place.
    const isGallery = node => {
        const {statements} = blockOf(node);
        return statements.length > 0 && statements.every(statement => ts.isVariableStatement(statement) &&
            statement.declarationList.flags & ts.NodeFlags.Const);
    };
    const isControllerHelper = node => node.name.text === 'controller' && !isDotted(node) &&
        blockOf(node).statements.every(statement => ts.isFunctionDeclaration(statement) || ts.isEnumDeclaration(statement));
    const others = new Set(file.statements.filter(statement => !ts.isModuleDeclaration(statement) &&
        !ts.isInterfaceDeclaration(statement) && !ts.isTypeAliasDeclaration(statement) &&
        !ts.isClassDeclaration(statement) && statement.name).map(statement => statement.name.text));
    const needsName = node => ts.isIdentifier(node.name) && blockOf(node) && !NAMED.has(node.name.text) && !isGallery(node) &&
        !isControllerHelper(node) && (isDotted(node) || reserved.has(node.name.text) || others.has(node.name.text) ||
            blockOf(node).statements.some(statement => ts.isModuleDeclaration(statement)));
    const modules = file.statements.filter(statement => ts.isModuleDeclaration(statement));
    if (!modules.some(needsName)) return null;

    const sources = new Map([['sdk.d.ts', ts.createSourceFile('sdk.d.ts', declarations, ts.ScriptTarget.Latest, true)],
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
    const sdkMembers = new Set();
    const collectSdk = (statements, path) => {
        for (const statement of statements) {
            const names = ts.isVariableStatement(statement) ? statement.declarationList.declarations.map(item => item.name.text) :
                statement.name && !ts.isInterfaceDeclaration(statement) && !ts.isModuleDeclaration(statement) ? [statement.name.text] : [];
            for (const id of names) sdkMembers.add([...path, id].join('.'));
            if (ts.isModuleDeclaration(statement) && statement.body) collectSdk(statement.body.statements, [...path, statement.name.text]);
        }
    };
    collectSdk(sources.get('sdk.d.ts').statements, []);

    // Reopened declarations share one name, and so do their uses.
    const names = new Map();
    const symbolOf = node => {
        while (node.body && ts.isModuleDeclaration(node.body)) node = node.body;
        return checker.getSymbolAtLocation(node.name);
    };
    const pathOf = node => {
        const path = [];
        for (let part = node; part && !ts.isSourceFile(part); part = part.parent) {
            if (ts.isModuleDeclaration(part)) path.unshift(part.name.text);
        }
        return path;
    };
    const lastPart = node => {
        while (node.body && ts.isModuleDeclaration(node.body)) node = node.body;
        return node;
    };
    const renamed = new Set();
    const collect = (node, inside) => {
        if (!blockOf(node)) return;
        const symbol = symbolOf(node);
        if (inside || needsName(node)) {
            renamed.add(symbol);
            if (!names.has(symbol)) {
                let id = pathOf(lastPart(node)).join('_');
                while (reserved.has(id) || others.has(id) || new RegExp(`\\b${id}\\b`).test(file.text)) id += '_';
                names.set(symbol, id);
            }
        }
        for (const statement of blockOf(node).statements) if (ts.isModuleDeclaration(statement)) collect(statement, true);
    };
    for (const node of modules) collect(node, false);
    // A part that stays in place cannot share a name with one that moves.
    for (const node of modules) {
        if (blockOf(node) && !names.has(symbolOf(node))) names.set(symbolOf(node), node.name.text);
    }
    const nameOf = symbol => names.get(symbol);

    const edits = [], exports = new Set();
    const edit = (from, end, text) => edits.push({start: from, end, text});
    const enclosing = node => {
        for (let part = node.parent; part; part = part.parent) {
            if (ts.isModuleBlock(part)) return part;
        }
        return null;
    };
    // A nested namespace splits the one around it, so the parts see only exported members of each other.
    const segment = (block, position) => block.statements.filter(statement =>
        ts.isModuleDeclaration(statement) && blockOf(statement) && statement.end <= position).length;
    const authored = symbol => symbol?.declarations?.find(declaration => declaration.getSourceFile() === file &&
        !ts.isModuleDeclaration(declaration));
    const statementOf = symbol => {
        const declaration = authored(symbol);
        const statement = declaration && (ts.isVariableDeclaration(declaration) ? declaration.parent.parent : declaration);
        return statement && ts.isModuleBlock(statement.parent) ? statement : null;
    };
    const member = node => statementOf(checker.getSymbolAtLocation(node));
    const inScope = (statement, node) => {
        const home = enclosing(node), {parent} = statement;
        for (let block = home; block; block = enclosing(block)) {
            if (parent === block) return block === home && segment(parent, node.pos) === segment(parent, statement.pos);
        }
        return Boolean(home) && isExported(statement) && symbolOf(parent.parent) === symbolOf(home.parent);
    };
    const moduleName = block => nameOf(symbolOf(block.parent)) ?? pathOf(block).join('.');
    const sdkPath = node => {
        const declaration = checker.getSymbolAtLocation(node)?.declarations?.[0];
        if (!declaration || declaration.getSourceFile() === file) return null;
        const path = pathOf(declaration);
        return path.length && !ts.isModuleDeclaration(declaration) ? path.join('.') : null;
    };
    const visit = node => {
        if (ts.isModuleDeclaration(node) && blockOf(node)) {
            const block = blockOf(node), symbol = symbolOf(node), nested = !ts.isSourceFile(node.parent);
            if (renamed.has(symbol)) {
                if (node.modifiers?.some(modifier => modifier.kind !== K.ExportKeyword)) refuse(node, 'Declare an Arcade namespace with a body.');
                edit(start(node), start(block) + 1, `${nested ? '} ' : ''}namespace ${nameOf(symbol)} {`);
                if (nested) edit(block.end - 1, node.end, `} namespace ${moduleName(node.parent)} {`);
                for (const statement of block.statements) {
                    if (!isExported(statement) || ts.isInterfaceDeclaration(statement) || ts.isModuleDeclaration(statement)) continue;
                    const ids = ts.isVariableStatement(statement) ? statement.declarationList.declarations.map(item => item.name.getText(file)) : [statement.name?.text];
                    if (ids.some(id => sdkMembers.has([...pathOf(block), id].join('.')))) {
                        refuse(statement, 'Extend an Arcade SDK namespace with names that the SDK does not declare.');
                    }
                }
            }
            block.statements.forEach(visit);
            return;
        }
        const qualified = ts.isPropertyAccessExpression(node) ? [node.expression, node.name] :
            ts.isQualifiedName(node) ? [node.left, node.right] : null;
        if (qualified) {
            const [left, right] = qualified;
            const statement = checker.getSymbolAtLocation(left)?.flags & ts.SymbolFlags.Module && member(right);
            if (statement) {
                const id = moduleName(statement.parent);
                if (id !== left.getText(file)) edit(start(left), left.end, id);
            } else visit(left);
            return;
        }
        if (ts.isIdentifier(node) && !(ts.isDeclarationName(node) && !ts.isShorthandPropertyAssignment(node.parent))) {
            const shorthand = ts.isShorthandPropertyAssignment(node.parent) && node.parent.name === node;
            const statement = shorthand ? statementOf(checker.getShorthandAssignmentValueSymbol(node.parent)) : member(node);
            const home = enclosing(node);
            let prefix = null;
            if (statement) {
                if (!inScope(statement, node)) {
                    if (!isExported(statement)) exports.add(statement);
                    prefix = moduleName(statement.parent);
                }
            } else if (home && !shorthand && renamed.has(symbolOf(home.parent))) prefix = sdkPath(node);
            if (prefix) edit(start(node), node.end, shorthand ? `${node.text}: ${prefix}.${node.text}` : `${prefix}.${node.text}`);
            return;
        }
        ts.forEachChild(node, visit);
    };
    ts.forEachChild(file, visit);
    for (const statement of exports) {
        edit(start(statement), start(statement), 'export ');
        const ids = ts.isVariableStatement(statement) ? statement.declarationList.declarations.map(item => item.name.getText(file)) : [statement.name.text];
        for (const block of modules.map(blockOf)) {
            if (block && block !== statement.parent && symbolOf(block.parent) === symbolOf(statement.parent.parent) && block.statements.some(entry =>
                entry.name && ids.includes(entry.name.text))) refuse(statement, 'Give each member of an Arcade namespace its own name.');
        }
    }
    return edits;
}
