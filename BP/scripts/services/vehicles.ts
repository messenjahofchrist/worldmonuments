import { EntityInventoryComponent, ItemStack, ItemUseAfterEvent, Player } from "@minecraft/server";

/**
 * Vehicles for v1:
 *  - Vanilla boat + minecart, handed out (with a Car Key) as a one-time starter kit.
 *  - A custom drivable "Car" entity (wm:car), summoned by right-clicking the Car Key.
 *
 * The starter kit uses the inventory API (not /give), so it works even without cheats.
 */

const STARTER_KIT_KEY = "wm:starterKitGiven";
const CAR_KEY_ITEM = "wm:car_key";
const CAR_ENTITY = "wm:car";

function giveItem(player: Player, typeId: string, amount = 1): void {
	const inventory = player.getComponent("minecraft:inventory") as EntityInventoryComponent | undefined;
	inventory?.container?.addItem(new ItemStack(typeId, amount));
}

/** Hand out the starter vehicles the first time a player ever spawns. */
export function giveStarterKitIfNeeded(player: Player): void {
	if (player.getDynamicProperty(STARTER_KIT_KEY) === true) return;
	player.setDynamicProperty(STARTER_KIT_KEY, true);

	giveItem(player, "minecraft:oak_boat");
	giveItem(player, "minecraft:minecart");
	giveItem(player, CAR_KEY_ITEM);

	player.sendMessage("§aStarter vehicles added! Boats and minecarts are also craftable. Right-click the §eCar Key§a to summon a car.");
}

/** Summon a car when the player right-clicks the Car Key. */
export function handleItemUse(event: ItemUseAfterEvent): void {
	if (event.itemStack?.typeId !== CAR_KEY_ITEM) return;

	const player = event.source;
	player.dimension.spawnEntity(CAR_ENTITY, player.location);
	player.sendMessage("§aYour car has arrived. Get in to drive!");
}
