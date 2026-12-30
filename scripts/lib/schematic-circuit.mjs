// SPDX-License-Identifier: BSD-3-Clause
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {getDevice} from 'cw-board/devices.js';
import {registerAllDevices} from 'cw-board/register-all.js';
import {Circuit} from 'cw-circuit-ui/model/circuit.js';
import {setEngine} from 'cw-circuit-ui/engine.js';
import {registerSidecar} from 'cw-circuit-ui/model/parts-registry.js';

// Load circuits through the same normalization and breadboard-net resolution
// as the interactive designer. A renderer that silently drops board-hole
// endpoints can produce attractive PNGs of the wrong circuit.
class AuditBoard {
    setNetlist () {}
    snapshot () { return null; }
}
// Match CircuitTab's terminal order when a seated part omits terminals.
// STC models use the selected package's sidecar instead of the generic chip.
registerAllDevices();
setEngine({
    BoardImpl: AuditBoard,
    inferNetlist: () => ({}),
    checkWiring: () => [],
    getDevice: kind => kind === 'stc_mcu' ? null : getDevice(kind)
});

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// Use the pinned root installation, like the package imports above. Do not fall
// back to removed overlay copies or sibling checkouts with different contents.
const partsDataRoot = path.join(root, 'node_modules', 'cw-circuit-ui', 'src', 'parts-data');
for (const filename of await fs.readdir(partsDataRoot)) {
    if (!filename.endsWith('.json')) continue;
    registerSidecar(JSON.parse(await fs.readFile(path.join(partsDataRoot, filename), 'utf8')));
}

export const loadSchematicCircuit = data => Circuit.fromJSON(data);
