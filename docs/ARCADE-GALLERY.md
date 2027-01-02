# Licensed Arcade gallery

The first gallery is in **Code → ⋯ → Arcade gallery** for Scratch-stage projects.
**Play** compiles the chosen sample with CrispWright's normal pinned MakeCode
SDK and opens the simulator. The game source, screenshots and notices are in
[the portable catalog](../overlay/scratch-gui/static/arcade-gallery/catalog.json).

## Audit

The private compatibility manifest records 184 Arcade source samples under MIT.
They all reference the same [Microsoft pxt-arcade revision](https://github.com/microsoft/pxt-arcade/tree/8ae4f42df2b2f4a0472b0da04c3cdcd3438dbb02).
The pinned Git tree includes every referenced documentation page. The corpus
contains 14 example fragments, 43 tutorial fragments, 123 course fragments,
and four lesson fragments. Some even share one document. Source provenance does
not establish that every fragment is a standalone redistributable game.

- **Tier A** requires verified non-copyleft terms for all distributed code and
  assets, plus the required notices. The first three entries are MIT.
- **Tier B** admits copyleft where distribution can fulfill the applicable
  notices, license terms and corresponding-source duties. Publish such bundles
  independently and make them opt-in. The audited manifest lists no copyleft
  Arcade source, and the starter contains no Tier B entries.
- Unclear licensing, recognizable third-party game assets, and terms that
  restrict the intended redistribution remain outside the gallery.

Each new game needs a source provenance check, inspection of images, fonts,
sounds and the resolved dependency tree, an attributable screenshot from an
actual run, and a smoke check of its controls. An SDK license does not license
an independently authored project merely because it was created with that SDK.

## CrispEmu

Adopt the same pinned JSON catalog and game files when CrispEmu offers an
Arcade player. The shared fields describe source, license, screenshot and
content digests. CrispEmu should use its own qualified launch route, while
preserving the game identity and attribution.
