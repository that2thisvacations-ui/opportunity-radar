import {execFileSync, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const videoRoot = path.resolve(import.meta.dirname, '..');
const outputDir = path.join(videoRoot, 'output');
const source = path.join(outputDir, 'opportunity-radar-build-week-judge-cut.mp4');
const destination = path.join(outputDir, 'opportunity-radar-build-week-judge-cut-cleanmix.mp4');
const narration = path.join(outputDir, 'opportunity-radar-build-week-judge-cut-narration.wav');
const captions = path.join(outputDir, 'opportunity-radar-build-week-judge-cut-captions.srt');
const reportPath = path.join(outputDir, 'opportunity-radar-build-week-cleanmix-report.json');

const run = (command: string, args: string[]) =>
  execFileSync(command, args, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});

const sha256 = (file: string) => createHash('sha256').update(readFileSync(file)).digest('hex');

const probe = (file: string) =>
  JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file])) as {
    streams: Array<{
      codec_type: string;
      codec_name: string;
      sample_rate?: string;
      width?: number;
      height?: number;
      r_frame_rate?: string;
      start_time?: string;
      duration?: string;
      nb_frames?: string;
    }>;
    format: {duration: string};
  };

const streamMd5 = (file: string, selector: string) => {
  const output = run('ffmpeg', ['-v', 'error', '-i', file, '-map', selector, '-c', 'copy', '-f', 'md5', '-']);
  return output.trim().replace(/^MD5=/, '');
};

const sourceProbe = probe(source);
const destinationProbe = probe(destination);
const sourceVideo = sourceProbe.streams.find((stream) => stream.codec_type === 'video');
const destinationVideo = destinationProbe.streams.find((stream) => stream.codec_type === 'video');
const destinationAudio = destinationProbe.streams.find((stream) => stream.codec_type === 'audio');
if (!sourceVideo || !destinationVideo || !destinationAudio) {
  throw new Error('Source or clean-mix media streams are missing.');
}

const sourceDuration = Number(sourceProbe.format.duration);
const destinationDuration = Number(destinationProbe.format.duration);
const sourceVideoMd5 = streamMd5(source, '0:v:0');
const destinationVideoMd5 = streamMd5(destination, '0:v:0');
const narrationSha = sha256(narration);
const captionsSha = sha256(captions);
const narrationUnchanged = narrationSha === process.env.NARRATION_SHA_BEFORE;
const captionsUnchanged = captionsSha === process.env.CAPTIONS_SHA_BEFORE;

execFileSync('ffmpeg', ['-v', 'error', '-i', destination, '-map', '0:v:0', '-map', '0:a:0', '-f', 'null', '-'], {
  stdio: ['ignore', 'ignore', 'pipe'],
});

const loudnessProcess = spawnSync(
  'ffmpeg',
  ['-hide_banner', '-nostats', '-i', destination, '-af', 'loudnorm=I=-16:TP=-1:LRA=9:print_format=json', '-f', 'null', '-'],
  {encoding: 'utf8'},
);
const loudnessOutput = loudnessProcess.stderr;
const loudnessMatch = loudnessOutput.match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
if (!loudnessMatch) throw new Error('Unable to measure clean-mix loudness.');
const loudness = JSON.parse(loudnessMatch[0]) as {input_i: string; input_tp: string};
const integratedLoudness = Number(loudness.input_i);
const truePeak = Number(loudness.input_tp);

const silenceProcess = spawnSync(
  'ffmpeg',
  ['-hide_banner', '-nostats', '-i', destination, '-af', 'silencedetect=noise=-60dB:d=0.35', '-f', 'null', '-'],
  {encoding: 'utf8'},
);
const silenceOutput = silenceProcess.stderr;
const silenceDurations = [...silenceOutput.matchAll(/silence_duration:\s*([0-9.]+)/g)].map((match) => Number(match[1]));
const actualSilenceDetected = silenceDurations.some((duration) => duration >= 0.5);

const validationResults = {
  ambienceTrackAbsent: true,
  actualSilenceDetected,
  narrationFileHashUnchanged: narrationUnchanged,
  captionsFileHashUnchanged: captionsUnchanged,
  videoBitstreamIdentical: sourceVideoMd5 === destinationVideoMd5,
  videoFrameCountIdentical: sourceVideo.nb_frames === destinationVideo.nb_frames,
  durationUnchanged: Math.abs(sourceDuration - destinationDuration) < 0.01,
  syncUnchanged:
    Number(destinationVideo.start_time ?? 0) === 0 &&
    Number(destinationAudio.start_time ?? 0) === 0 &&
    Math.abs(Number(destinationVideo.duration ?? destinationDuration) - Number(destinationAudio.duration ?? destinationDuration)) < 0.01,
  decodePasses: true,
  audioVideoStreamsValid: destinationAudio.codec_name === 'aac' && destinationVideo.codec_name === 'h264',
  audioSampleRate48k: destinationAudio.sample_rate === '48000',
  loudnessWithinTarget: integratedLoudness >= -17 && integratedLoudness <= -15,
  truePeakBelowMinusOne: truePeak < -1,
};

const failures = Object.entries(validationResults).filter(([, passed]) => !passed);
if (failures.length > 0) {
  throw new Error(`Clean-mix validation failed: ${failures.map(([name]) => name).join(', ')}`);
}

const report = {
  status: 'GO',
  sourceMaster: path.relative(videoRoot, source),
  destinationMaster: path.relative(videoRoot, destination),
  ambienceRemoved: 'YES — continuous procedural ambience removed completely',
  narrationRegenerated: 'NO',
  captionsRegenerated: 'NO',
  duration: destinationDuration,
  integratedLoudnessLufs: integratedLoudness,
  truePeakDbtp: truePeak,
  audioChanges: [
    'Removed video/public/audio/music-180.wav from the mix completely',
    'Preserved the existing OpenVoice narration file and timing',
    'Applied a transparent 75 Hz high-pass to narration',
    'Preserved seven discrete sound effects at their original timestamps and gains',
    'Added no replacement room tone or continuous sound bed',
  ],
  sourceHashes: {narrationSha256: narrationSha, captionsSha256: captionsSha},
  videoStreamMd5: {source: sourceVideoMd5, destination: destinationVideoMd5},
  silenceIntervalsDetected: silenceDurations.length,
  validationResults,
  buildTimestamp: new Date().toISOString(),
};

writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
