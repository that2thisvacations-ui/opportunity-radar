import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../styles/theme";

export const TimelineMarker = ({ label, delay, color = theme.green }: { label: string; delay: number; color?: string }) => { const frame = useCurrentFrame(); return <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: `${interpolate(frame, [delay, delay + 16], [-20, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px 0` }}><span style={{ width: 12, height: 12, borderRadius: "50%", background: color, boxShadow: `0 0 18px ${color}80` }} /><span style={{ color: theme.pale, fontSize: 24, fontWeight: 650 }}>{label}</span></div>; };
