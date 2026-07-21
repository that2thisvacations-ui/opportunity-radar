import fs from "node:fs/promises";
import path from "node:path";
import { captureDir, outputDir, videoRoot } from "../capture/paths";
import { expectedOutputs, prohibitedClaims, prohibitedTerms } from "../src/utils/validation";
import { run } from "./process";

type ProbeStream = { codec_type: string; codec_name: string; width?: number; height?: number; r_frame_rate?: string };
type Probe = { format: { duration: string; size: string }; streams: ProbeStream[] };
const targets = [
  { stem: "opportunity-radar-180s", duration: 180, width: 1920, height: 1080, composition: "OpportunityRadar180" },
  { stem: "opportunity-radar-60s", duration: 60, width: 1920, height: 1080, composition: "OpportunityRadar60" },
  { stem: "opportunity-radar-30s-vertical", duration: 30, width: 1080, height: 1920, composition: "OpportunityRadar30Vertical" },
];

async function probe(file: string): Promise<Probe> { const { stdout } = run("ffprobe", ["-v", "error", "-show_entries", "format=duration,size", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate", "-of", "json", file], videoRoot, true); return JSON.parse(stdout); }

export async function validateVideo() {
  const warnings: string[] = []; const report: object[] = [];
  for (const relative of expectedOutputs) await fs.access(path.join(outputDir, relative));
  const captureFiles = await fs.readdir(captureDir); if (captureFiles.filter((x) => x.endsWith(".png")).length < 12) throw new Error("Required capture assets are missing.");
  for (const capture of captureFiles.filter((x) => x.endsWith(".png"))) { const data = await probe(path.join(captureDir, capture)); const video = data.streams.find((s) => s.codec_type === "video"); if (video?.width !== 1920 || video.height !== 1080) throw new Error(`Capture ${capture} is not 1920x1080.`); }

  for (const target of targets) {
    for (const variant of ["clean", "captioned"] as const) {
      const filename = `${target.stem}-${variant}.mp4`; const full = path.join(outputDir, filename); const data = await probe(full); const duration = Number(data.format.duration); const video = data.streams.find((s) => s.codec_type === "video"); const audio = data.streams.find((s) => s.codec_type === "audio");
      const valid = Math.abs(duration - target.duration) <= 1 && video?.width === target.width && video.height === target.height && video.r_frame_rate === "30/1" && video.codec_name === "h264" && Boolean(audio);
      if (!valid) throw new Error(`Technical validation failed for ${filename}.`);
      const level = run("ffmpeg", ["-hide_banner", "-i", full, "-af", "volumedetect", "-vn", "-sn", "-f", "null", "-"], videoRoot, true).stderr; const peak = /max_volume:\s*(-?[\d.]+) dB/.exec(level)?.[1]; if (peak && Number(peak) > -0.1) warnings.push(`${filename} audio peak is close to clipping (${peak} dB).`);
      report.push({ composition: target.composition, filename, duration: Number(duration.toFixed(3)), resolution: `${video.width}x${video.height}`, fps: 30, codec: video.codec_name, fileSize: Number(data.format.size), audioStatus: audio ? `${audio.codec_name} present${peak ? `, peak ${peak} dB` : ""}` : "missing", captionStatus: variant === "captioned" ? "burned and sidecar available" : "clean master; sidecar available", validationStatus: "passed", warnings: [] });
    }
    const cleanMaster = path.join(outputDir, `${target.stem}-clean.mp4`);
    const blackFrames = run("ffmpeg", ["-hide_banner", "-i", cleanMaster, "-vf", "scale=160:-2,blackdetect=d=2:pix_th=0.01", "-an", "-f", "null", "-"], videoRoot, true).stderr;
    const blackDurations = [...blackFrames.matchAll(/black_duration:([\d.]+)/g)].map((match) => Number(match[1]));
    if (blackDurations.some((duration) => duration > 2.2)) throw new Error(`Unexpected black frame sequence detected in ${target.stem}.`);
    const srt = await fs.readFile(path.join(outputDir, `${target.stem}.srt`), "utf8"); const vtt = await fs.readFile(path.join(outputDir, `${target.stem}.vtt`), "utf8"); if (!/\d\d:\d\d:\d\d,\d{3} -->/.test(srt) || !vtt.startsWith("WEBVTT")) throw new Error(`Caption parsing failed for ${target.stem}.`);
  }
  const textFiles = (await fs.readdir(path.join(videoRoot, "src"), { recursive: true })).filter((x) => typeof x === "string" && /\.(ts|tsx|md)$/.test(x) && !x.includes(".test.") && x !== "utils/validation.ts"); for (const relative of textFiles) { const content = await fs.readFile(path.join(videoRoot, "src", relative), "utf8").then((value) => value.toLowerCase()); for (const term of [...prohibitedTerms, ...prohibitedClaims]) if (content.includes(term)) throw new Error(`Prohibited copy found in ${relative}.`); }
  await fs.writeFile(path.join(outputDir, "render-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), applicationCaptureCount: 12, media: report, warnings, validationStatus: "passed" }, null, 2));
  console.log(`Validated ${report.length} MP4 files, 3 caption pairs, 3 posters, and 12 application captures.`); if (warnings.length) console.warn(warnings.join("\n"));
}
if (import.meta.url === `file://${process.argv[1]}`) await validateVideo();
