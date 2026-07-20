"use client";

import { useEffect } from "react";
import { BrainCircuit, Check, ShieldAlert } from "lucide-react";
import type { FutureOutlook } from "@/lib/types";
import { track } from "@/lib/client-store";

function OutlookList({ title, items, color = "green" }: { title: string; items: string[]; color?: "green" | "gold" | "cyan" }) {
  const accent = color === "gold" ? "text-[#f1bf63]" : color === "cyan" ? "text-[#68cfe0]" : "text-[#78f0a7]";
  return <div><h3 className={`font-mono text-[11px] font-bold uppercase ${accent}`}>{title}</h3><ul className="mt-3 space-y-2">{items.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-[#a9bbba]"><Check size={14} className={`mt-1 shrink-0 ${accent}`} />{item}</li>)}</ul></div>;
}

export function FutureOutlookPanel({ outlook }: { outlook: FutureOutlook }) {
  useEffect(() => track("ai_future_outlook_viewed", { profile: outlook.profileKey }), [outlook.profileKey]);
  return <section id="ai-future-outlook" className="mt-10 border-y border-[#3c3423] bg-[#100f0b] py-8">
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between"><div className="max-w-3xl"><div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#f1bf63]"><BrainCircuit size={18} />AI Future Outlook · AI strategic inference</div><h2 className="mt-3 text-3xl font-black text-white">Prepare for changing tasks without predicting job loss.</h2><p className="mt-3 leading-7 text-[#b8b29e]">Based on Marcus&apos;s current skills, schedule, budget, and stated concerns, Opportunity Radar identifies several adjacent income paths worth validating.</p></div><div className="min-w-48 border-l border-[#4c422d] pl-5"><span className="eyebrow">Confidence</span><strong className="mt-2 block font-mono text-3xl text-[#f1bf63]">{outlook.confidence}%</strong><span className="mt-1 block text-sm text-[#9e9785]">Planning confidence</span></div></div>
    <div className="mt-8 grid gap-7 border-t border-[#3c3423] pt-7 md:grid-cols-2 xl:grid-cols-3"><OutlookList title="Tasks increasingly assisted by AI" items={outlook.assistedTasks} color="gold" /><OutlookList title="Human strengths that remain valuable" items={outlook.humanStrengths} /><OutlookList title="Adjacent opportunity paths" items={outlook.adjacentPaths} color="cyan" /><OutlookList title="Evidence used" items={outlook.evidence} color="cyan" /><OutlookList title="Assumptions" items={outlook.assumptions} color="gold" /><OutlookList title="Recommended validation" items={outlook.validationSteps} /></div>
    <div className="mt-7 grid gap-5 border-t border-[#3c3423] pt-6 md:grid-cols-[1fr_auto]"><div><div className="eyebrow">Recommended preparation window</div><p className="mt-2 font-semibold text-white">{outlook.preparationWindow}</p><p className="mt-2 text-sm text-[#9e9785]">Limitations: {outlook.limitations.join(" ")}</p></div><div className="flex max-w-xl gap-3 border border-[#6c5630] bg-[#18150e] p-4 text-sm leading-6 text-[#d2c8ac]"><ShieldAlert className="mt-0.5 shrink-0 text-[#f1bf63]" size={18} />{outlook.notice}</div></div>
  </section>;
}
