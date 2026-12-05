import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const SOURCES = [
  { key: "/assets/hero/poster.jpg", input: "public/assets/hero/poster.jpg", outDir: "public/assets/hero", base: "poster" },
  { key: "/assets/img/arch_front.220dc657.webp", input: "public/assets/img/arch_front.220dc657.webp", outDir: "public/assets/img", base: "arch_front.220dc657" },
  { key: "/assets/img/arch_side.c41b6fba.webp", input: "public/assets/img/arch_side.c41b6fba.webp", outDir: "public/assets/img", base: "arch_side.c41b6fba" },
  { key: "/assets/img/arch_back.1373f273.webp", input: "public/assets/img/arch_back.1373f273.webp", outDir: "public/assets/img", base: "arch_back.1373f273" },
  { key: "/assets/img/int_living.1dc7ddf2.webp", input: "public/assets/img/int_living.1dc7ddf2.webp", outDir: "public/assets/img", base: "int_living.1dc7ddf2" },
  { key: "/assets/img/env_pier.4d91ef44.webp", input: "public/assets/img/env_pier.4d91ef44.webp", outDir: "public/assets/img", base: "env_pier.4d91ef44" },
  { key: "/assets/img/int_spa.3f81d5b0.webp", input: "public/assets/img/int_spa.3f81d5b0.webp", outDir: "public/assets/img", base: "int_spa.3f81d5b0" },
  { key: "/assets/img/env_dusk.2f5ec773.webp", input: "public/assets/img/env_dusk.2f5ec773.webp", outDir: "public/assets/img", base: "env_dusk.2f5ec773" },
  { key: "/assets/img/env_forest.9c62fd40.webp", input: "public/assets/img/env_forest.9c62fd40.webp", outDir: "public/assets/img", base: "env_forest.9c62fd40" },
  { key: "/assets/img/env_approach.5a91538f.webp", input: "public/assets/img/env_approach.5a91538f.webp", outDir: "public/assets/img", base: "env_approach.5a91538f" },
  { key: "/assets/img/hero_terrace.dc94d0c7.webp", input: "public/assets/img/hero_terrace.dc94d0c7.webp", outDir: "public/assets/img", base: "hero_terrace.dc94d0c7" },
  { key: "/assets/img/int_stair.a4b81c30.webp", input: "public/assets/img/int_stair.a4b81c30.webp", outDir: "public/assets/img", base: "int_stair.a4b81c30" },
  { key: "/assets/img/int_kitchen.e1d4b5ae.webp", input: "public/assets/img/int_kitchen.e1d4b5ae.webp", outDir: "public/assets/img", base: "int_kitchen.e1d4b5ae" },
  { key: "/assets/img/int_bedroom.49f50a91.webp", input: "public/assets/img/int_bedroom.49f50a91.webp", outDir: "public/assets/img", base: "int_bedroom.49f50a91" },
  { key: "/assets/img/futuristic_villa_hero.webp", input: "public/assets/img/futuristic_villa_hero.webp", outDir: "public/assets/img", base: "futuristic_villa_hero" },
  { key: "/assets/img/futuristic_villa_interior.webp", input: "public/assets/img/futuristic_villa_interior.webp", outDir: "public/assets/img", base: "futuristic_villa_interior" },
  { key: "/assets/img/futuristic_villa_aerial.webp", input: "public/assets/img/futuristic_villa_aerial.webp", outDir: "public/assets/img", base: "futuristic_villa_aerial" },
];

const BREAKPOINTS = [640, 1024, 1600];

function probeDimensions(filePath) {
  const out = execFileSync(
    "ffprobe",
    [
      "-v", "error",
      "-select_streams", "v:0",
      "-show_entries", "stream=width,height",
      "-of", "csv=s=x:p=0",
      filePath,
    ],
    { encoding: "utf8" }
  ).trim();
  const [w, h] = out.split("x").map(Number);
  return { width: w, height: h };
}

const manifest = {};

for (const item of SOURCES) {
  const absInput = path.join(ROOT, item.input);
  const absOutDir = path.join(ROOT, item.outDir);
  const { width, height } = probeDimensions(absInput);

  const targetWidths = Array.from(
    new Set([
      ...BREAKPOINTS.filter((w) => w < width),
      width,
    ])
  ).sort((a, b) => a - b);

  const publicDir = "/" + item.outDir.replace(/^public\//, "");

  for (const w of targetWidths) {
    const avifPath = path.join(absOutDir, `${item.base}-${w}w.avif`);
    const webpPath = path.join(absOutDir, `${item.base}-${w}w.webp`);
    const scaleFilter = w === width ? "scale=iw:ih" : `scale=${w}:-2`;

    if (!fs.existsSync(avifPath)) {
      execFileSync(
        "ffmpeg",
        [
          "-y", "-loglevel", "error",
          "-i", absInput,
          "-vf", scaleFilter,
          "-c:v", "libaom-av1",
          "-still-picture", "1",
          "-crf", "30",
          "-b:v", "0",
          "-cpu-used", "6",
          avifPath,
        ],
        { stdio: "inherit" }
      );
    }

    if (!fs.existsSync(webpPath)) {
      execFileSync(
        "ffmpeg",
        [
          "-y", "-loglevel", "error",
          "-i", absInput,
          "-vf", scaleFilter,
          "-c:v", "libwebp",
          "-quality", "82",
          webpPath,
        ],
        { stdio: "inherit" }
      );
    }
  }

  manifest[item.key] = {
    width,
    height,
    widths: targetWidths,
    publicBase: `${publicDir}/${item.base}`,
    fallback: `${publicDir}/${item.base}-${targetWidths[targetWidths.length - 1]}w.webp`,
  };

  console.log(`✓ ${item.base} (${width}x${height}) -> [${targetWidths.join(", ")}]`);
}

const tsContent = `// Auto-generated by scripts/optimize-images.mjs
export interface ImageManifestEntry {
  width: number;
  height: number;
  widths: number[];
  publicBase: string;
  fallback: string;
}

export const IMAGE_MANIFEST = ${JSON.stringify(manifest, null, 2)} as const satisfies Record<string, ImageManifestEntry>;

export type ManagedImageSrc = keyof typeof IMAGE_MANIFEST;
`;

fs.mkdirSync(path.join(ROOT, "src/lib"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "src/lib/imageManifest.ts"), tsContent, "utf8");
console.log("✓ Wrote src/lib/imageManifest.ts");
