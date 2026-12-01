import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "StockUpSteals has no accounts and does not run its own tracking.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm font-bold tracking-[0.18em] text-[#5bd12e] uppercase">Policy</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Privacy
      </h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-white/80">
        <p>
          StockUpSteals does not have accounts. There is no sign-up, and we do not ask for
          your name, email, or address.
        </p>
        <p>
          We do not run our own analytics, advertising pixels, or cookies. This site does not
          build a profile of you.
        </p>
        <p>
          When you click Get deal, you leave this site. The retailer — Amazon today, and other
          programs such as Walmart if a card links there — may set affiliate cookies on their
          own site to credit a purchase. That tracking is theirs. Their privacy policy covers
          it.
        </p>
        <p>
          The site is static and hosted on Vercel. Vercel may keep ordinary connection logs,
          such as IP address, browser type, and the time of a request, in order to serve the
          pages. We do not use those logs to identify visitors.
        </p>
        <p>
          Questions go to{" "}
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
        <p className="text-sm text-white/50">Updated December 1, 2026.</p>
      </div>
    </article>
  );
}
