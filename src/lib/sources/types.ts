import type { Opportunity, UserProfile } from "@/lib/types";

export interface SourceResult { externalId: string; payload: unknown; fetchedAt: string; sourceUrl: string; }
export interface ValidationResult { valid: boolean; confidence: number; warnings: string[]; }
export interface SourceAdapter {
  id: string;
  search(profile: UserProfile, category: string): Promise<SourceResult[]>;
  normalize(result: SourceResult): Promise<Opportunity | null>;
  validate(result: Opportunity): Promise<ValidationResult>;
  deduplicate(results: Opportunity[]): Promise<Opportunity[]>;
}
