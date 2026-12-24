// SPDX-License-Identifier: BSD-3-Clause
// Sources of the extensions a project names, as PXT installs them. GitHub
// packages come from a local cache and must match extension-lock.json; packages
// of the pinned Arcade SDK come from its target bundle. Nothing here uses the network.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
import {parseGithubSpec, RAW_BASE} from '../../../overlay/scratch-gui/src/lib/bw-makecode/extension-fetch.js';

const root = fileURLToPath(new URL('../../../', import.meta.url));
export const EXTENSION_DIRECTORY = 'pxt_modules/';
export const extensionCache = () => process.env.BW_ARCADE_EXTENSION_CACHE || join(root, '.cache/arcade-extensions');
// Game code without a native part of its own.
const SDK_SOURCE_PACKAGES = new Set(['corgio', 'storyboard', 'palette']);
// Drivers for hardware the native host does not have. Their names stay undeclared, so only unused imports compile.
const HARDWARE_PACKAGES = new Set(['edge-connector', 'feather', 'servo', 'mouse', 'light', 'shader']);
// The host implements what these packages provide.
const HOST_PACKAGES = new Set(['device', 'core', 'base', 'game', 'screen', 'mixer', 'settings', 'hw', 'buttons', 'controller---none']);
const SOURCE = /^(?:[A-Za-z0-9_][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_][A-Za-z0-9_.-]*\.(?:ts|jres)$/;

let lock, target;
const locked = () => (lock ??= JSON.parse(readFileSync(new URL('extension-lock.json', import.meta.url), 'utf8')).extensions);
const sdkPackages = () => (target ??= JSON.parse(readFileSync(
    join(root, 'packages/scratch-gui/static/makecode/arcade/target.json'), 'utf8')).bundledpkgs);

const lockEntry = spec => {
    const parsed = parseGithubSpec(spec);
    const key = parsed && `${parsed.repo}#${parsed.ref}`;
    return key && Object.hasOwn(locked(), key) ? locked()[key] : null;
};

export const isArcadeIgnoredPackage = (name, spec) => spec === '*' && (HOST_PACKAGES.has(name) || HARDWARE_PACKAGES.has(name));

export const isArcadeSourceExtension = (name, spec) =>
    spec === '*' ? SDK_SOURCE_PACKAGES.has(name) : typeof spec === 'string' && Boolean(lockEntry(spec));

export const extensionFile = (entry, name) => join(extensionCache(), entry.commit,
    createHash('sha256').update(`${entry.repo}/${name}`).digest('hex'));

function readLocked (entry, name) {
    const path = extensionFile(entry, name);
    if (!existsSync(path)) {
        throw new Error(`Arcade extension ${entry.repo} at ${entry.commit} is not in the local cache. Run update-extensions.mjs --fetch.`);
    }
    const bytes = readFileSync(path);
    if (createHash('sha256').update(bytes).digest('hex') !== entry.files[name]) {
        throw new Error(`Cached Arcade extension file ${entry.repo}/${name} differs from extension-lock.json.`);
    }
    return bytes.toString('utf8');
}

function readExtension (name, spec) {
    if (spec === '*') return sdkPackages()[name];
    const entry = lockEntry(spec);
    return Object.fromEntries(Object.keys(entry.files).map(file => [file, readLocked(entry, file)]));
}

// PXT fills an empty fixed image from the package resource it is named after.
function fillFixedImages (packageFiles, config, source, filename) {
    if (!/hex``/.test(source)) return source;
    const resources = new Map();
    for (const name of config.files.filter(name => name.endsWith('.jres'))) {
        const {'*': defaults = {}, ...entries} = JSON.parse(packageFiles[name]);
        for (const [key, entry] of Object.entries(entries)) {
            const namespace = entry.namespace ?? defaults.namespace;
            resources.set(entry.id ?? (namespace ? `${namespace.replace(/\.$/, '')}.${key}` : key), typeof entry === 'string' ? entry : entry.data);
        }
    }
    const file = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true), edits = [];
    const visit = (statements, scope) => {
        for (const statement of statements) {
            if (ts.isModuleDeclaration(statement)) {
                let body = statement.body, path = [...scope, statement.name.text];
                for (; body && ts.isModuleDeclaration(body); body = body.body) path = [...path, body.name.text];
                if (body) visit(body.statements, path);
            } else if (ts.isVariableStatement(statement)) {
                const attributes = source.slice(statement.pos, statement.getStart(file));
                const [declaration] = statement.declarationList.declarations;
                const call = declaration.initializer;
                const named = /^\s*\/\/%.*\bjres(?:=([\w.]+))?(?=\s|$)/m.exec(attributes);
                if (!named || !call || !ts.isCallExpression(call) || call.expression.getText(file) !== 'image.ofBuffer' ||
                    call.arguments[0]?.getText(file) !== 'hex``') continue;
                const data = resources.get(named[1] ?? [...scope, declaration.name.text].join('.'));
                if (data) edits.push([call.arguments[0].end - 1, Buffer.from(data, 'base64').toString('hex')]);
            }
        }
    };
    visit(file.statements, []);
    for (const [offset, bytes] of edits.reverse()) source = source.slice(0, offset) + bytes + source.slice(offset);
    return source;
}

/**
 * The extension sources of a project in PXT's order, each package after the
 * packages it needs, and the host-provided dependencies of those packages.
 */
export function resolveArcadeExtensions (dependencies, isHostDependency) {
    const files = Object.create(null), order = [], hostDependencies = {}, installed = new Map(), unsupported = [], packages = [];
    let palette;
    const visit = (entries, parent) => {
        for (const [name, spec] of Object.entries(entries ?? {})) {
            if (isArcadeIgnoredPackage(name, spec)) continue;
            if (isHostDependency(name, spec)) {
                if (Object.hasOwn(hostDependencies, name) && hostDependencies[name] !== spec) {
                    throw new Error(`Arcade extensions need different versions of ${name}: ${hostDependencies[name]} and ${spec}.`);
                }
                hostDependencies[name] = spec;
                continue;
            }
            const source = isArcadeSourceExtension(name, spec);
            if (!source) {
                unsupported.push([name, spec, parent]);
                continue;
            }
            const identity = spec === '*' ? `sdk:${name}` : `${lockEntry(spec).repo}@${lockEntry(spec).commit}`;
            if (installed.has(name)) {
                if (installed.get(name) !== identity) throw new Error(`Arcade extensions need different versions of ${name}.`);
                continue;
            }
            installed.set(name, identity);
            const packageFiles = readExtension(name, spec);
            const config = JSON.parse(packageFiles['pxt.json']);
            visit(config.dependencies, name);
            if (config.fileDependencies && Object.keys(config.fileDependencies).length) {
                throw new Error(`Arcade extension ${name} has conditional files.`);
            }
            packages.push({name, files: packageFiles});
            // The last package that names a palette sets it for the whole program.
            palette = config.palette ?? palette;
            for (const file of config.files) {
                if (!SOURCE.test(file) || file.endsWith('.d.ts')) continue;
                const path = `${EXTENSION_DIRECTORY}${encodeURIComponent(name)}/${file}`;
                files[path] = file.endsWith('.ts') ? fillFixedImages(packageFiles, config, packageFiles[file], path) : packageFiles[file];
                order.push(path);
            }
        }
    };
    visit(dependencies, null);
    return {files, order, hostDependencies, unsupported, packages, palette};
}

/** Compile options that let the pinned PXT read the same locked sources offline. */
export const lockedExtensionOptions = Object.freeze({fetchExtensions: true, fetch: async url => {
    const path = String(url).startsWith(RAW_BASE) ? String(url).slice(RAW_BASE.length) : '';
    for (const [key, entry] of Object.entries(locked())) {
        const [repo, ref] = key.split('#');
        const [owner, project, ...folder] = repo.split('/');
        const base = [owner, project, ref || 'HEAD', ...folder, ''].join('/');
        if (!path.startsWith(base) || !Object.hasOwn(entry.files, path.slice(base.length))) continue;
        return new Response(readLocked(entry, path.slice(base.length)));
    }
    return new Response('', {status: 404});
}});
