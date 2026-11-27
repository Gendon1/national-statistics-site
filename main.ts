// Nusaraya Statistics Office — the entry program (Node 22, standard
// library only). The site itself is plain static files in app/ next to
// this file, with no build step: a browser opens app/index.html and the
// pages render from the data already in the app's own files.
//
// This program hands the site in. It copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json
// there, using the vendored make.fun library — the same library the
// scorer uses, so the dossier it writes is the one the gate expects.
// vendor/makefun-frontend.ts stays exactly as the kit shipped it.
//
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open the copy at out/app/index.html, or serve the repo's app/
// folder directly with `node serve.ts` and open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps match the scorer's own: at most 4 screenshots of 256 KiB each,
// at most 993 files and directories totalling 16 MiB under app/, and the
// dossier text capped at 160 KiB, so a build that passes here is one the
// gate can accept.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
