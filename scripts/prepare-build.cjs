const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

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

// Cor que preenche as áreas transparentes dos ícones opacos.
// Ajuste para combinar com o fundo do seu icon.svg.
const iconBackground = "#1769aa";

async function generateIcons() {
  const source = path.join(root, "icon.svg");
  const { width } = await sharp(source).metadata();

  const icons = [
    { name: "icon-192.png", size: 192 },
    { name: "icon-512.png", size: 512 },
    { name: "icon-maskable-512.png", size: 512, opaque: true },
    { name: "apple-touch-icon.png", size: 180, opaque: true }
  ];

  for (const { name, size, opaque } of icons) {
    // A densidade evita que um SVG pequeno fique borrado ao ser ampliado.
    let image = sharp(source, { density: (72 * size) / width }).resize(size, size);
    if (opaque) image = image.flatten({ background: iconBackground });
    await image.png().toFile(path.join(output, name));
  }
}

generateIcons().catch((error) => {
  console.error("Não foi possível gerar os ícones:", error);
  process.exit(1);
});
