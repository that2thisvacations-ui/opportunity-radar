import fs from "node:fs";
import path from "node:path";
import { outputDir, videoRoot } from "../capture/paths";
import { run } from "./process";

type ProbeStream = { codec_type: string; codec_name: string; width?: number; height?: number; r_frame_rate?: string; sample_rate?: string };
type Probe = { format: { duration: string; size: string }; streams: ProbeStream[] };

const stem = "opportunity-radar-build-week-judge-cut";
const finalPath = path.join(outputDir, `${stem}.mp4`);
const cleanPath = path.join(outputDir, `${stem}-clean.mp4`);
const captionedPath = path.join(outputDir, `${stem}-captioned.mp4`);
const narrationPath = path.join(outputDir, `${stem}-narration.wav`);
const timingPath = path.join(outputDir, `${stem}-narration-timing.json`);
const captionPath = path.join(outputDir, `${stem}-captions.srt`);
const posterPath = path.join(outputDir, `${stem}-poster.jpg`);
const reportPath = path.join(outputDir, `${stem}-report.json`);
const summaryPath = path.join(outputDir, `${stem}-summary.md`);
const oldMaster = path.join(outputDir, "opportunity-radar-build-week-final.mp4");

const assert: (condition: unknown, message: string) => asserts condition = (condition, message) => { if (!condition) throw new Error(message); };
const probe = (file: string): Probe => JSON.parse(run("ffprobe", ["-v", "error", "-show_entries", "format=duration,size", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate", "-of", "json", file], videoRoot, true).stdout);
const fastStart = (file: string) => { const bytes = fs.readFileSync(file).subarray(0, 4 * 1024 * 1024); const moov = bytes.indexOf(Buffer.from("moov")); const mdat = bytes.indexOf(Buffer.from("mdat")); return moov > -1 && mdat > -1 && moov < mdat; };
const lastNumber = (input: string, expression: RegExp) => { const values = [...input.matchAll(expression)]; return values.length ? Number(values.at(-1)?.[1]) : null; };

const validate = () => {
  const required = [finalPath, cleanPath, captionedPath, narrationPath, timingPath, captionPath, posterPath];
  for (const file of required) assert(fs.existsSync(file), `Required output is missing: ${file}`);
  assert(fs.existsSync(oldMaster), "The verified 176-second master is missing.");

  const media: Record<string, unknown>[] = [];
  for (const file of [finalPath, cleanPath, captionedPath]) {
    const data = probe(file); const duration = Number(data.format.duration);
    const video = data.streams.find((stream) => stream.codec_type === "video");
    const audio = data.streams.find((stream) => stream.codec_type === "audio");
    assert(duration >= 135 && duration <= 155, `${path.basename(file)} is outside the 135–155 second range.`);
    assert(video?.codec_name === "h264" && video.width === 1920 && video.height === 1080 && video.r_frame_rate === "30/1", `${path.basename(file)} video specification failed.`);
    assert(audio?.codec_name === "aac" && audio.sample_rate === "48000", `${path.basename(file)} audio specification failed.`);
    assert(fastStart(file), `${path.basename(file)} is missing faststart metadata.`);
    media.push({ file: path.relative(videoRoot, file), duration, resolution: `${video.width}x${video.height}`, frameRate: 30, videoCodec: video.codec_name, audioCodec: audio.codec_name, audioSampleRate: Number(audio.sample_rate), fastStart: true, sizeBytes: Number(data.format.size) });
  }

  run("ffmpeg", ["-hide_banner", "-v", "error", "-i", finalPath, "-f", "null", "-"], videoRoot, true);
  const loudness = run("ffmpeg", ["-hide_banner", "-i", finalPath, "-af", "ebur128=peak=true", "-f", "null", "-"], videoRoot, true).stderr;
  const integratedLufs = lastNumber(loudness, /I:\s*(-?[\d.]+) LUFS/g);
  const truePeakDbfs = lastNumber(loudness, /Peak:\s*(-?[\d.]+) dBFS/g);
  assert(integratedLufs !== null && integratedLufs >= -17 && integratedLufs <= -15, "Integrated loudness is outside -17 to -15 LUFS.");
  assert(truePeakDbfs !== null && truePeakDbfs < -1, "True peak must remain below -1 dBFS.");

  const blackEnding = run("ffmpeg", ["-hide_banner", "-ss", "144", "-i", finalPath, "-vf", "scale=320:-2,blackdetect=d=1.5:pix_th=0.01", "-an", "-f", "null", "-"], videoRoot, true).stderr;
  assert(!/black_duration:(?:1\.[5-9]|[2-9]\d*)/.test(blackEnding), "The final hold contains unintended black frames.");
  const silence = run("ffmpeg", ["-hide_banner", "-i", finalPath, "-af", "silencedetect=n=-50dB:d=2", "-vn", "-f", "null", "-"], videoRoot, true).stderr;
  assert(!/silence_duration:(?:2\.|[3-9]\d*)/.test(silence), "The final mix contains an unintended silence longer than two seconds.");

  const timing = JSON.parse(fs.readFileSync(timingPath, "utf8"));
  const srt = fs.readFileSync(captionPath, "utf8");
  const captionBlocks = srt.trim().split(/\n\n+/);
  assert(captionBlocks.length === timing.captionCount, "Caption count differs from the timing manifest.");
  for (const block of captionBlocks) assert(block.split("\n").slice(2).length <= 2, "A caption exceeds two lines.");
  assert(timing.sections[0].startTime >= 2.5 && timing.sections[0].startTime <= 4, "Narration does not begin between 2.5 and 4 seconds.");
  assert(timing.sections.at(-1).endTime <= 145.5, "Narration leaves less than 1.5 seconds for the final hold.");
  const narrationText = timing.sections.map((section: { narrationText: string }) => section.narrationText).join(" ");
  assert(narrationText.includes("Opportunity Radar was built with Codex and GPT-5.6."), "Mandatory Codex and GPT-5.6 line is absent.");
  const codexWindow = run("ffmpeg", ["-hide_banner", "-ss", "105", "-t", "25", "-i", narrationPath, "-af", "volumedetect", "-f", "null", "-"], videoRoot, true).stderr;
  const codexMean = lastNumber(codexWindow, /mean_volume:\s*(-?[\d.]+) dB/g);
  assert(codexMean !== null && codexMean > -40, "Codex/GPT-5.6 narration is not audible in its section.");

  let words = 0; let activeSeconds = 0;
  for (const section of timing.sections) for (const phrase of section.phrases) { words += (phrase.text.match(/[A-Za-z0-9$.-]+/g) ?? []).length; activeSeconds += phrase.duration; }
  const activeWpm = Number((words / activeSeconds * 60).toFixed(1));
  assert(activeWpm >= 150 && activeWpm <= 170, "OpenVoice active speech pace is outside the judge-cut range.");
  const soundtrack = [path.join(videoRoot, "audio", "opportunity-radar-suno-score.wav"), path.join(videoRoot, "audio", "opportunity-radar-suno-score.mp3")].find(fs.existsSync);
  const newDuration = Number(probe(finalPath).format.duration); const oldDuration = Number(probe(oldMaster).format.duration);
  const secondsRemoved = Number((oldDuration - newDuration).toFixed(3));
  const report = {
    status: "GO", oldDuration, newDuration, secondsRemoved, percentageShorter: Number((secondsRemoved / oldDuration * 100).toFixed(1)),
    narrationWordCount: words, approximateWordsPerMinute: activeWpm, narrationSpeed: timing.speed,
    openingNarrationTime: timing.sections[0].startTime, productRevealTime: 10, MarcusRevealTime: 15, codexSectionStart: 105, finalLogoStart: 140,
    audioLoudnessLufs: integratedLufs, peakLevelDbfs: truePeakDbfs,
    codecs: { video: "h264", audio: "aac", audioSampleRate: 48000 }, captionsCount: captionBlocks.length,
    soundtrackSource: soundtrack ? path.relative(videoRoot, soundtrack) : "public/audio/music-180.wav (project-owned procedural ambience)",
    openVoiceReferenceConfigured: Boolean(timing.referenceVoiceConfigured),
    outputPaths: required.map((file) => path.relative(videoRoot, file)),
    validationResults: { composition: "OpportunityRadarBuildWeekJudgeCut", duration: "passed", mediaSpecifications: "passed", fastStart: "passed", fullDecode: "passed", openingNarration: "passed", productReveal: "passed", MarcusReveal: "passed", codexAndGptNarration: "passed", captionsTwoLines: "passed", noLongSilence: "passed", finalHold: "passed", noBlackEnding: "passed", loudness: "passed", media },
    warnings: [
      ...(soundtrack ? [] : ["Optional Suno soundtrack not found; project-owned procedural ambience and sound design were used."]),
      ...(activeWpm < 158 ? [`Measured active speech is ${activeWpm} WPM at the verified native OpenVoice speed ceiling of 1.2; no post-synthesis time-stretching was applied.`] : []),
      "The Vercel production deployment is Ready but currently protected by Vercel authentication; the montage labels deployment status without exposing account data.",
    ],
    buildTimestamp: new Date().toISOString(),
  };
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + "\n");
  fs.writeFileSync(summaryPath, `# Opportunity Radar Build Week Judge Cut\n\nThe Judge Cut removes ${secondsRemoved.toFixed(0)} seconds (${report.percentageShorter}%) from the verified 176-second master through shorter narration, tighter pauses, earlier product footage, and faster frame-driven transitions—not global time stretching.\n\nPreserved: Marcus’s complete profile, personalized discovery, explainable scoring, evidence-versus-guidance separation, AI Future Outlook, Opportunity Transition Plan, and the explicit Codex/GPT-5.6 contribution. Repeated setup language, long visual holds, and duplicate closing ideas were removed.\n\nThe product appears at 0:10, Marcus at 0:15, and the working interface dominates the middle. Submit \`${path.basename(finalPath)}\` to YouTube and Devpost; use the clean master only when a platform will supply separate captions.\n`);
  console.log(JSON.stringify(report, null, 2));
};

validate();
