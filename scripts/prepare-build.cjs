const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");

const excluded = new Set([
  ".git",
  ".github",
  "dist",
  "node_modules",
  "scripts",
  "package.json",
  "package-lock.json",
  "workbox-config.cjs",
  "README.md",
  "LICENSE",
  ".gitignore",
  "sw.js"
]);

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (excluded.has(entry.name)) continue;

  fs.cpSync(
    path.join(root, entry.name),
    path.join(output, entry.name),
    { recursive: true }
  );
}

fs.writeFileSync(path.join(output, ".nojekyll"), "");
