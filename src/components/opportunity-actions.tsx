"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Bookmark, Flag, ListChecks, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clientStore, track, useSavedIds } from "@/lib/client-store";

export function OpportunityActions({ opportunityId, sourceUrl, transitionMode = false }: { opportunityId: string; sourceUrl: string; transitionMode?: boolean }) {
  const router = useRouter(); const saved = useSavedIds().includes(opportunityId); const [reported, setReported] = useState(false); const [reportReason, setReportReason] = useState("Incorrect information");
  return <div className="grid gap-2"><Button onClick={() => { track(transitionMode ? "transition_plan_generated" : "action_plan_generated", { id: opportunityId }); router.push(`/action-plan/${opportunityId}`); }}><ListChecks size={17} />Generate {transitionMode ? "transition plan" : "action plan"}</Button><Button variant="secondary" onClick={() => { clientStore.toggleSaved(opportunityId); track("opportunity_saved", { id: opportunityId }); }}><Bookmark size={17} fill={saved ? "currentColor" : "none"} />{saved ? "Saved" : "Save opportunity"}</Button><Button variant="secondary" onClick={() => { track("source_opened", { id: opportunityId }); window.open(sourceUrl, "_blank", "noopener,noreferrer"); }}><ArrowUpRight size={17} />Open original source</Button><Button variant="danger" onClick={() => { clientStore.reject(opportunityId); track("opportunity_signal_rejected", { id: opportunityId }); router.push("/radar"); }}><X size={17} />Reject opportunity</Button><select aria-label="Report reason" value={reportReason} onChange={(event) => setReportReason(event.target.value)} className="mt-2 min-h-10 rounded-[5px] border border-[#34494c] bg-[#0b1518] px-2 text-xs text-[#a9bbba]">{["Incorrect information", "Expired opportunity", "Misleading eligibility", "Broken source", "Unsafe recommendation", "Duplicate opportunity"].map((reason) => <option key={reason}>{reason}</option>)}</select><button onClick={() => { setReported(true); track("opportunity_result_reported", { id: opportunityId, reason: reportReason }); }} className="flex items-center justify-center gap-2 py-2 text-xs text-[#718386] hover:text-white"><Flag size={13} />{reported ? "Report recorded for review" : "Report this result"}</button></div>;
}
