import { ArrowRight, BriefcaseBusiness, Check, Crosshair, Eye, GraduationCap, Handshake, Radar, Search, Sparkles, Sprout, UserRound } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { ButtonLink } from "@/components/ui/button";
import { TrackedButtonLink } from "@/components/tracked-button-link";
import { RadarVisual } from "@/components/radar-visual";
import { TrustNotice } from "@/components/trust-notice";

const categories = ["Training", "Local programs", "Grants", "Business incentives", "Partnerships", "Income paths"];

export default function Home() {
  return <div className="min-h-screen bg-[#050807]"><AppHeader publicMode />
    <main>
      <section className="relative overflow-hidden border-b border-[#26383b]">
        <div className="shell grid min-h-[calc(100vh-64px)] items-center gap-10 py-16 lg:grid-cols-[1.02fr_.98fr] lg:py-10">
          <div className="relative z-10 max-w-3xl fade-up">
            <div className="eyebrow flex items-center gap-2"><span className="pulse-dot size-2 rounded-full bg-[#78f0a7]" />Prepare before change becomes urgent</div>
            <h1 className="mt-6 max-w-[760px] text-4xl font-black leading-[.98] text-white sm:text-6xl lg:text-7xl">Discover your next opportunity <span className="text-[#78f0a7]">before you need it.</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#a9bbba]">Opportunity Radar helps people find grants, training, local programs, business incentives, partnerships, and practical income paths matched to their skills, location, time, and budget.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><TrackedButtonLink href="/onboarding" event="landing_cta_clicked" properties={{ target: "onboarding" }} className="min-h-12 px-6" variant="primary">Run my opportunity scan <ArrowRight size={18} /></TrackedButtonLink><TrackedButtonLink href="/demo" event="landing_cta_clicked" properties={{ target: "demo" }} className="min-h-12 px-6" variant="secondary"><Eye size={18} />Watch the demo</TrackedButtonLink></div>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-[#8fa1a3]">Evidence is separated from AI inference, so users can see what is sourced, what is estimated, and what still needs validation.</p>
            <div className="mt-8 flex flex-wrap gap-2">{categories.map((category) => <span key={category} className="rounded-[4px] border border-[#26383b] bg-[#0b1518] px-2.5 py-1.5 font-mono text-[10px] uppercase text-[#8fa1a3]">{category}</span>)}</div>
          </div>
          <div className="relative flex justify-center lg:justify-end"><RadarVisual /></div>
        </div>
      </section>

      <section className="border-b border-[#26383b] bg-[#08100f] py-20">
        <div className="shell"><div className="eyebrow">One intelligence loop</div><h2 className="mt-3 max-w-2xl text-3xl font-black text-white sm:text-5xl">FROM UNCERTAINTY TO AN INFORMED NEXT MOVE.</h2>
          <div className="mt-12 grid border-y border-[#26383b] md:grid-cols-3">
            {[{ n: "01", icon: UserRound, title: "Build your profile", copy: "Current work, skills, location, income goal, time, budget, motivation, and constraints." }, { n: "02", icon: Radar, title: "Scan the opportunity landscape", copy: "Investigate training, programs, funding paths, partnerships, and adjacent income options." }, { n: "03", icon: Crosshair, title: "Turn strong matches into a practical plan", copy: "Validate evidence, control risk, and stage the next 30 days while remaining employed." }].map(({ n, icon: Icon, title, copy }) => <div key={n} className="border-b border-[#26383b] py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"><div className="flex items-center justify-between"><span className="font-mono text-sm font-bold text-[#f1bf63]">{n}</span><Icon className="text-[#78f0a7]" size={22} /></div><h3 className="mt-8 text-xl font-bold text-white">{title}</h3><p className="mt-3 leading-7 text-[#8fa1a3]">{copy}</p></div>)}
          </div>
        </div>
      </section>

      <section className="border-b border-[#26383b] bg-[#060b0a] py-20"><div className="shell"><div className="eyebrow">Built for uncertain moments</div><h2 className="mt-3 max-w-3xl text-3xl font-black text-white sm:text-5xl">PRACTICAL OPTIONS FOR MORE THAN ONE KIND OF CHANGE.</h2><div className="mt-10 grid border-y border-[#26383b] md:grid-cols-5">{[{ icon: Sparkles, title: "Preparing for AI-driven change" }, { icon: BriefcaseBusiness, title: "Building a side income" }, { icon: Sprout, title: "Exploring entrepreneurship" }, { icon: GraduationCap, title: "Finding training and local support" }, { icon: Handshake, title: "Growing an existing business" }].map(({ icon: Icon, title }) => <div key={title} className="border-b border-[#26383b] py-6 md:border-b-0 md:border-r md:px-5 md:last:border-r-0"><Icon size={21} className="text-[#78f0a7]" /><h3 className="mt-5 font-bold leading-6 text-white">{title}</h3></div>)}</div></div></section>

      <section className="border-b border-[#26383b] py-20"><div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <div><div className="eyebrow">Not another search box</div><h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">SEARCH ASSUMES YOU KNOW THE QUESTION.</h2><p className="mt-5 max-w-xl text-lg leading-8 text-[#8fa1a3]">Traditional search requires people to know what to ask. Opportunity Radar begins with the person, then determines what opportunities may deserve their attention.</p></div>
        <div className="grid gap-px overflow-hidden rounded-[8px] border border-[#26383b] bg-[#26383b]">
          <div className="bg-[#0b1518] p-6"><div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#ff9c94]"><Search size={16} />Traditional search</div><p className="mt-4 text-xl font-semibold text-white">The user must know what to search for.</p></div>
          <div className="bg-[#102018] p-6"><div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#78f0a7]"><Sparkles size={16} />Opportunity Radar</div><p className="mt-4 text-xl font-semibold text-white">The system determines what the user should know.</p><div className="mt-5 flex flex-wrap gap-3 text-xs text-[#a9bbba]"><span className="flex items-center gap-1"><Check size={14} className="text-[#78f0a7]" />Evidence labeled</span><span className="flex items-center gap-1"><Check size={14} className="text-[#78f0a7]" />Weak matches rejected</span><span className="flex items-center gap-1"><Check size={14} className="text-[#78f0a7]" />Action plan ready</span></div></div>
        </div>
      </div></section>

      <section className="bg-[#0a1312] py-20 text-center"><div className="shell"><Crosshair className="mx-auto text-[#f1bf63]" size={34} /><h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black text-white sm:text-6xl">Build your next option.<br /><span className="text-[#78f0a7]">Before change becomes urgent.</span></h2><div className="mt-8"><ButtonLink href="/demo" className="min-h-12 px-7">Run Marcus&apos;s demo <ArrowRight size={18} /></ButtonLink></div><div className="mx-auto mt-10 max-w-3xl"><TrustNotice /></div></div></section>
    </main>
  </div>;
}
