// Emberfall Tactics — Node entry point.
// Stages game/ and screenshots/ into the output directory and writes
// dossier.json. The output directory is MAKEFUN_OUTPUT_DIR when set (the
// platform runs this in a read-only repo), otherwise ./dist.
// Fully deterministic output: no timestamps, no random values, sorted
// file lists — two runs produce byte-identical trees.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "dist");

function stage(name: string): string[] {
  const src: string = join(root, name);
  if (!existsSync(src)) return [];
  mkdirSync(join(outDir, name), { recursive: true });
  cpSync(src, join(outDir, name), { recursive: true });
  return readdirSync(src)
    .filter((f: string) => statSync(join(src, f)).isFile())
    .sort();
}

mkdirSync(outDir, { recursive: true });
const gameFiles: string[] = stage("game");
const shots: string[] = stage("screenshots")
  .filter((f: string) => /\.(png|jpe?g|webp)$/i.test(f));

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));

console.log("Emberfall Tactics staged:", gameFiles.length, "game files,",
  shots.length, "screenshots, dossier.json written");
