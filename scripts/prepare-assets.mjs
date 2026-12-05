import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sources = [
  ["6765056", "craft/cutting.webp", 1800],
  ["7775459", "craft/pattern.webp", 1200],
  ["13295278", "craft/finishing.webp", 1200],
  ["16299076", "collections/ceremonial.webp", 1100],
  ["29882823", "collections/classic.webp", 1100],
  ["19807755", "collections/signature.webp", 1100],
];

async function request(url) {
  const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36" }, signal: AbortSignal.timeout(45000) });
  if (!response.ok) throw new Error(`${response.status} downloading ${url}`);
  return response;
}

await Promise.all(sources.map(async ([id, relative, width]) => {
  const output = path.join(root, "public/media/images", relative);
  await mkdir(path.dirname(output), { recursive: true });
  try { await readFile(output); console.log(`Already prepared: ${relative}`); return; } catch { /* first run */ }
  const response = await request(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await sharp(buffer).resize({ width, withoutEnlargement: true }).webp({ quality: 84 }).toFile(output);
  console.log(`Prepared: ${relative}`);
}));

const fontDirectory = path.join(root, "public/fonts");
await mkdir(fontDirectory, { recursive: true });
const fontCss = await (await request("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Jost:wght@100..900&display=swap")).text();
const blocks = [...fontCss.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g)].map(m => m[1]);
for (const block of blocks) {
  const family = /font-family:\s*'([^']+)'/.exec(block)?.[1];
  const italic = /font-style:\s*italic/.test(block);
  const url = /url\(([^)]+)\)/.exec(block)?.[1];
  const name = family === "Jost" ? "jost-latin.woff2" : `cormorant-garamond-latin${italic ? "-italic" : ""}.woff2`;
  if (!url) throw new Error("Font source is missing");
  const font = await request(url);
  await writeFile(path.join(fontDirectory, name), Buffer.from(await font.arrayBuffer()));
  console.log(`Prepared: ${name}`);
}
if (blocks.length !== 3) throw new Error(`Expected 3 Latin font files, received ${blocks.length}`);
for (const [family, name] of [["cormorantgaramond", "Cormorant-Garamond-OFL.txt"], ["jost", "Jost-OFL.txt"]]) {
  const license = await request(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`);
  await writeFile(path.join(fontDirectory, name), await license.text());
}
await mkdir(path.join(root, "public/media/videos"), { recursive: true });
await writeFile(path.join(root, "public/media/videos/.gitkeep"), "");
