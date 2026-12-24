// Makes the WebP sizes that next/image asks for, so the site does not depend on
// Vercel's image optimizer (the free plan has a monthly quota, and once it is
// used up every new photo fails with a 402).
//
// public/projects/glido/cover-0.jpg → public/optimized/projects/glido/cover-0-640.webp …
//
// Runs before `npm run dev` and `npm run build`; files that are up to date are skipped.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import widths from "../src/lib/image-widths.json" with { type: "json" };

const PUBLIC = path.resolve(import.meta.dirname, "../public");
const OUT = path.join(PUBLIC, "optimized");
const FOLDERS = ["projects", "about", "hero"];

const mtime = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

const sources = [];
for (const folder of FOLDERS) {
  for (const entry of await readdir(path.join(PUBLIC, folder), { recursive: true, withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".jpg")) sources.push(path.join(entry.parentPath, entry.name));
  }
}

let made = 0;
async function optimize(file) {
  const relative = path.relative(PUBLIC, file).replace(/\.jpg$/, "");
  const changed = await mtime(file);
  for (const width of widths) {
    const target = path.join(OUT, `${relative}-${width}.webp`);
    if ((await mtime(target)) >= changed) continue;
    await mkdir(path.dirname(target), { recursive: true });
    await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(target);
    made++;
  }
  // the hero armour and photo fill the whole screen, phones included, so they also get a WebP at
  // full size (2048px) — the WebGL lens draws them straight, without next/image
  if (relative.startsWith("hero" + path.sep)) {
    const target = path.join(OUT, `${relative}-full.webp`);
    if ((await mtime(target)) < changed) {
      await mkdir(path.dirname(target), { recursive: true });
      await sharp(file).webp({ quality: 84 }).toFile(target);
      made++;
    }
  }
}

const queue = [...sources];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) await optimize(queue.pop());
}));
console.log(`images: ${sources.length} photos, ${made} sizes made`);
