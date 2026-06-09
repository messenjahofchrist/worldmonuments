import { Player, world } from "@minecraft/server";
import { monuments } from "../data/monuments.js";

/**
 * Monuments have two parts:
 *  1. A "name banner": when a player is within range, the monument name shows on
 *     their action bar (terrain-independent, works everywhere). Driven each poll
 *     tick from `main.ts` via `nearbyMonumentName`.
 *  2. Optional built structures: monuments that set `structureId` are placed once
 *     on first world load via the vanilla `/structure load` command.
 */

/** How close (in blocks, horizontal distance) before the name banner appears. */
const PROXIMITY_RADIUS = 24;

/** Marks (on the world) that one-time structure placement has already happened. */
const STRUCTURES_PLACED_KEY = "wm:structuresPlaced";

function horizontalDistance(ax: number, az: number, bx: number, bz: number): number {
	const dx = ax - bx;
	const dz = az - bz;
	return Math.sqrt(dx * dx + dz * dz);
}

/** Name of the nearest monument within range of the player, or undefined. */
export function nearbyMonumentName(player: Player): string | undefined {
	const { x, z } = player.location;
	let closest: string | undefined;
	let closestDist = PROXIMITY_RADIUS;
	for (const m of monuments) {
		const dist = horizontalDistance(x, z, m.pos.x, m.pos.z);
		if (dist <= closestDist) {
			closestDist = dist;
			closest = m.name;
		}
	}
	return closest;
}

/**
 * Place every monument that has a `structureId`, exactly once per world.
 * No-op in the starter setup (no structures defined yet).
 */
export function placeStructuresOnce(): void {
	if (world.getDynamicProperty(STRUCTURES_PLACED_KEY) === true) return;

	const overworld = world.getDimension("overworld");
	for (const m of monuments) {
		if (m.structureId === undefined) continue;
		try {
			overworld.runCommand(`structure load "${m.structureId}" ${m.pos.x} ${m.pos.y} ${m.pos.z}`);
		} catch (error) {
			console.warn(`[WorldMonuments] Could not load structure "${m.structureId}": ${error}`);
		}
	}

	world.setDynamicProperty(STRUCTURES_PLACED_KEY, true);
}
