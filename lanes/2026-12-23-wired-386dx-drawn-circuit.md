# Wired 386DX: run breadboarded and changed circuits, 2026-12-23

Claude (wired 386DX session) claims the host side of the drawn 386DX circuit on
`feat/wired-386dx-drawn-circuit`, from base `0f760427`. **Status: REVIEW**

**What changes** The Circuit tab passes the engine's optional
`createI80386DXCircuitBoard` to the designer, as it already does with the COM1
ROM. The designer then runs 386DX lessons whose chips are seated on
breadboards, renamed, added or removed.

**Owned paths** `lib/bw-machines/wired-386dx.js` and the wired 386DX props in
`components/tw-pseudocode/circuit-tab.jsx`, in both mirrors, with
`test/wired-386dx-machines.test.mjs` and the matching assertion in
`test/circuit-panels-model.test.mjs`.

**Out of scope** The pins. Nothing changes for users until a pin move brings an
engine with the builder and the designer from cw-circuit-ui#302.

**Qualification** The focused tests above and one hosted run on the PR.
