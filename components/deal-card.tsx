import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CategoryArt } from "@/components/category-art";
import { categoryLabel } from "@/components/category-icon";
import {
  elsewhereDelivered,
  elsewhereSavings,
  formatCheckedAt,
  dealPercent,
  formatMoney,
  percentOff,
  savings,
  type Deal,
  type ElsewhereOffer,
} from "@/lib/deals";
import { cn } from "@/lib/utils";

function ElsewhereLine({ offer, ourPrice }: { offer: ElsewhereOffer; ourPrice: number }) {
  const hasShipping = typeof offer.shipping === "number" && offer.shipping > 0;
  const saved = elsewhereSavings(ourPrice, offer);

  return (
    <li className="text-sm leading-5 text-white/75">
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
        <span className="mt-0.5 block font-semibold text-[#5bd12e]">
          You save {formatMoney(saved)} vs {offer.store}
        </span>
      ) : null}
    </li>
  );
}

export function DealCard({ deal }: { deal: Deal }) {
  const off = dealPercent(deal);
  const saved = savings(deal.price, deal.comparePrice);
  const subscribeOff =
    deal.subscribePrice !== undefined
      ? percentOff(deal.subscribePrice, deal.comparePrice)
      : 0;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
      <Link
        href={`/deal/${deal.slug}`}
        aria-label={`${deal.name}, ${formatMoney(deal.price)} at ${deal.store}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc400]"
      />
      <div className="relative aspect-square bg-[#f4f4f1]">
        {deal.image ? (
          <Image
            src={deal.image}
            alt={deal.name}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw"
            className="object-contain"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <CategoryArt category={deal.category} />
          </div>
        )}
        <p className="absolute bottom-2 left-2 rounded bg-[#f4f4f1]/85 px-1.5 py-0.5 text-[10px] leading-none font-medium text-[#4a4a4a]">
          Illustrative image
        </p>
        {deal.count ? (
          <p className="absolute right-2 bottom-2 rounded-full bg-[#141414] px-2.5 py-1 text-xs font-extrabold text-[#5bd12e]">
            {deal.count}
          </p>
        ) : null}
        {off > 0 ? (
          <p className="absolute top-3 right-3 rounded-full bg-[#ffc400] px-2.5 py-1 text-xs font-extrabold text-black">
            {off}% off
          </p>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#5bd12e] uppercase">
          {categoryLabel(deal.category)}
          <span className="font-semibold tracking-normal text-white/55"> · {deal.store}</span>
        </p>
        <h2 className="mt-1.5 text-base leading-snug font-extrabold tracking-tight text-white">
          {deal.name}
        </h2>

        <div className="mt-3">
          <p className="text-3xl font-extrabold tracking-tight text-[#ffc400] tabular-nums">
            {formatMoney(deal.price)}
          </p>
          {deal.headlineLabel ? (
            <p className="mt-0.5 text-sm font-semibold text-[#5bd12e]">with {deal.headlineLabel}</p>
          ) : null}
          <p className="mt-0.5 text-sm text-white/55">
            <span className="line-through">
              {deal.compareLabel} {formatMoney(deal.comparePrice)}
            </span>
            {saved > 0 ? <span className="text-white/80"> · save {formatMoney(saved)}</span> : null}
          </p>
          {deal.subscribePrice !== undefined ? (
            <p className="mt-1.5 text-sm font-semibold text-[#5bd12e]">
              or {formatMoney(deal.subscribePrice)} with {deal.subscribeLabel}
              {subscribeOff > 0 ? ` (${subscribeOff}% off ${deal.compareLabel.toLowerCase()})` : ""}
            </p>
          ) : null}
          {deal.oneTimePrice !== undefined ? (
            <p className="mt-1 text-sm text-white/70">or {formatMoney(deal.oneTimePrice)} one-time</p>
          ) : null}
          {deal.elsewhere && deal.elsewhere.length > 0 ? (
            <ul className="mt-2 list-none space-y-1.5">
              {deal.elsewhere.map((offer) => (
                <ElsewhereLine key={`${offer.store}-${offer.checkedAt}-${offer.price}`} offer={offer} ourPrice={deal.price} />
              ))}
            </ul>
          ) : null}
        </div>

        {deal.note ? (
          <p className="mt-3 rounded-xl bg-[#ffc400]/12 px-2.5 py-2 text-sm leading-5 font-medium text-[#ffe08a]">
            {deal.note}
          </p>
        ) : null}

        <p className="mt-3 text-xs font-medium text-white/50">Checked {formatCheckedAt(deal.checkedAt)}</p>

        <div className="relative z-20 mt-auto pt-3">
          <a
            href={deal.url}
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            className={cn(buttonVariants({ variant: "deal", size: "lg" }), "h-11 text-sm")}
          >
            Get deal
          </a>
        </div>
      </div>
    </article>
  );
}
