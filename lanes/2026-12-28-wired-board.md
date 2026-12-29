# Wired network board adoption and source qualification

Status DONE. Codex in local/386-board-1228 at 10872cea3bfc238f08ba80ed7e624ad9249851a1,
isolated in /private/tmp/cw-386-board-1228. Fold into #3065.
Advance only the Board fields of the manifests, locks, pin, fingerprints
and dependent provenance to cw-board #991. Leave Circuit UI adoption with
the schematic lane. Extend scripts/verify-wired-386dx.mjs for the NE2000
Controller route and repair the two tracked GUI mirrors missed in the
completed ACK replay intake that broke the hosted source gate.

Board 3f884c85 passed upstream test, vectors, vectors186, corpus, qualify
and x86-xv6. Its package metadata is unchanged. The two lock entries follow
the merged Circuit UI lock at 0ebc548d, keeping the GUI production scope.
Both manifests and locks passed pin:packages --check. Regenerated the
41-row Board census. Verified all 24 CrispLib Circuit assets, the ACK
manifest mirror and the four pin fingerprint cases. The ACK importer
mirror now matches its authoritative overlay at 4ba1d9a021.

Circuit UI #328 merged at 0ebc548d. Its package adoption remains with the
schematic lane. The wired verification script now checks the Controller
disk, IRQ3 wire, packet exchange, halt and retired input when both suppliers
are available. Guest verification is separate from the metadata tests.
