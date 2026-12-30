# Wired 386DX keyboard editing

Status DONE on PR #3082. The keyboard boot sector guards the prompt,
tracks the current row through automatic wrap and supports Left, Right,
Home, End and Delete in overwrite mode. Machines describes the keys in
English and German. The 270-byte program is assembled from the fixture.

The previous disk returned TYPEx after Backspace and X. The scheduled
i80386dx-pc verifier passed on the pinned sources with 71 parts, 2,562
wires and 11,769,891 phases. Checks include the prompt boundary, overwrite,
Delete, line movement, tab wrap, halt and the original disk image.
All 21 wired machine tests passed. Both tracked mirrors matched.
