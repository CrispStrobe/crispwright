# Gallery worker compatibility sources

These fixtures were verified against `CrispStrobe/extensions` commit
`102b42f7852298fd8cb9f1d6459cec6bcea73d51`. Each source retains its upstream
license and attribution header. Preserve its bytes, including CRLF in
`Clay/htmlEncode.js`.

Before updating the commit in `gallery-worker-compat.json`, compare each
case's source with the new `repo` SHA-256 in `gallery-pins.json`. If a source
changed, update the fixture and measure the case again. Run
`node --test test/gallery-worker-compat.test.mjs` to check the revision,
all per-file hashes and behavior in both execution environments.

The fixtures make the runtime proof deterministic and offline. Adding a source
here does not migrate it: the case fixture and generator-owned
`RUNTIME_WORKER_PROVEN` policy must also name it, and all three are compared by
the test.
