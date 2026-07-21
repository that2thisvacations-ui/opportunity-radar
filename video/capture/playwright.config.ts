import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    baseURL: process.env.OPPORTUNITY_RADAR_URL || "http://localhost:3000",
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    colorScheme: "dark",
    locale: "en-US",
    timezoneId: "America/Los_Angeles",
  },
});
