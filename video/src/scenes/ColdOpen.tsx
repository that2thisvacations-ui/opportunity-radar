import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicText } from "../components/CinematicText";
import { RadarGrid } from "../components/RadarGrid";
import { theme, safe } from "../styles/theme";

export const ColdOpen = ({ vertical = false, short = false }: { vertical?: boolean; short?: boolean }) => {
  const frame = useCurrentFrame(); const { durationInFrames } = useVideoConfig(); const lines = short ? [vertical ? "WORRIED AI MAY CHANGE YOUR WORK?" : "AI IS CHANGING HOW WORK GETS DONE.", vertical ? "DO NOT WAIT FOR CHANGE TO BECOME URGENT." : "WHAT SHOULD PEOPLE BUILD NEXT?"] : ["AI IS CHANGING HOW WORK GETS DONE.", "FOR MANY PEOPLE, THAT CREATES A DIFFICULT QUESTION.", "WHAT SHOULD I BUILD NEXT?"];
  return <AbsoluteFill style={{ background: theme.ink, justifyContent: "center", alignItems: vertical ? "center" : "flex-start", padding: vertical ? 70 : safe.horizontal }}><RadarGrid opacity={interpolate(frame, [0, 50], [0, .2], { extrapolateRight: "clamp" })} /><div style={{ position: "relative", width: "100%" }}><CinematicText lines={lines} align={vertical ? "center" : "left"} size={vertical ? 70 : short ? 88 : 82} color={theme.white} stagger={short ? 75 : 95} /></div><div style={{ position: "absolute", left: vertical ? 120 : 100, right: vertical ? 120 : 100, bottom: vertical ? 370 : 140, height: 2, background: `linear-gradient(90deg,transparent,${theme.green},transparent)`, scale: `${interpolate(frame, [20, durationInFrames - 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} 1`, opacity: .55 }} /></AbsoluteFill>;
};
