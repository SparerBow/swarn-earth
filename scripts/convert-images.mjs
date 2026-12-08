import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const folder = "public/images/cover";
const backup = "image-backups/cover";

const images = [
  "background",
  "heritage",
  "bharat",
  "bengal",
  "signature"
];

await fs.mkdir(backup, { recursive: true });

for (const name of images) {
  const input = path.join(folder, `${name}.webp.png`);
  const output = path.join(folder, `${name}.webp`);

  try {
    await sharp(input)
      .resize({
        width: name === "background" ? 1920 : 800,
        withoutEnlargement: true
      })
      .webp({ quality: 82 })
      .toFile(output);

    const stats = await fs.stat(output);

    await fs.copyFile(
      input,
      path.join(backup, `${name}.png`)
    );

    await fs.unlink(input);

    console.log(
      `Converted: ${name}.webp - ${(stats.size / 1024).toFixed(2)} KB`
    );

  } catch (error) {
    console.error(`Failed: ${name}`, error.message);
    process.exitCode = 1;
  }
}

console.log("Image conversion finished.");