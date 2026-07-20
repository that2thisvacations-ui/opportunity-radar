"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, Clock3, MapPin, Sparkles } from "lucide-react";
import type { Opportunity } from "@/lib/types";
import { clientStore, track, useSavedIds } from "@/lib/client-store";
import { ScoreRing } from "@/components/score-ring";
import { SourceBadge } from "@/components/source-badge";

export function OpportunityCard({ item, rank }: { item: Opportunity; rank: number }) {
  const saved = useSavedIds().includes(item.id);
  return <article className={`panel group relative grid gap-5 p-5 transition hover:border-[#426157] sm:grid-cols-[auto_1fr_auto] ${rank === 1 ? "border-[#705c32]" : ""}`}>
    <div className="flex items-center gap-3 sm:block"><span className="font-mono text-[10px] font-bold uppercase text-[#6f8183]">Rank {String(rank).padStart(2, "0")}</span><div className="mt-0 sm:mt-3"><ScoreRing score={item.opportunityScore} size="sm" /></div></div>
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2"><SourceBadge kind={item.sourceKind} /><span className="font-mono text-[10px] font-bold uppercase text-[#68cfe0]">{item.opportunityTypeLabel || item.category}</span>{rank === 1 && <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[#f1bf63]"><Sparkles size={12} />High-priority match</span>}</div>
      <Link href={`/opportunities/${item.id}`} onClick={() => track("opportunity_result_opened", { id: item.id })}><h3 className="mt-3 text-xl font-bold leading-tight text-white group-hover:text-[#78f0a7]">{item.title}</h3></Link>
      <p className="mt-1 text-sm font-medium text-[#c8d5d6]">{item.organization}</p>
      <p className="mt-3 line-clamp-2 max-w-3xl text-sm leading-6 text-[#8fa1a3]">{item.aiSummary}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#a9bbba]"><span className="flex items-center gap-1.5"><MapPin size={14} className="text-[#68cfe0]" />{item.location}</span><span className="flex items-center gap-1.5"><Clock3 size={14} className="text-[#68cfe0]" />{item.deadline}</span><strong className="text-[#f1bf63]">{item.estimatedValue}</strong>{item.startupCostEstimate && <span>Startup scenario: {item.startupCostEstimate}</span>}</div>
    </div>
    <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-end">
      <button aria-label={saved ? "Remove from saved" : "Save opportunity"} title={saved ? "Remove from saved" : "Save opportunity"} className={`grid size-10 place-items-center rounded-[6px] border transition ${saved ? "border-[#315443] bg-[#10251a] text-[#78f0a7]" : "border-[#34494c] text-[#8fa1a3] hover:text-white"}`} onClick={() => { clientStore.toggleSaved(item.id); track("opportunity_saved", { id: item.id }); }}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button>
      <Link href={`/opportunities/${item.id}`} aria-label={`Open ${item.title}`} className="grid size-10 place-items-center rounded-[6px] border border-[#34494c] text-white transition hover:border-[#78f0a7] hover:text-[#78f0a7]"><ArrowRight size={17} /></Link>
    </div>
  </article>;
}
