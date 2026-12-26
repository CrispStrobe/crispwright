# Linux Arcade compilation and imported games

Codex claims MC-AUDIT and the strict C comparison fix from `6251542c3e44`
in the isolated `codex/arcade-linux-compile-audit` worktree. **Status: DONE**

- Separate linked Linux executables from smoke passes. Exercise compilation
  independently of the source backend's entry point decision.
- Check for games that start from a dependency when the root appears empty.
  Preserve the distinction between library initialization and game handlers.
- Fix Clang's rejection of generated strict null comparisons with warnings
  enabled. The long play work in #3027 changes a separate part of the translator.

Scope covers `audit-corpus.mjs`, corpus entry detection and strict comparisons
in `compiled/translate.mjs` under `scripts/probes/arcade-linux-aot/`,
focused Linux Arcade tests and `notes/makecode-linux-audit.md`.
Verify against the archived inputs, pinned offline PXT, GCC and Clang.

The compiled screen and build-only mode accept a declarations-only library
without claiming a smoke pass. Six imported games that the audit skipped
now build with Clang. Two pass the smoke schedule. The four runtime
diagnostics and both sets of frame hashes agree with GCC. One of the two
passes matches all 300 PXT frames. Both engines stop during longer play
of the other. See the [audit notes](../notes/makecode-linux-audit.md).
The full corpus has not been rebuilt in this change.

Clang package verification exposed another failure in header discovery.
The packager now uses the same include paths as the compiler and passes
libraries only when linking. Five focused Linux package tests passed,
including rebuilding from the archive and comparing two compiled project
packages byte for byte. The compiler inventory prerequisite comes from
#3027, commit `7db4a50a`.
