# MakeCode Arcade browser applications

Codex claims the NA-08 Arcade browser export and the browser side of
NA-04 in the isolated `codex/arcade-web-app` worktree from `2ab98c9a85f0`.
**Status: DONE**

Compare the CrispBASIC SDL and other game hosts, then build a standalone
web application from the existing Arcade compiled backend. Exercise real
browser rendering, keyboard and touch events, sound, storage, lifecycle
and refusal paths. Keep Linux packaging and supplier pins unchanged.

Scope covers `scripts/probes/arcade-web/`, focused `test/arcade-web-*`
tests, `docs/ARCADE-WEB.md` and its roadmap link. Reuse the compiled
Arcade backend through its existing interfaces. No change to #3046.

[Claim #3049](https://github.com/CrispStrobe/crispwright/pull/3049) merged
at `821ec4fac7f4`. Three focused tests passed. The [browser checks](../docs/ARCADE-WEB.md)
passed on Chromium 151, Firefox 153 and WebKit 26.5 with one GET, five
launches each, matching colors and nonzero PCM. Star Ferry also ran from
disk in all three engines. A Python smoke test and a denied-storage check
passed in Chromium. Physical mobile devices and speakers remain untested.
