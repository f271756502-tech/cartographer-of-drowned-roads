# Dossier — The Cartographer of Drowned Roads

**One line:** an open-world courier crosses a flooded valley on foot and by
mule-cart, delivering eight impossible parcels between twelve landmarks to
ink the first true map of a river that keeps moving.

## Why this world

Most courier games make the map a backdrop. Here the map *is* the reward:
every delivery inks another eighth of the valley, the HUD tracks "Map inked
%", and the final parcel is the finished map itself, carried to a harbor with
no sea. The fiction (a river that relocates, an inland lighthouse warning
ships that left centuries ago, a library of wet books) gives every landmark a
reason to look different — which is what the screenshots sell.

## What the screenshots prove

1. **Title over the living valley** — character, mule-cart, market, river,
   roads, stamps and the gold quest route are all visible behind the title.
2. **Riding the cart to the Drowned Observatory** — vehicle, route line,
   target ring, quest card with distance/reward, coins/stamps/stamina HUD,
   minimap with river + road graph + target, villagers, ferry below.
3. **The full parchment map** — all twelve named landmarks, the river, the
   road network, the player and the dashed quest route.
4. **Late game at the Upside-Down Garden** — 7/8 deliveries, 88% inked,
   delivery toast, bell ring, library and garden landmarks, minimap route
   to the final harbor.

## Systems (all implemented, one static file)

- 3600×2600 world, camera follow, y-sorted rendering, pre-rendered painted
  terrain (district tints, wheat fields, river, roads, bridges, plazas).
- 12 bespoke animated landmark buildings; 520 trees (oak/pine/blossom),
  rocks, cloud shadows, birds, particles.
- Quest chain of 8 pickup→deliver legs with named parcels, pay, and a
  spoken line on each delivery; win screen + free-roam.
- Mule-cart vehicle: mount/dismount, road speed bonus, dust, turning wheels,
  bell marker; river wading slowdown off-road.
- 26 NPC villagers with wandering and speech bubbles; road-bell interaction.
- 44 collectible road-stamps; coins; sprint stamina; click waypoint.
- Full map (M) and live minimap; day cycle (dusk/night tints).
- Synthesised WebAudio (bell, pickup, delivery arpeggio). No assets, no
  network, deterministic world seed.

## Controls

WASD/arrows move · Shift sprint · E interact · F cart · M map · Space bell ·
click waypoint. Enter/click starts; R restarts after winning.
