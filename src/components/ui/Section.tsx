import type { ReactNode } from "react";

const tones = {
  white: "bg-white",
  muted: "bg-slate-50",
  tint: "bg-un-50",
  dark: "bg-un-900 text-white [&_h2]:text-white [&_h3]:text-white",
} as const;

/** Page section with the standard vertical rhythm and centred container. */
export function Section({
  children,
  tone = "white",
  id,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <section id={id} className={`${tones[tone]} py-16 md:py-24 ${className}`}>
      <div className={narrow ? "container-page max-w-[820px]" : "container-page"}>{children}</div>
    </section>
  );
}

/** Eyebrow + title + lead, with an optional action aligned right on wide screens. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  align = "left",
  as: Tag = "h2",
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  action?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  onDark?: boolean;
}) {
  const center = align === "center";
  return (
    <div className={`mb-10 flex flex-col gap-6 md:mb-12 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className={`mb-3 text-xs font-bold uppercase tracking-[0.16em] ${onDark ? "text-un-300" : "text-un-600"}`}>{eyebrow}</p>
        )}
        <Tag className="text-3xl md:text-[2.5rem]">{title}</Tag>
        {lead && <p className={`mt-4 text-lg ${onDark ? "text-un-100" : "text-slate-600"}`}>{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
