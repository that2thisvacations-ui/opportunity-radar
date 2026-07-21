import { Audio } from "@remotion/media";
import { Sequence } from "remotion";
import { audioFile } from "../utils/media";

export const SoundCue = ({ file, at, volume = .4 }: { file: string; at: number; volume?: number }) => <Sequence from={at}><Audio src={audioFile(file)} volume={volume} /></Sequence>;
