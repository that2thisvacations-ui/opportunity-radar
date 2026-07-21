import { captureDemo } from "../capture/capture-demo";
import { ensureApp } from "./start-app";

const child = await ensureApp();
try {
  const captures = await captureDemo();
  console.log(`Captured ${captures.length} deterministic application states.`);
} finally {
  child?.kill("SIGTERM");
}
