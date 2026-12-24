// SPDX-License-Identifier: BSD-3-Clause
// Regenerates sdk-names.json, the names the pinned Arcade SDK declares, from its bundled packages.
import {readFile, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

const ts = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url))('typescript');

const TARGET = new URL('../../../packages/scratch-gui/static/makecode/arcade/target.json', import.meta.url);
const OUTPUT = new URL('./sdk-names.json', import.meta.url);

// gate-shapes-allow (SEGMENT-MATCH): an id extraction, not a gate; the Arcade SDK bundles its packages under flat, unscoped names, so the final segment is the whole name.
const packageId = ([name, version]) => (version.startsWith('file:') ? version.slice(5) : name).split('/').at(-1);

const collect = (statements, scope, exportedOnly = false) => {
    const add = (name, kind) => {
        if (!scope.has(name)) scope.set(name, {kinds: new Set(), members: new Map()});
        const entry = scope.get(name);
        entry.kinds.add(kind);
        return entry;
    };
    for (const statement of statements) {
        if (exportedOnly && !statement.modifiers?.some(({kind}) => kind === ts.SyntaxKind.ExportKeyword)) continue;
        if (ts.isModuleDeclaration(statement)) {
            const entry = add(statement.name.text, 'namespace');
            const {body} = statement;
            if (body) collect(ts.isModuleBlock(body) ? body.statements : [body], entry.members,
                ts.isModuleBlock(body) && !(ts.getCombinedModifierFlags(statement) & ts.ModifierFlags.Ambient));
        } else if (ts.isVariableStatement(statement)) {
            for (const {name} of statement.declarationList.declarations) if (ts.isIdentifier(name)) add(name.text, 'value');
        } else if (ts.isEnumDeclaration(statement)) {
            const entry = add(statement.name.text, 'enum');
            for (const member of statement.members) entry.members.set(member.name.text, null);
        } else if (statement.name) {
            add(statement.name.text, ts.isClassDeclaration(statement) ? 'class' :
                ts.isFunctionDeclaration(statement) ? 'value' : 'type');
        }
    }
    return scope;
};

const declare = (scope, prefix) => [...scope].sort(([left], [right]) => left < right ? -1 : 1)
    .map(([name, {kinds, members}]) => {
        const lines = [];
        if (kinds.has('class')) lines.push(`${prefix}class ${name} {}`);
        else if (kinds.has('type')) lines.push(`${prefix}interface ${name} {}`);
        if (kinds.has('namespace')) lines.push(`${prefix}namespace ${name} {${declare(members, 'export ')}}`);
        else if (kinds.has('enum')) lines.push(`${prefix}enum ${name} {${[...members.keys()].sort().join()}}`);
        else if (kinds.has('value') && !kinds.has('class')) lines.push(`${prefix}let ${name}: any;`);
        return lines.join(' ');
    }).join(' ');

export const arcadeSdkNames = async () => {
    const {bundledpkgs} = JSON.parse(await readFile(TARGET, 'utf8'));
    const names = {};
    for (const id of Object.keys(bundledpkgs).sort()) {
        const files = bundledpkgs[id];
        const config = JSON.parse(files['pxt.json']);
        const scope = new Map();
        for (const file of config.files) {
            if (!file.endsWith('.ts') || !files[file]) continue;
            collect(ts.createSourceFile(file, files[file], ts.ScriptTarget.Latest, true).statements, scope);
        }
        names[id] = {dependencies: Object.entries(config.dependencies ?? {}).map(packageId),
            declarations: declare(scope, 'declare ')};
    }
    const used = {};
    const keep = id => {
        if (used[id] || !names[id]) return;
        used[id] = names[id];
        names[id].dependencies.forEach(keep);
    };
    Object.keys(names).filter(id => !id.includes('---')).forEach(keep);
    return used;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    await writeFile(OUTPUT, JSON.stringify(await arcadeSdkNames(), null, 1) + '\n');
}
