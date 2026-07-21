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
import { ProductReveal } from "../scenes/ProductReveal";
import { ProfileSetup } from "../scenes/ProfileSetup";
import { RadarScan } from "../scenes/RadarScan";
import { RejectedSignals } from "../scenes/RejectedSignals";
import { RankedResults } from "../scenes/RankedResults";
import { OpportunityDetail } from "../scenes/OpportunityDetail";
import { ActionPlan } from "../scenes/ActionPlan";
import { StrategicInference } from "../scenes/StrategicInference";
import { EndCard } from "../scenes/EndCard";

const Scene = ({ from, duration, children }: { from: number; duration: number; children: React.ReactNode }) => <Sequence from={sec(from)} durationInFrames={sec(duration)}><SceneTransition duration={sec(duration)}>{children}</SceneTransition></Sequence>;
export const OpportunityRadar60 = ({ showCaptions = false, voiceoverFile }: { showCaptions?: boolean; voiceoverFile?: string }) => <AbsoluteFill>
  <AudioBed edit="60" bedFile="music-60.wav" voiceoverFile={voiceoverFile} />
  <Scene from={0} duration={7}><ColdOpen short /></Scene><Scene from={7} duration={7}><ProductReveal /></Scene><Scene from={14} duration={11}><ProfileSetup compact /></Scene><Scene from={25} duration={7}><RadarScan fast /></Scene><Scene from={32} duration={5}><RejectedSignals /></Scene><Scene from={37} duration={6}><RankedResults /></Scene><Scene from={43} duration={4}><OpportunityDetail fast /></Scene><Scene from={47} duration={5}><StrategicInference /></Scene><Scene from={52} duration={4}><ActionPlan fast /></Scene><Scene from={56} duration={4}><EndCard /></Scene>
  <SoundCue file="reveal.wav" at={sec(7)} /><SoundCue file="scan.wav" at={sec(25)} /><SoundCue file="reject.wav" at={sec(32)} /><SoundCue file="confirm.wav" at={sec(38)} /><SoundCue file="click.wav" at={sec(43)} /><SoundCue file="ping.wav" at={sec(47)} /><SoundCue file="reveal.wav" at={sec(52)} /><SoundCue file="identity.wav" at={sec(56)} />
  {showCaptions && <CaptionBlock captions={captionsFor("60")} />}<FilmGrain /><Vignette />
</AbsoluteFill>;
