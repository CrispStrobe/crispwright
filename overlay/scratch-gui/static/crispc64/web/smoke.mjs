// Node.js smoke test for dist/web/crispc64.{mjs,wasm} (CrispWright Wasm interface)
// SPDX-License-Identifier: MIT

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import createCrispC64 from "../dist/web/crispc64.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const basic   = fs.readFileSync(path.join(root, "roms", "basic.bin"));
const kernal  = fs.readFileSync(path.join(root, "roms", "kernal.bin"));
const chargen = fs.readFileSync(path.join(root, "roms", "chargen.bin"));
const demo    = fs.readFileSync(path.join(root, "tests", "demo_prg", "crispc64_demo.prg"));

const mod = await createCrispC64();
const h = mod._c64_web_create(44100);
if (!h) throw new Error("c64_web_create failed");

const pB = mod._malloc(8192), pK = mod._malloc(8192), pC = mod._malloc(4096);
mod.HEAPU8.set(basic, pB);
mod.HEAPU8.set(kernal, pK);
mod.HEAPU8.set(chargen, pC);
if (mod._c64_web_set_roms(h, pB, pK, pC) !== 0) throw new Error("set_roms failed");
mod._free(pB); mod._free(pK); mod._free(pC);

// Boot open BASIC/KERNAL for 50 frames
for (let i = 0; i < 50; i++) mod._c64_web_step_frame(h);

// Load MIT demo PRG + simulate Joy2 Right + Fire
const pD = mod._malloc(demo.length);
mod.HEAPU8.set(demo, pD);
if (mod._c64_web_load_prg(h, pD, demo.length, 1) !== 0) throw new Error("load_prg failed");
mod._free(pD);

mod._c64_web_audio_clear(h);
mod._c64_web_set_joystick(h, 2, (1 << 3) | (1 << 4));
for (let i = 0; i < 10; i++) mod._c64_web_step_frame(h);

const w = mod._c64_web_fb_width();
const ht = mod._c64_web_fb_height();
const fbPtr = mod._c64_web_fb_rgba_ptr(h);
const fb = mod.HEAPU32.subarray(fbPtr >>> 2, (fbPtr >>> 2) + w * ht);
const colors = new Set();
for (let i = 0; i < fb.length; i++) colors.add(fb[i]);

const ac = mod._c64_web_audio_count(h);
const ap = mod._c64_web_audio_ptr(h);
const aud = mod.HEAP16.subarray(ap >>> 1, (ap >>> 1) + ac);
let energy = 0;
for (let i = 0; i < aud.length; i++) energy += Math.abs(aud[i]);

mod._c64_web_destroy(h);
console.log(`C64 WASM smoke: ${w}x${ht}, distinctColors=${colors.size}, audioSamples=${ac}, audioEnergy=${energy}`);
if (w !== 384 || ht !== 240 || colors.size < 3 || ac < 3500 || energy < 500000) {
  throw new Error("CrispC64 WASM smoke assertions failed!");
}
console.log("CRISPC64 WASM SMOKE PASSED!");
