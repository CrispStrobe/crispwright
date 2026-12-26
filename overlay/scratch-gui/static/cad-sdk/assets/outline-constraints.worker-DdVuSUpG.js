const r = new URL("" + new URL("sketch-constraints.dart-CCF9o2w7.js", import.meta.url).href, import.meta.url);
let e;
self.onmessage = async ({ data: s }) => {
  try {
    await (e ?? (e = import(
      /* @vite-ignore */
      r.href
    ))), self.postMessage(JSON.parse("drawing" in s ? solveBrickwrightDrawing(JSON.stringify(s.drawing)) : solveBrickwrightOutline(JSON.stringify(s))));
  } catch {
    self.postMessage({ status: "unavailable" });
  }
};
