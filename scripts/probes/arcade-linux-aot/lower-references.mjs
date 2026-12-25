// SPDX-License-Identifier: BSD-3-Clause
// Find which project declarations a piece of code uses. An extension often shares
// a name with something else in the program, so resolve each name to its declaration
// and fall back to the bare name only where its type is unknown.
import {PRELUDE} from './lower-types.mjs';

export function projectReferences (ts, file) {
    const sources = new Map([['prelude.d.ts', PRELUDE], ['project.ts', file.text]].map(([id, text]) =>
        [id, ts.createSourceFile(id, text, ts.ScriptTarget.Latest, true)]));
    const project = sources.get('project.ts');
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

    // A call through a base class can reach the method of any related class.
    const families = new Map();
    const family = node => {
        let root = node;
        while (families.has(root)) root = families.get(root);
        return root;
    };
    // The SDK can call any method of a class that extends or implements one of its types.
    const sdkFamilies = new Set();
    const relate = node => {
        if (ts.isClassDeclaration(node)) {
            for (const {types} of node.heritageClauses ?? []) {
                for (const {expression} of types) {
                    const bases = (checker.getSymbolAtLocation(expression)?.declarations ?? [])
                        .filter(base => base.getSourceFile() === project);
                    if (!bases.length) sdkFamilies.add(node);
                    for (const base of bases) {
                        const [left, right] = [family(node), family(base)];
                        if (left !== right) families.set(left, right);
                    }
                }
            }
        }
        ts.forEachChild(node, relate);
    };
    relate(project);

    const matching = new Map();
    const collect = node => {
        if (node.name && ts.isIdentifier(node.name)) matching.set(node.pos + ':' + node.end, node);
        ts.forEachChild(node, collect);
    };
    collect(project);
    const isMember = node => ts.isClassLike(node.parent) || ts.isInterfaceDeclaration(node.parent) ||
        ts.isTypeLiteralNode(node.parent) || ts.isObjectLiteralExpression(node.parent);
    const key = node => isMember(node) && ts.isClassDeclaration(node.parent) ? family(node.parent).pos + '.' + node.name.text : node.pos;

    const sdkRoots = new Set([...sdkFamilies].map(family));

    return {
        extendsSdk: node => sdkRoots.has(family(node)),
        // The identity that a declaration of the lowered file has in `resolve`.
        identity: declaration => key(matching.get(declaration.pos + ':' + declaration.end)),
        // Every use in `node`, except inside the children that `skip` accepts.
        resolve (node, skip, found) {
            const visit = part => {
                if (ts.isStringLiteralLike(part)) found.members.add(part.text);
                if (ts.isIdentifier(part)) {
                    const {parent} = part;
                    const symbol = ts.isShorthandPropertyAssignment(parent) ?
                        checker.getShorthandAssignmentValueSymbol(parent) : checker.getSymbolAtLocation(part);
                    const declarations = symbol?.declarations;
                    if (declarations?.length) {
                        for (const declaration of declarations) {
                            if (isMember(declaration) && !ts.isClassDeclaration(declaration.parent)) found.members.add(part.text);
                            else if (declaration.getSourceFile() === project) found.declarations.add(key(declaration));
                        }
                    } else if (ts.isPropertyAccessExpression(parent) && parent.name === part) {
                        found.members.add(part.text);
                        // A private member of a namespace is a use too, which the lowering refuses.
                        if (checker.getSymbolAtLocation(parent.expression)?.flags & ts.SymbolFlags.Module) found.names.add(part.text);
                    } else {
                        found.names.add(part.text);
                        found.members.add(part.text);
                    }
                }
                ts.forEachChild(part, child => {
                    if (!skip(child)) visit(child);
                });
            };
            const own = matching.get(node.pos + ':' + node.end);
            let start = own;
            if (!start) {
                const find = part => part.pos === node.pos && part.end === node.end && part.kind === node.kind ? part :
                    part.pos <= node.pos && part.end >= node.end ? ts.forEachChild(part, find) : undefined;
                start = find(project);
            }
            visit(start);
        }
    };
}
