import { spawn, type ChildProcess } from "node:child_process";
import { appRoot, appUrl } from "../capture/paths";
import { waitForApp } from "./wait-for-app";

export async function ensureApp(): Promise<ChildProcess | null> {
  try { const response = await fetch(`${appUrl}/api/opportunities?profile=photographer`); if (response.ok) return null; } catch { /* start below */ }
  const child = spawn("npm", ["run", "dev"], { cwd: appRoot, stdio: "inherit", env: { ...process.env, BROWSER: "none" } });
  await waitForApp();
  return child;
}
