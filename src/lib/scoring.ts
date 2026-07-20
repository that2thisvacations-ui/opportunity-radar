import type { Opportunity } from "@/lib/types";

export const preparednessWeights = {
  skillFit: 0.15,
  scheduleFit: 0.12,
  budgetFit: 0.12,
  incomePathRelevance: 0.14,
  timeToAction: 0.10,
  learningValue: 0.09,
  longTermResilience: 0.10,
  eligibilityConfidence: 0.08,
  evidenceQuality: 0.07,
  locationFit: 0.03,
} as const;

export function calculatePreparednessScore(item: Opportunity) {
  const weighted =
    item.skillFitScore * preparednessWeights.skillFit +
    item.timeFitScore * preparednessWeights.scheduleFit +
    (item.budgetFitScore ?? item.timeFitScore) * preparednessWeights.budgetFit +
    (item.incomePathScore ?? item.revenuePotentialScore) * preparednessWeights.incomePathRelevance +
    (item.timeToActionScore ?? item.urgencyScore) * preparednessWeights.timeToAction +
    (item.learningValueScore ?? item.strategicValueScore) * preparednessWeights.learningValue +
    (item.resilienceScore ?? item.strategicValueScore) * preparednessWeights.longTermResilience +
    (item.eligibilityConfidenceScore ?? item.confidenceScore) * preparednessWeights.eligibilityConfidence +
    (item.evidenceQualityScore ?? item.sourceConfidence) * preparednessWeights.evidenceQuality +
    item.geographicMatch * preparednessWeights.locationFit;

  const riskPenalty = Math.max(0, item.riskScore - 20) * 0.1;
  return Math.max(0, Math.min(100, Math.round(weighted - riskPenalty)));
}
