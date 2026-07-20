import { notFound } from "next/navigation";
import { opportunityById, demoProfiles } from "@/lib/demo-data";
import { generateDeterministicPlan } from "@/lib/action-plan";
import { PageShell } from "@/components/page-shell";
import { ActionPlanView } from "@/components/action-plan-view";

export default async function ActionPlanPage({ params }: { params: Promise<{ opportunityId: string }> }) {
  const { opportunityId } = await params; const opportunity = opportunityById(opportunityId); if (!opportunity) notFound(); const profile = demoProfiles[opportunity.profileKeys[0]]; const plan = generateDeterministicPlan(opportunity, profile);
  return <PageShell><ActionPlanView opportunity={opportunity} plan={plan} /></PageShell>;
}
