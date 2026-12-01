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
