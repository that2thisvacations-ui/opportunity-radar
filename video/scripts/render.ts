import fs from "node:fs/promises";
import path from "node:path";
import { outputDir, videoRoot } from "../capture/paths";
import type { Edit } from "../src/data/script";
import { run } from "./process";

const config: Record<Edit, { composition: string; stem: string }> = {
  "180": { composition: "OpportunityRadar180", stem: "opportunity-radar-180s" },
  "60": { composition: "OpportunityRadar60", stem: "opportunity-radar-60s" },
  "30": { composition: "OpportunityRadar30Vertical", stem: "opportunity-radar-30s-vertical" },
};

export async function renderEdit(edit: Edit) {
  const item = config[edit]; await fs.mkdir(outputDir, { recursive: true });
  const clean = path.join(outputDir, `${item.stem}-clean.mp4`); const captioned = path.join(outputDir, `${item.stem}-captioned.mp4`); const subtitle = path.join(outputDir, `${item.stem}.srt`);
  await fs.access(subtitle);
  run("npx", ["remotion", "render", "src/index.ts", item.composition, clean, "--codec=h264", "--audio-codec=aac", "--crf=18", "--pixel-format=yuv420p", "--concurrency=4", "--log=info"], videoRoot);
  run("npx", ["remotion", "render", "src/index.ts", item.composition, captioned, "--codec=h264", "--audio-codec=aac", "--crf=18", "--pixel-format=yuv420p", "--concurrency=4", "--log=info", "--props", JSON.stringify({ showCaptions: true })], videoRoot);
  console.log(`Rendered ${edit}-second clean and captioned masters.`);
}

const edit = process.argv[2] as Edit | undefined;
if (edit) { if (!config[edit]) throw new Error(`Unknown edit: ${edit}`); await renderEdit(edit); }
