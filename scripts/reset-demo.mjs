const baseUrl = process.env.DEMO_BASE_URL || "http://localhost:3000";
try {
  const response = await fetch(`${baseUrl}/api/demo/reset`, { method: "POST" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  console.log(JSON.stringify(await response.json(), null, 2));
  console.log("Open /demo and use Reset demo once to clear this browser's saved state.");
} catch (error) {
  console.error(`Demo reset API is unavailable at ${baseUrl}. Start the app with npm run dev, then retry.`);
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
