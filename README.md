<<<<<<< HEAD
# World Monuments — Minecraft Bedrock Add-On (v1, Overworld)

A travelable world where you visit famous monuments organized by **country → state/province → city**,
get a **"Welcome to …"** banner when you cross into a new country or state, and obtain **vehicles**
(boat, minecart, and a custom drivable **Car**) to get around.

This is **version 1**, scoped to the **Overworld**. The Nether and the End reuse the same system later.

---

## 1. What v1 actually does

| Feature | Status in v1 |
| --- | --- |
| "Welcome to [country/state]" message on border crossing | ✅ Working (data-driven regions) |
| Monuments shown as a **name banner** when you walk near them | ✅ Working |
| Monuments built from your **imported `.mcstructure` files** | ✅ Ready — auto-placed once you add structure files |
| Vanilla **boat** + **minecart** (craftable + given as a starter kit) | ✅ Working |
| Custom drivable **Car** (craft a *Car Key*, right-click to summon) | ✅ Working |
| Flying **airplane** | ⛔ Deferred (it's genuinely advanced — planned for a later version) |
| Nether / End regions | ⛔ Deferred (same system, more data) |

> **Important reality check:** an add-on adds *code, data, and behavior*. It **cannot sculpt the
> Eiffel Tower for you**. You build/import the actual structures; the add-on places them and handles
> all the logic. Until a monument has a structure, it shows as a name banner.

---

## 2. Project layout

```
WorldMonuments/
├─ config.json              # bridge/dash project config (registers BP, RP, WT)
├─ deno.json                # build commands
├─ README.md                # this file
├─ BP/                      # Behavior Pack — the "brains"
│  ├─ manifest.json
│  ├─ scripts/              # TypeScript (compiled to JS by the build)
│  │  ├─ main.ts            # entry point — wires everything together
│  │  ├─ services/          # logic: regions.ts, monuments.ts, vehicles.ts
│  │  └─ data/              # ★ EDIT THESE to add content ★
│  │     ├─ types.ts        #   shapes
│  │     ├─ regions.ts      #   countries / states / cities (coordinate boxes)
│  │     └─ monuments.ts    #   monument names, positions, optional structureId
│  ├─ entities/car.json     # the Car (rideable + player-controlled)
│  ├─ items/car_key.json    # the Car Key item
│  ├─ recipes/car_key.recipe.json
│  └─ structures/           # ← drop your .mcstructure monument files here
└─ RP/                      # Resource Pack — the "looks"
   ├─ manifest.json
   ├─ entity/car.entity.json
   ├─ models/entity/car.geo.json
   ├─ textures/             # car + car key textures
   └─ texts/en_US.lang      # item/entity names
```

**Design idea:** everything is **data-driven** and **event-driven**. To add a country, state, city,
or monument you only edit the files in `BP/scripts/data/` — you never touch the logic.

---

## 3. Can I test this inside editor.bridge-core.app?

**No.** bridge-core is an *editor/IDE* that helps you write and compile the add-on — **it does not run
Minecraft**. You can edit files there, but to actually *play and test* you must load the add-on into
**Minecraft Bedrock Edition on Windows**. The steps below do exactly that.

---

## 4. One-time setup on this PC

You need two things installed:

### a) Minecraft Bedrock Edition for Windows
Install **"Minecraft for Windows"** (Bedrock) from the **Microsoft Store** or **Xbox Game Pass for PC**,
then launch it once and sign in with your Microsoft account.
> Use the **same Microsoft account** your PlayStation 5 uses — you'll need it for the Realm step later.

### b) Deno (the build tool dash runs on)
The build is driven by **Deno**. Install it (PowerShell):
```powershell
irm https://deno.land/install.ps1 | iex
```
Close and reopen your terminal, then confirm:
```powershell
deno --version
```

---

## 5. Build the add-on

From the project folder (`WorldMonuments/`):

```powershell
# First time only — installs the dash compiler:
deno task install_dash

# Build once, then watch for changes and rebuild automatically:
deno task watch
```

The compiled packs appear in:
```
builds/dev/WorldMonuments BP
builds/dev/WorldMonuments RP
```
Leave `deno task watch` running while you work — every save rebuilds.

---

## 6. Load it into Minecraft (the fast test loop)

Minecraft loads "in-development" packs from a special folder. Copy the built packs there:

```powershell
# Run from the project folder. Adjust nothing — this finds your Minecraft automatically.
$mc = "$env:LOCALAPPDATA\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang"
Copy-Item -Recurse -Force ".\builds\dev\WorldMonuments BP" "$mc\development_behavior_packs\WorldMonuments BP"
Copy-Item -Recurse -Force ".\builds\dev\WorldMonuments RP" "$mc\development_resource_packs\WorldMonuments RP"
Write-Host "Copied. (Re-run this after each rebuild.)"
```

Then in Minecraft:
1. **Play → Create New World.**
2. **Game** tab: set **Game Mode = Creative** and turn **Cheats ON** (so you can `/tp` for testing).
3. **Behavior Packs → My Packs**: activate **WorldMonuments BP** (this auto-activates the resource pack).
   - If prompted about resource packs, activate **WorldMonuments RP** too.
4. Scripts use the **stable** `@minecraft/server` API, so you do **not** need the Beta APIs toggle.
5. **Create** the world and jump in.

> **Iterating quickly:** after you edit code, let `deno task watch` rebuild, re-run the copy command
> above, then in-game type **`/reload`** to reload the behavior pack without leaving the world.
> (For resource/model/texture changes you usually need to leave and re-enter the world.)

---

## 7. What to test (and how)

Make sure **Cheats** are on, then use `/tp` to jump across the example borders.
The example map is laid out like this (top-down, X across / Z down):

```
            Z=0 .................. Z=500 ................. Z=1000
   X=0   ┌────────────────────────┬────────────────────────┐
         │ France / Île-de-France │ France / Provence       │
         │   Paris ≈ (200,200)    │   Marseille ≈ (300,700) │
   X=1000├────────────────────────┼────────────────────────┤
         │ USA / New York         │ USA / California        │
         │   NYC ≈ (1200,200)     │   San Francisco ≈ (1200,700)
   X=2000└────────────────────────┴────────────────────────┘
```

**A. Welcome messages**
- `/tp @s 200 120 200` → **"Welcome to France"** (subtitle *Île-de-France*).
- `/tp @s 1200 120 200` → **"Welcome to United States"** (subtitle *New York*) — country change.
- `/tp @s 800 120 700` → **"Welcome to Provence"** — a *state* change inside the same country.
- Messages only fire when the country/state actually **changes** (no spam if you stand still).

**B. Monument name banners**
- After teleporting near a monument coordinate (e.g. `200 120 200` for the Eiffel Tower), an
  action-bar banner **"◉ Eiffel Tower"** appears when you're within ~24 blocks (horizontally).

**C. Vehicles**
- On your **first spawn** you're given an **Oak Boat**, a **Minecart**, and a **Car Key**.
- **Right-click the Car Key** → a **Car** spawns. Stand on it / interact to ride, then drive with
  **W/A/S/D** (movement) — steer with your view.
- Boats and minecarts also craft normally; the **Car Key** crafts as: iron in a plus shape with a
  gold ingot in the center (on a crafting table).

> Tip: the `120` in the `/tp` examples is just a safe height — adjust to your terrain. Region detection
> only cares about X/Z.

---

## 8. Debugging

Turn on the **in-game error log** so script problems are visible:
- **Settings → Creator → "Enable Content Log GUI"** (and "Content Log History").
- Errors then pop up on screen, or open the log with the **`/`**-less hotkey (usually `]` or via the
  pause menu → Content Log).

Common issues and fixes:

| Symptom | Likely cause / fix |
| --- | --- |
| No welcome messages at all | Behavior pack not active, or you're not in the Overworld. Re-check step 6. |
| "Script module not found" / API errors | The `@minecraft/server` version. This project targets **2.4.0** for Minecraft **1.21.130**. If your Minecraft is a different version, update `BP/manifest.json → dependencies → @minecraft/server` to match (see *Versioning* note below). |
| Car has no texture (purple/black) | Resource pack not active, or you copied only the BP. Copy **both** BP and RP (step 6). |
| Car Key has no icon / wrong name | Same — make sure the **RP** is active. |
| Code changes don't show up | You forgot to (a) let `deno task watch` rebuild, (b) re-copy to `development_*`, then (c) `/reload`. |
| `/structure load` does nothing | The structure name in `monuments.ts` must match the saved structure name, and placement only runs **once per world** — test on a fresh world. |

**Versioning note:** `@minecraft/server` has its own version number, separate from Minecraft's.
`2.4.0` = Minecraft `1.21.130`. Newer Minecraft = a higher number. If you upgrade Minecraft and the
pack stops loading, bump that one line in `BP/manifest.json`.

---

## 9. Adding your own content

**A country / state / city** — edit `BP/scripts/data/regions.ts`:
- Copy an existing entry. Give it a unique `id`, a `name`, a `kind` (`country` / `state` / `city`),
  a `parentId` (a city's state, a state's country), and `min`/`max` X/Z corners.
- Keep boxes nested: a city box must sit inside its state box, inside its country box.

**A monument** — edit `BP/scripts/data/monuments.ts`:
- Add `{ id, name, regionId, pos }`. It shows as a name banner immediately.
- When you've built the structure, export it and set `structureId` (see `BP/structures/README.txt`).

No logic changes are ever needed — that's the point of the data-driven design.

---

## 10. Getting it onto your PlayStation 5

**You cannot sideload custom add-ons directly onto a PS5.** The supported path is a **Realm**:

1. On **Windows**, finish building/decorating the world with the add-on active (monuments built, etc.).
2. Still on Windows, create/own a **Minecraft Realm** (paid subscription) and **upload this world to it**:
   *Play → your world → pencil/Edit → "Replace World"/upload into the Realm*, or create the Realm from
   the world directly.
3. On the **PS5**, sign in with the **same Microsoft account**, open Minecraft, and **join your Realm**.
   The world (with the add-on baked in) runs there.

> Why a Realm? Console editions don't allow importing arbitrary `.mcaddon`/`.mctemplate` files the way
> Windows/Android do. Hosting the world on a Realm is the sanctioned way to play your custom content on PS5.

Packaging a standalone `.mctemplate` (for sharing the *empty* template) is possible later via
`deno task build`, but for getting **your** world to **your** PS5, the Realm route above is simplest.

---

## 11. Roadmap (next versions)

- 🚗 Polish the Car model/handling; add a flying **Airplane**.
- 🌋 Extend regions + monuments into the **Nether** and **The End**.
- 🏛️ Replace name-banner placeholders with imported monument **structures**.
- 🗺️ Optional fast-travel "tour" menu between monuments.
```
=======
# worldmonuments
minecraft add-on by Saul Gautreaux
>>>>>>> 41320a9161c0f4500b9df3bb6252714720374296
