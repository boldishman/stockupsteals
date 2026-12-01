import rawDeals from "@/data/deals.json";

export type Deal = {
  id: string;
  name: string;
  store: string;
  category: string;
  price: number;
  subscribePrice?: number;
  subscribeLabel?: string;
  comparePrice: number;
  compareLabel: string;
  note?: string;
  url: string;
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

function requiredNumber(record: Record<string, unknown>, key: string, id: string) {
  const value = record[key];
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Deal "${id}" is missing a numeric ${key} in data/deals.json.`);
  }
  return value;
}

function parseDeal(value: unknown, index: number): Deal {
  if (!isRecord(value)) {
    throw new Error(`Deal #${index + 1} in data/deals.json must be an object.`);
  }

  const id = requiredString(value, "id", `#${index + 1}`);
  const url = requiredString(value, "url", id);
  if (!url.startsWith("https://")) {
    throw new Error(`Deal "${id}" url must start with https://.`);
  }

  const subscribePrice = value.subscribePrice;
  const note = value.note;
  const subscribeLabel = value.subscribeLabel;

  return {
    id,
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
    comparePrice: requiredNumber(value, "comparePrice", id),
    compareLabel: requiredString(value, "compareLabel", id),
    note: typeof note === "string" && note.trim() !== "" ? note.trim() : undefined,
    url,
    checkedAt: requiredString(value, "checkedAt", id),
  };
}

export function getDeals(): Deal[] {
  if (!isRecord(rawDeals) || !Array.isArray(rawDeals.deals)) {
    throw new Error("data/deals.json must be an object with a deals array.");
  }
  return rawDeals.deals.map(parseDeal);
}

export function formatMoney(amount: number): string {
  return money.format(amount);
}

export function percentOff(price: number, comparePrice: number): number {
  if (!(comparePrice > price) || comparePrice <= 0) return 0;
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export function formatCheckedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${checkedFormat.format(date)} PT`;
}

export function savings(price: number, comparePrice: number): number {
  return Math.max(0, comparePrice - price);
}
