import type { ReactNode } from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import scriptData from "../data/build-week-final-script.json";
import { BrowserFrame } from "../components/BrowserFrame";
import {
  AudioReactivePulse,
  CaptionLayer,
  CinematicBackground,
  CinematicTitle,
  CodexBuildMontage,
  EvidenceVsInference,
  FilmGrainOverlay,
  FinalLogoLockup,
  OpportunityProfileCard,
  OpportunityScoreReveal,
  RadarSweep,
  SignalNode,
  SignalWordReveal,
  TransitionTimeline,
  VignetteOverlay,
  buildWeekTheme,
} from "../components/build-week/BuildWeekComponents";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const SceneFade = ({ children }: { children: ReactNode }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [0, 18, durationInFrames - 18, durationInFrames], [0, 1, 1, 0], { ...clamp, easing: ease }) }}>{children}</AbsoluteFill>;
};

export const ActLabel = ({ act, title }: { act: string; title: string }) => <div style={{ position: "absolute", left: 94, top: 68, zIndex: 20, display: "flex", gap: 16, alignItems: "center", color: buildWeekTheme.muted, fontFamily: buildWeekTheme.mono, fontSize: 15, letterSpacing: 3 }}><span style={{ color: buildWeekTheme.cyan }}>{act}</span><span style={{ width: 46, height: 1, background: buildWeekTheme.line }} /><span>{title}</span></div>;

const OpeningSignal = () => {
  const frame = useCurrentFrame();
  const first = interpolate(frame, [118, 140, 206, 225], [0, 1, 1, 0], { ...clamp, easing: ease });
  const second = interpolate(frame, [218, 248, 320], [0, 1, 1], { ...clamp, easing: ease });
  const words = [
    ["GRANTS", 220, 210, 4], ["TRAINING", 1320, 190, 24], ["FUNDING", 1460, 700, 44],
    ["BUSINESS", 270, 760, 64], ["CAREER", 1120, 835, 84], ["OPPORTUNITY", 1170, 410, 104],
  ] as const;
  return <SceneFade><AbsoluteFill style={{ display: "grid", placeItems: "center" }}><AudioReactivePulse intensity={0.8} /><div style={{ position: "absolute", opacity: interpolate(frame, [0, 90], [0.35, 1], clamp), scale: interpolate(frame, [0, 330], [0.84, 1.06], clamp) }}><RadarSweep size={850} /></div>{words.map(([word, x, y, delay]) => <SignalWordReveal key={word} word={word} x={x} y={y} delay={delay} />)}<SignalNode x={425} y={350} delay={35} /><SignalNode x={1400} y={545} delay={66} /><SignalNode x={830} y={840} delay={92} /><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: "120px" }}><div style={{ textAlign: "center" }}><div style={{ opacity: first, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 82, lineHeight: 1, fontWeight: 830, letterSpacing: -3 }}>THE FUTURE DOES NOT SEND INVITATIONS</div><div style={{ marginTop: 22, opacity: second, color: buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.font, fontSize: 118, lineHeight: 0.92, fontWeight: 880, letterSpacing: -5, textShadow: "0 0 48px rgba(67,231,255,.22)" }}>IT SENDS SIGNALS</div></div></div></AbsoluteFill></SceneFade>;
};

const SignalMontage = () => {
  const frame = useCurrentFrame();
  const cards = [
    ["GRANT READINESS", "Local business resource", "NEXT SESSION · VERIFY"],
    ["TRAINING", "AI-assisted service operations", "EVENING · REMOTE"],
    ["BUSINESS SUPPORT", "Entrepreneurship foundations", "LAS VEGAS"],
    ["INCOME PATH", "Client follow-up pilot", "STRATEGIC INFERENCE"],
  ];
  return <SceneFade><ActLabel act="ACT I" title="THE SIGNAL" /><AbsoluteFill style={{ padding: "145px 110px 110px", display: "grid", gridTemplateColumns: "0.88fr 1.12fr", gap: 85, alignItems: "center" }}><div><CinematicTitle align="left" eyebrow="SIGNALS ARRIVE EVERY DAY" title="The opportunity landscape keeps moving." accent="Most people never see the field." /></div><div style={{ position: "relative", height: 690 }}>{cards.map(([kind, title, meta], index) => { const reveal = interpolate(frame, [index * 34, index * 34 + 30], [0, 1], { ...clamp, easing: ease }); return <div key={kind} style={{ position: "absolute", left: index % 2 * 350, top: Math.floor(index / 2) * 272 + (index % 2 ? 42 : 0), width: 460, padding: "29px 30px", borderRadius: 16, background: "linear-gradient(145deg,rgba(9,34,48,.96),rgba(3,15,25,.94))", border: "1px solid rgba(67,231,255,.24)", boxShadow: "0 28px 75px rgba(0,0,0,.4)", opacity: reveal, translate: `0 ${interpolate(reveal, [0, 1], [40, 0])}px` }}><div style={{ color: index === 3 ? buildWeekTheme.gold : buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 15, letterSpacing: 3 }}>{kind}</div><div style={{ marginTop: 16, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 30, lineHeight: 1.12, fontWeight: 720 }}>{title}</div><div style={{ marginTop: 24, color: buildWeekTheme.muted, fontFamily: buildWeekTheme.mono, fontSize: 14, letterSpacing: 1.5 }}>{meta}</div></div>; })}</div></AbsoluteFill></SceneFade>;
};

export const ProductReveal = () => <SceneFade><ActLabel act="ACT I" title="THE SIGNAL" /><AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 40 }}><div style={{ position: "absolute", left: 110, top: 145, zIndex: 6 }}><div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 18, letterSpacing: 5 }}>OPPORTUNITY RADAR</div><div style={{ marginTop: 14, maxWidth: 650, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 51, lineHeight: 1.02, fontWeight: 820 }}>Discover your next opportunity before you need it.</div></div><div style={{ translate: "230px 105px", scale: .83 }}><BrowserFrame capture="landing" push={1.025} panY={-8} frameColor="rgba(67,231,255,.38)" /></div></AbsoluteFill></SceneFade>;

export const MarcusProfile = () => <SceneFade><ActLabel act="ACT II" title="MEET MARCUS" /><AbsoluteFill style={{ display: "grid", placeItems: "center", paddingTop: 45 }}><OpportunityProfileCard /></AbsoluteFill></SceneFade>;

export const MarcusInterface = () => <SceneFade><ActLabel act="ACT II" title="MEET MARCUS" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}><div style={{ scale: .95 }}><BrowserFrame capture="demo-profile" push={1.03} panY={-14} frameColor="rgba(217,173,99,.36)" /></div><div style={{ position: "absolute", right: 112, bottom: 104, width: 525, padding: "25px 29px", borderRadius: 13, background: "rgba(3,12,20,.92)", borderLeft: `3px solid ${buildWeekTheme.gold}`, color: buildWeekTheme.pale, fontFamily: buildWeekTheme.font, fontSize: 24, lineHeight: 1.35 }}>Preparing for how AI may change parts of his work—without predicting job loss.</div></AbsoluteFill></SceneFade>;

export const RadarProfile = () => {
  const frame = useCurrentFrame();
  const attributes = ["SKILLS", "SCHEDULE", "GOALS", "BUDGET", "LOCATION"];
  return <SceneFade><ActLabel act="ACT III" title="THE RADAR WORKS" /><AbsoluteFill style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", alignItems: "center", padding: "130px 100px 80px", gap: 50 }}><div style={{ position: "relative", height: 760, display: "grid", placeItems: "center" }}><RadarSweep size={700} />{attributes.map((attribute, index) => { const angle = index / attributes.length * Math.PI * 2 - Math.PI / 2; const x = 350 + Math.cos(angle) * 285; const y = 350 + Math.sin(angle) * 285; return <SignalNode key={attribute} x={x} y={y} delay={18 + index * 25} label={attribute} />; })}</div><div style={{ position: "relative" }}><div style={{ color: buildWeekTheme.cyan, fontFamily: buildWeekTheme.mono, fontSize: 19, letterSpacing: 5 }}>THE PERSON, NOT THE SEARCH TERM</div><div style={{ marginTop: 22, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 67, lineHeight: 1, fontWeight: 840, letterSpacing: -3 }}>A profile becomes<br />an intelligence signal.</div><div style={{ marginTop: 40, height: 380, overflow: "hidden", borderRadius: 18, border: "1px solid rgba(67,231,255,.22)", opacity: interpolate(frame, [40, 75], [0, 1], { ...clamp, easing: ease }) }}><Img src={staticFile("captures/scan.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", scale: 1.03 }} /></div></div></AbsoluteFill></SceneFade>;
};

export const ScoringScene = () => <SceneFade><ActLabel act="ACT III" title="THE RADAR WORKS" /><AbsoluteFill style={{ display: "grid", placeItems: "center", paddingTop: 35 }}><OpportunityScoreReveal /></AbsoluteFill></SceneFade>;

export const ResultDetail = () => <SceneFade><ActLabel act="ACT III" title="THE RADAR WORKS" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}><div style={{ scale: .91 }}><BrowserFrame capture="detail-top" push={1.035} panY={-16} frameColor="rgba(67,231,255,.3)" /></div><div style={{ position: "absolute", left: 108, bottom: 92, display: "flex", gap: 12 }}>{["WHY IT MATCHES", "EXPECTED EFFORT", "ESTIMATED COST", "FIRST STEPS"].map((item, index) => <div key={item} style={{ padding: "13px 16px", borderRadius: 6, background: index === 0 ? "rgba(67,231,255,.15)" : "rgba(3,12,20,.9)", border: "1px solid rgba(67,231,255,.25)", color: index === 0 ? buildWeekTheme.cyanSoft : buildWeekTheme.pale, fontFamily: buildWeekTheme.mono, fontSize: 14, letterSpacing: 1.5 }}>{item}</div>)}</div></AbsoluteFill></SceneFade>;

export const EvidenceScene = () => <SceneFade><ActLabel act="ACT III" title="THE RADAR WORKS" /><AbsoluteFill style={{ display: "grid", placeItems: "center", paddingTop: 35 }}><EvidenceVsInference /></AbsoluteFill></SceneFade>;

export const FutureOutlookScene = () => {
  const frame = useCurrentFrame();
  return <SceneFade><ActLabel act="ACT IV" title="FROM INFORMATION TO ACTION" /><AbsoluteFill style={{ overflow: "hidden" }}><Img src={staticFile("captures/future-outlook.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .42, scale: interpolate(frame, [0, 330], [1.02, 1.07], clamp) }} /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(1,7,12,.96),rgba(1,7,12,.7) 58%,rgba(1,7,12,.85))" }} /><div style={{ position: "absolute", left: 110, top: 190, maxWidth: 1050 }}><div style={{ color: buildWeekTheme.gold, fontFamily: buildWeekTheme.mono, fontSize: 20, letterSpacing: 5 }}>AI FUTURE OUTLOOK</div><div style={{ marginTop: 25, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 67, lineHeight: 1.02, fontWeight: 840, letterSpacing: -3 }}>Prepare for changing tasks.<br />Do not predict job loss.</div><div style={{ marginTop: 42, display: "flex", gap: 16 }}>{["ASSISTED TASKS", "TRANSFERABLE STRENGTHS", "PREPARATION IDEAS"].map((item, index) => <div key={item} style={{ padding: "15px 18px", borderRadius: 7, background: "rgba(3,18,29,.85)", border: `1px solid ${index === 1 ? "rgba(217,173,99,.42)" : "rgba(67,231,255,.25)"}`, color: index === 1 ? buildWeekTheme.gold : buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.mono, fontSize: 15, letterSpacing: 1.5 }}>{item}</div>)}</div><div style={{ marginTop: 62, color: buildWeekTheme.gold, fontFamily: buildWeekTheme.font, fontSize: 49, fontWeight: 790, opacity: interpolate(frame, [190, 245], [0, 1], { ...clamp, easing: ease }) }}>PREPARATION BEATS PREDICTION.</div></div></AbsoluteFill></SceneFade>;
};

export const TransitionScene = () => <SceneFade><ActLabel act="ACT IV" title="FROM INFORMATION TO ACTION" /><AbsoluteFill style={{ display: "grid", placeItems: "center", paddingTop: 30 }}><TransitionTimeline /></AbsoluteFill></SceneFade>;

export const KnowingScene = () => <SceneFade><ActLabel act="ACT IV" title="FROM INFORMATION TO ACTION" /><AbsoluteFill style={{ display: "grid", placeItems: "center", padding: 120 }}><CinematicTitle eyebrow="DISCOVERY → DECISION" title="Knowing what is possible is useful." accent="Knowing what to do next is powerful." /></AbsoluteFill></SceneFade>;

const CodexScene = () => <SceneFade><ActLabel act="ACT V" title="BUILT WITH CODEX AND GPT-5.6" /><AbsoluteFill style={{ display: "grid", placeItems: "center", paddingTop: 35 }}><CodexBuildMontage /></AbsoluteFill></SceneFade>;

const CloseScene = () => {
  const frame = useCurrentFrame();
  const first = interpolate(frame, [0, 26, 115, 135], [0, 1, 1, 0], { ...clamp, easing: ease });
  const second = interpolate(frame, [135, 158, 236, 258], [0, 1, 1, 0], { ...clamp, easing: ease });
  return <SceneFade><ActLabel act="ACT VI" title="THE CLOSE" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}><div style={{ position: "absolute", opacity: .54, scale: 1.25 }}><RadarSweep size={850} /></div><SignalNode x={490} y={320} delay={14} /><SignalNode x={1320} y={350} delay={55} /><SignalNode x={1050} y={760} delay={95} /><SignalNode x={620} y={790} delay={135} /><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 120 }}><div style={{ opacity: first, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 72, fontWeight: 820, textAlign: "center", letterSpacing: -2 }}>The next opportunity is already out there.</div><div style={{ position: "absolute", opacity: second, color: buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.font, fontSize: 70, fontWeight: 820, textAlign: "center", letterSpacing: -2 }}>The question is whether you will discover it.</div></div><Sequence from={258} durationInFrames={162} premountFor={30}><AbsoluteFill style={{ display: "grid", placeItems: "center", background: "rgba(1,5,9,.72)" }}><FinalLogoLockup /></AbsoluteFill></Sequence></AbsoluteFill></SceneFade>;
};

type BuildWeekFinalProps = { showCaptions?: boolean; includeAudio?: boolean };

export const OpportunityRadarBuildWeekFinal = ({ showCaptions = false, includeAudio = true }: BuildWeekFinalProps) => {
  const narrationWindows = scriptData.sections.map((section) => [section.start, section.end] as const);
  return <AbsoluteFill style={{ background: buildWeekTheme.black }}>
    <CinematicBackground />
    {includeAudio ? <>
      <Audio src={staticFile("audio/opportunity-radar-build-week-final-narration.wav")} volume={0.96} />
      <Audio src={staticFile("audio/music-180.wav")} volume={(audioFrame) => narrationWindows.some(([start, end]) => audioFrame / 30 >= start && audioFrame / 30 < end) ? 0.11 : 0.22} />
    </> : null}
    <Sequence from={0} durationInFrames={330} premountFor={30}><OpeningSignal /></Sequence>
    <Sequence from={330} durationInFrames={330} premountFor={30}><SignalMontage /></Sequence>
    <Sequence from={660} durationInFrames={210} premountFor={30}><ProductReveal /></Sequence>
    <Sequence from={870} durationInFrames={420} premountFor={30}><MarcusProfile /></Sequence>
    <Sequence from={1290} durationInFrames={360} premountFor={30}><MarcusInterface /></Sequence>
    <Sequence from={1650} durationInFrames={480} premountFor={30}><RadarProfile /></Sequence>
    <Sequence from={2130} durationInFrames={360} premountFor={30}><ScoringScene /></Sequence>
    <Sequence from={2490} durationInFrames={390} premountFor={30}><ResultDetail /></Sequence>
    <Sequence from={2880} durationInFrames={360} premountFor={30}><EvidenceScene /></Sequence>
    <Sequence from={3240} durationInFrames={330} premountFor={30}><FutureOutlookScene /></Sequence>
    <Sequence from={3570} durationInFrames={390} premountFor={30}><TransitionScene /></Sequence>
    <Sequence from={3960} durationInFrames={180} premountFor={30}><KnowingScene /></Sequence>
    <Sequence from={4140} durationInFrames={720} premountFor={30}><CodexScene /></Sequence>
    <Sequence from={4860} durationInFrames={420} premountFor={30}><CloseScene /></Sequence>
    {showCaptions ? <CaptionLayer /> : null}
    <VignetteOverlay />
    <FilmGrainOverlay />
  </AbsoluteFill>;
};
