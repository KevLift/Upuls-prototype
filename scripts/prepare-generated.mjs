import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceDirectory = process.argv[2];
if (!sourceDirectory) throw new Error("Supply the generated images directory.");
const assets = [
  ["exec-254b0525-e818-4aa1-a8eb-68f81c651689.png", "hero/hero-poster.webp", 1920],
  ["exec-c404eaa5-e8a6-4a1b-8e83-66d403cf7cd5.png", "heritage/master-tailor-portrait.webp", 1200],
  ["exec-5f5faa2b-687b-4b74-af39-2c76071e525f.png", "atelier/workshop.webp", 1920],
];
for (const [source, destination, width] of assets) {
  const output = path.join(process.cwd(), "public/media/images", destination);
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(path.join(sourceDirectory, source)).resize({ width, withoutEnlargement: true }).webp({ quality: 87 }).toFile(output);
  console.log(`Prepared: ${destination}`);
}
await mkdir("public/media/videos", { recursive: true });
await writeFile("public/media/videos/.gitkeep", "");
