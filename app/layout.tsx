import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const outfit = localFont({
  src: "./fonts/Outfit-Variable.ttf",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stockupsteals.vercel.app"),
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
        <p className="bg-black px-4 py-1 text-center text-[12px] leading-4 text-[#9a9a9a] sm:whitespace-nowrap">
          As an Amazon Associate I earn from qualifying purchases. Prices change fast, deals this good don't last. Accurate as of the time checked.
        </p>
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
