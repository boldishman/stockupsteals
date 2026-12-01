import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { DisclosureNote } from "@/components/disclosure-note";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: {
    default: "StockUpSteals — Stock up. Pay less.",
    template: "%s · StockUpSteals",
  },
  description: "Daily deals on the household stuff you actually use.",
  openGraph: {
    title: "StockUpSteals — Stock up. Pay less.",
    description: "Daily deals on the household stuff you actually use.",
    siteName: "StockUpSteals",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-black text-white">
        <SiteHeader />
        <aside
          aria-label="Affiliate disclosure"
          className="border-b border-[#ffc400]/30 bg-[#141200]"
        >
          <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            <DisclosureNote />
          </div>
        </aside>
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
