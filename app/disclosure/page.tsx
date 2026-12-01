import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description: "How StockUpSteals earns commissions and how to read a deal card.",
};

export default function DisclosurePage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm font-bold tracking-[0.18em] text-[#5bd12e] uppercase">Policy</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Affiliate disclosure
      </h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-white/80">
        <p>
          StockUpSteals is an affiliate site. Some links on this site are paid links. If you
          buy through one, we may earn a commission from the retailer. You do not pay a higher
          price because of that.
        </p>
        <p className="rounded-2xl border border-[#ffc400]/40 bg-[#ffc400]/10 px-4 py-3 font-semibold text-white">
          As an Amazon Associate I earn from qualifying purchases.
        </p>
        <p>
          We may also use other affiliate programs, including Walmart. When we do, the card
          names that store and the link goes to that store.
        </p>
        <p>
          The Get deal button leaves this site and opens the retailer. That retailer may set
          its own cookies so it can tell the purchase came from StockUpSteals. Those cookies
          belong to the retailer.
        </p>
        <p>
          We pick a deal because the price on a household essential looks like a real drop,
          and we write down the price we saw. A commission does not change the number on the
          card. We do not take payment to hide a price or to call something a deal when the
          page does not match.
        </p>
        <p>
          Prices, coupons, Subscribe &amp; Save offers, and stock change. The checked-on time
          is when we looked. Confirm the price on the retailer page before you buy. A
          Subscribe &amp; Save price needs a subscription and can differ from the one-time
          price shown first.
        </p>
        <p>
          Get deal links use <code className="text-[#ffc400]">rel=&quot;sponsored nofollow noopener&quot;</code> so
          it is clear the link is an advertisement.
        </p>
        <p className="text-sm text-white/50">Updated December 1, 2026.</p>
      </div>
    </article>
  );
}
