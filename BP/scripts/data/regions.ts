import type { Region } from "./types.js";

/**
 * SEED DATA - replace/extend with the real countries, states, and cities you build.
 *
 * Layout (top-down X/Z map) used by these examples so you can test border crossings:
 *
 *        Z=0 ........................ Z=500 ....................... Z=1000
 *   X=0   +-----------------------------+-----------------------------+
 *         |  France / Ile-de-France     |  France / Provence          |
 *         |     (Paris ~200,200)        |    (Marseille ~300,700)     |
 *   X=1000+-----------------------------+-----------------------------+
 *         |  USA / New York             |  USA / California           |
 *         |     (NYC ~1200,200)         |    (San Francisco ~1200,700)|
 *   X=2000+-----------------------------+-----------------------------+
 *
 *  - Cross X=1000  -> country change (France <-> USA)
 *  - Cross Z=500   -> state change (within the same country)
 *
 * RULES when adding your own:
 *  - Give every region a unique `id`.
 *  - Set `parentId` so cities point to their state and states point to their country.
 *  - Make boxes nest: a city box must sit inside its state box, inside its country box.
 */
export const regions: Region[] = [
	// ----- France -------------------------------------------------------------
	{ id: "france", name: "France", kind: "country", min: { x: 0, z: 0 }, max: { x: 1000, z: 1000 } },

	{ id: "france-idf", name: "Ile-de-France", kind: "state", parentId: "france", min: { x: 0, z: 0 }, max: { x: 1000, z: 500 } },
	{ id: "france-idf-paris", name: "Paris", kind: "city", parentId: "france-idf", min: { x: 100, z: 100 }, max: { x: 300, z: 300 } },

	{ id: "france-provence", name: "Provence", kind: "state", parentId: "france", min: { x: 0, z: 500 }, max: { x: 1000, z: 1000 } },
	{ id: "france-provence-marseille", name: "Marseille", kind: "city", parentId: "france-provence", min: { x: 200, z: 600 }, max: { x: 400, z: 800 } },

	// ----- United States ------------------------------------------------------
	{ id: "usa", name: "United States", kind: "country", min: { x: 1000, z: 0 }, max: { x: 2000, z: 1000 } },

	{ id: "usa-ny", name: "New York", kind: "state", parentId: "usa", min: { x: 1000, z: 0 }, max: { x: 2000, z: 500 } },
	{ id: "usa-ny-nyc", name: "New York City", kind: "city", parentId: "usa-ny", min: { x: 1100, z: 100 }, max: { x: 1300, z: 300 } },

	{ id: "usa-ca", name: "California", kind: "state", parentId: "usa", min: { x: 1000, z: 500 }, max: { x: 2000, z: 1000 } },
	{ id: "usa-ca-sf", name: "San Francisco", kind: "city", parentId: "usa-ca", min: { x: 1100, z: 600 }, max: { x: 1300, z: 800 } },
];
