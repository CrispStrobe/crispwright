import {wireEndpoint} from 'cw-circuit-ui/model/wire-endpoints.js';

// Reload the saved bench so the fault does not carry over any circuit state.
export function disconnectTerminal (circuit, part, terminal) {
    const data = circuit.toJSON();
    const matches = (wire, side) => {
        const endpoint = wireEndpoint(wire, side);
        return endpoint?.part === part && endpoint.terminal === terminal;
    };
    const wires = data.wires.filter(wire => !matches(wire, 'from') && !matches(wire, 'to'));
    if (wires.length === data.wires.length) throw new Error(`Missing wire at ${part}.${terminal}`);
    return reloadBench(circuit, {...data, wires});
}

// Rebuild the board from the edited netlist, without carrying CPU or RAM state.
export function reloadBench (circuit, data) {
    const fault = circuit.constructor.fromJSON(data);
    if (!fault.board || fault.netlistError) throw new Error(fault.netlistError || 'Empty edited circuit');
    fault.setPower(true);
    return fault;
}
