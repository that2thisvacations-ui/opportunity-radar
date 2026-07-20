"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Radar as RadarIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { demoProfiles } from "@/lib/demo-data";
import type { ProfileKey } from "@/lib/types";
import { clientStore, track } from "@/lib/client-store";

export default function RadarHome() {
  const router = useRouter();
  const profiles = Object.entries(demoProfiles) as [ProfileKey, (typeof demoProfiles)[ProfileKey]][];
  async function launch(key: ProfileKey) { clientStore.setProfile(key); track("scan_started", { profile: key }); const response = await fetch("/api/radar/scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ profileKey: key }) }); const body = await response.json(); router.push(`/radar/${body.scan.id}?profile=${key}`); }
  return <PageShell><section className="shell py-10"><div className="flex flex-col justify-between gap-5 border-b border-[#26383b] pb-8 sm:flex-row sm:items-end"><div><div className="eyebrow">Discovery control</div><h1 className="mt-3 text-4xl font-black uppercase text-white">Choose an intelligence profile</h1><p className="mt-3 max-w-2xl text-[#8fa1a3]">Each profile produces a different search plan, rejection set, and ranking strategy.</p></div><RadarIcon className="text-[#78f0a7]" size={40} /></div>
    <div className="mt-8 grid gap-4 md:grid-cols-2">{profiles.map(([key, profile]) => <article key={key} className="panel flex flex-col p-6"><div className="eyebrow">{profile.city}, {profile.region}</div><h2 className="mt-3 text-2xl font-bold text-white">{profile.profession}</h2><p className="mt-3 flex-1 leading-7 text-[#8fa1a3]">{profile.summary}</p><div className="mt-5 flex flex-wrap gap-2">{profile.skills.slice(0, 3).map((s) => <span key={s} className="rounded-[4px] bg-[#152529] px-2 py-1 text-xs text-[#b9c6c7]">{s}</span>)}</div><Button className="mt-6 w-full justify-between" onClick={() => launch(key)}>Run this profile <ArrowRight size={17} /></Button></article>)}</div>
  </section></PageShell>;
}
