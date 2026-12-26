// The Cartographer of Drowned Roads — entry program (Node 22+, no dependencies).
// Hands the game in: copies game/ and screenshots/ beside this file to the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and
// writes dossier.json there with the vendored make.fun library, byte for byte
// as the scorer rebuilds it.
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
for (const dir of ['game', 'screenshots']) {
  const src = join(here, dir);
  if (!existsSync(src)) throw new Error(`missing ${dir}/ beside main.ts`);
  cpSync(src, join(out, dir), { recursive: true });
}

// The caps the scorer passes buildDossier; only text_max_bytes shapes the
// bytes, the rest refuse an entry the scorer would refuse anyway.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// Copied files keep the repository's read-only mode in the grader; make every
// output readable by any user so the scorer can read it back.
const makeReadable = (path: string): void => {
  const st = statSync(path);
  chmodSync(path, st.isDirectory() ? 0o755 : 0o644);
  if (st.isDirectory()) for (const name of readdirSync(path)) makeReadable(join(path, name));
};
for (const name of readdirSync(out)) makeReadable(join(out, name));

console.log('The Cartographer of Drowned Roads — game, screenshots and dossier.json handed in.');
