export type Edit = "180" | "60" | "30";
export type NarrationLine = { id: string; text: string; caption: string; start: number; end: number; scene: string; emphasis: string[] };

export const script180: NarrationLine[] = [
  { id: "180-01", text: "AI is changing how work gets done.", caption: "AI is changing how work gets done.", start: 0.6, end: 4.6, scene: "cold-open", emphasis: ["changing"] },
  { id: "180-02", text: "For many people, that creates a difficult question.", caption: "For many people, that creates\na difficult question.", start: 4.8, end: 9, scene: "cold-open", emphasis: ["question"] },
  { id: "180-03", text: "What should I build next?", caption: "What should I build next?", start: 9.2, end: 13.8, scene: "cold-open", emphasis: ["next"] },
  { id: "180-04", text: "The opportunities exist.", caption: "The opportunities exist.", start: 14.5, end: 19.5, scene: "problem", emphasis: ["exist"] },
  { id: "180-05", text: "Most people do not know where to begin looking.", caption: "Most people do not know\nwhere to begin looking.", start: 19.8, end: 27.7, scene: "problem", emphasis: ["begin"] },
  { id: "180-06", text: "Opportunity Radar. Discover your next opportunity before you need it.", caption: "Discover your next opportunity\nbefore you need it.", start: 28.5, end: 39.7, scene: "reveal", emphasis: ["before"] },
  { id: "180-07", text: "Opportunity Radar begins with the person, not the search term.", caption: "Opportunity Radar begins with the person,\nnot the search term.", start: 40.5, end: 48.8, scene: "profile", emphasis: ["person"] },
  { id: "180-08", text: "Marcus works in customer service, has fifteen hours a week, a three-hundred-dollar budget, and a twenty-five-hundred-dollar monthly side-income goal.", caption: "Marcus: customer service, 15 hours a week,\n$300 budget, $2,500 monthly goal.", start: 49, end: 57.8, scene: "profile", emphasis: ["Marcus", "15 hours"] },
  { id: "180-09", text: "It investigates broadly across training, grants, local programs, incubators, incentives, partnerships, and service opportunities.", caption: "It investigates training, grants, local programs,\nincubators, partnerships, and service paths.", start: 58.5, end: 68, scene: "scan", emphasis: ["broadly"] },
  { id: "180-10", text: "Then it filters aggressively for schedule, budget, geography, eligibility, evidence, and risk.", caption: "Then it filters for schedule, budget, geography,\neligibility, evidence, and risk.", start: 68.2, end: 76.8, scene: "scan", emphasis: ["filters"] },
  { id: "180-11", text: "Forty-eight reviewed. Twenty rejected. Nine viable. Three high priority.", caption: "48 reviewed. 20 rejected.\n9 viable. 3 high priority.", start: 77, end: 79.8, scene: "scan", emphasis: ["Three high priority"] },
  { id: "180-12", text: "Every match is evaluated against Marcus's skills, time, budget, location, and goals.", caption: "Every match is evaluated against Marcus's\nskills, time, budget, location, and goals.", start: 80.5, end: 90, scene: "results", emphasis: ["evaluated"] },
  { id: "180-13", text: "The result is a balanced mix of training, local business support, grant readiness, entrepreneurship, mentorship, and an adjacent service path.", caption: "Training, local support, grant readiness,\nentrepreneurship, mentorship, and a service path.", start: 90.2, end: 101.8, scene: "results", emphasis: ["balanced"] },
  { id: "180-14", text: "Evidence stays evidence. Inference stays inference.", caption: "Evidence stays evidence.\nInference stays inference.", start: 102.5, end: 111.5, scene: "detail", emphasis: ["Evidence", "Inference"] },
  { id: "180-15", text: "Eligibility, cost, time, risk, missing information, validation steps, and every score remain visible.", caption: "Eligibility, cost, time, risk, missing information,\nvalidation steps, and scores remain visible.", start: 111.7, end: 121.7, scene: "detail", emphasis: ["visible"] },
  { id: "180-16", text: "AI Future Outlook maps tasks that may become more assisted, human strengths that remain valuable, and adjacent paths worth testing.", caption: "AI Future Outlook maps assisted tasks,\nhuman strengths, and adjacent paths.", start: 122.5, end: 132, scene: "outlook", emphasis: ["AI Future Outlook"] },
  { id: "180-17", text: "The goal is not to predict job loss. The goal is to prepare before change becomes urgent.", caption: "The goal is not to predict job loss.\nIt is to prepare before change becomes urgent.", start: 132.2, end: 143.7, scene: "outlook", emphasis: ["prepare"] },
  { id: "180-18", text: "Discovery becomes a practical thirty-day Opportunity Transition Plan.", caption: "Discovery becomes a practical\n30-day Opportunity Transition Plan.", start: 144.5, end: 153, scene: "action", emphasis: ["30-day"] },
  { id: "180-19", text: "Today, the next forty-eight hours, this week, this month, plus clear risk controls and stop conditions.", caption: "Today. Next 48 hours. This week. This month.\nWith risk controls and stop conditions.", start: 153.2, end: 163.5, scene: "action", emphasis: ["risk controls"] },
  { id: "180-20", text: "Change the person to a local tradesperson.", caption: "Change the person\nto a local tradesperson.", start: 164.5, end: 170.5, scene: "switch", emphasis: ["person"] },
  { id: "180-21", text: "The opportunity strategy changes.", caption: "The opportunity strategy changes.", start: 170.7, end: 173.8, scene: "switch", emphasis: ["changes"] },
  { id: "180-22", text: "Opportunity Radar. Discover your next opportunity before you need it.", caption: "Opportunity Radar.\nDiscover your next opportunity before you need it.", start: 174.2, end: 179.8, scene: "end", emphasis: ["Opportunity Radar"] },
];

export const script60: NarrationLine[] = [
  { id: "60-01", text: "AI is changing how work gets done. What should people build next?", caption: "AI is changing how work gets done.\nWhat should people build next?", start: 0.3, end: 6.8, scene: "cold-open", emphasis: ["changing"] },
  { id: "60-02", text: "Opportunity Radar. Discover your next opportunity before you need it.", caption: "Discover your next opportunity\nbefore you need it.", start: 7.2, end: 13.8, scene: "reveal", emphasis: ["before"] },
  { id: "60-03", text: "Marcus works in customer service and wants to build a low-cost side-income path while remaining employed.", caption: "Marcus wants a low-cost side-income path\nwhile remaining employed.", start: 14.2, end: 24.8, scene: "profile", emphasis: ["Marcus"] },
  { id: "60-04", text: "The radar scans training, grants, local programs, business paths, and rejects weak signals.", caption: "Scan training, grants, local programs,\nbusiness paths, and reject weak signals.", start: 25.2, end: 36.8, scene: "scan", emphasis: ["rejects"] },
  { id: "60-05", text: "Top matches expose eligibility, cost, time, risk, evidence, and AI inference.", caption: "Top matches expose eligibility, cost, time, risk,\nevidence, and AI inference.", start: 37.2, end: 46.8, scene: "results", emphasis: ["evidence"] },
  { id: "60-06", text: "AI Future Outlook maps adjacent paths, and the best match becomes a safeguarded thirty-day transition plan.", caption: "AI Future Outlook maps adjacent paths.\nThen a safeguarded 30-day transition plan.", start: 47.2, end: 55.8, scene: "outlook-action", emphasis: ["30-day"] },
  { id: "60-07", text: "Opportunity Radar. Discover your next opportunity before you need it.", caption: "Discover your next opportunity\nbefore you need it.", start: 56.2, end: 59.8, scene: "end", emphasis: ["Opportunity Radar"] },
];

export const script30: NarrationLine[] = [
  { id: "30-01", text: "Worried AI may change your work?", caption: "Worried AI may change your work?", start: 0.2, end: 3.8, scene: "concern", emphasis: ["change"] },
  { id: "30-02", text: "Do not wait for change to become urgent.", caption: "Do not wait for change\nto become urgent.", start: 4.1, end: 7.8, scene: "concern", emphasis: ["urgent"] },
  { id: "30-03", text: "Opportunity Radar. Discover your next opportunity before you need it.", caption: "Discover your next opportunity\nbefore you need it.", start: 8.1, end: 12.8, scene: "reveal", emphasis: ["Opportunity Radar"] },
  { id: "30-04", text: "Marcus's profile scans training, programs, funding paths, and side-income options.", caption: "Marcus scans training, programs, funding paths,\nand side-income options.", start: 13.1, end: 19.8, scene: "scan", emphasis: ["Marcus"] },
  { id: "30-05", text: "Top matches stay evidence-conscious, with an AI Future Outlook.", caption: "Top matches stay evidence-conscious,\nwith an AI Future Outlook.", start: 20.1, end: 24.8, scene: "outlook", emphasis: ["evidence"] },
  { id: "30-06", text: "Then a practical thirty-day Opportunity Transition Plan.", caption: "A practical 30-day\nOpportunity Transition Plan.", start: 25.1, end: 27.8, scene: "action", emphasis: ["30-day"] },
  { id: "30-07", text: "Discover your next opportunity before you need it.", caption: "Discover your next opportunity\nbefore you need it.", start: 28.1, end: 29.9, scene: "end", emphasis: ["before"] },
];

export const scripts = { "180": script180, "60": script60, "30": script30 } satisfies Record<Edit, NarrationLine[]>;
