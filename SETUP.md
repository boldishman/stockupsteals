# Get StockUpSteals live

Do these yourself. The site is a static Next.js export: no server, no database, no environment variables. Build command is `npm run build`. The files land in `out/` because `next.config.ts` sets `output: "export"`.

## Deploy on Vercel

Import **boldishman/stockupsteals** in Vercel on a Hobby team. Framework: **Next.js**. Build command: `npm run build`. Output directory: `out`.

`vercel.json` sends a strict Content-Security-Policy on every route. `script-src` is `'self'` plus sha256 hashes of the inline scripts this static export emits. It does not allow `'unsafe-inline'` or `'unsafe-eval'`. `style-src` is `'self'` (plus a hash if the export emits a `<style>` block). `style-src-attr 'unsafe-inline'` is set because Next.js `<Image fill>` writes inline `style` attributes for positioning, and those values change with the layout. Stylesheets are not given `'unsafe-inline'`.

## a) Deploy on Vercel

Cursor’s start page for a codebase is [cursor.com/codebase/get-started](https://cursor.com/codebase/get-started). Vercel’s Origin docs are [vercel.com/docs/git/vercel-for-origin](https://vercel.com/docs/git/vercel-for-origin). Origin apps are listed at [cursor.com/codebase/settings/apps](https://cursor.com/codebase/settings/apps).

Roughly, once this repo is in your Origin codebase:

1. In the Vercel dashboard, choose **New Project**.
2. Choose **Continue with Origin**.
3. Pick your Origin team, then this repository.
4. Leave the framework preset on **Next.js** if Vercel detects it. Build command: `npm run build`.
5. Choose **Deploy**.

You can also add the Vercel app from the repository’s **Apps** tab.

The production URL Vercel assigns looks like `https://<project-name>.vercel.app`. The name is whatever you give the project. You can change it later under the project’s domains settings.

**Free-plan limit, from Vercel’s own page (checked December 2026):** “Deploying Origin Repositories with Vercel is available in Beta on Enterprise and Pro plans,” and “All Origin repositories are private and cannot be deployed from a Vercel Hobby team.” A free Hobby team may refuse this private Origin repo. If it does, the site itself is still a plain static export. Two ways through:

- Use a Vercel team on Pro (or whatever plan Vercel currently allows for Origin), and follow the steps above.
- Put the same files in a **public** Git repository that Hobby can import, then import that repo on a Hobby team. Vercel still gives you a `https://<project-name>.vercel.app` URL.

## b) Custom domain (optional)

Buy a domain such as `stockupsteals.com` at any registrar. In the Vercel project, open **Settings → Domains** (that menu name is the usual one; if it moved, look for Domains on the project) and add the domain. Vercel shows the DNS records to create at the registrar. Add those records there. HTTPS turns on after DNS settles. Add both the `vercel.app` URL and the custom domain anywhere a program asks for your site URL.

## c) Amazon Associates

The deal links already use tracking ID `stockupsteals-20` (`tag=stockupsteals-20`). If that is not your tracking ID, change `tag=` on each URL in `data/deals.json` before you send traffic.

Amazon’s help for an existing account ([Adding a New Site to the Website List](https://affiliate-program.amazon.com/help/node/topic/G9KDEPG2WF47VQY4)) says:

1. Sign in to Associates Central.
2. Hover over your email address and click **Account Settings**, then **Edit your website list**.
3. Type the website URL under **Enter Your Website(s)** and click add.
4. Click **Next** to finish the declaration.

Add the live URL (`https://<project-name>.vercel.app`, and the custom domain later). Labels move sometimes. If those words are not there, look in the account menu for the website list.

## d) Walmart affiliate (when you want Walmart deals)

Start at [affiliates.walmart.com](https://affiliates.walmart.com/). Walmart’s program runs through Impact. Have the site live first. Approval is not guaranteed.

Roughly, the application asks for:

- Your name, email, and a password for an Impact account
- Address and phone
- The site URL and a short description of the site (household price drops)
- How you promote (website, and X if you list it)
- Tax and payment details, often after the account exists

Walmart’s operating agreement says you must be at least 18 and not a current Walmart employee, and that they can reject a site. It also says they may reject sites that are non-US or that mainly serve a non-US audience. After you are approved, create links inside Impact and paste those full URLs into `data/deals.json`. Do not reuse an Amazon `tag=` on a Walmart link. Set `"store": "Walmart"`.

## e) Add a deal

Edit only `data/deals.json`. Cards render in the order they appear in the `deals` array. Percent off is calculated from `price` and `comparePrice`. You do not type the percent.

```json
{
  "id": "short-unique-id",
  "slug": "tide-pods",
  "name": "Product name and size",
  "store": "Amazon",
  "category": "laundry",
  "price": 23.15,
  "subscribePrice": 21.99,
  "subscribeLabel": "Subscribe & Save",
  "comparePrice": 27.49,
  "compareLabel": "List",
  "note": "Optional. Use this for a coupon the shopper still has to clip.",
  "count": "112 ct",
  "image": "/deals/tide-pods.jpg",
  "elsewhere": [
    {
      "store": "Walmart",
      "price": 28.99,
      "shipping": 10.99,
      "note": "marketplace seller",
      "checkedAt": "2026-11-30T20:00:00-08:00"
    }
  ],
  "url": "https://www.amazon.com/dp/ASIN?tag=stockupsteals-20",
  "checkedAt": "2026-11-30T21:08:00-08:00"
}
```

- `slug` is the deal page address, `/deal/tide-pods`. Use short lowercase words separated by hyphens. Each slug is used once. The home card links there. The build also writes a 1200×630 preview image for that page.
- `category` can be `laundry`, `paper`, `soap`, `shampoo`, `towels`, `cookware`, `dish`, `batteries`, `personal_care`, `lawn`, `electronics`, `kitchen`, or `haircare`. Anything else still shows, with a generic tag icon.
- `compareLabel` is the word in front of the crossed-out price, such as `List` or `Typical`.
- Leave out `subscribePrice` when there is no Subscribe & Save price. Leave out `note` when there is nothing extra to say.
- `checkedAt` is the moment you looked, with the timezone offset. The site shows it in Pacific Time.
- `url` must be `https` with no credentials and no custom port. The host must be `amazon.com`, `amzn.to`, `walmart.com`, `goto.walmart.com`, or `target.com`, or a subdomain of one of those (for example `www.amazon.com`). `npm run build` fails otherwise.
- `count` is optional. A short size label such as `112 ct`, `8 rolls`, or `13.5 oz`. It shows as a pill on the bottom-right of the picture. Leave it out if there is no size to show.
- `elsewhere` is optional. Leave it out entirely when you have not checked another store. Do not add an empty array or a placeholder price. Each entry is `{ "store", "price", "shipping" (optional), "note" (optional), "checkedAt" }`.
- If `shipping` is present, the card shows the delivered total, like `Walmart $39.98 delivered ($28.99 + $10.99 ship)`, and the savings are against that total (`price` + `shipping` minus our `price`). If `shipping` is absent, the card shows only `Walmart $7.04`. It does not say shipping is free or paid. Never type a shipping number you did not see.
- `image` is optional. Leave it as `""` and the card shows a category drawing (laundry tub, paper towels, bottle, towel, or pot). A local photo such as `/deals/tide-pods.jpg` fills the picture area. The card marks every picture “Illustrative image”.
- Do not paste, hotlink, or scrape Amazon product images. Associates rules allow product images only from the official Product Advertising API, which unlocks after 3 qualifying sales. When you have that access, save the file in `public/deals/` and set `image` to a local path such as `/deals/tide-pods.jpg`. A remote URL is rejected. The same note is at the top of `data/deals.json` (`imageNote`) and in the README.

Commit and push. If Vercel is connected, that push starts a new deployment. Locally, `npm run dev` shows the new card.

## Owner security checklist

These stay with the account owner. This repository cannot turn them on.

- Enable GitHub two-factor authentication on the account that owns `boldishman/stockupsteals`.
- Turn on branch protection for `main`: require the CI workflow to pass before merging, and block force pushes.
- Enable GitHub secret scanning, push protection, and Dependabot alerts.
- Enable two-factor authentication on the Vercel account that deploys this project.
- After the production domain serves the committed `Strict-Transport-Security` header (`max-age=63072000; includeSubDomains; preload`) over HTTPS, submit that domain at [hstspreload.org](https://hstspreload.org/) if you want browsers to preload it.
