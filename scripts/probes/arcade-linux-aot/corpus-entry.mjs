// SPDX-License-Identifier: BSD-3-Clause
import {createRequire} from 'node:module';
import {projectDependencies} from '../../../overlay/scratch-gui/src/lib/bw-makecode/extension-fetch.js';
import {resolveProjectInputs} from '../../lib/pxt-node.mjs';
import {lockedExtensionOptions} from './extensions.mjs';

const ts = createRequire(new URL('../../../packages/scratch-gui/package.json', import.meta.url))('typescript');

const registrations = new Map([
    ['game.onUpdate', 1], ['game.onUpdateInterval', 2], ['info.onLifeZero', 1], ['info.onCountdownEnd', 1],
    ['sprites.onCreated', 2], ['sprites.onDestroyed', 2], ['sprites.onOverlap', 3],
    ['scene.onHitWall', 2], ['scene.onOverlapTile', 3]
]);
for (const button of ['A', 'B', 'up', 'down', 'left', 'right', 'menu', 'anyButton']) {
    registrations.set(`controller.${button}.onEvent`, 2);
}

// Some projects have a blank main.ts and import an entire game. Look for an
// unconditional registration at file scope, outside library namespaces and
// function bodies. Loading images and allocating constants alone do not count.
function registersHandler (statement) {
    if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression)) return false;
    const call = statement.expression;
    const parts = [];
    let node = call.expression;
    while (ts.isPropertyAccessExpression(node)) {
        parts.unshift(node.name.text);
        node = node.expression;
    }
    if (!ts.isIdentifier(node)) return false;
    const name = [node.text, ...parts].join('.');
    return registrations.get(name) === call.arguments.length;
}

export async function startsInDependency (files, prepare = resolveProjectInputs) {
    const deps = projectDependencies(JSON.parse(files['pxt.json']));
    if (!Object.values(deps).some(spec => /^github:/i.test(spec))) return false;
    // Follow PXT's actual file selection, dependency order and version resolution.
    // In particular, a dependency's own tests are not part of this project.
    const {packages, sourceOrder} = await prepare('arcade', files, lockedExtensionOptions);
    return sourceOrder.some(({id, file}) => {
        if (!file.endsWith('.ts') || /\.[dg]\.ts$/.test(file) || packages[id].assetPack) return false;
        const text = packages[id].files[file];
        return ts.createSourceFile(file, text, ts.ScriptTarget.ES5).statements.some(registersHandler);
    });
}
