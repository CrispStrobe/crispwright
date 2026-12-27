# Native Arcade: the route a user takes, 2026-12-26

Claude (MakeCode completeness session) claims the Linux package route for the corpus passes, after
`fix/arcade-long-play`. **Status: DONE**

- Build a document without `pxt.json` with the compiled backend by default, as projects are. The
  bounded parser stays the fallback and can still be chosen.
- Accept project file names that MakeCode accepts: a name listed twice, spaces, a leading dot.
- Give MakeCode's own error positions as `source.code` diagnostics for TypeScript documents.
- Take the passing corpus projects through `buildLinuxArcadeApplication`, run the packaged program
  and compare its frames with the audit's.

Files: `scripts/native-app-linux.mjs`, `scripts/probes/arcade-linux-aot/build.mjs`, `package.mjs`,
`test/native-app-package/linux-package.test.mjs`, `linux-provider.test.mjs` and both runbooks.

**Result.** At `652e8aefbf`, 853 of the 854 passing corpus projects go from an application snapshot
through `buildLinuxArcadeApplication` with the compiled backend and no fallback. Each packaged program
ran from an empty directory without a display, took the audit's button input and exited; all 5,118
frames equal the audit's. The other project, `Elko-Utopia/boss-rush-v1-0-17`, has 1.3 MB of code. The
document limit of 524,288 bytes refuses it before the build. The run was on x86-64 only, with projects
built directly from the corpus and not through the editor's window.
