import Image from "next/image";
import { DealCard } from "@/components/deal-card";
import { formatCheckedAt, getDeals } from "@/lib/deals";

export default function HomePage() {
  const deals = getDeals();
  const checkedLabel =
    deals.length > 0 ? formatCheckedAt(deals[0].checkedAt) : null;
  const sameCheck =
    checkedLabel !== null &&
    deals.every((deal) => formatCheckedAt(deal.checkedAt) === checkedLabel);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="mx-auto max-w-4xl text-center">
        <Image
          src="/brand/banner.jpg"
          alt="STOCK UP. PAY LESS."
          width={1500}
          height={500}
          priority
          className="mx-auto h-auto w-full"
        />
        <p className="mx-auto mt-2 max-w-xl text-lg leading-7 font-medium text-white/80 sm:text-xl">
          Daily deals on the household stuff you actually use.
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white/80">
          <span className="size-2 rounded-full bg-[#5bd12e]" aria-hidden="true" />
          {deals.length === 0
            ? "No deals posted"
            : sameCheck
              ? `${deals.length} ${deals.length === 1 ? "deal" : "deals"} checked ${checkedLabel}`
              : `${deals.length} ${deals.length === 1 ? "deal" : "deals"} on the board`}
        </p>
      </section>

      {deals.length === 0 ? (
        <p className="mx-auto mt-12 max-w-lg text-center text-base leading-7 text-white/70">
          Nothing is posted right now. New household price drops show up here after the next check.
        </p>
      ) : (
        <ul className="mt-10 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {deals.map((deal) => (
            <li key={deal.id} className="min-w-0">
              <DealCard deal={deal} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
