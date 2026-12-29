# CrispEmu processor lab in Machines

Status DONE. Codex in /Volumes/PortableSSD/cw-crispemu-lab-1229 based on
61f78b75a9ae18f3bbfcdd41350b5dc307c1f519. Extend the existing CPU
and PC consumer work in #3088. Own the standalone player controls in both
machine-manager.jsx copies, lab staging and inventory, portable player
packaging, focused lab tests and docs/REUSABLE-EMULATORS.md. Preserve the
separate wired keyboard help lane and the existing CPU and PC pins.

PR #3088 includes all 12 processor profiles, trace and both existing
players. All 92 focused tests passed. Windowless WebKit exercised the
players staged from both the pinned network sources and the local release.
Full app packaging and hosted checks remain separate.
