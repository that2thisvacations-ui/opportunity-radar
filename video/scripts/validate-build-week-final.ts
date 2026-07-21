import fs from "node:fs";
import path from "node:path";
import { outputDir, videoRoot } from "../capture/paths";
import { run } from "./process";

type ProbeStream = {
  codec_type: string;
  codec_name: string;
  width?: number;
  height?: number;
  r_frame_rate?: string;
  sample_rate?: string;
  channels?: number;
};

type Probe = {
  format: { duration: string; size: string; format_name: string };
  streams: ProbeStream[];
};

const stem = "opportunity-radar-build-week-final";
const finalPath = path.join(outputDir, `${stem}.mp4`);
const cleanPath = path.join(outputDir, `${stem}-clean.mp4`);
const captionedPath = path.join(outputDir, `${stem}-captioned.mp4`);
const narrationPath = path.join(outputDir, `${stem}-narration.wav`);
const timingPath = path.join(outputDir, `${stem}-narration-timing.json`);
const captionPath = path.join(outputDir, `${stem}-captions.srt`);
const posterPath = path.join(outputDir, `${stem}-poster.jpg`);
const reportPath = path.join(outputDir, `${stem}-report.json`);

const probe = (file: string): Probe => JSON.parse(run("ffprobe", [
  "-v", "error",
  "-show_entries", "format=duration,size,format_name",
  "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
  "-of", "json", file,
], videoRoot, true).stdout);

const fastStart = (file: string) => {
  const bytes = fs.readFileSync(file).subarray(0, 4 * 1024 * 1024);
  const moov = bytes.indexOf(Buffer.from("moov"));
  const mdat = bytes.indexOf(Buffer.from("mdat"));
  return moov > -1 && mdat > -1 && moov < mdat;
};

const lastNumber = (input: string, expression: RegExp) => {
  const values = [...input.matchAll(expression)];
  return values.length ? Number(values.at(-1)?.[1]) : null;
};

const assert: (condition: unknown, message: string) => asserts condition = (condition, message) => {
  if (!condition) throw new Error(message);
};

export const validateBuildWeekFinal = () => {
  const required = [finalPath, cleanPath, captionedPath, narrationPath, timingPath, captionPath, posterPath];
  for (const file of required) assert(fs.existsSync(file), `Required output is missing: ${file}`);

  const media: Record<string, unknown>[] = [];
  for (const file of [finalPath, cleanPath, captionedPath]) {
    const data = probe(file);
    const duration = Number(data.format.duration);
    const video = data.streams.find((stream) => stream.codec_type === "video");
    const audio = data.streams.find((stream) => stream.codec_type === "audio");
    assert(duration <= 177, `${path.basename(file)} exceeds 177 seconds.`);
    assert(duration >= 175.8, `${path.basename(file)} is unexpectedly short.`);
    assert(video?.codec_name === "h264", `${path.basename(file)} is not H.264.`);
    assert(video.width === 1920 && video.height === 1080, `${path.basename(file)} is not 1920x1080.`);
    assert(video.r_frame_rate === "30/1", `${path.basename(file)} is not 30 fps.`);
    assert(audio?.codec_name === "aac", `${path.basename(file)} does not contain AAC audio.`);
    assert(audio.sample_rate === "48000", `${path.basename(file)} audio is not 48 kHz.`);
    assert(fastStart(file), `${path.basename(file)} is missing faststart metadata.`);
    media.push({
      file: path.relative(videoRoot, file),
      duration: Number(duration.toFixed(3)),
      resolution: `${video.width}x${video.height}`,
      frameRate: 30,
      videoCodec: video.codec_name,
      audioCodec: audio.codec_name,
      audioSampleRate: Number(audio.sample_rate),
      fastStart: true,
      sizeBytes: Number(data.format.size),
    });
  }

  const loudness = run("ffmpeg", ["-hide_banner", "-i", finalPath, "-af", "ebur128=peak=true", "-f", "null", "-"], videoRoot, true).stderr;
  const integratedLufs = lastNumber(loudness, /I:\s*(-?[\d.]+) LUFS/g);
  const truePeakDbfs = lastNumber(loudness, /Peak:\s*(-?[\d.]+) dBFS/g);
  assert(integratedLufs !== null && integratedLufs > -22 && integratedLufs < -10, "Final mix loudness is outside the safe submission range.");
  assert(truePeakDbfs !== null && truePeakDbfs <= -1, "Final mix true peak exceeds -1 dBFS.");

  const blackEnding = run("ffmpeg", ["-hide_banner", "-ss", "173", "-i", finalPath, "-vf", "scale=320:-2,blackdetect=d=1.5:pix_th=0.01", "-an", "-f", "null", "-"], videoRoot, true).stderr;
  assert(!/black_duration:(?:1\.[5-9]|[2-9]\d*)/.test(blackEnding), "The final hold contains an accidental black ending.");

  const silentEnding = run("ffmpeg", ["-hide_banner", "-ss", "173", "-i", finalPath, "-af", "silencedetect=n=-50dB:d=1.5", "-vn", "-f", "null", "-"], videoRoot, true).stderr;
  assert(!/silence_duration:(?:1\.[5-9]|[2-9]\d*)/.test(silentEnding), "The final hold contains an accidental silent ending.");

  const codexNarration = run("ffmpeg", ["-hide_banner", "-ss", "138", "-t", "24", "-i", narrationPath, "-af", "volumedetect", "-vn", "-f", "null", "-"], videoRoot, true).stderr;
  const codexMean = lastNumber(codexNarration, /mean_volume:\s*(-?[\d.]+) dB/g);
  assert(codexMean !== null && codexMean > -40, "Narration is missing from the Codex and GPT-5.6 section.");

  const timing = JSON.parse(fs.readFileSync(timingPath, "utf8"));
  const captionText = fs.readFileSync(captionPath, "utf8");
  const captionCount = [...captionText.matchAll(/^\d+$/gm)].length;
  assert(timing.sections[0].startTime >= 3.5, "Narration begins before the cinematic opening is established.");
  assert(timing.sections.at(-1).endTime <= 176, "Narration extends beyond the composition.");
  assert(captionCount === timing.captionCount, "SRT caption count does not match the narration timing manifest.");

  const soundtrack = [
    path.join(videoRoot, "audio", "opportunity-radar-suno-score.wav"),
    path.join(videoRoot, "audio", "opportunity-radar-suno-score.mp3"),
  ].find(fs.existsSync);
  const warnings = [
    ...(soundtrack ? [] : ["Optional Suno soundtrack not found; project-owned procedural ambience and sound design were used."]),
    "A live Vercel deployment was not represented; the film accurately labels the implemented deployment workflow.",
  ];
  const finalProbe = probe(finalPath);
  const report = {
    status: "GO",
    buildTimestamp: new Date().toISOString(),
    finalDuration: Number(Number(finalProbe.format.duration).toFixed(3)),
    resolution: "1920x1080",
    frameRate: 30,
    codecs: { video: "h264", audio: "aac", audioSampleRate: 48000 },
    narrationSource: timing.engine,
    openVoicePathUsed: timing.openVoiceRoot,
    referenceVoiceConfigured: Boolean(timing.referenceVoiceConfigured),
    soundtrackIncluded: Boolean(soundtrack),
    soundtrackPath: soundtrack ? path.relative(videoRoot, soundtrack) : null,
    captionCount,
    outputFiles: required.map((file) => path.relative(videoRoot, file)),
    validationResults: {
      composition: "OpportunityRadarBuildWeekFinal",
      durationWithinLimit: true,
      videoAndAudioStreamsPresent: true,
      resolution: "passed",
      frameRate: "passed",
      codecs: "passed",
      fastStart: "passed",
      captions: "passed",
      openingNarrationDelay: "passed",
      codexNarrationPresence: "passed",
      accidentalBlackEnding: "passed",
      accidentalSilentEnding: "passed",
      finalIntegratedLufs: integratedLufs,
      finalTruePeakDbfs: truePeakDbfs,
      media,
    },
    warnings,
  };
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
};

if (import.meta.url === `file://${process.argv[1]}`) validateBuildWeekFinal();
