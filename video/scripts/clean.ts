import fs from "node:fs/promises";
import { captureDir, outputDir } from "../capture/paths";

await fs.rm(outputDir, { recursive: true, force: true }); await fs.rm(captureDir, { recursive: true, force: true }); await fs.mkdir(outputDir, { recursive: true }); await fs.mkdir(captureDir, { recursive: true }); console.log("Removed generated captures and video outputs.");
