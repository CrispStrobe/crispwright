// SPDX-License-Identifier: BSD-3-Clause
import {
    circuitGalleryExample, isAtmega328pCircuitFirmware, isDrawingOnlyExample,
    normalizeDeviceId, requestExampleHandoff, resolveExampleBench
} from '../../overlay/scratch-gui/src/lib/example-bench.js';
import {noCircuitMessage} from '../../overlay/scratch-gui/src/lib/example-device-only.js';

import {classicCpuName} from '../../overlay/scratch-gui/src/lib/bw-debug/classic-cpu-media.js';

// Extracted Circuit loader methods use the same gallery policy as the app.
export const circuitGalleryBindings = Object.freeze({
    circuitGalleryExample, isAtmega328pCircuitFirmware, isDrawingOnlyExample,
    normalizeDeviceId, requestExampleHandoff, resolveExampleBench, noCircuitMessage, classicCpuName
});
