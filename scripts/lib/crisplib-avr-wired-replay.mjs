// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {BoardImpl} from 'cw-board/board.js';
import {registerAllDevices} from 'cw-board/register-all.js';
import {inferNetlist, checkWiring} from 'cw-board/infer-netlist.js';
import {createAvr8jsAdapter} from 'cw-board/avr8js-adapter.js';
import {parseIntelHex} from 'cw-board/intel-hex.js';
import {getDevice} from 'cw-board/devices.js';
import {setEngine} from 'cw-circuit-ui/engine.js';
import {Circuit} from 'cw-circuit-ui/model/circuit.js';
registerAllDevices();
setEngine({BoardImpl, inferNetlist, checkWiring, getDevice});

export function avrWiredReplayFactory(hex, chip = 'atmega328p') {
    const clockHz = chip === 'attiny88' ? 8000000 : 16000000;
    return (data, {complete, configure, observe, wiredPins, deadlineMs = 500,
        runToDeadline = false, onSerialLine}) => {
        const {board, netlistError} = Circuit.fromJSON(data);
        assert.equal(netlistError, null);
        board.setPower(true);
        configure?.(board);
        const onPin = observe(board);
        const adapter = createAvr8jsAdapter({chip, clockHz});
        adapter.loadProgram(parseIntelHex(hex, adapter.chip.flashWords * 2));
        let output = '';
        let line = '';
        adapter.onSerial(byte => {
            const character = String.fromCharCode(byte);
            output += character;
            if (character !== '\n') {
                line += character;
                return;
            }
            onSerialLine?.(board, line.trimEnd());
            line = '';
        });
        adapter.attachBoard({
            advanceTo: time => board.advanceTo(time),
            dueDeviceDeadline: time => board.dueDeviceDeadline(time),
            readPin: name => wiredPins.includes(name) ? board.readPin(name) : 0,
            setPin(name, mode, high) {
                if (!wiredPins.includes(name)) return;
                board.setPin(name, mode, high);
                onPin(name, mode, high);
            }
        });
        for (let ms = 0; ms < deadlineMs && (runToDeadline || !complete.test(output)); ms += 2) adapter.advanceNs(2_000_000);
        assert.match(output, complete);
        return {board, output};
    };
}
