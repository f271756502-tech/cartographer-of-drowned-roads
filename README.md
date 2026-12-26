# The Cartographer of Drowned Roads

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/f271756502-tech/cartographer-of-drowned-roads/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/f271756502-tech/cartographer-of-drowned-roads/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

An original open-world courier game that plays **offline in a desktop browser
from static files** — no network requests, no dependencies, keyboard and mouse.

You are the road-courier of a flooded valley whose river, the Bend, will not
sit still. Carry **eight impossible parcels** between **twelve landmarks**
across **five districts** — a jar of river-light for a telescope that points
down, a hymn that only dries when sung, seeds that grow toward the sky's
roots — on foot or by **mule-cart**, and ink the first true map of the valley
one delivery at a time.

## Play

Open `game/index.html` in Chrome (or any current desktop browser). Or run the
entry program, which assembles `out/` with the game, screenshots and dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

## Controls

| Input | Action |
|---|---|
| WASD / arrow keys | Move |
| Shift | Sprint (stamina) |
| E | Talk / pick up parcel / deliver |
| F | Ride or leave the mule-cart (twice as fast on roads) |
| M | Full parchment map |
| Space | Ring the road-bell — nearby villagers answer |
| Mouse click | Ink a waypoint on the world |

## The world

- **3600 × 2600** hand-painted valley: Saltmarsh, Wheat Steps, Lowmarket,
  Glass Hills and Bellwood, split by the river Bend with bridges and a
  paper-boat ferry. Wading is slow; roads are fast.
- **12 landmarks**, each drawn as its own building: Tidepost Office, Windmill
  of Hours (sails turning), Nine-Stall Market, Drowned Observatory, Inland
  Lighthouse (sweeping beam), Chapel of Bells, Ferry of Paper Boats, Ember
  Forge (smoke), Library of Wet Books, Upside-Down Garden, Cartographer's
  Tower, Harbor Without Sea (working crane).
- **16 roads** join them; a gold dashed route always points at the current
  task, on the world, the minimap and the full map.
- **26 villagers** wander and talk; **44 road-stamps** hide across the valley.
- Day cycle with dusk/night tints, cloud shadows, birds, particles, and
  synthesised WebAudio chimes — every sound is generated, no audio files.
- Finish all eight deliveries for the win screen, then free-roam.

## Screenshots

`screenshots/shot-1.jpg` title over the living valley · `shot-2.jpg` riding
the mule-cart to the Drowned Observatory, route and minimap live ·
`shot-3.jpg` the full parchment map · `shot-4.jpg` late-game delivery at the
Upside-Down Garden. All four are real renders of `game/index.html`
(`?shot=1..4` stages each moment in the game's own code).

## Layout

```
main.ts          entry program (Node 22) — copies game/ + screenshots/ to /output, writes dossier.json
vendor/makefun-game.ts  make.fun kit library, unchanged
game/index.html  the whole game: one static file, zero network requests
screenshots/     4 real renders
DOSSIER.md       design dossier
LICENSE          MIT
```

Original idea, art, names and sounds. MIT licensed.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
