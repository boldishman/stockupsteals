import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const check = process.argv.includes("--check");
const root = new URL("..", import.meta.url).pathname;
const outDir = join(root, "out");

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else if (name.endsWith(".html")) acc.push(path);
  }
  return acc;
}

function decodeHtml(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

function sha256(text) {
  return createHash("sha256").update(text, "utf8").digest("base64");
}

const scriptHashes = new Set();
const styleHashes = new Set();
let styleAttributes = 0;
const externalAssets = [];

for (const file of walk(outDir)) {
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
    const attrs = match[1] ?? "";
    const body = match[2] ?? "";
    const src = attrs.match(/\ssrc=["']([^"']+)["']/i);
    if (src) {
      if (/^https?:/i.test(src[1])) externalAssets.push(`${file} script ${src[1]}`);
      continue;
    }
    if (body.trim() === "") continue;
    scriptHashes.add(sha256(decodeHtml(body)));
  }
  for (const match of html.matchAll(/<style(\s[^>]*)?>([\s\S]*?)<\/style>/gi)) {
    const body = match[2] ?? "";
    if (body.trim() === "") continue;
    styleHashes.add(sha256(decodeHtml(body)));
  }
  for (const match of html.matchAll(/\sstyle=["'][^"']*["']/gi)) {
    styleAttributes += 1;
    void match;
  }
  for (const match of html.matchAll(/<(img|script|link)\b[^>]*>/gi)) {
    const tag = match[0];
    const kind = match[1].toLowerCase();
    const url = tag.match(/\s(?:src|href)=["'](https?:[^"']+)["']/i);
    if (!url) continue;
    const loadsAsset =
      kind !== "link" ||
      /rel=["']stylesheet["']/i.test(tag) ||
      /rel=["'](?:preload|modulepreload)["']/i.test(tag);
    if (loadsAsset) externalAssets.push(`${file} ${url[1]}`);
  }
}

if (externalAssets.length > 0) {
  console.error("Third-party asset URLs in the static export:");
  for (const item of externalAssets) console.error(`  ${item}`);
  process.exit(1);
}

const scriptSrc = ["'self'", ...[...scriptHashes].sort().map((hash) => `'sha256-${hash}'`)].join(" ");
// Next's <Image fill> writes inline style attributes. CSP3 applies style-src to those
// attributes unless style-src-attr is set. The attribute values change with layout, so
// they are allowed only on attributes. Stylesheets stay limited to 'self' plus any
// <style> blocks this export actually emitted (hashed).
const styleSrc = ["'self'", ...[...styleHashes].sort().map((hash) => `'sha256-${hash}'`)].join(" ");
const styleAttr = styleAttributes > 0 ? "; style-src-attr 'unsafe-inline'" : "";

const csp = [
  "default-src 'self'",
  `script-src ${scriptSrc}`,
  "img-src 'self' data:",
  `style-src ${styleSrc}${styleAttr}`,
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "worker-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const vercel = {
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: [
            "accelerometer=()",
            "autoplay=()",
            "camera=()",
            "display-capture=()",
            "encrypted-media=()",
            "fullscreen=()",
            "geolocation=()",
            "gyroscope=()",
            "interest-cohort=()",
            "magnetometer=()",
            "microphone=()",
            "midi=()",
            "payment=()",
            "picture-in-picture=()",
            "publickey-credentials-get=()",
            "screen-wake-lock=()",
            "sync-xhr=()",
            "usb=()",
            "xr-spatial-tracking=()",
          ].join(", "),
        },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
      ],
    },
  ],
};

const serialized = `${JSON.stringify(vercel, null, 2)}\n`;
const target = join(root, "vercel.json");

if (check) {
  const current = readFileSync(target, "utf8");
  if (current !== serialized) {
    console.error("vercel.json CSP does not match this static export. Run: node scripts/sync-csp.mjs");
    process.exit(1);
  }
  console.log(
    `CSP ok. inline scripts: ${scriptHashes.size}, style blocks: ${styleHashes.size}, style attributes: ${styleAttributes}`,
  );
} else {
  writeFileSync(target, serialized);
  console.log(
    `Wrote vercel.json. inline scripts: ${scriptHashes.size}, style blocks: ${styleHashes.size}, style attributes: ${styleAttributes}`,
  );
}
