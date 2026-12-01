import Image from "next/image";
import Link from "next/link";
import { DisclosureNote } from "@/components/disclosure-note";

const links = [
  { href: "/", label: "Deals" },
  { href: "/about", label: "About" },
  { href: "/disclosure", label: "Disclosure" },
  { href: "/privacy", label: "Privacy" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex w-fit rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc400]">
            <Image src="/brand/logo.png" alt="StockUpSteals" width={228} height={152} className="h-14 w-auto" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-white/75">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
            <a
              href="https://x.com/StockUpSteals"
              className="hover:text-[#ffc400]"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
          </nav>
        </div>
        <DisclosureNote />
        <p className="text-xs text-white/45">© 2026 StockUpSteals. Household deals, checked by hand.</p>
      </div>
    </footer>
  );
}
