# Arcade Android export and Star Ferry on Pages

Codex claims the Arcade application follow-up from `9d81c207e7d0` in
the isolated `codex/arcade-android-pages` worktree. **Status: DONE**

Provide Star Ferry through the existing Pages site and an Android build
path for compiled games. Apply MPL 2.0 to our new work, preserve notices,
and keep an independently consumable compiler boundary. If the supplier
moves out, integrate by exact revision after the source has landed there.

Scope covers the Arcade export adapters under `scripts/probes/arcade-web/`
and `scripts/probes/arcade-android/`, the Star Ferry asset or Pages
staging route, Arcade-specific tests and documentation. Any new package
pin is limited to its own entries in the pin and dependency manifests.
Leave the Linux optimization lane and unrelated supplier pins alone.
Check the deployed game, the package contents, platform behavior where
available, and distinguish installation evidence from a successful build.

[Claim #3062](https://github.com/CrispStrobe/crispwright/pull/3062) merged
at `29e0e5dadffb`. The two exporters now use the same reviewed package.
[Star Ferry on Pages](https://crispstrobe.github.io/crisp-arcade/) matched
the published file and responded in Chromium, Firefox and WebKit. Each
also passed five offline launches with the timer extension. The original
web exporter, the new one and Android returned the same PXT program digest
for this repository's Star Ferry source.

[Supplier tests](https://github.com/CrispStrobe/crisp-arcade/actions/runs/52141534313)
covered 19 bundled releases with an empty cache. On an Android 15 x86-64
emulator both apps installed, touch moved the ferry, and a fixture showed
pause, reset and persistent settings after force-stop. The local APK passed
signature and alignment checks. Physical ARM64 playback, speakers, release
signing and iOS remain untested. The existing Linux probe stays independent.
