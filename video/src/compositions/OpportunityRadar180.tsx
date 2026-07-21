import { AbsoluteFill, Sequence } from "remotion";
import { AudioBed } from "../components/AudioBed";
import { CaptionBlock } from "../components/CaptionBlock";
import { FilmGrain } from "../components/FilmGrain";
import { SceneTransition } from "../components/SceneTransition";
import { SoundCue } from "../components/SoundCue";
import { Vignette } from "../components/Vignette";
import { captionsFor } from "../data/captions";
import { sec } from "../data/timing";
import { ColdOpen } from "../scenes/ColdOpen";
import { ProblemStatement } from "../scenes/ProblemStatement";
import { ProductReveal } from "../scenes/ProductReveal";
import { ProfileSetup } from "../scenes/ProfileSetup";
import { RadarScan } from "../scenes/RadarScan";
import { RankedResults } from "../scenes/RankedResults";
import { OpportunityDetail } from "../scenes/OpportunityDetail";
import { ActionPlan } from "../scenes/ActionPlan";
import { ProfileSwitch } from "../scenes/ProfileSwitch";
import { StrategicInference } from "../scenes/StrategicInference";
import { EndCard } from "../scenes/EndCard";

const Scene = ({ from, duration, children }: { from: number; duration: number; children: React.ReactNode }) => <Sequence from={sec(from)} durationInFrames={sec(duration)}><SceneTransition duration={sec(duration)}>{children}</SceneTransition></Sequence>;
export const OpportunityRadar180 = ({ showCaptions = false, voiceoverFile }: { showCaptions?: boolean; voiceoverFile?: string }) => <AbsoluteFill>
  <AudioBed edit="180" bedFile="music-180.wav" voiceoverFile={voiceoverFile} />
  <Scene from={0} duration={14}><ColdOpen /></Scene><Scene from={14} duration={14}><ProblemStatement /></Scene><Scene from={28} duration={12}><ProductReveal /></Scene><Scene from={40} duration={18}><ProfileSetup /></Scene><Scene from={58} duration={22}><RadarScan /></Scene><Scene from={80} duration={22}><RankedResults /></Scene><Scene from={102} duration={20}><OpportunityDetail /></Scene><Scene from={122} duration={22}><StrategicInference /></Scene><Scene from={144} duration={20}><ActionPlan /></Scene><Scene from={164} duration={10}><ProfileSwitch fast /></Scene><Scene from={174} duration={6}><EndCard /></Scene>
  <SoundCue file="pulse.wav" at={sec(1)} volume={.32} /><SoundCue file="reveal.wav" at={sec(28)} /><SoundCue file="scan.wav" at={sec(59)} volume={.3} /><SoundCue file="reject.wav" at={sec(69)} /><SoundCue file="confirm.wav" at={sec(78)} /><SoundCue file="click.wav" at={sec(103)} /><SoundCue file="ping.wav" at={sec(122)} /><SoundCue file="reveal.wav" at={sec(144)} volume={.3} /><SoundCue file="switch.wav" at={sec(167)} /><SoundCue file="identity.wav" at={sec(174)} />
  {showCaptions && <CaptionBlock captions={captionsFor("180")} />}<FilmGrain /><Vignette />
</AbsoluteFill>;
