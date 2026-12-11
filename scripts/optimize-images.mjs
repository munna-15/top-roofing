import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = "public/images";
const backup = "images-original";

// Max width per image type (px)
const maxWidth = (name) =>
  name.startsWith("hero")
    ? 1920
    : name.startsWith("team")
      ? 800
      : name.startsWith("crew")
        ? 1000
        : 1200;

// Max file size per image (bytes)
const limit = (name) => (name.startsWith("hero") ? 450 : 300) * 1024;

const kb = (n) => `${Math.round(n / 1024)}KB`;

fs.mkdirSync(backup, { recursive: true });

const files = fs.readdirSync(dir).filter((f) => /\.(webp|jpe?g)$/i.test(f));
if (!files.length) {
  console.log("No webp/jpg files found in", dir);
  process.exit(0);
}

let totalBefore = 0;
let totalAfter = 0;

for (const f of files) {
  const src = path.join(dir, f);
  const name = path.parse(f).name;
  const outPath = path.join(dir, `${name}.webp`);
  const input = fs.readFileSync(src);
  totalBefore += input.length;

  fs.copyFileSync(src, path.join(backup, f));

  let output;
  for (const quality of [82, 74, 66, 58, 50]) {
    output = await sharp(input)
      .rotate()
      .resize({ width: maxWidth(name), withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();
    if (output.length <= limit(name)) break;
  }

  fs.writeFileSync(outPath, output);
  fs.unlinkSync(src);
  totalAfter += output.length;
  console.log(
    `${f}  ${kb(input.length)}  ->  ${name}.webp  ${kb(output.length)}`,
  );

  // Social share image (WhatsApp/Facebook do not show webp previews)
  if (name === "hero") {
    await sharp(input)
      .rotate()
      .resize(1200, 630, { fit: "cover" })
      .jpeg({ quality: 80 })
      .toFile(path.join(dir, "hero-og.jpg"));
    console.log("hero-og.jpg created for social sharing");
  }
}

console.log(`\nTotal: ${kb(totalBefore)} -> ${kb(totalAfter)}`);
console.log(`Originals saved in ./${backup}`);
