import Jimp from "jimp";
import { execSync } from "child_process";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const source = join(root, "public/og-image.png");
const appDir = join(root, "app");

const image = await Jimp.read(source);
const size = Math.min(image.bitmap.width, image.bitmap.height);
const x = Math.floor((image.bitmap.width - size) / 2);
const y = Math.floor((image.bitmap.height - size) / 2);

const square = image.clone().crop(x, y, size, size);

const outputs = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "android-chrome-192x192.png", size: 192 },
  { name: "android-chrome-512x512.png", size: 512 },
];

for (const { name, size: px } of outputs) {
  const out = join(appDir, name);
  await square.clone().cover(px, px).writeAsync(out);
  console.log(`Wrote ${out}`);
}

const ico16 = join(appDir, "favicon-16x16.png");
const ico32 = join(appDir, "favicon-32x32.png");
const icoOut = join(appDir, "favicon.ico");

execSync(`convert "${ico16}" "${ico32}" "${icoOut}"`, { stdio: "inherit" });
console.log(`Wrote ${icoOut}`);

// Next.js also picks up app/icon.png — handy fallback for modern browsers
await square.clone().cover(512, 512).writeAsync(join(appDir, "icon.png"));
console.log(`Wrote ${join(appDir, "icon.png")}`);
