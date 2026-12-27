# Linux Arcade extended inputs and slow games

Codex claims the MC-AUDIT and MC-LOWER follow-up to #3037 from
`afadfb845f9d` on `codex/arcade-expanded-play`. **Status: DONE**

Exercise additional independently sourced Arcade programs and investigate
the four incomplete long-play traces. Keep the existing manifest stable.
Check the real pinned simulator before attributing failures to Linux and
measure changes on unchanged projects, including negative controls.

Scope covers the audit and compiled runtime under
`scripts/probes/arcade-linux-aot/`, focused Linux Arcade tests and
`notes/makecode-linux-audit.md`. The app provider changes in #3033
remain separate. No collected projects or private manifests in the repo.

Claim #3041 landed at `5af0291c0606`. After separating the runtime work into
[#3050](https://github.com/CrispStrobe/crispwright/pull/3050), all three
extension tests passed locally. All 13,182 comparable frames from 33 added
games and 13 physics examples matched pinned MakeCode. The reviewed
standalone set now has 791 recorded smoke passes across runs. On the separate
speed branch three previous timeouts matched all 4,500 frames. The original bottle-stacking
route remains unverified beyond 480 frames. See
[the audit](../notes/makecode-linux-audit.md#additional-games-and-physics-examples).
