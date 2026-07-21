import { AbsoluteFill, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { RadarGrid } from "../components/RadarGrid";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const ProductReveal = ({ vertical = false }: { vertical?: boolean }) => { const { width } = useVideoConfig(); return <AbsoluteFill style={{ background: theme.ink, alignItems: "center", justifyContent: "center", padding: vertical ? "150px 60px 300px" : "110px 80px 80px" }}><RadarGrid opacity={.25} /><BrowserFrame capture="landing" push={1.025} vertical={vertical} /><div style={{ position: "absolute", top: vertical ? 86 : 44, left: vertical ? 70 : 110, right: vertical ? 70 : 110, display: "flex", alignItems: "center", justifyContent: "space-between" }}><div style={{ color: theme.green, fontFamily: typography.mono, fontWeight: 850, fontSize: vertical ? 26 : 30, letterSpacing: 3 }}>OPPORTUNITY RADAR</div>{!vertical && <div style={{ color: theme.pale, fontFamily: typography.family, fontSize: 30 }}>Discover your next opportunity before you need it.</div>}</div>{vertical && <div style={{ position: "absolute", bottom: 320, width: width - 140, textAlign: "center", color: theme.white, fontSize: 54, fontWeight: 850, lineHeight: 1.05 }}>Discover your next opportunity before you need it.</div>}</AbsoluteFill>; };
