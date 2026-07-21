import fs from "node:fs/promises";
import path from "node:path";
import { outputDir } from "../capture/paths";
import { scripts, type Edit, type NarrationLine } from "../src/data/script";

const pad = (value: number, length = 2) => String(value).padStart(length, "0");
const stamp = (seconds: number, separator: "," | ".") => { const ms = Math.round(seconds * 1000); const hours = Math.floor(ms / 3_600_000); const minutes = Math.floor(ms % 3_600_000 / 60_000); const secs = Math.floor(ms % 60_000 / 1000); return `${pad(hours)}:${pad(minutes)}:${pad(secs)}${separator}${pad(ms % 1000, 3)}`; };
const stem = (edit: Edit) => edit === "30" ? "opportunity-radar-30s-vertical" : `opportunity-radar-${edit}s`;

function srt(lines: NarrationLine[]) { return lines.map((line, index) => `${index + 1}\n${stamp(line.start, ",")} --> ${stamp(line.end, ",")}\n${line.caption}\n`).join("\n"); }
function vtt(lines: NarrationLine[]) { return `WEBVTT\n\n${lines.map((line) => `${stamp(line.start, ".")} --> ${stamp(line.end, ".")}\n${line.caption}\n`).join("\n")}`; }

export async function generateCaptions() {
  await fs.mkdir(outputDir, { recursive: true });
  for (const edit of Object.keys(scripts) as Edit[]) { await fs.writeFile(path.join(outputDir, `${stem(edit)}.srt`), srt(scripts[edit])); await fs.writeFile(path.join(outputDir, `${stem(edit)}.vtt`), vtt(scripts[edit])); }
  console.log("Generated synchronized SRT and VTT captions for all edits.");
}

if (import.meta.url === `file://${process.argv[1]}`) await generateCaptions();
