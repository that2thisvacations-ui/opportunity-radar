import type { ActionPlan, Opportunity, UserProfile } from "@/lib/types";

export function generateDeterministicPlan(opportunity: Opportunity, profile: UserProfile): ActionPlan {
  const firstName = profile.fullName.split(" ")[0];
  if (profile.id === "side_hustler") {
    return {
      opportunityId: opportunity.id,
      planTitle: "Opportunity Transition Plan",
      immediateDecision: "Proceed with a 30-day, low-cost validation cycle while remaining employed. Choose one adjacent income path, gather direct evidence, and stop or revise if demand does not appear.",
      eligibilityCheck: opportunity.eligibility.map((item) => `Confirm directly: ${item}`),
      missingRequirements: opportunity.missingInformation ?? opportunity.whyItMayNotMatch,
      documents: ["One-page skills inventory", "30-day test budget capped at $300", "Customer interview notes", "Simple service statement", ...opportunity.requiredMaterials.slice(0, 2)],
      people: [opportunity.organization, opportunity.outreachTarget || "Program coordinator", "Five local business owners or potential customers", "One trusted reviewer or mentor"],
      researchTasks: ["Confirm program eligibility and current dates at the source.", "Compare the top three recommended paths against the 15-hour weekly limit.", "Document which claims are source-backed and which are AI inference.", "Record every cost before purchasing a tool or course."],
      applicationSteps: ["Choose one primary direction.", "Complete one foundational lesson or workshop.", "Interview five potential customers.", "Define one narrow pilot offer.", "Run a small outreach test and review the evidence."],
      today: ["Review the top three paths and choose one direction to validate first.", "Confirm the 15-hour weekly boundary and $300 maximum test budget.", "Write one measurable 30-day outcome."],
      within48Hours: ["Complete one free introductory AI or digital-skills lesson.", "Register for or verify one local small-business workshop.", "List two tasks Marcus can already perform for a small business."],
      thisWeek: ["Create a simple skills inventory.", "Schedule five customer or local-business conversations.", "Draft one service statement without buying software."],
      thisMonth: ["Contact ten qualified prospects.", "Book two discovery conversations.", "Deliver one small pilot where appropriate.", "Review results and decide whether to continue, revise, or reject the path."],
      beforeDeadline: ["Confirm every program requirement directly with its source.", "Apply to one relevant training, readiness, or support program only after eligibility review.", "Keep receipts, notes, and source timestamps for the 30-day review."],
      outreachEmail: `Subject: Quick question about customer follow-up at your business\n\nHello,\n\nI am ${firstName}, a Las Vegas customer service professional exploring a small evening-and-weekend service focused on client follow-up and customer operations. I am interviewing a few local business owners before building anything. Would you be open to a 15-minute conversation about where inquiries, scheduling, or follow-up currently break down?\n\nThis is research, not a sales commitment.\n\nThank you,\n${firstName}`,
      callScript: `Hello, my name is ${firstName}. I work full-time in customer service and I am researching a small side service for local businesses. I am not selling anything today. Could I ask two short questions about how your team handles missed inquiries, scheduling, and follow-up?`,
      researchBrief: `${opportunity.title} is a ${opportunity.opportunityTypeLabel?.toLowerCase() || opportunity.category.toLowerCase()} matched to Marcus's customer-service skills, Las Vegas location, 15-hour weekly limit, and $300 starting budget. Its ${opportunity.opportunityScore}-point score is a planning aid, not a promise of eligibility, funding, customers, or income.`,
      riskControls: ["Do not quit current employment based on this plan.", "Do not assume grant approval.", "Do not take high-interest debt.", "Validate customer demand before major spending.", "Confirm program eligibility directly with the source.", "Treat income estimates as scenarios, not promises.", "Do not use real customer data without permission and safeguards."],
      resourceChecklist: ["Laptop and reliable internet", "15-hour weekly calendar boundary", "$300 maximum test budget", "Interview note template", "Source-verification log"],
      validationChecklist: ["Five customer conversations completed", "One repeated problem documented", "One program's eligibility confirmed", "Pilot scope and price tested", "No unsupported income or funding assumption used"],
      finalChecklist: ["Primary path selected", "Eligibility confirmed", "Source and date verified", "Budget remains within $300", "Employment schedule protected", "Demand evidence recorded", "30-day continue, revise, or stop decision documented"],
      estimatedTime: "Approximately 10-15 hours per week for 30 days",
      estimatedCost: "$0-$300 maximum test budget",
      stopConditions: ["No repeated customer problem appears after five interviews.", "The path requires debt or spending above $300.", "The work conflicts with employment terms or schedule.", "Eligibility or source authenticity cannot be confirmed.", "The test would require unsafe handling of customer data."],
      nextReviewDate: "30 days after plan start",
      milestones: [{ title: "Choose primary path", offsetDays: 1 }, { title: "Foundational learning complete", offsetDays: 7 }, { title: "Five demand interviews complete", offsetDays: 14 }, { title: "Narrow pilot offer ready", offsetDays: 21 }, { title: "Continue, revise, or stop review", offsetDays: 30 }],
    };
  }
  return {
    opportunityId: opportunity.id,
    immediateDecision: `Proceed to validation. This ${opportunity.opportunityScore}-point match is strong enough to justify a focused two-hour verification sprint before committing more time.`,
    eligibilityCheck: opportunity.eligibility.map((item) => `Confirm: ${item}`),
    missingRequirements: opportunity.whyItMayNotMatch,
    documents: opportunity.requiredMaterials,
    people: [opportunity.organization, opportunity.outreachTarget || "Program or procurement contact", "One relevant past client who can serve as a reference"],
    researchTasks: [`Open the original source and confirm the ${opportunity.deadline} deadline.`, "Verify eligibility language and submission format.", "Check for amendments, fees, or mandatory briefings.", "Document the source contact and verification time."],
    applicationSteps: ["Create a requirement-to-evidence matrix.", "Gather existing materials before drafting new content.", "Tailor proof points to the buyer's stated outcomes.", "Run a final compliance check before submission."],
    today: ["Open and verify the original source.", `Confirm the top blocker: ${opportunity.whyItMayNotMatch[0]}`, `Create a folder for ${opportunity.title}.`],
    within48Hours: [`Prepare ${opportunity.requiredMaterials.slice(0, 2).join(" and ")}.`, "Contact the program owner with one precise eligibility question.", "Ask a past client to confirm reference availability."],
    beforeDeadline: ["Finalize every required document.", "Check file names, formats, and page limits.", "Submit early enough to resolve upload issues.", "Save confirmation and a complete submission copy."],
    outreachEmail: `Subject: Question regarding ${opportunity.title}\n\nHello ${opportunity.organization} team,\n\nI am ${profile.fullName}, a ${profile.profession.toLowerCase()} based in ${profile.city}. My background includes ${profile.skills.slice(0, 3).join(", ")}. I am reviewing ${opportunity.title} and would like to confirm one point before preparing a submission: [INSERT PRECISE ELIGIBILITY QUESTION].\n\nThank you for your guidance,\n${firstName}`,
    callScript: `Hello, my name is ${profile.fullName}. I am calling about ${opportunity.title}. I have reviewed the available information and appear to meet the core requirements. Could you confirm the current deadline, whether any amendments have been issued, and the best contact for an eligibility question?`,
    researchBrief: `${opportunity.organization} is presenting a ${opportunity.category.toLowerCase()} opportunity estimated at ${opportunity.estimatedValue}. The strongest fit signals are ${opportunity.requiredSkills.slice(0, 3).join(", ")}. Evidence confidence is ${opportunity.confidenceScore}%. Treat all value estimates and AI inferences as provisional until the source owner confirms them.`,
    riskControls: ["Do not pay fees or share sensitive data until source authenticity is confirmed.", "Get scope, usage rights, and compensation in writing.", "Separate source claims from AI estimates in every decision.", "Stop if the source, contact, or terms cannot be independently verified."],
    finalChecklist: ["Eligibility confirmed", "Deadline confirmed", "Latest amendment reviewed", "Every required material included", "Claims supported by evidence", "Budget and time commitment approved", "Submission receipt saved"],
    milestones: [{ title: "Source verification", offsetDays: 0 }, { title: "Materials assembled", offsetDays: 2 }, { title: "Draft complete", offsetDays: 5 }, { title: "Final review and submit", offsetDays: 7 }],
    planTitle: "Action Plan",
  };
}
