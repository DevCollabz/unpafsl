import { QrCode as QrIcon, UserRound } from "lucide-react";
import Image from "next/image";
import { idToCode, type Appointment } from "@/data/leadership";
import { Link } from "@/i18n/navigation";

const initials = (name: string) =>
  name
    .replace(/^(Dr|Prof|Mr|Mrs|Ms|Rev)\.?\s+/gi, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/**
 * One office in the governance structure. Shows the holder (photo, name, ID
 * badge, link to the verification page) or a "to be appointed" placeholder.
 */
export function PersonCard({
  office,
  person,
  duty,
  vacantLabel,
  viewIdLabel,
  compact = false,
}: {
  office: string;
  person?: Appointment;
  duty?: string;
  vacantLabel: string;
  viewIdLabel: string;
  compact?: boolean;
}) {
  if (!person) {
    return (
      <article className="flex h-full flex-col rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-5">
        <div className="flex items-center gap-4">
          <span className={`flex shrink-0 items-center justify-center rounded-full bg-white text-slate-400 ring-1 ring-slate-200 ${compact ? "size-12" : "size-16"}`}>
            <UserRound aria-hidden className={compact ? "size-6" : "size-8"} />
          </span>
          <div>
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-un-600">{office}</p>
            <p className="mt-1 font-semibold text-slate-500">{vacantLabel}</p>
          </div>
        </div>
        {duty && <p className="mt-4 text-sm text-slate-600">{duty}</p>}
      </article>
    );
  }

  const code = idToCode(person.id);
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-slate-200/70">
      <div className="flex items-center gap-4">
        <span className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-un-50 font-bold text-un-800 ring-1 ring-un-100 ${compact ? "size-12 text-sm" : "size-16 text-lg"}`}>
          {person.photo ? <Image src={person.photo} alt="" fill sizes="64px" className="object-cover object-top" /> : initials(person.name)}
        </span>
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-un-600">{office}</p>
          <h3 className="mt-1 text-base leading-snug">
            <Link href={`/verify/${code}`} className="after:absolute after:inset-0 hover:text-un-700">
              {person.name}
            </Link>
          </h3>
          {person.credentials && <p className="mt-0.5 text-xs text-slate-500">{person.credentials}</p>}
        </div>
      </div>
      {duty && <p className="mt-4 text-sm text-slate-600">{duty}</p>}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        <span className="rounded-md bg-un-950 px-2 py-1 font-mono text-[0.6875rem] font-semibold tracking-wide text-white">{person.id}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-un-700 group-hover:underline">
          <QrIcon aria-hidden className="size-4" />
          {viewIdLabel}
        </span>
      </div>
    </article>
  );
}
