import { ImageIcon } from "lucide-react";

/** Neutral stand-in shown where a photo has not been supplied yet. */
export function Placeholder({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-un-50 to-slate-100 text-un-700/60 ${className}`}
    >
      <ImageIcon aria-hidden className="size-7" />
      {label && <span className="px-3 text-center text-xs">{label}</span>}
    </div>
  );
}
