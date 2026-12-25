# Native Arcade: extensions, classes, records and arguments, 2026-12-24

Claude (MakeCode completeness session) claims one coordinated MC-AUDIT/MC-LOWER
round from `b0e6b2d9`, worked in three parallel branches. **Status: DONE**

The baseline is 657 of 1,199. Of the 325 projects with a compile blocker, 147 stop
on an extension the probe does not take, and about 60 on classes, records and
argument types.

- **`feat/arcade-aot-extensions`**: compile the sources and images of extensions as
  part of the project. Each one is locked to an exact commit and file hashes.
  Packages bundled with the pinned Arcade SDK come from that SDK. Other versions
  stay refused by name.
- **`feat/arcade-aot-classes`**: class fields without a first value, class constructors,
  methods, getters, inheritance and lists of class objects.
- **`feat/arcade-aot-records-args`**: record fields, argument and result types, Boolean and
  integer expressions, namespaces declared more than once, and the nine projects
  that stop while running.

Advertised package support does not change. Each branch adds pinned PXT comparisons.
One full corpus run qualifies the combined round.

**Result:** #3005 merged the locked extensions and a second backend that translates the
program pinned PXT compiles. The classes and records work went into the source
lowerer. The compiled-first PR makes the second backend the default for
projects; `--backend=compiled|source` chooses one. The corpus passes 831 of 1,199,
where 840 counted ten projects that start nothing or stop in MakeCode as well. 828 of
the 831 match PXT on every compared frame. `docs/ARCADE-LINUX-AOT-PROBE.md` names the
other three, which have no full comparison.
