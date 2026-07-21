import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { captionsFor } from "./data/captions";
import { scripts, type Edit } from "./data/script";
import { captures } from "./data/scenes";

const videoRoot = path.resolve(import.meta.dirname, "..");

describe("video system", () => {
  it.each([["180", 180], ["60", 60], ["30", 30]] as [Edit, number][])("keeps %s captions ordered and in bounds", (edit, duration) => { const captions = captionsFor(edit); expect(captions.length).toBe(scripts[edit].length); for (let i = 0; i < captions.length; i++) { expect(captions[i].startMs).toBeLessThan(captions[i].endMs); expect(captions[i].endMs).toBeLessThanOrEqual(duration * 1000); if (i) expect(captions[i].startMs).toBeGreaterThanOrEqual(captions[i - 1].endMs); expect(captions[i].text.split("\n").length).toBeLessThanOrEqual(2); } });
  it("has every real application capture", () => { for (const file of Object.values(captures)) expect(fs.existsSync(path.resolve(videoRoot, "public", file))).toBe(true); });
  it("contains no face or avatar asset directory", () => { const files = fs.readdirSync(path.join(videoRoot, "public"), { recursive: true }).map(String).join(" ").toLowerCase(); expect(files).not.toContain("avatar"); expect(files).not.toContain("face"); });
  it("uses the revised preparedness positioning in every edit", () => {
    expect(scripts["180"].map((line) => line.text).join(" ")).toContain("Discover your next opportunity before you need it");
    expect(scripts["60"].map((line) => line.text).join(" ")).toContain("Marcus");
    expect(scripts["30"].map((line) => line.text).join(" ")).toContain("AI Future Outlook");
  });
  it("contains no unsupported claims", () => {
    const copy = Object.values(scripts).flat().map((line) => `${line.text} ${line.caption}`).join(" ").toLowerCase();
    for (const claim of ["ai will take all jobs", "ai will replace your job", "guaranteed grant", "guaranteed income", "guaranteed side hustle", "future-proof career", "replacement-proof", "risk-free income", "easy money", "automatic approval", "you qualify", "you will earn"]) expect(copy).not.toContain(claim);
  });
});
