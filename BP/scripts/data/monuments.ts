import type { Monument } from "./types.js";

/**
 * SEED DATA - one monument per example city.
 *
 * For now every monument is a "name banner only" placeholder: when a player walks
 * within range, its name shows on the action bar. No structure is built yet.
 *
 * WHEN YOU HAVE A BUILT STRUCTURE:
 *  1. Save/export it as a structure named e.g. "wm:eiffel_tower" (see README).
 *  2. Set `structureId: "wm:eiffel_tower"` on that monument below.
 *  3. On the next fresh world load the system places it at `pos` automatically.
 *
 * `pos.y` is the ground height to place at. Adjust it to match your terrain.
 */
export const monuments: Monument[] = [
	{ id: "eiffel-tower", name: "Eiffel Tower", regionId: "france-idf-paris", pos: { x: 200, y: 64, z: 200 } },
	{ id: "notre-dame-garde", name: "Notre-Dame de la Garde", regionId: "france-provence-marseille", pos: { x: 300, y: 64, z: 700 } },
	{ id: "statue-of-liberty", name: "Statue of Liberty", regionId: "usa-ny-nyc", pos: { x: 1200, y: 64, z: 200 } },
	{ id: "golden-gate-bridge", name: "Golden Gate Bridge", regionId: "usa-ca-sf", pos: { x: 1200, y: 64, z: 700 } },
];
