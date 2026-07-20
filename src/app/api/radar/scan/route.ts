import { handleError, ok } from "@/lib/api";
import { scanRequestSchema } from "@/lib/schemas";
import { createScanId, scanStages } from "@/lib/scan";
import type { ScanRecord } from "@/lib/types";

export async function POST(request: Request) { try { const { profileKey } = scanRequestSchema.parse(await request.json()); const startedAt = Date.now(); const scan: ScanRecord = { id: createScanId(), profileKey, status: "queued", progress: 0, stage: scanStages[0].label, reviewed: 0, rejected: 0, viable: 0, priority: 0, createdAt: new Date(startedAt).toISOString() }; return ok({ scan, startedAt, sourceMode: "prepared-demo-catalog", message: "Scan queued for deterministic backend processing." }, 202); } catch (error) { return handleError(error); } }
