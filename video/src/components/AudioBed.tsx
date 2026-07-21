import { Audio } from "@remotion/media";
import { audioFile } from "../utils/media";
import { scripts, type Edit } from "../data/script";

export const AudioBed = ({ edit, bedFile, voiceoverFile }: { edit: Edit; bedFile: string; voiceoverFile?: string }) => <>
  <Audio src={audioFile(bedFile)} volume={(frame) => { if (!voiceoverFile) return .34; const seconds = frame / 30; return scripts[edit].some((line) => seconds >= line.start && seconds < line.end) ? .14 : .28; }} />
  {voiceoverFile && <Audio src={audioFile(voiceoverFile)} volume={.94} />}
</>;
