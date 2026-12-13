// Tidebound Tactics — hand-in program (Node 22, standard library only).
// The game itself is the static site under game/ (one self-contained
// index.html, Canvas 2D + WebAudio, no network requests, no libraries).
// This program copies game/ and screenshots/ beside it into the output
// directory and writes dossier.json with the kit's vendored buildDossier,
// exactly as the rules ask. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally with: node serve.ts   then open http://localhost:8080
// Screenshots are real renders: ?shot=cover|forecast|enemy|victory.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A tiny self-check before handing anything in: the entry must actually be here.
for (const required of ['game/index.html', 'screenshots', 'vendor/makefun-game.ts']) {
  if (!existsSync(join(here, required))) {
    console.error(`main.ts: missing ${required} beside main.ts; nothing handed in`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps, so a local run refuses exactly what the grader would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Tidebound Tactics handed in: game/, screenshots/ and dossier.json written to', out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
