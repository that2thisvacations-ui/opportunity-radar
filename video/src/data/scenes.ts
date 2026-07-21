export type CaptureName = "landing" | "demo-profile" | "scan" | "scan-complete" | "results-side-hustler" | "results-rejected" | "detail-top" | "detail-evidence" | "future-outlook" | "action-top" | "action-detail" | "results-plumber";

export const captures: Record<CaptureName, string> = {
  landing: "captures/landing.png",
  "demo-profile": "captures/demo-profile.png",
  scan: "captures/scan.png",
  "scan-complete": "captures/scan-complete.png",
  "results-side-hustler": "captures/results-side-hustler.png",
  "results-rejected": "captures/results-rejected.png",
  "detail-top": "captures/detail-top.png",
  "detail-evidence": "captures/detail-evidence.png",
  "future-outlook": "captures/future-outlook.png",
  "action-top": "captures/action-top.png",
  "action-detail": "captures/action-detail.png",
  "results-plumber": "captures/results-plumber.png",
};
