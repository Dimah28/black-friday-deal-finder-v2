// Lantern Deals — Black Friday deal finder entry (Node 22, standard library only).
//
// The site is the plain static files in app/ beside this file: index.html, the
// stylesheet, and the deal data plus the finder logic as ES modules. Nothing the
// site runs, styles or shows loads over the network.
//
// This program hands the entry in. It copies app/ and screenshots/ from beside
// this file into the output directory and writes dossier.json there with the
// vendored make.fun library (vendor/makefun-frontend.ts, the kit's copy,
// unchanged: the scorer requires the dossier to be byte for byte what its own
// copy of that library writes).
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs it with /output as the output directory.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of handing in an empty site: the finder must exist.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html missing — nothing to hand in");
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Caps from the competition's gate: at most 4 screenshots of 256 KiB, app/ at
// most 993 files and 16 MiB, and the dossier text capped at 160 KiB.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
console.log("wrote dossier.json to " + out);
