import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const EvidenceBadge = ({ type }: { type: "source" | "inference" }) => <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "12px 18px", borderRadius: 6, border: `1px solid ${type === "source" ? theme.cyan : theme.gold}`, color: type === "source" ? theme.cyan : theme.gold, background: type === "source" ? "#0d1c21" : "#201b0f", fontFamily: typography.mono, fontSize: 22, fontWeight: 800, letterSpacing: 1.2 }}>{type === "source" ? "SOURCE-BACKED EVIDENCE" : "AI INTERPRETATION"}</div>;
