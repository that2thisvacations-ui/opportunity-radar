import { fail, ok } from "@/lib/api";
import { opportunityById } from "@/lib/demo-data";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) { const { id } = await params; const opportunity = opportunityById(id); return opportunity ? ok({ opportunity }) : fail("Opportunity not found.", 404, "NOT_FOUND"); }
