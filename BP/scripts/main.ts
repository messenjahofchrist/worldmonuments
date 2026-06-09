import { system, world } from "@minecraft/server";
import { updatePlayerRegion } from "./services/regions.js";
import { nearbyMonumentName, placeStructuresOnce } from "./services/monuments.js";
import { giveStarterKitIfNeeded, handleItemUse } from "./services/vehicles.js";

/**
 * World Monuments - entry point.
 *
 * This file only WIRES things together. All real behavior lives in `services/`
 * and all the content lives in `data/`. Keep it that way: add countries/monuments
 * by editing data, not this file.
 */

/** How often (in ticks) we re-check each player's position. 20 ticks = 1 second. */
const POLL_INTERVAL_TICKS = 10;

let bootstrapped = false;

// --- Main loop: region welcome messages + monument name banners --------------
system.runInterval(() => {
	// One-time setup on the first tick after the world is ready.
	if (!bootstrapped) {
		bootstrapped = true;
		placeStructuresOnce();
	}

	for (const player of world.getAllPlayers()) {
		// v1 is Overworld-only: regions/monuments use X/Z, so skip other dimensions
		// to avoid false "Welcome to ..." messages at the same coordinates elsewhere.
		if (player.dimension.id !== "minecraft:overworld") continue;

		updatePlayerRegion(player);

		const monument = nearbyMonumentName(player);
		if (monument !== undefined) {
			player.onScreenDisplay.setActionBar(`§b◉ ${monument}`);
		}
	}
}, POLL_INTERVAL_TICKS);

// --- One-time starter vehicles on first join ---------------------------------
world.afterEvents.playerSpawn.subscribe((event) => {
	if (event.initialSpawn) {
		giveStarterKitIfNeeded(event.player);
	}
});

// --- Car Key -> summon the car -----------------------------------------------
world.afterEvents.itemUse.subscribe(handleItemUse);
