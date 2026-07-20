"use client";

import type { ProfileKey } from "@/lib/types";
import { useSyncExternalStore } from "react";

const SAVED = "or_saved";
const REJECTED = "or_rejected";
const PROFILE = "or_profile";

export const analyticsEvents = [
  "landing_cta_clicked", "preparedness_profile_started", "preparedness_profile_completed", "ai_change_concern_selected",
  "opportunity_scan_started", "opportunity_scan_completed", "opportunity_signal_rejected", "opportunity_result_opened",
  "evidence_section_viewed", "ai_future_outlook_viewed", "transition_plan_generated", "transition_plan_copied",
  "transition_plan_downloaded", "transition_plan_calendar_action", "secondary_profile_selected", "demo_completed",
  "competition_video_played",
] as const;

function readList(key: string): string[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}

export const clientStore = {
  getSaved: () => readList(SAVED),
  getRejected: () => readList(REJECTED),
  toggleSaved(id: string) { const next = readList(SAVED).includes(id) ? readList(SAVED).filter((x) => x !== id) : [...readList(SAVED), id]; localStorage.setItem(SAVED, JSON.stringify(next)); window.dispatchEvent(new Event("or_saved_change")); return next; },
  reject(id: string) { const next = Array.from(new Set([...readList(REJECTED), id])); localStorage.setItem(REJECTED, JSON.stringify(next)); return next; },
  setProfile(profile: ProfileKey) { localStorage.setItem(PROFILE, profile); },
  getProfile(): ProfileKey { return (typeof window !== "undefined" ? localStorage.getItem(PROFILE) : null) as ProfileKey || "side_hustler"; },
  reset() { localStorage.removeItem(SAVED); localStorage.removeItem(REJECTED); localStorage.setItem(PROFILE, "side_hustler"); window.dispatchEvent(new Event("or_saved_change")); },
};

function subscribeSaved(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("or_saved_change", callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener("or_saved_change", callback); };
}

function savedSnapshot() { return localStorage.getItem(SAVED) || "[]"; }
export function useSavedIds(): string[] {
  const snapshot = useSyncExternalStore(subscribeSaved, savedSnapshot, () => "[]");
  try { return JSON.parse(snapshot); } catch { return []; }
}

export function track(event: string, properties: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const key = "or_analytics";
  const events = readList(key) as unknown as object[];
  localStorage.setItem(key, JSON.stringify([...events, { event, properties, at: new Date().toISOString() }].slice(-100)));
}
