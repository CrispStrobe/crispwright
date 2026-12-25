// SPDX-License-Identifier: BSD-3-Clause
// The CAD's Sketch button opens the sketcher in the 3D view. The dialog that takes a sketch as numbers is beside it, in the
// menu "More sketch tools"; a saved sketch is extruded with the arrow tool, a panel named Extrude.

/** Open the dialog "Sketch and extrusion". `press` is `tap` on touch contexts, `click` otherwise. */
export async function openSketchForm (page, press = 'tap') {
    await page.locator('summary[aria-label="More sketch tools"]')[press]();
    await page.getByRole('button', {name: 'Sketch by numbers', exact: true})[press]();
    await page.getByRole('dialog', {name: 'Sketch and extrusion'}).waitFor();
}

async function applyTool (page, title, label, value, press) {
    const panel = page.getByRole('region', {name: title, exact: true});
    const input = panel.getByRole('textbox', {name: label, exact: true});
    await input.fill(String(value));
    await input.press('Tab');
    await page.locator(`[role="region"][aria-label="${title}"][data-phase="exact"]`).waitFor({timeout: 90_000});
    await panel.getByRole('button', {name: 'Apply', exact: true})[press]();
    await panel.waitFor({state: 'hidden', timeout: 90_000});
    await page.evaluate(() => window.__bwCad.editor.whenIdle());
}

/** The open Extrude tool: type the distance, wait for the exact result, apply. */
export const applyExtrude = (page, distance, press = 'tap') => applyTool(page, 'Extrude', 'Distance', distance, press);

/** The open Revolve tool: the same with the angle. The axis is the left side of the sketch. */
export const applyRevolve = (page, angle, press = 'tap') => applyTool(page, 'Revolve', 'Angle', angle, press);
