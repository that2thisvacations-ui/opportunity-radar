import { ShieldCheck } from "lucide-react";

export function TrustNotice({ compact = false }: { compact?: boolean }) {
  return <div className={`flex gap-3 border border-[#304443] bg-[#0b1717] text-[#a9bbba] ${compact ? "rounded-[6px] p-3 text-xs" : "rounded-[8px] p-4 text-sm"}`}><ShieldCheck className="mt-0.5 shrink-0 text-[#68cfe0]" size={18} /><p><strong className="text-white">Research and planning assistance, not a prediction or guarantee.</strong> Opportunity Radar does not predict individual job loss. Confirm program eligibility, deadlines, terms, and source authenticity directly. Funding and income estimates are planning scenarios.</p></div>;
}
