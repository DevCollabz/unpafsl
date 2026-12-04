import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";
import { Link } from "@/i18n/navigation";
import type { Ambassador } from "@/types";

/** Pre-translated strings for one ambassador (resolved on the server). */
export interface AmbassadorView {
  slug: string;
  name: string;
  credentials?: string;
  photo?: string;
  role: string;
  country?: string;
  flag?: string;
  tiers: Ambassador["tiers"];
  tierLabel: string;
}

/** Portrait card used in the directory, the home spotlight and the About page. */
export function AmbassadorCard({ a, priority = false }: { a: AmbassadorView; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg hover:shadow-slate-200/70">
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        {a.photo ? (
          <Image
            src={a.photo}
            alt=""
            fill
            priority={priority}
            sizes="(min-width:1024px) 270px, (min-width:640px) 33vw, 50vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <Placeholder className="h-full w-full" />
        )}
        {a.flag && (
          <span className="absolute bottom-3 right-3 size-8 overflow-hidden rounded-full bg-white shadow ring-2 ring-white">
            <Image src={a.flag} alt="" fill sizes="32px" className="object-cover" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-un-600">{a.tierLabel}</p>
        <h3 className="mt-1.5 text-base leading-snug">
          <Link href={`/ambassadors/${a.slug}`} className="after:absolute after:inset-0 hover:text-un-700">
            {a.name}
          </Link>
        </h3>
        {a.credentials && <p className="mt-1 line-clamp-1 text-xs text-slate-500">{a.credentials}</p>}
        <p className="mt-2 text-sm text-slate-600">
          {a.role}
          {a.country && <span className="text-slate-400"> · {a.country}</span>}
        </p>
      </div>
    </article>
  );
}
