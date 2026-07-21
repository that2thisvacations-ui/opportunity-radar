import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const SceneTransition = ({ duration, children }: { duration: number; children: React.ReactNode }) => { const frame = useCurrentFrame(); return <AbsoluteFill style={{ opacity: interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{children}</AbsoluteFill>; };
