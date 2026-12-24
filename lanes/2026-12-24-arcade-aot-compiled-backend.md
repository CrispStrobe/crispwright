# Native Arcade: a second backend from PXT's compiled program, 2026-12-24

Claude (MakeCode completeness session) claims this from `f924cdd5`.
**Status: CLAIMED**

Branch `feat/arcade-aot-compiled`, files under
`scripts/probes/arcade-linux-aot/compiled/`.

- `lower.mjs` translates TypeScript source, so every language feature and every SDK
  function needs its own rule. The remaining refusals are mostly one-offs.
- Pinned PXT already compiles a project, its extensions and the whole SDK into
  `binary.js`: plain three-address code in a small, fixed set of statement forms.
  This backend translates that program to C and links it with a C version of the
  simulator's runtime, image, sound, settings and input functions.
- It is a **fallback**: only projects the source lowerer refuses use it. Projects that
  pass today keep their generated C and their frame hashes. Reports name the backend
  used for each project, and an unknown statement or function is refused by name.
- Pinned PXT must still accept the project. Extensions come only from the locked cache.

**Proof before landing:** the same input script played in the native program and in
pinned offline PXT, 300 frames over 6 seconds, compared pixel by pixel for every
refused project of the 1,199-project corpus; then the full corpus audit.
