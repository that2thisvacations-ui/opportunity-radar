"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Menu, Radar, Settings, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [{ href: "/radar", label: "Radar", icon: Radar }, { href: "/saved", label: "Saved", icon: Bookmark }, { href: "/settings", label: "Settings", icon: Settings }];

export function AppHeader({ publicMode = false }: { publicMode?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const demoBadge = process.env.NEXT_PUBLIC_SHOW_BUILD_WEEK_BADGE !== "false";
  return <header className="sticky top-0 z-50 border-b border-[#26383b] bg-[#050807]/95 backdrop-blur">
    <div className="shell flex h-16 items-center justify-between gap-4">
      <Link href="/" className="flex items-center gap-3" aria-label="Opportunity Radar home">
        <span className="grid size-9 place-items-center rounded-[6px] border border-[#315443] bg-[#10251a] text-[#78f0a7]"><Radar size={20} /></span>
        <span className="font-mono text-sm font-extrabold uppercase tracking-[.12em] text-white">Opportunity Radar</span>
        {demoBadge && <span className="hidden rounded-[4px] border border-[#705c32] bg-[#201b0f] px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[.12em] text-[#f1bf63] sm:inline">Build Week Demo</span>}
      </Link>
      {!publicMode && <>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {nav.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={cn("flex items-center gap-2 rounded-[5px] px-3 py-2 text-sm font-semibold text-[#8fa1a3] transition hover:bg-[#152529] hover:text-white", pathname.startsWith(href) && "bg-[#152529] text-[#78f0a7]")}><Icon size={16} />{label}</Link>)}
        </nav>
        <button className="grid size-10 place-items-center rounded-[6px] border border-[#26383b] text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </>}
      {publicMode && <Link href="/demo" className="hidden rounded-[6px] border border-[#34494c] px-4 py-2 text-sm font-bold text-white sm:block">Open demo</Link>}
    </div>
    {open && <nav className="shell grid gap-1 border-t border-[#26383b] py-3 md:hidden">{nav.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-[5px] px-3 py-3 text-sm font-semibold text-[#c8d5d6]"><Icon size={17} />{label}</Link>)}</nav>}
  </header>;
}
