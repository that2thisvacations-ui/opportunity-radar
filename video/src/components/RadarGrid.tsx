import { useCurrentFrame } from "remotion";
import { theme } from "../styles/theme";

export const RadarGrid = ({ opacity = .34 }: { opacity?: number }) => { const frame = useCurrentFrame(); return <div style={{ position: "absolute", inset: 0, opacity, backgroundImage: `linear-gradient(${theme.green}18 1px, transparent 1px),linear-gradient(90deg,${theme.green}18 1px,transparent 1px)`, backgroundSize: "64px 64px", backgroundPosition: `${(frame * .3) % 64}px ${(frame * .18) % 64}px`, maskImage: "radial-gradient(circle at center, black, transparent 78%)" }} />; };
