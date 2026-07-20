import { describe, expect, it } from "vitest";
import { demoProfiles, futureOutlooks, opportunities, opportunitiesFor } from "@/lib/demo-data";
import { generateDeterministicPlan } from "@/lib/action-plan";
import { preparednessProfileSchema } from "@/lib/schemas";
import { scoreLabel } from "@/lib/types";

describe("competition demo data", () => {
  it("keeps profile result sets meaningfully separated", () => {
    const sideHustler = opportunitiesFor("side_hustler").map((x) => x.id);
    const plumber = opportunitiesFor("plumber").map((x) => x.id);
    expect(sideHustler.length).toBe(9);
    expect(plumber.length).toBeGreaterThanOrEqual(2);
    expect(sideHustler.filter((id) => plumber.includes(id))).toHaveLength(0);
  });
  it("loads Marcus as a constrained preparedness profile", () => {
    const marcus = demoProfiles.side_hustler;
    expect(marcus.fullName).toBe("Marcus");
    expect(marcus.profileLabel).toBe("Side Hustler");
    expect(marcus.profession).toBe("Customer Service Representative");
    expect(marcus.targetIncome).toBe(2500);
    expect(marcus.weeklyHours).toBe(15);
    expect(marcus.remainEmployed).toBe(true);
    expect(preparednessProfileSchema.safeParse(marcus).success).toBe(true);
  });
  it("spans multiple categories and keeps the strongest matches within Marcus's constraints", () => {
    const results = opportunitiesFor("side_hustler");
    expect(new Set(results.map((item) => item.category)).size).toBeGreaterThanOrEqual(7);
    for (const item of results.slice(0, 3)) {
      expect(item.timeFitScore).toBeGreaterThanOrEqual(90);
      expect(item.budgetFitScore).toBeGreaterThanOrEqual(95);
      expect(item.opportunityTypeLabel).toBeTruthy();
      expect(item.validationRequirements?.length).toBeGreaterThan(0);
    }
  });
  it("labels every inference and keeps scores bounded", () => {
    for (const item of opportunities) {
      expect(item.opportunityScore).toBeGreaterThanOrEqual(0);
      expect(item.opportunityScore).toBeLessThanOrEqual(100);
      if (item.sourceKind === "inference") {
        expect(item.assumptions?.length).toBeGreaterThan(0);
        expect(item.validationStep).toBeTruthy();
        expect(item.confidenceScore).toBeLessThan(80);
      }
    }
  });
  it("creates a complete, verification-first action plan", () => {
    const opportunity = opportunitiesFor("side_hustler")[0];
    const plan = generateDeterministicPlan(opportunity, demoProfiles.side_hustler);
    expect(plan.planTitle).toBe("Opportunity Transition Plan");
    expect(plan.today.length).toBeGreaterThan(0);
    expect(plan.finalChecklist).toContain("Eligibility confirmed");
    expect(plan.outreachEmail).toContain("Marcus");
    expect(plan.riskControls).toContain("Do not quit current employment based on this plan.");
    expect(plan.riskControls).toContain("Do not assume grant approval.");
    expect(plan.riskControls).toContain("Treat income estimates as scenarios, not promises.");
    expect(plan.stopConditions?.length).toBeGreaterThan(0);
  });
  it("labels AI Future Outlook as a planning aid rather than a job-loss prediction", () => {
    const outlook = futureOutlooks.side_hustler!;
    expect(outlook.assistedTasks).toContain("Routine follow-up");
    expect(outlook.adjacentPaths.length).toBeGreaterThanOrEqual(5);
    expect(outlook.notice).toContain("not a prediction of job loss");
  });
  it("keeps evidence and AI inference distinct", () => {
    const inference = opportunitiesFor("side_hustler").find((item) => item.sourceKind === "inference")!;
    expect(inference.opportunityTypeLabel).toBe("AI strategic inference requiring validation");
    expect(inference.evidence.some((claim) => claim.origin === "source")).toBe(true);
    expect(inference.evidence.some((claim) => claim.origin === "ai")).toBe(true);
  });
  it("contains no unsupported guarantee language in user-facing fixtures", () => {
    const copy = JSON.stringify({ demoProfiles, opportunities }).toLowerCase();
    for (const claim of ["ai will take all jobs", "ai will replace your job", "guaranteed grant", "guaranteed income", "guaranteed side hustle", "future-proof career", "replacement-proof", "risk-free income", "easy money", "automatic approval", "you qualify", "you will earn"]) expect(copy).not.toContain(claim);
  });
  it("uses the required score bands", () => {
    expect(scoreLabel(95)).toBe("Exceptional Match");
    expect(scoreLabel(80)).toBe("Strong Match");
    expect(scoreLabel(65)).toBe("Possible Match");
    expect(scoreLabel(45)).toBe("Weak Match");
    expect(scoreLabel(20)).toBe("Reject");
  });
});
