# Optional wired 386DX Ethernet in Machines

Codex, isolated worktree feat/wired-network-1228, base 777cd0699e86ac8b2359a8e83c95337683db88b8.
Status DONE. Added a capability-gated NE2000 machine option to wired-386dx.js,
gui.jsx and machine-manager.jsx, their tracked mirrors and focused machine tests.
Keep legacy PC profiles unchanged. The schematic adoption lane retains the
Circuit UI package boundary. This change touches no supplier pins.

The pinned packages passed nine focused launcher and rendered menu checks
in wired-386dx-machines and machine-manager-native-blocks-ui. The pinned
board with cw-circuit-ui c82ade13 correctly omitted Ethernet. With cw-board
3f884c85 and cw-circuit-ui c82ade13 all 18 wired launcher tests passed.
The generated VGA PC contained the LAN fixture, 68 parts and 2,520 wires.
The three GUI mirrors matched byte for byte. Enabling this route requires
both supplier updates. No app boot or throughput measurement in this lane.
