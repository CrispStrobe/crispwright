// SPDX-License-Identifier: BSD-3-Clause
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const repo = new URL('../../../', import.meta.url);
const overlay = new URL('overlay/scratch-gui/', repo);
const require = createRequire(process.argv[2] ? join(process.argv[2], 'package.json') :
    new URL('packages/scratch-gui/package.json', repo));
const babel = require('@babel/core');
const jsx = require('@babel/plugin-transform-react-jsx');
const dock = babel.transformSync(readFileSync(new URL('src/components/gui/nes-dock.jsx', overlay), 'utf8'), {
    plugins: [jsx], babelrc: false, configFile: false
}).code.replace("import React from 'react';", 'const React = globalThis.React;');
const assets = new Map([
    ['/', ['text/html', '<!doctype html><meta charset="utf-8"><div id="mount"></div>' +
        '<script src="/react.js"></script><script src="/react-dom.js"></script><script src="/view.mjs" type="module"></script>']],
    ['/react.js', ['text/javascript', readFileSync(require.resolve('react/umd/react.development.js'))]],
    ['/react-dom.js', ['text/javascript', readFileSync(require.resolve('react-dom/umd/react-dom.development.js'))]],
    ['/nes-dock.mjs', ['text/javascript', dock]],
    ['/view.mjs', ['text/javascript', readFileSync(new URL('./view.mjs', import.meta.url))]],
    ['/project-stop.mjs', ['text/javascript', readFileSync(new URL('src/lib/project-stop.js', overlay))]]
]);
const files = readFileSync(new URL('static/crispnes/SHA256SUMS', overlay), 'utf8').trimEnd().split('\n');
const types = {html: 'text/html', mjs: 'text/javascript', css: 'text/css', wasm: 'application/wasm', nes: 'application/octet-stream'};
for (const line of files) {
    const name = line.split('  ')[1];
    const type = types[name.split('.').pop()];
    if (type) assets.set('/static/crispnes/' + name,
        [type, readFileSync(new URL('static/crispnes/' + name, overlay))]);
}
const server = createServer((request, response) => {
    const path = new URL(request.url, 'http://127.0.0.1').pathname;
    const asset = assets.get(path);
    if (!asset) return response.writeHead(404).end();
    response.writeHead(200, {'Content-Type': asset[0]}).end(asset[1]);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
try {
    const child = spawn('swift', [fileURLToPath(new URL('./check.swift', import.meta.url)),
        'http://127.0.0.1:' + server.address().port], {stdio: 'inherit'});
    process.exitCode = await new Promise((resolve, reject) => {
        child.on('error', reject);
        child.on('exit', (code) => resolve(code ?? 1));
    });
} finally {
    server.close();
}
