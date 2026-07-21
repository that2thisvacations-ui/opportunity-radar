import path from "node:path";
import { fileURLToPath } from "node:url";

export const videoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const captureDir = path.join(videoRoot, "public", "captures");
export const outputDir = path.join(videoRoot, "output");
export const appRoot = path.resolve(videoRoot, "..");
export const appUrl = process.env.OPPORTUNITY_RADAR_URL || "http://localhost:3000";
