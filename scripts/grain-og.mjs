import Jimp from "jimp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const input = join(__dirname, "../public/og-image.png");
const image = await Jimp.read(input);

image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (_, __, idx) {
  const noise = (Math.random() - 0.5) * 42;
  this.bitmap.data[idx] = Math.min(255, Math.max(0, this.bitmap.data[idx] + noise));
  this.bitmap.data[idx + 1] = Math.min(
    255,
    Math.max(0, this.bitmap.data[idx + 1] + noise)
  );
  this.bitmap.data[idx + 2] = Math.min(
    255,
    Math.max(0, this.bitmap.data[idx + 2] + noise)
  );
});

await image.writeAsync(input);
console.log(`Added grain to ${input}`);
