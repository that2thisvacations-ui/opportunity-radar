"use client";

import { useEffect } from "react";
import { track } from "@/lib/client-store";

export function EvidenceViewTracker({ opportunityId }: { opportunityId: string }) {
  useEffect(() => track("evidence_section_viewed", { id: opportunityId }), [opportunityId]);
  return null;
}
