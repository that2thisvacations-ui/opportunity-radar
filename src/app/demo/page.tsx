"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Database, RotateCcw, ShieldX } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { RadarVisual } from "@/components/radar-visual";
import { Button } from "@/components/ui/button";
import { demoProfiles, rejectedByProfile, scanSummaryByProfile } from "@/lib/demo-data";
import { scanStages } from "@/lib/scan";
import { clientStore, track } from "@/lib/client-store";
import type { ScanRecord } from "@/lib/types";

export default function DemoPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"ready" | "scanning" | "complete">("ready");
  const [scan, setScan] = useState<ScanRecord | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const profile = demoProfiles.side_hustler;
  const summary = scanSummaryByProfile.side_hustler;
  const scanId = scan?.id;

  async function start() {
    track("opportunity_scan_started", { profile: "side_hustler" });
    setMode("scanning");
    const response = await fetch("/api/radar/scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ profileKey: "side_hustler" }) });
    const body = await response.json();
    setScan(body.scan); setStartedAt(body.startedAt);
  }

  useEffect(() => {
    if (mode !== "scanning" || !scanId || !startedAt) return;
    const poll = window.setInterval(async () => {
      const response = await fetch(`/api/radar/status?scanId=${scanId}&profileKey=side_hustler&startedAt=${startedAt}`, { cache: "no-store" });
      const body = await response.json(); setScan(body.scan);
      if (body.scan.status === "complete") { window.clearInterval(poll); setMode("complete"); track("opportunity_scan_completed", { id: scanId }); }
    }, 650);
    return () => window.clearInterval(poll);
  }, [mode, scanId, startedAt]);

  const stageIndex = Math.min(scanStages.length - 1, Math.floor((scan?.progress || 0) / 13));
  return <div className="min-h-screen bg-[#050807]"><AppHeader publicMode /><main className="shell py-8 sm:py-12">
    {mode === "ready" && <div className="grid min-h-[calc(100vh-160px)] items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
      <div><div className="eyebrow">Deterministic competition scenario · {profile.profileLabel}</div><h1 className="mt-4 text-4xl font-black uppercase text-white sm:text-6xl">Meet Marcus.<br /><span className="text-[#78f0a7]">Prepare before change is urgent.</span></h1><p className="mt-5 max-w-xl text-lg leading-8 text-[#9db0b1]">Marcus works full-time in customer service. Some tasks in his role may become increasingly AI-assisted, so he wants to test a practical side-income path while remaining employed.</p>
        <div className="mt-8 panel divide-y divide-[#26383b]"><div className="p-5"><span className="eyebrow">Current work</span><p className="mt-2 text-xl font-bold text-white">{profile.profession}</p><p className="mt-1 text-sm text-[#8fa1a3]">{profile.city}, {profile.region} · {profile.weeklyHours} hours/week · {profile.investmentRange}</p></div><div className="grid grid-cols-2 gap-px p-5 text-sm"><div><span className="muted">Income goal</span><strong className="mt-1 block text-[#f1bf63]">+${profile.targetIncome.toLocaleString()}/month</strong></div><div><span className="muted">Build strategy</span><strong className="mt-1 block text-white">While employed</strong></div></div><div className="p-5"><span className="eyebrow">Current concern</span><p className="mt-2 text-sm leading-6 text-[#b8c6c6]">{profile.primaryConcern}</p></div></div>
        <Button onClick={start} className="mt-6 min-h-12 w-full sm:w-auto">Run Marcus&apos;s opportunity scan <ArrowRight size={18} /></Button>
      </div><div className="flex justify-center lg:justify-end"><RadarVisual /></div>
    </div>}

    {mode === "scanning" && <div className="mx-auto max-w-5xl"><div className="text-center"><div className="eyebrow">Scan {scan?.id}</div><h1 className="mt-3 text-3xl font-black uppercase text-white sm:text-5xl">Investigating the signal field</h1><p className="mt-3 text-[#8fa1a3]">Prepared records are being normalized, rejected, scored, and ranked by the backend.</p></div>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr]"><RadarVisual scanning compact /><div className="panel overflow-hidden"><div className="border-b border-[#26383b] p-5"><div className="flex items-end justify-between"><div><div className="eyebrow">Current stage</div><p className="mt-2 font-bold text-white">{scanStages[stageIndex]?.label}</p></div><span className="font-mono text-2xl font-black text-[#78f0a7]">{scan?.progress || 0}%</span></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#26383b]"><div className="h-full bg-[#78f0a7] transition-all duration-500" style={{ width: `${scan?.progress || 0}%` }} /></div></div>
        <div className="max-h-[390px] divide-y divide-[#26383b] overflow-auto">{scanStages.map((stage, i) => <div key={`${stage.label}`} className={`flex gap-3 p-4 transition ${i === stageIndex ? "bg-[#10251a]" : ""}`}><span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${i < stageIndex ? "border-[#78f0a7] bg-[#78f0a7] text-[#07100e]" : i === stageIndex ? "border-[#78f0a7] text-[#78f0a7]" : "border-[#34494c] text-[#617174]"}`}>{i < stageIndex ? <Check size={12} /> : <span className="text-[9px]">{i + 1}</span>}</span><div><p className={`text-sm font-semibold ${i <= stageIndex ? "text-white" : "text-[#617174]"}`}>{stage.label}</p><p className="mt-1 text-xs text-[#718386]">{stage.detail}</p></div></div>)}</div></div></div>
      <div className="mt-8 flex flex-wrap justify-center gap-5 font-mono text-xs uppercase text-[#8fa1a3]"><span className="flex items-center gap-2"><Database size={15} className="text-[#68cfe0]" />Prepared demo evidence</span><span className="flex items-center gap-2"><ShieldX size={15} className="text-[#ff7c72]" />{Math.min(rejectedByProfile.side_hustler.length, Math.floor((scan?.progress || 0) / 20))} weak signals filtered</span></div>
    </div>}

    {mode === "complete" && scan && <div className="mx-auto max-w-4xl py-12 text-center fade-up"><div className="mx-auto grid size-24 place-items-center rounded-full border border-[#78f0a7] bg-[#10251a] text-[#78f0a7] shadow-[0_0_48px_rgba(120,240,167,.18)]"><Check size={40} /></div><div className="eyebrow mt-8">Opportunity landscape processed</div><h1 className="mt-3 text-4xl font-black uppercase text-white sm:text-6xl">Radar complete</h1><div className="mt-10 grid grid-cols-2 overflow-hidden rounded-[8px] border border-[#26383b] bg-[#26383b] sm:grid-cols-4">{[[summary.reviewed, "Signals reviewed"], [summary.rejected, "Rejected"], [summary.viable, "Viable opportunities"], [summary.priority, "High-priority matches"]].map(([value, label]) => <div key={label} className="bg-[#0b1518] p-5"><strong className="font-mono text-3xl text-[#f1bf63]">{value}</strong><span className="mt-2 block text-xs text-[#8fa1a3]">{label}</span></div>)}</div><p className="mx-auto mt-7 max-w-2xl leading-7 text-[#9db0b1]">The radar filtered expired, unsupported, high-cost, and ineligible signals. The viable set spans training, local programs, readiness support, events, mentorship, and one clearly labeled strategic inference.</p><Button className="mt-8 min-h-12" onClick={() => router.push(`/radar/${scan.id}?profile=side_hustler`)}>Inspect opportunity signals <ArrowRight size={18} /></Button><button className="mx-auto mt-4 flex items-center gap-2 text-sm text-[#8fa1a3] hover:text-white" onClick={() => { clientStore.reset(); setMode("ready"); setScan(null); }}><RotateCcw size={15} />Reset demo</button></div>}
  </main></div>;
}
