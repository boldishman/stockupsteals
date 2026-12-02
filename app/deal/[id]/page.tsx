import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { CategoryArt } from "@/components/category-art";
import { categoryLabel } from "@/components/category-icon";
import {
  elsewhereDelivered,
  elsewhereSavings,
  formatCheckedAt,
  dealPercent,
  formatMoney,
  getDealBySlug,
  getDeals,
  percentOff,
  savings,
  type Deal,
  type ElsewhereOffer,
} from "@/lib/deals";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return getDeals().map((deal) => ({ id: deal.slug }));
}

export const dynamicParams = false;

function dealDescription(deal: Deal) {
  const price = formatMoney(deal.price);
  const off = dealPercent(deal);
  const basis = deal.headlineLabel ? ` with ${deal.headlineLabel}` : "";
  const compare = formatMoney(deal.comparePrice);
  if (off > 0) {
    return `${deal.name} is ${price}${basis} at ${deal.store}, ${off}% off the ${deal.compareLabel.toLowerCase()} price of ${compare}.`;
  }
  return `${deal.name} is ${price}${basis} at ${deal.store}.`;
}

export async function generateMetadata({ params }: PageProps<"/deal/[id]">): Promise<Metadata> {
  const { id } = await params;
  const deal = getDealBySlug(id);
  if (!deal) return {};

  const price = formatMoney(deal.price);
  const title = `${deal.name} for ${price}`;
  const description = dealDescription(deal);
  const image = `/og/${deal.slug}.jpg`;

  return {
    title: { absolute: `${title} · StockUpSteals` },
    description,
    alternates: { canonical: `/deal/${deal.slug}` },
    openGraph: {
      title: `${title} · StockUpSteals`,
      description,
      url: `/deal/${deal.slug}`,
      siteName: "StockUpSteals",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: deal.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · StockUpSteals`,
      description,
      images: [image],
    },
  };
}

function ElsewhereLine({ offer, ourPrice }: { offer: ElsewhereOffer; ourPrice: number }) {
  const hasShipping = typeof offer.shipping === "number" && offer.shipping > 0;
  const saved = elsewhereSavings(ourPrice, offer);

  return (
    <li className="text-base leading-6 text-white/75">
      {hasShipping ? (
        <>
          <span className="font-semibold text-white">
            {offer.store} {formatMoney(elsewhereDelivered(offer))} delivered
          </span>{" "}
          ({formatMoney(offer.price)} + {formatMoney(offer.shipping ?? 0)} ship)
        </>
      ) : (
        <span className="font-semibold text-white">
          {offer.store} {formatMoney(offer.price)}
        </span>
      )}
      {offer.note ? <span className="text-white/55"> · {offer.note}</span> : null}
      {saved > 0 ? (
        <span className="mt-1 block font-semibold text-[#5bd12e]">
          You save {formatMoney(saved)} vs {offer.store}
        </span>
      ) : null}
    </li>
  );
}

export default async function DealPage({ params }: PageProps<"/deal/[id]">) {
  const { id } = await params;
  const deal = getDealBySlug(id);
  if (!deal) notFound();

  const off = dealPercent(deal);
  const saved = savings(deal.price, deal.comparePrice);
  const subscribeOff =
    deal.subscribePrice !== undefined ? percentOff(deal.subscribePrice, deal.comparePrice) : 0;
  const storeLabel = deal.store === "Amazon" ? "Amazon" : deal.store;

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-10">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#f4f4f1]">
          {deal.image ? (
            <Image
              src={deal.image}
              alt={deal.name}
              fill
              priority
              sizes="(min-width: 768px) 46vw, 92vw"
              className="object-contain"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <CategoryArt category={deal.category} />
            </div>
          )}
          <p className="absolute bottom-3 left-3 rounded bg-[#f4f4f1]/85 px-2 py-1 text-xs leading-none font-medium text-[#4a4a4a]">
            Illustrative image
          </p>
          {deal.count ? (
            <p className="absolute right-3 bottom-3 rounded-full bg-[#141414] px-3 py-1.5 text-sm font-extrabold text-[#5bd12e]">
              {deal.count}
            </p>
          ) : null}
          {off > 0 ? (
            <p className="absolute top-4 right-4 rounded-full bg-[#ffc400] px-3 py-1.5 text-sm font-extrabold text-black">
              {off}% off
            </p>
          ) : null}
        </div>

        <div>
          <p className="text-sm font-bold tracking-[0.16em] text-[#5bd12e] uppercase">
            {categoryLabel(deal.category)}
            <span className="font-semibold tracking-normal text-white/55"> · {deal.store}</span>
          </p>
          <h1 className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
            {deal.name}
          </h1>

          <p className="mt-5 text-5xl font-extrabold tracking-tight text-[#ffc400] tabular-nums sm:text-6xl">
            {formatMoney(deal.price)}
          </p>
          {deal.headlineLabel ? (
            <p className="mt-1 text-lg font-semibold text-[#5bd12e]">with {deal.headlineLabel}</p>
          ) : null}
          <p className="mt-1 text-base text-white/55">
            <span className="line-through">
              {deal.compareLabel} {formatMoney(deal.comparePrice)}
            </span>
            {saved > 0 ? <span className="text-white/80"> · save {formatMoney(saved)}</span> : null}
          </p>
          {deal.subscribePrice !== undefined ? (
            <p className="mt-3 text-lg font-semibold text-[#5bd12e]">
              or {formatMoney(deal.subscribePrice)} with {deal.subscribeLabel}
              {subscribeOff > 0 ? ` (${subscribeOff}% off ${deal.compareLabel.toLowerCase()})` : ""}
            </p>
          ) : null}
          {deal.oneTimePrice !== undefined ? (
            <p className="mt-1.5 text-base text-white/70">or {formatMoney(deal.oneTimePrice)} one-time</p>
          ) : null}
          {deal.elsewhere && deal.elsewhere.length > 0 ? (
            <ul className="mt-4 list-none space-y-2">
              {deal.elsewhere.map((offer) => (
                <ElsewhereLine
                  key={`${offer.store}-${offer.checkedAt}-${offer.price}`}
                  offer={offer}
                  ourPrice={deal.price}
                />
              ))}
            </ul>
          ) : null}

          {deal.note ? (
            <p className="mt-5 rounded-2xl bg-[#ffc400]/12 px-4 py-3 text-base leading-6 font-medium text-[#ffe08a]">
              {deal.note}
            </p>
          ) : null}

          <p className="mt-4 text-sm font-medium text-white/50">Checked {formatCheckedAt(deal.checkedAt)}</p>

          <a
            href={deal.url}
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            className={cn(buttonVariants({ variant: "deal" }), "mt-6 h-14 text-lg")}
          >
            Get this deal at {storeLabel}
          </a>
        </div>
      </div>
    </article>
  );
}
