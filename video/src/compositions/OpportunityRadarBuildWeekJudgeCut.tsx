import type { ReactNode } from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import judgeScript from "../data/build-week-judge-cut-script.json";
import judgeCaptions from "../data/opportunity-radar-build-week-judge-cut-captions.json";
import { BrowserFrame } from "../components/BrowserFrame";
import {
  ActLabel,
  EvidenceScene,
  FutureOutlookScene,
  KnowingScene,
  MarcusInterface,
  MarcusProfile,
  ProductReveal,
  RadarProfile,
  ResultDetail,
} from "./OpportunityRadarBuildWeekFinal";
import {
  AudioReactivePulse,
  CaptionLayer,
  CinematicBackground,
  CodexBuildMontage,
  FilmGrainOverlay,
  FinalLogoLockup,
  RadarSweep,
  SignalNode,
  SignalWordReveal,
  VignetteOverlay,
  buildWeekTheme,
  type BuildWeekCaption,
} from "../components/build-week/BuildWeekComponents";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const JudgeSceneFade = ({ children }: { children: ReactNode }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], { ...clamp, easing: ease }) }}>{children}</AbsoluteFill>;
};

const JudgeOpening = () => {
  const frame = useCurrentFrame();
  const title = interpolate(frame, [82, 102, 205, 230], [0, 1, 1, 0], { ...clamp, easing: ease });
  const words = [
    ["GRANTS", 260, 220, 10], ["TRAINING", 1330, 210, 26], ["FUNDING", 1480, 690, 42],
    ["BUSINESS", 300, 735, 56], ["CAREER", 1110, 825, 70], ["OPPORTUNITY", 1230, 425, 84],
  ] as const;
  return <JudgeSceneFade><AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
    <AudioReactivePulse intensity={0.88} />
    <div style={{ position: "absolute", opacity: interpolate(frame, [0, 36], [0.5, 1], clamp), scale: interpolate(frame, [0, 300], [0.9, 1.06], clamp) }}><RadarSweep size={820} /></div>
    {words.map(([word, x, y, delay]) => <SignalWordReveal key={word} word={word} x={x} y={y} delay={delay} />)}
    <SignalNode x={440} y={360} delay={22} /><SignalNode x={1410} y={560} delay={47} /><SignalNode x={850} y={825} delay={74} />
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 120 }}>
      <div style={{ opacity: title, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 112, lineHeight: .94, fontWeight: 880, letterSpacing: -5, textAlign: "center", textShadow: "0 0 44px rgba(67,231,255,.18)" }}>THE FUTURE<br /><span style={{ color: buildWeekTheme.cyanSoft }}>DOES NOT WAIT</span></div>
    </div>
  </AbsoluteFill></JudgeSceneFade>;
};

const JudgeScanScene = () => <JudgeSceneFade><ActLabel act="ACT III" title="PERSONALIZED DISCOVERY" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
  <div style={{ scale: .93 }}><BrowserFrame capture="scan-complete" push={1.035} panY={-10} frameColor="rgba(67,231,255,.34)" /></div>
  <div style={{ position: "absolute", top: 135, right: 115, padding: "14px 18px", borderRadius: 8, background: "rgba(2,13,22,.92)", border: "1px solid rgba(67,231,255,.32)", color: buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.mono, fontSize: 15, letterSpacing: 2.2 }}>MARCUS PROFILE → SIGNAL FIELD</div>
</AbsoluteFill></JudgeSceneFade>;

const JudgeResultsScene = () => <JudgeSceneFade><ActLabel act="ACT III" title="PERSONALIZED DISCOVERY" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
  <div style={{ scale: .92 }}><BrowserFrame capture="results-side-hustler" push={1.045} panY={-18} frameColor="rgba(67,231,255,.34)" /></div>
  <div style={{ position: "absolute", top: 134, left: 115, display: "flex", gap: 10 }}>{["RANKED", "EXPLAINABLE", "PROFILE-MATCHED"].map((label, index) => <div key={label} style={{ padding: "11px 14px", borderRadius: 6, background: index === 1 ? "rgba(217,173,99,.13)" : "rgba(2,13,22,.9)", border: `1px solid ${index === 1 ? "rgba(217,173,99,.38)" : "rgba(67,231,255,.25)"}`, color: index === 1 ? buildWeekTheme.gold : buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.mono, fontSize: 14, letterSpacing: 1.7 }}>{label}</div>)}</div>
</AbsoluteFill></JudgeSceneFade>;

const JudgeActionPlanScene = () => <JudgeSceneFade><ActLabel act="ACT IV" title="PREPARATION AND ACTION" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
  <div style={{ scale: .92 }}><BrowserFrame capture="action-top" push={1.04} panY={-14} frameColor="rgba(217,173,99,.34)" /></div>
  <div style={{ position: "absolute", top: 132, right: 110, display: "flex", gap: 9 }}>{[["NOW", "IMMEDIATE"], ["NEXT", "EXPERIMENT"], ["LATER", "PATHWAY"]].map(([stage, label], index) => <div key={stage} style={{ padding: "11px 14px", borderRadius: 7, background: "rgba(2,13,22,.92)", border: `1px solid ${index === 2 ? "rgba(217,173,99,.42)" : "rgba(67,231,255,.28)"}`, color: index === 2 ? buildWeekTheme.gold : buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.mono, fontSize: 13, letterSpacing: 1.4 }}><strong>{stage}</strong> · {label}</div>)}</div>
</AbsoluteFill></JudgeSceneFade>;

const JudgeCodexScene = () => <JudgeSceneFade><ActLabel act="ACT V" title="BUILT WITH CODEX AND GPT-5.6" /><AbsoluteFill style={{ display: "grid", placeItems: "center", paddingTop: 35 }}><CodexBuildMontage judgeCut /></AbsoluteFill></JudgeSceneFade>;

const JudgeClose = () => {
  const frame = useCurrentFrame();
  const first = interpolate(frame, [0, 18, 145, 168], [0, 1, 1, 0], { ...clamp, easing: ease });
  const second = interpolate(frame, [168, 188, 282, 300], [0, 1, 1, 0], { ...clamp, easing: ease });
  return <JudgeSceneFade><ActLabel act="ACT VI" title="THE CLOSE" /><AbsoluteFill style={{ display: "grid", placeItems: "center" }}>
    <div style={{ position: "absolute", opacity: .52, scale: 1.22 }}><RadarSweep size={820} /></div>
    <SignalNode x={485} y={320} delay={12} /><SignalNode x={1320} y={350} delay={42} /><SignalNode x={1060} y={750} delay={76} /><SignalNode x={625} y={780} delay={108} />
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 120 }}>
      <div style={{ opacity: first, color: buildWeekTheme.white, fontFamily: buildWeekTheme.font, fontSize: 72, fontWeight: 830, textAlign: "center", letterSpacing: -2 }}>The next opportunity is already out there.</div>
      <div style={{ position: "absolute", opacity: second, color: buildWeekTheme.cyanSoft, fontFamily: buildWeekTheme.font, fontSize: 70, fontWeight: 830, textAlign: "center", letterSpacing: -2 }}>Will you discover it?</div>
    </div>
    <Sequence from={300} durationInFrames={210} premountFor={30}><AbsoluteFill style={{ display: "grid", placeItems: "center", background: "rgba(1,5,9,.78)" }}><FinalLogoLockup /></AbsoluteFill></Sequence>
  </AbsoluteFill></JudgeSceneFade>;
};

type JudgeCutProps = { showCaptions?: boolean; includeAudio?: boolean };

export const OpportunityRadarBuildWeekJudgeCut = ({ showCaptions = false, includeAudio = true }: JudgeCutProps) => {
  const narrationWindows = judgeScript.sections.map((section) => [section.start, section.end] as const);
  return <AbsoluteFill style={{ background: buildWeekTheme.black }}>
    <CinematicBackground />
    {includeAudio ? <>
      <Audio src={staticFile("audio/opportunity-radar-build-week-judge-cut-narration.wav")} volume={0.96} />
      <Audio src={staticFile("audio/music-180.wav")} volume={(audioFrame) => narrationWindows.some(([start, end]) => audioFrame / 30 >= start && audioFrame / 30 < end) ? 0.11 : 0.2} />
    </> : null}
    <Sequence from={0} durationInFrames={300} premountFor={30}><JudgeOpening /></Sequence>
    <Sequence from={300} durationInFrames={150} premountFor={30}><ProductReveal /></Sequence>
    <Sequence from={450} durationInFrames={210} premountFor={30}><MarcusProfile /></Sequence>
    <Sequence from={660} durationInFrames={450} premountFor={30}><MarcusInterface /></Sequence>
    <Sequence from={1110} durationInFrames={210} premountFor={30}><JudgeScanScene /></Sequence>
    <Sequence from={1320} durationInFrames={210} premountFor={30}><RadarProfile /></Sequence>
    <Sequence from={1530} durationInFrames={270} premountFor={30}><JudgeResultsScene /></Sequence>
    <Sequence from={1800} durationInFrames={300} premountFor={30}><ResultDetail /></Sequence>
    <Sequence from={2100} durationInFrames={270} premountFor={30}><EvidenceScene /></Sequence>
    <Sequence from={2370} durationInFrames={330} premountFor={30}><FutureOutlookScene /></Sequence>
    <Sequence from={2700} durationInFrames={270} premountFor={30}><JudgeActionPlanScene /></Sequence>
    <Sequence from={2970} durationInFrames={180} premountFor={30}><KnowingScene /></Sequence>
    <Sequence from={3150} durationInFrames={750} premountFor={30}><JudgeCodexScene /></Sequence>
    <Sequence from={3900} durationInFrames={510} premountFor={30}><JudgeClose /></Sequence>
    {showCaptions ? <CaptionLayer captions={judgeCaptions as BuildWeekCaption[]} /> : null}
    <VignetteOverlay />
    <FilmGrainOverlay />
  </AbsoluteFill>;
};
