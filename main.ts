// Nusantara Stats — hand-in program (Node 22, standard library only).
// The site lives in app/ next to this file as plain static files, and its
// screenshots live in screenshots/. This program hands them in: it copies
// both folders into the output directory and writes dossier.json there,
// the summary the judge reads, using the vendored make.fun library.
//
// The output directory itself is never removed — only its children are
// cleared first, so a second run in the same place stays deterministic
// and a run as an unprivileged user on a read-only root still works.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });

// Clear the output directory's children, never the directory itself.
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}

cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (from the kit): the text cap shapes the dossier
// bytes; the others refuse an entry the scorer would refuse.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
