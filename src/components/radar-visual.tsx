"use client";

import { UserRound } from "lucide-react";

const signals = [
  ["Local contract", "12%", "24%", "0s"], ["Business grant", "72%", "18%", ".5s"], ["Partnership", "78%", "65%", "1s"],
  ["Event opening", "20%", "72%", "1.5s"], ["Training program", "45%", "9%", "2s"], ["Vendor roster", "62%", "78%", "2.5s"],
];

export function RadarVisual({ scanning = false, compact = false }: { scanning?: boolean; compact?: boolean }) {
  return <div className={`radar-grid relative isolate aspect-square w-full overflow-hidden rounded-full border border-[#294238] bg-[#07100e] ${compact ? "max-w-[420px]" : "max-w-[580px]"}`} aria-label="Animated opportunity radar">
    {[22, 43, 64, 84].map((size) => <div key={size} className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#315443]/60" style={{ width: `${size}%` }} />)}
    <div className="absolute inset-0 radar-sweep" style={{ background: "conic-gradient(from 0deg, transparent 0 80%, rgba(120,240,167,.03) 87%, rgba(120,240,167,.28) 99%, transparent 100%)" }} />
    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#315443]/50" />
    <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#315443]/50" />
    <div className="absolute left-1/2 top-1/2 z-10 grid size-[15%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#78f0a7] bg-[#10251a] text-[#78f0a7] shadow-[0_0_28px_rgba(120,240,167,.2)]"><UserRound className="h-1/2 w-1/2" /></div>
    {signals.map(([label, left, top, delay], index) => <div key={label} className="absolute z-20" style={{ left, top, animationDelay: delay }}>
      <span className={`radar-ping block rounded-full border-2 ${index === 1 ? "size-3 border-[#f1bf63] bg-[#f1bf63]" : "size-2.5 border-[#78f0a7] bg-[#78f0a7]"}`} style={{ animationDelay: delay }} />
      {!compact && <span className="absolute left-3 top-0 whitespace-nowrap rounded-[3px] bg-[#07100e]/90 px-1.5 py-1 font-mono text-[9px] uppercase tracking-[.08em] text-[#c8d5d6]">{label}</span>}
    </div>)}
    {scanning && <div className="scan-line absolute inset-x-[12%] top-[10%] h-px bg-[#78f0a7] shadow-[0_0_14px_#78f0a7]" />}
  </div>;
}
