# CrispBASIC job time budgets

Status ACTIVE. Codex in basic-ci-1229 from 23b36d8727.
Own the PicoBB and WASM time budgets and dependency installation in
.github/workflows/crispbasic.yml and focused CI tests. Preserve every
browser, interpreter, native parity and hardware test. On PR 3083,
PicoBB exhausted 25 minutes installing dependencies and the WASM job
reached the 20-minute limit during the CrispLib circuit tests.
