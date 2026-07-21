import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const SignalCounter = ({ target, label, delay = 0, color = theme.white }: { target: number; label: string; delay?: number; color?: string }) => { const frame = useCurrentFrame(); const value = Math.round(interpolate(frame, [delay, delay + 70], [0, target], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })); return <div style={{ minWidth: 190 }}><div style={{ color, fontFamily: typography.mono, fontWeight: 850, fontSize: 56 }}>{value}</div><div style={{ marginTop: 4, color: theme.muted, fontFamily: typography.family, fontSize: 22 }}>{label}</div></div>; };
