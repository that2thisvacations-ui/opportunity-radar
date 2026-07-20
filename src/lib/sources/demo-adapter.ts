import type { SourceAdapter, SourceResult, ValidationResult } from "@/lib/sources/types";
import type { Opportunity, ProfileKey, UserProfile } from "@/lib/types";
import { opportunitiesFor } from "@/lib/demo-data";

export class DemoCatalogAdapter implements SourceAdapter {
  id = "prepared-demo-catalog";
  async search(profile: UserProfile, category: string): Promise<SourceResult[]> { return opportunitiesFor(profile.id as ProfileKey).filter((o) => o.category === category).map((o) => ({ externalId: o.id, payload: o, fetchedAt: new Date().toISOString(), sourceUrl: o.sourceUrl })); }
  async normalize(result: SourceResult): Promise<Opportunity | null> { return result.payload as Opportunity; }
  async validate(result: Opportunity): Promise<ValidationResult> { const warnings = result.sourceKind === "inference" ? ["Strategic inference requires independent validation."] : []; return { valid: result.expirationStatus !== "Expired" && Boolean(result.sourceUrl), confidence: result.sourceConfidence, warnings }; }
  async deduplicate(results: Opportunity[]) { return Array.from(new Map(results.map((r) => [r.id, r])).values()); }
}
