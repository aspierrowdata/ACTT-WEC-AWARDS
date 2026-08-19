import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-ivory/80 backdrop-blur supports-[backdrop-filter]:bg-ivory/70">
      <div className="relative mx-auto flex h-[68px] max-w-content items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <MobileNav />
          <Link href="/" className="flex items-center gap-3 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxuryGold">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-deepEmerald text-brightGold font-sora text-sm font-bold tracking-widest" aria-hidden>AW</span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-sora text-[13px] font-bold tracking-[0.14em] text-deepEmerald uppercase">ACTT-WEC</span>
              <span className="font-jakarta text-xs font-medium tracking-wide text-muted -mt-0.5">Prestige Awards ’26</span>
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Categories", href: "/categories" },
            { label: "Nominees", href: "/nominees" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-charcoal hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxuryGold">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/nominees" className="hidden sm:inline-flex text-sm font-medium text-charcoal hover:text-primaryGreen px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxuryGold rounded-full">View Nominees</Link>
          <Link href="/nominate">
            <Button size="sm" variant="gold" className="shadow-sm btn-press">Nominate</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <p className="font-sora text-sm font-bold tracking-[0.14em] text-deepEmerald uppercase">ACTT-WEC Prestige Awards ’26</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">Celebrating excellence, leadership and lasting impact. Managed with integrity — voting via CastVote.</p>
          </div>
          <div className="text-sm text-muted">
            <p className="font-medium text-charcoal">Foundation Phase</p>
            <p className="mt-1">© {new Date().getFullYear()} ACTT-WEC. All rights reserved.</p>
            <p className="mt-1">External voting by CastVote — not handled in this app.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
