import sharp from "sharp";
import fs from "node:fs";
import { createHash } from "node:crypto";
const manifest = {};
async function save(name, image) {
  const file = "public/media/" + name + ".webp";
  const { width, height, size } = await image
    .webp({ quality: 86 })
    .toFile(file);
  manifest[file] = {
    width,
    height,
    size,
    sha256: createHash("sha256").update(fs.readFileSync(file)).digest("hex"),
    status: "Generated illustration, owner review pending",
  };
}
for (const name of ["villa", "facade", "office", "model"]) {
  const source = sharp("assets/concepts/" + name + ".png");
  await save(name, source.clone());
  await save(name + "-small", source.clone().resize(1000));
}
for (let i = 0; i < 4; i++)
  await save(
    "family" + i,
    sharp("assets/concepts/details.png").extract({
      left: (i % 2) * 627 + 2,
      top: Math.floor(i / 2) * 627 + 2,
      width: 622,
      height: 622,
    }),
  );
fs.writeFileSync(
  "assets/concepts/manifest.json",
  JSON.stringify(manifest, null, 2),
);
