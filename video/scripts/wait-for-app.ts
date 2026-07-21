import { appUrl } from "../capture/paths";

export async function waitForApp(timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try { const response = await fetch(`${appUrl}/api/opportunities?profile=photographer`); if (response.ok) return; } catch { /* retry */ }
    await new Promise((resolve) => setTimeout(resolve, 750));
  }
  throw new Error(`Opportunity Radar did not become available at ${appUrl} within ${timeoutMs}ms.`);
}

if (import.meta.url === `file://${process.argv[1]}`) { await waitForApp(); console.log(`Application ready at ${appUrl}`); }
