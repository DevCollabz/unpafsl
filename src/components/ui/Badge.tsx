import type { ReactNode } from "react";

const tones = {
  blue: "bg-un-50 text-un-800 ring-un-200",
  gray: "bg-slate-100 text-slate-700 ring-slate-200",
  green: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  amber: "bg-amber-50 text-amber-900 ring-amber-200",
  red: "bg-red-50 text-red-800 ring-red-200",
  white: "bg-white/95 text-un-900 ring-white",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({ children, tone = "blue", className = "" }: { children: ReactNode; tone?: BadgeTone; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
