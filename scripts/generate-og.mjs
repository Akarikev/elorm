import Jimp from "jimp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const WIDTH = 1200;
const HEIGHT = 630;

const image = new Jimp(WIDTH, HEIGHT);

for (let y = 0; y < HEIGHT; y++) {
  for (let x = 0; x < WIDTH; x++) {
    const t = (x / WIDTH) * 0.55 + (y / HEIGHT) * 0.45;
    const r = Math.round(247 - t * 28 + Math.sin(x * 0.004) * 6);
    const g = Math.round(242 - t * 32 + Math.cos(y * 0.005) * 5);
    const b = Math.round(232 - t * 38);
    image.setPixelColor(Jimp.rgbaToInt(r, g, b, 255), x, y);
  }
}

image.scan(0, 0, WIDTH, HEIGHT, function (_, __, idx) {
  const noise = (Math.random() - 0.5) * 36;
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

const font = await Jimp.loadFont(Jimp.FONT_SANS_64_BLACK);
const text = "elorm.tsx";
const textWidth = Jimp.measureText(font, text);
const textHeight = Jimp.measureTextHeight(font, text, WIDTH);
image.print(
  font,
  Math.round(WIDTH / 2 - textWidth / 2),
  Math.round(HEIGHT / 2 - textHeight / 2),
  text
);

const outPath = join(__dirname, "../public/og-image.png");
await image.writeAsync(outPath);
console.log(`Wrote ${outPath}`);
