import fs from "node:fs/promises";
import path from "node:path";
import { outputDir } from "../capture/paths";
import { run } from "./process";

const posters = [
  { stem: "opportunity-radar-180s", time: "00:01:25" },
  { stem: "opportunity-radar-60s", time: "00:00:40" },
  { stem: "opportunity-radar-30s-vertical", time: "00:00:21" },
];

export async function generatePosters() {
  for (const item of posters) { const input = path.join(outputDir, `${item.stem}-clean.mp4`); await fs.access(input); run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-ss", item.time, "-i", input, "-frames:v", "1", "-compression_level", "4", path.join(outputDir, `${item.stem}-poster.png`)]); }
  console.log("Generated three poster frames from verified master timelines.");
}
if (import.meta.url === `file://${process.argv[1]}`) await generatePosters();
