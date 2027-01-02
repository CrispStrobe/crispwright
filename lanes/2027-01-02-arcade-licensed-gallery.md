# Licensed MakeCode Arcade gallery

- Status: DONE.
- Owner: Codex.
- Base: `fa933f60e5`.
- Worktree: `/Volumes/PortableSSD/arcade-gallery.lix0jx/crispwright`.
- Scope: Code action menu and Arcade gallery dialog, reviewed public Arcade source and screenshots, license catalog and route tests, and roadmap for a shared CrispEmu catalog. The compatibility importer and compiler semantics are outside this lane.


The private inventory was reviewed at source-license level. All 184 Arcade
entries point to one pinned upstream MIT revision. Only reviewed public source
from that revision enters the three-item gallery. The private audit remains
local. The title, adapted source and gameplay screenshot hashes are pinned in
the public catalog.

Three focused gallery tests and both JSX parses passed. CrispWright's normal
PXT worker glue compiled each gallery project against its pinned SDK.
Crisp Arcade's headless native runtime executed the three projects and captured
the actual frames. Hosted CI and a packaged GUI build were skipped.
