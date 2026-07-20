export const opportunityCategories = [
  "Grants", "Contracts", "RFPs", "Competitions", "Fellowships", "Scholarships",
  "Partnerships", "Events", "Speaking opportunities", "Vendor opportunities",
  "Business incentives", "Tax incentives", "Emerging-market opportunities",
  "Freelance opportunities", "Licensing opportunities", "Training programs",
  "Community programs", "Strategic collaborations",
] as const;

export type ProfileKey = "side_hustler" | "photographer" | "nurse" | "plumber" | "consultant";
export type SourceKind = "live" | "demo" | "inference" | "pattern";
export type ScanStatus = "queued" | "profiling" | "searching" | "normalizing" | "scoring" | "ranking" | "complete" | "failed";

export interface UserProfile {
  id: ProfileKey | string;
  fullName: string;
  city: string;
  region: string;
  country: string;
  profession: string;
  industry: string;
  businessType: string;
  skills: string[];
  certifications: string[];
  yearsExperience: number;
  currentIncomeRange: string;
  targetIncome: number;
  weeklyHours: number;
  investmentRange: string;
  preferredCategories: string[];
  workLocation: "Remote" | "Local" | "Both";
  timeFocus: "Short-term" | "Long-term" | "Both";
  riskTolerance: "Low" | "Moderate" | "High";
  experienceLevel: string;
  resources: string[];
  excludedIndustries: string[];
  summary: string;
  profileLabel?: string;
  employmentStatus?: string;
  primaryConcern?: string;
  availability?: string[];
  technologyComfort?: "Beginner" | "Intermediate" | "Advanced";
  primaryMotivation?: string;
  remainEmployed?: boolean;
  transitionTimeHorizon?: string;
}

export interface EvidenceClaim {
  claim: string;
  origin: "source" | "ai";
}

export interface Opportunity {
  id: string;
  profileKeys: ProfileKey[];
  title: string;
  organization: string;
  category: string;
  description: string;
  sourceName: string;
  sourceUrl: string;
  sourceKind: SourceKind;
  publishedDate: string;
  deadline: string;
  location: string;
  remoteEligible: boolean;
  eligibility: string[];
  requiredSkills: string[];
  requiredMaterials: string[];
  estimatedValue: string;
  estimatedTimeCommitment: string;
  applicationDifficulty: "Low" | "Moderate" | "High";
  competitionLevel: "Low" | "Moderate" | "High";
  sourceConfidence: number;
  expirationStatus: "Open" | "Closing soon" | "Expired" | "Verify";
  geographicMatch: number;
  profileMatch: number;
  opportunityScore: number;
  urgencyScore: number;
  revenuePotentialScore: number;
  effortScore: number;
  confidenceScore: number;
  strategicValueScore: number;
  riskScore: number;
  timeFitScore: number;
  skillFitScore: number;
  incomePathScore?: number;
  budgetFitScore?: number;
  eligibilityConfidenceScore?: number;
  timeToActionScore?: number;
  learningValueScore?: number;
  resilienceScore?: number;
  evidenceQualityScore?: number;
  startupCostEstimate?: string;
  opportunityTypeLabel?: "Verified source-backed opportunity" | "Source-backed program requiring eligibility review" | "AI strategic inference requiring validation" | "Educational resource" | "Local event" | "Training opportunity";
  skillFitExplanation?: string;
  locationFitExplanation?: string;
  scheduleFitExplanation?: string;
  budgetFitExplanation?: string;
  missingInformation?: string[];
  validationRequirements?: string[];
  aiSummary: string;
  whyItMatches: string[];
  whyItMayNotMatch: string[];
  recommendedNextStep: string;
  discoveredAt: string;
  verifiedAt: string;
  evidence: EvidenceClaim[];
  assumptions?: string[];
  validationStep?: string;
  outreachTarget?: string;
}

export interface RejectedOpportunity {
  id: string;
  title: string;
  organization: string;
  reason: string;
  score: number;
}

export interface ScanRecord {
  id: string;
  profileKey: ProfileKey;
  status: ScanStatus;
  progress: number;
  stage: string;
  reviewed: number;
  rejected: number;
  viable: number;
  priority: number;
  createdAt: string;
}

export interface ActionPlan {
  opportunityId: string;
  immediateDecision: string;
  eligibilityCheck: string[];
  missingRequirements: string[];
  documents: string[];
  people: string[];
  researchTasks: string[];
  applicationSteps: string[];
  today: string[];
  within48Hours: string[];
  beforeDeadline: string[];
  outreachEmail: string;
  callScript: string;
  researchBrief: string;
  riskControls: string[];
  finalChecklist: string[];
  milestones: { title: string; offsetDays: number }[];
  planTitle?: string;
  thisWeek?: string[];
  thisMonth?: string[];
  resourceChecklist?: string[];
  validationChecklist?: string[];
  estimatedTime?: string;
  estimatedCost?: string;
  stopConditions?: string[];
  nextReviewDate?: string;
}

export interface FutureOutlook {
  profileKey: ProfileKey;
  currentRole: string;
  assistedTasks: string[];
  humanStrengths: string[];
  adjacentPaths: string[];
  evidence: string[];
  assumptions: string[];
  confidence: number;
  validationSteps: string[];
  limitations: string[];
  preparationWindow: string;
  notice: string;
}

export function scoreLabel(score: number) {
  if (score >= 90) return "Exceptional Match";
  if (score >= 75) return "Strong Match";
  if (score >= 60) return "Possible Match";
  if (score >= 40) return "Weak Match";
  return "Reject";
}

export function sourceLabel(kind: SourceKind) {
  return ({ live: "Verified source-backed opportunity", demo: "Source-backed program · eligibility review", inference: "AI strategic inference · validate", pattern: "Inferred pattern · validate" })[kind];
}
