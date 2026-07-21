import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const FocusFrame = ({ x, y, width, height, delay = 0, color = theme.green, label }: { x: number; y: number; width: number; height: number; delay?: number; color?: string; label?: string }) => { const frame = useCurrentFrame(); const enter = interpolate(frame, [delay, delay + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); return <div style={{ position: "absolute", left: x, top: y, width, height, border: `3px solid ${color}`, borderRadius: 12, opacity: enter, scale: .96 + enter * .04, boxShadow: `0 0 0 9999px rgba(2,6,6,.42),0 0 40px ${color}35`, zIndex: 20 }}>{label && <div style={{ position: "absolute", left: 0, top: -44, background: color, color: theme.ink, padding: "8px 12px", fontFamily: typography.family, fontWeight: 850, fontSize: 20 }}>{label}</div>}</div>; };
