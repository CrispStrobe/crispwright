# Linux Arcade extended inputs and slow games

Codex claims the MC-AUDIT and MC-LOWER follow-up to #3037 from
`afadfb845f9d` on `codex/arcade-expanded-play`. **Status: ACTIVE**

Exercise additional independently sourced Arcade programs and investigate
the four incomplete long-play traces. Keep the existing manifest stable.
Check the real pinned simulator before attributing failures to Linux and
measure changes on unchanged projects, including negative controls.

Scope covers the audit and compiled runtime under
`scripts/probes/arcade-linux-aot/`, focused Linux Arcade tests and
`notes/makecode-linux-audit.md`. The app provider changes in #3033
remain separate. No collected projects or private manifests in the repo.
