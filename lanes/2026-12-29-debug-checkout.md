# Debugger checkout budget

Status DONE. Folded into app PR #3082.
Own the contracts checkout in .github/workflows/debugger.yml and its
debug-ci-efficiency regression checks. Preserve the full debugger job,
the installed board engine and the live 8051 WASM check. Address the
checkout timeout on feat/wired-screen-1229.

The contracts job uses sparse checkout and npm caching. Missing 8051
loader, WASM or board adapter now fails before the verdict. The timeout
and full GUI checkout are unchanged.

A fresh sparse worktree materialized 195 of 30,630 files (2.1 MiB).
With the adapter extracted from the locked dae3949f board revision,
all 41 contracts passed serially with zero skips, including live WASM.
Three efficiency tests and ten workflow input checks passed. Hosted
checkout and npm ci timing still need measurement.
