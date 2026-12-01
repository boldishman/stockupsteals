import Image from "next/image";
import { DealCard } from "@/components/deal-card";
import { formatCheckedAt, getDeals } from "@/lib/deals";

export default function HomePage() {
  const deals = getDeals();
  const checkedLabel = deals.length > 0 ? formatCheckedAt(deals[0].checkedAt) : null;
  const sameCheck =
    checkedLabel !== null && deals.every((deal) => formatCheckedAt(deal.checkedAt) === checkedLabel);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-5">
      <section className="flex items-center gap-3 sm:gap-5">
        <Image
          src="/brand/mascot.jpg"
          alt="StockUpSteals mascot holding the price tag"
          width={400}
          height={400}
          priority
          className="h-24 w-auto shrink-0 sm:h-36"
        />
        <div className="min-w-0">
          <Image
            src="/brand/headline.jpg"
            alt="STOCK UP. PAY LESS."
            width={1274}
            height={168}
            priority
            className="h-auto w-full max-w-xl"
          />
          <p className="mt-1 max-w-lg text-sm leading-5 font-medium text-white/80 sm:text-base">
            Daily deals on the household stuff you actually use.
          </p>
          <p className="mt-2 text-xs font-semibold text-white/60 sm:text-sm">
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-[#5bd12e] align-middle" aria-hidden="true" />
            {deals.length === 0
              ? "No deals posted"
              : sameCheck
                ? `${deals.length} ${deals.length === 1 ? "deal" : "deals"} checked ${checkedLabel}`
                : `${deals.length} ${deals.length === 1 ? "deal" : "deals"} on the board`}
          </p>
        </div>
      </section>

      {deals.length === 0 ? (
        <p className="mt-8 max-w-lg text-base leading-7 text-white/70">
          Nothing is posted right now. New household price drops show up here after the next check.
        </p>
      ) : (
        <ul className="mt-4 grid list-none grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
