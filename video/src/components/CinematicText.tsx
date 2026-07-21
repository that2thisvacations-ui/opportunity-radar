import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const CinematicText = ({ lines, align = "left", size, color = theme.white, stagger = 16, maxWidth = 1500 }: { lines: string[]; align?: "left" | "center"; size?: number; color?: string; stagger?: number; maxWidth?: number }) => {
  const frame = useCurrentFrame(); const { width } = useVideoConfig(); const fontSize = size ?? (width < 1200 ? 80 : typography.hero);
  return <div style={{ display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", textAlign: align, maxWidth, gap: 10 }}>
    {lines.map((line, index) => <div key={line} style={{ fontFamily: typography.family, fontWeight: 850, fontSize, lineHeight: 0.98, letterSpacing: 0, color, opacity: interpolate(frame, [index * stagger, index * stagger + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }), translate: `0 ${interpolate(frame, [index * stagger, index * stagger + 22], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })}px` }}>{line}</div>)}
  </div>;
};
