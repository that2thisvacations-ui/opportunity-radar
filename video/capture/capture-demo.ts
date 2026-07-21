import fs from "node:fs/promises";
import path from "node:path";
import { chromium, type Page } from "playwright";
import { appUrl, captureDir } from "./paths";

const expected = ["landing", "demo-profile", "scan", "scan-complete", "results-side-hustler", "results-rejected", "detail-top", "detail-evidence", "future-outlook", "action-top", "action-detail", "results-plumber"];

async function shot(page: Page, name: string) {
  await page.evaluate(() => window.scrollTo({ top: Math.round(window.scrollY), behavior: "instant" }));
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(captureDir, `${name}.png`), animations: "allow" });
}

async function cleanPage(page: Page) {
  await page.addStyleTag({ content: `html{scrollbar-width:none}::-webkit-scrollbar{display:none!important} body{cursor:none!important}` });
}

export async function captureDemo() {
  await fs.mkdir(captureDir, { recursive: true });
  for (const file of await fs.readdir(captureDir)) if (file.endsWith(".png")) await fs.rm(path.join(captureDir, file));
  await fetch(`${appUrl}/api/demo/reset`, { method: "POST" });
  const browser = await chromium.launch({ headless: true, args: ["--disable-extensions", "--disable-notifications", "--disable-features=AutofillServerCommunication,PasswordManagerOnboarding"] });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, colorScheme: "dark", locale: "en-US", timezoneId: "America/Los_Angeles", reducedMotion: "no-preference" });
  const page = await context.newPage();
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("/_next/webpack-hmr")) consoleErrors.push(message.text());
  });
  await page.addInitScript(() => { localStorage.clear(); sessionStorage.clear(); Object.defineProperty(navigator, "webdriver", { get: () => false }); });

  await page.goto(`${appUrl}/`, { waitUntil: "networkidle" }); await cleanPage(page); await page.getByRole("heading", { name: /Discover your next opportunity/i }).waitFor(); await shot(page, "landing");
  await page.goto(`${appUrl}/demo`, { waitUntil: "networkidle" }); await cleanPage(page); await page.getByText("Meet Marcus", { exact: false }).waitFor(); await shot(page, "demo-profile");
  await page.getByRole("button", { name: /Run Marcus's opportunity scan/i }).click(); await page.getByText("Investigating the signal field").waitFor(); await page.waitForTimeout(2300); await shot(page, "scan");
  await page.getByRole("button", { name: /Inspect opportunity signals/i }).waitFor({ timeout: 15000 }); await shot(page, "scan-complete");
  await page.getByRole("button", { name: /Inspect opportunity signals/i }).click(); await page.waitForURL(/\/radar\//); await page.getByText("Evening Entrepreneurship Foundations Lab").waitFor(); await cleanPage(page); await shot(page, "results-side-hustler");
  const outlookHeading = page.getByRole("heading", { name: /Prepare for changing tasks/i }); await outlookHeading.scrollIntoViewIfNeeded(); await shot(page, "future-outlook");
  const rejectedHeading = page.getByText("Weak signals filtered out"); await rejectedHeading.scrollIntoViewIfNeeded(); await shot(page, "results-rejected");

  await page.goto(`${appUrl}/opportunities/evening-entrepreneurship-lab`, { waitUntil: "networkidle" }); await cleanPage(page); await page.getByRole("heading", { name: "Evening Entrepreneurship Foundations Lab" }).waitFor(); await shot(page, "detail-top");
  await page.getByRole("heading", { name: "Evidence and recommended validation" }).scrollIntoViewIfNeeded(); await shot(page, "detail-evidence");
  await page.goto(`${appUrl}/action-plan/evening-entrepreneurship-lab`, { waitUntil: "networkidle" }); await cleanPage(page); await page.getByRole("heading", { name: "Opportunity Transition Plan" }).waitFor(); await page.getByText("Today", { exact: true }).waitFor(); await shot(page, "action-top");
  await page.getByText("Draft outreach email", { exact: true }).scrollIntoViewIfNeeded(); await shot(page, "action-detail");

  await page.goto(`${appUrl}/radar/scan_video?profile=plumber`, { waitUntil: "networkidle" }); await cleanPage(page); await page.getByText("Municipal Facilities Plumbing Maintenance Roster").waitFor(); await shot(page, "results-plumber");

  await browser.close();
  if (consoleErrors.length) throw new Error(`Browser console errors:\n${consoleErrors.join("\n")}`);
  for (const name of expected) {
    const stat = await fs.stat(path.join(captureDir, `${name}.png`));
    if (stat.size < 50_000) throw new Error(`Capture ${name}.png is unexpectedly small (${stat.size} bytes).`);
  }
  return expected.map((name) => `${name}.png`);
}
