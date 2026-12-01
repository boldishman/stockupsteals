import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "StockUpSteals checks price drops on household essentials and posts the ones worth stocking.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto grid w-full max-w-5xl gap-10 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
      <div>
        <p className="text-sm font-bold tracking-[0.18em] text-[#5bd12e] uppercase">About</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Household essentials. Verified price drops.
        </h1>
        <div className="mt-6 space-y-4 text-base leading-7 text-white/80">
          <p>
            StockUpSteals posts price drops on the household stuff you actually use: detergent,
            paper towels, soap, shampoo, towels. If it would not earn a spot in the closet or
            under the sink, it does not go on the list.
          </p>
          <p>
            Before a deal is posted, we open the retailer page, read the price, and write down
            when we checked it. A coupon that has to be clipped is called out on the card. The
            price on the card is the price we saw, not a guess.
          </p>
          <p>
            The guy in the scrubs is our stock-up mascot. Deals and updates also go up on{" "}
            <a
              href="https://x.com/StockUpSteals"
              className="font-bold text-[#ffc400] underline decoration-[#ffc400]/40 underline-offset-4 hover:decoration-[#ffc400]"
              target="_blank"
              rel="noopener noreferrer"
            >
              X @StockUpSteals
            </a>
            .
          </p>
        </div>
      </div>
      <Image
        src="/brand/mascot.jpg"
        alt="StockUpSteals mascot, a cartoon dad in blue scrubs holding the green price tag"
        width={400}
        height={400}
        className="mx-auto w-full max-w-sm drop-shadow-[0_0_48px_rgba(91,209,46,0.28)]"
      />
    </article>
  );
}
