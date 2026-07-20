import { BrainCircuit, Database, Radio, Search } from "lucide-react";
import type { SourceKind } from "@/lib/types";
import { sourceLabel } from "@/lib/types";

export function SourceBadge({ kind }: { kind: SourceKind }) {
  const Icon = kind === "inference" ? BrainCircuit : kind === "live" ? Radio : kind === "pattern" ? Search : Database;
  const style = kind === "inference" ? "border-[#705c32] bg-[#201b0f] text-[#f1bf63]" : kind === "live" ? "border-[#315443] bg-[#10251a] text-[#78f0a7]" : "border-[#34494c] bg-[#152529] text-[#b8c8c9]";
  return <span className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[.06em] ${style}`}><Icon size={12} />{sourceLabel(kind)}</span>;
}
