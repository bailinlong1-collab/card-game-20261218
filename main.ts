// Starledger — entrypoint
// =======================
// A tiny original deckbuilding duel: pick a keepsake, win three duels,
// draft a card between each. The game is plain static files under game/
// (no build step, no dependencies, no network). This file is the delivery
// step for the make.fun bounty: it stages game/ and screenshots/ into the
// output directory and writes dossier.json with the vendored library.
//
// Local use:
//   node serve.ts                                        # play in a browser
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts  # rehearse handoff

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('dossier.json written');
