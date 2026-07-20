import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().min(2), city: z.string().min(2), region: z.string().min(2), country: z.string().min(2),
  profession: z.string().min(2), industry: z.string().min(2), businessType: z.string().min(2),
  skills: z.array(z.string()).min(1), certifications: z.array(z.string()), yearsExperience: z.number().min(0).max(80),
  currentIncomeRange: z.string(), targetIncome: z.number().positive(), weeklyHours: z.number().min(1).max(100),
  investmentRange: z.string(), preferredCategories: z.array(z.string()).min(1), workLocation: z.enum(["Remote", "Local", "Both"]),
  timeFocus: z.enum(["Short-term", "Long-term", "Both"]), riskTolerance: z.enum(["Low", "Moderate", "High"]),
  experienceLevel: z.string(), resources: z.array(z.string()), excludedIndustries: z.array(z.string()), summary: z.string().optional(),
  profileLabel: z.string().optional(), employmentStatus: z.string().optional(), primaryConcern: z.string().optional(),
  availability: z.array(z.string()).optional(), technologyComfort: z.enum(["Beginner", "Intermediate", "Advanced"]).optional(),
  primaryMotivation: z.string().optional(), remainEmployed: z.boolean().optional(), transitionTimeHorizon: z.string().optional(),
});

export const preparednessProfileSchema = profileSchema.extend({
  employmentStatus: z.string().min(2),
  primaryConcern: z.string().min(2),
  availability: z.array(z.string()).min(1),
  technologyComfort: z.enum(["Beginner", "Intermediate", "Advanced"]),
  primaryMotivation: z.string().min(2),
  remainEmployed: z.boolean(),
  transitionTimeHorizon: z.string().min(2),
});

export const scanRequestSchema = z.object({ profileKey: z.enum(["side_hustler", "photographer", "nurse", "plumber", "consultant"]).default("side_hustler") });

export const opportunityOutputSchema = z.object({
  title: z.string(), organization: z.string(), category: z.string(), description: z.string(), sourceName: z.string(), sourceUrl: z.string().url(),
  eligibility: z.array(z.string()), requiredSkills: z.array(z.string()), opportunityScore: z.number().min(0).max(100), aiSummary: z.string(),
  whyItMatches: z.array(z.string()), whyItMayNotMatch: z.array(z.string()), recommendedNextStep: z.string(),
});
