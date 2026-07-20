import { AppHeader } from "@/components/app-header";
import { TrustNotice } from "@/components/trust-notice";

export function PageShell({ children, trust = true }: { children: React.ReactNode; trust?: boolean }) {
  return <div className="min-h-screen bg-[#050807]"><AppHeader /><main>{children}</main>{trust && <footer className="shell py-10"><TrustNotice compact /><p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[.1em] text-[#617174]">Opportunity Radar · Evidence before action</p></footer>}</div>;
}
