import { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import captionData from "../../data/build-week-final-captions.json";

export const buildWeekTheme = {
  black: "#010408",
  navy: "#03101c",
  navyLight: "#081d2b",
  cyan: "#43e7ff",
  cyanSoft: "#9cf4ff",
  gold: "#d9ad63",
  white: "#f5fbff",
  pale: "#b7cbd6",
  muted: "#718a98",
  red: "#ff7e76",
  line: "rgba(96, 222, 246, 0.2)",
  font: "Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
} as const;

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const RadarSweep = ({ size = 820, strength = 1 }: { size?: number; strength?: number }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        position: "relative",
        border: `2px solid rgba(67,231,255,${0.22 * strength})`,
        background: `repeating-radial-gradient(circle, transparent 0 100px, rgba(67,231,255,${0.09 * strength}) 102px, transparent 104px)`,
        boxShadow: `0 0 120px rgba(67,231,255,${0.09 * strength}), inset 0 0 70px rgba(67,231,255,.05)`,
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: "50% 0 auto 0", height: 1, background: buildWeekTheme.line }} />
      <div style={{ position: "absolute", inset: "0 auto 0 50%", width: 1, background: buildWeekTheme.line }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          rotate: `${frame * 0.78}deg`,
          background: "conic-gradient(from 0deg, transparent 0 79%, rgba(67,231,255,.02) 85%, rgba(67,231,255,.62) 99.4%, transparent 100%)",
          filter: "drop-shadow(0 0 16px rgba(67,231,255,.38))",
        }}
      />
      <div style={{ position: "absolute", inset: "calc(50% - 4px)", borderRadius: "50%", background: buildWeekTheme.cyan, boxShadow: "0 0 28px #43e7ff" }} />
    </div>
  );
};

export const SignalNode = ({ x, y, delay = 0, label }: { x: number; y: number; delay?: number; label?: string }) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [delay, delay + 18], [0, 1], { ...clamp, easing: ease });
  const pulse = 0.72 + Math.sin((frame - delay) / 11) * 0.18;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: reveal }}>
      <div style={{ width: 12, height: 12, borderRadius: "50%", background: buildWeekTheme.cyan, boxShadow: `0 0 ${28 * pulse}px rgba(67,231,255,.9)`, scale: reveal }} />
      {label ? <div style={{ marginTop: 10, marginLeft: 8, color: buildWeekTheme.pale, fontFamily: buildWeekTheme.mono, fontSize: 18, letterSpacing: 2 }}>{label}</div> : null}
    </div>
  );
};

export const SignalWordReveal = ({ word, x, y, delay }: { word: string; x: number; y: number; delay: number }) => {
  const frame = useCurrentFrame();
  const visible = interpolate(frame, [delay, delay + 16, delay + 90, delay + 115], [0, 1, 0.7, 0], { ...clamp, easing: ease });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: visible,
        translate: `0 ${interpolate(frame, [delay, delay + 28], [18, 0], clamp)}px`,
        color: buildWeekTheme.cyanSoft,
        fontFamily: buildWeekTheme.mono,
        fontSize: 24,
        fontWeight: 700,
        letterSpacing: 7,
        textShadow: "0 0 24px rgba(67,231,255,.65)",
      }}
    >
      {word}
    </div>
  );
};

export const CinematicTitle = ({ eyebrow, title, accent, align = "center" }: { eyebrow?: string; title: string; accent?: string; align?: "left" | "center" }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 34], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ textAlign: align, maxWidth: 1560, opacity: enter, translate: `0 ${interpolate(frame, [0, 34], [48, 0], { ...clamp, easing: ease })}px` }}>
      {eyebrow ? <div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 22, fontWeight: 700, letterSpacing: 7, marginBottom: 28 }}>{eyebrow}</div> : null}
      <div style={{ color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 104, lineHeight: 0.95, fontWeight: 850, letterSpacing: -5, textWrap: "balance" }}>{title}</div>
      {accent ? <div style={{ marginTop: 22, color: buildWeekTheme.gold, fontFamily: buildWeekTheme.font, fontSize: 52, lineHeight: 1.05, fontWeight: 720 }}>{accent}</div> : null}
    </div>
  );
};

const ProfileRow = ({ label, value, delay }: { label: string; value: string; delay: number }) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [delay, delay + 22], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 34, padding: "19px 0", borderBottom: "1px solid rgba(127,210,228,.16)", opacity: reveal, translate: `${interpolate(frame, [delay, delay + 22], [28, 0], clamp)}px 0` }}>
      <span style={{ color: buildWeekTheme.muted, fontFamily: buildWeekTheme.mono, fontSize: 18, letterSpacing: 2.5, textTransform: "uppercase" }}>{label}</span>
      <strong style={{ color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 30, fontWeight: 650 }}>{value}</strong>
    </div>
  );
};

export const OpportunityProfileCard = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width: 1150, padding: "56px 64px", borderRadius: 26, border: "1px solid rgba(67,231,255,.28)", background: "linear-gradient(145deg,rgba(8,29,43,.96),rgba(3,12,21,.94))", boxShadow: "0 45px 130px rgba(0,0,0,.48), inset 0 0 80px rgba(67,231,255,.025)", scale: interpolate(frame, [0, 35], [0.96, 1], { ...clamp, easing: ease }) }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 40, alignItems: "flex-start", marginBottom: 30 }}>
        <div>
          <div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 18, letterSpacing: 4 }}>PERSONALIZED OPPORTUNITY PROFILE</div>
          <div style={{ marginTop: 14, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 72, fontWeight: 850, letterSpacing: -3 }}>Marcus</div>
          <div style={{ marginTop: 5, color: buildWeekTheme.pale, fontFamily: buildWeekTheme.font, fontSize: 31 }}>Customer Service Representative</div>
        </div>
        <div style={{ width: 104, height: 104, borderRadius: "50%", display: "grid", placeItems: "center", border: "1px solid rgba(67,231,255,.42)", color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 36, fontWeight: 800, background: "rgba(67,231,255,.06)", boxShadow: "0 0 50px rgba(67,231,255,.12)" }}>M</div>
      </div>
      <ProfileRow label="Location" value="Las Vegas, Nevada" delay={18} />
      <ProfileRow label="Income goal" value="$2,500 per month" delay={28} />
      <ProfileRow label="Availability" value="Evenings and weekends · 15 hours per week" delay={38} />
      <ProfileRow label="Starting budget" value="$300 maximum test budget" delay={48} />
      <ProfileRow label="Preparing for" value="How AI may change parts of his work" delay={58} />
    </div>
  );
};

const scores = [
  ["Skill fit", 94],
  ["Schedule fit", 98],
  ["Budget fit", 99],
  ["Income relevance", 91],
  ["Time to action", 96],
  ["Location fit", 100],
] as const;

export const OpportunityScoreReveal = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width: 1240, padding: "46px 54px", border: "1px solid rgba(67,231,255,.25)", borderRadius: 24, background: "rgba(3,16,28,.94)", boxShadow: "0 35px 100px rgba(0,0,0,.45)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 34 }}>
        <div><div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 18, letterSpacing: 4 }}>EXPLAINABLE SCORING</div><div style={{ marginTop: 12, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 43, fontWeight: 780 }}>Evening Entrepreneurship Foundations Lab</div></div>
        <div style={{ color: buildWeekTheme.gold, fontFamily: buildWeekTheme.mono, fontSize: 66, fontWeight: 850 }}>94</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "22px 45px" }}>
        {scores.map(([label, value], index) => {
          const reveal = interpolate(frame, [18 + index * 8, 42 + index * 8], [0, 1], { ...clamp, easing: ease });
          return <div key={label} style={{ opacity: reveal }}><div style={{ display: "flex", justifyContent: "space-between", color: buildWeekTheme.pale, fontFamily: buildWeekTheme.font, fontSize: 22, marginBottom: 10 }}><span>{label}</span><strong style={{ color: buildWeekTheme.white }}>{Math.round(value * reveal)}</strong></div><div style={{ height: 7, borderRadius: 99, overflow: "hidden", background: "rgba(126,169,186,.16)" }}><div style={{ height: "100%", width: `${value * reveal}%`, borderRadius: 99, background: label === "Income relevance" ? buildWeekTheme.gold : buildWeekTheme.cyan, boxShadow: "0 0 18px rgba(67,231,255,.42)" }} /></div></div>;
        })}
      </div>
      <div style={{ marginTop: 30, color: buildWeekTheme.muted, fontFamily: buildWeekTheme.font, fontSize: 20 }}>A planning aid—not a promise of eligibility, funding, customers, or income.</div>
    </div>
  );
};

export const EvidenceVsInference = () => {
  const frame = useCurrentFrame();
  const left = interpolate(frame, [0, 28], [0, 1], { ...clamp, easing: ease });
  const right = interpolate(frame, [18, 46], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ width: 1480, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
      <div style={{ padding: 46, borderRadius: 22, background: "rgba(5,28,35,.94)", border: "1px solid rgba(67,231,255,.28)", opacity: left, translate: `${interpolate(left, [0, 1], [-40, 0])}px 0` }}>
        <div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 20, fontWeight: 700, letterSpacing: 4 }}>VERIFIED EVIDENCE</div>
        <div style={{ marginTop: 25, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 39, fontWeight: 760 }}>What the source supports</div>
        {[
          "Program context and organization",
          "Published eligibility requirements",
          "Schedule, cost, and deadline fields",
          "Items requiring direct confirmation",
        ].map((item) => <div key={item} style={{ marginTop: 22, color: buildWeekTheme.pale, fontFamily: buildWeekTheme.font, fontSize: 25, display: "flex", gap: 16 }}><span style={{ color: buildWeekTheme.cyan }}>●</span>{item}</div>)}
      </div>
      <div style={{ padding: 46, borderRadius: 22, background: "rgba(30,24,13,.92)", border: "1px solid rgba(217,173,99,.34)", opacity: right, translate: `${interpolate(right, [0, 1], [40, 0])}px 0` }}>
        <div style={{ color: buildWeekTheme.gold, fontFamily: buildWeekTheme.mono, fontSize: 20, fontWeight: 700, letterSpacing: 4 }}>AI STRATEGIC GUIDANCE</div>
        <div style={{ marginTop: 25, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 39, fontWeight: 760 }}>What still needs validation</div>
        {[
          "Why the path may fit Marcus",
          "Planning scenarios and assumptions",
          "Suggested customer interviews",
          "Confidence, limits, and stop conditions",
        ].map((item) => <div key={item} style={{ marginTop: 22, color: "#d7c9ad", fontFamily: buildWeekTheme.font, fontSize: 25, display: "flex", gap: 16 }}><span style={{ color: buildWeekTheme.gold }}>◇</span>{item}</div>)}
      </div>
    </div>
  );
};

export const TransitionTimeline = () => {
  const frame = useCurrentFrame();
  const stages = [
    { key: "NOW", label: "Immediate steps", detail: "Choose one path · protect the $300 limit" },
    { key: "NEXT", label: "Short experiments", detail: "Five interviews · one narrow pilot" },
    { key: "LATER", label: "Longer-term pathways", detail: "Continue, revise, or stop at day 30" },
  ];
  return (
    <div style={{ width: 1500 }}>
      <div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 20, letterSpacing: 5, textAlign: "center" }}>OPPORTUNITY TRANSITION PLAN</div>
      <div style={{ marginTop: 26, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 64, lineHeight: 1, fontWeight: 820, textAlign: "center" }}>From information to action.</div>
      <div style={{ position: "relative", marginTop: 74, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 34 }}>
        <div style={{ position: "absolute", left: "15%", right: "15%", top: 34, height: 2, background: "rgba(67,231,255,.18)" }}><div style={{ width: `${interpolate(frame, [12, 100], [0, 100], clamp)}%`, height: "100%", background: buildWeekTheme.cyan, boxShadow: "0 0 18px rgba(67,231,255,.55)" }} /></div>
        {stages.map((stage, index) => {
          const reveal = interpolate(frame, [18 + index * 25, 46 + index * 25], [0, 1], { ...clamp, easing: ease });
          return <div key={stage.key} style={{ position: "relative", textAlign: "center", opacity: reveal, translate: `0 ${interpolate(reveal, [0, 1], [35, 0])}px` }}><div style={{ width: 68, height: 68, margin: "0 auto", borderRadius: "50%", display: "grid", placeItems: "center", background: buildWeekTheme.navy, border: `2px solid ${index === 2 ? buildWeekTheme.gold : buildWeekTheme.cyan}`, color: index === 2 ? buildWeekTheme.gold : buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 16, fontWeight: 800, letterSpacing: 2, boxShadow: "0 0 35px rgba(67,231,255,.13)" }}>{stage.key}</div><div style={{ marginTop: 27, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 35, fontWeight: 760 }}>{stage.label}</div><div style={{ maxWidth: 390, margin: "14px auto 0", color: buildWeekTheme.pale, fontFamily: buildWeekTheme.font, fontSize: 23, lineHeight: 1.35 }}>{stage.detail}</div></div>;
        })}
      </div>
    </div>
  );
};

const buildLabels = ["APPLICATION", "SCORING", "AUTOMATION", "TESTING", "VIDEO PIPELINE", "DEPLOYMENT WORKFLOW"];
const judgeBuildLabels = ["APPLICATION", "SCORING", "AUTOMATION", "TESTING", "VIDEO", "DEPLOYMENT"];

export const CodexBuildMontage = ({ judgeCut = false }: { judgeCut?: boolean }) => {
  const frame = useCurrentFrame();
  const labels = judgeCut ? judgeBuildLabels : buildLabels;
  const active = Math.min(labels.length - 1, Math.floor(frame / (judgeCut ? 105 : 85)));
  const lines = useMemo(() => [
    "$ npm run check",
    "✓ lint · TypeScript · 16 tests",
    "✓ Next.js production build",
    "✓ deterministic scoring engine",
    judgeCut ? "$ npm run video:judge-cut" : "$ npm run video:build-week",
    judgeCut ? "rendering OpportunityRadarBuildWeekJudgeCut…" : "rendering OpportunityRadarBuildWeekFinal…",
  ], [judgeCut]);
  return (
    <div style={{ width: 1560, display: "grid", gridTemplateColumns: "0.92fr 1.08fr", gap: 34, alignItems: "stretch" }}>
      <div style={{ padding: "36px 40px", borderRadius: 22, background: "rgba(1,7,13,.96)", border: "1px solid rgba(67,231,255,.24)", boxShadow: "0 34px 100px rgba(0,0,0,.48)" }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 32 }}>{["#ff7e76", "#d9ad63", "#43e7ff"].map((color) => <span key={color} style={{ width: 12, height: 12, borderRadius: "50%", background: color }} />)}</div>
        {lines.map((line, index) => {
          const reveal = interpolate(frame, [index * 22, index * 22 + 12], [0, 1], clamp);
          return <div key={line} style={{ minHeight: 52, color: line.startsWith("✓") ? buildWeekTheme.cyan : line.startsWith("$") ? buildWeekTheme.gold : buildWeekTheme.pale, fontFamily: buildWeekTheme.mono, fontSize: 23, lineHeight: 1.45, opacity: reveal }}>{line}</div>;
        })}
        <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 10 }}>{labels.map((label, index) => <div key={label} style={{ padding: "10px 13px", borderRadius: 6, background: index === active ? "rgba(67,231,255,.15)" : "rgba(117,150,164,.07)", border: `1px solid ${index === active ? "rgba(67,231,255,.55)" : "rgba(117,150,164,.13)"}`, color: index === active ? buildWeekTheme.cyanSoft : buildWeekTheme.muted, fontFamily: buildWeekTheme.mono, fontSize: 13, letterSpacing: 1.5 }}>{label}</div>)}</div>
        {judgeCut ? <div style={{ marginTop: 24, color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 15, letterSpacing: 2.5 }}>VERCEL PRODUCTION · READY</div> : null}
      </div>
      <div style={{ position: "relative", borderRadius: 22, overflow: "hidden", border: "1px solid rgba(67,231,255,.24)", boxShadow: "0 34px 100px rgba(0,0,0,.48)" }}>
        <Img src={staticFile("captures/results-side-hustler.png")} style={{ width: "100%", height: "100%", objectFit: "cover", scale: interpolate(frame, [0, 600], [1.05, 1.12], clamp), translate: "0 18px" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(2,9,15,.08),rgba(2,9,15,.68))" }} />
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 36 }}><div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 18, letterSpacing: 4 }}>BUILT WITH CODEX + GPT-5.6</div><div style={{ marginTop: 12, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 43, lineHeight: 1.04, fontWeight: 800 }}>Implementation velocity.<br />Human judgment retained.</div></div>
      </div>
    </div>
  );
};

export const FinalLogoLockup = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 45], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ textAlign: "center", opacity: reveal, scale: interpolate(reveal, [0, 1], [0.96, 1]) }}>
      <div style={{ width: 112, height: 112, margin: "0 auto 30px", borderRadius: "50%", display: "grid", placeItems: "center", border: "2px solid rgba(67,231,255,.54)", boxShadow: "0 0 75px rgba(67,231,255,.22), inset 0 0 35px rgba(67,231,255,.08)" }}><div style={{ width: 10, height: 48, borderRadius: 99, background: buildWeekTheme.cyan, rotate: `${frame * 0.8}deg`, transformOrigin: "50% 100%", boxShadow: "0 0 22px #43e7ff" }} /></div>
      <div style={{ color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 88, lineHeight: 1, letterSpacing: -4, fontWeight: 880 }}>OPPORTUNITY RADAR</div>
      <div style={{ marginTop: 22, color: buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.font, fontSize: 35, fontWeight: 520 }}>Discover your next opportunity before you need it.</div>
    </div>
  );
};

export type BuildWeekCaption = { sectionId: string; text: string; displayText: string; startMs: number; endMs: number };

export const CaptionLayer = ({ captions = captionData as BuildWeekCaption[] }: { captions?: BuildWeekCaption[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps * 1000;
  const caption = captions.find((item) => now >= item.startMs && now < item.endMs);
  if (!caption) return null;
  const special = caption.text === "Preparation beats prediction." || caption.text === "It sends signals.";
  const captionFontSize = caption.displayText.length > 120 ? 34 : caption.displayText.length > 92 ? 38 : 43;
  return (
    <div style={{ position: "absolute", left: 110, right: 110, bottom: 62, zIndex: 120, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ maxWidth: 1580, padding: "16px 26px 18px", borderRadius: 12, background: "rgba(1,6,11,.86)", border: "1px solid rgba(165,230,240,.16)", boxShadow: "0 16px 55px rgba(0,0,0,.45)", color: special ? buildWeekTheme.gold : buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: captionFontSize, lineHeight: 1.17, fontWeight: 680, textAlign: "center", whiteSpace: "pre-line", textShadow: "0 2px 12px rgba(0,0,0,.65)" }}>{caption.displayText}</div>
    </div>
  );
};

export const FilmGrainOverlay = ({ opacity = 0.045 }: { opacity?: number }) => {
  const frame = useCurrentFrame();
  return <div style={{ position: "absolute", inset: 0, zIndex: 90, pointerEvents: "none", opacity, mixBlendMode: "soft-light", backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.7'/%3E%3C/svg%3E\")", backgroundSize: "150px 150px", backgroundPosition: `${frame * 31 % 150}px ${frame * 47 % 150}px` }} />;
};

export const VignetteOverlay = () => <div style={{ position: "absolute", inset: 0, zIndex: 85, pointerEvents: "none", boxShadow: "inset 0 0 220px rgba(0,0,0,.78), inset 0 -130px 150px rgba(0,0,0,.34)" }} />;

export const AudioReactivePulse = ({ intensity = 0.6 }: { intensity?: number }) => {
  const frame = useCurrentFrame();
  const pulse = (Math.sin(frame / 12) + 1) / 2;
  return <div style={{ position: "absolute", left: "50%", top: "50%", width: 700, height: 700, borderRadius: "50%", translate: "-50% -50%", scale: 1 + pulse * 0.08 * intensity, opacity: 0.1 + pulse * 0.12 * intensity, background: "radial-gradient(circle,rgba(67,231,255,.34),rgba(67,231,255,.06) 35%,transparent 70%)", filter: "blur(22px)", pointerEvents: "none" }} />;
};

export const CinematicBackground = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ background: `radial-gradient(circle at ${45 + Math.sin(frame / 180) * 8}% ${42 + Math.cos(frame / 210) * 5}%, #0a2635 0%, ${buildWeekTheme.navy} 34%, ${buildWeekTheme.black} 78%)`, overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, opacity: .2, backgroundImage: "linear-gradient(rgba(67,231,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(67,231,255,.08) 1px,transparent 1px)", backgroundSize: "86px 86px", backgroundPosition: `${frame * .12 % 86}px ${frame * .07 % 86}px`, maskImage: "radial-gradient(circle at center,black,transparent 80%)" }} /></AbsoluteFill>;
};
