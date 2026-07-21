import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const MetricCallout = ({ label, value, delay = 0, color = theme.green }: { label: string; value: string; delay?: number; color?: string }) => { const frame = useCurrentFrame(); return <div style={{ minWidth: 250, padding: "18px 22px", borderRadius: 8, background: "rgba(9,18,18,.94)", border: `1px solid ${color}66`, opacity: interpolate(frame, [delay, delay + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: `${interpolate(frame, [delay, delay + 16], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px 0` }}><div style={{ color, fontFamily: typography.mono, fontSize: 18, fontWeight: 800, letterSpacing: 1.5 }}>{label}</div><div style={{ marginTop: 7, color: theme.white, fontFamily: typography.family, fontSize: 30, fontWeight: 800 }}>{value}</div></div>; };
