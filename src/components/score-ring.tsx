import { scoreLabel } from "@/lib/types";

export function ScoreRing({ score, size = "md" }: { score: number; size?: "sm" | "md" | "lg" }) {
  const dims = size === "lg" ? "size-32" : size === "sm" ? "size-14" : "size-20";
  const color = score >= 90 ? "#f1bf63" : score >= 75 ? "#78f0a7" : score >= 60 ? "#68cfe0" : "#ff7c72";
  return <div className={`${dims} relative grid shrink-0 place-items-center rounded-full`} style={{ background: `conic-gradient(${color} ${score * 3.6}deg, #26383b 0)` }}>
    <div className="absolute inset-[4px] rounded-full bg-[#0b1518]" />
    <div className="relative text-center"><div className={`${size === "lg" ? "text-4xl" : size === "sm" ? "text-lg" : "text-2xl"} font-mono font-black text-white`}>{score}</div>{size !== "sm" && <div className="mt-0.5 text-[9px] font-bold uppercase text-[#8fa1a3]">{scoreLabel(score)}</div>}</div>
  </div>;
}
