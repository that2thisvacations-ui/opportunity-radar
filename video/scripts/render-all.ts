import { ensureApp } from "./start-app";
import { captureDemo } from "../capture/capture-demo";
import { generateAudio } from "./generate-audio";
import { generateCaptions } from "./generate-captions";
import { renderEdit } from "./render";
import { generatePosters } from "./generate-posters";
import { validateVideo } from "./validate-video";
import { run } from "./process";
import { videoRoot } from "../capture/paths";

const started = Date.now(); const child = await ensureApp();
try {
  console.log("[1/8] Resetting and capturing the deterministic application..."); await captureDemo();
  console.log("[2/8] Generating original audio..."); await generateAudio();
  console.log("[3/8] Generating captions..."); await generateCaptions();
  console.log("[4/8] Running video checks..."); run("npm", ["run", "check"], videoRoot);
  console.log("[5/8] Rendering 180-second master..."); await renderEdit("180");
  console.log("[6/8] Rendering 60-second and vertical masters..."); await renderEdit("60"); await renderEdit("30");
  console.log("[7/8] Generating poster frames..."); await generatePosters();
  console.log("[8/8] Validating deliverables..."); await validateVideo();
  console.log(`COMPLETE: all competition video deliverables passed in ${Math.round((Date.now() - started) / 1000)} seconds.`);
} finally { child?.kill("SIGTERM"); }
