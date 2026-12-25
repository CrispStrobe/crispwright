# Native Arcade package: full compiler inventory and the compiled backend, 2026-12-25

Claude (MakeCode completeness session) claims two steps on the Linux Arcade package
from `7c8fc64f`. **Status: DONE**

**1. `fix/arcade-package-inventory`**

- `manifest.json` lists the files that made the program, and the builder refuses when one
  changes during a build. The list was written by hand and is behind: `compiler.mjs`,
  `extensions.mjs`, `extension-lock.json`, `sdk-names.json` and the `lower-*` modules for
  captures, namespaces, playables and references are missing. Add them as a new layout.
  Packages built earlier still verify.
- A test derives the list from the imports, so the next module cannot be left out.

**2. `feat/arcade-package-compiled`**

- `package.mjs --backend=compiled|source`, and the same choice in the Linux provider. The
  manifest names the backend, its runtime files and the pinned PXT inputs. The package
  carries the MakeCode licence notices, because `generated/game.c` then holds SDK code.
- The rule is the one of the build command: a project is built from the program PXT compiles,
  and from its source when PXT refuses it.
- The provider's version changes with its default. Advertised support stays experimental.

Files: `scripts/probes/arcade-linux-aot/package*.mjs`, `scripts/native-app-linux.mjs`,
`test/native-app-package/linux-*.test.mjs` and the package section of the runbook.

**Result:** both steps are in one PR. A package is built from the program PXT compiles, and
from the source when PXT refuses the project; `--backend` picks one and the manifest names
it. Compiled packages carry the MakeCode licence notices and a layout of their own. The
provider keeps version `1`, because its input did not change: a new host ABI,
`brickwright-arcade-compiled-sdl2-v1`, marks compiled builds, and a build pinned to the older
ABI still goes through the source lowerer. Earlier packages still verify. Advertised support
stays experimental.
