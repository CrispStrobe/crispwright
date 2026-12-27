# MakeCode Arcade browser applications

Codex claims the NA-08 Arcade browser export and the browser side of
NA-04 in the isolated `codex/arcade-web-app` worktree from `2ab98c9a85f0`.
**Status: ACTIVE**

Compare the CrispBASIC SDL and other game hosts, then build a standalone
web application from the existing Arcade compiled backend. Exercise real
browser rendering, keyboard and touch events, sound, storage, lifecycle
and refusal paths. Keep Linux packaging and supplier pins unchanged.

Scope covers `scripts/probes/arcade-web/`, focused `test/arcade-web-*`
tests, `docs/ARCADE-WEB.md` and its roadmap link. Reuse the compiled
Arcade backend through its existing interfaces. No change to #3046.
