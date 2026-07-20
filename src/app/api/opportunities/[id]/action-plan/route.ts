import { fail, ok } from "@/lib/api";
import { generateDeterministicPlan } from "@/lib/action-plan";
import { demoProfiles, opportunityById } from "@/lib/demo-data";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) { const { id } = await params; const item = opportunityById(id); if (!item) return fail("Opportunity not found.", 404, "NOT_FOUND"); return ok({ actionPlan: generateDeterministicPlan(item, demoProfiles[item.profileKeys[0]]), mode: "deterministic-fallback", generatedAt: new Date().toISOString() }, 201); }
