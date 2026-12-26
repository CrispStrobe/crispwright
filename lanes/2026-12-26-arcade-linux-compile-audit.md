# Linux Arcade compilation and imported games

Codex claims MC-AUDIT and the strict C comparison fix from `6251542c3e44`
in the isolated `codex/arcade-linux-compile-audit` worktree. **Status: ACTIVE**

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
