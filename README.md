# StockUpSteals

Static deals site for household essentials. Black background, green and gold brand, deal cards driven by one JSON file.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed in the terminal. To use the port from the project notes:

```bash
npm run dev -- --port 4317 --hostname 0.0.0.0
```

## Production build

```bash
npm run build
```

`next.config.ts` sets `output: "export"`. The static site is written to `out/`. No server and no database.

## Add a deal

Edit only `data/deals.json`. The steps are in `SETUP.md`.

## Product images

Each deal has an optional `image` field. Leave it as `""` and the card shows a category illustration.

Do not download, hotlink, or scrape Amazon product photos. The Amazon Associates rules allow product images only through the official Product Advertising API, and that API unlocks after 3 qualifying sales. When you have access:

1. Request the image through the Product Advertising API.
2. Save the file in `public/deals/` (for example `public/deals/tide-pods.jpg`).
3. Set that deal’s `image` to the local path: `/deals/tide-pods.jpg`.

A value that is not a local path, or that looks like an Amazon image URL, fails the build.
