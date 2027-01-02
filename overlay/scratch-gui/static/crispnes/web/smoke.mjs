// Node.js smoke test for dist/web/crispnes.{mjs,wasm} (CrispWright Wasm interface)
// SPDX-License-Identifier: MIT

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import createCrispNES from "../dist/web/crispnes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const demoPath = path.join(__dirname, "..", "tests", "demo_rom", "crispnes_demo.nes");
const romBytes = fs.readFileSync(demoPath);

const mod = await createCrispNES();
const h = mod._cnes_web_create(44100);
if (!h) throw new Error("cnes_web_create failed");

const romPtr = mod._malloc(romBytes.length);
mod.HEAPU8.set(romBytes, romPtr);
const rc = mod._cnes_web_load_rom(h, romPtr, romBytes.length);
mod._free(romPtr);
if (rc !== 0) throw new Error(`cnes_web_load_rom failed: ${rc}`);

// Run 5 frames idle, then press A + Right for 5 frames
for (let i = 0; i < 5; i++) {
  mod._cnes_web_step_frame(h);
}
mod._cnes_web_set_input(h, 0, (1 << 0) | (1 << 7)); // A + Right
mod._cnes_web_audio_clear(h);
for (let i = 0; i < 5; i++) {
  mod._cnes_web_step_frame(h);
}

const w = mod._cnes_web_fb_width();
const ht = mod._cnes_web_fb_height();
const fbPtr = mod._cnes_web_fb_rgba_ptr(h);
const fb = mod.HEAPU32.subarray(fbPtr >>> 2, (fbPtr >>> 2) + w * ht);
let nonBlack = 0;
for (let i = 0; i < fb.length; i++) {
  if ((fb[i] & 0x00FFFFFF) !== 0) nonBlack++;
}
const audioCount = mod._cnes_web_audio_count(h);
const audioPtr = mod._cnes_web_audio_ptr(h);
const audio = mod.HEAP16.subarray(audioPtr >>> 1, (audioPtr >>> 1) + audioCount);
let audioEnergy = 0;
for (let i = 0; i < audio.length; i++) audioEnergy += Math.abs(audio[i]);

const stateSize = mod._cnes_web_state_size();
const statePtr = mod._malloc(stateSize);
const savedLen = mod._cnes_web_save_state(h, statePtr, stateSize);
const loadedRc = mod._cnes_web_load_state(h, statePtr, savedLen);
mod._free(statePtr);

mod._cnes_web_destroy(h);

console.log(`WASM smoke: ${w}x${ht}, nonBlackPx=${nonBlack}, audioSamples=${audioCount}, audioEnergy=${audioEnergy}, state=${savedLen}B (load=${loadedRc})`);
if (w !== 256 || ht !== 240 || nonBlack < 5000 || audioCount < 1500 || audioEnergy < 10000 || loadedRc !== 0) {
  throw new Error("WASM smoke assertions failed!");
}
console.log("WASM SMOKE PASSED!");
