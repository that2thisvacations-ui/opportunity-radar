import type { ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-[#78f0a7] text-[#06100a] border-[#78f0a7] hover:bg-[#9af6bb]",
  secondary: "bg-[#152529] text-white border-[#34494c] hover:border-[#78f0a7] hover:bg-[#1a2d31]",
  ghost: "bg-transparent text-[#c8d5d6] border-transparent hover:bg-[#152529] hover:text-white",
  danger: "bg-transparent text-[#ff9c94] border-[#613c3a] hover:bg-[#2b1717]",
  gold: "bg-[#f1bf63] text-[#171006] border-[#f1bf63] hover:bg-[#ffd181]",
};

type Variant = keyof typeof variants;
export function Button({ className, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={cn("inline-flex min-h-10 items-center justify-center gap-2 rounded-[6px] border px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-45", variants[variant], className)} {...props} />;
}
export function ButtonLink({ href, children, className, variant = "primary" }: { href: string; children: React.ReactNode; className?: string; variant?: Variant }) {
  return <Link href={href} className={cn("inline-flex min-h-10 items-center justify-center gap-2 rounded-[6px] border px-4 py-2 text-sm font-bold transition", variants[variant], className)}>{children}</Link>;
}
