import rawDeals from "@/data/deals.json";

export type Deal = {
  id: string;
  slug: string;
  name: string;
  store: string;
  category: string;
  price: number;
  subscribePrice?: number;
  subscribeLabel?: string;
  oneTimePrice?: number;
  headlineLabel?: string;
  discountPercent?: number;
  comparePrice: number;
  compareLabel: string;
  note?: string;
  image?: string;
  count?: string;
  elsewhere?: ElsewhereOffer[];
  url: string;
  checkedAt: string;
};

export type ElsewhereOffer = {
  store: string;
  price: number;
  shipping?: number;
  note?: string;
  checkedAt: string;
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const checkedFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function requiredString(record: Record<string, unknown>, key: string, id: string) {
  const value = record[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Deal "${id}" is missing a ${key} string in data/deals.json.`);
  }
  return value.trim();
}

const ALLOWED_DEAL_HOSTS = [
  "amazon.com",
  "amzn.to",
  "walmart.com",
  "goto.walmart.com",
  "target.com",
] as const;

function assertAllowlistedDealUrl(url: string, id: string) {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`Deal "${id}" url is not a valid URL.`);
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`Deal "${id}" url must use https.`);
  }
  if (parsed.username !== "" || parsed.password !== "") {
    throw new Error(`Deal "${id}" url must not include credentials.`);
  }
  if (parsed.port !== "" && parsed.port !== "443") {
    throw new Error(`Deal "${id}" url must not include a non-default port.`);
  }
  const host = parsed.hostname.toLowerCase().replace(/\.$/, "");
  const allowed = ALLOWED_DEAL_HOSTS.some((name) => host === name || host.endsWith(`.${name}`));
  if (!allowed) {
    throw new Error(
      `Deal "${id}" url host "${host}" is not allowlisted. Allowed hosts: ${ALLOWED_DEAL_HOSTS.join(", ")}.`,
    );
  }
}

function requiredNumber(record: Record<string, unknown>, key: string, id: string) {
  const value = record[key];
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Deal "${id}" is missing a numeric ${key} in data/deals.json.`);
  }
  return value;
}

function parseElsewhere(value: unknown, id: string): ElsewhereOffer[] | undefined {
  if (value === undefined || value === null) return undefined;
  if (!Array.isArray(value) || value.length === 0) return undefined;

  return value.map((entry, index) => {
    if (!isRecord(entry)) {
      throw new Error(`Deal "${id}" elsewhere #${index + 1} must be an object.`);
    }
    const store = requiredString(entry, "store", `${id} elsewhere`);
    const price = requiredNumber(entry, "price", `${id} elsewhere ${store}`);
    const shipping = entry.shipping;
    const note = entry.note;
    return {
      store,
      price,
      shipping: typeof shipping === "number" && Number.isFinite(shipping) ? shipping : undefined,
      note: typeof note === "string" && note.trim() !== "" ? note.trim() : undefined,
      checkedAt: requiredString(entry, "checkedAt", `${id} elsewhere ${store}`),
    };
  });
}

function parseDeal(value: unknown, index: number): Deal {
  if (!isRecord(value)) {
    throw new Error(`Deal #${index + 1} in data/deals.json must be an object.`);
  }

  const id = requiredString(value, "id", `#${index + 1}`);
  const slug = requiredString(value, "slug", id);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(
      `Deal "${id}" slug must be short lowercase words separated by hyphens, such as tide-pods.`,
    );
  }
  const url = requiredString(value, "url", id);
  assertAllowlistedDealUrl(url, id);

  const subscribePrice = value.subscribePrice;
  const oneTimePrice = value.oneTimePrice;
  const headlineLabel = value.headlineLabel;
  const discountPercent = value.discountPercent;
  const note = value.note;
  const subscribeLabel = value.subscribeLabel;
  const image = typeof value.image === "string" ? value.image.trim() : "";
  const count = typeof value.count === "string" ? value.count.trim() : "";
  const elsewhere = parseElsewhere(value.elsewhere, id);
  if (image && !image.startsWith("/")) {
    throw new Error(
      `Deal "${id}" image must be a local path like /deals/photo.jpg. Do not paste an Amazon image URL.`,
    );
  }
  if (/amazon|ssl-images-amazon|media-amazon/i.test(image)) {
    throw new Error(
      `Deal "${id}" image looks like an Amazon product image. Save a Product Advertising API image under public/deals/ instead.`,
    );
  }

  return {
    id,
    slug,
    name: requiredString(value, "name", id),
    store: requiredString(value, "store", id),
    category: requiredString(value, "category", id),
    price: requiredNumber(value, "price", id),
    subscribePrice:
      typeof subscribePrice === "number" && Number.isFinite(subscribePrice)
        ? subscribePrice
        : undefined,
    subscribeLabel:
      typeof subscribeLabel === "string" && subscribeLabel.trim() !== ""
        ? subscribeLabel.trim()
        : "Subscribe & Save",
    oneTimePrice:
      typeof oneTimePrice === "number" && Number.isFinite(oneTimePrice) ? oneTimePrice : undefined,
    headlineLabel:
      typeof headlineLabel === "string" && headlineLabel.trim() !== ""
        ? headlineLabel.trim()
        : undefined,
    discountPercent:
      typeof discountPercent === "number" && Number.isFinite(discountPercent)
        ? discountPercent
        : undefined,
    comparePrice: requiredNumber(value, "comparePrice", id),
    compareLabel: requiredString(value, "compareLabel", id),
    note: typeof note === "string" && note.trim() !== "" ? note.trim() : undefined,
    image: image || undefined,
    count: count || undefined,
    elsewhere,
    url,
    checkedAt: requiredString(value, "checkedAt", id),
  };
}

export function getDeals(): Deal[] {
  if (!isRecord(rawDeals) || !Array.isArray(rawDeals.deals)) {
    throw new Error("data/deals.json must be an object with a deals array.");
  }
  const deals = rawDeals.deals.map(parseDeal);
  const seen = new Set<string>();
  for (const deal of deals) {
    if (seen.has(deal.slug)) {
      throw new Error(`Deal slug "${deal.slug}" is used more than once.`);
    }
    seen.add(deal.slug);
  }
  return deals;
}

export function getDealBySlug(slug: string): Deal | undefined {
  return getDeals().find((deal) => deal.slug === slug);
}

// Run at import so `next build` fails before any page renders a disallowed deal URL.
getDeals();

export function formatMoney(amount: number): string {
  return money.format(amount);
}

export function percentOff(price: number, comparePrice: number): number {
  if (!(comparePrice > price) || comparePrice <= 0) return 0;
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export function dealPercent(deal: Pick<Deal, "price" | "comparePrice" | "discountPercent">): number {
  if (typeof deal.discountPercent === "number" && Number.isFinite(deal.discountPercent)) {
    return deal.discountPercent;
  }
  return percentOff(deal.price, deal.comparePrice);
}

export function formatCheckedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${checkedFormat.format(date)} PT`;
}

export function savings(price: number, comparePrice: number): number {
  return Math.max(0, comparePrice - price);
}

export function elsewhereDelivered(offer: ElsewhereOffer): number {
  return offer.price + (offer.shipping ?? 0);
}

export function elsewhereSavings(ourPrice: number, offer: ElsewhereOffer): number {
  return elsewhereDelivered(offer) - ourPrice;
}
