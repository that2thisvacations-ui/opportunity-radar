import { Composition, Folder } from "remotion";
import { OpportunityRadar180 } from "./compositions/OpportunityRadar180";
import { OpportunityRadar60 } from "./compositions/OpportunityRadar60";
import { OpportunityRadar30Vertical } from "./compositions/OpportunityRadar30Vertical";
import { OpportunityRadarBuildWeekFinal } from "./compositions/OpportunityRadarBuildWeekFinal";
import { OpportunityRadarBuildWeekJudgeCut } from "./compositions/OpportunityRadarBuildWeekJudgeCut";

export const RemotionRoot = () => (
  <Folder name="Opportunity-Radar">
    <Composition id="OpportunityRadar180" component={OpportunityRadar180} durationInFrames={5400} fps={30} width={1920} height={1080} defaultProps={{ showCaptions: false }} />
    <Composition id="OpportunityRadar60" component={OpportunityRadar60} durationInFrames={1800} fps={30} width={1920} height={1080} defaultProps={{ showCaptions: false }} />
    <Composition id="OpportunityRadar30Vertical" component={OpportunityRadar30Vertical} durationInFrames={900} fps={30} width={1080} height={1920} defaultProps={{ showCaptions: false }} />
    <Composition id="OpportunityRadarBuildWeekFinal" component={OpportunityRadarBuildWeekFinal} durationInFrames={5280} fps={30} width={1920} height={1080} defaultProps={{ showCaptions: false, includeAudio: true }} />
    <Composition id="OpportunityRadarBuildWeekJudgeCut" component={OpportunityRadarBuildWeekJudgeCut} durationInFrames={4410} fps={30} width={1920} height={1080} defaultProps={{ showCaptions: false, includeAudio: true }} />
  </Folder>
);
