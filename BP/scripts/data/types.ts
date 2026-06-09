/**
 * Shared data shapes for World Monuments.
 *
 * The whole add-on is data-driven: to add a country, state/province, city, or
 * monument you only edit `regions.ts` / `monuments.ts` below - never the logic.
 */

/** A horizontal point (X/Z). Y is intentionally ignored for region bounds. */
export interface Vec2 {
	x: number;
	z: number;
}

/** A full world position. */
export interface Vec3 {
	x: number;
	y: number;
	z: number;
}

export type RegionKind = "country" | "state" | "city";

export interface Region {
	/** Unique id, e.g. "france", "france-idf", "france-idf-paris". */
	id: string;
	/** Display name shown in the "Welcome to ..." message. */
	name: string;
	kind: RegionKind;
	/**
	 * Parent region id. A city's parent is a state; a state's parent is a
	 * country. Top-level countries have no parent. This chain is how the system
	 * figures out which country/state you are in from the smallest box you stand in.
	 */
	parentId?: string;
	/**
	 * Axis-aligned bounds on the X/Z plane (inclusive). Y is ignored, so a region
	 * covers all heights. Boxes should nest: city box inside state box inside country box.
	 */
	min: Vec2;
	max: Vec2;
}

export interface Monument {
	/** Unique id, e.g. "eiffel-tower". */
	id: string;
	/** Display name shown when a player is nearby. */
	name: string;
	/** Region this monument sits in (usually a city id). For your reference / future use. */
	regionId: string;
	/** World position of the monument marker (and structure origin, if any). */
	pos: Vec3;
	/**
	 * OPTIONAL. When you have a built structure, set this to the loadable
	 * structure name (e.g. "wm:eiffel_tower"). On first world load the system runs
	 * `/structure load <structureId> <x> <y> <z>` to place it.
	 * Leave it undefined to use a "name banner only" placeholder for now.
	 */
	structureId?: string;
}
