# CrispNES Controller and Debugger session

- Status: DONE
- Owner: Codex
- Base: ff6fde91186432ca7fdf8da3b33a6d57e3b32785
- Worktree: /Volumes/PortableSSD/crispnes-dock.qHv2a4/wright
- Scope: Keep one CrispNES cartridge session across the Controller and Debugger docks, retire it on Stop, update the exact pin in both consumers, and qualify the docking lifecycle.

- Pin: CrispNES ca0b555, no change to the original ROM or Wasm runtime bytes.
- Qualification: 25 focused Node 22 checks passed. The non-activating WebKit dock probe compiled and mounted the production NesDock against pinned local assets. One iframe booted, switched to Debugger, stepped and hit a breakpoint, returned to Controller and latched Right at guest address $0005, switched back with the breakpoint intact, then disposed on project Stop and booted a fresh guest. The standalone CrispEmu WebKit regression also passed.
- Remaining NES-D2 gate: the complete CrispWright desktop Machines and stage-header flow. This probe exercises the production dock and stop subscription inside a focused host rather than a full application build.
