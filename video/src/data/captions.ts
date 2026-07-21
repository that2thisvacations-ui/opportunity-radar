import type { Caption } from "@remotion/captions";
import { scripts, type Edit } from "./script";

export const captionsFor = (edit: Edit): Caption[] => scripts[edit].map((line) => ({
  text: line.caption,
  startMs: Math.round(line.start * 1000),
  endMs: Math.round(line.end * 1000),
  timestampMs: null,
  confidence: 1,
}));
