import type { Caption } from "@remotion/captions";

export const activeCaption = (captions: Caption[], timeMs: number) => captions.find((caption) => timeMs >= caption.startMs && timeMs < caption.endMs) ?? null;
