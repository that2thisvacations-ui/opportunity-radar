import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { CaptureName } from "../data/scenes";
import { captureFile } from "../utils/media";
import { cinematic } from "../utils/interpolation";
import { theme } from "../styles/theme";
import { typography } from "../styles/typography";

export const BrowserFrame = ({ capture, push = 1.04, panX = 0, panY = 0, vertical = false, frameColor = theme.line }: { capture: CaptureName; push?: number; panX?: number; panY?: number; vertical?: boolean; frameColor?: string }) => {
  const frame = useCurrentFrame(); const { durationInFrames } = useVideoConfig(); const scale = interpolate(frame, [0, durationInFrames], [1, push], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: cinematic });
  const x = interpolate(frame, [0, durationInFrames], [0, panX], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: cinematic });
  const y = interpolate(frame, [0, durationInFrames], [0, panY], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: cinematic });
  return <div style={{ width: vertical ? 930 : 1600, borderRadius: 20, overflow: "hidden", background: theme.ink, border: `2px solid ${frameColor}`, boxShadow: "0 32px 100px rgba(0,0,0,.5)", opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp" }), scale, translate: `${x}px ${y}px` }}>
    <div style={{ height: vertical ? 50 : 58, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", background: "#0d1719", borderBottom: `1px solid ${theme.line}` }}>
      <div style={{ display: "flex", gap: 10 }}>{[theme.red, theme.gold, theme.green].map((c) => <span key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, opacity: .8 }} />)}</div>
      <div style={{ fontFamily: typography.mono, fontSize: vertical ? 16 : 18, color: theme.muted, letterSpacing: 2 }}>PRODUCT CAPTURE · SECURE DEMO</div>
      <div style={{ width: 54 }} />
    </div>
    <div style={{ width: "100%", aspectRatio: "16 / 9", overflow: "hidden", position: "relative" }}><Img src={captureFile(capture)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
  </div>;
};
