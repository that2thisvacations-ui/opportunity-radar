import { spawnSync } from "node:child_process";

export function run(command: string, args: string[], cwd = process.cwd(), quiet = false) {
  const result = spawnSync(command, args, { cwd, stdio: quiet ? "pipe" : "inherit", encoding: "utf8", env: process.env });
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed with exit code ${result.status}.\n${result.stderr || ""}`);
  return { stdout: result.stdout || "", stderr: result.stderr || "" };
}
