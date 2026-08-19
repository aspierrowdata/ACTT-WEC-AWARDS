"use client";
import { useState } from "react";
import Link from "next/link";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(v=>!v)} className="rounded-[10px] p-2 hover:bg-white focus-visible:ring-2 focus-visible:ring-luxuryGold">
        <span aria-hidden>{open ? "✕" : "☰"}</span>
      </button>
      {open && (
        <div id="mobile-menu" className="absolute left-0 top-[68px] w-full bg-ivory border-b border-border shadow-card animate-slideUp">
          <nav className="flex flex-col p-4 gap-1">
            {[
              {label:"Home", href:"/"},{label:"About", href:"/about"},{label:"Categories", href:"/categories"},{label:"Nominees", href:"/nominees"},{label:"Nominate", href:"/nominate"},
            ].map(l=> <Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="rounded-[10px] px-3 py-2 text-sm font-medium text-charcoal hover:bg-white focus-visible:ring-2 focus-visible:ring-luxuryGold">{l.label}</Link>)}
          </nav>
        </div>
      )}
    </div>
  );
}
