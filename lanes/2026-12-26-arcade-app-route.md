# Native Arcade: the route a user takes, 2026-12-26

Claude (MakeCode completeness session) claims the Linux package route for the corpus passes, after
`fix/arcade-long-play`. **Status: CLAIMED**

- Build a document without `pxt.json` with the compiled backend by default, as projects are. The
  bounded parser stays the fallback and can still be chosen.
- Accept project file names that MakeCode accepts: a name listed twice, spaces, a leading dot.
- Give MakeCode's own error positions as `source.code` diagnostics for TypeScript documents.
- Take the passing corpus projects through `buildLinuxArcadeApplication`, run the packaged program
  and compare its frames with the audit's.

Files: `scripts/native-app-linux.mjs`, `scripts/probes/arcade-linux-aot/build.mjs`, `package.mjs`,
`test/native-app-package/linux-package.test.mjs`, `linux-provider.test.mjs` and both runbooks.
