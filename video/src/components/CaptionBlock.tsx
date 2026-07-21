import type { Caption } from "@remotion/captions";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { activeCaption } from "../utils/captions";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const CaptionBlock = ({ captions, vertical = false }: { captions: Caption[]; vertical?: boolean }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const current = activeCaption(captions, frame / fps * 1000); if (!current) return null;
  const local = frame - Math.round(current.startMs / 1000 * fps);
  return <div style={{ position: "absolute", left: vertical ? 54 : 160, right: vertical ? 54 : 160, bottom: vertical ? 140 : 54, display: "flex", justifyContent: "center", zIndex: 50, opacity: interpolate(local, [0, 8], [0, 1], { extrapolateRight: "clamp" }) }}>
    <div style={{ whiteSpace: "pre-line", textAlign: "center", maxWidth: vertical ? 930 : 1440, padding: vertical ? "22px 30px" : "16px 28px", borderRadius: 10, background: "rgba(3,7,7,.86)", border: `1px solid rgba(189,201,201,.24)`, color: theme.white, fontFamily: typography.family, fontWeight: 700, fontSize: vertical ? 38 : typography.caption, lineHeight: 1.2, boxShadow: "0 16px 50px rgba(0,0,0,.35)" }}>{current.text}</div>
  </div>;
};
