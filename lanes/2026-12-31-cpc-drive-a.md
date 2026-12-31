# Shared CPC drive A

- Owner: Codex
- Worktree: `/Volumes/PortableSSD/crispwright-c64-drive8-20261230`
- Base: `3f558fa4c71d20bfa833a48255a8513cff493e1a`
- Status: DONE on the adoption candidate
- Scope: Chips shared CPC DSK media service, CrispEmu consumer, and CrispWright Chips pin, retro sessions, Code and Controller drive controls and focused tests.
- Qualification: same published modules in both apps, CPC guest FDC writes and exported sector bytes, C64 regression coverage.

- Supplier distribution: `6162ed2ed18191d9e7d92cf58ef9ccc147a9ec2a`.
- Local qualification: 104 CrispWright retro and Controller tests passed with the pinned board source. The Code assembly test verifies a real FDC write, owned export, and a rejected swap. Both source mirrors and shared runtime assets match.
- Hosted qualification: default PR source checks, with no optional CI tier.
