import type { ScanStatus } from "@/lib/types";

export const scanStages: { status: ScanStatus; label: string; detail: string }[] = [
  { status: "profiling", label: "Building preparedness profile", detail: "Mapping current work, goals, constraints, skills, and resources" },
  { status: "searching", label: "Planning the opportunity investigation", detail: "Selecting training, programs, funding paths, partnerships, and income signals" },
  { status: "searching", label: "Reviewing geographic relevance", detail: "Checking location, remote eligibility, and jurisdiction" },
  { status: "normalizing", label: "Comparing skill requirements", detail: "Normalizing requirements against demonstrated capabilities" },
  { status: "normalizing", label: "Detecting weak or expired matches", detail: "Rejecting duplicate, vague, expired, and unsupported records" },
  { status: "scoring", label: "Evaluating schedule and budget fit", detail: "Comparing time-to-action, learning value, cost, and availability" },
  { status: "ranking", label: "Ranking viable opportunities", detail: "Balancing preparedness, evidence quality, relevance, and risk" },
  { status: "complete", label: "Building recommended next moves", detail: "Turning the strongest signals into a practical transition path" },
];

export function createScanId() {
  return `scan_${Date.now().toString(36)}`;
}
