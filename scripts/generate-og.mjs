import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const deals = JSON.parse(await readFile(path.join(root, "data/deals.json"), "utf8")).deals;
const outDir = path.join(root, "public/og");
const fontPath = path.join(root, "app/fonts/Outfit-Variable.ttf");

await mkdir(outDir, { recursive: true });

function money(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

function xml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrap(text, max) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

for (const deal of deals) {
  const off = Number.isFinite(deal.discountPercent)
    ? deal.discountPercent
    : deal.comparePrice > deal.price && deal.comparePrice > 0
      ? Math.round(((deal.comparePrice - deal.price) / deal.comparePrice) * 100)
      : 0;
  const nameLines = wrap(deal.name, 24);
  const nameSvg = nameLines
    .map(
      (line, index) =>
        `<text x="620" y="${168 + index * 48}" fill="#ffffff" font-family="Outfit" font-size="40" font-weight="800">${xml(line)}</text>`,
    )
    .join("");
  const priceY = 168 + nameLines.length * 48 + 28;
  const compareY = deal.headlineLabel ? priceY + 78 : priceY + 46;
  const basis = deal.headlineLabel
    ? `<text x="620" y="${priceY + 40}" fill="#5bd12e" font-family="Outfit" font-size="24" font-weight="700">with ${xml(deal.headlineLabel)}</text>`
    : "";
  const photo = deal.image
    ? await sharp(path.join(root, "public", deal.image))
        .resize(460, 460, { fit: "contain", background: "#f4f4f1" })
        .png()
        .toBuffer()
    : null;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @font-face {
        font-family: Outfit;
        src: url("file://${fontPath}");
        font-weight: 100 900;
      }
    </style>
  </defs>
  <rect width="1200" height="630" fill="#000000"/>
  <rect x="48" y="56" width="520" height="518" rx="36" fill="#f4f4f1"/>
  <text x="620" y="96" fill="#5bd12e" font-family="Outfit" font-size="22" font-weight="700" letter-spacing="3">STOCKUPSTEALS</text>
  ${nameSvg}
  <text x="620" y="${priceY}" fill="#ffc400" font-family="Outfit" font-size="64" font-weight="800">${xml(money(deal.price))}</text>
  ${basis}
  <text x="620" y="${compareY}" fill="#a3a3a3" font-family="Outfit" font-size="26" font-weight="600">${xml(deal.compareLabel)} ${xml(money(deal.comparePrice))}${off > 0 ? ` · ${off}% off` : ""}</text>
  <text x="620" y="572" fill="#9a9a9a" font-family="Outfit" font-size="18">${xml(deal.store)}</text>
</svg>`;

  let image = sharp(Buffer.from(svg)).resize(1200, 630);
  if (photo) {
    image = image.composite([{ input: photo, left: 78, top: 85 }]);
  }
  await image.jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(outDir, `${deal.slug}.jpg`));
}

console.log(`Wrote ${deals.length} preview images to public/og/`);
