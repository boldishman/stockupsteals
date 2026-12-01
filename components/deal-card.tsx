import { buttonVariants } from "@/components/ui/button";
import { CategoryIcon, categoryLabel } from "@/components/category-icon";
import { formatCheckedAt, formatMoney, percentOff, savings, type Deal } from "@/lib/deals";
import { cn } from "@/lib/utils";

export function DealCard({ deal }: { deal: Deal }) {
  const off = percentOff(deal.price, deal.comparePrice);
  const saved = savings(deal.price, deal.comparePrice);
  const subscribeOff =
    deal.subscribePrice !== undefined
      ? percentOff(deal.subscribePrice, deal.comparePrice)
      : 0;

  return (
    <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#121212] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <CategoryIcon category={deal.category} />
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#5bd12e] uppercase">
              {categoryLabel(deal.category)}
            </p>
            <p className="text-sm font-semibold text-white/70">{deal.store}</p>
          </div>
        </div>
        {off > 0 ? (
          <p className="rounded-full bg-[#ffc400] px-3 py-1 text-sm font-extrabold text-black">
            {off}% off
          </p>
        ) : null}
      </div>

      <h2 className="mt-4 text-xl leading-tight font-extrabold tracking-tight text-white">
        {deal.name}
      </h2>

      <div className="mt-4">
        <p className="text-4xl font-extrabold tracking-tight text-[#ffc400] tabular-nums">
          {formatMoney(deal.price)}
        </p>
        <p className="mt-1 text-sm text-white/55">
          <span className="line-through">
            {deal.compareLabel} {formatMoney(deal.comparePrice)}
          </span>
          {saved > 0 ? <span className="text-white/80"> · save {formatMoney(saved)}</span> : null}
        </p>
        {deal.subscribePrice !== undefined ? (
          <p className="mt-2 text-sm font-semibold text-[#5bd12e]">
            or {formatMoney(deal.subscribePrice)} with {deal.subscribeLabel}
            {subscribeOff > 0 ? ` (${subscribeOff}% off ${deal.compareLabel.toLowerCase()})` : ""}
          </p>
        ) : null}
      </div>

      {deal.note ? (
        <p className="mt-4 rounded-2xl bg-[#ffc400]/12 px-3 py-2 text-sm leading-6 font-medium text-[#ffe08a]">
          {deal.note}
        </p>
      ) : null}

      <p className="mt-4 text-xs font-medium tracking-wide text-white/45">
        Checked {formatCheckedAt(deal.checkedAt)}
      </p>

      <div className="mt-auto pt-4">
        <p className="mb-2 text-xs font-semibold tracking-wide text-white/45 uppercase">
          Affiliate link
        </p>
        <a
          href={deal.url}
          target="_blank"
          rel="sponsored nofollow noopener"
          className={cn(buttonVariants({ variant: "deal", size: "lg" }), "h-12 text-base")}
        >
          Get deal
        </a>
      </div>
    </article>
  );
}
