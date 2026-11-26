// A working best-site-01 entry (Node 22, standard library only): the site is this directory's app/ folder, plain
// static files a browser opens at app/index.html (ES modules, CSS, no build step), its content held in its own files:
// nothing it runs, styles or shows loads over the network. The program hands it in: it copies app/ and screenshots/
// from beside this file to /output and writes /output/dossier.json, the summary the judge reads (your screenshots, the
// first load's files and bytes, and your source), with the vendored make.fun library. Leave vendor/makefun-frontend.ts
// as it is: the scorer requires dossier.json to be byte for byte what its own copy writes.
//
// A starting point, not a winner: a plain recipe collection, a list of recipes and a page for each. Build the site the
// brief asks for in app/ (its content, ease of use, a phone layout, its look), put 3 or 4 PNG or JPEG screenshots of
// it running in screenshots/ (the first by name is the cover; one may be a 390 x 844 phone view; shots.json says which
// views this starter's were taken of), and run it.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// ---- A check of my own, run on the handed-in copy before the dossier is written ----
// The copy above is what the judge will see, so I look at the copy itself rather than trusting the
// source folder: the landing page has to be there, every screenshot named in the shot plan has to be
// there and inside the size cap, and I count the app's files and bytes so the report below can say
// what actually went in. Any miss stops the run here, before a dossier is produced.
import { readdirSync, readFileSync, statSync } from 'node:fs';

const SHOT_CAP_BYTES = 262144;

function gatherFiles(folder) {
  const found = [];
  for (const item of readdirSync(folder, { withFileTypes: true })) {
    const full = join(folder, item.name);
    if (item.isDirectory()) found.push(...gatherFiles(full));
    else found.push(full);
  }
  return found;
}

const handedAppDir = join(out, 'app');
if (!existsSync(join(handedAppDir, 'index.html'))) throw new Error('hand-in is missing app/index.html');

const appFiles = gatherFiles(handedAppDir);
const appBytes = appFiles.reduce((total, file) => total + statSync(file).size, 0);

const shotPlan = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const shotRows = [];
for (const shot of shotPlan) {
  const shotPath = join(out, 'screenshots', shot.file);
  if (!existsSync(shotPath)) throw new Error(`hand-in is missing screenshot ${shot.file}`);
  const size = statSync(shotPath).size;
  if (size > SHOT_CAP_BYTES) throw new Error(`screenshot ${shot.file} is ${size} bytes, past the 256 KiB cap`);
  shotRows.push({ file: shot.file, route: shot.path, width: shot.viewport.width, height: shot.viewport.height, bytes: size });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// ---- My own hand-in note, written beside the dossier once it exists ----
// This is a plain summary of what the checks above found, kept apart from dossier.json so the
// dossier stays exactly what the vendored library writes. It records the household the site budgets
// for, how much app went in, and each screenshot with the view it was taken of. It deliberately
// carries no wall-clock time: a timestamp would make this file differ on every run, and the hand-in
// has to come out byte-identical when the program is run twice.
writeFileSync(
  join(out, 'handin-report.json'),
  JSON.stringify(
    {
      site: 'HomeLedger — household budget for the Alvarez household',
      appFiles: appFiles.length,
      appBytes,
      screenshots: shotRows,
    },
    null,
    2,
  ) + '\n',
);
