"use client";

import { Bookmark, Radar } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { OpportunityCard } from "@/components/opportunity-card";
import { ButtonLink } from "@/components/ui/button";
import { opportunities } from "@/lib/demo-data";
import { useSavedIds } from "@/lib/client-store";

export default function SavedPage() { const ids = useSavedIds(); const saved = opportunities.filter((x) => ids.includes(x.id)); return <PageShell><section className="shell py-10"><div className="eyebrow">Decision queue</div><h1 className="mt-3 text-4xl font-black uppercase text-white">Saved opportunities</h1><p className="mt-3 text-[#8fa1a3]">Keep high-potential signals together while you verify sources and make decisions.</p>{saved.length ? <div className="mt-8 grid gap-3">{saved.map((x, i) => <OpportunityCard key={x.id} item={x} rank={i + 1} />)}</div> : <div className="panel mt-8 grid min-h-80 place-items-center p-8 text-center"><div><Bookmark className="mx-auto text-[#617174]" size={36} /><h2 className="mt-4 text-xl font-bold text-white">No saved opportunities yet</h2><p className="mx-auto mt-2 max-w-md text-[#8fa1a3]">Save a ranked signal to create a focused review queue. Nothing is submitted automatically.</p><ButtonLink href="/radar" className="mt-6"><Radar size={17} />Open radar</ButtonLink></div></div>}</section></PageShell>; }
