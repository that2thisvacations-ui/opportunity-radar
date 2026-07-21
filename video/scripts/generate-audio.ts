import fs from "node:fs/promises";
import path from "node:path";
import { videoRoot } from "../capture/paths";
import { run } from "./process";

const audioDir = path.join(videoRoot, "public", "audio");
function ffmpeg(args: string[]) { run("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args]); }
function bed(name: string, duration: number) {
  const expression = "0.075*sin(2*PI*55*t)+0.032*sin(2*PI*82.41*t)+0.018*sin(2*PI*164.81*t)*(0.55+0.45*sin(2*PI*0.10*t))+0.010*sin(2*PI*329.63*t)*(0.5+0.5*sin(2*PI*0.0625*t))";
  ffmpeg(["-f", "lavfi", "-i", `aevalsrc=${expression}:s=48000:d=${duration}`, "-af", `aformat=channel_layouts=stereo,lowpass=f=4200,highpass=f=32,afade=t=in:st=0:d=2,afade=t=out:st=${duration - 2}:d=2,volume=0.72`, "-c:a", "pcm_s16le", path.join(audioDir, name)]);
}
function tone(name: string, expression: string, duration: number, volume = .7) { ffmpeg(["-f", "lavfi", "-i", `aevalsrc=${expression}:s=48000:d=${duration}`, "-af", `aformat=channel_layouts=stereo,afade=t=out:st=${Math.max(0, duration - .18)}:d=0.18,volume=${volume}`, "-c:a", "pcm_s16le", path.join(audioDir, name)]); }

export async function generateAudio() {
  await fs.mkdir(audioDir, { recursive: true });
  bed("music-180.wav", 180); bed("music-60.wav", 60); bed("music-30.wav", 30);
  tone("pulse.wav", "0.25*sin(2*PI*52*t)*exp(-3*t)", .8, .65);
  tone("ping.wav", "0.18*sin(2*PI*880*t)*exp(-7*t)+0.08*sin(2*PI*1320*t)*exp(-8*t)", .55, .65);
  tone("reject.wav", "0.20*sin(2*PI*(180-70*t)*t)*exp(-8*t)", .38, .7);
  tone("confirm.wav", "0.12*(sin(2*PI*440*t)+sin(2*PI*554.37*t)+sin(2*PI*659.25*t))*exp(-2*t)", 1.15, .55);
  tone("click.wav", "0.16*sin(2*PI*1200*t)*exp(-32*t)", .18, .5);
  tone("reveal.wav", "0.10*sin(2*PI*(90+190*t)*t)+0.07*sin(2*PI*(180+240*t)*t)", 1.35, .5);
  tone("scan.wav", "0.08*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*7*t))+0.04*sin(2*PI*330*t)", 2.4, .5);
  tone("switch.wav", "0.10*sin(2*PI*(420-180*t)*t)+0.09*sin(2*PI*(140+220*t)*t)", 1.25, .55);
  tone("identity.wav", "0.11*(sin(2*PI*220*t)+sin(2*PI*277.18*t)+sin(2*PI*329.63*t))*exp(-0.75*t)", 2.8, .58);
  await fs.writeFile(path.join(audioDir, "README.md"), "# Audio provenance\n\nAll audio in this directory is generated locally by `scripts/generate-audio.ts` from mathematical oscillators and filters using FFmpeg. No recordings, melodies, stock tracks, vocals, or third-party copyrighted media are included. Generated 2026-07-18 for Opportunity Radar.\n");
  console.log("Generated original procedural music beds and nine interface cues.");
}

if (import.meta.url === `file://${process.argv[1]}`) await generateAudio();
