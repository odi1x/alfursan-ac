// Patches @opennextjs/aws copyTracedFiles to create directory links as Windows
// junctions instead of symlinks. Junctions do not require admin/Developer Mode,
// and are exactly what Next.js itself uses for the same links on Windows.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

let dir = path.dirname(fileURLToPath(import.meta.url));
let target = null;

const RELATIVE = path.join("node_modules", "@opennextjs", "aws", "dist", "build", "copyTracedFiles.js");
const NESTED = path.join("node_modules", "@opennextjs", "cloudflare", "node_modules", "@opennextjs", "aws", "dist", "build", "copyTracedFiles.js");

while (true) {
  for (const rel of [RELATIVE, NESTED]) {
    const candidate = path.join(dir, rel);
    if (existsSync(candidate)) {
      target = candidate;
      break;
    }
  }
  if (target) break;
  const parent = path.dirname(dir);
  if (parent === dir) break;
  dir = parent;
}

if (!target) {
  console.log("[patch-opennext] @opennextjs/aws not installed, skipping");
  process.exit(0);
}

const ORIGINAL = "symlinkSync(symlink, to);";
const PATCHED = `symlinkSync(
                    process.platform === "win32"
                        ? path.resolve(path.dirname(from), symlink)
                        : symlink,
                    to,
                    process.platform === "win32" ? "junction" : undefined,
                );`;

const source = readFileSync(target, "utf8");

if (source.includes(PATCHED)) {
  console.log("[patch-opennext] already patched");
  process.exit(0);
}

if (!source.includes(ORIGINAL)) {
  console.warn("[patch-opennext] WARNING: expected code not found, skipping (update this patch if @opennextjs/aws changed)");
  process.exit(0);
}

writeFileSync(target, source.replace(ORIGINAL, PATCHED));
console.log("[patch-opennext] patched copyTracedFiles.js to use junctions on Windows");