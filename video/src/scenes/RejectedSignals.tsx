import { AbsoluteFill } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { FocusFrame } from "../components/FocusFrame";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const RejectedSignals = ({ vertical = false }: { vertical?: boolean }) => <AbsoluteFill style={{ background: theme.ink, alignItems: "center", justifyContent: "center", paddingBottom: vertical ? 260 : 0 }}><BrowserFrame capture="results-rejected" push={1.03} vertical={vertical} /><div style={{ position: "absolute", left: vertical ? 70 : 105, top: vertical ? 100 : 65, color: theme.red, fontFamily: typography.mono, fontSize: vertical ? 28 : 26, fontWeight: 850, letterSpacing: 3 }}>WEAK SIGNALS FILTERED</div>{!vertical && <FocusFrame x={280} y={520} width={1370} height={360} delay={30} color={theme.red} label="REJECTED WITH A REASON" />}</AbsoluteFill>;
