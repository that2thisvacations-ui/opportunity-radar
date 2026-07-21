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
import { RankedResults } from "../scenes/RankedResults";
import { ActionPlan } from "../scenes/ActionPlan";
import { StrategicInference } from "../scenes/StrategicInference";
import { EndCard } from "../scenes/EndCard";

const Scene = ({ from, duration, children }: { from: number; duration: number; children: React.ReactNode }) => <Sequence from={sec(from)} durationInFrames={sec(duration)}><SceneTransition duration={sec(duration)}>{children}</SceneTransition></Sequence>;
export const OpportunityRadar30Vertical = ({ showCaptions = false, voiceoverFile }: { showCaptions?: boolean; voiceoverFile?: string }) => <AbsoluteFill>
  <AudioBed edit="30" bedFile="music-30.wav" voiceoverFile={voiceoverFile} />
  <Scene from={0} duration={8}><ColdOpen vertical short /></Scene><Scene from={8} duration={5}><ProductReveal vertical /></Scene><Scene from={13} duration={3}><ProfileSetup vertical compact /></Scene><Scene from={16} duration={4}><RadarScan vertical fast /></Scene><Scene from={20} duration={2.5}><RankedResults vertical /></Scene><Scene from={22.5} duration={2.5}><StrategicInference vertical /></Scene><Scene from={25} duration={3}><ActionPlan vertical fast /></Scene><Scene from={28} duration={2}><EndCard vertical /></Scene>
  <SoundCue file="pulse.wav" at={sec(1)} /><SoundCue file="reveal.wav" at={sec(8)} /><SoundCue file="scan.wav" at={sec(16)} /><SoundCue file="confirm.wav" at={sec(20)} /><SoundCue file="ping.wav" at={sec(22.5)} /><SoundCue file="reveal.wav" at={sec(25)} /><SoundCue file="identity.wav" at={sec(28)} />
  {showCaptions && <CaptionBlock captions={captionsFor("30")} vertical />}<FilmGrain opacity={.045} /><Vignette />
</AbsoluteFill>;
