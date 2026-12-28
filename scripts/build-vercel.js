import { cp, mkdir, readdir, rm, copyFile } from "node:fs/promises";
import path from "node:path";

const output = path.resolve("dist");
const publicFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "config.js",
  "neon-client.js",
  "neon-sdk.bundle.js",
  "course-narration-data.js",
  "digital-learning.js",
  "manifest.webmanifest",
  "sw.js",
  "ethan-logo.jpeg"
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of publicFiles) {
  await copyFile(file, path.join(output, file));
}

const assetsSource = path.resolve("assets");
const assetsTarget = path.join(output, "assets");
await mkdir(assetsTarget, { recursive: true });
await cp(assetsSource, assetsTarget, {
  recursive: true,
  filter(source) {
    const relative = path.relative(assetsSource, source).split(path.sep);
    if (relative.some(part => part === "course-materials" || part === "course-narration")) return false;
    if (/\.(pdf|txt)$/i.test(source)) return false;
    return true;
  }
});

console.log("Prepared the public ETHAN LEARN Vercel output in dist/.");
