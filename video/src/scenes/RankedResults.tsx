import { AbsoluteFill } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { FocusFrame } from "../components/FocusFrame";
import { ScoreRing } from "../components/ScoreRing";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const RankedResults = ({ vertical = false }: { vertical?: boolean }) => <AbsoluteFill style={{ background: theme.ink, alignItems: "center", justifyContent: "center", paddingTop: vertical ? 0 : 115, paddingBottom: vertical ? 260 : 0 }}><BrowserFrame capture="results-side-hustler" push={1.035} panY={vertical ? 0 : -12} vertical={vertical} /><div style={{ position: "absolute", zIndex: 26, left: vertical ? 72 : 105, top: vertical ? 95 : 32, color: theme.white, fontFamily: typography.family, fontWeight: 850, fontSize: vertical ? 60 : 50 }}>{"Matched to Marcus's real constraints."}</div>{vertical ? <div style={{ position: "absolute", zIndex: 26, right: 80, bottom: 320 }}><ScoreRing score={94} size={210} /></div> : <><FocusFrame x={290} y={500} width={1390} height={245} delay={26} color={theme.gold} label="HIGH-PRIORITY MATCH" /><div style={{ position: "absolute", zIndex: 26, right: 112, top: 112 }}><ScoreRing score={94} size={170} /></div></>}</AbsoluteFill>;
