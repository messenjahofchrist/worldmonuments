import { Player, world } from "@minecraft/server";
import { regions } from "../data/regions.js";
import type { Region, RegionKind } from "../data/types.js";

/**
 * Region detection + "Welcome to ..." messages.
 *
 * Bedrock has no native "entered a region" event, so `main.ts` polls each player
 * on a short interval and calls `updatePlayerRegion`. We remember each player's
 * last country/state in dynamic properties (which persist across sessions) and
 * only announce when it actually changes.
 */

const LAST_COUNTRY_KEY = "wm:lastCountryId";
const LAST_STATE_KEY = "wm:lastStateId";

// Pre-index regions for fast parent lookups.
const byId = new Map<string, Region>(regions.map((r) => [r.id, r]));

function area(r: Region): number {
	return (r.max.x - r.min.x) * (r.max.z - r.min.z);
}

function contains(r: Region, x: number, z: number): boolean {
	return x >= r.min.x && x <= r.max.x && z >= r.min.z && z <= r.max.z;
}

/** The smallest (most specific) region the point is inside, or undefined. */
function innermostAt(x: number, z: number): Region | undefined {
	let best: Region | undefined;
	for (const r of regions) {
		if (contains(r, x, z) && (best === undefined || area(r) < area(best))) {
			best = r;
		}
	}
	return best;
}

/** Walk the parent chain from `region` up to the first ancestor of the given kind. */
function ancestorOfKind(region: Region | undefined, kind: RegionKind): Region | undefined {
	let current = region;
	while (current !== undefined) {
		if (current.kind === kind) return current;
		current = current.parentId !== undefined ? byId.get(current.parentId) : undefined;
	}
	return undefined;
}

function showWelcome(player: Player, name: string, subtitle?: string): void {
	player.onScreenDisplay.setTitle(`Welcome to ${name}`, {
		subtitle: subtitle,
		fadeInDuration: 10,
		stayDuration: 50,
		fadeOutDuration: 10,
	});
}

/**
 * Recompute the player's country/state from their position and announce any change.
 * Called every poll tick from `main.ts`.
 */
export function updatePlayerRegion(player: Player): void {
	const { x, z } = player.location;
	const inner = innermostAt(x, z);
	const country = ancestorOfKind(inner, "country");
	const state = ancestorOfKind(inner, "state");

	const countryId = country?.id ?? "";
	const stateId = state?.id ?? "";

	const prevCountry = player.getDynamicProperty(LAST_COUNTRY_KEY) as string | undefined;
	const prevState = player.getDynamicProperty(LAST_STATE_KEY) as string | undefined;

	const countryChanged = countryId !== prevCountry;
	const stateChanged = stateId !== prevState;

	if (countryChanged) {
		player.setDynamicProperty(LAST_COUNTRY_KEY, countryId);
	}
	if (stateChanged) {
		player.setDynamicProperty(LAST_STATE_KEY, stateId);
	}

	// Prefer the country banner when both change at once (e.g. crossing a border),
	// and show the state as the subtitle. Otherwise announce whichever changed.
	if (countryChanged && country !== undefined) {
		showWelcome(player, country.name, state?.name);
		world.sendMessage(`§e${player.name} arrived in ${country.name}${state ? ", " + state.name : ""}.`);
	} else if (stateChanged && state !== undefined) {
		showWelcome(player, state.name, country?.name);
	}
}
