// The Cartographer of Drowned Roads — entry program (Node 22+, no dependencies).
// Running `node main.ts` assembles out/: the playable static game, its four
// screenshots, and a machine-readable dossier describing the world.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'out');
mkdirSync(out, { recursive: true });

for (const dir of ['game', 'screenshots']) {
  const src = join(root, dir);
  if (!existsSync(src)) throw new Error(`missing ${dir}/ — run from the repository root`);
  cpSync(src, join(out, dir), { recursive: true });
}

const dossier = {
  title: 'The Cartographer of Drowned Roads',
  genre: 'open-world courier adventure',
  plays: 'offline in a desktop browser from static files; keyboard and mouse; no network requests',
  world: {
    size: '3600 x 2600 paces',
    districts: ['Saltmarsh', 'Wheat Steps', 'Lowmarket', 'Glass Hills', 'Bellwood'],
    landmarks: [
      'Tidepost Office', 'Windmill of Hours', 'Nine-Stall Market', 'Drowned Observatory',
      'Inland Lighthouse', 'Chapel of Bells', 'Ferry of Paper Boats', 'Ember Forge',
      'Library of Wet Books', 'Upside-Down Garden', "Cartographer's Tower", 'Harbor Without Sea',
    ],
    river: 'The Bend — wade it slowly, or cross by bridge and paper-boat ferry',
    roads: '16 painted roads joining every landmark; the gold dashed route always shows the current task',
  },
  character: 'a hooded road-courier with a parcel satchel, animated walk cycle and sprint stamina',
  vehicle: 'a mule-cart (F to ride): twice as fast on roads, dust, turning wheels, bell marker on the minimap',
  task: 'eight impossible parcels carried in a chain between landmarks; each delivery inks 1/8 of the valley map',
  systems: [
    'full parchment map (M) with districts, landmarks, player and quest route',
    'live minimap with river, roads, landmarks, cart and target',
    '26 wandering villagers with speech; Space rings the road-bell and they answer',
    '44 collectible road-stamps worth coins',
    'day cycle with dusk and night tints, cloud shadows, birds, lighthouse beam, turning windmill',
    'synthesised WebAudio bell, pickup and delivery chimes — no audio files',
    'click-to-ink waypoint, context prompts, win screen and free-roam after the final delivery',
  ],
  controls: 'WASD/arrows move · Shift sprint · E talk/pick up/deliver · F ride cart · M map · Space bell · Click waypoint',
  screenshots: readdirSync(join(root, 'screenshots')).filter((f) => f.endsWith('.png')).sort(),
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');

const files: string[] = [];
const walk = (d: string, rel = ''): void => {
  for (const name of readdirSync(d).sort()) {
    const p = join(d, name);
    if (statSync(p).isDirectory()) walk(p, `${rel}${name}/`);
    else files.push(`${rel}${name} (${statSync(p).size} bytes)`);
  }
};
walk(out);
console.log(`The Cartographer of Drowned Roads — out/ assembled (${files.length} files)`);
for (const f of files) console.log('  ' + f);
console.log('Open out/game/index.html in a desktop browser to play.');
